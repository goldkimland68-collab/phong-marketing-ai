#!/usr/bin/env python3
"""Tạo trang xem sản phẩm của một tuần (một file HTML, mở được trên máy cũ và điện thoại).

Ví dụ:
  python3 cong-cu/tao_trang_tuan.py 2026-tuan-51
  → trang-tuan/2026-tuan-51.html

Trang gồm: các lệnh giao trong tuần (từ so-lenh.md) và tiến độ từng lệnh,
tổng quan tuần, từng kịch bản video (chữ to để đọc khi quay), kế hoạch kênh,
báo cáo thị trường, báo cáo kiểm duyệt, và mỗi file kết quả ghi trong sổ lệnh.
Cần thư viện markdown: pip install markdown
"""
import datetime
import glob
import html
import os
import re
import sys
from zoneinfo import ZoneInfo

import markdown

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KHO = "https://github.com/goldkimland68-collab/phong-marketing-ai/blob/main/"


def doc(p):
    with open(os.path.join(GOC, p), encoding="utf-8") as f:
        return f.read()


def md(text):
    # Dòng hashtag như "#batdongsan #oceanpark" không phải tiêu đề: thêm \ để giữ nguyên chữ.
    text = re.sub(r"(?m)^#(?=[^#\s])", r"\\#", text)
    return markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])


def md_dong(text):
    """Chữ trong một ô bảng: in đậm, mã... nhưng không bọc <p>."""
    h = md(text).strip()
    return h[3:-4] if h.startswith("<p>") and h.endswith("</p>") else h


LOAI = {"01-thi-truong": "Dữ kiện", "02-kenh-tgd": "Kế hoạch", "03-kich-ban": "Bài",
        "03-tin-dang": "Tin đăng", "04-video": "Gói đăng", "05-da-duyet": "Kiểm duyệt",
        "06-khach-hang": "Khách", "07-cham-soc": "Tin khách", "08-bao-cao": "Báo cáo",
        "09-quang-cao": "Quảng cáo", "10-phim": "Phim"}


def nhan_phim(duong_dan):
    """Tên tab dễ hiểu cho file trong 10-phim/."""
    ten = os.path.basename(duong_dan)[:-3]
    if "phim-mau" in duong_dan:
        return "Phim mẫu"
    if ten.startswith("tap-"):
        return "Kịch bản " + ten.replace("tap-", "tập ").replace("-thu", " (thử)")
    if ten.startswith("ho-so-seri"):
        return "Nhân vật, seri"
    if ten.startswith("khung"):
        return "Khung truyện"
    if ten.startswith("hinh-chuan"):
        return "Mô tả hình, giọng"
    return "Phim"


def lenh_tuan(tuan):
    """Các dòng sổ lệnh có ngày giao trong tuần ISO: list of dict theo cột."""
    if not os.path.exists(os.path.join(GOC, "so-lenh.md")):
        return []
    nam, so = (int(x) for x in tuan.split("-tuan-"))
    cot, ra = None, []
    for d in doc("so-lenh.md").splitlines():
        if not d.startswith("|") or set(d) <= set("|-: "):
            continue
        o = [x.strip() for x in d.strip().strip("|").split("|")]
        if cot is None:
            cot = o
            continue
        hang = dict(zip(cot, o))
        m = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", hang.get("Ngày giao", ""))
        if m and datetime.date(int(m[3]), int(m[2]), int(m[1])).isocalendar()[:2] == (nam, so):
            ra.append(hang)
    return ra


def bo_tieu_de(text):
    """Bỏ dòng tiêu đề # đầu tiên (trang đã có tiêu đề riêng)."""
    return re.sub(r"\A\s*# [^\n]*\n", "", text, count=1)


def thong_tin_video(text):
    tieu_de = re.search(r"^# [^\n]*· ([^·\n]+)$", text, re.M)
    dang = re.search(r"^- Đăng: ([^\n]+)$", text, re.M)
    mo = re.search(r"^## 2\.[^\n]*\n> ([^\n]+)$", text, re.M)
    trang_thai = re.search(r"^- Trạng thái: ([^\n]+)$", text, re.M)
    return {
        "tieu_de": tieu_de.group(1).strip() if tieu_de else "",
        "dang": dang.group(1).strip() if dang else "",
        "mo": mo.group(1).strip() if mo else "",
        "trang_thai": re.sub(r"`", "", trang_thai.group(1)).strip() if trang_thai else "",
    }


def main():
    if len(sys.argv) != 2:
        sys.exit("Dùng: python3 cong-cu/tao_trang_tuan.py 2026-tuan-51")
    tuan = sys.argv[1]
    so = tuan.rsplit("-", 1)[-1]
    tuan_md = doc(f"tuan/{tuan}.md")
    khoang = re.search(r"^# Tuần \S+ \(([^)]*)\)", tuan_md, re.M)
    khoang = khoang.group(1) if khoang else ""

    muc = []  # (id, nhãn, html)
    videos = sorted(glob.glob(os.path.join(GOC, f"03-kich-ban/{tuan}-video-*.md")))
    the = []
    for i, p in enumerate(videos, 1):
        t = doc(os.path.relpath(p, GOC))
        v = thong_tin_video(t)
        rel = os.path.relpath(p, GOC)
        the.append(
            f'<a class="the" href="#video-{i}"><span class="so">Video {i}</span>'
            f"<strong>{html.escape(v['tieu_de'])}</strong>"
            f"<span class=\"mo\">“{html.escape(v['mo'])}”</span>"
            f"<span class=\"ngay\">Đăng: {html.escape(v['dang'])}</span></a>"
        )
        muc.append((f"video-{i}", f"Video {i}",
                    f'<p class="tt">{html.escape(v["trang_thai"])}</p>'
                    f'<h2 class="vt">{html.escape(v["tieu_de"])}</h2>' + md(bo_tieu_de(t)) + f'<p class="goc"><a href="{KHO}{rel}">Bản gốc trên GitHub</a></p>'))

    tong = ((f'<h2>{len(the)} video tuần này</h2><div class="cac-the">' + "".join(the) + "</div>" if the else "")
            + md(bo_tieu_de(tuan_md)))
    muc.insert(0, ("tong-quan", "Tổng quan", tong))
    tab = {os.path.relpath(p, GOC): f"video-{i}" for i, p in enumerate(videos, 1)}
    for duong_dan, id_, nhan in (
        (f"02-kenh-tgd/{tuan}.md", "ke-hoach", "Kế hoạch kênh"),
        (f"01-thi-truong/{tuan}.md", "thi-truong", "Thị trường"),
        (f"05-da-duyet/{tuan}-kiem-duyet.md", "kiem-duyet", "Kiểm duyệt"),
    ):
        if os.path.exists(os.path.join(GOC, duong_dan)):
            t = doc(duong_dan)
            tab[duong_dan] = id_
            muc.append((id_, nhan, md(t) + f'<p class="goc"><a href="{KHO}{duong_dan}">Bản gốc trên GitHub</a></p>'))

    # Tab "Lệnh": các lệnh giao trong tuần; mỗi file kết quả chưa có tab thì thêm tab.
    the_lenh = []
    for h in lenh_tuan(tuan):
        ma = h.get("Mã", "")
        link = []
        for dd in re.findall(r"`([^`]+)`", h.get("Kết quả", "")):
            thu_muc = dd.split("/")[0]
            if dd.endswith(".md") and thu_muc in LOAI and os.path.exists(os.path.join(GOC, dd)):
                if dd not in tab:
                    id_ = "f-" + re.sub(r"[^a-z0-9]+", "-", dd[:-3].lower()).strip("-")
                    nhan = f"{ma} {nhan_phim(dd) if thu_muc == '10-phim' else LOAI[thu_muc]}"
                    if any(n == nhan for _, n, _ in muc):
                        nhan += f" {sum(n.startswith(nhan) for _, n, _ in muc) + 1}"
                    tab[dd] = id_
                    muc.append((id_, nhan, md(doc(dd)) + f'<p class="goc"><a href="{KHO}{dd}">Bản gốc trên GitHub</a></p>'))
                link.append(f'<a href="#{tab[dd]}">{html.escape(os.path.basename(dd))}</a>')
            else:
                link.append(f'<a href="{KHO}{html.escape(dd)}">{html.escape(dd)}</a>')
        tt = h.get("Trạng thái", "")
        the_lenh.append(
            f'<div class="lenh"><p class="ma"><strong>{html.escape(ma)}</strong> · {html.escape(h.get("Mức", ""))}'
            f' · giao {html.escape(h.get("Ngày giao", ""))}</p>'
            f'<h3>{md_dong(h.get("Lệnh", ""))}</h3>'
            f'<p class="{"cho" if tt.startswith("Chờ anh") else "tt-lenh"}">{md_dong(tt)}</p>'
            f'<p>{md_dong(h.get("Các bước", ""))}</p>'
            + (f'<p class="kq">Kết quả: {" · ".join(link)}</p>' if link else "") + "</div>")
    if the_lenh:
        cho = sum('class="cho"' in x for x in the_lenh)
        muc.insert(0, ("lenh", "Lệnh", f'<h2>{len(the_lenh)} lệnh tuần này, {cho} lệnh chờ anh</h2>'
                       + "".join(the_lenh)
                       + f'<p class="goc"><a href="{KHO}so-lenh.md">Sổ lệnh đầy đủ trên GitHub</a></p>'))

    luc = datetime.datetime.now(ZoneInfo("Asia/Ho_Chi_Minh")).strftime("%H:%M ngày %d/%m/%Y")
    nav = "".join(f'<a href="#{i}" data-id="{i}">{html.escape(n)}</a>' for i, n, _ in muc)
    than = "".join(f'<section id="{i}" aria-label="{html.escape(n)}">{h}</section>' for i, n, h in muc)
    trang = MAU.replace("{{SO}}", so).replace("{{KHOANG}}", html.escape(khoang)).replace("{{LUC}}", luc) \
        .replace("{{NAV}}", nav).replace("{{THAN}}", than).replace("{{KHO}}", KHO.replace("/blob/main/", ""))
    ra = os.path.join(GOC, "trang-tuan", f"{tuan}.html")
    os.makedirs(os.path.dirname(ra), exist_ok=True)
    with open(ra, "w", encoding="utf-8") as f:
        f.write(trang)
    print(ra)


MAU = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tuần {{SO}} phòng marketing</title>
<meta name="claude:search" content="Trang xem một tuần của phòng marketing bất động sản: danh sách lệnh đã giao và tiến độ từng lệnh, kịch bản video cho tổng giám đốc quay, kế hoạch kênh, báo cáo thị trường và báo cáo kiểm duyệt. Người đọc chuyển giữa các mục bằng thanh tab, đọc lời thoại chữ to khi quay video. Giống một bản tin nội bộ hoặc một tập kịch bản.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap">
<style>
:root{color-scheme:light;--bg:#ffffff;--ink:#10223a;--mut:#4d5d72;--line:#dde6ef;--soft:#eef6fc;--band:#10223a;--bandink:#ffffff;--or:#ff7a1a;--sky:#4fb3e8;--link:#1b6fa8}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#0b1726;--ink:#e9f1f9;--mut:#a3b4c8;--line:#21375a;--soft:#12273f;--band:#050c16;--link:#8fd3ff}}
:root[data-theme=dark]{color-scheme:dark;--bg:#0b1726;--ink:#e9f1f9;--mut:#a3b4c8;--line:#21375a;--soft:#12273f;--band:#050c16;--link:#8fd3ff}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:64px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 'Be Vietnam Pro',system-ui,-apple-system,'Segoe UI',Arial,sans-serif;overflow-x:hidden}
a{color:var(--link)}
header{background:var(--band);color:var(--bandink);padding:28px max(5vw,16px) 22px;padding-left:max(max(5vw,16px),calc((100vw - 860px)/2 + max(5vw,16px)))}
header h1{margin:0;font-size:clamp(30px,4.4vw,46px);line-height:1.08}
header p{margin:8px 0 0;font-size:15px;color:#c9d6e4}
header a{color:#ffffff}
nav{position:sticky;top:0;z-index:2;display:flex;gap:4px;overflow-x:auto;padding:8px max(5vw,16px);padding-left:max(max(5vw,16px),calc((100vw - 860px)/2 + max(5vw,16px) - 16px));background:var(--bg);border-bottom:1px solid var(--line)}
nav a{flex:none;display:flex;align-items:center;min-height:44px;padding:0 16px;border-radius:12px;color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
nav a.on{background:var(--ink);color:var(--bg)}
nav a:focus-visible{outline:3px solid var(--sky);outline-offset:2px}
main{max-width:860px;margin:0 auto;padding:8px max(5vw,16px) 64px}
section{display:none}
section.on{display:block}
h2{font-size:26px;line-height:1.2;margin:32px 0 12px}
h3{font-size:19px;margin:24px 0 8px}
section>h2:first-child,.vt{margin-top:24px}
.tt{margin:24px 0 0;font-size:14px;color:var(--mut)}
.vt{font-size:clamp(26px,3.6vw,34px)}
blockquote{margin:12px 0;padding:14px 18px;background:var(--soft);border-radius:12px;font-size:21px;line-height:1.55}
blockquote p{margin:0}
table{border-collapse:collapse;width:100%;font-size:15px;display:block;overflow-x:auto}
th,td{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:var(--soft)}
code{font-family:Consolas,Menlo,monospace;font-size:14px;background:var(--soft);padding:1px 5px;border-radius:5px;overflow-wrap:anywhere}
pre{background:var(--soft);padding:12px;border-radius:10px;overflow-x:auto}
pre code{background:none;padding:0}
li{margin:4px 0}
.cac-the{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.the{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:14px;background:var(--soft);color:var(--ink);text-decoration:none}
.the:hover strong{text-decoration:underline}
.the .so{font-size:14px;font-weight:700;color:var(--or)}
.the strong{font-size:19px;line-height:1.3}
.the .mo{font-size:16px;color:var(--mut)}
.the .ngay{font-size:14px;font-weight:600}
.goc{margin-top:32px;font-size:15px}
.lenh{padding:16px 18px;border-radius:14px;background:var(--soft);margin:12px 0}
.lenh h3{margin:4px 0 8px;font-size:19px;line-height:1.35}
.lenh p{margin:6px 0}
.lenh .ma{font-size:15px;color:var(--mut)}
.lenh .cho{font-weight:700;color:var(--or)}
.lenh .kq{font-size:15px;overflow-wrap:anywhere}
footer{max-width:860px;margin:0 auto;padding:0 max(5vw,16px) 40px;font-size:14px;color:var(--mut)}
</style>
</head>
<body>
<header>
<h1>Tuần {{SO}} · Phòng Marketing GOLDKIM</h1>
<p>{{KHOANG}} · Bản chụp lúc {{LUC}} · <a href="{{KHO}}">Kho GitHub của phòng</a></p>
</header>
<nav aria-label="Các mục">{{NAV}}</nav>
<main>{{THAN}}</main>
<footer>Trang này là bản chụp từ kho GitHub, do Trưởng phòng tạo lại sau mỗi bước lớn.</footer>
<script>
{
var muc=[].slice.call(document.querySelectorAll('section')),nut=[].slice.call(document.querySelectorAll('nav a'));
function hien(){
 var id=(location.hash||'').slice(1);
 if(!document.getElementById(id)||id===''){id=muc[0].id}
 muc.forEach(function(s){s.className=s.id===id?'on':''});
 nut.forEach(function(a){a.className=a.getAttribute('data-id')===id?'on':''});
}
window.addEventListener('hashchange',function(){hien();window.scrollTo(0,0)});
hien();
}
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
