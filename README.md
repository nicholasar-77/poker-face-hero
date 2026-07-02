# Poker Face Hero Reveal

A luxurious, interactive hero section for Poker Face LLC featuring a custom poker chip reveal animation.

## Features

✨ **Interactive Poker Chip** - 3D-style SVG chip that reveals customization on hover
🎰 **Spotlight Reveal Layer** - Canvas-based radial mask that follows cursor movement
📱 **Responsive Design** - Works seamlessly across desktop, tablet, and mobile
💫 **Smooth Animations** - Easing and transitions powered by requestAnimationFrame
🎨 **Luxury Aesthetic** - Gold, midnight black, and Vegas-inspired color palette

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React Icons

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx      # Fixed nav with logo and CTAs
│   ├── Hero.tsx            # Main hero section with mouse tracking
│   ├── GridBackground.tsx  # Animated grid pattern
│   ├── RevealLayer.tsx     # Canvas-based spotlight mask
│   └── PokerChip.tsx       # Interactive chip SVG
├── App.tsx                 # Root component
├── main.tsx                # Entry point
└── index.css               # Tailwind + fonts
```

## How It Works

1. **Mouse Tracking**: `Hero.tsx` uses `requestAnimationFrame` to smoothly track cursor position with easing
2. **Grid Animation**: Grid offset updates based on normalized cursor position for parallax effect
3. **Reveal Layer**: Canvas draws a radial gradient mask that follows the cursor
4. **Poker Chip**: SVG transitions between logo state and customization state based on cursor proximity

## Customization

- **Colors**: Edit color values in `tailwind.config.js` or inline styles
- **Chip Design**: Modify the SVG in `PokerChip.tsx`
- **Reveal Radius**: Change `SPOTLIGHT_R = 260` in `RevealLayer.tsx`
- **Text**: Update copy in `Hero.tsx`

## License

Proprietary - Poker Face LLC
