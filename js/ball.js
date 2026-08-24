// Ball physics and rendering

class Ball {
    constructor(scene, x, y, z) {
        this.scene = scene;
        this.radius = 0.5;
        this.mass = 1;
        this.friction = 0.98;
        this.bounce = 0.6;
        this.gravity = 20;
        this.lastTouchedBy = null;

        // Create ball mesh
        const geometry = new THREE.SphereGeometry(this.radius, 32, 32);
        const material = new THREE.MeshStandardMaterial({ 
            color: 0xffffff,
            roughness: 0.4,
            metalness: 0.1
        });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.set(x, y, z);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;
        scene.add(this.mesh);

        // Physics
        this.velocity = new THREE.Vector3(0, 0, 0);
        this.acceleration = new THREE.Vector3(0, 0, 0);
    }

    update(deltaTime) {
        // Apply gravity
        this.acceleration.y = -this.gravity;

        // Update velocity
        this.velocity.add(this.acceleration.clone().multiplyScalar(deltaTime));

        // Apply friction
        this.velocity.x *= this.friction;
        this.velocity.z *= this.friction;

        // Update position
        this.mesh.position.add(this.velocity.clone().multiplyScalar(deltaTime));

        // Ground collision
        if (this.mesh.position.y - this.radius < 0) {
            this.mesh.position.y = this.radius;
            this.velocity.y *= -this.bounce;
            this.velocity.y = Math.abs(this.velocity.y) < 0.5 ? 0 : this.velocity.y;
        }

        // Boundary collision
        const boundaryX = 150;
        const boundaryZ = 200;

        if (Math.abs(this.mesh.position.x) > boundaryX) {
            this.mesh.position.x = Math.sign(this.mesh.position.x) * boundaryX;
            this.velocity.x *= -this.bounce;
        }

        if (Math.abs(this.mesh.position.z) > boundaryZ) {
            this.mesh.position.z = Math.sign(this.mesh.position.z) * boundaryZ;
            this.velocity.z *= -this.bounce;
        }
    }
}