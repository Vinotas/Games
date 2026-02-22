# 🚀 Retro Space Shooter

A classic arcade-style vertical scrolling space shooter built with HTML5 Canvas and vanilla JavaScript, featuring pixel art from the Legacy Collection.

## 📦 Current Status: Milestone 1 - Core Gameplay ✅

**Fully playable!** All core mechanics are implemented.

### ✨ Features Implemented

- ✅ Player spaceship with smooth 8-directional movement
- ✅ Animated player ship with thrust effects (4 frames)
- ✅ Shooting mechanics with energy bolt projectiles (4 frame animation)
- ✅ Wave-based enemy spawning system
- ✅ Animated alien flying enemies with sine wave movement (8 frames)
- ✅ Enemy AI that shoots back
- ✅ Parallax scrolling space background (4 layers)
- ✅ Particle explosion effects
- ✅ Collision detection (AABB)
- ✅ Score system with points per enemy
- ✅ Lives system with invincibility frames
- ✅ Progressive wave difficulty
- ✅ HUD (Score, Lives, Wave counter)
- ✅ Start screen with controls
- ✅ Game over screen with stats
- ✅ Pause functionality (ESC key)
- ✅ Screen shake effects
- ✅ Retro CRT-style green UI

## 🎮 How to Play

### Running the Game

1. **Open `index.html` in your web browser**
   - Double-click the file, or
   - Right-click → Open with → Your browser
   - **Note**: Make sure the `Legacy Collection` folder is in the same directory

2. **Wait for assets to load** (progress bar will show)

3. **Click START GAME**

### Controls

| Key | Action |
|-----|--------|
| **Arrow Keys** or **WASD** | Move spaceship in 8 directions |
| **Spacebar** | Shoot energy bolts |
| **ESC** | Pause/Resume game |

### Gameplay

- 🎯 **Objective**: Survive waves of alien enemies and rack up points
- 💯 **Scoring**: 100 points per enemy destroyed
- ❤️ **Lives**: You start with 3 lives
- 🛡️ **Invincibility**: Brief invincibility after taking damage (ship flickers)
- 🌊 **Waves**: Each wave increases in difficulty (more enemies, faster spawns)
- 👾 **Enemies**: Alien ships move in sine wave patterns and shoot back

## 📁 Project Structure

```
Cursor Projects/
├── index.html              # Main game entry point
├── styles.css              # Retro CRT-style UI
├── GAME_SPEC.md           # Full game specification
├── README.md              # This file
│
├── js/                    # Game logic (modular architecture)
│   ├── game.js            # Main game loop and state management
│   ├── player.js          # Player spaceship class
│   ├── enemy.js           # Enemy alien class
│   ├── projectile.js      # Bullet/projectile class
│   ├── particle.js        # Particle system for explosions
│   └── utils.js           # Image loader and helper functions
│
└── Legacy Collection/     # Pixel art assets
    └── Assets/
        ├── Characters/
        │   └── alien-flying-enemy/sprites/     [Enemy sprites - 8 frames]
        ├── Misc/
        │   ├── spaceship-unit/Sprites/         [Player ship - 4 frames]
        │   └── Warped shooting fx/Bolt/        [Projectiles - 4 frames]
        └── Environments/
            └── space_background_pack/          [4 parallax layers]
```

## 🎨 Assets Used (Milestone 1)

All pixel art from **Legacy Collection**:

### Player
- `Misc/spaceship-unit/Sprites/ShipandThrust/frame1-4.png` (animated with thrust)

### Enemies
- `Characters/alien-flying-enemy/sprites/alien-enemy-flying1-8.png` (8-frame animation)

### Projectiles
- `Misc/Warped shooting fx/Bolt/Sprites/bolt1-4.png` (animated energy bolts)

### Background
- `Environments/space_background_pack/Blue Version/layered/`
  - `blue-back.png` (deep space layer)
  - `blue-stars.png` (star field)
  - `asteroid-1.png` (near asteroids)
  - `asteroid-2.png` (far asteroids)

## 🎯 Milestone 1 Acceptance Criteria

| Criteria | Status |
|----------|--------|
| Game loads and displays start screen | ✅ |
| Player can move ship in all directions smoothly | ✅ |
| Player can shoot projectiles continuously | ✅ |
| Enemies spawn in waves and move with patterns | ✅ |
| Projectiles destroy enemies on collision | ✅ |
| Score increases when enemy destroyed | ✅ |
| Player loses life on enemy collision/projectile | ✅ |
| Game over triggers at 0 lives | ✅ |
| Can restart game after game over | ✅ |
| All animations are smooth at 60 FPS | ✅ |
| Parallax background scrolls continuously | ✅ |
| Explosion particles on enemy death | ✅ |

## 🐛 Known Issues (Milestone 1)

- No sound effects yet (coming in Milestone 2)
- No power-ups yet (coming in Milestone 2)
- Only one enemy type (more coming in Milestone 2)
- No boss battles yet (coming in Milestone 3)
- Desktop only, no mobile controls yet (coming in Milestone 3)

## 🚀 Next: Milestone 2

**Planned Features:**
- Multiple enemy types with unique behaviors
- Power-up system (shields, weapons, health)
- Multiple weapon types (spread shot, pulse laser, charged)
- Sound effects for all actions
- Combo multiplier system
- Enhanced visual effects

See `GAME_SPEC.md` for full roadmap.

## 💻 Technical Details

### Technologies
- **HTML5 Canvas** - Rendering
- **Vanilla JavaScript** - Game logic (no frameworks)
- **CSS3** - UI styling with animations

### Performance
- **Target**: 60 FPS
- **Canvas Size**: 800x600px
- **Game Loop**: RequestAnimationFrame
- **Collision**: Axis-Aligned Bounding Box (AABB)

### Architecture Highlights
- Object-oriented design with ES6 classes
- Modular file structure
- State machine for game states (loading, menu, playing, paused, gameover)
- Efficient particle system with object pooling concepts
- Image preloading with progress tracking

## 🎓 Learning Resources

This game demonstrates:
- Canvas 2D rendering and animation
- Game loop design patterns
- Sprite animation techniques
- Parallax scrolling backgrounds
- Particle systems
- Collision detection algorithms
- State management
- Asset loading and management

## 📝 Credits

- **Pixel Art**: Legacy Collection
- **Game Design & Development**: Built with Claude Code
- **Inspiration**: Classic arcade shooters (Galaga, 1942, Raiden)

## 📜 License

Assets from Legacy Collection - see `Legacy Collection/public-license.pdf` for terms.

---

## 🎮 Have Fun!

Enjoy Milestone 1! Try to beat your high score and survive as many waves as possible.

**Pro Tips:**
- Keep moving! Stationary targets are easy prey
- Learn enemy movement patterns
- Use invincibility frames wisely after taking damage
- Don't rush into enemies - keep your distance

Ready for more? Check out `GAME_SPEC.md` to see what's coming in Milestones 2 & 3!
