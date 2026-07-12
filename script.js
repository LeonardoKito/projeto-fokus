const html = document.querySelector('html')
// BOTÕES
const botaoIniciar = document.querySelector('.app__card-primary-button') // Botaõ de Iniciar e Pausar o temporizador
const focoBt = document.querySelector('.app__card-button--foco')         // Botão para alterar para a aba de foco
const curtoBt = document.querySelector('.app__card-button--curto')       // Botão para alterar para a aba de descanso curto
const longoBt = document.querySelector('.app__card-button--longo')       // Botão para alterar para a aba de descanso longo
const botoes = document.querySelectorAll('.app__card-button')
const iniciarOuPausarBt = document.querySelector('#start-pause span')
const startPauseBt = document.querySelector('#start-pause')
const startPauseIcon = document.querySelector('.app__card-primary-butto-icon')

const audioPlay = new Audio ('./sons/play.wav')
const audioPause = new Audio ('./sons/pause.mp3')
const audioTempoFinalizado = new Audio ('./sons/beep.mp3')

const musicaFocoInput = document.querySelector('#alternar-musica')
const musica = new Audio ('./sons/luna-rise-part-one.mp3')
musica.loop = true

musicaFocoInput.addEventListener('change', () => {
    if(musica.paused) {
        musica.play()
    } else {
        musica.pause()
    }
})

// ELEMENTOS DA TELA
const displayTempo = document.querySelector('#timer') // Lugar na tela que fica localizado o temporizador
const banner = document.querySelector('.app__image')   
const titulo = document.querySelector('.app__title')   

// TEMPORIZADOR
const duracaoFoco = 1500
const duracaoDescansoCurto = 300
const duracaoDescansoLongo = 900

// Função para reduzir repetição nos codigos que alteram o contexto da tela
function alterarContexto(contexto) {
    // Alterar tempo entre abas
    mostrarTempo()
    // Remove a class 'active' dos botoes de foco, descanso curto e longo
    botoes.forEach(function(botao){
        botao.classList.remove('active')
    })

    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `./imagens/${contexto}.png`)
    switch (contexto) {
        case 'foco':
            titulo.innerHTML = `
            Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            `

            break;
        case 'descanso-curto':
            titulo.innerHTML = `
            Que tal dar uma respirada?<br>
                <strong class="app__title-strong">Faça uma pausa curta!</strong>
            `

            break;
        case 'descanso-longo':
            titulo.innerHTML = `
            Hora de voltar à superfície.<br>
                <strong class="app__title-strong">Faça uma pausa longa.</strong>
            `
            
        default:
            break;
    }
}

focoBt.addEventListener('click', () => {
    alterarContexto('foco')
    focoBt.classList.add('active')
    tempoDecorridoEmSegundos = 1500
})

curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-curto')
    curtoBt.classList.add('active')
    tempoDecorridoEmSegundos = 300
})

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo')
    longoBt.classList.add('active')
    tempoDecorridoEmSegundos = 900
})

let tempoDecorridoEmSegundos = 1500
let intervaloId = null

const contagemRegressiva = () => {
    if(tempoDecorridoEmSegundos <= 0){
        zerar()
        audioTempoFinalizado.play()
        alert('Tempo Finalizado!')
        return
    }
    tempoDecorridoEmSegundos -= 1
    mostrarTempo()
}

function iniciarOuPausar(){  
    if(intervaloId) {
        audioPause.play()
        zerar()
        return
    }
    audioPlay.play()
    intervaloId = setInterval(contagemRegressiva, 1000)
    iniciarOuPausarBt.textContent = "Pausar"
    startPauseIcon.setAttribute('src', `./imagens/pause.png`) 
}

function zerar(){
    clearInterval(intervaloId)
    iniciarOuPausarBt.textContent = "Começar"
    startPauseIcon.setAttribute('src', `./imagens/play_arrow.png`)
    intervaloId = null
}

startPauseBt.addEventListener('click', iniciarOuPausar)

function mostrarTempo() {
    const tempo = new Date(tempoDecorridoEmSegundos * 1000)
    const tempoFormatado = tempo.toLocaleTimeString('pt-Br', {minute: '2-digit', second: '2-digit'})
    displayTempo.innerHTML = `${tempoFormatado}`
}

mostrarTempo()