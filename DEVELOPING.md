# Development Guide

This guide explains how to continue developing your interactive textbook. The project is built using React, Vite, and TypeScript.

## Project Structure Overview
- `src/chapters/` - Contains the React components for each chapter.
- `src/components/` - Reusable UI and interactive components (e.g., `MathComponent`, `InteractiveSandbox`).
- `src/sketches/` - Contains the `p5.js` logic for your interactive simulations.
- `src/index.css` - Global styles, including the reading-column layout.

---

## 1. Adding a New Chapter
1. **Create the file**: Create a new `.tsx` file in `src/chapters/` (e.g., `Chapter2.tsx`).
2. **Structure the component**: Export a React functional component. Use semantic HTML like `<article className="reading-column">` to wrap your content, which applies the optimal reading width defined in `index.css`.
   ```tsx
   export const Chapter2: React.FC = () => {
     return (
       <article className="reading-column">
         <h1>Chapter 2: New Concepts</h1>
         <p>Your text goes here...</p>
       </article>
     );
   };
   ```
3. **Include it in your app**: Import and render your new chapter in `src/App.tsx`. *(Note: Currently `App.tsx` hardcodes the chapters in `<main>`. As the book grows, you may want to add a router like `react-router-dom` to navigate between chapters).*

---

## 2. Adding LaTeX (Math)
The project uses a custom `<MathComponent>` that wraps KaTeX to render math formulas.

### Inline Math
For math that appears within a sentence, use `display={false}` (which is the default):
```tsx
import { MathComponent } from '../components/Math';

<p>
  The energy is given by <MathComponent math="E = mc^2" />.
</p>
```

### Display (Block) Math
For standalone, centered block equations, use the `display` prop:
```tsx
<MathComponent display math={`\\int_0^\\infty e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}`} />
```
*(Tip: Use template literals `` `...` `` for display math to easily handle backslashes without double-escaping).*

---

## 3. Adding New Simulations
Interactive simulations are built using `p5.js` and injected into the React component tree via the `<InteractiveSandbox>` component.

### Step A: Write the p5.js Sketch
Create a new file in `src/sketches/` (e.g., `mySketch.ts`).
A sketch function receives a p5 instance (`p`) and a React ref (`stateRef`) containing the current state of the UI controls:
```typescript
import p5 from 'p5';

export const mySketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  p.setup = () => {
    p.createCanvas(400, 300);
  };

  p.draw = () => {
    p.background(250);
    
    // 1. Read state from the UI controls
    const myParam = stateRef.current['myParamName'] || 0;
    
    // 2. Draw something based on myParam
    p.fill(0, 85, 170);
    p.circle(p.width / 2, p.height / 2, myParam);
  };
};
```

### Step B: Embed the Sketch in a Chapter
Use the `<InteractiveSandbox>` component in your chapter to render the sketch and automatically generate UI controls (like range sliders).

```tsx
import { InteractiveSandbox } from '../components/InteractiveSandbox';
import { mySketch } from '../sketches/mySketch';

// Inside your chapter component:
<InteractiveSandbox 
  title="My Simulation"
  sketch={mySketch}
  controls={[
    {
      name: 'myParamName', // Must exactly match the key used in stateRef.current['...']
      label: 'Circle Radius',
      min: 10,
      max: 100,
      step: 1,
      defaultValue: 50
    }
  ]}
/>
```
Every time the user adjusts the slider, the value in `stateRef.current['myParamName']` instantly updates. The `p.draw()` loop runs continuously, so it will immediately use the new value to update the canvas.

---

## 4. Styling
The layout logic is primarily handled in `src/index.css`. 
- Wrap text content in `<article className="reading-column">` to keep line lengths readable.
- If you need to add custom styles for new interactive elements, add them to `src/index.css` or create a new CSS module.

---

## 5. Development Configuration
The project's build tools have been streamlined to eliminate friction during rapid prototyping:
- **Relaxed Linting**: Strict TypeScript rules (like `noUnusedLocals` and `noUnusedParameters`) and pedantic ESLint rules (like `@typescript-eslint/no-unused-vars` and `@typescript-eslint/no-explicit-any`) have been turned off in `tsconfig.app.json` and `eslint.config.js`. This allows you to leave variables unused or temporarily rely on `any` while drafting new simulations.
- **Consolidated Styles**: Unused Vite/React boilerplate has been deleted. All core styling resides purely in `src/index.css`.
- **Deployment Ready**: `vite.config.ts` is pre-configured with `base: '/khampleman.github.io/'` to ensure static assets resolve correctly when deployed to GitHub Pages.
