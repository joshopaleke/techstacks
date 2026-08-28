# Tech Stacks — Day 10 Design Challenge

An interactive, Figma-faithful React page created for Day 10 of a 30 Days Design Challenge. A chain of colourful technology tags follows the pointer like a spring-connected snake on desktop and drifts independently around the viewport on mobile.

## Highlights

- Cursor-following tag trail with ordered spring physics
- Autonomous, edge-bounded tag movement on touch and mobile devices
- Responsive desktop and mobile compositions
- Reduced-motion support for accessibility
- Local Phudu and Cal Sans font assets
- Original ruled-paper texture exported from the Figma design
- Automated tests for trail ordering, mobile boundaries, and page content

## Built with

- React
- TypeScript
- Vite
- Vitest and Testing Library
- CSS animations and `requestAnimationFrame`

## Run locally

```bash
git clone https://github.com/joshopaleke/techstacks.git
cd techstacks
npm install
npm run dev
```

Open the local URL printed by Vite, then move your pointer around the page to animate the tag trail.

## Available scripts

```bash
npm run dev      # Start the development server
npm test         # Run the test suite
npm run build    # Create a production build
npm run lint     # Run ESLint
```

## Project structure

```text
src/
├── components/TagTrail.tsx  # Tag rendering and responsive animation loop
├── motion/trail.ts          # Spring-chain and mobile floater physics
├── App.tsx                  # Page composition
└── styles.css               # Figma-matched responsive styling
```

## Design source

The implementation is based on the “Tech stack Tags — desktop” frame from the Josh Becomes an Engineer in 15 Days Figma file.
