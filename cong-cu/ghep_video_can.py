#!/usr/bin/env python3
"""Ghép cảnh căn hộ (clip quay hoặc ảnh) với giọng đọc thành video dọc 9:16.

Ví dụ:
  python3 cong-cu/ghep_video_can.py --giong ra/giong.mp3 --canh canh/phong-khach.mp4 canh/bep.jpg canh/view.mp4 --ra ra/video-can.mp4

- Cảnh xếp theo đúng thứ tự đưa vào.
- Thời lượng chia theo độ dài gốc của từng cảnh (ảnh tính 4 giây), sao cho tổng bằng độ dài giọng đọc.
- Ảnh có hiệu ứng phóng chậm. Clip ngắn hơn phần được chia thì lặp lại từ đầu.
- Âm thanh gốc của clip bị bỏ, chỉ giữ giọng đọc.
Sau bước này, dùng skill edit-video-bds-kinetic để thêm chữ động và phụ đề (dùng words.json của doc_giong.py).
"""
import argparse
import os
import shutil
import subprocess
import sys
import tempfile

W, H, FPS = 1080, 1920, 30
ANH = {".jpg", ".jpeg", ".png", ".webp"}
ANH_GIAY = 4.0
DUOI = 0.5  # giây hình còn lại sau khi giọng đọc hết


def chay(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"ffmpeg lỗi: {' '.join(cmd[:6])}...\n{r.stderr[-1500:]}")


def do_dai(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        raise RuntimeError(f"Không đọc được độ dài của {p}") from None


def la_anh(p):
    return os.path.splitext(p)[1].lower() in ANH


def lam_canh(src, giay, ra):
    ma_hoa = ["-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", str(FPS)]
    if la_anh(src):
        khung = max(1, round(giay * FPS))
        vf = (f"scale={W * 2}:{H * 2}:force_original_aspect_ratio=increase,crop={W * 2}:{H * 2},"
              f"zoompan=z='min(zoom+0.0006,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={khung}:s={W}x{H}:fps={FPS},setsar=1")
        chay(["ffmpeg", "-y", "-i", src, "-vf", vf, "-frames:v", str(khung)] + ma_hoa + [ra])
    else:
        vf = f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps={FPS}"
        chay(["ffmpeg", "-y", "-stream_loop", "-1", "-i", src, "-t", f"{giay:.3f}", "-vf", vf] + ma_hoa + [ra])


def chia_thoi_gian(canh, tong):
    goc = [ANH_GIAY if la_anh(c) else do_dai(c) for c in canh]
    he_so = tong / sum(goc)
    t = [max(1.2, g * he_so) for g in goc]
    t[-1] = max(1.2, tong - sum(t[:-1]))
    return t


def main():
    ap = argparse.ArgumentParser(description="Ghép cảnh căn hộ với giọng đọc thành video dọc")
    ap.add_argument("--giong", required=True, help="file giọng đọc (mp3)")
    ap.add_argument("--canh", nargs="+", required=True, help="các clip hoặc ảnh, theo thứ tự")
    ap.add_argument("--ra", required=True, help="file video đầu ra (.mp4)")
    a = ap.parse_args()
    for p in [a.giong] + a.canh:
        if not os.path.exists(p):
            sys.exit(f"Không thấy file: {p}")
    tam = tempfile.mkdtemp(prefix="ghep-")
    try:
        giong = do_dai(a.giong)
        tong = giong + DUOI
        cac_t = chia_thoi_gian(a.canh, tong)
        ds = os.path.join(tam, "ds.txt")
        with open(ds, "w") as f:
            for i, (c, t) in enumerate(zip(a.canh, cac_t)):
                ra = os.path.join(tam, f"c{i:02d}.mp4")
                lam_canh(c, t, ra)
                f.write(f"file '{ra}'\n")
                print(f"  cảnh {i + 1}: {os.path.basename(c)} → {t:.1f} giây")
        hinh = os.path.join(tam, "hinh.mp4")
        chay(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", ds, "-c", "copy", hinh])
        os.makedirs(os.path.dirname(os.path.abspath(a.ra)), exist_ok=True)
        chay(["ffmpeg", "-y", "-i", hinh, "-i", a.giong, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
              "-c:a", "aac", "-b:a", "192k", "-t", f"{tong:.3f}", "-movflags", "+faststart", a.ra])
        print(f"Đã ghép: {a.ra} ({do_dai(a.ra):.1f} giây, {W}x{H}, giọng đọc {giong:.1f} giây)")
    except Exception as e:  # noqa: BLE001
        sys.exit(f"[Ghép video] Lỗi: {e}")
    finally:
        shutil.rmtree(tam, ignore_errors=True)


if __name__ == "__main__":
    main()
