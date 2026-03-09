from PIL import Image
import os
import glob
from collections import Counter

def get_dominant_colors(image_path, num_colors=3):
    try:
        image = Image.open(image_path)
        image = image.convert("RGB")
        image = image.resize((50, 50))
        pixels = list(image.getdata())
        counts = Counter(pixels)
        return counts.most_common(num_colors)
    except Exception as e:
        return str(e)

assets_dir = r"c:\Users\batzt\Desktop\women_of_tomorrow_organization\assets"
images = glob.glob(os.path.join(assets_dir, "*.jpeg"))
all_colors = []
for img in images:
    colors = get_dominant_colors(img, 1)
    if isinstance(colors, list):
        all_colors.extend([c[0] for c in colors])

if all_colors:
    c = Counter(all_colors)
    print("Most common colors across all images:")
    for color, count in c.most_common(5):
        print(f"RGB: {color}, Hex: #{color[0]:02x}{color[1]:02x}{color[2]:02x}")
else:
    print("No colors found.")
