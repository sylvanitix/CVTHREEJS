import * as THREE from 'three';
import { cvData } from './data.js';

export class CVSection {
    constructor(scene3D) {
        this.scene3D = scene3D;
        this.group = new THREE.Group();
        this.group.position.x = -12;
        this.objects = [];
        this.createSection();
    }

    createSection() {
        // Create main CV card
        this.createMainCard();

        // Create floating skill orbs
        this.createSkillOrbs();

        // Create experience timeline
        this.createTimeline();

        // Add title
        this.createTitle();
    }

    createMainCard() {
        // Main card geometry
        const cardGeometry = new THREE.BoxGeometry(5, 7, 0.5);
        const cardMaterial = new THREE.MeshStandardMaterial({
            color: 0x2c3e50,
            metalness: 0.3,
            roughness: 0.4
        });

        const card = new THREE.Mesh(cardGeometry, cardMaterial);
        card.position.set(0, 0, 0);
        card.castShadow = true;
        card.receiveShadow = true;

        // Add border
        const borderGeometry = new THREE.BoxGeometry(5.2, 7.2, 0.3);
        const borderMaterial = new THREE.MeshStandardMaterial({
            color: 0x3498db,
            metalness: 0.8,
            roughness: 0.2
        });
        const border = new THREE.Mesh(borderGeometry, borderMaterial);
        border.position.z = -0.15;
        card.add(border);

        // Interactive behavior
        card.userData.onClick = () => this.showCVDetails();
        card.userData.onHover = (obj) => {
            obj.material.emissive.setHex(0x3498db);
        };
        card.userData.onHoverOut = (obj) => {
            obj.material.emissive.setHex(0x000000);
        };

        this.scene3D.addClickableObject(card);
        this.group.add(card);
        this.objects.push(card);

        // Add decorative elements
        this.addCardDecorations(card);
    }

    addCardDecorations(card) {
        // Profile picture placeholder
        const pictureGeometry = new THREE.CircleGeometry(0.8, 32);
        const pictureMaterial = new THREE.MeshStandardMaterial({
            color: 0xecf0f1,
            metalness: 0.1,
            roughness: 0.8
        });
        const picture = new THREE.Mesh(pictureGeometry, pictureMaterial);
        picture.position.set(0, 2.5, 0.3);
        card.add(picture);

        // Add icon lines (simplified text representation)
        for (let i = 0; i < 4; i++) {
            const lineGeometry = new THREE.BoxGeometry(3, 0.15, 0.05);
            const lineMaterial = new THREE.MeshStandardMaterial({
                color: 0xecf0f1,
                metalness: 0.2,
                roughness: 0.6
            });
            const line = new THREE.Mesh(lineGeometry, lineMaterial);
            line.position.set(0, 1 - i * 0.8, 0.3);
            card.add(line);
        }
    }

    createSkillOrbs() {
        const skills = [
            ...cvData.skills.frontend.slice(0, 4),
            ...cvData.skills.backend.slice(0, 3)
        ];

        skills.forEach((skill, index) => {
            const angle = (index / skills.length) * Math.PI * 2;
            const radius = 6;

            const orbGeometry = new THREE.SphereGeometry(0.4, 32, 32);
            const orbMaterial = new THREE.MeshStandardMaterial({
                color: this.getSkillColor(index),
                metalness: 0.6,
                roughness: 0.3,
                emissive: this.getSkillColor(index),
                emissiveIntensity: 0.2
            });

            const orb = new THREE.Mesh(orbGeometry, orbMaterial);
            orb.position.set(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                Math.sin(Date.now() * 0.001 + index) * 2
            );
            orb.castShadow = true;

            // Store original position for animation
            orb.userData.originalPos = orb.position.clone();
            orb.userData.angle = angle;
            orb.userData.radius = radius;
            orb.userData.offset = index;
            orb.userData.skill = skill;

            // Interactive behavior
            orb.userData.onClick = () => this.showSkillDetails(skill);
            orb.userData.onHover = (obj) => {
                obj.scale.set(1.3, 1.3, 1.3);
                obj.material.emissiveIntensity = 0.5;
            };
            orb.userData.onHoverOut = (obj) => {
                obj.scale.set(1, 1, 1);
                obj.material.emissiveIntensity = 0.2;
            };

            this.scene3D.addClickableObject(orb);
            this.group.add(orb);
            this.objects.push(orb);
        });
    }

    createTimeline() {
        const timelineGroup = new THREE.Group();
        timelineGroup.position.set(0, -5, 2);

        // Timeline line
        const lineGeometry = new THREE.CylinderGeometry(0.05, 0.05, 8, 16);
        const lineMaterial = new THREE.MeshStandardMaterial({
            color: 0x3498db,
            metalness: 0.7,
            roughness: 0.3
        });
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.rotation.z = Math.PI / 2;
        timelineGroup.add(line);

        // Timeline nodes
        cvData.experience.forEach((exp, index) => {
            const nodeGeometry = new THREE.SphereGeometry(0.3, 32, 32);
            const nodeMaterial = new THREE.MeshStandardMaterial({
                color: 0xe74c3c,
                metalness: 0.8,
                roughness: 0.2,
                emissive: 0xe74c3c,
                emissiveIntensity: 0.3
            });

            const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
            node.position.x = -3 + index * 3;
            node.castShadow = true;

            node.userData.onClick = () => this.showExperienceDetails(exp);
            node.userData.onHover = (obj) => {
                obj.scale.set(1.4, 1.4, 1.4);
                obj.material.emissiveIntensity = 0.6;
            };
            node.userData.onHoverOut = (obj) => {
                obj.scale.set(1, 1, 1);
                obj.material.emissiveIntensity = 0.3;
            };

            this.scene3D.addClickableObject(node);
            timelineGroup.add(node);
        });

        this.group.add(timelineGroup);
    }

    createTitle() {
        // Create a simple 3D text representation using boxes
        const titleGroup = new THREE.Group();
        titleGroup.position.set(0, 5, 0);

        const geometry = new THREE.BoxGeometry(4, 0.5, 0.2);
        const material = new THREE.MeshStandardMaterial({
            color: 0x3498db,
            metalness: 0.7,
            roughness: 0.3,
            emissive: 0x3498db,
            emissiveIntensity: 0.2
        });

        const titleBox = new THREE.Mesh(geometry, material);
        titleGroup.add(titleBox);

        this.group.add(titleGroup);
    }

    getSkillColor(index) {
        const colors = [0x3498db, 0x2ecc71, 0xe74c3c, 0xf39c12, 0x9b59b6, 0x1abc9c, 0xe67e22];
        return colors[index % colors.length];
    }

    showCVDetails() {
        const panel = document.getElementById('info-panel');
        panel.innerHTML = `
            <h2>${cvData.personalInfo.name}</h2>
            <p style="font-size: 18px; color: #3498db; font-weight: bold;">${cvData.personalInfo.title}</p>

            <h3>📧 Contact</h3>
            <p>Email: ${cvData.personalInfo.email}<br>
            Téléphone: ${cvData.personalInfo.phone}<br>
            Localisation: ${cvData.personalInfo.location}</p>

            <h3>👤 À propos</h3>
            <p>${cvData.summary}</p>

            <h3>💼 Expérience</h3>
            ${cvData.experience.map(exp => `
                <div style="margin-bottom: 15px;">
                    <strong>${exp.title}</strong><br>
                    <span style="color: #7f8c8d;">${exp.company} | ${exp.period}</span>
                    <p>${exp.description}</p>
                </div>
            `).join('')}

            <h3>🎓 Formation</h3>
            ${cvData.education.map(edu => `
                <div style="margin-bottom: 15px;">
                    <strong>${edu.degree}</strong><br>
                    <span style="color: #7f8c8d;">${edu.school} | ${edu.period}</span>
                    <p>${edu.details}</p>
                </div>
            `).join('')}

            <h3>🛠️ Compétences</h3>
            <div>
                ${Object.values(cvData.skills).flat().map(skill =>
                    `<span class="skill-tag">${skill}</span>`
                ).join('')}
            </div>
        `;
        panel.classList.add('visible');
    }

    showSkillDetails(skill) {
        const panel = document.getElementById('info-panel');
        panel.innerHTML = `
            <h2>🛠️ ${skill}</h2>
            <p>Cette compétence fait partie de mon expertise technique.</p>
            <p>Cliquez sur la carte CV principale pour voir tous les détails de mon profil.</p>
        `;
        panel.classList.add('visible');
    }

    showExperienceDetails(experience) {
        const panel = document.getElementById('info-panel');
        panel.innerHTML = `
            <h2>${experience.title}</h2>
            <p style="font-size: 16px; color: #3498db;"><strong>${experience.company}</strong></p>
            <p style="color: #7f8c8d;">${experience.period}</p>
            <p>${experience.description}</p>
            <h3>Réalisations clés:</h3>
            <ul>
                ${experience.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
        `;
        panel.classList.add('visible');
    }

    update(deltaTime) {
        // Animate skill orbs
        this.objects.forEach((obj, index) => {
            if (obj.userData.angle !== undefined) {
                const time = Date.now() * 0.001;
                obj.position.x = Math.cos(obj.userData.angle + time * 0.2) * obj.userData.radius;
                obj.position.y = Math.sin(obj.userData.angle + time * 0.2) * obj.userData.radius;
                obj.position.z = Math.sin(time + obj.userData.offset) * 1.5;
                obj.rotation.y += 0.01;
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
