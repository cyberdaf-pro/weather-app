console.log("starting");

const apiKey = "";
const apiURL = "";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

console.log("vabiables set up");

async function testWeather(city){
    console.log("inside testWeather");
    document.querySelector(".city").innerHTML = "Caracas, VE";
    document.querySelector(".temp").innerHTML = "28 ºC";

}

searchBtn.addEventListener("click", ()=> testWeather(searchBox.value));


/*
async function checkWeather(city){
    
    const response = await fetch (apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "ºC";
}
*/

/*
searchBtn.addEventListener(
    "click", () => {
        checkWeather(searchBox.value);
    }
)
*/
