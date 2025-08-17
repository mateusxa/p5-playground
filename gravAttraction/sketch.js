const planets = [];

function setup() {
  createCanvas(500, 500);


  for (let i = 0; i < 500; i++) {
    const size = random(5, 10);
    const x = random(10 / 2, width - 10 / 2);
    const y = random(10 / 2, height - 10 / 2);
    planets.push(new Planet(x, y, 10));
  }
}

function draw() {
  background(245);

  // Apply gravitational forces
  for (let i = 0; i < planets.length; i++) {
    for (let j = 0; j < planets.length; j++) {
      if (i !== j) {
        const f = planets[i].calculateGravitationForce(planets[j]);
        planets[i].applyForce(f);
      }
    }
  }

  // Handle collisions for all unique pairs
  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      if (i !== j) {
        planets[i].handleCollision(planets[j]);
      }
    }
  }

  planets.forEach((planet) => {
    planet.update();
    planet.show();
  });
}

class Planet {
  constructor(x, y, size) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.size = size;
    this.mass = size * size; // Use area as mass for 2D
  }

  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    this.acceleration.add(f);
  }

  calculateGravitationForce(planet) {
    const G = 0.05; // Much smaller
    let dir = p5.Vector.sub(planet.position, this.position);
    let dist = dir.mag();
    dist = constrain(dist, (this.size + planet.size) / 2, 1000); // Clamp min distance
    let fMag = (G * this.mass * planet.mass) / (dist * dist);
    dir.normalize();
    return dir.setMag(fMag);
  }


  update() {
    this.velocity.add(this.acceleration);
    // Limit velocity to prevent tunneling
    this.velocity.limit(10);
    this.position.add(this.velocity);
    this.checkEdges();
    this.acceleration.mult(0);
  }

  show() {
    stroke(1);
    fill(255, 104, 103);
    circle(this.position.x, this.position.y, this.size);

    // stroke(0, 0, 255)
    // line(this.position.x, this.position.y, this.position.x + this.velocity.x * 50, this.position.y);
    // stroke(255, 0, 0)
    // line(this.position.x, this.position.y, this.position.x, this.position.y + this.velocity.x * 50);

    // stroke(0, 255, 0)
    // line(this.position.x, this.position.y, this.position.x + this.velocity.x * 50, this.position.y + this.velocity.y * 50);
  }

  checkEdges() {
    // Right edge
    if (this.position.x > width - this.size / 2) {
      this.position.x = width - this.size / 2;
      this.velocity.x *= -1;
    }
    // Left edge
    if (this.position.x < this.size / 2) {
      this.position.x = this.size / 2;
      this.velocity.x *= -1;
    }
    // Bottom edge
    if (this.position.y > height - this.size / 2) {
      this.position.y = height - this.size / 2;
      this.velocity.y *= -1;
    }
    // Top edge
    if (this.position.y < this.size / 2) {
      this.position.y = this.size / 2;
      this.velocity.y *= -1;
    }
  }

handleCollision(p2) {
  const dist = p5.Vector.dist(this.position, p2.position);
  const minDist = (this.size + p2.size) / 2;

  if (dist < minDist) {
    // Normal vector from this -> p2
    let normal = p5.Vector.sub(p2.position, this.position).normalize();

    // Relative velocity (p2 - this)
    let relVel = p5.Vector.sub(p2.velocity, this.velocity);
    let speed = relVel.dot(normal);

    // Only resolve if moving toward each other
    if (speed < 0) {
      let m1 = this.mass;
      let m2 = p2.mass;

      // coefficient of restitution (elasticity)
      let e = 0.8; // try values between 0.2 and 0.9

      // impulse scalar with elasticity
      let impulse = ((1 + e) * speed) / (m1 + m2);

      this.velocity.add(p5.Vector.mult(normal, impulse * m2));
      p2.velocity.sub(p5.Vector.mult(normal, impulse * m1));
    }

    // Positional correction (to avoid overlap sticking)
    let overlap = minDist - dist;
    let correction = normal.copy().mult(overlap / 2);
    this.position.sub(correction);
    p2.position.add(correction);
  }
}
}
