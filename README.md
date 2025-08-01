# Chemical Reaction Explainer

## Reductive Alkylation Hydrogenolysis of Phenyl-2-propanone with N-benzylmethylamine

A comprehensive, interactive web application that explains the step-by-step mechanism of the reductive alkylation hydrogenolysis reaction between phenyl-2-propanone and N-benzylmethylamine.

## Features

### 🧪 Interactive Reaction Visualization
- **Step-by-step mechanism breakdown** with detailed explanations
- **Chemical equations** with proper formatting and subscripts
- **Molecular structure displays** for reactants, intermediates, and products
- **Animated transitions** and hover effects for better engagement

### 📊 Comprehensive Information
- **Reaction conditions** (temperature, pressure, catalyst, solvent, time, pH)
- **Detailed mechanism analysis** with multiple tabs:
  - Overview of the reaction process
  - Reaction kinetics and rate equations
  - Thermodynamic considerations
  - Industrial applications

### 🔬 Interactive Simulation
- **Real-time reaction simulation** with adjustable parameters
- **Temperature and pressure controls** with live feedback
- **Yield prediction** based on reaction conditions
- **Molecular information** popups for chemical formulas

### 🛡️ Safety Information
- **Safety considerations** for all reagents and conditions
- **Hazard warnings** for hydrogen gas, catalysts, and solvents
- **Best practices** for laboratory safety

### 🎨 Modern User Interface
- **Responsive design** that works on desktop, tablet, and mobile
- **Beautiful gradient backgrounds** and glass-morphism effects
- **Smooth animations** and transitions
- **Progress tracking** through the reaction steps

## How to Use

### Getting Started
1. **Open the application**: Double-click `index.html` to open in your web browser
2. **Navigate the interface**: Use the scroll wheel or arrow keys to move through sections
3. **Explore reaction steps**: Click on each step to see detailed information

### Interactive Features

#### Tab Navigation
- Use the tab buttons to switch between different aspects of the reaction:
  - **Overview**: General reaction description
  - **Kinetics**: Rate equations and factors affecting reaction rate
  - **Thermodynamics**: Energy changes and equilibrium data
  - **Applications**: Industrial uses and practical applications

#### Simulation Controls
- **Temperature slider**: Adjust from 25°C to 80°C
- **Pressure slider**: Adjust from 1 to 5 atm
- **Simulate button**: Run the reaction with your chosen conditions
- **Results display**: See predicted yield based on your parameters

#### Molecular Information
- **Click on chemical formulas** to see detailed molecular properties
- **Hover over molecules** for enhanced visual effects
- **Interactive equations** that highlight when clicked

### Keyboard Shortcuts
- `Ctrl + 1`: Switch to Overview tab
- `Ctrl + 2`: Switch to Kinetics tab
- `Ctrl + 3`: Switch to Thermodynamics tab
- `Ctrl + 4`: Switch to Applications tab

## Reaction Mechanism

### Step 1: Imine Formation
The carbonyl group of phenyl-2-propanone reacts with the primary amine group of N-benzylmethylamine to form an imine intermediate, with the elimination of water.

**Chemical Equation:**
```
C₆H₅-CO-CH₃ + C₆H₅-CH₂-NH-CH₃ → C₆H₅-C=N-CH₃ + H₂O
```

### Step 2: Reduction of Imine
The imine intermediate is reduced by hydrogen in the presence of a catalyst (typically Pd/C or Pt/C) to form a secondary amine.

**Chemical Equation:**
```
C₆H₅-C=N-CH₃ + H₂ → C₆H₅-CH₂-NH-CH₃
```

### Step 3: Hydrogenolysis
Under hydrogenolysis conditions, the N-benzyl group is cleaved, removing the benzyl moiety and leaving the methylamine group.

**Chemical Equation:**
```
C₆H₅-CH₂-NH-CH₃ + H₂ → NH-CH₃ + C₆H₅-CH₃
```

## Reaction Conditions

| Parameter | Range | Optimal Value |
|-----------|-------|---------------|
| Temperature | 25-80°C | 50-60°C |
| Pressure | 1-5 atm H₂ | 3 atm |
| Catalyst | Pd/C or Pt/C | 5-10% Pd/C |
| Solvent | Methanol, Ethanol, THF | Methanol |
| Time | 2-24 hours | 6-12 hours |
| pH | Neutral to slightly acidic | 6-7 |

## Technical Details

### Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### File Structure
```
ChemicalReactionExplainer/
├── index.html          # Main HTML file
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

### Dependencies
- **Font Awesome 6.0.0**: For icons (loaded via CDN)
- **Google Fonts (Inter)**: For typography (loaded via CDN)
- **No additional installations required**

## Educational Value

This application is designed for:
- **Chemistry students** learning organic reaction mechanisms
- **Researchers** studying reductive alkylation reactions
- **Educators** teaching organic chemistry concepts
- **Industry professionals** working with amine synthesis

## Safety Notes

⚠️ **Important Safety Information**

- **Hydrogen Gas**: Highly flammable and explosive. Use in well-ventilated areas with proper safety equipment.
- **Catalysts**: Pyrophoric when dry. Handle with care and avoid exposure to air.
- **Solvents**: Flammable organic solvents. Use appropriate PPE and work in fume hoods.

## Development

### Customization
The application is built with vanilla HTML, CSS, and JavaScript, making it easy to:
- Modify reaction parameters
- Add new reaction steps
- Change visual styling
- Extend functionality

### Adding New Reactions
To add a new reaction:
1. Update the HTML structure in `index.html`
2. Modify the CSS styling in `styles.css`
3. Extend the JavaScript functionality in `script.js`
4. Update molecular data in the `getMoleculeData()` function

## License

This educational software is provided as-is for educational purposes. Feel free to modify and distribute for educational use.

## Contact

For questions or suggestions about this chemical reaction explainer, please refer to the source code comments for technical details.

---

**Note**: This is an educational tool designed to explain chemical reactions. Always consult proper laboratory procedures and safety guidelines when performing actual chemical reactions. 