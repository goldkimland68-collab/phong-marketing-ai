#!/usr/bin/env python3
"""Chép kiến thức của phòng (hồ sơ việc, giáo trình, tủ mẫu, hồ sơ công ty...) vào app Phòng Marketing.

App đọc các file này khi giao việc cho từng người, nên mỗi khi sửa giáo trình,
tủ mẫu hay hồ sơ công ty thì chạy lại lệnh này rồi cập nhật app:

    python3 cong-cu/dong_bo_app.py

Kết quả nằm ở app-phong/kien-thuc/ (không đưa lên GitHub vì là bản chép,
gốc vẫn là các file trong kho). Không chép dữ liệu khách hay chủ nhà.
"""
import json
import pathlib
import re
import shutil
from datetime import datetime

GOC = pathlib.Path(__file__).resolve().parent.parent
RA = GOC / "app-phong" / "kien-thuc"


def doc(p):
    return (GOC / p).read_text(encoding="utf-8")


def ghi(ten, noi_dung):
    f = RA / ten
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(noi_dung, encoding="utf-8")


def bo_dau_trang(t):
    """Bỏ phần khai báo đầu file (--- ... ---) của hồ sơ việc, giáo trình."""
    if t.startswith("---"):
        cuoi = t.find("\n---", 3)
        if cuoi != -1:
            return t[cuoi + 4 :].lstrip("\n")
    return t


def lay_muc(t, tieu_de):
    """Lấy một mục '## <tiêu đề>' của CLAUDE.md, tới mục '## ' kế tiếp."""
    m = re.search(r"^## " + re.escape(tieu_de) + r".*?$(.*?)(?=^## |\Z)", t, re.S | re.M)
    return ("## " + tieu_de + m.group(1)).strip() if m else ""


def main():
    if RA.exists():
        shutil.rmtree(RA)
    quy_che = doc("CLAUDE.md")
    ghi("chung/quy-che.md", quy_che)
    ghi(
        "chung/quy-tac.md",
        "\n\n".join(x for x in (lay_muc(quy_che, "Quy tắc bắt buộc"), lay_muc(quy_che, "Hai việc chỉ anh làm")) if x),
    )
    for nguon, dich in [
        ("ho-so-cong-ty.md", "chung/ho-so-cong-ty.md"),
        ("tu-soat.md", "chung/tu-soat.md"),
        ("so-tay-bai-hoc.md", "chung/so-tay-bai-hoc.md"),
        ("so-lenh.md", "chung/so-lenh.md"),
        ("01-thi-truong/cau-hoi-khach.md", "chung/cau-hoi-khach.md"),
        ("gio-hang/gio-hang.csv", "chung/gio-hang.csv"),
    ]:
        ghi(dich, doc(nguon))
    # Phim: phim mẫu đã mổ xẻ, và mỗi seri gồm hồ sơ seri, các khung tháng, tập mới nhất
    mau = sorted((GOC / "10-phim" / "phim-mau").glob("*.md"))
    ghi("chung/phim-mau.md", "\n\n---\n\n".join(f.read_text(encoding="utf-8") for f in mau) or "(chưa có phim mẫu)")
    seri = []
    for thu_muc in sorted(p for p in (GOC / "10-phim").iterdir() if p.is_dir() and p.name != "phim-mau"):
        tap = sorted(thu_muc.glob("tap-*.md"))
        for f in [thu_muc / "ho-so-seri.md", *sorted(thu_muc.glob("khung-*.md")), *tap[-1:]]:
            if f.exists():
                seri.append(f"# FILE {f.relative_to(GOC)}\n\n" + f.read_text(encoding="utf-8"))
        if tap:
            seri.append(f"# Seri {thu_muc.name}: đã viết {len(tap)} tập ({tap[0].stem} đến {tap[-1].stem})")
    ghi("chung/phim-seri.md", "\n\n---\n\n".join(seri) or "(Chưa có seri nào. Bước đầu là Sếp lập hồ sơ seri và khung tháng.)")
    so = {"agents": 0, "skills": 0, "tu-mau": 0}
    for f in sorted((GOC / ".claude/agents").glob("*.md")):
        ghi("agents/" + f.name, bo_dau_trang(f.read_text(encoding="utf-8")))
        so["agents"] += 1
    for f in sorted((GOC / ".claude/skills").glob("*/SKILL.md")):
        ghi("skills/" + f.parent.name + ".md", bo_dau_trang(f.read_text(encoding="utf-8")))
        so["skills"] += 1
    for f in sorted((GOC / "tu-mau").glob("*.md")):
        if f.name != "README.md":
            ghi("tu-mau/" + f.name, f.read_text(encoding="utf-8"))
            so["tu-mau"] += 1
    ghi("phien-ban.json", json.dumps({"luc": datetime.now().strftime("%d/%m/%Y %H:%M"), **so}, ensure_ascii=False))
    print(f"Đã chép vào {RA.relative_to(GOC)}: {so['agents']} hồ sơ việc, {so['skills']} giáo trình, {so['tu-mau']} tủ mẫu, 8 file chung.")


if __name__ == "__main__":
    main()
