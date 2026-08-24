// Mobile Touch Controls System

class MobileControls {
    constructor(game) {
        this.game = game;
        this.player = game.player;
        
        // Joystick variables
        this.joystickActive = false;
        this.joystickContainer = document.getElementById('leftJoystickContainer');
        this.joystick = document.getElementById('leftJoystick');
        this.joystickCenterX = this.joystickContainer.offsetLeft + this.joystickContainer.offsetWidth / 2;
        this.joystickCenterY = this.joystickContainer.offsetTop + this.joystickContainer.offsetHeight / 2;
        this.joystickRadius = this.joystickContainer.offsetWidth / 2 - 10;
        this.joystickTouchId = null;
        
        // Button variables
        this.shootBtn = document.getElementById('shootBtn');
        this.passBtn = document.getElementById('passBtn');
        this.sprintBtn = document.getElementById('sprintBtn');
        
        // Direction indicator
        this.directionArrow = document.getElementById('directionArrow');
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Mobile movement vector
        this.mobileMovement = new THREE.Vector3(0, 0, 0);
        
        console.log('Mobile Controls initialized');
    }
    
    setupEventListeners() {
        // Joystick events
        this.joystickContainer.addEventListener('touchstart', (e) => this.onJoystickStart(e), false);
        this.joystickContainer.addEventListener('touchmove', (e) => this.onJoystickMove(e), false);
        this.joystickContainer.addEventListener('touchend', (e) => this.onJoystickEnd(e), false);
        this.joystickContainer.addEventListener('touchcancel', (e) => this.onJoystickEnd(e), false);
        
        // Button events
        this.shootBtn.addEventListener('touchstart', () => this.onShootStart());
        this.shootBtn.addEventListener('touchend', () => this.onShootEnd());
        
        this.passBtn.addEventListener('touchstart', () => this.onPassStart());
        this.passBtn.addEventListener('touchend', () => this.onPassEnd());
        
        this.sprintBtn.addEventListener('touchstart', () => this.onSprintStart());
        this.sprintBtn.addEventListener('touchend', () => this.onSprintEnd());
        
        // Prevent default touch behaviors
        document.addEventListener('touchmove', (e) => {
            if (e.target === this.joystickContainer || e.target === this.joystick) {
                e.preventDefault();
            }
        }, { passive: false });
    }
    
    onJoystickStart(e) {
        if (this.joystickActive) return;
        
        this.joystickActive = true;
        const touch = e.touches[0];
        this.joystickTouchId = touch.identifier;
        this.updateJoystick(touch.clientX, touch.clientY);
    }
    
    onJoystickMove(e) {
        if (!this.joystickActive) return;
        
        let touch = null;
        for (let i = 0; i < e.touches.length; i++) {
            if (e.touches[i].identifier === this.joystickTouchId) {
                touch = e.touches[i];
                break;
            }
        }
        
        if (touch) {
            this.updateJoystick(touch.clientX, touch.clientY);
        }
    }
    
    onJoystickEnd(e) {
        if (!this.joystickActive) return;
        
        let touchFound = false;
        for (let i = 0; i < e.touches.length; i++) {
            if (e.touches[i].identifier === this.joystickTouchId) {
                touchFound = true;
                break;
            }
        }
        
        if (!touchFound) {
            this.joystickActive = false;
            this.joystick.style.left = '50%';
            this.joystick.style.top = '50%';
            this.joystick.style.transform = 'translate(-50%, -50%)';
            this.mobileMovement.set(0, 0, 0);\n        }\n    }\n    \n    updateJoystick(clientX, clientY) {\n        const rect = this.joystickContainer.getBoundingClientRect();\n        const centerX = rect.left + rect.width / 2;\n        const centerY = rect.top + rect.height / 2;\n        \n        const dx = clientX - centerX;\n        const dy = clientY - centerY;\n        const distance = Math.sqrt(dx * dx + dy * dy);\n        const angle = Math.atan2(dy, dx);\n        \n        // Limit joystick movement to radius\n        const limitedDistance = Math.min(distance, this.joystickRadius);\n        const joystickX = Math.cos(angle) * limitedDistance;\n        const joystickY = Math.sin(angle) * limitedDistance;\n        \n        // Update visual position\n        this.joystick.style.left = `calc(50% + ${joystickX}px)`;\n        this.joystick.style.top = `calc(50% + ${joystickY}px)`;\n        this.joystick.style.transform = 'translate(-50%, -50%)';\n        \n        // Calculate movement vector (normalized)\n        const normalizedDistance = Math.min(distance / this.joystickRadius, 1);\n        this.mobileMovement.x = Math.cos(angle) * normalizedDistance;\n        this.mobileMovement.z = Math.sin(angle) * normalizedDistance;\n        \n        // Update direction arrow\n        if (normalizedDistance > 0.1) {\n            this.directionArrow.style.transform = `rotate(${angle}rad)`;\n        }\n    }\n    \n    onShootStart() {\n        this.shootBtn.style.background = 'rgba(255, 50, 50, 0.6)';\n    }\n    \n    onShootEnd() {\n        this.shootBtn.style.background = 'rgba(255, 50, 50, 0.2)';\n        this.player.shoot();\n    }\n    \n    onPassStart() {\n        this.passBtn.style.background = 'rgba(50, 150, 255, 0.6)';\n    }\n    \n    onPassEnd() {\n        this.passBtn.style.background = 'rgba(50, 150, 255, 0.2)';\n        this.player.pass();\n    }\n    \n    onSprintStart() {\n        this.sprintBtn.style.background = 'rgba(255, 200, 50, 0.6)';\n        this.player.isSprinting = true;\n    }\n    \n    onSprintEnd() {\n        this.sprintBtn.style.background = 'rgba(255, 200, 50, 0.2)';\n        this.player.isSprinting = false;\n    }\n    \n    getMovementVector() {\n        return this.mobileMovement.clone();\n    }\n    \n    update() {\n        // Movement is handled by the input system\n        if (this.mobileMovement.length() > 0.1) {\n            this.player.move(this.mobileMovement);\n        }\n    }\n}\n