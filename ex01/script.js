function calc(op) {
    const numero1 = parseFloat(document.getElementById("n1").value);
    const numero2 = parseFloat(document.getElementById("n2").value);
    let resultado;
    
    //Validação primeiro: se não forem números, mostra o aviso e para aqui.
    if(isNaN(numero1) || isNaN(numero2)) {
        document.getElementById("resultado").innerText = "Digite aqui dois números válidos";
        return;
    }
    
    switch (op) {
        case "+":
            resultado = numero1 + numero2;
            break;
        case "-":
            resultado = numero1 - numero2;
        case "*":
            resultado = numero1 * numero2;
            break;
        case "/":
            if (numero2 === 0) {
                resultado = "Divisão por zero!";
            } else {
                resultado = numero1 / numero2;
            }
            break;
        default:
            resultado = "Operação inválida";
    }

  document.getElementById("resultado").innerText = resultado;
}

