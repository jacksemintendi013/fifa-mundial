// World generation and environment

class World {
    constructor(scene) {
        this.scene = scene;
        this.createTerrain();
        this.createGoals();
        this.createObstacles();
    }

    createTerrain() {
        // Ground plane (grass field)
        const groundGeometry = new THREE.PlaneGeometry(300, 400);
        const groundMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x00aa00,
            roughness: 0.8
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Add grass texture illusion with lines
        const lineGeometry = new THREE.BufferGeometry();
        const points = [];
        for (let i = -200; i <= 200; i += 20) {
            points.push(new THREE.Vector3(i, 0.01, -200));
            points.push(new THREE.Vector3(i, 0.01, 200));
        }
        for (let i = -200; i <= 200; i += 20) {
            points.push(new THREE.Vector3(-150, 0.01, i));
            points.push(new THREE.Vector3(150, 0.01, i));
        }
        lineGeometry.setFromPoints(points);
        const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 1 });
        const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        this.scene.add(lines);
    }

    createGoals() {
        // Goal posts
        this.createGoal(0, 0, -200, 'enemy');
        this.createGoal(0, 0, 200, 'player');
    }

    createGoal(x, y, z, type) {
        const goalWidth = 30;
        const goalHeight = 15;
        const goalDepth = 5;

        // Goal posts (vertical)
        const postGeometry = new THREE.CylinderGeometry(0.5, 0.5, goalHeight, 16);
        const postMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
        
        const leftPost = new THREE.Mesh(postGeometry, postMaterial);
        leftPost.position.set(x - goalWidth / 2, y + goalHeight / 2, z);
        leftPost.castShadow = true;
        this.scene.add(leftPost);

        const rightPost = new THREE.Mesh(postGeometry, postMaterial);
        rightPost.position.set(x + goalWidth / 2, y + goalHeight / 2, z);
        rightPost.castShadow = true;
        this.scene.add(rightPost);

        // Crossbar
        const barGeometry = new THREE.CylinderGeometry(0.3, 0.3, goalWidth, 16);
        const bar = new THREE.Mesh(barGeometry, postMaterial);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(x, y + goalHeight, z);
        bar.castShadow = true;
        this.scene.add(bar);

        // Goal net (simple visualization)
        const netGeometry = new THREE.PlaneGeometry(goalWidth, goalHeight);
        const netMaterial = new THREE.MeshBasicMaterial({ 
            color: type === 'enemy' ? 0xff3333 : 0x3333ff,
            transparent: true,
            opacity: 0.3,
            wireframe: true
        });
        const net = new THREE.Mesh(netGeometry, netMaterial);
        net.position.set(x, y + goalHeight / 2, z + goalDepth);
        this.scene.add(net);
    }

    createObstacles() {
        // Add some obstacles/trees around the field
        const obstacles = [
            [-80, 0, -100],
            [80, 0, -100],
            [-80, 0, 100],
            [80, 0, 100],
            [-120, 0, 0],
            [120, 0, 0]
        ];

        obstacles.forEach(pos => {
            const geometry = new THREE.CylinderGeometry(3, 3, 20, 32);
            const material = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
            const tree = new THREE.Mesh(geometry, material);
            tree.position.set(pos[0], pos[1] + 10, pos[2]);
            tree.castShadow = true;
            tree.receiveShadow = true;
            this.scene.add(tree);
        });
    }
}