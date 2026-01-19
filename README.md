# 🌿 SIP-MBG Bandar Lampung - Modern Calm Vibes Design

## 📋 Project Overview

**SIP-MBG Bandar Lampung** (Sistem Pantauan Gizi Masyarakat Bandar Lampung) adalah platform digital untuk transparansi gizi dan kesehatan masyarakat Bandar Lampung.

**Slogan:** Gizi Terjaga, Generasi Lampung Berjaya

---

## 🎨 Design System - Calm Vibes Palette

Inspirasi desain dari [ypmic.or.id](https://ypmic.or.id/) dengan palet warna yang menenangkan dan profesional:

### Color Palette

- **Primary Teal (Soft):** `#2E8B57` - Kepercayaan dan Pertumbuhan
- **Navy Blue (Dark):** `#1A365D` - Profesionalisme dan Keamanan
- **Slate Gray (Text):** `#475569` - Keterbacaan Optimal
- **Light Teal:** `#D0E8E0` - Aksen Lembut
- **Light Navy:** `#E7EEF8` - Background Subtle
- **Light Slate:** `#F1F5F9` - Neutral Light Background

### Design Philosophy

✨ **Clean** • **Professional** • **Accessible** • **Responsive** • **Modern**

---

## 📁 Project Structure

```
sip-mbg/
├── index.html                 # Home Page
├── css/
│   ├── style.css             # Original CSS (backup)
│   └── style-new.css         # Modern Calm Vibes CSS ⭐
├── js/
│   ├── script.js             # Original JS (backup)
│   └── script-new.js         # Enhanced JS with Chat Widget ⭐
├── assets/                   # Image Assets Folder
│   ├── news-kemenkes-2026.jpg
│   ├── news-sidak-sukarame.jpg
│   ├── news-distribusi-susu.jpg
│   ├── news-edukasi-nutrisi.jpg
│   ├── news-kolaborasi-umkm.jpg
│   └── news-dashboard-transparansi.jpg
└── pages/
    ├── profile.html          # Profile Page
    ├── news.html             # News & Articles Page
    ├── layanan-gizi.html     # Nutrition Services Page
    └── kontak-aduan.html     # Contact & Complaints Page
```

---

## ✨ Key Features

### 1. **Fully Responsive Design (Mobile First)**

- Optimized for smartphones, tablets, and desktops
- Touch-friendly UI elements
- Responsive typography and spacing
- Mobile-first CSS approach

### 2. **Live Communication - Chat Widget**

- Floating chat bubble (bottom-right corner)
- Real-time message interface (UI only)
- Auto-greeting on page load
- Smart response system based on keywords
- Smooth animations and transitions
- Accessible keyboard navigation

### 3. **Smooth Scrolling & Hover Animations**

- Cubic-bezier easing functions
- Card elevation on hover
- News card image zoom effect
- Smooth page transitions
- Fade-in animations on scroll

### 4. **Tapis Lampung Pattern Integration**

- Subtle geometric pattern in header and footer
- Represents local cultural identity
- Semi-transparent overlay for text readability
- Repeating linear gradients mimicking traditional patterns

### 5. **Perfect Navigation Linking**

- Active state styling on current page
- Smooth scroll anchors
- Breadcrumb-ready structure
- Mobile menu toggle
- Consistent navigation bar across all pages

---

## 🎯 Page Descriptions

### **Home (index.html)**

- Hero section with gradient background
- Impact counter with animated numbers
- Mission summary cards
- Recent news highlights
- Call-to-action sections

### **Profile (pages/profile.html)**

- Organization history and timeline
- Vision, Mission, and Core Values
- Coverage area of 11 districts in Bandar Lampung
- Government partnership information

### **News & Articles (pages/news.html)**

- 6 featured articles with image integration
- Category filters
- Newsletter subscription form
- Each article with rich media and metadata

### **Layanan Gizi (pages/layanan-gizi.html)**

- BMI Calculator (real-time calculation)
- Nutritional status categories
- Transparency dashboard with real-time data
- District-wise report tracking
- Nutrition tips and guidelines

### **Kontak & Aduan (pages/kontak-aduan.html)**

- Contact information with multiple channels
- Comprehensive complaint form
- FAQ section
- Live chat widget integration
- Form validation and submission handling

---

## 🚀 How to Use

### 1. **Asset Integration**

Create the `assets/` folder and add images:

```bash
mkdir assets/
# Add your images:
# - news-kemenkes-2026.jpg
# - news-sidak-sukarame.jpg
# - news-distribusi-susu.jpg
# - news-edukasi-nutrisi.jpg
# - news-kolaborasi-umkm.jpg
# - news-dashboard-transparansi.jpg
```

Or use placeholder image services:

```html
<img src="./assets/news-kemenkes-2026.jpg" alt="Description" />
<!-- Fallback: Use placeholder like: -->
<!-- src="https://via.placeholder.com/400x250?text=Kemenkes+2026" -->
```

### 2. **CSS & JS Setup**

All pages are already configured to use:

- **CSS:** `css/style-new.css` (Calm Vibes Design)
- **JS:** `js/script-new.js` (Chat Widget + Enhanced Features)

### 3. **Chat Widget Customization**

Edit `js/script-new.js` to customize:

```javascript
// Line 20-25: Initial greeting
initializeGreeting() {
  setTimeout(() => {
    this.addBotMessage('Your custom greeting here');
  }, 1000);
}

// Line 48-58: Response keywords
generateResponse(userMessage) {
  const responses = {
    'keyword': 'Your response here',
    // Add more keywords...
  };
}
```

### 4. **Color Customization**

Edit CSS variables in `css/style-new.css`:

```css
:root {
  --primary-teal: #2e8b57;
  --primary-navy: #1a365d;
  /* Modify colors here */
}
```

---

## 🎨 Modern CSS Features Used

✅ **CSS Grid & Flexbox** - Responsive layouts
✅ **CSS Custom Properties** - Easy theme management
✅ **CSS Gradients** - Beautiful color transitions
✅ **CSS Animations** - Smooth micro-interactions
✅ **CSS Transitions** - Hover and state changes
✅ **Box-shadow & Filters** - Depth and effects
✅ **Backdrop Filter** - Modern glass-morphism effects
✅ **CSS Containment** - Performance optimization

---

## ♿ Accessibility Features

- Semantic HTML5 structure
- ARIA labels and roles
- Skip-to-content link
- Proper heading hierarchy
- Sufficient color contrast (WCAG AA)
- Keyboard navigation support
- Focus indicators on interactive elements
- Form labels and hints
- Image alt attributes

---

## 📱 Responsive Breakpoints

```css
Desktop:    > 1024px (Full layout)
Tablet:     768px - 1024px (2-column grid)
Mobile:     480px - 768px (Single column with optimizations)
Small Mob:  < 480px (Minimal layout, touch-optimized)
```

---

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📊 Performance Optimizations

- Lazy loading images (data-src attribute)
- CSS minification ready
- Optimized animations (GPU acceleration)
- Efficient grid layouts
- Minimal external dependencies
- Semantic HTML for better parsing

---

## 🎯 UX/UI Best Practices Applied

1. **Visual Hierarchy** - Clear information structure
2. **Consistency** - Unified design language
3. **Feedback** - Hover states and interactions
4. **Accessibility** - Inclusive design for all users
5. **Performance** - Fast loading and smooth interactions
6. **Mobile First** - Optimized for smallest screens first
7. **User Control** - Chat widget can be toggled
8. **Error Prevention** - Form validation

---

## 📚 Integration Guide

### Adding New News Article

1. Add image to `assets/` folder
2. Update `news.html`:

```html
<article class="card news-card">
  <div class="news-image">
    <img src="../assets/your-image.jpg" alt="Article Title" />
  </div>
  <div class="card-body">
    <span class="news-date">Date</span>
    <h3 class="card-title">Title</h3>
    <p class="card-text">Description...</p>
  </div>
</article>
```

### Customizing Chat Responses

Edit keywords in `script-new.js` `generateResponse()` method to add:

```javascript
'masalah gizi': 'Kami siap membantu masalah gizi Anda...',
'distribusi': 'Informasi distribusi tersedia...',
```

---

## 🎉 Features Checklist

- ✅ Modern Calm Vibes color palette (Teal + Navy)
- ✅ YPMIC-inspired clean layout
- ✅ Fully responsive (Mobile First)
- ✅ Live Chat Widget (floating bubble)
- ✅ Smooth animations and hover effects
- ✅ Tapis Lampung pattern (header/footer)
- ✅ Perfect navigation linking with active states
- ✅ 5 interconnected pages
- ✅ Image assets folder integration
- ✅ Modern CSS & JS technologies
- ✅ Accessibility-first approach
- ✅ Performance optimized

---

## 📞 Support & Contact

**SIP-MBG Bandar Lampung**

- 📧 Email: info@sip-mbg.id
- 📱 Phone: +62 812 3456 789
- 📍 Location: Bandar Lampung, Lampung
- 🕐 Hours: Senin - Jumat, 08:00 - 16:00 WIB

---

## 📄 License

All rights reserved © 2025 SIP-MBG Bandar Lampung

---

## 🙏 Credits

Design inspired by [YPMIC](https://ypmic.or.id/) - Smart Indonesia Community Empowerment Foundation

Built with ❤️ for Bandar Lampung's nutritional health and community empowerment.

**Gizi Terjaga, Generasi Lampung Berjaya** 🌿
