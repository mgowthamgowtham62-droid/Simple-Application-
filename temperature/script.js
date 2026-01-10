// script.js
function toCelsius() {
let f = document.getElementById('temp').value;
let c = (f - 32) * 5 / 9;
document.getElementById('result').innerText = c.toFixed(2) + " °C";
}


function toFahrenheit() {
let c = document.getElementById('temp').value;
let f = (c * 9 / 5) + 32;
document.getElementById('result').innerText = f.toFixed(2) + " °F";
}