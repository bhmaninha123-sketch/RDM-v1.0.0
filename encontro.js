let encontro = JSON.parse(
    localStorage.getItem("encontro")
);

if (!encontro) {

    encontro = {

        nome: "",

        data: "",

        quantidadeMesas: 0,

        quantidadeRefeicoes: 0,

        participantes: [],

        mesas: [],

        historicoMesas: [],

        refeicoes: [],

        configurado: false,

        versao: "1.0.0"

    };

}