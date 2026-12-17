#!/usr/bin/env python3
"""Đọc lời bằng giọng AI của ElevenLabs (mặc định giọng "Adam"), ra file mp3.

Ví dụ:
  python3 cong-cu/doc_giong.py --file 03-tin-dang/loi-doc-can-a.txt --ra ra/giong.mp3 --moc ra/words.json
  python3 cong-cu/doc_giong.py "Căn hộ hai phòng ngủ..." --ra ra/thu.mp3
  python3 cong-cu/doc_giong.py --liet-ke-giong      # xem các giọng có trong tài khoản

--moc: ghi mốc thời gian từng chữ (words.json) theo đúng định dạng của skill dựng video
       edit-video-bds-kinetic, để phụ đề khớp giọng đọc mà không cần nhận diện giọng nói.

Khóa: biến ELEVENLABS_API_KEY (hoặc khóa do mạng của môi trường gắn vào).
Đổi giọng: --giong "Tên giọng" hoặc mã giọng. Đổi model: biến ELEVENLABS_MODEL hoặc --model.
"""
import argparse
import base64
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chung import GIU_CHO, LoiAPI, bao_loi, doc_file, goi  # noqa: E402

GOC = "https://api.elevenlabs.io"
# Model hỗ trợ tiếng Việt, thử lần lượt
MODEL_MAC_DINH = ["eleven_turbo_v2_5", "eleven_flash_v2_5", "eleven_v3"]
ADAM_MAC_DINH = "pNInz6obpgDQGcFmaJgB"  # mã giọng Adam có sẵn của ElevenLabs


def headers():
    return {"xi-api-key": os.environ.get("ELEVENLABS_API_KEY") or GIU_CHO}


def cac_giong():
    return goi(f"{GOC}/v1/voices", headers=headers()).get("voices", [])


def tim_giong(ten):
    if len(ten) >= 20 and " " not in ten:
        return ten, ten  # đã là mã giọng
    try:
        for v in cac_giong():
            if v.get("name", "").lower().split(" ")[0] == ten.lower():
                return v["voice_id"], v["name"]
    except LoiAPI as e:
        if e.ma in (401, 403):
            raise
    if ten.lower() == "adam":
        return ADAM_MAC_DINH, "Adam"
    raise RuntimeError(f"Không tìm thấy giọng '{ten}'. Chạy --liet-ke-giong để xem tên giọng.")


def thanh_chu(alignment):
    """Gộp mốc từng ký tự thành mốc từng chữ: [{"w","s","e"}]."""
    ky_tu = alignment.get("characters", [])
    bd = alignment.get("character_start_times_seconds", [])
    kt = alignment.get("character_end_times_seconds", [])
    chu, cur, s, e = [], "", None, None
    for c, a, b in zip(ky_tu, bd, kt):
        if c.isspace():
            if cur:
                chu.append({"w": cur, "s": round(s, 3), "e": round(e, 3)})
            cur, s = "", None
            continue
        if s is None:
            s = a
        cur += c
        e = b
    if cur:
        chu.append({"w": cur, "s": round(s, 3), "e": round(e, 3)})
    return chu


def doc(van_ban, ra, giong="Adam", model=None, moc=None, toc_do=None):
    vid, ten = tim_giong(giong)
    models = [model] if model else ([os.environ["ELEVENLABS_MODEL"]] if os.environ.get("ELEVENLABS_MODEL") else MODEL_MAC_DINH)
    loi = None
    for m in models:
        body = {"text": van_ban, "model_id": m}
        if m != "eleven_v3":
            body["language_code"] = "vi"
        if toc_do:
            body["voice_settings"] = {"speed": toc_do}
        try:
            d = goi(f"{GOC}/v1/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128", body, headers(), thoi_gian=300)
            break
        except LoiAPI as e:
            loi = e
            if e.ma not in (400, 404, 422) or "model" not in e.noi_dung.lower():
                raise
    else:
        raise loi
    os.makedirs(os.path.dirname(os.path.abspath(ra)), exist_ok=True)
    with open(ra, "wb") as f:
        f.write(base64.b64decode(d["audio_base64"]))
    kq = f"Đã đọc bằng giọng {ten} (model {m}): {ra}"
    if moc:
        words = thanh_chu(d.get("alignment") or d.get("normalized_alignment") or {})
        with open(moc, "w", encoding="utf-8") as f:
            json.dump(words, f, ensure_ascii=False, indent=1)
        kq += f"\nMốc từng chữ: {moc} ({len(words)} chữ, dài {words[-1]['e'] if words else 0}s)"
    return kq


def main():
    ap = argparse.ArgumentParser(description="Đọc lời bằng giọng AI ElevenLabs")
    ap.add_argument("van_ban", nargs="?")
    ap.add_argument("--file", help="file .txt chứa lời đọc")
    ap.add_argument("--ra", help="file mp3 đầu ra")
    ap.add_argument("--moc", help="ghi mốc thời gian từng chữ ra file words.json")
    ap.add_argument("--giong", default=os.environ.get("ELEVENLABS_VOICE", "Adam"))
    ap.add_argument("--model")
    ap.add_argument("--toc-do", type=float, help="tốc độ đọc, ví dụ 0.95 hoặc 1.1")
    ap.add_argument("--liet-ke-giong", action="store_true")
    a = ap.parse_args()
    try:
        if a.liet_ke_giong:
            for v in cac_giong():
                print(f"{v.get('name')}\t{v.get('voice_id')}\t{v.get('category', '')}")
            return
        van_ban = doc_file(a.file) if a.file else a.van_ban
        if not van_ban or not a.ra:
            ap.error("cần lời đọc (văn bản hoặc --file) và --ra")
        print(doc(van_ban.strip(), a.ra, a.giong, a.model, a.moc, a.toc_do))
    except Exception as e:  # noqa: BLE001
        bao_loi("ElevenLabs", e)


if __name__ == "__main__":
    main()
