import * as THREE from 'three';
import { portfolioData } from './data.js';

export class PortfolioSection {
    constructor(scene3D) {
        this.scene3D = scene3D;
        this.group = new THREE.Group();
        this.group.position.x = 12;
        this.objects = [];
        this.createSection();
    }

    createSection() {
        // Create project cards in 3D space
        this.createProjectCards();

        // Create floating category tags
        this.createCategoryTags();

        // Add title
        this.createTitle();
    }

    createProjectCards() {
        const projects = portfolioData.projects;
        const rows = 2;
        const cols = Math.ceil(projects.length / rows);

        projects.forEach((project, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;

            // Card geometry
            const cardGeometry = new THREE.BoxGeometry(3.5, 4, 0.3);
            const cardMaterial = new THREE.MeshStandardMaterial({
                color: this.getProjectColor(project.category),
                metalness: 0.4,
                roughness: 0.5
            });

            const card = new THREE.Mesh(cardGeometry, cardMaterial);
            card.position.set(
                (col - cols / 2) * 4.5,
                (row - rows / 2) * 5,
                0
            );
            card.castShadow = true;
            card.receiveShadow = true;

            // Add border effect
            const borderGeometry = new THREE.BoxGeometry(3.7, 4.2, 0.2);
            const borderMaterial = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                metalness: 0.9,
                roughness: 0.1,
                emissive: 0xffffff,
                emissiveIntensity: 0.1
            });
            const border = new THREE.Mesh(borderGeometry, borderMaterial);
            border.position.z = -0.1;
            card.add(border);

            // Add decorative elements to represent project image
            const imageGeometry = new THREE.BoxGeometry(3, 2, 0.05);
            const imageMaterial = new THREE.MeshStandardMaterial({
                color: this.getProjectColor(project.category),
                metalness: 0.2,
                roughness: 0.8
            });
            const image = new THREE.Mesh(imageGeometry, imageMaterial);
            image.position.set(0, 0.7, 0.2);
            card.add(image);

            // Add tech stack indicators
            project.technologies.slice(0, 3).forEach((tech, techIndex) => {
                const techGeometry = new THREE.BoxGeometry(0.8, 0.3, 0.05);
                const techMaterial = new THREE.MeshStandardMaterial({
                    color: 0x3498db,
                    metalness: 0.6,
                    roughness: 0.4
                });
                const techBox = new THREE.Mesh(techGeometry, techMaterial);
                techBox.position.set(
                    -1 + techIndex * 1,
                    -1.5,
                    0.2
                );
                card.add(techBox);
            });

            // Featured project indicator
            if (project.featured) {
                const starGeometry = new THREE.OctahedronGeometry(0.3);
                const starMaterial = new THREE.MeshStandardMaterial({
                    color: 0xf39c12,
                    metalness: 0.9,
                    roughness: 0.1,
                    emissive: 0xf39c12,
                    emissiveIntensity: 0.5
                });
                const star = new THREE.Mesh(starGeometry, starMaterial);
                star.position.set(1.5, 1.8, 0.2);
                card.add(star);

                // Animate star
                star.userData.animate = true;
            }

            // Interactive behavior
            card.userData.project = project;
            card.userData.onClick = () => this.showProjectDetails(project);
            card.userData.onHover = (obj) => {
                obj.scale.set(1.1, 1.1, 1.1);
                obj.material.emissive.setHex(0x3498db);
                obj.material.emissiveIntensity = 0.3;
            };
            card.userData.onHoverOut = (obj) => {
                obj.scale.set(1, 1, 1);
                obj.material.emissive.setHex(0x000000);
                obj.material.emissiveIntensity = 0;
            };

            this.scene3D.addClickableObject(card);
            this.group.add(card);
            this.objects.push(card);
        });
    }

    createCategoryTags() {
        const categories = portfolioData.categories.slice(1); // Skip "Tous"

        categories.forEach((category, index) => {
            const tagGeometry = new THREE.BoxGeometry(2, 0.6, 0.3);
            const tagMaterial = new THREE.MeshStandardMaterial({
                color: this.getProjectColor(category),
                metalness: 0.7,
                roughness: 0.3,
                emissive: this.getProjectColor(category),
                emissiveIntensity: 0.2
            });

            const tag = new THREE.Mesh(tagGeometry, tagMaterial);

            // Position tags in a circle around the portfolio
            const angle = (index / categories.length) * Math.PI * 2;
            const radius = 10;
            tag.position.set(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                -3
            );
            tag.lookAt(0, 0, 0);
            tag.castShadow = true;

            // Store animation data
            tag.userData.angle = angle;
            tag.userData.radius = radius;
            tag.userData.category = category;

            // Interactive behavior
            tag.userData.onClick = () => this.filterByCategory(category);
            tag.userData.onHover = (obj) => {
                obj.scale.set(1.2, 1.2, 1.2);
                obj.material.emissiveIntensity = 0.5;
            };
            tag.userData.onHoverOut = (obj) => {
                obj.scale.set(1, 1, 1);
                obj.material.emissiveIntensity = 0.2;
            };

            this.scene3D.addClickableObject(tag);
            this.group.add(tag);
            this.objects.push(tag);
        });
    }

    createTitle() {
        const titleGroup = new THREE.Group();
        titleGroup.position.set(0, 8, 0);

        const geometry = new THREE.BoxGeometry(5, 0.6, 0.3);
        const material = new THREE.MeshStandardMaterial({
            color: 0x9b59b6,
            metalness: 0.7,
            roughness: 0.3,
            emissive: 0x9b59b6,
            emissiveIntensity: 0.3
        });

        const titleBox = new THREE.Mesh(geometry, material);
        titleGroup.add(titleBox);

        this.group.add(titleGroup);
    }

    getProjectColor(category) {
        const colors = {
            'WebGL': 0x3498db,
            'Full Stack': 0x2ecc71,
            'Data Viz': 0xe74c3c,
            'Mobile': 0xf39c12,
            'Web Design': 0x9b59b6
        };
        return colors[category] || 0x95a5a6;
    }

    showProjectDetails(project) {
        const panel = document.getElementById('info-panel');
        panel.innerHTML = `
            <div class="project-card">
                <h2>${project.title}</h2>
                <p style="color: #3498db; font-weight: bold;">${project.category} | ${project.year}</p>
                ${project.featured ? '<p style="color: #f39c12;">⭐ Projet mis en avant</p>' : ''}

                <h3>📝 Description</h3>
                <p>${project.description}</p>

                <h3>🛠️ Technologies utilisées</h3>
                <div>
                    ${project.technologies.map(tech =>
                        `<span class="skill-tag">${tech}</span>`
                    ).join('')}
                </div>

                <h3>🔗 Liens</h3>
                <p><a href="${project.link}" target="_blank" style="color: #3498db;">Voir le projet</a></p>
            </div>
        `;
        panel.classList.add('visible');
    }

    filterByCategory(category) {
        const panel = document.getElementById('info-panel');
        const filtered = portfolioData.projects.filter(p => p.category === category);

        panel.innerHTML = `
            <h2>📂 ${category}</h2>
            <p>${filtered.length} projet(s) dans cette catégorie</p>
            ${filtered.map(project => `
                <div class="project-card">
                    <h4>${project.title}</h4>
                    <p style="color: #7f8c8d; font-size: 12px;">${project.year}</p>
                    <p style="font-size: 14px;">${project.description}</p>
                    <div>
                        ${project.technologies.slice(0, 3).map(tech =>
                            `<span class="skill-tag">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
            `).join('')}
        `;
        panel.classList.add('visible');
    }

    update(deltaTime) {
        const time = Date.now() * 0.001;

        this.objects.forEach((obj) => {
            // Animate category tags in orbit
            if (obj.userData.angle !== undefined) {
                const angle = obj.userData.angle + time * 0.1;
                obj.position.x = Math.cos(angle) * obj.userData.radius;
                obj.position.y = Math.sin(angle) * obj.userData.radius;
                obj.lookAt(0, 0, 0);
                obj.rotation.z += 0.01;
            }

            // Animate featured stars
            if (obj.children) {
                obj.children.forEach(child => {
                    if (child.userData.animate) {
                        child.rotation.y += 0.05;
                        child.rotation.z += 0.03;
                    }
                });
            }

            // Subtle floating animation for cards
            if (obj.userData.project) {
                obj.position.z = Math.sin(time + obj.position.x) * 0.3;
                obj.rotation.y = Math.sin(time * 0.5 + obj.position.y) * 0.05;
            }
        });
    }

    getGroup() {
        return this.group;
    }

    show() {
        this.scene3D.add(this.group);
    }

    hide() {
        this.scene3D.remove(this.group);
    }
}
