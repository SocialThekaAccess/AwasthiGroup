# Design Implementation Notes

## Header/Navbar Design

### Structure
The header consists of two bars:

1. **Top Bar** (White background)
   - Left side: Quick links (CAMPUSES, INTERNATIONAL, LIBRARY, STUDENT SERVICES, CAREER, BLOGS, CONTACT US)
   - Right side: Phone number (+91 79789 04920)
   - Font: Small, uppercase, clean

2. **Main Bar** (White background)
   - Left: College.png logo image
   - Center: Main navigation menu (ABOUT, PROGRAMS, ACADEMICS, ADMISSIONS, CAMPUS LIFE, PLACEMENTS, RESEARCH & INNOVATION)
   - Right: Red "APPLY NOW" button

### Styling
- Clean white background
- Simple border separator between bars
- Hover effect: Text changes to maroon color with bottom border animation
- Logo: Actual college logo from assets/College.png
- Apply button: Bright red (#e31e24) with rounded corners

## Hero Slider Design

### 3 Unique Slide Layouts

#### Slide 1: Library/Research Focus
- Background: Library image
- Layout: Left-aligned content
- Content:
  - Title: "Learn.\nResearch.\nInnovate." (Large, bold)
  - Description: About facilities
  - Buttons: "VIEW CAMPUS TOUR" (outlined) + "Find Programme" (gray)
  - Bottom: "REGISTER NOW →" button (red)

#### Slide 2: Admissions Focus
- Background: Light colored (beige/gray)
- Layout: Centered content
- Content:
  - Logo: AG badge + text
  - Badge: "NOW OPEN" (yellow/gold)
  - Title: "ADMISSIONS 2027"
  - Tagline: "Your Future Starts Here"
  - Stats: "25+" with "YEARS OF EXCELLENCE" label (orange/brown)
  - Button: "READ MORE →" (red)
  - Bottom: "REGISTER NOW →" button

#### Slide 3: Campus Building Focus
- Background: Campus building image
- Layout: Split - left content + right quote
- Left content:
  - Title: "Shaping a\nBrighter Future\nFor Tomorrow"
  - Description: Mission statement
  - Button: "VIEW CAMPUS TOUR" (outlined)
  - Bottom: "REGISTER NOW →" button
- Right side:
  - Large quote mark
  - Student testimonial quote
  - Student name and course

### Bottom Search Bar (All Slides)
Fixed position bar at bottom with:
- "VIEW CAMPUS TOUR" button (left, outlined)
- Search input: "Find Programme" with search icon
- "REGISTER NOW →" button (red)
- "Talk to us" button (outlined)
- Background: Semi-transparent dark with blur effect

### Slider Controls
- Previous/Next arrows on sides
- Dot navigation at bottom (3 dots)
- Auto-advance every 6 seconds
- Smooth fade transitions

## Key Colors
- **Primary Red**: #e31e24 (Apply buttons, Register buttons)
- **Maroon**: #6e1327 (Hover states, accents)
- **Navy**: #0b2341 (Text, dark elements)
- **Gold/Yellow**: #e8c16a (Badges, "NOW OPEN")
- **Orange/Brown**: #d4874a (Stats background)
- **White**: #ffffff (Header background, text on dark)

## Typography
- **Headers**: Poppins/Merriweather - Bold, 900 weight
- **Body**: Poppins - Regular, 400-700 weights
- **Buttons**: Poppins - Bold, 700 weight
- **Navigation**: Poppins - Semi-bold, 600 weight

## Responsive Behavior
- **Desktop** (>1000px): Full navigation visible
- **Tablet** (600-1000px): Hamburger menu, simplified search bar
- **Mobile** (<600px): Minimal search bar, stacked layout

## Assets Used
- Logo: `src/assets/College.png`
- Slide images: Unsplash placeholders (replace with real campus photos)

## Interactive Elements
1. Navigation hover effects (color change + underline)
2. Button hover effects (lift + shadow)
3. Slider auto-advance
4. Search bar with backdrop blur
5. Mobile hamburger menu

## Notes for Production
- Replace Unsplash placeholder images with actual campus photos
- Verify phone number is correct
- Test all navigation links point to correct sections
- Ensure logo image is high quality for retina displays
- Test search functionality when backend is ready
