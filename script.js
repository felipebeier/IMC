function calculaIMC(){
    let inputPeso = document.getElementById("peso").value;
    let inputAltura = document.getElementById("altura").value;
    inputAltura = parseFloat(inputAltura);
    inputPeso = parseFloat(inputPeso);
    if (isNaN(inputAltura) || inputAltura <= 0) {
        document.getElementById("resultado").textContent = "Por favor, insira um valor válido para altura.";
        return;
    }
    if (isNaN(inputPeso) || inputPeso <= 0) {
        document.getElementById("resultado").textContent = "Por favor, insira um valor para peso.";
        return;
    }
    let imc = inputPeso / (inputAltura * inputAltura); 
    if (isNaN(imc) || imc <= 0) {
        document.getElementById("resultado").textContent = "Por favor, insira valores válidos para peso e altura.";
        return;
    }
    
    document.getElementById("resultado").textContent = "Seu IMC é: " + imc.toFixed(2); 
}