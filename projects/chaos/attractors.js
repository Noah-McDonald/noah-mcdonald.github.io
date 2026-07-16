import * as THREE from 'three';

class baseAttractor {
  constructor(name, equations, parameters, initialConditions, cameraPosition, cameraLookAt) {
    this.name = name;
    this.equations = equations;
    this.parameters = parameters;
    this.initialConditions = initialConditions;
    this.cameraPosition = cameraPosition;
    this.cameraLookAt = cameraLookAt;
  }
  stepPoint(x, y, z, dt) {
    throw new Error("stepPoint method must be implemented in the subclass");
  }

}

class HalvorsenAttractor extends baseAttractor {
  constructor(
    a = 1.89, 
    initialConditions = { x: -1.48, y: -1.51, z: 2.04 },
    cameraPosition = { x: -17.71344357849964, y: -14.369383223828024, z: -16.763051231800773 }, 
    cameraLookAt = new THREE.Vector3(-0.812, -1.700, 2.131)
  ) {
    super(
      "Halvorsen",
      `
      \\begin{cases}
      \\frac{dx}{dt} = -a x - 4y - 4z - y^2 \\\\
      \\frac{dy}{dt} = -a y - 4z - 4x - z^2 \\\\
      \\frac{dz}{dt} = -a z - 4x - 4y - x^2
      \\end{cases}
      `,
      { a: a },
      initialConditions,
      cameraPosition,
      cameraLookAt
    );
  }
  stepPoint(x, y, z, dt) {
    const a = this.parameters.a;
    const dx = (-a * x - 4 * y - 4 * z - y * y) * dt;
    const dy = (-a * y - 4 * z - 4 * x - z * z) * dt;
    const dz = (-a * z - 4 * x - 4 * y - x * x) * dt;

    return { dx, dy, dz };
  }
  generatePoints(numPoints, dt) {
    let { x, y, z } = this.initialConditions;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const { dx, dy, dz } = this.stepPoint(x, y, z, dt);
      x += dx;
      y += dy;
      z += dz;
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }  
}

class AizawaAttractor extends baseAttractor {
  constructor(
    a = 0.95, b = 0.7, c = 0.6, d = 3.5, e = 0.25, f = 0.1,
    initialConditions = { x: 0.1, y: 1, z: 0.01 },
    cameraPosition = { x: -1.129, y: -2.380, z: 2.791 },
    cameraLookAt = new THREE.Vector3(-0.812, -1.700, 2.131),
  ) {
    super();
    this.parameters = { a, b, c, d, e, f };
    this.equations = `\\begin{cases}
      \\frac{dx}{dt} = (z - b)x - d y  \\\\
      \\frac{dy}{dt} = d x + (z - b)y \\\\
      \\frac{dz}{dt} = c + a z - \\frac{z^3}{3} - (x^2 + y^2)(1 + e z) + f z x^3
      \\end{cases}`;
    this.name = "Aizawa";
    this.initialConditions = initialConditions;
    this.cameraPosition = cameraPosition;
    this.cameraLookAt = cameraLookAt;
  }
  stepPoint(x, y, z, dt) {
    const { a, b, c, d, e, f } = this.parameters;
    const dx = ((z - b) * x - d * y) * dt;
    const dy = (d * x + (z - b) * y) * dt;
    const dz = (c + a * z - (z ** 3) / 3 - (x ** 2 + y ** 2) * (1 + e * z) + f * z * x ** 3) * dt;
    return { dx, dy, dz };
  }
  generatePoints(numPoints = 50000, dt = 0.01) {
    let { x, y, z } = this.initialConditions;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const { dx, dy, dz } = this.stepPoint(x, y, z, dt);
      x += dx;
      y += dy;
      z += dz;
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }   
}

class LorenzAttractor  extends baseAttractor {
  constructor(
    sigma = 10, rho = 28, beta = 8 / 3,
    initialConditions = { x: 0.1, y: 0, z: 0 },
    cameraPosition = { x: 0, y: -50, z: 0 },
    cameraLookAt = new THREE.Vector3(0, -49, 0),
  ) {
    super();
    this.parameters = { sigma, rho, beta };
    this.equations = `\\begin{cases}
      \\frac{dx}{dt} = \\sigma (y - x)   \\\\
      \\frac{dy}{dt} = x(\\rho - z) - y \\\\
      \\frac{dz}{dt} = xy - \\beta z
      \\end{cases}`;
    this.name = "Lorenz";
    this.initialConditions = initialConditions;
    this.cameraPosition = cameraPosition;
    this.cameraLookAt = cameraLookAt;
  }
  stepPoint(x, y, z, dt) {
    const { sigma, rho, beta } = this.parameters;
    const dx = sigma * (y - x) * dt;
    const dy = (x * (rho - z) - y) * dt;
    const dz = (x * y - beta * z) * dt;
    return { dx, dy, dz };
  }
  generatePoints(numPoints = 10000, dt = 0.01) {
    let { x, y, z } = this.initialConditions;
    const points = [];
    for (let i = 0; i < numPoints; i++) {
      const { dx, dy, dz } = this.stepPoint(x, y, z, dt);
      x += dx;
      y += dy;
      z += dz;
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }   
}

export { baseAttractor, HalvorsenAttractor, AizawaAttractor, LorenzAttractor };