#!/usr/bin/env python3
"""
Helper script to convert profile image to base64 and embed in React component
Usage: python3 embed_profile_image.py path/to/your/image.jpg
"""

import sys
import base64
from pathlib import Path


def image_to_base64_data_url(image_path):
    """Convert image to base64 data URL"""
    image_path = Path(image_path)
    
    if not image_path.exists():
        print(f"Error: Image file not found: {image_path}")
        sys.exit(1)
    
    # Determine mime type
    suffix = image_path.suffix.lower()
    mime_types = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.webp': 'image/webp',
        '.gif': 'image/gif',
    }
    
    mime_type = mime_types.get(suffix, 'image/jpeg')
    
    # Read and encode
    with open(image_path, 'rb') as f:
        image_data = f.read()
    
    base64_data = base64.b64encode(image_data).decode('utf-8')
    data_url = f"data:{mime_type};base64,{base64_data}"
    
    # Generate TypeScript file
    ts_content = f'''// Auto-generated profile image - embedded as data URL
export const PROFILE_IMAGE_DATA_URL = "{data_url}";
'''
    
    output_file = Path(__file__).parent / 'src' / 'utils' / 'profileImageData.ts'
    output_file.parent.mkdir(parents=True, exist_ok=True)
    
    with open(output_file, 'w') as f:
        f.write(ts_content)
    
    print(f"✓ Image converted and saved to: {output_file}")
    print(f"✓ File size: {len(base64_data) / 1024:.2f} KB")
    print(f"✓ Data URL generated successfully!")
    return output_file


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print("Usage: python3 embed_profile_image.py <path_to_image>")
        print("\nExample: python3 embed_profile_image.py ~/Downloads/profile.jpg")
        sys.exit(1)
    
    image_path = sys.argv[1]
    output = image_to_base64_data_url(image_path)
    print(f"\n✓ Ready to use! Update your component to import from: src/utils/profileImageData.ts")
