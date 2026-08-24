# FIFA MUNDIAL ⚽🌍

An open-world 3D football game built with Three.js! Explore the world, dribble, pass, and score goals against AI opponents.

## Features 🎮

✅ **Open World Environment** - Explore a large 3D football field
✅ **Player Controls** - WASD movement, sprinting, shooting, passing
✅ **Ball Physics** - Realistic gravity, friction, and bouncing
✅ **AI Opponents** - 5 intelligent AI players with decision-making
✅ **Goal Scoring** - Score goals and rack up points
✅ **Dynamic Camera** - Camera follows your player
✅ **Stamina System** - Sprint management for realistic gameplay
✅ **Real-time Stats** - FPS counter and game statistics

## Controls ⌨️

| Control | Action |
|---------|--------|
| **W/A/S/D** | Move player |
| **SPACE** | Sprint (uses stamina) |
| **LEFT CLICK** | Shoot (powerful kick) |
| **RIGHT CLICK** | Pass (softer touch) |
| **MOUSE** | Aim direction |

## Getting Started 🚀

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jacksemintendi013/fifa-mundial.git
cd fifa-mundial
```

2. Start a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js
npx http-server
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Game Mechanics 🎯

### Dribbling
- Move towards the ball and it will follow you
- Ball stays within 3 units of distance
- Stamina affects movement speed

### Shooting
- Left-click to perform a powerful shot
- Ball travels based on your facing direction
- Maximum shooting force: 60 units

### Passing
- Right-click to pass the ball
- Softer touch than shooting
- Pass force: 30 units

### AI Behavior
- AI players patrol the field
- They chase the ball when nearby
- They defend against the player
- Decision-making updates every 1-2 seconds

### Goals
- Score by getting the ball into the enemy goal (z < -100)
- Ball must be within 15 units on x-axis
- Automatic reset after scoring

## Project Structure 📁

```
fifa-mundial/
├── index.html          # Main HTML file
├── package.json        # Project metadata
├── README.md           # This file
└── js/
    ├── game.js        # Main game engine
    ├── player.js      # Player and AI logic
    ├── ball.js        # Ball physics
    ├── ai.js          # AI behavior system
    └── world.js       # World generation
```

## Technologies 🛠️

- **Three.js** - 3D rendering engine
- **WebGL** - Graphics API
- **Vanilla JavaScript** - Game logic
- **HTML5** - UI and structure
- **CSS3** - Styling

## Future Features 🔮

- [ ] Multiple game modes (Career, Tournament, Multiplayer)
- [ ] Better AI pathfinding (A* algorithm)
- [ ] More detailed stadium environments
- [ ] Player customization and upgrades
- [ ] Sound effects and music
- [ ] Mobile touch controls
- [ ] Difficulty levels
- [ ] Leaderboard system
- [ ] More visual effects (particle systems, better animations)
- [ ] Networked multiplayer

## Performance Tips ⚡

- Keep browser window focused for best FPS
- Reduce screen resolution if experiencing lag
- Close other browser tabs
- Update your graphics drivers

## Contributing 🤝

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License - see the LICENSE file for details.

## Author 👨‍💻

**jacksemintendi013** - [GitHub](https://github.com/jacksemintendi013)

## Support 💬

If you encounter any issues or have suggestions, please open an issue on GitHub!

---

**Enjoy FIFA MUNDIAL! ⚽🌍**