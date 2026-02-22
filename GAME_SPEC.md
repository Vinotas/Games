# Retro Space Shooter - Game Specification

## 1. Game Overview

**Title:** Retro Space Shooter
**Genre:** Vertical Scrolling Shoot 'em Up (Shmup)
**Platform:** Web (Desktop & Mobile)
**Engine:** HTML5 Canvas + Vanilla JavaScript
**Art Style:** Pixel Art (Legacy Collection Assets)

### Core Concept
A classic arcade-style vertical scrolling space shooter where players pilot a spaceship, fight through waves of alien enemies, collect power-ups, and battle epic bosses. Progressive difficulty with satisfying retro aesthetics and audio.

---

## 2. Core Requirements

### Functional Requirements

#### FR-1: Player Controls
- **Desktop**: Arrow Keys / WASD for movement, Spacebar to shoot
- **Mobile**: Virtual joystick for movement, auto-shoot or tap-to-shoot button
- Smooth 8-directional movement
- Continuous fire when holding shoot button

#### FR-2: Enemy System
- Multiple enemy types with unique behaviors
- Wave-based spawning with progressive difficulty
- Enemies with health bars (for stronger units)
- Boss battles every 5 waves
- Enemies can shoot projectiles

#### FR-3: Weapons & Power-ups
- **Base Weapon**: Single bolt projectile
- **Power-ups**:
  - 🔵 **Spread Shot**: Fires 3 bolts in a spread pattern
  - ⚡ **Pulse Laser**: Rapid-fire energy pulses
  - 🔥 **Charged Shot**: Slower but more powerful shots
  - 🛡️ **Shield**: Absorbs 3 hits
  - ❤️ **Health**: Restores 1 life
- Power-ups drop from destroyed enemies (15% chance)

#### FR-4: Scoring & Progression
- Points awarded for destroying enemies
- Combo multiplier for consecutive kills
- Local high score storage (top 10)
- Progressive wave difficulty
- Lives system (start with 3 lives)

#### FR-5: Audio
- Background music (looping space theme)
- Sound effects:
  - Player shooting
  - Enemy shooting
  - Explosions (enemy destroyed)
  - Hit sounds (player damage)
  - Power-up collection
  - Boss appearance
  - Game over

#### FR-6: Visual Effects
- Particle explosions for destroyed units
- Hit flashes
- Parallax scrolling background
- Screen shake on player damage
- Muzzle flash effects

#### FR-7: UI/UX
- Start screen with controls explanation
- Game Over screen with final score
- High scores display
- HUD showing: Score, Lives, Current Wave, Active Power-up
- Pause menu (ESC key)
- Responsive design for mobile

### Non-Functional Requirements

#### NFR-1: Performance
- Maintain 60 FPS on modern browsers
- Smooth animations with no stuttering
- Efficient particle system (max 200 particles)

#### NFR-2: Compatibility
- Chrome, Firefox, Safari, Edge (latest 2 versions)
- Desktop: 1024x768 minimum resolution
- Mobile: iOS Safari 14+, Chrome Mobile 90+

#### NFR-3: Asset Loading
- Preload all assets before game start
- Loading screen with progress indicator
- Graceful fallback if assets fail to load

---

## 3. Development Milestones

Each milestone is **fully playable** and builds upon the previous one.

---

## 📦 MILESTONE 1: Core Gameplay Loop
**Status:** Foundation
**Deliverable:** Playable vertical shooter with basic mechanics
**Estimated Completion:** Week 1

### Features
✅ Player spaceship with keyboard controls
✅ Basic projectile shooting
✅ Single enemy type (alien flying enemy)
✅ Wave-based enemy spawning
✅ Collision detection (player vs enemy, projectiles vs enemies)
✅ Basic scoring system
✅ Lives system with game over
✅ Parallax scrolling space background
✅ Basic particle explosions
✅ Start screen and Game Over screen
✅ HUD (Score, Lives, Wave)

### Assets Used

#### Player Ship
```
Legacy Collection/Assets/Misc/spaceship-unit/Sprites/ShipandThrust/
├── frame1.png
├── frame2.png
├── frame3.png
└── frame4.png
```

#### Enemy (Alien Flying)
```
Legacy Collection/Assets/Characters/alien-flying-enemy/sprites/
├── alien-enemy-flying1.png
├── alien-enemy-flying2.png
├── alien-enemy-flying3.png
├── alien-enemy-flying4.png
├── alien-enemy-flying5.png
├── alien-enemy-flying6.png
├── alien-enemy-flying7.png
└── alien-enemy-flying8.png
```

#### Projectile
```
Legacy Collection/Assets/Misc/Warped shooting fx/Bolt/Sprites/
├── bolt1.png
├── bolt2.png
├── bolt3.png
└── bolt4.png
```

#### Background
```
Legacy Collection/Assets/Environments/space_background_pack/Blue Version/layered/
├── blue-back.png      (slowest layer)
├── blue-stars.png     (slow layer)
├── asteroid-1.png     (medium layer)
└── asteroid-2.png     (fast layer)
```

### Technical Implementation
- **Files**: `index.html`, `styles.css`, `game.js`, `player.js`, `enemy.js`, `projectile.js`, `particle.js`, `utils.js`
- **Game Loop**: RequestAnimationFrame at 60 FPS
- **Canvas Size**: 800x600px (scaled for different screens)
- **Collision**: AABB (Axis-Aligned Bounding Box)

### Acceptance Criteria
- [ ] Game loads and displays start screen
- [ ] Player can move ship in all directions smoothly
- [ ] Player can shoot projectiles continuously
- [ ] Enemies spawn in waves and move downward
- [ ] Projectiles destroy enemies on collision
- [ ] Score increases when enemy destroyed
- [ ] Player loses life on enemy collision
- [ ] Game over triggers at 0 lives
- [ ] Can restart game after game over

---

## 📦 MILESTONE 2: Enhanced Experience
**Status:** Polish & Content
**Deliverable:** Full arcade experience with variety and progression
**Estimated Completion:** Week 2

### New Features
✅ Multiple enemy types with unique behaviors
✅ Enemy projectile shooting
✅ Power-up system with 5 types
✅ Multiple weapon types (spread shot, pulse, charged)
✅ Enhanced particle effects
✅ Sound effects for all actions
✅ Combo multiplier system
✅ Invincibility frames with visual feedback
✅ Screen shake effects
✅ Enemy health bars (for tough enemies)
✅ Wave completion bonuses

### Additional Assets

#### Enemy Type 2 (Bipedal Unit)
```
Legacy Collection/Assets/Characters/bipedal-Unit/sprites/
├── bipedal-unit1.png
├── bipedal-unit2.png
├── bipedal-unit3.png
├── bipedal-unit4.png
├── bipedal-unit5.png
└── bipedal-unit6.png
```

#### Enemy Type 3 (Alien Walker) - Acts as mini-boss
```
Legacy Collection/Assets/Characters/alien-walking-enemy/Sprites/walk/
├── frame1.png
├── frame2.png
├── frame3.png
└── frame4.png
```

#### Weapon Types

**Spread Shot**
```
Legacy Collection/Assets/Misc/Warped shooting fx/crossed/Sprites/
├── crossed1.png
├── crossed2.png
├── crossed3.png
└── crossed4.png
```

**Pulse Laser**
```
Legacy Collection/Assets/Misc/Warped shooting fx/Pulse/Sprites/
├── pulse1.png
├── pulse2.png
├── pulse3.png
└── pulse4.png
```

**Charged Shot**
```
Legacy Collection/Assets/Misc/Warped shooting fx/charged/Sprites/
├── charged1.png
├── charged2.png
├── charged3.png
├── charged4.png
└── charged5.png
```

#### Enemy Projectiles
```
Legacy Collection/Assets/Misc/EnemyProjectile/
└── (enemy projectile sprites)
```

#### Power-up Visuals (using gems)
```
Legacy Collection/Assets/Misc/gems/spritesheets/
└── gems-spritesheet.png
```

#### Explosion Effects
```
Legacy Collection/Assets/Misc/Explosion/sprites/
├── (multiple explosion frame sprites)
```

#### Hit Effects
```
Legacy Collection/Assets/Misc/Hit/Sprites/
├── hit1.png
├── hit2.png
└── hit3.png
```

#### Additional FX
```
Legacy Collection/Assets/Misc/Grotto-escape-2-FX/sprites/
├── enemy-death/
├── electro-shock/
└── (other effect folders)
```

### Technical Additions
- **Power-up Manager**: Handles power-up spawning, collection, timers
- **Weapon System**: Modular weapon firing patterns
- **Audio Manager**: Sound effect pooling and music loop
- **Combo System**: Tracks kill streaks with timer
- **Enemy AI**: 3 different movement patterns

### Acceptance Criteria
- [ ] 3+ enemy types with different behaviors
- [ ] Enemies shoot projectiles at player
- [ ] Power-ups drop randomly and are collectable
- [ ] Each weapon type has unique firing pattern
- [ ] Sound effects play for all major actions
- [ ] Combo multiplier displays and increases score
- [ ] Player flickers when invincible
- [ ] Screen shakes on player hit
- [ ] Different explosion effects for different enemies

---

## 📦 MILESTONE 3: Production Ready
**Status:** Full Game
**Deliverable:** Complete, polished game ready for release
**Estimated Completion:** Week 3

### New Features
✅ Boss battles every 5 waves
✅ Mobile touch controls
✅ Background music with volume control
✅ Local high score system (top 10)
✅ Pause menu
✅ Settings menu (audio, controls)
✅ Responsive design for mobile
✅ Boss health bar UI
✅ Achievement/milestone notifications
✅ Particle trails for player ship
✅ Better enemy variety (5+ types)
✅ Wave transition effects
✅ Tutorial on first play

### Boss Assets

#### Boss 1 (Every 5 waves)
```
Legacy Collection/Assets/Misc/top-down-boss/PNG/sprites/boss/
├── _0000_Layer-1.png
├── _0001_Layer-2.png
├── _0002_Layer-3.png
└── (more boss sprite frames)
```

#### Boss Projectiles
```
Legacy Collection/Assets/Misc/top-down-boss/PNG/sprites/bolt/
├── _0000_Layer-2.png
└── _0001_Layer-1.png
```

#### Alternative Enemy Ships
```
Legacy Collection/Assets/Misc/Warped Vehicles Files/
└── (various vehicle sprites for enemy variety)

Legacy Collection/Assets/Misc/tank-unit/
└── (tank enemy sprites)

Legacy Collection/Assets/Misc/Warped Fast Ship Files/
└── (fast-moving enemy ships)
```

#### Additional Weapon Effects
```
Legacy Collection/Assets/Misc/Warped shooting fx/spark/
└── (spark effect sprites)

Legacy Collection/Assets/Misc/Warped shooting fx/waveform/
└── (waveform effect sprites)
```

### Mobile UI Assets
- Virtual joystick (created programmatically with canvas)
- Touch buttons (shoot, pause, special weapon)

### Technical Additions
- **Boss System**: State machine for boss phases and attack patterns
- **Mobile Input Handler**: Touch event management
- **LocalStorage Manager**: High score persistence
- **Audio Settings**: Volume sliders and mute toggles
- **Tutorial Overlay**: First-time player guidance
- **Responsive Canvas**: Adapts to screen size

### Boss Behavior Patterns
1. **Phase 1** (100% - 70% HP): Moves side-to-side, shoots straight projectiles
2. **Phase 2** (70% - 40% HP): Adds circular bullet pattern
3. **Phase 3** (40% - 0% HP): Rapid fire + summons minions

### Acceptance Criteria
- [ ] Boss appears every 5 waves with unique mechanics
- [ ] Boss has multi-phase behavior
- [ ] Mobile controls work smoothly on touchscreen
- [ ] Background music loops continuously
- [ ] Volume can be adjusted in settings
- [ ] High scores save and display correctly
- [ ] Game can be paused and resumed
- [ ] Game scales properly on mobile devices
- [ ] Tutorial shows on first play
- [ ] 5+ different enemy types in rotation
- [ ] Boss health bar displays prominently

---

## 4. Asset Directory Summary

### Complete Asset Paths Used

```
Legacy Collection/Assets/
│
├── Characters/
│   ├── alien-flying-enemy/sprites/          [Enemy Type 1]
│   ├── bipedal-Unit/sprites/                [Enemy Type 2]
│   ├── alien-walking-enemy/Sprites/walk/    [Enemy Type 3 - Mini-boss]
│   └── space-marine/Sprites/                [Future: playable character alternative]
│
├── Misc/
│   ├── spaceship-unit/Sprites/              [Player Ship - Primary]
│   ├── Warped Fast Ship Files/Sprites/      [Enemy Ships - Variety]
│   ├── Warped Vehicles Files/               [Enemy Ships - Additional]
│   ├── tank-unit/                           [Enemy Type 4]
│   ├── top-down-boss/PNG/sprites/           [Boss Enemy]
│   │
│   ├── Warped shooting fx/
│   │   ├── Bolt/Sprites/                    [Base Weapon]
│   │   ├── crossed/Sprites/                 [Spread Shot]
│   │   ├── Pulse/Sprites/                   [Pulse Laser]
│   │   ├── charged/Sprites/                 [Charged Shot]
│   │   ├── spark/                           [Additional Effects]
│   │   └── waveform/                        [Additional Effects]
│   │
│   ├── EnemyProjectile/                     [Enemy Bullets]
│   ├── gems/spritesheets/                   [Power-ups]
│   ├── Explosion/sprites/                   [Explosion FX]
│   ├── Hit/Sprites/                         [Hit FX]
│   ├── EnemyDeath/                          [Enemy Death FX]
│   └── Grotto-escape-2-FX/sprites/          [Additional FX]
│
└── Environments/
    └── space_background_pack/Blue Version/layered/  [Parallax Background]
```

---

## 5. Audio Requirements

### Sound Effects Needed
| Event | Description | Format |
|-------|-------------|--------|
| player_shoot | Laser blast | .mp3/.ogg |
| enemy_shoot | Alien weapon fire | .mp3/.ogg |
| explosion_small | Enemy destroyed | .mp3/.ogg |
| explosion_large | Boss/Player destroyed | .mp3/.ogg |
| hit | Player takes damage | .mp3/.ogg |
| powerup_collect | Pick up power-up | .mp3/.ogg |
| boss_appear | Boss warning | .mp3/.ogg |
| wave_complete | Wave cleared | .mp3/.ogg |
| game_over | Death sound | .mp3/.ogg |

### Music Tracks
| Track | Usage | Loop |
|-------|-------|------|
| menu_theme | Start screen | Yes |
| game_theme_1 | Waves 1-4 | Yes |
| game_theme_2 | Waves 5-9 | Yes |
| boss_theme | Boss battles | Yes |
| victory_theme | High score screen | No |

**Note**: Audio assets will need to be sourced separately or generated (not included in Legacy Collection)

---

## 6. Technical Architecture

### File Structure
```
/
├── index.html              # Main HTML entry
├── styles.css              # Global styles
├── GAME_SPEC.md           # This specification
│
├── js/
│   ├── main.js            # Game initialization
│   ├── game.js            # Core game loop
│   ├── player.js          # Player class
│   ├── enemy.js           # Enemy base class
│   ├── boss.js            # Boss class
│   ├── projectile.js      # Projectile class
│   ├── powerup.js         # Power-up class
│   ├── particle.js        # Particle system
│   ├── weapon.js          # Weapon system
│   ├── audio.js           # Audio manager
│   ├── input.js           # Input handler (keyboard + touch)
│   ├── ui.js              # UI manager
│   ├── storage.js         # LocalStorage manager
│   └── utils.js           # Utility functions
│
├── assets/
│   └── Legacy Collection/  # Pixel art assets (existing)
│
└── audio/                  # Audio files (to be added)
    ├── sfx/
    └── music/
```

### Core Classes

#### Game
- Manages game state (menu, playing, paused, gameover)
- Runs main game loop
- Handles scene transitions

#### Player
- Position, movement, health
- Weapon management
- Input handling
- Collision bounds

#### Enemy
- Base class for all enemies
- Movement patterns (sine, straight, circular)
- Shooting behavior
- Health and damage

#### Boss (extends Enemy)
- Multi-phase behavior
- Complex attack patterns
- State machine

#### Projectile
- Bullets for player and enemies
- Different projectile types
- Collision detection

#### PowerUp
- Type (weapon, shield, health)
- Collection behavior
- Visual effects

#### ParticleSystem
- Explosion particles
- Trail effects
- Performance optimization

### Game Loop (60 FPS)
```javascript
function gameLoop() {
    // 1. Update
    updateBackground();
    updatePlayer();
    updateEnemies();
    updateProjectiles();
    updatePowerUps();
    updateParticles();
    checkCollisions();

    // 2. Draw
    drawBackground();
    drawEntities();
    drawParticles();
    drawUI();

    requestAnimationFrame(gameLoop);
}
```

---

## 7. Scoring System

| Action | Points | Notes |
|--------|--------|-------|
| Destroy basic enemy | 100 | Type 1 aliens |
| Destroy medium enemy | 250 | Type 2-3 |
| Destroy heavy enemy | 500 | Mini-bosses |
| Destroy boss | 5000 | +1000 per phase |
| Collect power-up | 50 | Bonus points |
| Wave completion | 1000 | +500 per wave # |
| Combo (2x) | x1.5 | Kills within 2 seconds |
| Combo (3x) | x2 | 3 rapid kills |
| Combo (5x+) | x3 | 5+ rapid kills |

---

## 8. Difficulty Scaling

### Wave Progression
- **Waves 1-5**: Introduce basic enemies, slow spawn rate
- **Waves 6-10**: Add medium enemies, faster spawns
- **Waves 11-15**: Mix of all types, enemies shoot more
- **Waves 16+**: Maximum difficulty, more aggressive AI

### Boss Waves
- Wave 5, 10, 15, 20... (every 5 waves)
- Each boss slightly harder than last
- Boss HP increases by 20% each time

---

## 9. Definition of Done

### Milestone 1
- ✅ All acceptance criteria met
- ✅ No critical bugs
- ✅ Runs at 60 FPS
- ✅ Can complete 3 waves
- ✅ Code reviewed and refactored

### Milestone 2
- ✅ All Milestone 1 + 2 features working
- ✅ 3+ enemy types functional
- ✅ All power-ups working
- ✅ Sound effects implemented
- ✅ Can reach wave 10
- ✅ No memory leaks

### Milestone 3 (Final)
- ✅ All planned features complete
- ✅ Boss battles working
- ✅ Mobile controls tested on devices
- ✅ High scores persist correctly
- ✅ No console errors
- ✅ Cross-browser tested
- ✅ Performance optimized
- ✅ Documentation complete
- ✅ Ready for deployment

---

## 10. Testing Checklist

### Functional Testing
- [ ] Player movement (all directions)
- [ ] Shooting mechanics (all weapon types)
- [ ] Enemy spawning and behavior
- [ ] Collision detection accuracy
- [ ] Power-up collection and effects
- [ ] Boss behavior and phases
- [ ] Score calculation
- [ ] High score saving/loading
- [ ] Audio playback
- [ ] Pause/Resume
- [ ] Game over flow

### Device Testing
- [ ] Chrome (Windows, Mac, Linux)
- [ ] Firefox (Windows, Mac, Linux)
- [ ] Safari (Mac, iOS)
- [ ] Edge (Windows)
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

### Performance Testing
- [ ] Maintains 60 FPS during intense scenes
- [ ] Memory usage stable over 30 min play
- [ ] Asset loading time < 5 seconds
- [ ] No frame drops during boss battles

---

## 11. Future Enhancements (Post-Launch)

### Potential Features
- 🎮 Local 2-player co-op
- 🌟 Unlock different ships with unique abilities
- 📊 Statistics tracking (total enemies killed, accuracy, etc.)
- 🏆 Achievement system
- 💾 Cloud save (with account system)
- 🎨 Multiple background themes
- 🔊 Custom soundtrack playlist
- 📱 Progressive Web App (PWA) for offline play
- 🎯 Challenge modes (survival, time attack)
- 🤖 Online leaderboards

---

## 12. Known Limitations

- Audio requires user interaction to start (browser autoplay policies)
- Touch controls may feel less precise than keyboard on mobile
- Performance may vary on older mobile devices
- High score is local only (no cloud sync in initial release)
- Maximum 200 particles on screen (performance constraint)
- Background music may not loop seamlessly without proper audio editing

---

## 13. Success Metrics

### Milestone 1
- Game is playable end-to-end
- Core loop is fun and satisfying
- Code is maintainable and well-structured

### Milestone 2
- Player retention: Can people play for 10+ minutes?
- Variety: Does the game feel repetitive or engaging?
- Polish: Are effects and sounds satisfying?

### Milestone 3 (Launch)
- **Technical**: 60 FPS on 95%+ of devices
- **Engagement**: Average session 15+ minutes
- **Quality**: < 5 critical bugs reported
- **Reach**: Playable on desktop and mobile
- **Polish**: Feels like a complete game

---

## 14. Credits & Attribution

**Pixel Art Assets**: Legacy Collection
**Game Design**: [Your Name]
**Development**: [Your Name]
**Audio**: [To be determined]
**Testing**: [Your Name]

---

## Appendix: Quick Reference

### Control Scheme
| Input | Action |
|-------|--------|
| Arrow Keys / WASD | Move ship |
| Spacebar | Shoot |
| ESC | Pause |
| M | Mute audio |

### Power-up Color Codes
- 🔵 Blue = Spread Shot
- ⚡ Yellow = Pulse Laser
- 🔥 Red = Charged Shot
- 🛡️ Cyan = Shield
- ❤️ Pink = Health

---

**Document Version**: 1.0
**Last Updated**: 2026-02-20
**Next Review**: After Milestone 1 completion
