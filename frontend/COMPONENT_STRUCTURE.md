# Component Structure

## Hero Component Organization

### Files:
- **Hero.jsx** - Component logic and structure
- **Hero.css** - All hero slider styles

### Hero.jsx
Contains:
- 3 slide configurations (data)
- Auto-advance timer (6 seconds)
- Navigation controls (prev/next)
- Dot navigation
- Event handlers

### Hero.css
Contains all styles for:
- `.hero` - Main container
- `.slide` - Individual slides
- `.slide-overlay` - Dark overlay
- `.slide-content` - Content wrapper
- `.slide-logo` - AG logo badge
- `.slide-badge` - "NOW OPEN" badge
- `.slide-title` - Main heading
- `.slide-tagline` - Tagline text
- `.slide-desc` - Description text
- `.slide-stats` - Statistics (25+)
- `.slide-buttons` - Button container
- `.hero-btn` - Button styles (primary, search, red)
- `.register-btn` - Register button
- `.slide-quote` - Student testimonial
- `.hero-search-bar` - Bottom search bar
- `.arrow` - Previous/Next controls
- `.dots` - Dot navigation
- Responsive breakpoints

### Slide-specific styles:
- `.slide-1` - Library/Research slide
- `.slide-2` - Admissions slide (centered layout)
- `.slide-3` - Campus building slide (with quote)

### Benefits of this structure:
✅ Clean separation of concerns
✅ Easy to maintain
✅ Styles scoped to Hero component
✅ No conflicts with other components
✅ Easy to find and edit hero-specific code

## Usage:
```jsx
import Hero from './components/Hero'

<Hero />
```

The Hero.css is automatically imported in Hero.jsx, so no need to import it separately in App.jsx.
