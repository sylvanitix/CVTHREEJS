import * as THREE from 'three';

export class Navigation {
    constructor(scene3D, cvSection, portfolioSection) {
        this.scene3D = scene3D;
        this.cvSection = cvSection;
        this.portfolioSection = portfolioSection;

        this.currentSection = 'center';
        this.targetCameraPosition = new THREE.Vector3(0, 2, 15);
        this.targetCameraLookAt = new THREE.Vector3(0, 0, 0);
        this.isTransitioning = false;
        this.transitionProgress = 0;
        this.transitionSpeed = 0.02;

        this.createConnector();
        this.setupButtons();
    }

    createConnector() {
        // Create a visual path connecting CV and Portfolio
        const path = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-12, 0, 0),
            new THREE.Vector3(-6, 3, -2),
            new THREE.Vector3(0, 4, -3),
            new THREE.Vector3(6, 3, -2),
            new THREE.Vector3(12, 0, 0)
        ]);

        // Create tubes along the path
        const tubeGeometry = new THREE.TubeGeometry(path, 100, 0.15, 16, false);
        const tubeMaterial = new THREE.MeshStandardMaterial({
            color: 0x3498db,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0x3498db,
            emissiveIntensity: 0.3,
            transparent: true,
            opacity: 0.8
        });

        const tube = new THREE.Mesh(tubeGeometry, tubeMaterial);
        this.scene3D.add(tube);

        // Add animated particles along the path
        this.createPathParticles(path);

        // Store for animation
        this.connector = { tube, path };
    }

    createPathParticles(path) {
        const particleCount = 50;
        const particlesGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const t = i / particleCount;
            const point = path.getPoint(t);
            positions[i * 3] = point.x;
            positions[i * 3 + 1] = point.y;
            positions[i * 3 + 2] = point.z;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.2,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene3D.add(particles);

        this.particles = { geometry: particlesGeometry, path, count: particleCount };
    }

    setupButtons() {
        const btnCV = document.getElementById('btn-cv');
        const btnPortfolio = document.getElementById('btn-portfolio');

        btnCV.addEventListener('click', () => this.navigateTo('cv'));
        btnPortfolio.addEventListener('click', () => this.navigateTo('portfolio'));
    }

    navigateTo(section) {
        if (this.isTransitioning || this.currentSection === section) {
            return;
        }

        this.isTransitioning = true;
        this.transitionProgress = 0;
        this.previousSection = this.currentSection;
        this.currentSection = section;

        // Update UI
        this.updateUI(section);

        // Hide info panel during transition
        const panel = document.getElementById('info-panel');
        panel.classList.remove('visible');

        // Set target position based on section
        switch (section) {
            case 'cv':
                this.targetCameraPosition.set(-12, 2, 8);
                this.targetCameraLookAt.set(-12, 0, 0);
                this.scene3D.cameraRotation = { x: 0, y: Math.PI * 0.15 };
                break;
            case 'portfolio':
                this.targetCameraPosition.set(12, 2, 8);
                this.targetCameraLookAt.set(12, 0, 0);
                this.scene3D.cameraRotation = { x: 0, y: -Math.PI * 0.15 };
                break;
            case 'center':
                this.targetCameraPosition.set(0, 2, 15);
                this.targetCameraLookAt.set(0, 0, 0);
                this.scene3D.cameraRotation = { x: 0, y: 0 };
                break;
        }
    }

    updateUI(section) {
        const title = document.getElementById('section-title');
        const btnCV = document.getElementById('btn-cv');
        const btnPortfolio = document.getElementById('btn-portfolio');

        // Update button states
        btnCV.classList.remove('active');
        btnPortfolio.classList.remove('active');

        switch (section) {
            case 'cv':
                title.textContent = 'Curriculum Vitae';
                title.style.opacity = '1';
                btnCV.classList.add('active');
                break;
            case 'portfolio':
                title.textContent = 'Portfolio';
                title.style.opacity = '1';
                btnPortfolio.classList.add('active');
                break;
            case 'center':
                title.textContent = '';
                title.style.opacity = '0';
                break;
        }
    }

    update(deltaTime) {
        // Update particles animation
        if (this.particles) {
            const time = Date.now() * 0.001;
            const positions = this.particles.geometry.attributes.position.array;

            for (let i = 0; i < this.particles.count; i++) {
                const t = ((i / this.particles.count) + time * 0.1) % 1;
                const point = this.particles.path.getPoint(t);
                positions[i * 3] = point.x;
                positions[i * 3 + 1] = point.y;
                positions[i * 3 + 2] = point.z;
            }

            this.particles.geometry.attributes.position.needsUpdate = true;
        }

        // Animate connector
        if (this.connector) {
            this.connector.tube.material.emissiveIntensity =
                0.3 + Math.sin(Date.now() * 0.002) * 0.2;
        }

        // Handle camera transition
        if (this.isTransitioning) {
            this.transitionProgress += this.transitionSpeed;

            if (this.transitionProgress >= 1) {
                this.transitionProgress = 1;
                this.isTransitioning = false;
            }

            // Smooth easing function (ease-in-out)
            const t = this.easeInOutCubic(this.transitionProgress);

            // Interpolate camera position
            this.scene3D.camera.position.lerp(this.targetCameraPosition, t);
        }
    }

    easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    getCurrentSection() {
        return this.currentSection;
    }
}
