#!/usr/bin/env python3
"""Chép lời nói trong một video hoặc file tiếng ra chữ (tiếng Việt), có mốc giây.

Phòng không nghe được tiếng, nhưng đọc được chữ. Dùng công cụ này để:
  - đọc lời thoại của phim mẫu, video đối thủ, video thô anh quay;
  - soát giọng AI đã đọc đúng lời chưa (so chữ chép được với lời đọc);
  - lấy mốc giây từng câu để làm phụ đề.

Ví dụ:
  python3 cong-cu/chep_loi.py video.mp4                      # in ra màn hình
  python3 cong-cu/chep_loi.py giong.mp3 --ra ra/giong.txt
  python3 cong-cu/chep_loi.py giong.mp3 --so 03-kich-ban/L05-video-1-giong-ai.txt   # so với lời đọc

Lần đầu trên một máy mới, công cụ tự cài bộ nhận dạng (khoảng 5 phút, tải nặng) vào
~/.cache/phong-mkt-stt, không đụng tới kho. Cần mạng tới openaipublic.azureedge.net
(anh đã cho phép 22/12/2026). Chạy bằng máy thường: 1 phút tiếng mất khoảng 25 giây.

Giới hạn, nói thật: chép đúng khoảng 9 phần 10 chữ. Hay sai tên riêng, từ địa phương,
s/x, d/gi/r. Đoạn chỉ có nhạc có khi bị chép thành câu vô nghĩa (công cụ đã lọc câu hay gặp).
Công cụ chỉ đọc ra CHỮ: giọng có hay, có giống người, có đúng cảm xúc không thì vẫn phải anh nghe.
Không đưa video có tên, số điện thoại khách vào đây rồi lưu kết quả lên kho.
"""
import argparse
import difflib
import os
import re
import subprocess
import sys
import tempfile

NHA = os.path.expanduser("~/.cache/phong-mkt-stt")
VENV_PY = os.path.join(NHA, "venv", "bin", "python")
MODEL_DIR = os.path.join(NHA, "model")
MODEL = "large-v3-turbo"
# Câu máy hay tự bịa khi gặp đoạn chỉ có nhạc hoặc im lặng
CAU_AO = ("subscribe cho kênh", "ghiền mì gõ", "đăng ký kênh để", "hẹn gặp lại các bạn trong những video")


def co_whisper():
    try:
        import whisper  # noqa: F401
        return True
    except Exception:  # noqa: BLE001
        return False


def vao_venv():
    """Chưa có bộ nhận dạng trong python đang chạy: cài vào ~/.cache rồi chạy lại bằng python ở đó."""
    if not os.path.exists(VENV_PY):
        print("Lần đầu: đang cài bộ nhận dạng tiếng nói (khoảng 5 phút)...", file=sys.stderr)
        os.makedirs(NHA, exist_ok=True)
        subprocess.run([sys.executable, "-m", "venv", os.path.join(NHA, "venv")], check=True)
        subprocess.run([VENV_PY, "-m", "pip", "install", "-q", "openai-whisper"], check=True)
    os.execv(VENV_PY, [VENV_PY, os.path.abspath(__file__)] + sys.argv[1:])


def tach_tieng(nguon, tam):
    wav = os.path.join(tam, "tieng.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", nguon, "-vn", "-ac", "1", "-ar", "16000", wav], check=True)
    return wav


def chep(nguon):
    import whisper

    os.makedirs(MODEL_DIR, exist_ok=True)
    m = whisper.load_model(MODEL, device="cpu", download_root=MODEL_DIR)
    with tempfile.TemporaryDirectory(prefix="chep-loi-") as tam:
        kq = m.transcribe(tach_tieng(nguon, tam), language="vi", fp16=False,
                          condition_on_previous_text=False, verbose=None)
    doan = []
    for s in kq["segments"]:
        chu = s["text"].strip()
        if not chu or any(a in chu.lower() for a in CAU_AO):
            continue
        doan.append((s["start"], s["end"], chu))
    return doan


def chuan(t):
    return re.sub(r"[^\w\s]", " ", t.lower(), flags=re.UNICODE).split()


def so_sanh(doan, file_loi):
    goc = chuan(open(file_loi, encoding="utf-8").read())
    nghe = chuan(" ".join(c for _, _, c in doan))
    ty_le = difflib.SequenceMatcher(None, goc, nghe, autojunk=False).ratio()
    print(f"\nSo với lời đọc: giống {ty_le * 100:.0f}% ({len(goc)} chữ trong lời đọc, {len(nghe)} chữ chép được).")
    if ty_le < 0.75:
        print("DƯỚI 75%: nhiều khả năng giọng đọc sai tiếng hoặc đọc thiếu. Dừng, báo Sếp, để anh nghe.")
    elif ty_le < 0.9:
        print("75 đến 90%: xem các chỗ lệch bên dưới (tên riêng, con số hay sai).")
    khac = [x for x in difflib.ndiff(goc, nghe) if x[0] in "+-"]
    if khac:
        print("Chỗ lệch (- có trong lời đọc mà không nghe thấy, + nghe thấy mà không có trong lời đọc):")
        print("  " + " ".join(khac[:80]))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("nguon", help="Video hoặc file tiếng (mp4, mp3, wav...)")
    p.add_argument("--ra", help="Ghi chữ ra file này (mặc định in ra màn hình)")
    p.add_argument("--so", help="File lời đọc .txt để so xem giọng đọc đúng chưa")
    a = p.parse_args()
    if not os.path.exists(a.nguon):
        sys.exit(f"Không thấy file: {a.nguon}")
    if not co_whisper():
        vao_venv()
    doan = chep(a.nguon)
    dong = [f"[{d:6.1f}-{c:6.1f}] {chu}" for d, c, chu in doan]
    if a.ra:
        os.makedirs(os.path.dirname(os.path.abspath(a.ra)) or ".", exist_ok=True)
        with open(a.ra, "w", encoding="utf-8") as f:
            f.write("\n".join(dong) + "\n")
        dai = doan[-1][1] if doan else 0
        print(f"Đã chép {len(doan)} câu, tới giây {dai:.0f} → {a.ra}")
    else:
        print("\n".join(dong))
    if a.so:
        so_sanh(doan, a.so)


if __name__ == "__main__":
    main()
