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

---

## 2. Equations Used

### 2.1 Two-Dimensional Stress Transformation

The application uses the following input components:
* $\sigma_x$: Normal stress in the $x$-direction.
* $\sigma_y$: Normal stress in the $y$-direction.
* $\tau_{xy}$: In-plane shear stress.
* $\theta$: Orientation of the plane's outward normal measured from the positive $x$-axis.

**Average normal stress:**
$$\sigma_{\text{avg}} = \frac{\sigma_x + \sigma_y}{2}$$

**Mohr's circle radius (maximum in-plane shear stress):**
$$R = \tau_{\max} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$$

**Principal stresses** (where $\sigma_1$ is the major principal stress and $\sigma_2$ is the minor principal stress):
$$\sigma_1 = \sigma_{\text{avg}} + R$$
$$\sigma_2 = \sigma_{\text{avg}} - R$$

**Principal stress orientation:**
$$\theta_p = \frac{1}{2}\operatorname{atan2}(2\tau_{xy},\, \sigma_x - \sigma_y)$$

The second principal direction is perpendicular to the first:
$$\theta_{p2} = \theta_p + 90^\circ$$

**Maximum shear orientation:**
$$\theta_s = \theta_p + 45^\circ$$
The other maximum shear plane is perpendicular to this orientation.

**Normal stress on an inclined plane:**
$$\sigma_n = \sigma_{\text{avg}} + \frac{\sigma_x - \sigma_y}{2}\cos(2\theta) + \tau_{xy}\sin(2\theta)$$

**Shear stress on an inclined plane:**
$$\tau_{nt} = -\frac{\sigma_x - \sigma_y}{2}\sin(2\theta) + \tau_{xy}\cos(2\theta)$$

These equations are used to calculate the normal and shear stress components acting on a plane at the selected angle.

### 2.2 Strain Rosette Analysis

A strain rosette consists of three strain gauges positioned at known orientations. Their readings are used to determine the in-plane strain components. The application supports two common configurations.

#### A. Rectangular rosette ($0^\circ/45^\circ/90^\circ$)
Let the measured strains be:
* $\varepsilon_a$: Strain measured at $0^\circ$.
* $\varepsilon_b$: Strain measured at $45^\circ$.
* $\varepsilon_c$: Strain measured at $90^\circ$.

The in-plane strain components are:
$$\varepsilon_x = \varepsilon_a$$
$$\varepsilon_y = \varepsilon_c$$
$$\gamma_{xy} = 2\varepsilon_b - \varepsilon_a - \varepsilon_c$$
Here, $\gamma_{xy}$ represents engineering shear strain.

#### B. Delta rosette ($0^\circ/60^\circ/120^\circ$)
For the delta rosette, the recovered strain components are:
$$\varepsilon_x = \varepsilon_a$$
$$\varepsilon_y = \frac{2}{3}(\varepsilon_b + \varepsilon_c) - \frac{1}{3}\varepsilon_a$$
$$\gamma_{xy} = \frac{2}{\sqrt{3}}(\varepsilon_b - \varepsilon_c)$$
These relationships assume the gauges are installed at the stated orientations relative to the positive $x$-axis.

### 2.3 Principal Strains

Once the in-plane strain components have been recovered, the principal strains are calculated using:

**Average normal strain:**
$$\varepsilon_{\text{avg}} = \frac{\varepsilon_x + \varepsilon_y}{2}$$

**Strain Mohr's circle radius:**
$$R_\varepsilon = \sqrt{\left(\frac{\varepsilon_x - \varepsilon_y}{2}\right)^2 + \left(\frac{\gamma_{xy}}{2}\right)^2}$$

**Principal strains:**
$$\varepsilon_1 = \varepsilon_{\text{avg}} + R_\varepsilon$$
$$\varepsilon_2 = \varepsilon_{\text{avg}} - R_\varepsilon$$

**Principal strain orientation:**
$$\theta_{p\varepsilon} = \frac{1}{2}\operatorname{atan2}(\gamma_{xy},\, \varepsilon_x - \varepsilon_y)$$
The principal strain directions are perpendicular to each other.

### 2.4 Conversion from Strain to Stress

The application calculates stresses from the recovered strain components using the generalized Hooke's law for an isotropic, linear-elastic material under plane stress. The input Young's modulus is $E$, and Poisson's ratio is $\nu$.

Strain measurements supplied in microstrain are converted to dimensionless strain:
$$\varepsilon = \varepsilon_{\mu\varepsilon} \times 10^{-6}$$

**Normal stresses:**
$$\sigma_x = \frac{E}{1 - \nu^2}(\varepsilon_x + \nu\varepsilon_y)$$
$$\sigma_y = \frac{E}{1 - \nu^2}(\varepsilon_y + \nu\varepsilon_x)$$

**Shear modulus:**
$$G = \frac{E}{2(1 + \nu)}$$

**Shear stress:**
$$\tau_{xy} = G\gamma_{xy}$$

The resulting stress components are then used to calculate principal stresses and their orientations using the stress transformation equations.

---

## 3. Assumptions

The calculations are based on the following assumptions:
1. **Two-dimensional analysis:** The stress and strain states are considered in the $x$-$y$ plane.
2. **Plane stress:** For strain-to-stress conversion, the out-of-plane normal stress is assumed to be zero ($\sigma_z = 0$).
3. **Linear elasticity:** The material follows Hooke's law, and stress is proportional to strain within the elastic range.
4. **Material isotropy:** The material has identical mechanical properties in all directions.
5. **Homogeneous material:** Young's modulus and Poisson's ratio are assumed to be uniform throughout the material.
6. **Small deformation:** Strains and rotations are assumed sufficiently small for infinitesimal strain theory to apply.
7. **Ideal strain gauges:** The three gauges are assumed to be accurately aligned at their specified angles and to measure the corresponding normal strains.
8. **Consistent units:** Stress and Young's modulus must use the same units. Strain calculations use dimensionless strain internally, with microstrain used for display and input.
9. **Engineering shear strain:** The rosette equations use engineering shear strain, not tensorial shear strain.

The application does not account for plastic deformation, material anisotropy, nonlinear material behaviour, temperature effects, or strain-gauge installation errors.

---

## 4. Sign Conventions

Consistent sign conventions are necessary for correct stress and strain transformations.

### 4.1 Stress Sign Convention
* Tensile normal stress is positive.
* Compressive normal stress is negative.
* Positive shear stress $\tau_{xy}$ follows the transformation convention used in the application.
* The angle $\theta$ is measured counterclockwise from the positive $x$-axis to the outward normal of the plane being analysed.
* Positive angles represent counterclockwise rotation.

The transformation equations use:
$$\sigma_n = \sigma_{\text{avg}} + \frac{\sigma_x - \sigma_y}{2}\cos(2\theta) + \tau_{xy}\sin(2\theta)$$
$$\tau_{nt} = -\frac{\sigma_x - \sigma_y}{2}\sin(2\theta) + \tau_{xy}\cos(2\theta)$$

A negative calculated shear stress indicates that the actual shear direction is opposite to the positive tangential direction defined by the transformation convention.

### 4.2 Mohr's Circle Convention

For the **stress Mohr's circle**:
* The horizontal axis represents normal stress, $\sigma$.
* The vertical axis represents shear stress, $\tau$.
* Positive shear stress is plotted downward.
* The two initial stress points are:
  $$A = (\sigma_x,\, \tau_{xy}), \qquad B = (\sigma_y,\, -\tau_{xy})$$
* A physical rotation of $\theta$ corresponds to a rotation of $2\theta$ on Mohr's circle.

For the **strain Mohr's circle**:
* The horizontal axis represents normal strain.
* The vertical axis represents $\gamma_{xy}/2$, the tensorial shear strain.
* Positive shear strain is plotted upward in the strain-circle representation.
* A physical rotation of $\theta$ corresponds to a rotation of $2\theta$.

The stress and strain circles therefore use different vertical-axis plotting conventions. Their signs should be interpreted according to the relevant transformation equations.

### 4.3 Strain Sign Convention
* Tensile strain is positive.
* Compressive strain is negative.
* Engineering shear strain is:
  $$\gamma_{xy} = 2\varepsilon_{xy}$$
  where $\varepsilon_{xy}$ is tensorial shear strain. This distinction is important because the strain transformation and Hooke's law calculations use engineering shear strain.

---

## 5. Validation and Independent Hand Calculations

The application includes four reference scenarios in its **Validation** tab. These cases were independently evaluated using the equations documented above. The calculated values are compared against the expected reference values to verify the accuracy of the application's calculations.

### 5.1 Stress Case A — Uniaxial Tension

**Inputs:**

| Parameter | Value |
| :--- | :--- |
| $\sigma_x$ | $100\text{ MPa}$ |
| $\sigma_y$ | $0\text{ MPa}$ |
| $\tau_{xy}$ | $0\text{ MPa}$ |
| $\theta$ | $30^\circ$ |

**Expected results:**

| Result | Expected Value |
| :--- | :--- |
| Average normal stress | $50.0000\text{ MPa}$ |
| Maximum in-plane shear | $50.0000\text{ MPa}$ |
| Major principal stress ($\sigma_1$) | $100.0000\text{ MPa}$ |
| Minor principal stress ($\sigma_2$) | $0.0000\text{ MPa}$ |
| Principal direction ($\theta_p$) | $0.0000^\circ$ |
| Normal stress at $30^\circ$ ($\sigma_n$) | $75.0000\text{ MPa}$ |
| Shear stress at $30^\circ$ ($\tau_{nt}$) | $-43.3013\text{ MPa}$ |

This case verifies principal stress calculation and stress transformation for a uniaxial tensile state.

### 5.2 Stress Case B — Pure Shear

**Inputs:**

| Parameter | Value |
| :--- | :--- |
| $\sigma_x$ | $0\text{ MPa}$ |
| $\sigma_y$ | $0\text{ MPa}$ |
| $\tau_{xy}$ | $50\text{ MPa}$ |
| $\theta$ | $0^\circ$ |

**Expected results:**

| Result | Expected Value |
| :--- | :--- |
| Average normal stress | $0.0000\text{ MPa}$ |
| Maximum in-plane shear | $50.0000\text{ MPa}$ |
| Major principal stress ($\sigma_1$) | $50.0000\text{ MPa}$ |
| Minor principal stress ($\sigma_2$) | $-50.0000\text{ MPa}$ |
| Principal direction ($\theta_p$) | $45.0000^\circ$ |
| Normal stress at $0^\circ$ ($\sigma_n$) | $0.0000\text{ MPa}$ |
| Shear stress at $0^\circ$ ($\tau_{nt}$) | $50.0000\text{ MPa}$ |

This case verifies the application's response to a pure shear stress state and confirms that the principal directions occur at $45^\circ$.

### 5.3 Rectangular Rosette — $0^\circ/45^\circ/90^\circ$

**Inputs:**

| Parameter | Value |
| :--- | :--- |
| $\varepsilon_a$ | $1000\ \mu\varepsilon$ |
| $\varepsilon_b$ | $500\ \mu\varepsilon$ |
| $\varepsilon_c$ | $-200\ \mu\varepsilon$ |
| Young's modulus, $E$ | $200{,}000\text{ MPa}$ |
| Poisson's ratio, $\nu$ | $0.30$ |

**Expected results:**

| Result | Expected Value |
| :--- | :--- |
| $\varepsilon_x$ | $1000.0000\ \mu\varepsilon$ |
| $\varepsilon_y$ | $-200.0000\ \mu\varepsilon$ |
| $\gamma_{xy}$ | $200.0000\ \mu\varepsilon$ |
| Major principal strain ($\varepsilon_1$) | $1008.2763\ \mu\varepsilon$ |
| Minor principal strain ($\varepsilon_2$) | $-208.2763\ \mu\varepsilon$ |
| Principal strain direction ($\theta_{p\varepsilon}$) | $4.7312^\circ$ |
| $\sigma_x$ | $206.5934\text{ MPa}$ |
| $\sigma_y$ | $21.9780\text{ MPa}$ |
| $\tau_{xy}$ | $15.3846\text{ MPa}$ |
| Major principal stress ($\sigma_1$) | $207.8667\text{ MPa}$ |
| Minor principal stress ($\sigma_2$) | $20.7048\text{ MPa}$ |

This case validates rectangular rosette strain recovery, principal strain calculations, and conversion to stress using plane-stress Hooke's law.

### 5.4 Delta Rosette — $0^\circ/60^\circ/120^\circ$

**Inputs:**

| Parameter | Value |
| :--- | :--- |
| $\varepsilon_a$ | $800\ \mu\varepsilon$ |
| $\varepsilon_b$ | $300\ \mu\varepsilon$ |
| $\varepsilon_c$ | $-100\ \mu\varepsilon$ |
| Young's modulus, $E$ | $70{,}000\text{ MPa}$ |
| Poisson's ratio, $\nu$ | $0.33$ |

**Expected results:**

| Result | Expected Value |
| :--- | :--- |
| $\varepsilon_x$ | $800.0000\ \mu\varepsilon$ |
| $\varepsilon_y$ | $-133.3333\ \mu\varepsilon$ |
| $\gamma_{xy}$ | $461.8802\ \mu\varepsilon$ |
| Major principal strain ($\varepsilon_1$) | $854.0166\ \mu\varepsilon$ |
| Minor principal strain ($\varepsilon_2$) | $-187.3500\ \mu\varepsilon$ |
| Principal strain direction ($\theta_{p\varepsilon}$) | $13.1648^\circ$ |
| $\sigma_x$ | $59.3873\text{ MPa}$ |
| $\sigma_y$ | $10.2645\text{ MPa}$ |
| $\tau_{xy}$ | $12.1547\text{ MPa}$ |
| Major principal stress ($\sigma_1$) | $62.2303\text{ MPa}$ |
| Minor principal stress ($\sigma_2$) | $7.4215\text{ MPa}$ |

This case validates the delta rosette strain recovery equations and the subsequent principal stress calculations.

### 5.5 Validation Method

The four reference cases were calculated independently using the mathematical relationships documented in this README. The validation process consists of:
1. Supplying the specified input values.
2. Calculating the expected results independently.
3. Running the same inputs through the application.
4. Comparing the application's outputs with the expected reference values.
5. Checking whether the differences fall within the application's numerical tolerance.

The reference calculations use unrounded intermediate values where possible. Displayed values are rounded to four decimal places. A successful validation indicates that the application reproduces the expected results for the tested scenarios. It does not establish correctness for every possible input or replace experimental verification.

---

## 6. Application Features

* **Stress Analysis:** Accepts in-plane normal and shear stresses and calculates principal stresses, principal directions, maximum in-plane shear, and stresses on an arbitrarily oriented plane.
* **Stress Visualisation:** Displays Mohr's circle and a rotated stress element to help interpret stress transformations.
* **Strain Rosette Analysis:** Supports rectangular and delta rosette configurations and recovers the in-plane strain components from three gauge measurements.
* **Principal Strain Analysis:** Calculates principal strains and their orientations.
* **Strain-to-Stress Conversion:** Uses Young's modulus and Poisson's ratio to calculate the corresponding plane-stress components.
* **Validation:** Provides four reference scenarios for checking stress and strain calculations.

---

## 7. Limitations

The application is an educational analysis tool based on classical two-dimensional elasticity theory. Its results depend on the accuracy of the supplied measurements, material properties, gauge orientations, and modelling assumptions.

In particular:
* The strain-to-stress conversion is valid under the stated isotropic, linear-elastic plane-stress assumptions.
* The application does not perform finite element analysis.
* It does not model three-dimensional stress states.
* It does not account for material yielding, plasticity, or nonlinear behaviour.
* Its validation cases cover representative reference scenarios rather than every possible combination of inputs.

For real engineering applications, results should be checked against appropriate analytical methods, experimental measurements, or validated engineering software.

---

## 8. Conclusion

The project demonstrates the application of two-dimensional stress transformation, Mohr's circle, strain rosette analysis, principal strain determination, and isotropic plane-stress constitutive relationships in an interactive web application. The four independently calculated reference scenarios provide a basis for verifying the mathematical implementation of the application and demonstrating the correctness of its principal calculations.
