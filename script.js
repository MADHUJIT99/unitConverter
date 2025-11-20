
function convertUnit(){
    let inpt = document.getElementById("input-id").value

    let feet =(inpt*3.28084).toFixed(3);
    let meters = (inpt/3.28084).toFixed(3);
    document.getElementById("len").textContent = `${inpt} meters = ${feet} feet | ${inpt} feet = ${meters} meters`;

    let gallons =(inpt*0.264172).toFixed(3);
    let liters =(inpt*3.78541).toFixed(3);
    document.getElementById("vol").textContent = `${inpt}liters = ${gallons}gallons | ${inpt} gallons = ${liters}liters`;


    let pounds=(inpt*2.20462).toFixed(3);
    let kilos = (inpt/2.20462).toFixed(3);
    document.getElementById("mass").textContent =`${inpt}kilos = ${pounds}pounds|${inpt} pounds = ${kilos}kilos`;

    
}