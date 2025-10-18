const textbox  = document.getElementById('textbox');
const toCelsiusButton = document.getElementById('toCelsius');
const toFahrenheitButton = document.getElementById('toFahrenheit');
const result = document.getElementById('result');
let temp;

function convert(){
    if(toFahrenheitButton.checked){
        temp = Number(textbox.value);
        temp = (temp * 9/5) + 32;
        result.textContent = temp.toFixed(1) + " °F";

        
    }
    else if(toCelsiusButton.checked){
        temp = Number(textbox.value);
        temp = (temp - 32) * 5/9;
        result.textContent = temp.toFixed(1) + " °C";
        
    }
    else {
        result.innerText = "Please select a unit";
    }

}