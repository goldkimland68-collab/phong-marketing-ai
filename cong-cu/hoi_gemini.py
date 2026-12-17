#!/usr/bin/env python3
"""Hỏi Gemini (Google).

Ví dụ:
  python3 cong-cu/hoi_gemini.py "Giá căn hộ 2 phòng ngủ ở Thủ Đức tháng này?" --tim-google
  python3 cong-cu/hoi_gemini.py "Tóm tắt bảng số liệu" --file 08-bao-cao/so-lieu.csv
  python3 cong-cu/hoi_gemini.py --liet-ke          # xem các model dùng được

Khóa: biến GEMINI_API_KEY (khi chạy trên máy riêng). Trên máy chủ Claude, khóa do mạng gắn vào.
Đổi model: biến GEMINI_MODEL hoặc --model.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import GIU_CHO, LoiAPI, bao_loi, ghep_cau_hoi, goi  # noqa: E402

GOC = "https://generativelanguage.googleapis.com/v1beta"
MODEL_MAC_DINH = ["gemini-flash-latest", "gemini-2.5-flash"]


def headers():
    return {"x-goog-api-key": os.environ.get("GEMINI_API_KEY") or GIU_CHO}


def liet_ke():
    d = goi(f"{GOC}/models?pageSize=200", headers=headers())
    for m in d.get("models", []):
        if "generateContent" in m.get("supportedGenerationMethods", []):
            print(m["name"].removeprefix("models/"))


def hoi(cau_hoi, tim_google=False, model=None):
    body = {"contents": [{"role": "user", "parts": [{"text": cau_hoi}]}]}
    if tim_google:
        body["tools"] = [{"google_search": {}}]
    models = [model] if model else ([os.environ["GEMINI_MODEL"]] if os.environ.get("GEMINI_MODEL") else MODEL_MAC_DINH)
    loi = None
    for m in models:
        try:
            d = goi(f"{GOC}/models/{m}:generateContent", body, headers())
            break
        except LoiAPI as e:
            loi = e
            if e.ma != 404:
                raise
    else:
        raise loi
    c = (d.get("candidates") or [{}])[0]
    tra_loi = "".join(p.get("text", "") for p in c.get("content", {}).get("parts", []))
    nguon = []
    for g in c.get("groundingMetadata", {}).get("groundingChunks", []) or []:
        w = g.get("web") or {}
        if w.get("uri"):
            nguon.append(f"- {w.get('title') or 'nguồn'}: {w['uri']}")
    if nguon:
        tra_loi += "\n\nNguồn Google:\n" + "\n".join(dict.fromkeys(nguon))
    return tra_loi or f"(Gemini không trả lời. Lý do: {c.get('finishReason', 'không rõ')})"


def main():
    ap = argparse.ArgumentParser(description="Hỏi Gemini")
    ap.add_argument("cau_hoi", nargs="?")
    ap.add_argument("--tim-google", action="store_true", help="cho Gemini tìm trên Google Search")
    ap.add_argument("--file", action="append", help="đính kèm nội dung file văn bản (dùng nhiều lần được)")
    ap.add_argument("--model")
    ap.add_argument("--liet-ke", action="store_true", help="liệt kê model dùng được")
    a = ap.parse_args()
    try:
        if a.liet_ke:
            return liet_ke()
        if not a.cau_hoi:
            ap.error("thiếu câu hỏi")
        print(hoi(ghep_cau_hoi(a.cau_hoi, a.file), a.tim_google, a.model))
    except Exception as e:  # noqa: BLE001
        bao_loi("Gemini", e)


if __name__ == "__main__":
    main()
