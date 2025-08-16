
let position;
let velocity
let ball1;
let ball2;
let gravity
let liquid;

function setup() {
  createCanvas(500, 500);

  ball1 = new Ball(width / 2, 50, 50);
  ball2 = new Ball(width / 4, 25, 25);
  gravity = createVector(0, 10);

  const c = 0.5;
  liquid = new Liquid(0, height / 1.5, width, height, c);
}

function draw() {
  background(245);

  liquid.show();

  ball1.applyForce(gravity);
  ball2.applyForce(gravity);
  
  // const wind = createVector(random(), random()).mult(random(0, 10));

  if (liquid.contains(ball1)) {
    const drag = liquid.calculateDragVector(ball1.velocity);
    ball1.applyForce(drag);
  }
  if (liquid.contains(ball2)) {
    const drag = liquid.calculateDragVector(ball2.velocity);
    ball2.applyForce(drag);
  }

  ball1.update();
  ball2.update();

  ball1.show();
  ball2.show();
}

class Ball {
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

  show() {
    fill(173, 216, 230);
    noStroke();
    rect(this.x, this.y, this.w, this.h)
  }

  calculateDragVector(velocity) {
    // fDrag = (v.mag())ˆ2 * cd * -1 * v
    const speed = velocity.mag()
    const dragMag = speed * speed * this.c
    const dragDir = velocity.copy().normalize().mult(-1)
    return dragDir.setMag(dragMag).copy();
  }

  contains(ball) {
    const position = ball.position;
    return (position.x > this.x && position.x < this.x + this.w &&
            position.y > this.y && position.y < this.y + this.h);
  }
}
