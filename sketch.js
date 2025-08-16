
let position;
let velocity
let ballon1;
let ballon2;
let gravity

function setup() {
  createCanvas(500, 500);

  ballon1 = new Ballon(width / 2, 50, 50);
  ballon2 = new Ballon(width / 4, 25, 25);
  gravity = createVector(0, 10);
}

function draw() {
  background(220);
  ballon1.applyForce(gravity);
  ballon2.applyForce(gravity);
  
  const wind = createVector(random(), random()).mult(random(0, 10));

  if (mouseIsPressed) {
    // ballon1.applyForce(wind);
    // ballon2.applyForce(wind);
    const frictionVector = ballon1.cacluteFrictionVector()
    ballon1.applyForce(frictionVector)
  }

  ballon1.update();
  ballon2.update();

  ballon1.show();
  ballon2.show();
}

class Ballon {
  constructor(x, y, mass) {
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = mass
  }

  applyForce(force) {
    // f = m * a
    let f  = p5.Vector.div(force, this.mass);
    this.acceleration.add(f);
  }

  cacluteFrictionVector() {
    // fr = -1 * u * N * v
    let c = 5 // arbitrary coefficient
    let normal = 1 // for now will be 1, but its a normal force

    const frictionMag = normal * c;
    const frictionVector = this.velocity.copy()
    
    frictionVector.normalize()
    frictionVector.mult(-1)
    frictionVector.mult(frictionMag)
    return frictionVector.copy()
  }

  update() {
    this.velocity.add(this.acceleration)
    this.position.add(this.velocity);
    this.checkEdges();

    this.acceleration.mult(0);
  }

  show() {
    stroke(1);
    fill(255, 104, 103);
    circle(this.position.x, this.position.y, this.mass);
  }

  checkEdges() {
    if (this.position.x > width) {
      this.position.x = width;
      this.velocity.x *= -1;
    } else if (this.position.x < 0) {
      this.velocity.x *= -1;
      this.position.x = 0;
    }
    if (this.position.y > height) {
      this.velocity.y *= -1;
      this.position.y = height;
    }
  }
}

class Liquid {
  constructor(x, y, w, h, c) {
    this.x = x
    this.y = y
    this.w = w
    this.h = h
    this.c = c
  }

  draw() {
    fill('light-blue');
    rect(this.x, this.y, this.w, this.h)
  }
}
