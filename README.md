# 🌦️ Weather Tracker Application

A full-stack weather tracking web application built with **Spring Boot**, **React**, **Tailwind CSS**, and **MySQL**.

---

## 🚀 Features

- 🔐 **User Authentication & Authorization**: Secure registration & login powered by JWT.
- 🌤️ **Live Weather Updates**: Real-time temperature, humidity, wind speed, pressure, and forecasts via OpenWeather API.
- 📍 **City Search & Tracking**: Search and save favorite cities to monitor weather conditions.
- 📬 **Email Alerts / Notifications**: Automated notifications for weather threshold alerts.
- 📊 **Interactive & Responsive UI**: Built with React, Vite, and styled with modern Tailwind CSS.
- 📑 **Swagger API Docs**: Comprehensive interactive API documentation.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS + PostCSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM

### Backend
- **Framework**: Spring Boot 3.x (Java)
- **Security**: Spring Security + JWT Authentication
- **Database**: MySQL + Spring Data JPA (Hibernate)
- **Mail**: Spring Boot Starter Mail
- **API Documentation**: SpringDoc OpenAPI / Swagger UI
- **Build Tool**: Apache Maven

---

## 📁 Project Structure

```
Weather app/
├── backend/               # Spring Boot REST API
│   ├── src/               # Java source files & resources
│   ├── pom.xml            # Maven build configuration
│   └── Dockerfile         # Backend Docker setup
├── frontend/              # React + Vite Frontend
│   ├── src/               # React components, pages & styles
│   ├── package.json       # Node dependencies & scripts
│   └── Dockerfile         # Frontend Docker setup
├── docker-compose.yml     # Docker multi-container orchestration
├── start-all.bat          # 1-Click launcher for both services
├── start-backend.bat      # Windows batch launcher for backend
├── start-frontend.bat     # Windows batch launcher for frontend
└── .gitignore             # Root git ignore
```

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js**: v18+ and `npm`
- **Java JDK**: 17+
- **Maven**: 3.8+
- **MySQL Server**: Running on `localhost:3306`

---

### 1. Clone the Repository
```bash
git clone https://github.com/ayushnandi760-hash/WeatherTracker.git
cd "Weather app"
```

### 2. Backend Setup
1. Configure your MySQL credentials and OpenWeather API key in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   openweather.api.key=YOUR_OPENWEATHER_API_KEY
   ```
2. Run the backend:
   - On Windows: Run `start-backend.bat` or:
     ```bash
     cd backend
     mvn spring-boot:run
     ```
   - API will be accessible at: `http://localhost:8080`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

### 3. Frontend Setup
1. Install dependencies and start the dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Access the frontend app at: `http://localhost:5173`

---

### 🐳 Run with Docker
```bash
docker compose up --build
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
