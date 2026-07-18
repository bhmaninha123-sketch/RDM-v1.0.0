function mostrarRodizio() {

    let resultado = document.getElementById("resultado");

    if (!resultado) return;

    resultado.innerHTML = "";


    if (!encontro.participantes || encontro.participantes.length === 0) {

        resultado.innerHTML =
            "<p>Nenhum participante cadastrado.</p>";

        return;

    }


    if (!encontro.mesas || encontro.mesas.length === 0) {

        resultado.innerHTML =
            "<p>Nenhuma mesa configurada.</p>";

        return;

    }


    let refeicoes = gerarRodizios(

        encontro.participantes,

        encontro.mesas,

        encontro.quantidadeRefeicoes

    );


    for (let refeicao of refeicoes) {

        let titulo = document.createElement("h2");

        titulo.textContent =
            "🍽️ Refeição " + refeicao.numero;

        resultado.appendChild(titulo);


        for (let mesa of refeicao.mesas) {

            let card = document.createElement("div");

            card.className = "mesa-card";

            card.innerHTML = `

                <h3>🍽️ Mesa ${mesa.mesa}</h3>

                <ol>

                    ${mesa.participantes
                        .map(nome => `<li>${nome}</li>`)
                        .join("")}

                </ol>

            `;

            resultado.appendChild(card);

        }

    }

}



window.onload = function () {

    mostrarRodizio();

};