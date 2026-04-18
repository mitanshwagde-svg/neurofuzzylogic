# NeuroFuzz AI – Explainable Student Performance Predictor

## 📌 Overview

**NeuroFuzz AI** is a hybrid intelligent system that combines **Fuzzy Logic** and **Neural Networks** to predict student performance while maintaining interpretability.

Traditional machine learning models often function as black boxes, providing predictions without insight into the reasoning behind them. In contrast, NeuroFuzz AI integrates rule-based reasoning with data-driven learning to deliver **both accurate predictions and human-understandable explanations**.

---

## 🎯 Problem Statement

In educational systems, predicting student performance is important—but understanding *why* a prediction is made is equally critical.

Most ML models lack transparency, making it difficult for educators to:

* Identify weak areas
* Provide actionable feedback
* Trust automated decisions

**NeuroFuzz AI addresses this gap** by combining:

* Human-like reasoning (Fuzzy Logic)
* Adaptive learning (Neural Networks)

---

## 🧠 System Architecture

The system follows a hybrid pipeline:

```
Input Features → Fuzzification → Rule Evaluation → Defuzzification → Neural Network → Final Prediction
```

### 🔹 Input Parameters

* Attendance (%)
* Assignment Marks (0–100)
* Test Marks (0–100)

---

## ⚙️ Methodology

### 1. Fuzzification

Raw numerical inputs are transformed into linguistic variables:

* Low
* Medium
* High

This allows the system to mimic human reasoning.

---

### 2. Fuzzy Rule Base (Explainability Layer)

A set of IF–THEN rules models expert intuition.

**Example Rules:**

* IF Attendance is Low AND Test is Low → Performance is Poor
* IF Attendance is High AND Test is High → Performance is Good
* IF Assignment is High AND Test is Medium → Performance is Good

These rules provide **transparent decision-making**.

---

### 3. Defuzzification

The fuzzy inference system outputs a **crisp performance score (0–100)** representing the aggregated result of all activated rules.

---

### 4. Neural Network (Learning Layer)

The defuzzified output is passed into a **PyTorch-based Neural Network**, which:

* Learns patterns from data
* Refines predictions
* Outputs:

  * Final Class: *Poor / Average / Good*
  * Confidence Score

---

## 🔗 Hybrid Integration (Core Innovation)

NeuroFuzz AI uses a **Fuzzy → Neural Network pipeline**, where:

* Fuzzy Logic provides interpretability
* Neural Network enhances predictive accuracy

This results in a system that is both:

* **Explainable**
* **Adaptive**

---

## 🛠️ Tech Stack

### Backend

* FastAPI (API framework)
* Python

### Machine Learning

* PyTorch
* scikit-fuzzy
* NumPy

### Frontend

* React (Vite)
* Tailwind CSS
* Recharts (data visualization)

### Environment & Tools

* Node.js
* Uvicorn

---

## 🚀 Setup Instructions

### 🔹 Backend Setup

```bash
pip install -r requirements.txt
uvicorn backend.api:app --reload
```

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📊 Features

* 🎯 Real-time performance prediction
* 🧠 Hybrid Neuro-Fuzzy architecture
* 📈 Interactive visualizations (membership functions & outputs)
* 🔍 Rule-based explainability
* 📊 Confidence scoring
* ⚡ Fast API-based inference

---

## 📈 Evaluation & Results

*To be added:*

* Model accuracy comparison (Fuzzy vs Hybrid)
* Confusion matrix
* Performance metrics (Precision, Recall, F1-score)

---

## 🌐 Future Enhancements

* 🔹 ANFIS (Adaptive Neuro-Fuzzy Inference System)
* 🔹 Real-world dataset integration
* 🔹 Student performance tracking dashboard
* 🔹 Personalized feedback recommendations
* 🔹 Model deployment (Docker + Cloud)

---

## 📂 Project Structure

```
neurofuzz-ai/
│
├── backend/
│   ├── api.py
│   ├── fuzzy.py
│   ├── model.py
│
├── frontend/
│   ├── src/
│
├── data/
├── notebooks/
├── requirements.txt
├── README.md
```

---

## 🤝 Contribution

Contributions, issues, and feature requests are welcome.

---

## 📜 License

This project is open-source and available under the MIT License.

---

## 💡 Author

**Mihir Sehgal**
B.Tech IT | Machine Learning Enthusiast

---
