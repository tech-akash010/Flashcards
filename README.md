# 🃏 Flashcard Tool

A minimalist flashcard application for effective memorization through visual and textual learning.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📚 Deck Management
- Create, rename, and delete flashcard decks
- View card count per deck
- All data persisted in localStorage

### 🃏 Flashcard System
- **Question side**: Text only
- **Answer side**: Optional image + explanatory text
- Images stored as Base64 (no backend required)

### 🔄 3D Card Flip Animation
- Realistic 180° Y-axis rotation
- Smooth 500ms transition
- Click/tap anywhere on card to flip
- Flip resets on navigation

### 📖 Study Mode
- Navigate with Previous/Next buttons
- Shuffle toggle for random order
- Continuous loop through deck
- "I Know This" / "Needs Practice" feedback buttons

### 📊 Progress Tracking
- Cards reviewed count
- Known cards count
- Needs practice count
- Reset stats option

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd Flashcards

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool & dev server
- **CSS Custom Properties** - Design system
- **localStorage** - Data persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── DeckPanel.jsx     # Deck management sidebar
│   ├── StudyArea.jsx     # Study mode interface
│   ├── Flashcard.jsx     # 3D flip card component
│   ├── CardEditor.jsx    # Add/edit cards form
│   └── Icons.jsx         # SVG icon components
├── App.jsx               # Main app with state
├── App.css
├── index.css             # Design system & styles
└── main.jsx              # Entry point
```

## 🎨 Design Philosophy

> *"A physical flashcard — but smarter, visual, and calm."*

- Images support memory
- Text supports understanding
- The flip reinforces recall

## 📝 License

MIT License - feel free to use this project for learning or personal use.

---

Made with ❤️ for effective learning
