# How to Embed Your Profile Image

## Option 1: Using Python Script (Recommended - Embeds in Code)

This method converts your image to base64 and embeds it directly in the code files.

### Steps:

1. **Open Terminal/PowerShell** in the project folder
2. **Run the Python script:**
   ```bash
   python embed_profile_image.py "C:\path\to\your\profile.jpg"
   ```
   
   Replace `C:\path\to\your\profile.jpg` with the actual path to your image file.

3. **Example:**
   ```bash
   python embed_profile_image.py "D:\Downloads\profile.jpg"
   ```

4. **What happens:**
   - The script converts your image to base64
   - Creates a new file: `src/utils/profileImageData.ts`
   - Embeds the image data directly in the code
   - No external file needed!

5. **Update the component:**
   Once the script runs, update `src/components/ClassicPortfolio.tsx`:
   
   ```typescript
   import { PROFILE_IMAGE_DATA_URL } from "@/utils/profileImageData";
   
   // Then use it in the img tag:
   <img src={PROFILE_IMAGE_DATA_URL} alt={portfolio.name} />
   ```

---

## Option 2: Save Image File to Public Folder (Simple)

1. **Create the public folder** if it doesn't exist:
   - `d:\Portfolio\3d portfolio\public\`

2. **Save your image** as:
   - `d:\Portfolio\3d portfolio\public\profile.jpg`

3. **Refresh your browser** at http://localhost:8080/

---

## Troubleshooting

**Image still not showing?**
- Make sure the file path is exactly: `public/profile.jpg`
- Try refreshing the browser (Ctrl+F5 or Cmd+Shift+R)
- Check browser console for any 404 errors
- Make sure the image file is not corrupted

**Python script not working?**
- Make sure you have Python installed: `python --version`
- Provide the full path to your image file
- Try: `python3 embed_profile_image.py` instead of `python`

---

## Which Option Should I Choose?

- **Option 1 (Python)**: Better for deployment - image is embedded in the code
- **Option 2 (File)**: Simpler - just copy the file, but depends on external file

Both work! Choose based on your preference.
