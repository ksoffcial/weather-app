// let url= "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

let apikey = "f4390519101eb01d79707b3134a489ef";

let inpBox = document.querySelector("input");
let searchBtn = document.querySelector("#sumbit");
let temp = document.querySelector("#temp")
let feelLike = document.querySelector("#feellike");
const feelslike = document.querySelector("#feelslike")
let windSpeed = document.querySelector("#windSpeed")
let humidity = document.querySelector("#humidity")
let cityN = document.querySelector("#cityName");
let errorCard = document.querySelector("#error-card");
const mainCard = document.querySelector("#main-card");
const desc = document.querySelector("#desc");
const wimg = document.querySelector(".w-img")



// async function to get data form api
let getWeather = async () => {
    let cityName = inpBox.value;
    let URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`
    let response = await fetch(URL);
    let result = await response.json();
    console.log(result)

    // if location is not available in server then excuite this or exicute else part
    if (result.cod == 404) {
        errorCard.style.display = "block";
        mainCard.style.display = "none";
    }
    else {
        errorCard.style.display = "none";
        mainCard.style.display = "flex";
        temp.innerText = `${result.main.temp}°C`;
        feelLike.innerText = `feels like + ${result.main.feels_like}°C`
        feelslike.innerText =`+ ${result.main.feels_like}`
        windSpeed.innerText = `${result.wind.speed} `
        humidity.innerText = `${result.main.humidity}%`
        cityN.innerText = `${result.name}`;
        desc.innerText = result.weather[0].description;


        // this statement is used to change image according to the temp and humidity
        if (result.main.humidity <= 90) {
            if (result.main.temp <= 15) {
                wimg.src="./snow.png"
            } else {
                wimg.src = "./sun.png"
            }
        }
        else {
            wimg.src = "./rain.png"
        }
    }
}

// use to excuite the seacrh button
searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    getWeather();

    inpBox.value = "";
});