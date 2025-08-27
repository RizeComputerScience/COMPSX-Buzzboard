# Unit 2: BuzzBoard - Components

A social media feed built with React to demonstrate component-based architecture, props, and CSS styling.

## Setup

1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```

## Project Structure

```
buzzboard/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── PostCard.jsx
│   │   └── PostCard.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css (empty - Vite defaults removed)
├── package.json
└── README.md
```

## Components

### PostCard
Displays individual social media posts with:
- Username and avatar
- Post content
- Timestamp
- Like, comment, and share counts

### Header
Navigation bar with:
- BuzzBoard logo
- Navigation links
- New Post button

## Technologies

- React 18
- Vite
- CSS

## Key Concepts Demonstrated

- Component-based architecture
- Props for passing data between components
- Component-specific CSS files
- Array mapping to render lists
- React's one-way data flow