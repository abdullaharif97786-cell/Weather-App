const apiKey = "8aedcd36320aafac8bc178b78be97749";


// HTML elements select karna
const input = document.querySelector("#search-input");
const button = document.querySelector("#search-btn");

// Weather function
function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then((response) => {

        if (!response.ok) {
            throw new Error("City not found!");
        }

        return response.json();
    })

    .then((data) => {

        console.log(data);

        document.querySelector("#city").innerText = data.name;
        document.querySelector("#temp").innerText = data.main.temp + "°C";
        document.querySelector("#weather").innerText = data.weather[0].description;

        document.querySelector("#humidity").innerText = "Humidity: " + data.main.humidity + "%";

        document.querySelector("#visible").innerText = "Visibility: " + data.visibility / 1000 + " km";

        document.querySelector("#wind").innerText = "Wind Speed: " + data.wind.speed + " m/s";
        
        input.value = "";

    })

    .catch((error) => {
        alert(error.message);
    });
}


// Search button click
button.addEventListener("click", () => {

    const city = input.value.trim();

    if (city !== "") {
        getWeather(city);
    }

});


// Enter key press
input.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        button.click();
    }

});


// Default city
getWeather("Faisalabad");

