from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
RENDER_DIR = ROOT / "render-check-latest"


def make_sheet(page_name: str, output_name: str):
    paths = sorted(RENDER_DIR.glob(f"*/{page_name}"))
    if not paths:
        output_path = ROOT / output_name
        if output_path.exists():
            output_path.unlink()
        return
    thumb_width = 260
    thumb_height = 336
    label_height = 42
    cols = 4
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * thumb_width, rows * (thumb_height + label_height)), "white")
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default()

    for index, path in enumerate(paths):
        image = Image.open(path).convert("RGB")
        image.thumbnail((thumb_width - 16, thumb_height - 12))
        x = (index % cols) * thumb_width
        y = (index // cols) * (thumb_height + label_height)
        image_x = x + (thumb_width - image.width) // 2
        image_y = y + 6
        sheet.paste(image, (image_x, image_y))
        label = path.parent.name[:44]
        draw.text((x + 8, y + thumb_height + 8), label, fill=(30, 40, 36), font=font)

    sheet.save(ROOT / output_name)


def main():
    make_sheet("page-1.png", "render_contact_sheet_page_1.png")
    make_sheet("page-2.png", "render_contact_sheet_page_2.png")


if __name__ == "__main__":
    main()
