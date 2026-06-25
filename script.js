async function getWeather() {
  let city = document.getElementById("city").value;

  let url = `https://wttr.in/${city}?format=j1`;

  let response = await fetch(url);
  let data = await response.json();

  document.getElementById("weatherBox").innerHTML = `
    <h3>${city}</h3>
    <p>Temperature: ${data.current_condition[0].temp_C}°C</p>
    <p>Weather: ${data.current_condition[0].weatherDesc[0].value}</p>
    `;
}
