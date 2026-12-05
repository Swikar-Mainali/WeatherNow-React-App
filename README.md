
# WeatherNow - React Weather Application

## 1. Project Overview

WeatherNow is a responsive, multi-page weather application developed using React. It allows users to view current weather information for different cities through the Open-Meteo REST API.

## 2. Technologies Used

- React.js
- JavaScript (ES6+)
- React Router DOM
- HTML5
- CSS3
- Open-Meteo Weather API
- Browser Local Storage
- Vite

## 3. Main Features

- Multi-page navigation using React Router.
- Home, About, and Contact pages.
- Live weather information from Open-Meteo.
- Weather information for six international cities.
- Celsius and Fahrenheit temperature conversion.
- Local Storage for saving temperature preferences.
- Loading indicators and error handling.
- Responsive design for desktop and mobile devices.
- Contact form with input validation.

## 4. Installation Instructions

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd WeatherApp
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 5. API Information

This application uses the Open-Meteo Forecast API.

API documentation:

https://open-meteo.com/en/docs

No API key is required for the standard public API.

## 6. Project Structure

```text
WeatherApp/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── services/
│   │   └── weatherAPI.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 7. Developer

Developed as an academic React application project.

## 8. License

my first weather app created via react+vite.
