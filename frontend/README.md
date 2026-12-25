# Awasthi Group of Institutions - Official Website

A complete, modern, and responsive React website for Awasthi Group of Institutions featuring advanced interactions, animations, and a comprehensive mega-menu navigation system.

## 🌟 Features

### Design & UI
- **Professional Design**: Clean, modern interface with institutional branding
- **Fully Responsive**: Perfect display on mobile, tablet, and desktop
- **Smooth Animations**: CSS transitions, animated counters, and interactive elements
- **Custom Color Scheme**: Maroon (#6e1327), Navy (#0b2341), Gold (#e8c16a)

### Interactive Components
- **Hero Slider**: Auto-rotating carousel with 3 slides, manual controls, and dot navigation
- **Mega Menu**: Dropdown navigation with multiple sections and sub-items
- **Animated Counters**: Numbers count up when scrolled into view
- **Expanding Panels**: Interactive campus life showcase
- **Testimonial Rotator**: Student testimonials with button controls
- **Collapsible FAQs**: Accordion-style "Why Choose Us" section
- **Quick Apply Form**: Admission application with validation
- **Fixed Bottom Bar**: Persistent call-to-action for admissions

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Mega menu navigation
│   │   ├── Hero.jsx             # Auto-rotating hero slider
│   │   ├── QuickApply.jsx       # Admission application form
│   │   ├── Stats.jsx            # Animated statistics counter
│   │   ├── About.jsx            # About section with image
│   │   ├── Programs.jsx         # Course cards (B.Tech, BBA, etc.)
│   │   ├── Placements.jsx       # Placement process steps
│   │   ├── CampusLife.jsx       # Expanding image panels
│   │   ├── WhyChoose.jsx        # FAQ accordion section
│   │   ├── Testimonials.jsx     # Student testimonials
│   │   ├── Facilities.jsx       # Facilities grid
│   │   ├── Tour.jsx             # Campus tour CTA
│   │   ├── Footer.jsx           # Footer with links
│   │   └── BottomBar.jsx        # Fixed bottom CTA bar
│   ├── App.jsx                  # Main application
│   ├── App.css                  # Component styles
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── public/
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

### Development

Start the development server:
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build

Create optimized production build:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📱 Sections Overview

### 1. **Header**
- Dual-level navigation (top bar + main menu)
- Mega menu with 7 main categories
- Responsive hamburger menu for mobile
- "Apply Now" CTA button

### 2. **Hero Slider**
- 3 auto-rotating slides (5-second intervals)
- Previous/Next arrow controls
- Dot navigation indicators
- Smooth fade transitions

### 3. **Quick Apply Form**
- 5-field admission application
- Real-time validation
- Course selection dropdown
- Form submission feedback

### 4. **Animated Stats**
- 4 key statistics
- Counter animation on scroll
- Number formatting (locale-aware)
- Intersection Observer API

### 5. **About Section**
- Two-column layout
- Feature checklist with custom icons
- Professional imagery

### 6. **Academic Programs**
- 4 course cards (B.Tech, BBA, B.Sc, B.Com)
- Image-based cards
- Hover effects
- Direct application links

### 7. **Placements**
- 4-step placement process
- Visual progress indicators
- Clean card layout

### 8. **Campus Life**
- 4 expanding image panels
- Smooth transition effects
- Interactive hover states
- Sports, Culture, Community, Library

### 9. **Why Choose Us**
- Collapsible accordion sections
- 4 key benefits
- Native HTML `<details>` elements

### 10. **Testimonials**
- 3 student testimonials
- Button-controlled rotation
- Smooth quote transitions

### 11. **Facilities**
- 6-item grid layout
- Modern facility showcase
- Visual hierarchy

### 12. **Campus Tour**
- Full-width CTA section
- Booking button
- Background overlay effect

### 13. **Footer**
- 5-column layout
- Quick links organized by category
- Logo and tagline
- Copyright notice

### 14. **Bottom Bar**
- Fixed position (always visible)
- Admissions reminder
- Quick "Apply Now" access

## 🎨 Styling System

### CSS Variables
```css
--maroon: #6e1327;  /* Primary brand */
--navy: #0b2341;    /* Secondary brand */
--gold: #e8c16a;    /* Accent color */
--soft: #faf6ef;    /* Background */
```

### Typography
- **Headers**: Merriweather (serif) - 700, 900 weights
- **Body**: Poppins (sans-serif) - 300, 400, 500, 600, 700 weights

### Responsive Breakpoints
- **Desktop**: 1000px+
- **Tablet**: 600px - 1000px
- **Mobile**: < 600px

## ⚙️ Key Technologies

- **React 19**: Latest React with hooks
- **Vite 6**: Lightning-fast build tool
- **CSS3**: Modern CSS with Grid, Flexbox, Custom Properties
- **Intersection Observer API**: Scroll-triggered animations
- **Google Fonts**: Professional typography

## 🔧 Customization Guide

### Update Content

**Courses** (`Programs.jsx`):
```jsx
const programs = [
  { img: 'url', title: 'Course', subtitle: 'Field' }
]
```

**Statistics** (`Stats.jsx`):
```jsx
const stats = [
  { number: 25, suffix: '+', label: 'Years' }
]
```

**Testimonials** (`Testimonials.jsx`):
```jsx
const voices = [
  { name: 'Name, Course', quote: 'Quote text' }
]
```

### Update Images
Replace Unsplash URLs with your own images:
- Hero slides: `Hero.jsx`
- Program cards: `Programs.jsx`
- Campus panels: `CampusLife.jsx`
- About section: `About.jsx`

### Update Colors
Modify CSS variables in `index.css`:
```css
:root {
  --maroon: #6e1327;
  --navy: #0b2341;
  --gold: #e8c16a;
  --soft: #faf6ef;
}
```

### Form Integration
Connect the Quick Apply form to your backend in `QuickApply.jsx`:
```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  // Add your API call here
  await fetch('/api/apply', {
    method: 'POST',
    body: JSON.stringify(formData)
  })
}
```

## 📊 Performance

- **Optimized Build**: Vite tree-shaking and code splitting
- **Image Loading**: Lazy loading recommended for production
- **Bundle Size**: ~237KB JS (gzipped: ~74KB)
- **CSS Size**: ~8KB (gzipped: ~2.5KB)

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- Replace placeholder images with actual campus photos
- Update contact information in `Footer.jsx`
- Connect forms to your admission system
- Replace sample testimonials with real student feedback
- Add Google Analytics or tracking as needed

## 🔒 Before Going Live

- [ ] Replace all placeholder images
- [ ] Update contact details
- [ ] Connect forms to backend
- [ ] Add real testimonials
- [ ] Set up analytics
- [ ] Test on all devices
- [ ] Verify all links
- [ ] Add favicon
- [ ] Configure SEO meta tags

## 📄 License

© 2027 Awasthi Group of Institutions. All Rights Reserved.

## 🤝 Support

For technical support or questions, contact the development team.
