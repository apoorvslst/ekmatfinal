# EKMAT Engine: The ONOE Logistics & Impact Simulator 🇮🇳

![Status](https://img.shields.io/badge/Status-Beta_v2.5-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Tech](https://img.shields.io/badge/Built_With-React_Vite_Tailwind-purple)

**EKMAT** (**E**kakrit **M**atdata **A**nukaran **T**aknik) is an advanced predictive simulation engine built to visualize the logistical, financial, and constitutional impact of the **"One Nation, One Election" (ONOE)** synchronization framework in India.

It enables policymakers, researchers, and citizens to **"time-travel" from 2029 to 2044**, stress-testing the resilience of simultaneous elections against government collapses, mid-term dissolutions, and security variations.

---

## 🚀 Key Features

### 1. **Quantum Simulation Engine**
*   **15-Year Projection:** Instantly simulates 3 full election cycles (2029-2044).
*   **Constitutional Logic:** Implements real-world recommended clauses like **"Unexpired Term"** (if a state govt collapses, the new one only serves the remainder) and **"Appointed Date"** synchronization.

### 2. **Hybrid State Analysis**
*   **Granular Predictions:** A state-by-state breakdown of **Budget, Manpower (Polling Staff), and EVM requirements**.
*   **Interactive Map:** A color-coded, clickable map of India that updates in real-time to show which states are synchronized or off-cycle.

### 3. **Financial & Logistical Intelligence**
*   **Cost Engine:** Estimates expenses for Infrastructure, Manpower, and Logistics based on 2024 baselines adjusted for inflation.
*   **Security Modeling:** Calculates the **Peak CAPF (Central Armed Police Forces)** demand based on state sensitivity (Conflict vs. Peaceful zones).
*   **Governance Days:** Quantifies the days saved from Model Code of Conduct (MCC) paralysis.

### 4. **Detailed PDF Reporting**
*   **One-Click Export:** Generates a professional, multi-page PDF report containing:
    *   High-resolution snapshot of the simulation dashboard.
    *   **Text-based Data Tables** for state-wise projections (ready for Excel copy-paste).
    *   Summary metrics for the chosen scenario.

### 5. **Documentation & Transparency**
*   **Simulation Logic Page:** A dedicated in-app documentation module explaining the mathematical formulas used (Voter growth, Polling Station density, etc.).
*   **Source Transparency:** Direct links to the GitHub repository and source data criteria.

---

## 🛠️ Technology Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | **React.js + Vite** | High-performance reactive UI |
| **Styling** | **Tailwind CSS** | Professional, responsive design system |
| **Maps** | **SVG / Custom Path** | Interactive geospatial visualization |
| **Analytics** | **Recharts** | Dynamic financial graphs |
| **Export** | **jsPDF + html2canvas** | Automated report generation |
| **Icons** | **Lucide React** | Consistent UI iconography |
| **Language** | **Context API** | Dual-language support (English / Hindi) |

---

## ⚙️ Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/devGP7/h4final.git
    cd h4final
    ```

2.  **Install Frontend Dependencies**
    ```bash
    cd client
    npm install
    ```

3.  **Run the Application**
    ```bash
    npm run dev
    ```
    Access the dashboard at `http://localhost:5173`.

---

## 🧠 Simulation Methodology

The core logic is detailed in the embedded **"Simulation Logic"** page. Key formulas include:

*   **Voter Growth:** $V_{t} = V_{prev} \times (1.02)^t$
*   **Polling Stations ($N_{PS}$):** $\approx 1$ per $1,100$ voters.
*   **Total Budget:** 
    $$Cost = (N_{PS} \times 20k)_{Infra} + (N_{PS} \times 15k)_{Staff} + (N_{Coys} \times 35L)_{Security} + \dots$$

*(See the in-app "Simulation Logic" section for full breakdown.)*

---

## 📚 Data Sources & References

*   **Election Commission of India (ECI):** Expenditure reports (2014, 2019).
*   **Law Commission Report (2018):** Legal framework for ONOE.
*   **Census of India (2011/2021):** Population baselines.
*   **CRPF / MHA:** Deployment density standards for conflict zones.

---

## 🤝 Contact & Contribution

**Developer:** [Gaurav Patil](https://github.com/devGP7)  
**Email:** [gauravpatil232005@gmail.com](mailto:gauravpatil232005@gmail.com)

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

---
*Generated for EKMAT v2.5.0*
