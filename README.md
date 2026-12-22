# EMT 5203 — 2D Stress and Strain Rosette Analysis

## 1. Project Overview

This project is an interactive web application for analysing two-dimensional stress states and strain measurements obtained from strain rosettes.

The application provides tools for:

* Calculating principal stresses and their orientations.

* Determining maximum in-plane shear stress.

* Calculating normal and shear stresses on an arbitrarily oriented plane.

* Analysing rectangular ($0^\circ/45^\circ/90^\circ$) and delta ($0^\circ/60^\circ/120^\circ$) strain rosettes.

* Determining principal strains and their orientations.

* Calculating principal stresses from measured strains using isotropic plane-stress relationships.

* Visualising stress and strain transformations using Mohr's circles and rotated stress elements.

* Validating calculations against independently calculated reference cases.

The application is intended for educational and engineering analysis of two-dimensional stress and strain states.

## 2. Equations Used

### 2.1 Two-Dimensional Stress Transformation

The application uses the following input components:

* $\sigma_x$: Normal stress in the $x$-direction.

* $\sigma_y$: Normal stress in the $y$-direction.

* $\tau_{xy}$: In-plane shear stress.

* $\theta$: Orientation of the plane's outward normal measured from the positive $x$-axis.

**Average normal stress:**

$$
\sigma_{\text{avg}} = \frac{\sigma_x + \sigma_y}{2}
$$

**Mohr's circle radius (maximum in-plane shear stress):**

$$
R = \tau_{\max} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}
$$

**Principal stresses** (where $\sigma_1$ is the major principal stress and $\sigma_2$ is the minor principal stress):

$$
\sigma_1 = \sigma_{\text{avg}} + R
$$

$$
\sigma_2 = \sigma_{\text{avg}} - R
$$

**Principal stress orientation:**

$$
\theta_p = \frac{1}{2}\,\text{atan2}(2\tau_{xy},\, \sigma_x - \sigma_y)
$$

The second principal direction is perpendicular to the first:

$$
\theta_{p2} = \theta_p + 90^\circ
$$

**Maximum shear orientation:**

$$
\theta_s = \theta_p + 45^\circ
$$


The other maximum shear plane is perpendicular to this orientation.

**Normal stress on an inclined plane:**

$$
\sigma_n = \sigma_{\text{avg}} + \frac{\sigma_x - \sigma_y}{2}\cos(2\theta) + \tau_{xy}\sin(2\theta)
$$

**Shear stress on an inclined plane:**

$$
\tau_{nt} = -\frac{\sigma_x - \sigma_y}{2}\sin(2\theta) + \tau_{xy}\cos(2\theta)
$$

### 2.2 Strain Rosette Analysis

#### A. Rectangular rosette ($0^\circ/45^\circ/90^\circ$)

$$
\varepsilon_x = \varepsilon_a, \qquad \varepsilon_y = \varepsilon_c, \qquad \gamma_{xy} = 2\varepsilon_b - \varepsilon_a - \varepsilon_c
$$

#### B. Delta rosette ($0^\circ/60^\circ/120^\circ$)

$$
\varepsilon_x = \varepsilon_a, \qquad \varepsilon_y = \frac{2}{3}(\varepsilon_b + \varepsilon_c) - \frac{1}{3}\varepsilon_a, \qquad \gamma_{xy} = \frac{2}{\sqrt{3}}(\varepsilon_b - \varepsilon_c)
$$

### 2.3 Principal Strains

$$
\varepsilon_{\text{avg}} = \frac{\varepsilon_x + \varepsilon_y}{2}, \qquad R_\varepsilon = \sqrt{\left(\frac{\varepsilon_x - \varepsilon_y}{2}\right)^2 + \left(\frac{\gamma_{xy}}{2}\right)^2}
$$

$$
\varepsilon_1 = \varepsilon_{\text{avg}} + R_\varepsilon, \qquad \varepsilon_2 = \varepsilon_{\text{avg}} - R_\varepsilon
$$

$$
\theta_{p\varepsilon} = \frac{1}{2}\,\text{atan2}(\gamma_{xy},\, \varepsilon_x - \varepsilon_y)
$$

### 2.4 Conversion from Strain to Stress

Strain measurements supplied in microstrain are converted to dimensionless strain ($\varepsilon = \varepsilon_{\mu\varepsilon} \times 10^{-6}$):

$$
\sigma_x = \frac{E}{1 - \nu^2}(\varepsilon_x + \nu\varepsilon_y), \qquad \sigma_y = \frac{E}{1 - \nu^2}(\varepsilon_y + \nu\varepsilon_x)
$$

$$
G = \frac{E}{2(1 + \nu)}, \qquad \tau_{xy} = G\gamma_{xy}
$$

## 3. Assumptions

1. **Two-dimensional analysis:** Stress and strain states are considered in the $xy$-plane.

2. **Plane stress:** Out-of-plane normal stress is zero ($\sigma_z = 0$).

3. **Linear elasticity:** Material obeys Hooke's law within the elastic range.

4. **Material isotropy:** Identical mechanical properties in all directions.

5. **Homogeneous material:** Uniform $E$ and $\nu$ throughout.

6. **Small deformation:** Infinitesimal strain theory applies.

7. **Ideal strain gauges:** Gauges are accurately aligned at their specified angles.

8. **Consistent units:** Stress and $E$ in MPa; strains entered in $\mu\varepsilon$ (converted to dimensionless internally).

9. **Engineering shear strain:** Rosette equations use engineering shear strain ($\gamma_{xy} = 2\varepsilon_{xy}$).

## 4. Sign Conventions

* **Stress Sign Convention:** Tensile normal stress is positive; compressive is negative. Angle $\theta$ is measured counterclockwise from the $+x$ axis to the outward normal of the plane.

* **Stress Mohr's Circle:** Horizontal axis is $\sigma$, vertical axis is $\tau$ (**positive shear plotted downward**). Initial points are $A = (\sigma_x,\, \tau_{xy})$ and $B = (\sigma_y,\, -\tau_{xy})$.

* **Strain Mohr's Circle:** Horizontal axis is $\varepsilon$, vertical axis is $\gamma_{xy}/2$ (**positive shear strain plotted upward**).

* **Strain Sign Convention:** Tensile strain is positive; compressive is negative. Engineering shear strain $\gamma_{xy} = 2\varepsilon_{xy}$.

## 5. Validation and Independent Hand Calculations

The application includes four reference scenarios in its **Validation** tab. Below are the inputs, step-by-step hand calculations, expected reference values, and computed app outputs (tolerance: $\pm 0.03\text{ MPa}$ for stress, $\pm 0.03\ \mu\varepsilon$ for strain).

### 5.1 Stress Case A — Uniaxial Tension

**Inputs:** $\sigma_x = 100\text{ MPa}$, $\sigma_y = 0\text{ MPa}$, $\tau_{xy} = 0\text{ MPa}$, $\theta = 30^\circ$

**Hand Calculation:**

$$
\sigma_{\text{avg}} = \frac{100 + 0}{2} = 50.0000\text{ MPa}, \qquad R = \tau_{\max} = \sqrt{50^2 + 0^2} = 50.0000\text{ MPa}
$$

$$
\sigma_1 = 50 + 50 = 100.0000\text{ MPa}, \qquad \sigma_2 = 50 - 50 = 0.0000\text{ MPa}
$$

$$
\theta_p = \frac{1}{2}\,\text{atan2}(0,\, 100) = 0.0000^\circ
$$

$$
\sigma_n = 50 + 50\cos(60^\circ) + 0 = 75.0000\text{ MPa}, \qquad \tau_{nt} = -50\sin(60^\circ) + 0 = -43.3013\text{ MPa}
$$

| Result | Expected | Computed | Status | 
| ----- | ----- | ----- | ----- | 
| Major principal stress ($\sigma_1$) | $100.0000\text{ MPa}$ | $100.0000\text{ MPa}$ | PASS | 
| Minor principal stress ($\sigma_2$) | $0.0000\text{ MPa}$ | $0.0000\text{ MPa}$ | PASS | 
| Maximum in-plane shear ($\tau_{\max}$) | $50.0000\text{ MPa}$ | $50.0000\text{ MPa}$ | PASS | 
| Normal stress at $30^\circ$ ($\sigma_n$) | $75.0000\text{ MPa}$ | $75.0000\text{ MPa}$ | PASS | 
| Shear stress at $30^\circ$ ($\tau_{nt}$) | $-43.3013\text{ MPa}$ | $-43.3013\text{ MPa}$ | PASS | 
| Principal direction ($\theta_p$) | $0.0000^\circ$ | $0.0000^\circ$ | PASS | 

### 5.2 Stress Case B — Pure Shear

**Inputs:** $\sigma_x = 0\text{ MPa}$, $\sigma_y = 0\text{ MPa}$, $\tau_{xy} = 50\text{ MPa}$, $\theta = 0^\circ$

**Hand Calculation:**

$$
\sigma_{\text{avg}} = \frac{0 + 0}{2} = 0.0000\text{ MPa}, \qquad R = \tau_{\max} = \sqrt{0^2 + 50^2} = 50.0000\text{ MPa}
$$

$$
\sigma_1 = 0 + 50 = 50.0000\text{ MPa}, \qquad \sigma_2 = 0 - 50 = -50.0000\text{ MPa}
$$

$$
\theta_p = \frac{1}{2}\,\text{atan2}(100,\, 0) = 45.0000^\circ
$$

$$
\sigma_n = 0\text{ MPa}, \qquad \tau_{nt} = 50\cos(0^\circ) = 50.0000\text{ MPa}
$$

| Result | Expected | Computed | Status | 
| ----- | ----- | ----- | ----- | 
| Major principal stress ($\sigma_1$) | $50.0000\text{ MPa}$ | $50.0000\text{ MPa}$ | PASS | 
| Minor principal stress ($\sigma_2$) | $-50.0000\text{ MPa}$ | $-50.0000\text{ MPa}$ | PASS | 
| Maximum in-plane shear ($\tau_{\max}$) | $50.0000\text{ MPa}$ | $50.0000\text{ MPa}$ | PASS | 
| Normal stress at $0^\circ$ ($\sigma_n$) | $0.0000\text{ MPa}$ | $0.0000\text{ MPa}$ | PASS | 
| Shear stress at $0^\circ$ ($\tau_{nt}$) | $50.0000\text{ MPa}$ | $50.0000\text{ MPa}$ | PASS | 
| Principal direction ($\theta_p$) | $45.0000^\circ$ | $45.0000^\circ$ | PASS | 

### 5.3 Rectangular Rosette — $0^\circ/45^\circ/90^\circ$

**Inputs:** $\varepsilon_a = 1000\ \mu\varepsilon$, $\varepsilon_b = 500\ \mu\varepsilon$, $\varepsilon_c = -200\ \mu\varepsilon$, $E = 200{,}000\text{ MPa}$, $\nu = 0.30$

**Hand Calculation:**

$$
\varepsilon_x = 1000\ \mu\varepsilon, \qquad \varepsilon_y = -200\ \mu\varepsilon, \qquad \gamma_{xy} = 2(500) - 1000 - (-200) = 200\ \mu\varepsilon
$$

$$
\varepsilon_{\text{avg}} = 400\ \mu\varepsilon, \qquad R_\varepsilon = \sqrt{600^2 + 100^2} = 608.2763\ \mu\varepsilon
$$

$$
\varepsilon_1 = 1008.2763\ \mu\varepsilon, \qquad \varepsilon_2 = -208.2763\ \mu\varepsilon, \qquad \theta_p = \frac{1}{2}\,\text{atan2}(200,\, 1200) = 4.7312^\circ
$$

$$
\frac{E}{1-\nu^2} = \frac{200{,}000}{0.91} = 219{,}780.2198\text{ MPa}, \qquad G = \frac{200{,}000}{2.60} = 76{,}923.0769\text{ MPa}
$$

$$
\sigma_x = 219{,}780.2198(940 \times 10^{-6}) = 206.5934\text{ MPa}, \qquad \sigma_y = 219{,}780.2198(100 \times 10^{-6}) = 21.9780\text{ MPa}
$$

$$
\tau_{xy} = 76{,}923.0769(200 \times 10^{-6}) = 15.3846\text{ MPa}
$$

$$
\sigma_1 = 114.2857 + 93.5810 = 207.8667\text{ MPa}, \qquad \sigma_2 = 114.2857 - 93.5810 = 20.7048\text{ MPa}
$$

| Result | Expected | Computed | Status | 
| ----- | ----- | ----- | ----- | 
| $\varepsilon_x$ | $1000.0000\ \mu\varepsilon$ | $1000.0000\ \mu\varepsilon$ | PASS | 
| $\varepsilon_y$ | $-200.0000\ \mu\varepsilon$ | $-200.0000\ \mu\varepsilon$ | PASS | 
| $\gamma_{xy}$ | $200.0000\ \mu\varepsilon$ | $200.0000\ \mu\varepsilon$ | PASS | 
| Major principal strain ($\varepsilon_1$) | $1008.2763\ \mu\varepsilon$ | $1008.2763\ \mu\varepsilon$ | PASS | 
| Minor principal strain ($\varepsilon_2$) | $-208.2763\ \mu\varepsilon$ | $-208.2763\ \mu\varepsilon$ | PASS | 
| Principal direction ($\theta_p$) | $4.7312^\circ$ | $4.7312^\circ$ | PASS | 
| $\sigma_x$ | $206.5934\text{ MPa}$ | $206.5934\text{ MPa}$ | PASS | 
| $\sigma_y$ | $21.9780\text{ MPa}$ | $21.9780\text{ MPa}$ | PASS | 
| $\tau_{xy}$ | $15.3846\text{ MPa}$ | $15.3846\text{ MPa}$ | PASS | 
| Major principal stress ($\sigma_1$) | $207.8667\text{ MPa}$ | $207.8667\text{ MPa}$ | PASS | 
| Minor principal stress ($\sigma_2$) | $20.7048\text{ MPa}$ | $20.7048\text{ MPa}$ | PASS | 

### 5.4 Delta Rosette — $0^\circ/60^\circ/120^\circ$

**Inputs:** $\varepsilon_a = 800\ \mu\varepsilon$, $\varepsilon_b = 300\ \mu\varepsilon$, $\varepsilon_c = -100\ \mu\varepsilon$, $E = 70{,}000\text{ MPa}$, $\nu = 0.33$

**Hand Calculation** *(retaining exact fraction* $\varepsilon_y = -\frac{400}{3}\ \mu\varepsilon$ *and* $\gamma_{xy} = \frac{800}{\sqrt{3}}\ \mu\varepsilon$*)*:

$$
\varepsilon_x = 800\ \mu\varepsilon, \qquad \varepsilon_y = \frac{2}{3}(200) - \frac{800}{3} = -\frac{400}{3} \approx -133.3333\ \mu\varepsilon
$$

$$
\gamma_{xy} = \frac{2}{\sqrt{3}}(400) = \frac{800}{\sqrt{3}} \approx 461.8802\ \mu\varepsilon
$$

$$
\varepsilon_{\text{avg}} = \frac{1000}{3} \approx 333.3333\ \mu\varepsilon, \qquad R_\varepsilon = \sqrt{\left(\frac{1400}{3}\right)^2 + \left(\frac{400}{\sqrt{3}}\right)^2} \approx 520.6833\ \mu\varepsilon
$$

$$
\varepsilon_1 = 854.0166\ \mu\varepsilon, \qquad \varepsilon_2 = -187.3500\ \mu\varepsilon, \qquad \theta_p = \frac{1}{2}\,\text{atan2}\left(\frac{800}{\sqrt{3}},\, \frac{2800}{3}\right) \approx 13.1648^\circ
$$

$$
\sigma_x = \frac{70{,}000}{0.8911}(756 \times 10^{-6}) = 59.3873\text{ MPa}, \qquad \sigma_y = \frac{70{,}000}{0.8911}\left(\frac{392}{3} \times 10^{-6}\right) = 10.2645\text{ MPa}
$$

$$
\tau_{xy} = \frac{70{,}000}{2.66}\left(\frac{800}{\sqrt{3}} \times 10^{-6}\right) = 12.1547\text{ MPa}
$$

$$
\sigma_1 = 34.8259 + 27.4044 = 62.2303\text{ MPa}, \qquad \sigma_2 = 34.8259 - 27.4044 = 7.4215\text{ MPa}
$$

| Result | Expected | Computed | Status | 
| ----- | ----- | ----- | ----- | 
| $\varepsilon_x$ | $800.0000\ \mu\varepsilon$ | $800.0000\ \mu\varepsilon$ | PASS | 
| $\varepsilon_y$ | $-133.3333\ \mu\varepsilon$ | $-133.3333\ \mu\varepsilon$ | PASS | 
| $\gamma_{xy}$ | $461.8802\ \mu\varepsilon$ | $461.8802\ \mu\varepsilon$ | PASS | 
| Major principal strain ($\varepsilon_1$) | $854.0166\ \mu\varepsilon$ | $854.0166\ \mu\varepsilon$ | PASS | 
| Minor principal strain ($\varepsilon_2$) | $-187.3500\ \mu\varepsilon$ | $-187.3500\ \mu\varepsilon$ | PASS | 
| Principal direction ($\theta_p$) | $13.1648^\circ$ | $13.1648^\circ$ | PASS | 
| $\sigma_x$ | $59.3873\text{ MPa}$ | $59.3873\text{ MPa}$ | PASS | 
| $\sigma_y$ | $10.2645\text{ MPa}$ | $10.2645\text{ MPa}$ | PASS | 
| $\tau_{xy}$ | $12.1547\text{ MPa}$ | $12.1547\text{ MPa}$ | PASS | 
| Major principal stress ($\sigma_1$) | $62.2303\text{ MPa}$ | $62.2303\text{ MPa}$ | PASS | 
| Minor principal stress ($\sigma_2$) | $7.4215\text{ MPa}$ | $7.4215\text{ MPa}$ | PASS | 

## 6. Limitations

* Valid only under isotropic, linear-elastic plane-stress assumptions.

* Does not perform finite element analysis or model 3D stress states.

* Does not account for plasticity, anisotropy, thermal strain, or gauge installation errors.