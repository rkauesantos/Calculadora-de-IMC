function fazerConta() {
    let nome = document.getElementById('nome').value;
    let peso = Number(document.getElementById('peso').value);
    let altura = Number(document.getElementById('altura').value);
    let res = document.getElementById('texto-resultado');

    if (nome == "" || peso == 0 || altura == 0) {
        res.style.color = "red";
        res.innerHTML = "Opa! Você tudo direitinho.";
        return;
    }

    let imc = peso / (altura * altura);
    let situacao = "";

    if (imc < 18.5) {
        situacao = "abaixo do peso";
    } else {
        if (imc < 25) {
            situacao = "com o peso normal";
        } else {
            if (imc < 30) {
                situacao = "acima do peso (sobrepeso)";
            } else {
                situacao = "em grau de obesidade";
            }
        }
    }

    res.style.color = "#333";
    res.innerHTML = nome + ", seu IMC é de " + imc.toFixed(2) + " (" + situacao + ")";
}
