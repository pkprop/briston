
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
        e_idx = end  # end is inclusive in my ranges, so slice is [s_idx:e_idx]
        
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
    # Updated ranges for second purge
    ranges = [
        (3846, 4016),   # contact-two
        (7339, 8501),   # About
        (8729, 9028),   # Testimonials 3-5
        (9029, 9177),   # Gallery
        (9178, 9344),   # Package
        (9345, 9771),   # Team Details
        (11546, 11711), # Project Details + Why Choose
        (11827, 12269), # Faq
        (12270, 12590), # Instagram / Features
        (12591, 13295), # Room
        (13296, 13380), # Slide Text
        (13383, 13617), # Solution / Working Process / Profit Graph / Apartment Details / Contact Info / Error 404
    ]
    purge_css(css_file, ranges)
