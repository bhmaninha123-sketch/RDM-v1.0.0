let participantes = [];

if (typeof encontro !== "undefined" && encontro) {

    participantes = encontro.participantes || [];

}



function adicionarPessoa() {

    let campoNome = document.getElementById("nome");

    let nome = campoNome.value.trim();


    if (nome === "") {

        alert("Digite um nome.");

        campoNome.focus();

        return;

    }


    if (participantes.length >= 50) {

        alert("Limite de 50 participantes atingido.");

        return;

    }


    participantes.push(nome);

    encontro.participantes = participantes;

    localStorage.setItem(
        "encontro",
        JSON.stringify(encontro)
    );


    atualizarLista();


    campoNome.value = "";

    campoNome.focus();

}



function atualizarLista() {

    let lista = document.getElementById("lista");

    if (!lista) return;


    lista.innerHTML = "";


    for (let i = 0; i < participantes.length; i++) {

        let item = document.createElement("li");

        item.innerHTML = `
            ${participantes[i]}
            <button onclick="removerPessoa(${i})">
                ❌
            </button>
        `;

        lista.appendChild(item);

    }


    let contador = document.getElementById("contador");

    if (contador) {

        contador.textContent =
            participantes.length + " / 50 participantes cadastrados";

    }

}



function removerPessoa(indice) {

    participantes.splice(indice, 1);

    encontro.participantes = participantes;

    localStorage.setItem(
        "encontro",
        JSON.stringify(encontro)
    );


    atualizarLista();

}



window.onload = function () {

    atualizarLista();

};