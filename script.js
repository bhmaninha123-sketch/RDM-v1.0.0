function criarEncontro() {

    let nome = document.getElementById("nomeEncontro").value.trim();

    let mesas = document.getElementById("quantidadeMesas").value;

    let refeicoes = document.getElementById("quantidadeRefeicoes").value;


    if (nome === "" || mesas === "" || refeicoes === "") {

        alert("Preencha todos os campos.");

        return;

    }


    encontro = {

        nome: nome,

        data: new Date().toLocaleDateString("pt-BR"),

        quantidadeMesas: Number(mesas),

        quantidadeRefeicoes: Number(refeicoes),

        participantes: [],

        mesas: [],

        historicoMesas: [],

        refeicoes: [],

        configurado: false,

        versao: "1.0.0"

    };


    localStorage.setItem(
        "encontro",
        JSON.stringify(encontro)
    );


    document.getElementById("statusEncontro").textContent =
    "✅ Encontro criado com sucesso!";


    setTimeout(function () {

        window.location.href = "participantes.html";

    }, 1000);

}



function abrirNovoEncontro() {

    window.location.href = "novo-encontro.html";

}



function abrirHistorico() {

    alert("Histórico em desenvolvimento");

}



function abrirAjustes() {

    alert("Ajustes em desenvolvimento");

}



function irParaMesas() {

    window.location.href = "mesas.html";

}



function irParaRodizio() {

    window.location.href = "rodizio.html";

}