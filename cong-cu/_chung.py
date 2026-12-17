"""Hàm dùng chung cho các công cụ: gửi yêu cầu HTTP, đọc file đính kèm."""
import json
import sys
import urllib.error
import urllib.request

# Khi chạy trên máy chủ Claude, khóa API do mạng của môi trường tự gắn vào yêu cầu.
# Giá trị này chỉ để giữ chỗ; mạng sẽ thay bằng khóa thật.
GIU_CHO = "khoa-do-moi-truong-gan"


class LoiAPI(Exception):
    def __init__(self, ma, noi_dung):
        super().__init__(f"HTTP {ma}: {noi_dung[:600]}")
        self.ma = ma
        self.noi_dung = noi_dung


def goi(url, du_lieu=None, headers=None, phuong_thuc=None, thoi_gian=180):
    """Gửi yêu cầu, trả về JSON. du_lieu là dict (gửi JSON) hoặc bytes."""
    h = dict(headers or {})
    body = None
    if isinstance(du_lieu, (dict, list)):
        body = json.dumps(du_lieu).encode("utf-8")
        h.setdefault("Content-Type", "application/json")
    elif du_lieu is not None:
        body = du_lieu
    req = urllib.request.Request(url, data=body, headers=h, method=phuong_thuc or ("POST" if body is not None else "GET"))
    try:
        with urllib.request.urlopen(req, timeout=thoi_gian) as r:
            raw = r.read()
    except urllib.error.HTTPError as e:
        raise LoiAPI(e.code, e.read().decode("utf-8", "replace")) from None
    except urllib.error.URLError as e:
        raise LoiAPI(0, f"Không kết nối được: {e.reason}") from None
    return json.loads(raw.decode("utf-8")) if raw else {}


def doc_file(duong_dan):
    with open(duong_dan, encoding="utf-8") as f:
        return f.read()


def ghep_cau_hoi(cau_hoi, files):
    for f in files or []:
        cau_hoi += f"\n\n--- Nội dung file {f} ---\n{doc_file(f)}"
    return cau_hoi


def bao_loi(ten, e):
    print(f"[{ten}] Lỗi: {e}", file=sys.stderr)
    if isinstance(e, LoiAPI) and e.ma in (401, 403):
        print(f"[{ten}] Có thể chưa có khóa API, hoặc khóa sai. Xem README.md, mục 'Khóa API'.", file=sys.stderr)
    sys.exit(1)
