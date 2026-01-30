# TECHNOVA HACKFEST 2026 - Website

A complete, production-ready React.js hackathon website with cyberpunk-inspired design, built with Tailwind CSS.

## 🚀 Features

- **11 Complete Pages**: Home, About, Competitions (3), Schedule, Register, Prizes, Judges, Contact
- **Cyberpunk Design**: Neon effects, grid backgrounds, glitch animations
- **Fully Responsive**: Mobile-first design that works on all devices
- **Interactive Components**: Countdown timer, forms, animations
- **Modern Tech Stack**: React.js + Tailwind CSS + React Router

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Tailwind CSS** (if not already installed)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

## 🏃 Running the Project

Start the development server:

```bash
npm start
```

The website will open at [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

Create an optimized production build:

```bash
npm run build
```

## 📁 Project Structure

```
hackathon-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Competitions.js
│   │   ├── CodeSprint.js
│   │   ├── BugBusters.js
│   │   ├── InnovateX.js
│   │   ├── Schedule.js
│   │   ├── Register.js
│   │   ├── Prizes.js
│   │   ├── Judges.js
│   │   └── Contact.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Update Event Details

1. **Home Page** (`src/pages/Home.js`):
   - Update event date in countdown timer
   - Change college name and venue details

2. **Schedule** (`src/pages/Schedule.js`):
   - Modify event timeline as needed

3. **Contact** (`src/pages/Contact.js`):
   - Update email, phone, and address
   - Add social media links

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  'neon-cyan': '#00ffff',
  'neon-magenta': '#ff00ff',
  // Add your custom colors
}
```

### Modify Fonts

Update font imports in `src/App.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
```

## 🎯 Key Components

### Navbar
- Responsive navigation with mobile menu
- Active page highlighting
- CTA button for registration

### Footer
- Quick links
- Social media icons
- Contact information

### Forms
- Registration form with validation
- Contact form with email integration
- Dynamic team fields for hackathon

## 🌟 Features Showcase

- **Neon Effects**: Glowing text and borders
- **Grid Background**: Animated cyberpunk-style grid
- **Countdown Timer**: Real-time event countdown
- **Card Animations**: Hover effects and transitions
- **Responsive Design**: Mobile, tablet, and desktop optimized

## 📱 Pages Overview

1. **Home**: Hero section, countdown, highlights
2. **About**: Event details, vision, objectives
3. **Competitions**: Overview of all competitions
4. **CodeSprint**: DSA challenge details
5. **BugBusters**: Debugging contest info
6. **InnovateX**: Hackathon guidelines
7. **Schedule**: Event timeline
8. **Register**: Registration form
9. **Prizes**: Prize pool and rewards
10. **Judges**: Panel information
11. **Contact**: Contact form and details

## 🔧 Technologies Used

- **React.js 18**: UI framework
- **React Router 6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS
- **Custom CSS**: Animations and effects
- **Google Fonts**: Orbitron & Rajdhani

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

Feel free to customize and extend this template for your own events!

## 📞 Support

For questions or issues, please refer to the contact page or open an issue.

---

**Built with ⚡ for TECHNOVA HACKFEST 2026**
