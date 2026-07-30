import os
import sys
from PIL import Image

PUBLIC_DIR = r"d:\Project\Jago Towing\frontend\public"
FOTO_DIR = os.path.join(PUBLIC_DIR, "assets", "foto")
ROOT_FOTO_DIR = r"d:\Project\Jago Towing\assets\Foto"

MAX_PHOTO_DIM = 1920
JPEG_QUALITY = 82

def compress_jpeg(filepath):
    try:
        with Image.open(filepath) as img:
            original_size = os.path.getsize(filepath)
            
            # Convert RGBA/P to RGB if needed
            if img.mode in ('RGBA', 'P'):
                img = img.convert('RGB')
            
            w, h = img.size
            if max(w, h) > MAX_PHOTO_DIM:
                ratio = MAX_PHOTO_DIM / float(max(w, h))
                new_size = (int(w * ratio), int(h * ratio))
                img = img.resize(new_size, Image.Resampling.LANCZOS)
            
            # Save optimized
            img.save(filepath, 'JPEG', quality=JPEG_QUALITY, optimize=True, progressive=True)
            new_size_bytes = os.path.getsize(filepath)
            print(f"Compressed {os.path.basename(filepath)}: {original_size/1024/1024:.2f}MB -> {new_size_bytes/1024:.1f}KB")
    except Exception as e:
        print(f"Error compressing {filepath}: {e}")

def compress_png(filepath, max_dim=800):
    try:
        with Image.open(filepath) as img:
            original_size = os.path.getsize(filepath)
            w, h = img.size
            if max(w, h) > max_dim:
                ratio = max_dim / float(max(w, h))
                new_size = (int(w * ratio), int(h * ratio))
                img = img.resize(new_size, Image.Resampling.LANCZOS)
            
            img.save(filepath, 'PNG', optimize=True)
            new_size_bytes = os.path.getsize(filepath)
            print(f"Compressed {os.path.basename(filepath)}: {original_size/1024:.1f}KB -> {new_size_bytes/1024:.1f}KB")
    except Exception as e:
        print(f"Error compressing PNG {filepath}: {e}")

def fix_favicon(favicon_path, logo_nobg_path):
    try:
        if os.path.exists(logo_nobg_path):
            with Image.open(logo_nobg_path) as img:
                img = img.copy()
                img.thumbnail((64, 64), Image.Resampling.LANCZOS)
                # create square 64x64 background
                square = Image.new('RGBA', (64, 64), (0, 0, 0, 0))
                paste_pos = ((64 - img.width) // 2, (64 - img.height) // 2)
                square.paste(img, paste_pos)
                square.save(favicon_path, format='ICO', sizes=[(64, 64)])
                print(f"Fixed favicon.ico: {os.path.getsize(favicon_path)/1024:.1f}KB")
    except Exception as e:
        print(f"Error fixing favicon: {e}")

def main():
    print("--- Compressing Photos ---")
    for f in os.listdir(FOTO_DIR):
        ext = os.path.splitext(f)[1].lower()
        filepath = os.path.join(FOTO_DIR, f)
        if ext in ('.jpg', '.jpeg'):
            compress_jpeg(filepath)
        elif ext == '.png':
            compress_png(filepath, max_dim=1200)

    print("\n--- Compressing Root Logos ---")
    for logo_name in ['logo.png', 'logo-nobg.png']:
        logo_path = os.path.join(PUBLIC_DIR, logo_name)
        if os.path.exists(logo_path):
            compress_png(logo_path, max_dim=800)

    fav_path = os.path.join(PUBLIC_DIR, 'favicon.ico')
    logo_nobg = os.path.join(PUBLIC_DIR, 'logo-nobg.png')
    fix_favicon(fav_path, logo_nobg)

    # Sync to public/logo.png and public/logo-nobg.png inside assets/foto if exist
    for sublogo in ['logo.png', 'logo-nobg.png']:
        sub_path = os.path.join(FOTO_DIR, sublogo)
        if os.path.exists(sub_path):
            compress_png(sub_path, max_dim=800)

if __name__ == '__main__':
    main()
