async function searchWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Digite uma cidade!");
    return;
  }

  try {
    const response = await fetch(`/api/weather?city=${city}`);
    const data = await response.json();

    if (data.error) {
      document.getElementById("result").innerHTML = data.error;
      return;
    }

    document.getElementById("result").innerHTML = `
      <h2>${data.city}, ${data.country}</h2>
      <p>Temperatura: ${data.temp}°C</p>
      <p>Sensação térmica: ${data.feels_like}°C</p>
      <p>Umidade: ${data.humidity}%</p>
      <p>Condição: ${data.description}</p>
      <img src="https://openweathermap.org/img/wn/${data.icon}.png"/>
    `;

  } catch (error) {
    document.getElementById("result").innerHTML = "Erro ao buscar dados.";
  }
}
