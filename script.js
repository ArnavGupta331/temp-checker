async function getWeather(){

let location = document.getElementById("locationInput").value;

let apiKey = "d8f13435d540427db8871714261503";

let url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

try{

let response = await fetch(url);

let data = await response.json();

let temp = data.current.temp_c;
let condition = data.current.condition.text;
let city = data.location.name;
let country = data.location.country;

document.getElementById("weatherResult").innerHTML = `
<h3>${city}, ${country}</h3>
<p>Temperature: ${temp}°C</p>
<p>Condition: ${condition}</p>
`;

}

catch(error){
document.getElementById("weatherResult").innerHTML = "City not found";
}

}