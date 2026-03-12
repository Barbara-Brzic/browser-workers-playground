# Browser Workers Playground

A simple demonstration of Web Workers and Service Workers using a particle system with mouse interaction.

## What This Does

This project renders 2000 colorful particles on a full-screen canvas that respond to mouse movement. The particle rendering runs in a Web Worker using OffscreenCanvas, keeping the main thread free and ensuring smooth performance.

## Technologies Used

### Web Workers
- Uses `OffscreenCanvas` to render particles off the main thread
- Worker handles all canvas drawing operations and particle physics
- Main thread only handles mouse events and communication with the worker

### Service Workers
- Caches static assets for offline functionality
- Implements cache-first strategy for faster load times
- Handles cache versioning and cleanup of old caches

## Key Features

- **Full-screen canvas**: Dynamically sized to viewport dimensions
- **Mouse interaction**: Particles are attracted to the cursor within a 300px radius
- **Particle physics**:
  - Force-based attraction to mouse position
  - Friction for smooth deceleration
  - Edge wrapping (particles reappear on opposite side)
- **Colorful particles**: Each particle has a random HSL color and size

## How to Run

Since this uses Web Workers, you need to serve it through a local web server:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx http-server -p 8080
```

Then open `http://localhost:8080` in your browser.

## Project Structure

- `index.html` - Main HTML file
- `main.js` - Main thread logic, handles canvas setup and mouse events
- `worker.js` - Web Worker that handles particle rendering and physics
- `sw.js` - Service Worker for caching and offline support
- `style.css` - Styling for full-screen canvas layout