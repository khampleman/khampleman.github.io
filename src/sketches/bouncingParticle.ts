import p5 from 'p5';

export const bouncingParticleSketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  let x = p.random(20, 380);
  let y = p.random(20, 280);
  let vx = 1;
  let vy = 1;

  p.setup = () => {
    p.createCanvas(400, 300);
    p.background(250);
  };

  p.draw = () => {
    p.background(250);
    
    // Read state from ref
    const speedMultiplier = stateRef.current['speed'] || 1;
    const particleRadius = stateRef.current['radius'] || 10;
    
    // Normalize velocity direction and apply speed multiplier
    let currentSpeed = p.sqrt(vx * vx + vy * vy);
    if (currentSpeed === 0) currentSpeed = 1;
    vx = (vx / currentSpeed) * speedMultiplier;
    vy = (vy / currentSpeed) * speedMultiplier;

    // Update position
    x += vx;
    y += vy;

    // Boundary collision
    if (x > p.width - particleRadius) {
      x = p.width - particleRadius;
      vx *= -1;
    } else if (x < particleRadius) {
      x = particleRadius;
      vx *= -1;
    }

    if (y > p.height - particleRadius) {
      y = p.height - particleRadius;
      vy *= -1;
    } else if (y < particleRadius) {
      y = particleRadius;
      vy *= -1;
    }

    // Draw particle
    p.noStroke();
    p.fill(0, 85, 170); // Accent color
    p.circle(x, y, particleRadius * 2);
  };
};
