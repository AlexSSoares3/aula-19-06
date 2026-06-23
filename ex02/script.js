const artistas = ["Inês Brasil", "Grechen", "Andressa Urach", "Valesca Popozuda", "MC Mirella", "Anitta", "Pablo Vittar", "Ludmilla", "Lexa", "Jojo Todynho"];

//1 - laço for

for (let i = 0; i <artistas.length; i++){
    document.getElementById("lista1").innerHTML += "<li>" + artistas[i] + "</li>";
}

// 2) while - O índice é criado antes e incorporado dentro do laço
let i = 0;
while (i <artistas.length){
    document.getElementById("lista2").innerHTML += "<li>" + artistas [i] + "</li>";
     i++;
}

// 3) Do while - exceto o bloco PRIMEIRO, testa a condição DEPOIS

let j = 0;

do {
    document.getElementById("lista3").innerHTML += "<li>" + artistas[j] + "</li>";
    j++;
} while (j < artistas.length);

//4) ForEach - o próprio array entrega cada item, sem índice manual
artistas.forEach(function (artistas) {
    document.getElementById("lista4").innerHTML += "<li>" + artistas + "</li>";

});