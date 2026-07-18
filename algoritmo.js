// ===============================
// Embaralha uma lista
// ===============================

function embaralhar(lista) {

    let novaLista = [...lista];

    for (let i = novaLista.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [novaLista[i], novaLista[j]] =
        [novaLista[j], novaLista[i]];

    }

    return novaLista;

}



// ===============================
// Cria todas as duplas possíveis
// ===============================

function criarDuplas(grupo) {

    let duplas = [];

    for (let i = 0; i < grupo.length; i++) {

        for (let j = i + 1; j < grupo.length; j++) {

            let dupla = [
                grupo[i],
                grupo[j]
            ].sort();

            duplas.push(
                dupla.join("|")
            );

        }

    }

    return duplas;

}



// ===============================
// Calcula repetições
// ===============================

function calcularPontuacao(grupos, historico) {

    let pontos = 0;

    for (let grupo of grupos) {

        let duplas =
        criarDuplas(grupo.participantes);

        for (let dupla of duplas) {

            if (historico.includes(dupla)) {

                pontos++;

            }

        }

    }

    return pontos;

}



// ===============================
// Distribui participantes
// ===============================

function gerarDistribuicao(participantes, mesas) {

    let lista = embaralhar(participantes);

    let resultado = [];

    let indice = 0;

    for (let mesa of mesas) {

        let grupo = [];

        for (let i = 0; i < mesa.vagas; i++) {

            if (indice < lista.length) {

                grupo.push(lista[indice]);

                indice++;

            }

        }

        resultado.push({

            mesa: mesa.numero,

            participantes: grupo

        });

    }

    return resultado;

}



// ===============================
// Gera todas as refeições
// ===============================

function gerarRodizios(participantes, mesas, quantidade) {

    let refeicoes = [];

    let historico = [];

    for (let i = 1; i <= quantidade; i++) {

        let melhorRodizio = null;

        let menorPontuacao = Infinity;

        for (let tentativa = 0; tentativa < 100; tentativa++) {

            let tentativaRodizio =
                gerarDistribuicao(
                    participantes,
                    mesas
                );

            let pontos =
                calcularPontuacao(
                    tentativaRodizio,
                    historico
                );

            if (pontos < menorPontuacao) {

                menorPontuacao = pontos;

                melhorRodizio = tentativaRodizio;

            }

        }

        for (let mesa of melhorRodizio) {

            historico.push(
                ...criarDuplas(
                    mesa.participantes
                )
            );

        }

        refeicoes.push({

            numero: i,

            mesas: melhorRodizio

        });

    }

    return refeicoes;

}