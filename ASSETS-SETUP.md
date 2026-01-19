<!-- ===============================================
     SIP-MBG Bandar Lampung - Asset Setup Guide
     =============================================== -->

# Asset Integration Guide

This guide helps you integrate images into your SIP-MBG website.

## 📁 Folder Structure

```
sip-mbg/
└── assets/
    ├── news-kemenkes-2026.jpg          (Hero image or news thumbnail)
    ├── news-sidak-sukarame.jpg         (Inspection/audit image)
    ├── news-distribusi-susu.jpg        (Distribution program image)
    ├── news-edukasi-nutrisi.jpg        (Education/training image)
    ├── news-kolaborasi-umkm.jpg        (Partnership/collaboration image)
    └── news-dashboard-transparansi.jpg (Dashboard/transparency image)
```

## 🖼️ Recommended Image Specifications

| Image           | Recommended Size | Aspect Ratio | Format  |
| --------------- | ---------------- | ------------ | ------- |
| News Thumbnails | 400x250px        | 16:9         | JPG/PNG |
| Hero Images     | 1200x400px       | 3:1          | JPG     |
| Card Images     | 600x400px        | 3:2          | JPG     |

## 📸 Image Content Suggestions

### 1. **news-kemenkes-2026.jpg**

- Health ministry guidelines document
- Nutritionist with healthy food
- Charts showing nutritional standards
- Any official health ministry material

### 2. **news-sidak-sukarame.jpg**

- Kitchen/dining facility inspection
- Food quality check
- Hygiene verification
- Team in action during inspection

### 3. **news-distribusi-susu.jpg**

- Children receiving milk
- Distribution activity
- Community gathering
- Health program implementation

### 4. **news-edukasi-nutrisi.jpg**

- Training/workshop session
- Mothers learning nutrition
- Educational materials
- Community education event

### 5. **news-kolaborasi-umkm.jpg**

- Business partnership meeting
- Local food producers
- Collaboration event
- Community business support

### 6. **news-dashboard-transparansi.jpg**

- Dashboard/analytics screen
- Data visualization
- Computer screen showing reports
- Technology/digital solution

## 🔗 Using Placeholder Images

If you don't have actual images yet, you can use free placeholder services:

### Option 1: Placeholder.com

```html
<img
  src="https://via.placeholder.com/400x250?text=Kemenkes+Standards"
  alt="Kemenkes Standards 2026"
/>
```

### Option 2: Lorem Picsum (Real Photos)

```html
<img
  src="https://picsum.photos/400/250?random=1"
  alt="Kemenkes Standards 2026"
/>
```

### Option 3: Unsplash API

```html
<img
  src="https://source.unsplash.com/400x250?health,nutrition"
  alt="Kemenkes Standards 2026"
/>
```

### Option 4: DiceBear Avatars

```html
<img
  src="https://api.dicebear.com/7.x/shapes/svg?seed=kemenkes"
  alt="Kemenkes Standards 2026"
/>
```

## 📝 Implementation Steps

### Step 1: Create Assets Folder

```bash
mkdir sip-mbg/assets
```

### Step 2: Add Images

Place your images in the `assets/` folder with the exact filenames listed above.

### Step 3: Verify Paths

Current implementation uses relative paths:

- For Home page: `./assets/filename.jpg`
- For Pages (in /pages/): `../assets/filename.jpg`

### Step 4: Test Display

Open each page in browser and verify images load correctly.

## 🎨 Image Optimization Tips

1. **Compression**
   - Use TinyPNG.com or ImageOptim
   - Target: 50-100KB per image
2. **Format Selection**

   - JPG: Photos, realistic images (best compression)
   - PNG: Graphics, text, transparent backgrounds
   - WebP: Modern format, better compression

3. **Responsive Images**
   - Create multiple sizes (small, medium, large)
   - Use srcset attribute for optimal delivery

Example with srcset:

```html
<img
  src="../assets/news-kemenkes-2026.jpg"
  srcset="
    ../assets/news-kemenkes-2026-sm.jpg  400w,
    ../assets/news-kemenkes-2026-md.jpg  800w,
    ../assets/news-kemenkes-2026.jpg    1200w
  "
  alt="Kemenkes Standards 2026"
  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 400px"
/>
```

## ✅ Verification Checklist

- [ ] Assets folder created in project root
- [ ] All 6 image files added to assets/
- [ ] Filenames match exactly (case-sensitive on Linux/Mac)
- [ ] Images are optimized (50-100KB each)
- [ ] Home page shows 3 news images
- [ ] News page shows all 6 article images
- [ ] No console errors about missing images
- [ ] Images display correctly on mobile
- [ ] Alt text displays if image fails to load

## 🚀 Advanced: Image CDN Integration

For production, consider using a CDN:

### Example with Cloudinary

```html
<img
  src="https://res.cloudinary.com/yourusername/image/upload/v1234567890/sip-mbg/news-kemenkes-2026.jpg"
  alt="Kemenkes Standards 2026"
/>
```

### Example with Imgix

```html
<img
  src="https://yourdomain.imgix.net/assets/news-kemenkes-2026.jpg?auto=compress&fit=crop&w=400&h=250"
  alt="Kemenkes Standards 2026"
/>
```

## 🆘 Troubleshooting

### Images not showing?

1. Check file names match exactly
2. Verify relative paths are correct
3. Check browser console for 404 errors
4. Ensure image files exist in assets folder

### Slow loading?

1. Compress images further
2. Consider WebP format
3. Implement lazy loading (already in code)
4. Use image CDN

### Wrong aspect ratio?

1. Edit CSS in `style-new.css`:

```css
.news-image {
  width: 100%;
  height: 240px; /* Adjust this value */
  /* ... */
}
```

---

**Happy uploading! 🎉 Your SIP-MBG website will look amazing with proper imagery.**
