import { Scene3D } from './Scene3D.js';
import { CVSection } from './CVSection.js';
import { PortfolioSection } from './PortfolioSection.js';
import { Navigation } from './Navigation.js';

class App {
    constructor() {
        this.init();
    }

    async init() {
        // Show loading screen
        const loading = document.getElementById('loading');

        try {
            // Initialize 3D scene
            const container = document.getElementById('canvas-container');
            this.scene3D = new Scene3D(container);

            // Create sections
            this.cvSection = new CVSection(this.scene3D);
            this.portfolioSection = new PortfolioSection(this.scene3D);

            // Add sections to scene
            this.scene3D.add(this.cvSection.getGroup());
            this.scene3D.add(this.portfolioSection.getGroup());

            // Setup navigation
            this.navigation = new Navigation(
                this.scene3D,
                this.cvSection,
                this.portfolioSection
            );

            // Start animation loop
            this.startAnimationLoop();

            // Hide loading screen
            setTimeout(() => {
                loading.style.opacity = '0';
                setTimeout(() => {
                    loading.style.display = 'none';
                    this.showWelcomeMessage();
                }, 500);
            }, 1500);

        } catch (error) {
            console.error('Error initializing app:', error);
            loading.innerHTML = '<p>Erreur lors du chargement. Veuillez rafraîchir la page.</p>';
        }
    }

    showWelcomeMessage() {
        const panel = document.getElementById('info-panel');
        panel.innerHTML = `
            <h2>👋 Bienvenue!</h2>
            <p>Explorez ce parcours interactif en 3D qui relie mon CV et mon Portfolio.</p>

            <h3>🎮 Comment naviguer:</h3>
            <ul>
                <li><strong>Cliquez et glissez</strong> pour faire tourner la caméra</li>
                <li><strong>Cliquez sur les boutons</strong> en haut à droite pour naviguer entre CV et Portfolio</li>
                <li><strong>Cliquez sur les objets</strong> 3D pour voir les détails</li>
            </ul>

            <h3>🎯 Que découvrir:</h3>
            <ul>
                <li><strong>CV:</strong> Cliquez sur la carte principale, les sphères de compétences ou les points de la timeline</li>
                <li><strong>Portfolio:</strong> Cliquez sur les cartes de projets ou les tags de catégories flottants</li>
            </ul>

            <p style="margin-top: 20px; padding: 15px; background: #ecf0f1; border-radius: 8px;">
                <strong>💡 Astuce:</strong> Utilisez les boutons CV et Portfolio pour une navigation rapide entre les sections!
            </p>
        `;
        panel.classList.add('visible');

        // Auto-hide after 10 seconds
        setTimeout(() => {
            panel.classList.remove('visible');
        }, 10000);
    }

    startAnimationLoop() {
        const clock = {
            oldTime: Date.now()
        };

        const animate = () => {
            requestAnimationFrame(animate);

            const time = Date.now();
            const deltaTime = (time - clock.oldTime) / 1000;
            clock.oldTime = time;

            // Update sections
            this.cvSection.update(deltaTime);
            this.portfolioSection.update(deltaTime);

            // Update navigation
            this.navigation.update(deltaTime);
        };

        animate();
    }
}

// Start the application
new App();
