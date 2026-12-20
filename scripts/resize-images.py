"""Tạo bản ảnh nhỏ cho src/lib/image-loader.ts.

Chạy lại sau khi thêm hoặc thay ảnh trong public/assets/bao-trang:
    python3 scripts/resize-images.py
Mỗi ảnh webp sinh ra name-w{width}.webp cho các chiều rộng nhỏ hơn ảnh gốc.
Nhớ cập nhật VARIANT_WIDTHS trong image-loader.ts nếu đổi danh sách dưới đây.
"""
import re
from pathlib import Path
from PIL import Image

WIDTHS = [256, 480, 828, 1200]
ASSET_DIR = Path(__file__).resolve().parent.parent / "public" / "assets" / "bao-trang"

for src in sorted(ASSET_DIR.glob("*.webp")):
    if re.search(r"-w\d+$", src.stem):
        continue
    image = Image.open(src)
    for width in WIDTHS:
        if width >= image.width:
            continue
        height = round(image.height * width / image.width)
        out = src.with_name(f"{src.stem}-w{width}.webp")
        image.resize((width, height), Image.LANCZOS).save(out, "WEBP", quality=78, method=6)
        print(f"{out.name}: {out.stat().st_size // 1024} KB")
