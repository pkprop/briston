
import os

def purge_css(file_path, ranges_to_remove):
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    # Sort ranges in descending order of start line to avoid index shifting
    ranges_to_remove.sort(key=lambda x: x[0], reverse=True)

    for start, end in ranges_to_remove:
        # 1-indexed to 0-indexed
        s_idx = start - 1
        e_idx = end  
        
        if s_idx < 0 or e_idx > len(lines):
            print(f"Range {start}-{end} out of bounds (Total lines: {len(lines)})")
            continue
            
        print(f"Removing range {start}-{end} (Indices {s_idx}-{e_idx-1})")
        del lines[s_idx:e_idx]

    with open(file_path, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print("Purge completed successfully.")

if __name__ == "__main__":
    css_file = r"c:\Users\LENOVO\OneDrive\Desktop\Office_Microsites\briston\styles\briston.css"
    # Fourth purge: Mass removal of unused Slider and Project variants
    ranges = [
        (6806, 7167), # Main Sliders 4, 5
        (7535, 7747), # Service Details + House Property
        (7748, 7910), # Project One
        (7911, 8361), # Project Five + Apartment Three
        (8506, 8700), # Project Two
        (8701, 9003), # Living Property
        (9004, 9168), # Property Three
        (9284, 9285), # Stray header
    ]
    purge_css(css_file, ranges)
