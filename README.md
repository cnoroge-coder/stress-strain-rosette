# MechLab — 2D Stress & Strain Rosette Analysis

A lightweight, browser-based engineering calculator for 2D plane-stress transformation and rectangular/delta strain rosette analysis. It uses vanilla HTML, CSS and JavaScript; no build process, server, API key or backend is required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter values in the calculator. Results and SVG plots update as inputs change.

The Google Fonts import is optional; the application remains usable with system fallback fonts when offline.

## Deploy to GitHub Pages

1. Create a **public** GitHub repository (for example, `stress-strain-rosette`).
2. Upload `index.html`, `style.css`, `calculations.js`, `charts.js`, `validation.js` and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. The site URL is shown in the Pages settings (usually `https://YOUR-USERNAME.github.io/REPOSITORY/`).

Do not commit passwords, API keys, personal information or private account data.

## Features

- Plane stress inputs: σx, σy, τxy and selected plane angle θ.
- Principal stresses and principal directions, maximum in-plane shear and selected-plane normal/shear stresses.
- Interactive SVG Mohr's circle and rotated stress element.
- Rectangular (0°, 45°, 90°) and delta (0°, 60°, 120°) strain rosettes.
- Recovered εx, εy and engineering γxy; principal strains/direction.
- Principal stresses and stress components from isotropic linear elasticity under plane stress.
- Four fixed validation scenarios with displayed expected/computed values and load-to-calculator buttons.
- Responsive layout and input constraints/checks.

## Equations

### 1. Plane stress

Let `avg = (σx + σy)/2`, `d = (σx - σy)/2`, and `R = sqrt(d² + τxy²)`.

- `σ1 = avg + R`; `σ2 = avg - R`.
- `θp = 0.5 atan2(2τxy, σx - σy)`. The major principal direction is reported modulo 180°.
- `τmax,in-plane = R`; the normal stress on the maximum-shear planes is `avg`.
- For a plane whose outward normal is at θ counterclockwise from +x:
  - `σn = avg + d cos(2θ) + τxy sin(2θ)`
  - `τnt = -d sin(2θ) + τxy cos(2θ)`

The complementary principal direction is `θp + 90°`; maximum-shear planes are `θp + 45°` modulo 180°.

### 2. Strain rosettes

The general normal strain along a gauge at angle α is:

`εα = εx cos²α + εy sin²α + (γxy/2) sin(2α)`

All measured inputs and recovered strain components are in microstrain (με).

**Rectangular 0°/45°/90°**
- `εx = εa`
- `εy = εc`
- `γxy = 2εb - εa - εc`

**Delta 0°/60°/120°**
- `εx = εa`
- `εy = (2/3)(εb + εc) - εa/3`
- `γxy = (2/√3)(εb - εc)`

Principal strains:
- `εavg = (εx + εy)/2`
- `ε1,2 = εavg ± sqrt[((εx - εy)/2)² + (γxy/2)²]`
- `θpε = 0.5 atan2(γxy, εx - εy)`

### 3. Plane-stress isotropic elasticity

Convert microstrain to dimensionless strain by multiplying by `10^-6`. With Young's modulus `E` in MPa and Poisson's ratio `ν`:

- `σx = E/(1-ν²) (εx + νεy)`
- `σy = E/(1-ν²) (εy + νεx)`
- `G = E/[2(1+ν)]`
- `τxy = G γxy`

The stress principal values and direction are then calculated using the plane-stress equations above.

## Sign conventions

- Tensile normal stress/strain is positive; compression/contraction is negative.
- Positive `τxy` acts on the positive x face in the positive y direction, with complementary positive shear on the positive y face in the positive x direction.
- θ is measured counterclockwise from the global +x axis to the outward normal of the plane.
- The Mohr stress circle displays positive shear downward (the common mechanics-of-materials plotting convention). Numeric results follow the equations above.
- Engineering shear strain is `γxy = 2εxy`. The strain Mohr circle uses `γ/2` on its vertical coordinate.

## Assumptions and limitations

- Homogeneous, isotropic, linearly elastic material.
- Small-strain kinematics and plane stress (`σz = 0`).
- Rosette gauges are perfectly aligned at the stated ideal angles; readings are treated as exact.
- No thermal strain, plasticity, anisotropy, residual-stress correction, gauge-factor calibration, uncertainty propagation or out-of-plane stress reconstruction.
- This is an educational tool, not a substitute for engineering review or design-code verification.

## Validation

The application includes two stress tests and one test for each rosette configuration. Values below are fixed references, independently derived using the equations in this README (not generated dynamically from the live calculator).

### Stress case A — uniaxial tension
Input: `σx=100 MPa`, `σy=0 MPa`, `τxy=0 MPa`, `θ=30°`.
Expected: `σ1=100 MPa`, `σ2=0 MPa`, `τmax=50 MPa`, `σn=75 MPa`, `τnt=-43.3013 MPa`, `θp=0°`.

### Stress case B — pure shear
Input: `σx=0 MPa`, `σy=0 MPa`, `τxy=50 MPa`, `θ=0°`.
Expected: `σ1=50 MPa`, `σ2=-50 MPa`, `τmax=50 MPa`, `σn=0 MPa`, `τnt=50 MPa`, `θp=45°`.

### Rectangular rosette
Input: `εa=1000 με`, `εb=500 με`, `εc=-200 με`, `E=200000 MPa`, `ν=0.30`.
Expected recovered strains: `εx=1000 με`, `εy=-200 με`, `γxy=200 με`.
Expected principal strains: `ε1=1008.2763 με`, `ε2=-208.2763 με`, `θε=4.7312°`.
Expected plane-stress components: `σx=206.5934 MPa`, `σy=21.9780 MPa`, `τxy=15.3846 MPa`; principal stresses approximately `σ1=207.867 MPa`, `σ2=20.705 MPa`.

### Delta rosette
Input: `εa=800 με`, `εb=300 με`, `εc=-100 με`, `E=70000 MPa`, `ν=0.33`.
Expected recovered strains: `εx=800 με`, `εy=-133.3333 με`, `γxy=461.8802 με`.
Expected principal strains: `ε1=854.0166 με`, `ε2=-187.3500 με`, `θε=13.1648°`.
Expected plane-stress components: `σx≈59.3873 MPa`, `σy≈10.2645 MPa`, `τxy≈12.1547 MPa`; principal stresses approximately `σ1≈62.230 MPa`, `σ2≈7.421 MPa`.

Validation tolerance in the browser test runner is 0.03 for displayed numerical values. Small differences can occur due to rounding.

## Project files

- `index.html` — semantic page structure and calculator interface.
- `style.css` — responsive visual design.
- `calculations.js` — pure mechanics calculation functions.
- `charts.js` — SVG Mohr circles, rosette geometry and stress element.
- `validation.js` — independent fixed test references.
- `script.js` — UI state, event handling and rendering.

## Suggested viva / demonstration explanation

1. Explain that stress transformation uses the double-angle identities and Mohr circle radius.
2. Explain why `atan2` is used: it preserves the correct quadrant for the principal direction.
3. Explain that a strain rosette provides three directional normal-strain readings, which are inverted to recover the in-plane strain tensor.
4. Explain the factor of two between tensor shear strain `εxy` and engineering shear strain `γxy`.
5. Explain the plane-stress constitutive equations and why microstrain must be converted to dimensionless strain before multiplying by E.
6. Run all four validation cases and explain at least one hand calculation independently.
