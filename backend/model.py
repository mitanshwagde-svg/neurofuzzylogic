import torch
import torch.nn as nn
import numpy as np

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc = nn.Sequential(
            nn.Linear(1, 16),
            nn.ReLU(),
            nn.Linear(16, 8),
            nn.ReLU(),
            nn.Linear(8, 3) 
        )

    def forward(self, x):
        return self.fc(x)

def train_synthetic_model():
    model = Net()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
    criterion = nn.CrossEntropyLoss()
    
    # Synthetic dataset linking fuzzy score to classes
    # 0 = Poor, 1 = Average, 2 = Good
    X = []
    y = []
    for _ in range(1000):
        score = np.random.uniform(0, 100)
        X.append([score])
        if score < 40:
            y.append(0)
        elif score < 70:
            y.append(1)
        else:
            y.append(2)
            
    X_t = torch.tensor(X, dtype=torch.float32)
    y_t = torch.tensor(y, dtype=torch.long)
    
    for epoch in range(150):
        optimizer.zero_grad()
        out = model(X_t)
        loss = criterion(out, y_t)
        loss.backward()
        optimizer.step()
        
    return model

model = train_synthetic_model()
model.eval()

def nn_predict(fuzzy_score):
    with torch.no_grad():
        nn_input = torch.tensor([[fuzzy_score]], dtype=torch.float32)
        out = model(nn_input)
        probs = torch.softmax(out, dim=1).numpy()[0]
        class_idx = int(np.argmax(probs))
        confidence = float(probs[class_idx]) * 100
        return class_idx, confidence, probs.tolist()
