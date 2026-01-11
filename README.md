# GrowthX Logo Animation

A recreation of the GrowthX Club logo animation using React + Vite with pure CSS animations.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```


### Build for Production

```bash
npm run build
```

## 🎯 Animation Overview

The animation consists of:

1. **Full Star** - 4-pointed star with concave sides, diagonal approach with rotation
2. **Half Star Outline** - Revealed from bottom-center like a spotlight
3. **Half Star Fill** - Wipes from left to right
4. **ELEVATE Text** - Slides up with letter-spacing expansion
5. **Replay Button** - Click to re-trigger the animation

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| **Vite** | Fast build tool with instant HMR |
| **React** | Component-based UI library |
| **Vanilla CSS** | Pure CSS keyframe animations |

### Why This Stack?

- **Vite + React**: Fast development, instant hot reload, optimized builds
- **Vanilla CSS**: Full control over animations, no external dependencies
- **No Lottie**: All animations built with pure CSS code
- **No Dynamic Imports**: Everything loads instantly on page load

## 📁 Project Structure

```
src/
├── main.jsx           # Entry point
├── App.jsx            # Root component
├── GrowthXLogo.jsx    # Animation component
├── GrowthXLogo.css    # Animation styles
└── index.css          # Global styles
```

## ✨ Features

- ✅ Auto-plays animation on page load
- ✅ Replay button to re-trigger animation
- ✅ Pure CSS animations (GPU accelerated)
- ✅ No external animation libraries
- ✅ Instant load, no dynamic imports
- ✅ Responsive design

## 📊 Animation Timeline

| Animation | Duration | Timing |
|-----------|----------|--------|
| Full Star | 3s | Diagonal approach + rotation |
| Outline | 1.5s | Spotlight reveal from bottom |
| Fill | 4s | Left-to-right wipe |
| SlideUp + Text | 0.6s | After both stars complete |

## 🤖 AI Usage

This project was developed with assistance from AI tools (Gemini) for:
- Understanding the assignment requirements
- Finding the best possible approach for implementation
- Assisting with CSS animations and SVG masks
- Debugging SVG mask geometry
- Optimizing CSS animation timing
- Code organization and best practices

---

**Built for GrowthX Club Frontend Assignment**