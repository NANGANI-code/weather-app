const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const submitBtn = document.querySelector('.submitBtn');
const weatherContainer = document.querySelector('.weatherContainer');
const apiKey = '58faa60c90bfc7cb42c946ab46ae3e09';


weatherForm.addEventListener('submit', async event =>{
     event.preventDefault();

     const city = cityInput.value.toUpperCase().trim();
  

     if(city){
        try {
            const weatherData = await(fetchWeatherData(city));
            displayWeatherData(weatherData);
        }
        catch(error){
            console.log(error);
            displayError('Failed to fetch weather data. Please try again later.');
        }
     }
     else {
        displayError('Please Enter A City Name');
     }
})

async function fetchWeatherData(city){
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    const response = await fetch(apiUrl);

    if(!response.ok){
        throw new Error('Could NOT fetch weather data');
     } 
     return await response.json();

    }

function displayWeatherData(data){
const cityName = data.name;
const temperature = Math.round(data.main.temp);
const humidity = data.main.humidity;
const description = data.weather[0].description;
const weatherCode = data.weather[0].id;  // Get weather code (numeric ID)
const weatherEmoji = getWeatherEmoji(weatherCode);  // Pass code instead of description

   weatherContainer.innerHTML = '';  // Clear previous old weather data
   weatherContainer.style.display = 'flex';
const cityDisplay = document.createElement('h1'); 
const tempDisplay = document.createElement('p');
const humidityDisplay = document.createElement('p');
const descDisplay = document.createElement('p');
const emojiDisplay = document.createElement('p');

cityDisplay.textContent = `Weather In ${cityName}`;

cityDisplay.classList.add('cityName');
weatherContainer.appendChild(cityDisplay);
tempDisplay.innerHTML = `<span>${temperature}°C</span>`;
tempDisplay.classList.add('tempDisplay');
weatherContainer.appendChild(tempDisplay);

humidityDisplay.innerHTML = `HUMIDITY: <span>${humidity}%</span>`;
humidityDisplay.classList.add('humidityDisplay');
weatherContainer.appendChild(humidityDisplay);

descDisplay.textContent = description.toUpperCase();
descDisplay.classList.add('descDisplay');
weatherContainer.appendChild(descDisplay);

emojiDisplay.textContent = weatherEmoji;
emojiDisplay.classList.add('weatherEmoji');
weatherContainer.appendChild(emojiDisplay);

}

function getWeatherEmoji(weatherCode){

    
    if(weatherCode >= 200 && weatherCode < 300) return '⛈️';  // Thunderstorm
    if(weatherCode >= 300 && weatherCode < 400) return '🌦️';  // Drizzle
    if(weatherCode >= 500 && weatherCode < 600) return '🌧️';  // Rain
    if(weatherCode >= 600 && weatherCode < 700) return '❄️';   // Snow
    if(weatherCode >= 700 && weatherCode < 800) return '🌫️';   // Atmosphere (mist, fog)
    if(weatherCode === 800) return '☀️';                      // Clear
    if(weatherCode >= 801 && weatherCode < 810) return '☁️';   // Clouds
    
    return ''; 
}

function displayError(message){
      const errorDisplay = document.createElement('p');
      errorDisplay.classList.add('errorDisplay');
      errorDisplay.textContent = message;

       weatherContainer.innerHTML = '';  // Clear previous old weather data
       weatherContainer.style.display = 'flex';
       weatherContainer.appendChild(errorDisplay);
}