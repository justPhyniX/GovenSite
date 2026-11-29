async function updateWeather() {
    try {
        const data = await getWeather();

        const temp = data.current.temp_c;
        const conditionText = data.current.condition.text;
        const isDay = data.current.is_day;

        document.getElementById("weather-temp").textContent = `${Math.round(temp)}°C`;

        const icon = document.getElementById("weather-icon");
        icon.src = mapWeatherIcon(conditionText, isDay);
        icon.alt = conditionText;
    } catch(ex) {
        console.error("Error updating weather:", ex);
    }
}

function mapWeatherIcon(condition, is_day) {
    switch (condition) {
        case "sunny/clear":
            return is_day == 1
            ? "/assets/icons/weather/day/sunny-loop.svg"
            : "/assets/icons/weather/day/sunny-loop.svg"
        case "partly cloudy":
            return is_day == 1
            ? "/assets/icons/weather/day/partly-cloudy-loop.svg"
            : "/assets/icons/weather/night/partly-cloudy-loop.svg"
        case "cloudy":
            return "/assets/icons/weather/cloudy-loop.svg"
        case "mist/fog":
            return "/assets/icons/weather/mist-loop.svg"
        case "rain":
            return "/assets/icons/weather/rain.svg"
        case "snow":
            return "/assets/icons/weather/snow.svg"
        case "thunderstorm":
            return "/assets/icons/weather/thunderstorm.svg"
        default:
            return null;
    }
}

updateWeather();