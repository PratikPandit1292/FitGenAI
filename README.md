# 🏋️ FitGenAI

An AI-Powered Fitness Recommendation Platform built using React, Flask, SQLite, and Machine Learning.

FitGenAI helps users track their fitness journey by providing personalized BMI analysis, calorie estimation, diet recommendations, workout plans, future weight prediction, and profile management through an interactive dashboard.

---

## 📌 Features

### 👤 User Authentication
- User Registration
- User Login
- Protected Routes
- Secure Session Management

### 📊 BMI Calculator
- Calculate BMI using height and weight
- Categorize users as:
  - Underweight
  - Normal Weight
  - Overweight
  - Obese

### 🔥 Calorie Calculator
- Calculates:
  - Basal Metabolic Rate (BMR)
  - Maintenance Calories
  - Target Calories
- Supports different activity levels

### 🥗 AI Diet Planner
- Personalized meal recommendations
- Veg / Non-Veg support
- Breakfast, Lunch, Dinner, Snacks
- Calorie-aware meal planning

### 💪 Workout Planner
- Goal-based workout recommendations
- Weight Loss
- Weight Gain
- Weight Maintenance
- Home & Gym workouts

### 🤖 Weight Prediction
- Machine Learning powered future weight prediction
- Predicts expected weight based on:
  - Current weight
  - Height
  - Age
  - Activity level
  - Fitness goal

### 📈 Fitness Dashboard
- Profile overview
- Fitness statistics
- Progress tracking
- User history

### 📄 PDF Fitness Reports
- Generate downloadable fitness reports
- Share fitness progress

---

## 🏗️ Project Architecture

```
FitGenAI
│
├── Frontend (React + Vite)
│
├── Backend (Flask)
│
├── SQLite Database
│
├── Machine Learning Models
│
└── REST APIs
```

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Tailwind CSS
- Recharts

### Backend
- Flask
- Flask-CORS
- SQLite

### Machine Learning
- Scikit-Learn
- Random Forest Regressor
- Pandas
- NumPy

### Database
- SQLite

---

## 📂 Project Structure

```text
FitGenAI/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── database/
│   ├── dataset/
│   ├── ml_models/
│   └── app.py
│
└── README.md
```

---

## 🚀 Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/FitGenAI.git
cd FitGenAI
```

---

### 2️⃣ Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run Flask Server

```bash
python app.py
```

Backend runs on:

```text
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend

npm install
```

Run Development Server

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🤖 Machine Learning Models

### Weight Prediction Model

Algorithm Used:

```text
Random Forest Regressor
```

Inputs:

- Age
- Height
- Current Weight
- Activity Level
- Fitness Goal

Output:

- Predicted Future Weight

---

## 📸 Screenshots

### Login Page

![Login Page](Screenshot/Login_page.png)

### Dashboard

![Dashboard 1](Screenshot/Dashboard_page_1.png)
![Dashboard 2](Screenshot/Dashboard_page_2.png)

### Diet Planner

![Diet Planner](Screenshot/DietPlan_page.png)

### Workout Planner

![Workout Page 1](Screenshot/Workout_page_1.png)
![Workout Page 2](Screenshot/Workout_page_2.png)

### Weight Predictor

![Weight Predictor](Screenshot/WeightPredictor_page.png)

---

## 🎯 Future Enhancements

- JWT Authentication
- MongoDB/PostgreSQL Integration
- Cloud Deployment
- Email Notifications
- Fitness Goal Tracking
- Mobile Responsive Improvements
- AI Chat Fitness Assistant
- Progress Charts and Analytics

---

## 📚 Learning Outcomes

Through this project I gained hands-on experience in:

- Full Stack Development
- REST API Design
- Machine Learning Integration
- Database Management
- Authentication Systems
- State Management
- React Development
- Flask Backend Development

---

## 👨‍💻 Author

**Prajakta Pandit**

Bachelor of Engineering (Computer Engineering)

### Skills Demonstrated

- React.js
- Flask
- Python
- SQLite
- Machine Learning
- REST APIs
- Data Processing
- Software Architecture

---

## ⭐ Project Highlights

✔ Full Stack Application

✔ Machine Learning Integration

✔ Personalized Fitness Recommendations

✔ Authentication & User Profiles

✔ Dashboard & Analytics

✔ PDF Report Generation

✔ Production Style Project Structure
