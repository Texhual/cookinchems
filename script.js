// Chemical Reaction Explainer - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Main menu and section navigation
    const mainMenu = document.getElementById('main-menu');
    const btnChloroacetone = document.getElementById('btn-chloroacetone');
    const btnP2P = document.getElementById('btn-p2p');
    const btnAlkylation = document.getElementById('btn-alkylation');
    const btnMethamphetamine = document.getElementById('btn-methamphetamine');
    const prologueChloroacetone = document.getElementById('prologue-chloroacetone');
    const prologueP2P = document.getElementById('prologue-p2p');
    const prologueMethamphetamine = document.getElementById('prologue-methamphetamine');
    const alkylationSection = document.getElementById('alkylation-section');

    function hideAllSections() {
        mainMenu.style.display = 'none';
        prologueChloroacetone.style.display = 'none';
        prologueP2P.style.display = 'none';
        prologueMethamphetamine.style.display = 'none';
        alkylationSection.style.display = 'none';
    }

    function showSection(section) {
        hideAllSections();
        section.style.display = '';
    }

    // Show main menu at start
    hideAllSections();
    mainMenu.style.display = '';

    // Button event listeners
    btnChloroacetone.addEventListener('click', function() {
        showSection(prologueChloroacetone);
    });
    btnP2P.addEventListener('click', function() {
        showSection(prologueP2P);
    });
    btnAlkylation.addEventListener('click', function() {
        showSection(alkylationSection);
    });
    btnMethamphetamine.addEventListener('click', function() {
        showSection(prologueMethamphetamine);
    });

    // New Game buttons
    document.querySelectorAll('.new-game-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showSection(mainMenu);
        });
    });

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // Step animation on scroll
    const steps = document.querySelectorAll('.step');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        stepObserver.observe(step);
    });

    // Molecule hover effects
    const molecules = document.querySelectorAll('.molecule');
    
    molecules.forEach(molecule => {
        molecule.addEventListener('mouseenter', () => {
            molecule.style.transform = 'scale(1.05)';
            molecule.style.boxShadow = '0 15px 30px rgba(102, 126, 234, 0.4)';
        });
        
        molecule.addEventListener('mouseleave', () => {
            molecule.style.transform = 'scale(1)';
            molecule.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.3)';
        });
    });

    // Chemical equation highlighting
    const chemicalEquations = document.querySelectorAll('.chemical-equation');
    
    chemicalEquations.forEach(equation => {
        equation.addEventListener('click', () => {
            // Add a brief highlight effect
            equation.style.background = '#667eea';
            equation.style.color = 'white';
            
            setTimeout(() => {
                equation.style.background = '#f7fafc';
                equation.style.color = '#2d3748';
            }, 500);
        });
    });

    // Reaction conditions animation
    const conditions = document.querySelectorAll('.condition');
    
    const conditionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    conditions.forEach(condition => {
        condition.style.opacity = '0';
        condition.style.transform = 'translateY(20px)';
        condition.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        conditionObserver.observe(condition);
    });

    // Safety notes emphasis
    const safetyItems = document.querySelectorAll('.safety-item');
    
    safetyItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.02)';
            item.style.boxShadow = '0 10px 25px rgba(229, 62, 62, 0.3)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1)';
            item.style.boxShadow = 'none';
        });
    });

    // Progress indicator for steps
    function updateProgress() {
        const steps = document.querySelectorAll('.step');
        const totalSteps = steps.length;
        let completedSteps = 0;
        
        steps.forEach(step => {
            const rect = step.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                completedSteps++;
            }
        });
        
        const progress = (completedSteps / totalSteps) * 100;
        
        // Create or update progress bar
        let progressBar = document.querySelector('.progress-bar');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'progress-bar';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                height: 4px;
                background: linear-gradient(90deg, #667eea, #764ba2);
                z-index: 1000;
                transition: width 0.3s ease;
            `;
            document.body.appendChild(progressBar);
        }
        
        progressBar.style.width = `${progress}%`;
    }

    // Update progress on scroll
    window.addEventListener('scroll', updateProgress);
    updateProgress(); // Initial call

    // Interactive molecular structure viewer
    function createMolecularViewer() {
        const structures = document.querySelectorAll('.molecular-structure');
        
        structures.forEach(structure => {
            structure.addEventListener('click', () => {
                // Add a subtle animation to show interaction
                structure.style.transform = 'scale(1.02)';
                structure.style.transition = 'transform 0.2s ease';
                
                setTimeout(() => {
                    structure.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    createMolecularViewer();

    // Temperature and pressure simulation
    function createSimulationControls() {
        const simulationContainer = document.createElement('div');
        simulationContainer.className = 'simulation-controls';
        simulationContainer.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 20px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            min-width: 200px;
        `;
        
        simulationContainer.innerHTML = `
            <h4 style="margin-bottom: 15px; color: #2d3748;">Reaction Simulation</h4>
            <div style="margin-bottom: 10px;">
                <label style="display: block; margin-bottom: 5px; color: #4a5568;">Temperature (°C):</label>
                <input type="range" id="tempSlider" min="25" max="80" value="50" style="width: 100%;">
                <span id="tempValue" style="font-size: 0.9rem; color: #667eea;">50°C</span>
            </div>
            <div style="margin-bottom: 10px;">
                <label style="display: block; margin-bottom: 5px; color: #4a5568;">Pressure (atm):</label>
                <input type="range" id="pressureSlider" min="1" max="5" value="3" step="0.5" style="width: 100%;">
                <span id="pressureValue" style="font-size: 0.9rem; color: #667eea;">3 atm</span>
            </div>
            <button id="simulateBtn" style="
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 8px;
                cursor: pointer;
                font-size: 0.9rem;
                width: 100%;
            ">Simulate Reaction</button>
        `;
        
        document.body.appendChild(simulationContainer);
        
        // Add event listeners for simulation controls
        const tempSlider = document.getElementById('tempSlider');
        const tempValue = document.getElementById('tempValue');
        const pressureSlider = document.getElementById('pressureSlider');
        const pressureValue = document.getElementById('pressureValue');
        const simulateBtn = document.getElementById('simulateBtn');
        
        tempSlider.addEventListener('input', () => {
            tempValue.textContent = `${tempSlider.value}°C`;
        });
        
        pressureSlider.addEventListener('input', () => {
            pressureValue.textContent = `${pressureSlider.value} atm`;
        });
        
        simulateBtn.addEventListener('click', () => {
            simulateReaction(tempSlider.value, pressureSlider.value);
        });
    }

    function simulateReaction(temperature, pressure) {
        // Create a simple animation to simulate the reaction
        const molecules = document.querySelectorAll('.molecule');
        
        molecules.forEach((molecule, index) => {
            setTimeout(() => {
                molecule.style.transform = 'scale(1.1)';
                molecule.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.5)';
                
                setTimeout(() => {
                    molecule.style.transform = 'scale(1)';
                    molecule.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.3)';
                }, 500);
            }, index * 200);
        });
        
        // Show simulation results
        setTimeout(() => {
            showSimulationResults(temperature, pressure);
        }, 1500);
    }

    function showSimulationResults(temperature, pressure) {
        const resultsDiv = document.createElement('div');
        resultsDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            z-index: 1001;
            max-width: 400px;
            text-align: center;
        `;
        
        const efficiency = calculateEfficiency(temperature, pressure);
        
        resultsDiv.innerHTML = `
            <h3 style="color: #2d3748; margin-bottom: 20px;">Simulation Results</h3>
            <p style="color: #4a5568; margin-bottom: 15px;">Temperature: ${temperature}°C</p>
            <p style="color: #4a5568; margin-bottom: 15px;">Pressure: ${pressure} atm</p>
            <p style="color: #667eea; font-weight: 600; margin-bottom: 20px;">Estimated Yield: ${efficiency}%</p>
            <button onclick="this.parentElement.remove()" style="
                background: #667eea;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 8px;
                cursor: pointer;
            ">Close</button>
        `;
        
        document.body.appendChild(resultsDiv);
    }

    function calculateEfficiency(temperature, pressure) {
        // Simple calculation based on temperature and pressure
        const tempFactor = Math.min(temperature / 60, 1.2);
        const pressureFactor = Math.min(pressure / 3, 1.3);
        const baseEfficiency = 75;
        
        return Math.round(baseEfficiency * tempFactor * pressureFactor);
    }

    // Initialize simulation controls after a delay
    setTimeout(createSimulationControls, 2000);

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    document.querySelector('[data-tab="overview"]').click();
                    break;
                case '2':
                    e.preventDefault();
                    document.querySelector('[data-tab="kinetics"]').click();
                    break;
                case '3':
                    e.preventDefault();
                    document.querySelector('[data-tab="thermodynamics"]').click();
                    break;
                case '4':
                    e.preventDefault();
                    document.querySelector('[data-tab="applications"]').click();
                    break;
            }
        }
    });

    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Add tooltips for chemical formulas
    const formulas = document.querySelectorAll('.chemical-formula');
    formulas.forEach(formula => {
        formula.title = 'Click to learn more about this molecule';
        formula.style.cursor = 'pointer';
        
        formula.addEventListener('click', () => {
            showMoleculeInfo(formula.textContent);
        });
    });

    function showMoleculeInfo(formula) {
        const infoDiv = document.createElement('div');
        infoDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            z-index: 1001;
            max-width: 350px;
            text-align: center;
        `;
        
        const moleculeData = getMoleculeData(formula);
        
        infoDiv.innerHTML = `
            <h3 style="color: #2d3748; margin-bottom: 15px;">${formula}</h3>
            <p style="color: #4a5568; margin-bottom: 10px;"><strong>Molecular Weight:</strong> ${moleculeData.weight} g/mol</p>
            <p style="color: #4a5568; margin-bottom: 10px;"><strong>Boiling Point:</strong> ${moleculeData.boilingPoint}</p>
            <p style="color: #4a5568; margin-bottom: 15px;"><strong>Density:</strong> ${moleculeData.density}</p>
            <button onclick="this.parentElement.remove()" style="
                background: #667eea;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 8px;
                cursor: pointer;
            ">Close</button>
        `;
        
        document.body.appendChild(infoDiv);
    }

    function getMoleculeData(formula) {
        const data = {
            'C₆H₅-CO-CH₃': {
                weight: '120.15',
                boilingPoint: '202°C',
                density: '1.026 g/cm³'
            },
            'C₆H₅-CH₂-NH-CH₃': {
                weight: '121.18',
                boilingPoint: '185°C',
                density: '0.956 g/cm³'
            },
            'C₆H₅-C=N-CH₃': {
                weight: '119.14',
                boilingPoint: '195°C',
                density: '1.012 g/cm³'
            }
        };
        
        return data[formula] || {
            weight: 'N/A',
            boilingPoint: 'N/A',
            density: 'N/A'
        };
    }

    console.log('Chemical Reaction Explainer loaded successfully!');
    console.log('Keyboard shortcuts: Ctrl+1-4 to navigate tabs');
}); 