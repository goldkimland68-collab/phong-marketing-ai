#!/usr/bin/env python3
"""Hỏi GPT (OpenAI) hoặc tạo ảnh.

Ví dụ:
  python3 cong-cu/hoi_gpt.py "Viết 3 câu mở đầu video về giá nhà cuối năm"
  python3 cong-cu/hoi_gpt.py "Soát lỗi bài này" --file 03-kich-ban/2026-tuan-51-video-1.md
  python3 cong-cu/hoi_gpt.py "Ảnh bìa: phòng khách sáng, tông xanh" --anh 03-tin-dang/anh/bia.png
  python3 cong-cu/hoi_gpt.py --liet-ke

Khóa: biến OPENAI_API_KEY (khi chạy trên máy riêng). Trên máy chủ Claude, khóa do mạng gắn vào.
Đổi model: biến OPENAI_MODEL, OPENAI_IMAGE_MODEL hoặc --model.
"""
import argparse
import base64
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import GIU_CHO, LoiAPI, bao_loi, ghep_cau_hoi, goi  # noqa: E402

GOC = "https://api.openai.com/v1"
MODEL_MAC_DINH = ["gpt-5-mini", "gpt-4.1-mini", "gpt-4o-mini"]
MODEL_ANH = ["gpt-image-1"]


def headers():
    return {"Authorization": "Bearer " + (os.environ.get("OPENAI_API_KEY") or GIU_CHO)}


def thu_lan_luot(models, lam):
    loi = None
    for m in models:
        try:
            return lam(m)
        except LoiAPI as e:
            loi = e
            if e.ma not in (400, 404) or "model" not in e.noi_dung.lower():
                raise
    raise loi


def hoi(cau_hoi, model=None):
    models = [model] if model else ([os.environ["OPENAI_MODEL"]] if os.environ.get("OPENAI_MODEL") else MODEL_MAC_DINH)
    d = thu_lan_luot(models, lambda m: goi(f"{GOC}/chat/completions", {"model": m, "messages": [{"role": "user", "content": cau_hoi}]}, headers()))
    return d["choices"][0]["message"]["content"]


def tao_anh(mo_ta, duong_dan, model=None):
    models = [model] if model else ([os.environ["OPENAI_IMAGE_MODEL"]] if os.environ.get("OPENAI_IMAGE_MODEL") else MODEL_ANH)
    d = thu_lan_luot(models, lambda m: goi(f"{GOC}/images/generations", {"model": m, "prompt": mo_ta, "size": "1024x1024", "n": 1}, headers(), thoi_gian=300))
    anh = d["data"][0]
    if anh.get("b64_json"):
        os.makedirs(os.path.dirname(os.path.abspath(duong_dan)), exist_ok=True)
        with open(duong_dan, "wb") as f:
            f.write(base64.b64decode(anh["b64_json"]))
        return f"Đã lưu ảnh: {duong_dan} (ảnh minh họa do AI tạo)"
    return f"Ảnh ở địa chỉ: {anh.get('url')}"


def main():
    ap = argparse.ArgumentParser(description="Hỏi GPT hoặc tạo ảnh")
    ap.add_argument("cau_hoi", nargs="?")
    ap.add_argument("--file", action="append", help="đính kèm nội dung file văn bản")
    ap.add_argument("--anh", metavar="DUONG_DAN", help="tạo ảnh từ mô tả và lưu vào đường dẫn này")
    ap.add_argument("--model")
    ap.add_argument("--liet-ke", action="store_true", help="liệt kê model dùng được")
    a = ap.parse_args()
    try:
        if a.liet_ke:
            for m in sorted(x["id"] for x in goi(f"{GOC}/models", headers=headers()).get("data", [])):
                print(m)
            return
        if not a.cau_hoi:
            ap.error("thiếu câu hỏi hoặc mô tả")
        if a.anh:
            print(tao_anh(a.cau_hoi, a.anh, a.model))
        else:
            print(hoi(ghep_cau_hoi(a.cau_hoi, a.file), a.model))
    except Exception as e:  # noqa: BLE001
        bao_loi("GPT", e)


if __name__ == "__main__":
    main()
