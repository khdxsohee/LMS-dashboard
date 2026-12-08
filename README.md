# Mentora - Professional LMS Dashboard

A modern, fully responsive **Learning Management System (LMS) Dashboard** built with vanilla HTML, CSS, and JavaScript. Features a beautiful pine & amber color palette, animated statistics, interactive charts, dark mode, and smooth micro-interactions.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-success?style=flat-square)
![Version](https://img.shields.io/badge/Version-2.4-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### 🎨 **Modern UI/UX**
- Clean, professional design with **pine green** and **marigold amber** color scheme
- Fully **responsive** layout (mobile, tablet, desktop)
- **Dark/Light mode** toggle with localStorage persistence
- Smooth animations and micro-interactions throughout

### 📊 **Interactive Components**
- **Resume Learning Spotlight** - SVG progress ring with animated completion
- **Animated Stats Band** - Count-up numbers, sparklines, and trend deltas
- **Course Cards** - Filterable grid with progress bars, bookmarks, and search
- **Activity Chart** - Pure SVG bar chart with tooltips, week/month toggle, and goal lines
- **Live Timeline** - Real-time "Now" indicator that moves with your clock
- **Notifications Dropdown** - Unread badges and mark-all-read functionality
- **Leaderboard** - XP-based ranking system with highlighted user position

### ⚡ **Smart Features**
- **Keyboard shortcuts** - Press `/` to focus search, `Esc` to close dropdowns
- **Toast notifications** - Confetti bursts on lesson completion
- **Search & Filter** - Real-time course filtering by status (All, In Progress, Completed, Saved)
- **Bookmark system** - Save courses for later with toggle state
- **Upcoming deadlines** - Visual timeline with color-coded urgency chips

---

## 🚀 Demo
[Click Here for Live Demo](https://khdxsohee.web.app/projects/LMS/index.html)

or

Open `index.html` in any modern browser - no build process required!

---

## 📁 Project Structure

```
LMS-dashboard/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling with CSS custom properties
├── app.js             # All interactivity, data, and animations
└── README.md          # This file
```

---

## 🛠️ Tech Stack

- **HTML5** - Semantic markup with accessibility in mind
- **CSS3** - Custom properties, Grid, Flexbox, animations, backdrop-filter
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **SVG** - Inline icons and charts for crisp rendering
- **Google Fonts** - Sora (display), IBM Plex Sans (body), IBM Plex Mono (mono)

---

## 💻 Installation

### Option 1: Clone the Repository

```bash
git clone https://github.com/khdxsohee/LMS-dashboard.git
cd LMS-dashboard
```

Then open `index.html` in your browser.

### Option 2: Download ZIP

1. Click the green **Code** button above
2. Select **Download ZIP**
3. Extract and open `index.html`

---

## 🎯 Usage

### Navigation
- Click sidebar items to switch views (currently Dashboard is active)
- Use the hamburger menu on mobile to open the sidebar drawer

### Courses
- **Filter** courses using the tabs: All, In Progress, Completed, Saved
- **Search** courses by title or instructor (or press `/`)
- **Bookmark** courses by clicking the bookmark icon
- **Continue** or **Start** a course with the button

### Resume Learning
- Click **"Mark complete"** to advance the lesson and see confetti 🎉
- Progress ring and bar update automatically
- Toast notifications confirm your actions

### Activity Chart
- Toggle between **Week** and **Month** views using the segmented control
- Hover over bars to see exact study hours
- Goal line shows your daily target

### Theme Toggle
- Click the sun/moon icon in the topbar to switch themes
- Your preference is saved locally

---

## 🎨 Customization

### Colors
Edit the CSS custom properties in `styles.css`:

```css
:root {
  --pine: #0E5A4A;        /* Primary brand color */
  --amber: #F5A524;       /* Accent color */
  --coral: #E4572E;       /* Warning/alert color */
  --blue: #2B7FD4;        /* Info color */
  --bg: #F3F5F1;          /* Background */
  --surface: #FFFFFF;     /* Card background */
}
```

### Data
Modify the `COURSES`, `ACTIVITY`, and `RESUME` objects in `app.js` to add your own content.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| **> 1180px** | Full 2-column layout with sidebar |
| **1020px** | Stats stack to 2x2 grid |
| **900px** | Sidebar becomes off-canvas drawer |
| **620px** | Single column, compact cards |

---

## 🌐 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Opera (latest)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**khdxsohee**

- GitHub: [@khdxsohee](https://github.com/khdxsohee)
- Repository: [LMS-dashboard](https://github.com/khdxsohee/LMS-dashboard)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📸 Screenshots

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light](https://github.com/user-attachments/assets/2a32d8fd-1374-49e5-9642-3b4ad307b17b) | ![Dark](https://github.com/user-attachments/assets/92e60eae-870e-4e52-b9f5-7d7ef0d2f4e6) |

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on [GitHub](https://github.com/khdxsohee/LMS-dashboard)!

---

**Built with ❤️ for learners everywhere**
