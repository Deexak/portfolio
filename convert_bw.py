import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

def process_image(input_path, output_path):
    img = Image.open(input_path).convert('RGB')
    # convert to grayscale
    bw = ImageOps.grayscale(img)
    # increase contrast
    enhancer = ImageEnhance.Contrast(bw)
    bw = enhancer.enhance(2.0)  # strong contrast
    # optional: darken background by reducing brightness of low-intensity pixels
    # create a mask for bright subject using a simple threshold
    threshold = 30  # adjust as needed
    mask = bw.point(lambda p: 255 if p > threshold else 0)
    # apply black background
    black_bg = Image.new('L', bw.size, 0)
    result = Image.composite(bw, black_bg, mask)
    result.save(output_path)

if __name__ == '__main__':
    if len(sys.argv) != 3:
        print('Usage: python convert_bw.py <input> <output>')
        sys.exit(1)
    process_image(Path(sys.argv[1]), Path(sys.argv[2]))
