#!/usr/bin/env python3
"""Kiểm tra phòng đã kết nối được Gemini, GPT, giọng đọc, Telegram chưa. Không in ra khóa."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import doc_giong  # noqa: E402
import giong_json2video  # noqa: E402
import gui_telegram  # noqa: E402
import hoi_gemini  # noqa: E402
import hoi_gpt  # noqa: E402
from _chung import goi  # noqa: E402


def thu(ten, ham):
    try:
        print(f"[ĐƯỢC]  {ten}: {ham()}")
        return True
    except Exception as e:  # noqa: BLE001
        print(f"[CHƯA]  {ten}: {str(e)[:300]}")
        return False


def main():
    kq = [
        thu("Gemini", lambda: hoi_gemini.hoi("Trả lời đúng một chữ: OK").strip()[:40]),
        thu("GPT", lambda: hoi_gpt.hoi("Trả lời đúng một chữ: OK").strip()[:40]),
        thu("JSON2Video (giọng Adam, tài khoản của anh)", lambda: str(len(goi(giong_json2video.GOC, headers=giong_json2video.headers()).get("movies", []))) + " video gần đây trong tài khoản"),
        thu("ElevenLabs trực tiếp (dự phòng)", lambda: "có " + str(len(doc_giong.cac_giong())) + " giọng, Adam: " + doc_giong.tim_giong("Adam")[0]),
        thu("Telegram bot", lambda: "@" + goi(gui_telegram.goc() + "/getMe")["result"]["username"]),
        thu("Telegram nhóm nhận báo cáo", lambda: os.environ.get("TELEGRAM_CHAT_ID") or (_ for _ in ()).throw(RuntimeError("chưa có TELEGRAM_CHAT_ID"))),
    ]
    print(f"\n{sum(kq)}/{len(kq)} mục đã sẵn sàng.")


if __name__ == "__main__":
    main()
