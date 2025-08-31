
        async function getWeather() {
            const location = document.getElementById("location").value;
            if (!location) return;
            
            const apiKey = "887065b5695841af94685110252802";
            const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;
            
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error("Failed to fetch weather data");
                }
                const data = await response.json();
                
                document.getElementById("weatherInfo").innerHTML = `
                    <h3>${data.location.name}, ${data.location.country}</h3>
                    <p>Temperature: ${data.current.temp_c}°C</p>
                    <p>Condition: ${data.current.condition.text}</p>
                    <img src="${data.current.condition.icon}" alt="Weather icon">
                `;
            } catch (error) {
                document.getElementById("weatherInfo").innerHTML = `<p style="color: red;">${error.message}</p>`;
            }
        }