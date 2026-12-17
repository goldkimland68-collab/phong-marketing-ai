#!/usr/bin/env python3
"""Gửi báo cáo về Telegram.

Ví dụ:
  python3 cong-cu/gui_telegram.py "Phòng Marketing · Tuần 51: đã xong 3 kịch bản"
  python3 cong-cu/gui_telegram.py "Báo cáo tuần" --file 08-bao-cao/2026-tuan-51.md
  python3 cong-cu/gui_telegram.py --tim-chat      # tìm mã nhóm sau khi thêm bot vào nhóm

Cần biến môi trường:
  TELEGRAM_BOT_TOKEN  mã bot do @BotFather cấp (bí mật, anh tự nhập trong phần cài đặt môi trường)
  TELEGRAM_CHAT_ID    mã nhóm hoặc người nhận (không bí mật)
"""
import argparse
import json
import os
import sys
import uuid

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import bao_loi, goi  # noqa: E402

GIOI_HAN = 4000  # Telegram cho tối đa 4096 ký tự mỗi tin


def goc():
    t = os.environ.get("TELEGRAM_BOT_TOKEN")
    if not t:
        raise RuntimeError("Chưa có TELEGRAM_BOT_TOKEN. Xem README.md, mục 'Telegram'.")
    return f"https://api.telegram.org/bot{t}"


def chat_id(a):
    c = a.chat or os.environ.get("TELEGRAM_CHAT_ID")
    if not c:
        raise RuntimeError("Chưa có TELEGRAM_CHAT_ID. Chạy: python3 cong-cu/gui_telegram.py --tim-chat")
    return c


def chia(van_ban):
    phan = []
    while len(van_ban) > GIOI_HAN:
        cat = van_ban.rfind("\n", 0, GIOI_HAN)
        cat = cat if cat > 0 else GIOI_HAN
        phan.append(van_ban[:cat])
        van_ban = van_ban[cat:].lstrip("\n")
    return phan + [van_ban]


def gui_tin(c, van_ban):
    for p in chia(van_ban):
        goi(goc() + "/sendMessage", {"chat_id": c, "text": p, "disable_web_page_preview": True})


def gui_file(c, duong_dan, chu_thich=""):
    ranh = uuid.uuid4().hex
    with open(duong_dan, "rb") as f:
        noi_dung = f.read()
    ten = os.path.basename(duong_dan)
    phan = []
    for k, v in (("chat_id", str(c)), ("caption", chu_thich[:1000])):
        phan.append(f'--{ranh}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    phan.append(f'--{ranh}\r\nContent-Disposition: form-data; name="document"; filename="{ten}"\r\nContent-Type: application/octet-stream\r\n\r\n'.encode() + noi_dung + b"\r\n")
    phan.append(f"--{ranh}--\r\n".encode())
    goi(goc() + "/sendDocument", b"".join(phan), {"Content-Type": f"multipart/form-data; boundary={ranh}"})


def tim_chat():
    d = goi(goc() + "/getUpdates")
    thay = {}
    for u in d.get("result", []):
        m = u.get("message") or u.get("channel_post") or u.get("my_chat_member") or {}
        ch = m.get("chat") or {}
        if ch.get("id") is not None:
            thay[ch["id"]] = ch.get("title") or ch.get("username") or ch.get("first_name") or ""
    if not thay:
        print("Chưa thấy nhóm nào. Anh thêm bot vào nhóm, nhắn một câu bất kỳ trong nhóm, rồi chạy lại.")
    for k, v in thay.items():
        print(f"TELEGRAM_CHAT_ID={k}    ({v})")


def main():
    ap = argparse.ArgumentParser(description="Gửi tin Telegram")
    ap.add_argument("noi_dung", nargs="?")
    ap.add_argument("--file", help="gửi kèm file (báo cáo, ảnh...)")
    ap.add_argument("--chat", help="mã người nhận, nếu khác TELEGRAM_CHAT_ID")
    ap.add_argument("--tim-chat", action="store_true", help="liệt kê các nhóm bot đã được thêm vào")
    a = ap.parse_args()
    try:
        if a.tim_chat:
            return tim_chat()
        if not a.noi_dung and not a.file:
            ap.error("thiếu nội dung")
        c = chat_id(a)
        if a.noi_dung:
            gui_tin(c, a.noi_dung)
        if a.file:
            gui_file(c, a.file, "" if a.noi_dung else os.path.basename(a.file))
        print("Đã gửi Telegram.")
    except Exception as e:  # noqa: BLE001
        bao_loi("Telegram", e)


if __name__ == "__main__":
    main()
