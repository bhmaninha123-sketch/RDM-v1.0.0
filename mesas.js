function criarConfiguracaoMesas() {

    let area = document.getElementById("configMesas");

    if (!area) return;

    area.innerHTML = "";

    let quantidade = encontro.quantidadeMesas;

    for (let i = 1; i <= quantidade; i++) {

        let bloco = document.createElement("div");

        bloco.className = "mesa-config";

        bloco.innerHTML = `

        <hr>

        <h3>🍽️ Mesa ${i}</h3>

        <label>Servos fixos:</label>

        <input
            type="number"
            id="servo${i}"
            value="0"
            min="0"
        >

        <br><br>

        <label>Participantes:</label>

        <input
            type="number"
            id="participante${i}"
            value="0"
            min="0"
        >

        `;

        area.appendChild(bloco);

    }

}



function salvarMesas() {

    let mesas = [];

    let totalParticipantes = 0;

    for (let i = 1; i <= encontro.quantidadeMesas; i++) {

        let servos = Number(
            document.getElementById("servo" + i).value
        );

        let participantes = Number(
            document.getElementById("participante" + i).value
        );

        totalParticipantes += participantes;

        mesas.push({

            numero: i,

            servos: servos,

            vagas: participantes

        });

    }

    encontro.mesas = mesas;

    localStorage.setItem(
        "encontro",
        JSON.stringify(encontro)
    );

    alert("✅ Configuração das mesas salva!");

}



function irParaRodizio() {

    window.location.href = "rodizio.html";

}



window.onload = function () {

    criarConfiguracaoMesas();

};