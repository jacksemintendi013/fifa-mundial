// FIFA MUNDIAL - Main Game Engine

class Game {
    constructor() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);
        this.scene.fog = new THREE.Fog(0x87ceeb, 200, 500);

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            10000
        );
        this.camera.position.set(0, 50, 50);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        document.getElementById('gameContainer').appendChild(this.renderer.domElement);

        // Lighting
        this.setupLights();

        // Game variables
        this.goals = 0;
        this.gameTime = 0;
        this.paused = false;
        this.lastFrameTime = Date.now();
        this.fps = 0;
        this.isMobile = this.detectMobile();

        // Initialize components
        this.world = new World(this.scene);
        this.ball = new Ball(this.scene, 0, 5, 0);
        this.player = new Player(this.scene, 0, 2, 20, this.ball, this);
        this.aiPlayers = this.createAIPlayers();
        this.inputManager = new InputManager(this.player);
        
        // Initialize mobile controls if on mobile device
        if (this.isMobile) {
            this.mobileControls = new MobileControls(this);
            console.log('Mobile controls enabled');
        }

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Start game loop
        this.animate();
    }

    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(100, 100, 50);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.left = -200;
        directionalLight.shadow.camera.right = 200;
        directionalLight.shadow.camera.top = 200;
        directionalLight.shadow.camera.bottom = -200;
        this.scene.add(directionalLight);
    }

    createAIPlayers() {
        const aiPlayers = [];
        const positions = [
            [-20, 2, -20],
            [20, 2, -20],
            [-15, 2, 0],
            [15, 2, 0],
            [-10, 2, 20]
        ];

        positions.forEach(pos => {
            const ai = new AIPlayer(this.scene, pos[0], pos[1], pos[2], this.ball, this.player);
            aiPlayers.push(ai);
        });

        return aiPlayers;
    }

    updateStats() {
        document.getElementById('goals').textContent = this.goals;
        document.getElementById('playerPos').textContent = 
            `${this.player.mesh.position.x.toFixed(1)}, ${this.player.mesh.position.z.toFixed(1)}`;
        document.getElementById('stamina').textContent = Math.max(0, Math.min(100, this.player.stamina)).toFixed(0);
        document.getElementById('fps').textContent = this.fps;
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const now = Date.now();
        const deltaTime = (now - this.lastFrameTime) / 1000;
        this.lastFrameTime = now;
        this.fps = Math.round(1 / deltaTime);

        if (!this.paused) {
            this.gameTime += deltaTime;

            // Update mobile controls
            if (this.isMobile && this.mobileControls) {
                this.mobileControls.update();
            }

            // Update player
            this.player.update(deltaTime);

            // Update ball
            this.ball.update(deltaTime);

            // Update AI players
            this.aiPlayers.forEach(ai => {
                ai.update(deltaTime, this.player);
            });

            // Update camera to follow player
            this.updateCamera();

            // Check goals
            this.checkGoals();
        }

        this.updateStats();
        this.renderer.render(this.scene, this.camera);
    }

    updateCamera() {
        const playerPos = this.player.mesh.position;
        const distance = 40;
        const height = 30;

        this.camera.position.x = playerPos.x - Math.sin(this.player.rotationY) * distance;
        this.camera.position.y = playerPos.y + height;
        this.camera.position.z = playerPos.z - Math.cos(this.player.rotationY) * distance;
        this.camera.lookAt(playerPos.x, playerPos.y + 10, playerPos.z);
    }

    checkGoals() {
        // Check if ball is in goal zone
        if (this.ball.mesh.position.z < -100 && Math.abs(this.ball.mesh.position.x) < 15) {
            if (this.ball.lastTouchedBy === 'player') {
                this.goals++;
                this.resetBall();
            }
        }
    }

    resetBall() {
        this.ball.mesh.position.set(0, 5, 0);
        this.ball.velocity.set(0, 0, 0);
        this.player.mesh.position.set(0, 2, 20);
    }
}

class InputManager {
    constructor(player) {
        this.player = player;
        this.keys = {};
        this.mouse = { x: 0, y: 0 };

        window.addEventListener('keydown', (e) => this.keys[e.key] = true);
        window.addEventListener('keyup', (e) => this.keys[e.key] = false);
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        window.addEventListener('click', (e) => {
            if (e.button === 0) this.player.shoot();
        });
        window.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.player.pass();
        });
    }

    update(player) {
        const moveVector = new THREE.Vector3();

        if (this.keys['w'] || this.keys['W']) moveVector.z -= 1;
        if (this.keys['s'] || this.keys['S']) moveVector.z += 1;
        if (this.keys['a'] || this.keys['A']) moveVector.x -= 1;
        if (this.keys['d'] || this.keys['D']) moveVector.x += 1;

        if (moveVector.length() > 0) {
            moveVector.normalize();
            player.move(moveVector);
        }

        player.isSprinting = this.keys[' '];
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new Game();
});
