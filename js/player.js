// Player class - Controllable character

class Player {
    constructor(scene, x, y, z, ball, game) {
        this.scene = scene;
        this.ball = ball;
        this.game = game;
        this.inputManager = null;

        // Create player mesh (cylinder for body, sphere for head)
        this.group = new THREE.Group();
        this.group.position.set(x, y, z);

        // Body
        const bodyGeometry = new THREE.CylinderGeometry(1, 1, 2, 32);
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x0066ff });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        this.group.add(body);

        // Head
        const headGeometry = new THREE.SphereGeometry(0.6, 32, 32);
        const headMaterial = new THREE.MeshStandardMaterial({ color: 0xffcc00 });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.5;
        head.castShadow = true;
        head.receiveShadow = true;
        this.group.add(head);

        this.mesh = this.group;
        scene.add(this.mesh);

        // Player stats
        this.speed = 0.3;
        this.sprintSpeed = 0.6;
        this.stamina = 100;
        this.maxStamina = 100;
        this.staminaRegenRate = 20;
        this.staminaDrainRate = 30;
        this.isSprinting = false;
        this.rotationY = 0;
        this.velocity = new THREE.Vector3();

        // Dribbling
        this.isDribbling = false;
        this.ballOffset = new THREE.Vector3(0, 0.5, 2);
    }

    move(direction) {
        const currentSpeed = this.isSprinting ? this.sprintSpeed : this.speed;
        const moveForce = 0.1;

        this.velocity.x += direction.x * currentSpeed * moveForce;
        this.velocity.z += direction.z * currentSpeed * moveForce;

        // Update rotation to face movement direction
        if (direction.length() > 0) {
            this.rotationY = Math.atan2(direction.x, direction.z);
            this.mesh.rotation.y = this.rotationY;
            this.isDribbling = true;
        }

        // Handle stamina
        if (this.isSprinting && direction.length() > 0) {
            this.stamina = Math.max(0, this.stamina - this.staminaDrainRate * 0.016);
        } else {
            this.stamina = Math.min(this.maxStamina, this.stamina + this.staminaRegenRate * 0.016);
        }

        // Apply velocity limit
        const maxVelocity = this.isSprinting ? this.sprintSpeed : this.speed;
        if (this.velocity.length() > maxVelocity) {
            this.velocity.normalize().multiplyScalar(maxVelocity);
        }
    }

    shoot() {
        const shootForce = 60;
        const shootDir = new THREE.Vector3(
            Math.sin(this.rotationY),
            0.3,
            Math.cos(this.rotationY)
        ).normalize();

        this.ball.velocity.copy(shootDir).multiplyScalar(shootForce);
        this.ball.lastTouchedBy = 'player';
        this.isDribbling = false;
    }

    pass() {
        const passForce = 30;
        const passDir = new THREE.Vector3(
            Math.sin(this.rotationY),
            0,
            Math.cos(this.rotationY)
        ).normalize();

        this.ball.velocity.copy(passDir).multiplyScalar(passForce);
        this.ball.lastTouchedBy = 'player';
    }

    update(deltaTime) {
        // Update input
        this.game.inputManager.update(this);

        // Apply friction
        this.velocity.multiplyScalar(0.95);

        // Update position
        this.mesh.position.add(this.velocity.clone().multiplyScalar(deltaTime));

        // Keep player in bounds
        const boundaryX = 150;
        const boundaryZ = 200;
        this.mesh.position.x = Math.max(-boundaryX, Math.min(boundaryX, this.mesh.position.x));
        this.mesh.position.z = Math.max(-boundaryZ, Math.min(boundaryZ, this.mesh.position.z));

        // Update ball if dribbling
        if (this.isDribbling) {
            const distToBall = this.mesh.position.distanceTo(this.ball.mesh.position);
            if (distToBall < 3) {
                this.ball.mesh.position.copy(
                    this.mesh.position.clone().add(
                        this.ballOffset.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.rotationY)
                    )
                );
                this.ball.velocity.multiplyScalar(0.95);
            }
        }
    }
}

class AIPlayer {
    constructor(scene, x, y, z, ball, playerTarget) {
        this.scene = scene;
        this.ball = ball;
        this.playerTarget = playerTarget;
        this.team = 'ai';

        // Create AI mesh
        this.group = new THREE.Group();
        this.group.position.set(x, y, z);

        // Body
        const bodyGeometry = new THREE.CylinderGeometry(0.9, 0.9, 2, 32);
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xff3333 });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        this.group.add(body);

        // Head
        const headGeometry = new THREE.SphereGeometry(0.5, 32, 32);
        const headMaterial = new THREE.MeshStandardMaterial({ color: 0xffcc00 });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.5;
        head.castShadow = true;
        head.receiveShadow = true;
        this.group.add(head);

        this.mesh = this.group;
        scene.add(this.mesh);

        this.speed = 0.25;
        this.velocity = new THREE.Vector3();
        this.targetPosition = new THREE.Vector3(x, y, z);
        this.rotationY = 0;
        this.decisionTimer = 0;
        this.decisionInterval = Math.random() * 2 + 1;
    }

    update(deltaTime, player) {
        this.decisionTimer += deltaTime;

        // Make decisions periodically
        if (this.decisionTimer > this.decisionInterval) {
            this.makeDecision(player);
            this.decisionTimer = 0;
            this.decisionInterval = Math.random() * 2 + 1;
        }

        // Move towards target
        const dirToTarget = this.targetPosition.clone().sub(this.mesh.position);
        if (dirToTarget.length() > 0.5) {
            dirToTarget.normalize();
            this.velocity.copy(dirToTarget).multiplyScalar(this.speed);
            this.rotationY = Math.atan2(dirToTarget.x, dirToTarget.z);
            this.mesh.rotation.y = this.rotationY;
        } else {
            this.velocity.multiplyScalar(0.9);
        }

        this.mesh.position.add(this.velocity.clone().multiplyScalar(deltaTime));

        // Keep in bounds
        const boundaryX = 150;
        const boundaryZ = 200;
        this.mesh.position.x = Math.max(-boundaryX, Math.min(boundaryX, this.mesh.position.x));
        this.mesh.position.z = Math.max(-boundaryZ, Math.min(boundaryZ, this.mesh.position.z));
    }

    makeDecision(player) {
        const distToBall = this.mesh.position.distanceTo(this.ball.mesh.position);
        const distToPlayer = this.mesh.position.distanceTo(player.mesh.position);

        if (distToBall < 5) {
            // Go to ball
            this.targetPosition.copy(this.ball.mesh.position);
        } else if (distToPlayer < 30) {
            // Chase player
            this.targetPosition.copy(player.mesh.position);
        } else {
            // Random patrol
            this.targetPosition.set(
                (Math.random() - 0.5) * 200,
                0,
                (Math.random() - 0.5) * 300 - 50
            );
        }
    }
}