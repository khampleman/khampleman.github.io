import p5 from 'p5';

export const idealGasSketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  const PARTICLE_RADIUS = 3;
  const CELL_SIZE = PARTICLE_RADIUS * 4;

  let pressure = 0;
  let wallImpulse = 0;

  const HISTORY_LENGTH = 400;
  let pressureHistory: number[] = [];
  let volumeHistory: number[] = [];
  let pvHistory: number[] = [];
  let sampleCounter = 0;

  // Colors
  let colorBg = '#f8fafc';
  let colorParticle = '#93c5fd';
  let colorBox = '#64748b';
  let colorText = '#0f172a';
  let colorGraphBg = '#ffffff';
  let colorGraphBorder = '#e2e8f0';
  let colorP = '#f43f5e';
  let colorV = '#10b981';
  let colorPV = '#3b82f6';

  class Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    mass: number;

    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;

      let angle = p.random(p.TWO_PI);
      let speed = p.random(1.5, 3.5);

      this.vx = p.cos(angle) * speed;
      this.vy = p.sin(angle) * speed;

      this.mass = 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
    }

    collideWalls(left: number, top: number, size: number) {
      let right = left + size;
      let bottom = top + size;

      if (this.x - PARTICLE_RADIUS < left) {
        wallImpulse += Math.abs(this.vx * 2);
        this.x = left + PARTICLE_RADIUS;
        this.vx *= -1;
      }

      if (this.x + PARTICLE_RADIUS > right) {
        wallImpulse += Math.abs(this.vx * 2);
        this.x = right - PARTICLE_RADIUS;
        this.vx *= -1;
      }

      if (this.y - PARTICLE_RADIUS < top) {
        wallImpulse += Math.abs(this.vy * 2);
        this.y = top + PARTICLE_RADIUS;
        this.vy *= -1;
      }

      if (this.y + PARTICLE_RADIUS > bottom) {
        wallImpulse += Math.abs(this.vy * 2);
        this.y = bottom - PARTICLE_RADIUS;
        this.vy *= -1;
      }
    }

    draw() {
      p.circle(this.x, this.y, PARTICLE_RADIUS * 2);
    }
  }

  class SpatialHash {
    cellSize: number;
    grid: Map<string, number[]>;

    constructor(cellSize: number) {
      this.cellSize = cellSize;
      this.grid = new Map();
    }

    clear() {
      this.grid.clear();
    }

    hash(cx: number, cy: number) {
      return `${cx},${cy}`;
    }

    insert(particle: Particle, index: number) {
      let cx = Math.floor(particle.x / this.cellSize);
      let cy = Math.floor(particle.y / this.cellSize);

      let key = this.hash(cx, cy);

      if (!this.grid.has(key)) {
        this.grid.set(key, []);
      }

      this.grid.get(key)!.push(index);
    }

    getNearby(particle: Particle) {
      let results: number[] = [];

      let cx = Math.floor(particle.x / this.cellSize);
      let cy = Math.floor(particle.y / this.cellSize);

      for (let y = cy - 1; y <= cy + 1; y++) {
        for (let x = cx - 1; x <= cx + 1; x++) {
          let key = this.hash(x, y);

          if (this.grid.has(key)) {
            results.push(...this.grid.get(key)!);
          }
        }
      }

      return results;
    }
  }

  let particles: Particle[] = [];
  let grid = new SpatialHash(CELL_SIZE);

  function resolveCollision(a: Particle, b: Particle) {
    let dx = b.x - a.x;
    let dy = b.y - a.y;

    let minDist = PARTICLE_RADIUS * 2;
    let distSq = dx * dx + dy * dy;

    if (distSq >= minDist * minDist) return;

    let dist = Math.sqrt(distSq);

    if (dist === 0) return;

    let nx = dx / dist;
    let ny = dy / dist;

    // Separate overlap
    let overlap = minDist - dist;

    a.x -= nx * overlap * 0.5;
    a.y -= ny * overlap * 0.5;

    b.x += nx * overlap * 0.5;
    b.y += ny * overlap * 0.5;

    // Relative velocity
    let rvx = b.vx - a.vx;
    let rvy = b.vy - a.vy;

    let velAlongNormal = rvx * nx + rvy * ny;

    if (velAlongNormal > 0) return;

    // Elastic collision
    let impulse = -velAlongNormal;

    a.vx -= impulse * nx;
    a.vy -= impulse * ny;

    b.vx += impulse * nx;
    b.vy += impulse * ny;
  }

  function addHistoryPoint(pr: number, v: number) {
    let pv = pr * v;

    pressureHistory.push(pr);
    volumeHistory.push(v);
    pvHistory.push(pv);

    if (pressureHistory.length > HISTORY_LENGTH) {
      pressureHistory.shift();
      volumeHistory.shift();
      pvHistory.shift();
    }
  }

  function drawGraph(x: number, y: number, w: number, h: number) {
    p.fill(colorGraphBg);
    p.stroke(colorGraphBorder);
    p.strokeWeight(1);
    p.rect(x, y, w, h, 6);

    if (pressureHistory.length < 2) return;

    function drawSeries(arr: number[], col: string, minSpread: number = 0) {
      let minV = Infinity;
      let maxV = -Infinity;

      for (let v of arr) {
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }

      let spread = maxV - minV;
      if (spread < minSpread) {
        let center = (maxV + minV) / 2;
        maxV = center + minSpread / 2;
        minV = center - minSpread / 2;
      } else if (spread < 0.00001) {
        let offset = Math.max(minV * 0.1, 1);
        maxV = minV + offset;
        minV = minV - offset;
      }

      p.stroke(col);
      p.strokeWeight(2);
      p.noFill();

      p.beginShape();

      for (let i = 0; i < arr.length; i++) {
        let px = p.map(i, 0, HISTORY_LENGTH - 1, x, x + w);
        let py = p.map(arr[i], minV, maxV, y + h - 10, y + 10);
        p.vertex(px, py);
      }

      p.endShape();
    }

    // PV should be roughly constant, so give it a large minSpread
    // to avoid autoscaling the noise and making it look chaotic.
    // Typical PV is around 100000 - 200000
    drawSeries(pressureHistory, colorP, 1.0);
    drawSeries(volumeHistory, colorV, 50000);
    drawSeries(pvHistory, colorPV, 100000);

    p.noStroke();

    // Move legend to the left side of the box
    p.textSize(18);
    p.textStyle(p.BOLD);
    p.textAlign(p.LEFT, p.TOP);

    let latestP = pressureHistory[pressureHistory.length - 1];
    let latestV = volumeHistory[volumeHistory.length - 1];
    let latestPV = pvHistory[pvHistory.length - 1];

    p.fill(colorP);
    p.text(`— Pressure: ${latestP ? latestP.toFixed(2) : 0}`, 30, 40);

    p.fill(colorV);
    p.text(`— Volume: ${latestV ? Math.floor(latestV) : 0}`, 30, 70);

    p.fill(colorPV);
    p.text(`— P × V: ${latestPV ? Math.floor(latestPV) : 0}`, 30, 100);
    
    p.textStyle(p.NORMAL);
  }

  p.setup = () => {
    p.createCanvas(1000, 700);

    let style = getComputedStyle(document.documentElement);
    colorBg = style.getPropertyValue('--sidebar-bg').trim() || colorBg;
    colorParticle = style.getPropertyValue('--accent-color').trim() || colorParticle;
    colorBox = style.getPropertyValue('--border-color').trim() || colorBox;
    colorText = style.getPropertyValue('--text-color').trim() || colorText;
    colorGraphBg = style.getPropertyValue('--bg-color').trim() || colorGraphBg;
    colorGraphBorder = style.getPropertyValue('--border-color').trim() || colorGraphBorder;
    colorP = style.getPropertyValue('--sim-vector-dv').trim() || colorP;

    let initialParticles = stateRef.current['particles'] ?? 500;
    for (let i = 0; i < initialParticles; i++) {
      particles.push(
        new Particle(
          p.random(p.width * 0.3, p.width * 0.7),
          p.random(p.height * 0.2, p.height * 0.6)
        )
      );
    }

    p.noStroke();
  };

  p.draw = () => {
    p.background(colorBg);

    let boxSize = stateRef.current['volume'] ?? 350;
    let targetParticles = stateRef.current['particles'] ?? 500;

    let left = p.width * 0.5 - boxSize * 0.5;
    let top = 40 + (450 - boxSize) * 0.5;

    // Adjust particle count
    while (particles.length < targetParticles) {
      particles.push(
        new Particle(
          p.random(left + PARTICLE_RADIUS, left + boxSize - PARTICLE_RADIUS),
          p.random(top + PARTICLE_RADIUS, top + boxSize - PARTICLE_RADIUS)
        )
      );
    }
    while (particles.length > targetParticles) {
      particles.pop();
    }

    // Update particles
    for (let particle of particles) {
      particle.update();
      particle.collideWalls(left, top, boxSize);
    }

    // Build spatial grid
    grid.clear();
    for (let i = 0; i < particles.length; i++) {
      grid.insert(particles[i], i);
    }

    // Collisions
    for (let i = 0; i < particles.length; i++) {
      let particle = particles[i];
      let nearby = grid.getNearby(particle);

      for (let j of nearby) {
        if (j <= i) continue;
        resolveCollision(particle, particles[j]);
      }
    }

    // Pressure estimate (smoothed heavily for readability)
    pressure = p.lerp(pressure, wallImpulse * 0.05, 0.015);
    wallImpulse = 0;

    // Stats values
    let totalVolume = boxSize * boxSize;

    sampleCounter++;
    if (sampleCounter % 5 === 0) {
      addHistoryPoint(pressure, totalVolume);
    }

    let pv = pressure * totalVolume;

    // Render box
    p.stroke(colorBox);
    p.strokeWeight(2);
    p.fill(colorGraphBg);
    p.rect(left, top, boxSize, boxSize);

    // Render particles
    p.noStroke();
    p.fill(colorParticle);

    for (let particle of particles) {
      particle.draw();
    }

    // Text removed based on user request

    // Graph
    drawGraph(30, p.height - 200, p.width - 60, 160);
  };
};
