"""Extract assets from the Mirror World sprite sheet."""
from pathlib import Path
from PIL import Image

SRC = Path(
    r"C:\Users\Administrator\.cursor\projects\c-Users-Administrator\assets"
    r"\c__Users_Administrator_AppData_Roaming_Cursor_User_workspaceStorage_55632b0d301701fcaab07c9827e3860b_images_image-9d19193e-e246-404c-b7ac-5d39de183a04.png"
)
OUT = Path(__file__).resolve().parent.parent / "public" / "assets"

W, H = 1024, 682


def box(x1: float, y1: float, x2: float, y2: float) -> tuple[int, int, int, int]:
    return (int(x1 * W), int(y1 * H), int(x2 * W), int(y2 * H))


def trim(img: Image.Image, threshold: int = 25) -> Image.Image:
    rgba = img.convert("RGBA")
    pixels = rgba.load()
    w, h = rgba.size
    min_x, min_y, max_x, max_y = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if r > threshold or g > threshold or b > threshold:
                min_x = min(min_x, x)
                min_y = min(min_y, y)
                max_x = max(max_x, x)
                max_y = max(max_y, y)
    if max_x <= min_x:
        return rgba
    pad = 4
    return rgba.crop(
        (
            max(0, min_x - pad),
            max(0, min_y - pad),
            min(w, max_x + pad + 1),
            min(h, max_y + pad + 1),
        )
    )


def row_crops(y1: float, y2: float, names: list[str], x_start: float, x_end: float) -> dict[str, tuple]:
    regions = {}
    n = len(names)
    width = (x_end - x_start) / n
    for i, name in enumerate(names):
        regions[name] = box(x_start + i * width, y1, x_start + (i + 1) * width, y2)
    return regions


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    img = Image.open(SRC)

    regions: dict[str, tuple[int, int, int, int]] = {}

    # Row 1 — buildings (left)
    regions.update(
        row_crops(
            0.065,
            0.265,
            ["cottage", "windmill", "castle", "steampunk", "temple", "pagoda"],
            0.01,
            0.49,
        )
    )

    # Row 1 — characters (right)
    regions.update(
        row_crops(
            0.065,
            0.265,
            ["knight", "mage", "farmer", "priestess", "blacksmith", "explorer"],
            0.51,
            0.99,
        )
    )

    # Row 2 — chests (upper left)
    regions.update(
        row_crops(
            0.295,
            0.375,
            ["chest-wood", "chest-gold", "chest-magic", "chest-red"],
            0.01,
            0.22,
        )
    )

    # Row 2 — items (lower left)
    regions.update(
        row_crops(
            0.375,
            0.455,
            ["item-sword", "item-fishing", "item-pickaxe", "item-watering", "item-seeds", "item-potion"],
            0.01,
            0.22,
        )
    )

    # Row 2 — market stalls
    regions.update(
        row_crops(
            0.295,
            0.455,
            ["stall-produce", "stall-fish", "stall-fruit", "stall-magic"],
            0.24,
            0.52,
        )
    )

    # Row 2 — players
    regions.update(
        row_crops(
            0.295,
            0.455,
            ["player-1", "player-2", "player-3", "player-4"],
            0.54,
            0.78,
        )
    )

    # Row 3 — mounts & pets
    regions.update(
        row_crops(
            0.485,
            0.615,
            ["mount-phoenix", "mount-unicorn", "mount-airship", "pet-corgi", "pet-sprout", "pet-cat", "pet-robot"],
            0.01,
            0.34,
        )
    )

    # Row 3 — resources
    regions.update(
        row_crops(
            0.485,
            0.615,
            [
                "res-wood",
                "res-stone",
                "res-ore",
                "res-crystal",
                "res-gold",
                "res-wheat",
                "res-tomato",
                "res-fish",
                "res-meat",
                "res-potion",
            ],
            0.36,
            0.62,
        )
    )

    # Row 3 — UI icons (4x4 grid)
    ui_names = [
        "ui-sword", "ui-shield", "ui-backpack", "ui-friends",
        "ui-mail", "ui-location", "ui-trophy", "ui-crown",
        "ui-hammer", "ui-scales", "ui-star", "ui-leaf",
        "ui-diamond", "ui-cart", "ui-handshake", "ui-gear",
    ]
    ui_x1, ui_x2 = 0.635, 0.985
    ui_y1, ui_y2 = 0.478, 0.628
    cols, rows = 4, 4
    for idx, name in enumerate(ui_names):
        c, r = idx % cols, idx // cols
        x1 = ui_x1 + c * (ui_x2 - ui_x1) / cols
        x2 = ui_x1 + (c + 1) * (ui_x2 - ui_x1) / cols
        y1 = ui_y1 + r * (ui_y2 - ui_y1) / rows
        y2 = ui_y1 + (r + 1) * (ui_y2 - ui_y1) / rows
        regions[name] = box(x1, y1, x2, y2)

    # Row 4 — environment tiles
    regions.update(
        row_crops(
            0.655,
            0.97,
            ["env-forest", "env-mountain", "env-farm", "env-beach", "env-snow", "env-volcano", "env-cyber"],
            0.01,
            0.99,
        )
    )

    manifest: dict[str, str] = {}
    name_folders = {
        "cottage": "buildings", "windmill": "buildings", "castle": "buildings",
        "steampunk": "buildings", "temple": "buildings", "pagoda": "buildings",
        "knight": "characters", "mage": "characters", "farmer": "characters",
        "priestess": "characters", "blacksmith": "characters", "explorer": "characters",
    }
    for name, coords in regions.items():
        folder = name.split("-")[0] if "-" in name else name_folders.get(name, "misc")
        dest_dir = OUT / folder
        dest_dir.mkdir(parents=True, exist_ok=True)
        cropped = trim(img.crop(coords))
        dest = dest_dir / f"{name}.png"
        cropped.save(dest, "PNG")
        manifest[name] = f"/assets/{folder}/{name}.png"
        print(f"Saved {dest.name} ({cropped.size})")

    print(f"\nTotal: {len(manifest)} assets")


if __name__ == "__main__":
    main()
