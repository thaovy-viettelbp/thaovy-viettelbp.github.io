import fnmatch
import os
import sys
from PIL import Image, ImageDraw, ImageFont

FONT = [
    "/root/.fonts/bvp2.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
DUOI = (".webp", ".jpg", ".jpeg", ".png")
CANH_NHO_NHAT = 500  # ảnh nhỏ hơn (ảnh thu nhỏ) bỏ qua

KHONG_DAU = [
    "assets/san-pham-so/anh/*",                     # mục Ảnh: toàn bộ là chân dung
    "assets/san-pham-so/sach/lua-chon-dung/1.*",    # bìa sách có ảnh tác giả
    "assets/san-pham-so/slide/thuc-chien-bia.*",
    "assets/san-pham-so/slide/lam-chu-ai/1.*",      # bìa
    "assets/san-pham-so/slide/lam-chu-ai/9.*",      # trang Kinh nghiệm × AI
    "assets/san-pham-so/slide/lam-chu-ai/24.*",     # trang cảm ơn
    "assets/hoc-lieu/thuc-chien/*/1.*#0",           # bìa 12 bộ thực chiến
    "assets/bai-viet/*/slide/1.*#0",                # bìa slide trong bài viết
]


def phong(co):
    for f in FONT:
        if os.path.exists(f):
            return ImageFont.truetype(f, co)
    return ImageFont.load_default()


def lop_dau(w, h, chu):
    """Lớp trong suốt cỡ w×h có chữ tên miền lặp chéo."""
    co = max(16, round(min(w, h * 16 / 9) * 0.026))
    f = phong(co)
    tam = Image.new("RGBA", (1, 1))
    x0, y0, x1, y1 = ImageDraw.Draw(tam).textbbox((0, 0), chu, font=f)
    tw, th = x1 - x0, y1 - y0
    cheo = int((w * w + h * h) ** 0.5) + tw * 2
    lop = Image.new("RGBA", (cheo, cheo), (0, 0, 0, 0))
    d = ImageDraw.Draw(lop)
    buoc_x, buoc_y = int(tw * 1.9), int(th * 7)
    for i, y in enumerate(range(0, cheo, buoc_y)):
        for x in range(-(i % 2) * buoc_x // 2, cheo, buoc_x):
            d.text((x + 1, y + 1), chu, font=f, fill=(0, 0, 0, 22))
            d.text((x, y), chu, font=f, fill=(255, 255, 255, 30))
    lop = lop.rotate(24, resample=Image.BICUBIC)
    l, t = (cheo - w) // 2, (cheo - h) // 2
    return lop.crop((l, t, l + w, t + h))


def bo_qua(tuong_doi):
    """Trả về (bỏ cả tệp?, tập trang bỏ qua)."""
    trang = set()
    for m in KHONG_DAU:
        mau, _, so = m.partition("#")
        if fnmatch.fnmatch(tuong_doi, mau):
            if not so:
                return True, trang
            trang.add(int(so))
    return False, trang


def dong_dau(duong, chu, bo_trang=frozenset()):
    im = Image.open(duong)
    w, h = im.size
    if min(w, h) < CANH_NHO_NHAT:
        return False
    dinh_dang = im.format
    goc = im.convert("RGBA")
    if w / h >= 3:  # dải slide nhiều trang
        tw = round(h * 16 / 9)
        mot = lop_dau(tw, h, chu)
        for i, x in enumerate(range(0, w, tw)):
            if i in bo_trang:
                continue
            goc.alpha_composite(mot.crop((0, 0, min(tw, w - x), h)), (x, 0))
    elif 0 in bo_trang:
        return False
    else:
        goc.alpha_composite(lop_dau(w, h, chu))
    if dinh_dang == "PNG":
        goc.save(duong, "PNG", optimize=True)
    elif dinh_dang == "JPEG":
        goc.convert("RGB").save(duong, "JPEG", quality=88, optimize=True, progressive=True)
    else:
        goc.convert("RGB").save(duong, "WEBP", quality=84, method=6)
    return True


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    ra, chu, ds = sys.argv[1], sys.argv[2], sys.argv[3:]
    dem = bo = 0
    for tm in ds:
        goc = os.path.join(ra, tm)
        if not os.path.isdir(goc):
            continue
        for thu_muc, _, tep in os.walk(goc):
            for t in sorted(tep):
                if not t.lower().endswith(DUOI) or "-nho." in t:
                    continue
                duong = os.path.join(thu_muc, t)
                ca_tep, trang = bo_qua(os.path.relpath(duong, ra).replace(os.sep, "/"))
                if ca_tep:
                    bo += 1
                    continue
                if trang:
                    bo += 1
                if dong_dau(duong, chu, trang):
                    dem += 1
    print(f"Đã đóng dấu {dem} ảnh; {bo} ảnh có chân dung được bỏ dấu (cả ảnh hoặc trang có chân dung).")


if __name__ == "__main__":
    main()
