#!/usr/bin/env python3
"""Tạo giọng đọc bằng tài khoản JSON2Video của anh, ra file mp3.

Mặc định: giọng Adam đúng như trợ lý edit video "Xưởng Video Goldkim" của anh đang dùng
(anh chọn 18/12 vì nghe thật, giống người): model elevenlabs-v4, mã giọng pNInz6obpgDQGcFmaJgB,
tốc độ 1.25, thêm 0.5 giây cuối. ĐỪNG gọi "Adam" bằng model "elevenlabs" đời cũ: đọc tiếng Việt
ra như tiếng nước ngoài (anh bác L05, 18/12).
Giọng tiếng Việt có sẵn của Azure (dự phòng): --model azure --giong vi-VN-NamMinhNeural (nam)
hoặc vi-VN-HoaiMyNeural (nữ), --toc-do 1.

JSON2Video chỉ trả về video, nên công cụ dựng một video nền đen chỉ có giọng đọc,
tải về rồi tách lấy tiếng thành mp3. Phần hình do Minh Trọng dựng sau.

Ví dụ:
  python3 cong-cu/giong_json2video.py --file 03-kich-ban/L05-video-1-giong-ai.txt --ra ra/giong-1.mp3
  python3 cong-cu/giong_json2video.py "Câu thử giọng." --ra ra/thu.mp3
  python3 cong-cu/giong_json2video.py --kiem-tra          # chỉ xem khóa có dùng được không (không tốn lượt)

Khóa: mạng của môi trường tự gắn khóa JSON2Video vào yêu cầu (ô bảo mật, header x-api-key).
Mỗi lần tạo giọng tốn lượt (credit) của tài khoản JSON2Video. Không chạy thử thừa.
Đổi giọng: --giong <mã giọng>; đổi model: --model; tốc độ: --toc-do; thêm giây cuối: --them-giay.
"""
import argparse
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import GIU_CHO, LoiAPI, bao_loi, doc_file, goi  # noqa: E402

GOC = "https://api.json2video.com/v2/movies"
# Cài đặt giọng Adam của "Xưởng Video Goldkim" (đọc từ các video cũ trong tài khoản, 18/12)
ADAM_MODEL = "elevenlabs-v4"
ADAM_GIONG = "pNInz6obpgDQGcFmaJgB"
ADAM_TOC_DO = 1.25


def voice_element(van_ban, giong, model, toc_do=None, them_giay=None):
    e = {"type": "voice", "text": van_ban, "voice": giong, "model": model}
    if toc_do:
        e["speed"] = toc_do
    if them_giay:
        e["extra-time"] = them_giay
    return e


def headers():
    return {"x-api-key": os.environ.get("JSON2VIDEO_API_KEY") or GIU_CHO}


def tao(van_ban, giong, model, toc_do=None, them_giay=None):
    phim = {
        "resolution": "custom",
        "width": 360,
        "height": 640,
        "quality": "low",
        "scenes": [{
            "background-color": "#000000",
            "elements": [voice_element(van_ban, giong, model, toc_do, them_giay)],
        }],
    }
    kq = goi(GOC, phim, headers=headers())
    if not kq.get("success") or not kq.get("project"):
        raise RuntimeError(f"JSON2Video không nhận yêu cầu: {kq}")
    return kq["project"]


def cho(project, toi_da=900):
    bat_dau = time.time()
    while time.time() - bat_dau < toi_da:
        kq = goi(f"{GOC}?project={project}", headers=headers())
        phim = kq.get("movie") or {}
        tt = phim.get("status")
        if tt == "done" and phim.get("url"):
            return phim
        if tt in ("error", "timeout"):
            raise RuntimeError(f"JSON2Video báo lỗi: {phim.get('message') or phim}")
        time.sleep(8)
    raise RuntimeError(f"Quá {toi_da} giây chưa xong (mã dự án {project}).")


def tai_va_tach(url, ra):
    thu_muc = tempfile.mkdtemp(prefix="j2v-")
    mp4 = os.path.join(thu_muc, "giong.mp4")
    with urllib.request.urlopen(url, timeout=300) as r, open(mp4, "wb") as f:
        shutil.copyfileobj(r, f)
    os.makedirs(os.path.dirname(os.path.abspath(ra)) or ".", exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp4, "-vn", "-ac", "1", "-ar", "44100",
                    "-b:a", "192k", ra], check=True)
    shutil.rmtree(thu_muc, ignore_errors=True)


def do_dai(ra):
    kq = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", ra],
                        capture_output=True, text=True)
    return float(kq.stdout.strip() or 0)


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("van_ban", nargs="?", help="Lời đọc (hoặc dùng --file)")
    p.add_argument("--file", help="File .txt chỉ chứa lời đọc")
    p.add_argument("--ra", help="File mp3 ra")
    p.add_argument("--giong", default=ADAM_GIONG)
    p.add_argument("--model", default=ADAM_MODEL)
    p.add_argument("--toc-do", type=float, default=None, help="mặc định 1.25 với Adam")
    p.add_argument("--them-giay", type=float, default=0.5, help="giây im lặng thêm ở cuối")
    p.add_argument("--kiem-tra", action="store_true", help="Chỉ kiểm tra khóa, không tạo giọng")
    a = p.parse_args()
    try:
        if a.kiem_tra:
            kq = goi(GOC, headers=headers())
            print(f"Khóa JSON2Video dùng được ({len(kq.get('movies', []))} video gần đây trong tài khoản).")
            return
        van_ban = (doc_file(a.file) if a.file else a.van_ban or "").strip()
        if not van_ban or not a.ra:
            p.error("cần lời đọc (chữ hoặc --file) và --ra")
        toc_do = a.toc_do if a.toc_do is not None else (ADAM_TOC_DO if a.model.startswith("elevenlabs") else None)
        project = tao(van_ban, a.giong, a.model, toc_do, a.them_giay)
        print(f"Đã gửi JSON2Video, mã dự án {project}. Đang chờ...", file=sys.stderr)
        phim = cho(project)
        tai_va_tach(phim["url"], a.ra)
        print(f"Xong: {a.ra} ({do_dai(a.ra):.1f} giây, giọng {a.giong}, {a.model}, tốc độ {toc_do or 1})")
    except (LoiAPI, RuntimeError, subprocess.CalledProcessError, OSError) as e:
        bao_loi("JSON2Video", e)


if __name__ == "__main__":
    main()
