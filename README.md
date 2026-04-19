# nuro&fuzzylogic

An intelligent dashboard combining **Fuzzy Logic** and **Neural Networks** to evaluate recruiter/student performance based on Attendance, Assignment, and Test Scores.

## Overview

**nuro&fuzzylogic** utilizes a hybrid AI architecture:
1. **Fuzzy Logic Layer** (`scikit-fuzzy`): Evaluates raw inputs (Attendance, Assignment, Test Score) based on linguistic variables and human-like reasoning to generate a single "Defuzzified Score".
2. **Neural Network Layer** (`PyTorch`): Takes the defuzzified score and passes it through a trained Multi-Layer Perceptron (MLP) to output a final classification (`Poor`, `Average`, `Good`) along with softmax confidence probabilities.

The frontend is a modern, light-themed dashboard built with **React** and **Tailwind CSS**, featuring real-time inference, dynamic histograms (`Recharts`), and interactive visualizations of the Neural Topology.

---

## 🎨 UI & Features
- **Modern Light Theme**: Clean `slate-50` aesthetics with targeted Blue, Green, and Red accents for clear visual hierarchy.
- **Interactive Tensors**: Sliders for real-time manipulation of input variables.
- **Live Terminal Log**: A simulated stdout log showing API latencies, network payloads, and inference engine status.
- **Fuzzy Logic Histogram**: A real-time `BarChart` representing the membership distribution of the current fuzzy score.
- **Softmax Activation Matrix**: Visual progress bars showing the exact probabilistic confidence of the neural network's decision.

---

## ⚙️ Project Architecture

```
nuro&fuzzylogic/
├── backend/
│   ├── api.py           # FastAPI application & endpoints
│   ├── fuzzy.py         # Scikit-Fuzzy logic engine & rules
│   ├── model.py         # PyTorch Neural Network definition
│   └── requirements.txt # Python dependencies
└── frontend/
    ├── src/
    │   ├── App.jsx      # Main React dashboard component
    │   ├── index.css    # Tailwind directives
    │   └── main.jsx     # React DOM entry
    ├── package.json     # Node dependencies
    └── tailwind.config.js
```

---

## 🚀 Getting Started

### 1. Start the Backend (Inference Engine)

Ensure you have Python 3.8+ installed.

```bash
# Navigate to project root
cd nuro&fuzzylogic

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server (Runs on port 8000)
python -m uvicorn backend.api:app --reload
```

### 2. Start the Frontend (Dashboard)

Ensure you have Node.js installed.

```bash
# Navigate to the frontend directory
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the application.

---

## 🧠 Model Details
- **Fuzzy Engine**: Built using `skfuzzy.control.ControlSystem`. Uses Gaussian and Triangular membership functions.
- **Neural Network**: A 1D input (Fuzzy Score) → Hidden Layers (ReLU) → 3D output (Softmax for 3 classes). 
- **Training**: The model can be pre-trained on dummy/synthetic data to map the continuous fuzzy output into discrete performance bands.
