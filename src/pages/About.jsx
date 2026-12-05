
function About() {
  return (
    <main className="page-container">
      <h1>About WeatherNow</h1>

      <p>
        WeatherNow is a responsive, multi-page weather
        application developed using React.
      </p>

      <p>
        The application retrieves real-time weather
        information from the Open-Meteo REST API and
        presents it through a user-friendly dashboard.
      </p>

      <h2>Technologies Used</h2>

      <ul>
        <li>React.js</li>
        <li>React Router DOM</li>
        <li>JavaScript ES6+</li>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>Open-Meteo API</li>
        <li>Browser Local Storage</li>
        <li>Vite</li>
      </ul>

      <h2>Application Features</h2>

      <ul>
        <li>Multi-page navigation</li>
        <li>Live weather information</li>
        <li>Multiple international cities</li>
        <li>Celsius and Fahrenheit conversion</li>
        <li>Responsive user interface</li>
        <li>Persistent temperature preferences</li>
      </ul>
    </main>
  );
}

export default About;
