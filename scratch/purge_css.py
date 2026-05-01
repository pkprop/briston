
import sys

def remove_ranges(file_path, ranges):
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    # ranges is a list of (start_line, end_line) 1-indexed inclusive
    # Sort ranges in reverse to avoid index shifting
    ranges.sort(key=lambda x: x[0], reverse=True)
    
    for start, end in ranges:
        print(f"Removing range {start} to {end}")
        del lines[start-1:end]
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.writelines(lines)

if __name__ == "__main__":
    target = r"c:\Users\LENOVO\OneDrive\Desktop\Office_Microsites\briston\styles\briston.css"
    ranges = [
        (921, 1235),   # Carousels (Owl, Slick)
        (1962, 3278),  # Blog Card, Blog Two, Blog Three, Blog Five
        (13342, 15432) # Shop, Cart, Checkout, Blog Details
    ]
    remove_ranges(target, ranges)
