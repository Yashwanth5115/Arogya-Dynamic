/**
 * Procedural 3D Hospital Map using Three.js
 */

export class HospitalMap {
    constructor(containerId, inventoryData) {
        this.container = document.getElementById(containerId);
        this.inventoryData = inventoryData;
        
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        
        this.animationId = null;
        this.pathLine = null;
        
        this.init();
    }

    init() {
        // Setup Scene
        this.scene = new THREE.Scene();
        // Transparent background to show particles behind it
        this.scene.background = null; 

        // Setup Camera
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
        this.camera.position.set(30, 40, 40);

        // Setup Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.container.appendChild(this.renderer.domElement);

        // Setup Controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.maxPolarAngle = Math.PI / 2.2; // Don't go below ground
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 0.5;

        // Add Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0x00F0FF, 0.6); // Cyan light
        dirLight.position.set(10, 20, 10);
        this.scene.add(dirLight);

        const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
        dirLight2.position.set(-10, 20, -10);
        this.scene.add(dirLight2);

        // Build Environment
        this._buildGrid();
        this._buildProceduralMap();

        // Handle Resize
        window.addEventListener('resize', this._onWindowResize.bind(this));

        // Start Animation Loop
        this.animate();
    }

    _buildGrid() {
        // Neon grid floor
        const gridHelper = new THREE.GridHelper(100, 50, 0x00F0FF, 0x1a1f35);
        gridHelper.position.y = -0.1;
        
        // Fade out grid at edges
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.3;
        
        this.scene.add(gridHelper);
    }

    _buildProceduralMap() {
        const locations = this.inventoryData.locations || {};
        
        // Materials
        const glassMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x0A0E1A,
            metalness: 0.1,
            roughness: 0.2,
            transmission: 0.8, // glass-like
            transparent: true,
            opacity: 0.7,
            side: THREE.DoubleSide
        });

        const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x00F0FF, transparent: true, opacity: 0.5 });

        // Iterate over locations to build rooms
        for (const [key, loc] of Object.entries(locations)) {
            // Room geometry
            const width = key === 'entrance' ? 8 : 12;
            const depth = key === 'entrance' ? 8 : 12;
            const height = 6;
            
            const geometry = new THREE.BoxGeometry(width, height, depth);
            const mesh = new THREE.Mesh(geometry, glassMaterial);
            
            // Y position based on floor (each floor is 10 units high)
            const floorY = loc.floor * 10;
            mesh.position.set(loc.x, floorY + height/2, loc.z);
            
            this.scene.add(mesh);

            // Add Neon Edges
            const edges = new THREE.EdgesGeometry(geometry);
            const line = new THREE.LineSegments(edges, edgeMaterial);
            line.position.copy(mesh.position);
            this.scene.add(line);
            
            // Add Label Sprite (simulated with basic mesh for hackathon speed)
            this._addLabel(key.toUpperCase(), loc.x, floorY + height + 2, loc.z);
        }
    }
    
    _addLabel(text, x, y, z) {
        // Create a simple canvas texture for the label
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0)';
        ctx.fillRect(0, 0, 256, 64);
        
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.fillStyle = '#00F0FF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 128, 32);
        
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMaterial);
        
        sprite.position.set(x, y, z);
        sprite.scale.set(10, 2.5, 1);
        
        this.scene.add(sprite);
    }

    drawPathTo(departmentKey) {
        // Remove existing path
        if (this.pathLine) {
            this.scene.remove(this.pathLine);
        }

        const locations = this.inventoryData.locations;
        const start = locations['entrance'];
        const end = locations[departmentKey.toLowerCase()] || locations['cardiology']; // Fallback

        if (!start || !end) return;

        // Stop auto-rotation to focus on path
        this.controls.autoRotate = false;

        // Simple bezier curve for path
        const startVec = new THREE.Vector3(start.x, start.floor * 10, start.z);
        const endVec = new THREE.Vector3(end.x, end.floor * 10, end.z);
        
        // Control point for arc
        const midVec = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
        midVec.y += 15; // Arc height
        
        const curve = new THREE.QuadraticBezierCurve3(startVec, midVec, endVec);
        const points = curve.getPoints(50);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        
        const material = new THREE.LineBasicMaterial({ 
            color: 0x00F0FF, 
            linewidth: 3 
        });
        
        this.pathLine = new THREE.Line(geometry, material);
        this.scene.add(this.pathLine);
        
        // Move camera to show entire path
        // Simple heuristic: distance between points
        const dist = startVec.distanceTo(endVec);
        this.camera.position.set(midVec.x, midVec.y + dist * 0.8, midVec.z + dist * 0.8);
        this.controls.target.copy(midVec);
        this.controls.target.y = 0; // Look slightly down
    }

    _onWindowResize() {
        if (!this.container || !this.camera || !this.renderer) return;
        
        this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    }

    animate() {
        this.animationId = requestAnimationFrame(this.animate.bind(this));
        
        if (this.controls) this.controls.update();
        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
        
        // Animate path line (simulate pulse)
        if (this.pathLine) {
            this.pathLine.material.opacity = 0.5 + Math.sin(Date.now() * 0.005) * 0.5;
            this.pathLine.material.transparent = true;
        }
    }

    destroy() {
        if (this.animationId) cancelAnimationFrame(this.animationId);
        window.removeEventListener('resize', this._onWindowResize);
        
        // Clean up WebGL resources
        if (this.renderer) {
            this.renderer.dispose();
            this.container.removeChild(this.renderer.domElement);
        }
    }
}
