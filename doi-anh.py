#!/usr/bin/env python3
"""Thay một ảnh trong tệp hồ sơ AM bằng ảnh gốc (không nén lại).

Cách dùng: python3 doi-anh.py <ho-so-am.json> <loai> <tep-anh>
loai: chan-dung | qr | chia-se | bao-gia
"""
import base64
import json
import pathlib
import shutil
import sys

# loai -> (tên trường trong hồ sơ, định dạng chấp nhận)
LOAI = {
    "chan-dung": ("anh", ("jpeg", "png")),
    "qr": ("qr", ("jpeg", "png")),
    "chia-se": ("anhChiaSe", ("jpeg",)),
    "bao-gia": ("dauTrangBaoGia", ("png",)),
}


def main():
    if len(sys.argv) != 4 or sys.argv[2] not in LOAI:
        sys.exit(__doc__)
    ho_so = pathlib.Path(sys.argv[1])
    truong, cho_phep = LOAI[sys.argv[2]]
    anh = pathlib.Path(sys.argv[3]).read_bytes()

    if anh.startswith(b"\x89PNG\r\n\x1a\n"):
        dang = "png"
    elif anh.startswith(b"\xff\xd8"):
        dang = "jpeg"
    else:
        sys.exit("Ảnh phải là JPG hoặc PNG.")
    if dang not in cho_phep:
        sys.exit("Loại này cần ảnh " + " hoặc ".join(cho_phep).upper() + ".")
    if len(anh) > 2 * 1024 * 1024:
        sys.exit("Ảnh lớn hơn 2 MB, hãy thu nhỏ bớt.")

    van_ban = ho_so.read_text(encoding="utf-8")
    dau, cuoi = van_ban.index("{"), van_ban.rindex("}") + 1
    du_lieu = json.loads(van_ban[dau:cuoi])
    du_lieu[truong] = f"data:image/{dang};base64," + base64.b64encode(anh).decode()

    # Bản sao lưu giữ bản đầu tiên, đuôi .bak để trang không nhận nhầm
    sao_luu = ho_so.with_name(ho_so.name + ".bak")
    if not sao_luu.exists():
        shutil.copy2(ho_so, sao_luu)
    moi = van_ban[:dau] + json.dumps(du_lieu, ensure_ascii=False) + van_ban[cuoi:]
    ho_so.write_text(moi, encoding="utf-8")
    print(f"Đã thay ảnh {sys.argv[2]} ({len(anh) // 1024} KB).")


if __name__ == "__main__":
    main()
