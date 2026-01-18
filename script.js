const display = document.getElementById("display");
const result = document.getElementById("results"); //

function appendToDisplay(x){
    display.value+=x ; //
}

function clearDisplay(){
    display.value = "";// 
    result.innerHTML = 0; //
}

function calculate(){
    try{
        result.innerHTML = eval(display.value); //
    }
    catch{
        result.innerHTML = Error; 
    }
}

function deleteDisplay(){
    const newDisplay = display.value;
    display.value = newDisplay.substring(0, newDisplay.length-1); //
}
