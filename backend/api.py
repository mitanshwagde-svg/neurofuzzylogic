from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .fuzzy import fuzzy_predict
from .model import nn_predict

app = FastAPI(title="NeuroFuzz AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    attendance: float
    assignment: float
    test: float

@app.post("/predict")
def predict_performance(req: PredictionRequest):
    # 1. Fuzzy Logic Layer
    fuzzy_score = fuzzy_predict(req.attendance, req.assignment, req.test)
    
    # 2. Neural Network Layer
    nn_class, nn_conf, nn_probs = nn_predict(fuzzy_score)
    
    classes = ["Poor", "Average", "Good"]
    
    return {
        "inputs": {"attendance": req.attendance, "assignment": req.assignment, "test": req.test},
        "fuzzy_score": float(fuzzy_score),
        "nn_prediction": classes[nn_class],
        "confidence": nn_conf,
        "probabilities": {
            "Poor": nn_probs[0],
            "Average": nn_probs[1],
            "Good": nn_probs[2]
        }
    }
