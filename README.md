# 🍽️ Feed The Hunger

### Don't Waste, Donate. Feed The Hunger.

Feed The Hunger is a full-stack web application that connects restaurants and food donors with NGOs and people in need. It helps reduce food waste by making surplus food available to those who need it.

## 🌐 Live Demo

- **Frontend:** https://feed-the-hunger1.vercel.app
- **Backend API:** https://feed-the-hunger1.onrender.com
- **API Documentation:** https://feed-the-hunger1.onrender.com/docs

## ✨ Features

- User Registration and Login
- Secure Authentication using JWT
- Food Donation Management
- Food Request Management
- Contact Form
- User Dashboard
- Admin Dashboard
- Admin CRUD Operations
- Donation and Request Tracking
- MongoDB Database Integration
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap / UI Components

**Backend**
- Python
- FastAPI
- REST API
- JWT Authentication

**Database**
- MongoDB Atlas

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## 📂 Project Structure

```text
Feed-The-Hunger/
│
├── backend/
│   ├── server.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── tests/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Garuda6919/Feed-The-Hunger1.git
cd Feed-The-Hunger1
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
MONGO_URL=your_mongodb_connection_string
DB_NAME=your_database_name
JWT_SECRET_KEY=your_secret_key
JWT_ALGORITHM=HS256
```

Run the backend:

```bash
uvicorn server:app --reload --port 8000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
REACT_APP_BACKEND_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm start
```

## 🔐 Security

- Password hashing
- JWT-based authentication
- Role-based authorization
- Environment variables for sensitive credentials
- Admin-only management operations

## 🎯 Project Objective

The main objective of Feed The Hunger is to reduce food wastage and support people facing hunger by connecting food donors with organizations and individuals who need food.

## 👨‍💻 Developer

**Garuda Sekhar Reddy**

GitHub: [Garuda6919](https://github.com/Garuda6919)

---

⭐ If you find this project useful, consider giving it a star!
