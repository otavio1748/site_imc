
function calculoDeIMC(){

    var altura = parseFloat(document.getElementById("aaltura").value)

    var peso = parseFloat(document.getElementById("opeso").value)

    var imc = parseFloat(peso / (altura**2)).toFixed(2);
    alert ("O seu é IMC é:" + imc)

    if (imc) {
        
    resp.innerText = `O seu IMC é: ${imc}`;

    }

    

    

  

}
