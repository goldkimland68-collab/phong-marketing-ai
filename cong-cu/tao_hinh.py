#!/usr/bin/env python3
"""Tạo hình cho phim hoạt hình bằng máy vẽ của OpenAI (GPT), khổ ngang.

Dùng cho lệnh PHIM: tấm hình chuẩn của nhân vật, bối cảnh, ảnh mở đầu từng cảnh.
KHÔNG dùng để làm ảnh căn, ảnh dự án (quy tắc: không dùng ảnh AI thay ảnh thật).

Ví dụ:
  # Tấm hình chuẩn của một nhân vật (lời mô tả lấy từ hinh-chuan.md, để trong file .txt)
  python3 cong-cu/tao_hinh.py --file ra/mit.txt --ra 04-video/L08/hinh/mit.png

  # Ảnh một cảnh, bám theo hình chuẩn của nhân vật và bối cảnh (đính kèm làm mẫu)
  python3 cong-cu/tao_hinh.py --file ra/canh-01.txt --mau 04-video/L08/hinh/mit.png 04-video/L08/hinh/ngo.png \
      --ra 04-video/L08/hinh/canh-01.png

  python3 cong-cu/tao_hinh.py --kiem-tra      # chỉ xem khóa có dùng được không, không tốn tiền

Khóa: mạng của môi trường tự gắn khóa OpenAI (ô bảo mật). Chạy máy riêng thì đặt OPENAI_API_KEY.
MỖI ẢNH ĐỀU TỐN TIỀN trong tài khoản OpenAI của anh: chỉ chạy cho lời mô tả đã duyệt,
không chạy thử thừa. Công cụ in số ảnh đã tạo trong lần chạy để Sếp cộng sổ.
Ảnh không đưa lên GitHub nếu nặng; xem 04-video/README.md.
"""
import argparse
import base64
import mimetypes
import os
import sys
import uuid

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import GIU_CHO, LoiAPI, bao_loi, doc_file, goi  # noqa: E402

GOC = "https://api.openai.com/v1"
# 22/12/2026: tài khoản của anh thấy được gpt-image-2, 2.5 và 2.6 (flare, sunburst). Mặc định dùng gpt-image-2.
MODEL_ANH = ["gpt-image-2", "gpt-image-1.5", "gpt-image-1"]
CO = {"ngang": "1536x1024", "doc": "1024x1536", "vuong": "1024x1024"}


def headers():
    return {"Authorization": "Bearer " + (os.environ.get("OPENAI_API_KEY") or GIU_CHO)}


def ds_model(model):
    if model:
        return [model]
    if os.environ.get("OPENAI_IMAGE_MODEL"):
        return [os.environ["OPENAI_IMAGE_MODEL"]]
    return MODEL_ANH


def thu_lan_luot(models, lam):
    loi = None
    for m in models:
        try:
            return m, lam(m)
        except LoiAPI as e:
            loi = e
            if e.ma not in (400, 404) or "model" not in e.noi_dung.lower():
                raise
    raise loi


def nhieu_phan(truong, tep):
    """Đóng gói multipart/form-data: truong là dict chữ, tep là list (tên trường, đường dẫn)."""
    ranh = "----phongmkt" + uuid.uuid4().hex
    than = bytearray()
    for k, v in truong.items():
        than += f'--{ranh}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode("utf-8")
    for k, p in tep:
        loai = mimetypes.guess_type(p)[0] or "image/png"
        ten = os.path.basename(p)
        than += f'--{ranh}\r\nContent-Disposition: form-data; name="{k}"; filename="{ten}"\r\nContent-Type: {loai}\r\n\r\n'.encode("utf-8")
        with open(p, "rb") as f:
            than += f.read()
        than += b"\r\n"
    than += f"--{ranh}--\r\n".encode("utf-8")
    return bytes(than), f"multipart/form-data; boundary={ranh}"


def tao(mo_ta, ra, mau=None, co="ngang", chat_luong="medium", model=None):
    kich = CO[co]
    if mau:
        def lam(m):
            than, loai = nhieu_phan({"model": m, "prompt": mo_ta, "size": kich, "quality": chat_luong, "n": "1"},
                                    [("image[]", p) for p in mau])
            h = headers()
            h["Content-Type"] = loai
            return goi(f"{GOC}/images/edits", than, h, thoi_gian=600)
    else:
        def lam(m):
            return goi(f"{GOC}/images/generations",
                       {"model": m, "prompt": mo_ta, "size": kich, "quality": chat_luong, "n": 1}, headers(), thoi_gian=600)
    m, d = thu_lan_luot(ds_model(model), lam)
    anh = (d.get("data") or [{}])[0]
    if not anh.get("b64_json"):
        raise RuntimeError(f"Máy vẽ không trả ảnh: {str(d)[:300]}")
    os.makedirs(os.path.dirname(os.path.abspath(ra)) or ".", exist_ok=True)
    with open(ra, "wb") as f:
        f.write(base64.b64decode(anh["b64_json"]))
    dung = d.get("usage") or {}
    return m, dung


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("mo_ta", nargs="?", help="Lời mô tả hình (hoặc dùng --file)")
    p.add_argument("--file", help="File .txt chỉ chứa lời mô tả hình")
    p.add_argument("--ra", help="File ảnh ra (.png)")
    p.add_argument("--mau", nargs="*", default=[], help="Ảnh mẫu để bám theo (hình chuẩn nhân vật, bối cảnh), tối đa 4")
    p.add_argument("--co", choices=sorted(CO), default="ngang")
    p.add_argument("--chat-luong", choices=["low", "medium", "high"], default="medium")
    p.add_argument("--model")
    p.add_argument("--kiem-tra", action="store_true", help="Chỉ kiểm tra khóa, không tạo ảnh")
    a = p.parse_args()
    try:
        if a.kiem_tra:
            ds = sorted(x["id"] for x in goi(f"{GOC}/models", headers=headers()).get("data", []) if "image" in x["id"])
            print("Khóa OpenAI dùng được. Model vẽ hình thấy được: " + (", ".join(ds) or "(không thấy model nào có chữ image)"))
            return
        mo_ta = (doc_file(a.file) if a.file else a.mo_ta or "").strip()
        if not mo_ta or not a.ra:
            p.error("cần lời mô tả (hoặc --file) và --ra")
        for m in a.mau:
            if not os.path.exists(m):
                sys.exit(f"Không thấy ảnh mẫu: {m}")
        if len(a.mau) > 4:
            sys.exit("Tối đa 4 ảnh mẫu một lần.")
        model, dung = tao(mo_ta, a.ra, a.mau, a.co, a.chat_luong, a.model)
        print(f"Đã lưu: {a.ra} · model {model} · cỡ {CO[a.co]} · chất lượng {a.chat_luong}"
              + (f" · bám theo {len(a.mau)} ảnh mẫu" if a.mau else "")
              + " · 1 ảnh (tốn tiền tài khoản OpenAI)"
              + (f" · đơn vị tính tiền: {dung}" if dung else ""))
    except Exception as e:  # noqa: BLE001
        bao_loi("OpenAI (tạo hình)", e)


if __name__ == "__main__":
    main()
