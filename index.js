const resultado = document.querySelector('.resultado');
const potuacaoDoJogador = document.getElementById('jogador');
const empateTecnico = document.getElementById('empate');
const potuacaoDaMaquina = document.getElementById('maquina');


let jogadorPontos = 0;
let empates = 0;
let maquinaPontos = 0;

const playDoJogador = (escolhaDoJogador) => {
    iniciarJogada(escolhaDoJogador, playDaMaquina());
}

const playDaMaquina = () => {
    const opcao = ['pedra', 'papel', 'tesoura'];
    const opcaoAleatoria = Math.floor(Math.random() * 3);
    return opcao[opcaoAleatoria];
}

const iniciarJogada = (jogador, maquina) => {

    if (jogador === maquina) {
        resultado.innerHTML = 'Empate: | ';
        resultado.style.color = '#ccc';
        empateTecnico.innerHTML = ++empates;

    } else if ((jogador === 'papel' && maquina === 'pedra') ||
        (jogador === 'pedra' && maquina === 'tesoura') ||
        (jogador === 'tesoura' && maquina === 'papel')) {
        resultado.innerHTML = 'voce ganhou : )';
        resultado.style.color = '#0a65ff';
        potuacaoDoJogador.innerHTML = ++jogadorPontos;

    } else {
        resultado.innerHTML = 'Maquina Ganhou! : (';
        resultado.style.color = '#ff3a3f';
        potuacaoDaMaquina.innerHTML = ++maquinaPontos;
    }
}

// papel => pedra => tesoura //