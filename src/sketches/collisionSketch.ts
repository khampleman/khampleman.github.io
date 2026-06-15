import p5 from 'p5';

export const collisionSketch = (p: p5, stateRef: React.MutableRefObject<Record<string, number>>) => {
  let p1: Particle;
  let p2: Particle;

  // --- State Variables for Pausing/Visualizing ---
  let pauseTimer = 0;
  let collisionData: any = null;

  // --- Theme Colors ---
  let colorBg: string = '#f4f4f0';
  let colorParticle: string = '#0055aa';
  let colorPlane: string = '#b5b5ac';
  let colorVFinal: string = '#93c5fd';
  let colorDv: string = '#c0392b';
  let colorText: string = '#111111';

  p.setup = () => {
    p.createCanvas(800, 400);
    
    // Extract theme colors from CSS variables
    let style = getComputedStyle(document.documentElement);
    colorBg = style.getPropertyValue('--sidebar-bg').trim() || colorBg;
    colorParticle = style.getPropertyValue('--accent-color').trim() || colorParticle;
    colorPlane = style.getPropertyValue('--sim-plane').trim() || colorPlane;
    colorVFinal = style.getPropertyValue('--accent-muted').trim() || colorVFinal;
    colorDv = style.getPropertyValue('--sim-vector-dv').trim() || colorDv;
    colorText = style.getPropertyValue('--text-color').trim() || colorText;

    resetSimulation();
  };

  p.draw = () => {
    p.background(colorBg);

    if (pauseTimer > 0) {
      pauseTimer--;
    } else {
      p1.update();
      p2.update();
      checkCollision(p1, p2);
    }
    
    p1.show();
    p2.show();

    if (pauseTimer > 0 && collisionData) {
      drawVisualization(collisionData);
    }

    // Auto-reset when BOTH particles are fully off the screen
    if (pauseTimer <= 0 && p1.isOffScreen() && p2.isOffScreen()) {
      resetSimulation();
    }
  };

  function resetSimulation() {
    pauseTimer = 0; 
    collisionData = null;

    let radius = 25;
    
    let targetX = p.width / 2 + p.random(-60, 60);
    let targetY = p.height / 2 + p.random(-60, 60);
    let targetPos = p.createVector(targetX, targetY);

    let pos1 = p.createVector(p.random(50, p.width / 4), p.random(50, p.height - 50));
    let pos2 = p.createVector(p.random(p.width * 0.75, p.width - 50), p.random(50, p.height - 50));

    let timeToCollide = 60; 
    
    let v1 = p5.Vector.sub(targetPos, pos1).div(timeToCollide);

    let angle = p.random(p.TWO_PI);
    let offsetMag = p.random(0, radius * 1.5); 
    let offset = p5.Vector.fromAngle(angle).mult(offsetMag);

    let targetPos2 = p5.Vector.add(targetPos, offset);
    let v2 = p5.Vector.sub(targetPos2, pos2).div(timeToCollide);

    p1 = new Particle(pos1.x, pos1.y, v1.x, v1.y, radius);
    p2 = new Particle(pos2.x, pos2.y, v2.x, v2.y, radius);
  }

  function checkCollision(p1: Particle, p2: Particle) {
    let rDiff = p5.Vector.sub(p1.pos, p2.pos);
    let distance = rDiff.mag();

    if (distance < p1.r + p2.r) {
      let n = rDiff.copy().normalize();
      let vDiff = p5.Vector.sub(p2.vel, p1.vel);
      let deltaV = vDiff.dot(n);
      
      if (deltaV < 0) return;

      let tangent = p.createVector(-n.y, n.x);
      let midpoint = p5.Vector.add(p1.pos, p2.pos).mult(0.5);
      
      // Calculate the exact changes in velocity (Delta v components)
      let dv1 = p5.Vector.mult(n, deltaV);
      let dv2_magnitude = p5.Vector.mult(n, deltaV); // Will be subtracted
      
      // Apply changes to final velocity
      p1.vel.add(dv1);
      p2.vel.sub(dv2_magnitude); 

      // --- VISUALIZATION DATA RECORDING ---
      collisionData = {
        midpoint: midpoint,
        tangent: tangent,
        p1Pos: p1.pos.copy(),
        p2Pos: p2.pos.copy(),
        v1Final: p1.vel.copy(),
        v2Final: p2.vel.copy(),
        dv1: dv1.copy(),
        dv2: p5.Vector.mult(dv2_magnitude, -1) 
      };
      
      let doPause = stateRef.current.pauseOnCollision ?? true;
      if (doPause) {
        pauseTimer = 90; 
      }

      // Spatial Resolution
      let overlap = (p1.r + p2.r) - distance;
      let correction = p5.Vector.mult(n, overlap / 2);
      p1.pos.add(correction);
      p2.pos.sub(correction);
    }
  }

  function drawVisualization(data: any) {
    let m = data.midpoint;
    let t = data.tangent;
    let planeLength = 120;
    let vScale = 15; 
    
    let doPlane = stateRef.current.showPlane ?? true;
    let doVectors = stateRef.current.showVectors ?? true;
    
    // 1. Draw Collision Plane
    if (doPlane) {
      p.stroke(colorPlane);
      p.strokeWeight(3);
      p.line(
        m.x - t.x * planeLength, m.y - t.y * planeLength,
        m.x + t.x * planeLength, m.y + t.y * planeLength
      );
      
      p.fill(colorText);
      p.noStroke();
      p.textSize(20);
      p.textStyle(p.BOLD);
      p.textAlign(p.CENTER, p.BOTTOM);
      p.text("Collision Plane", m.x - t.x * (planeLength/1.5), m.y - t.y * (planeLength/1.5) - 10);
    }
    
    function drawArrow(base: p5.Vector, vec: p5.Vector, myColor: string, weight: number) {
      p.push();
      p.stroke(myColor);
      p.strokeWeight(weight);
      p.fill(myColor);
      p.translate(base.x, base.y);
      p.line(0, 0, vec.x * vScale, vec.y * vScale);
      p.rotate(vec.heading());
      let arrowSize = 7;
      p.translate(vec.mag() * vScale - arrowSize, 0);
      p.triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
      p.pop();
    }

    // 2. Draw Components and Final Velocities
    if (doVectors) {
      drawArrow(data.p1Pos, data.dv1, colorDv, 3);
      drawArrow(data.p2Pos, data.dv2, colorDv, 3);
      drawArrow(data.p1Pos, data.v1Final, colorVFinal, 3);
      drawArrow(data.p2Pos, data.v2Final, colorVFinal, 3);

      // Legend
      p.noStroke();
      p.textSize(20);
      p.textStyle(p.BOLD);
      p.textAlign(p.LEFT, p.TOP);
      p.fill(colorVFinal);
      p.text("Final Velocity Vector", 15, 15);
      p.fill(colorDv);
      p.text("Normal Component (\u0394v)", 15, 35);
    }
  }

  class Particle {
    pos: p5.Vector;
    vel: p5.Vector;
    r: number;

    constructor(x: number, y: number, vx: number, vy: number, r: number) {
      this.pos = p.createVector(x, y);
      this.vel = p.createVector(vx, vy);
      this.r = r;
    }

    update() {
      this.pos.add(this.vel);
    }

    show() {
      p.fill(colorParticle);
      p.noStroke();
      p.circle(this.pos.x, this.pos.y, this.r * 2);
    }

    // Checks if the entire particle has left the canvas
    isOffScreen() {
      return (
        this.pos.x < -this.r ||
        this.pos.x > p.width + this.r ||
        this.pos.y < -this.r ||
        this.pos.y > p.height + this.r
      );
    }
  }
};