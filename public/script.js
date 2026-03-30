// capturar as variáveis do HTML
const btnPlayPause = document.querySelector('#play-pause')
const btnPlay = document.querySelector(".play");
const btnPause = document.querySelector(".pause");
const btnAnterior = document.querySelector("#anterior");
const btnProximo = document.querySelector("#proximo");
const audio = document.querySelector("#audio-capitulo");
const capa = document.querySelector("#capa");
const nomeCapitulo = document.querySelector("#capitulo");
const nomeArtista = document.querySelector("#artista");
const progress = document.getElementById("progress")
const tempoAtual = document.getElementById("tempo-atual")
const tempoTotal = document.getElementById("tempo-total")

let taTocando = false;
let QtdCapitulo = 10;
let capitulo = 1;


function playAudio(){
        audio.play();
        taTocando = true;
        btnPlay.style.display = "none";
        btnPause.style.display = "block";
        console.log('clicou play')
    }

function pauseAudio(){
        audio.pause();
        taTocando = false;
        btnPlay.style.display = "block";
        btnPause.style.display = "none";
        console.log('clicou pause')
    }


function anterior(){
    if(capitulo === 1){
        capitulo = QtdCapitulo;
    } else{
        capitulo -= 1;
    }
    audio.src = "./audios/" + capitulo + ".mp3";
    nomeCapitulo.innerText = "Capítulo " + capitulo;
    tocarOuParar();
    console.log(audio.src)
}

function proximo(){
    if(capitulo < QtdCapitulo){
        capitulo += 1;
    } else{
        capitulo = 1;
    }
    
    audio.src = "./audios/" + capitulo + ".mp3";
    nomeCapitulo.innerText = "Capítulo " + capitulo;
    tocarOuParar()
    console.log(audio.src)
}

function playOrPause(){
    if(!taTocando){
        playAudio()
    } else{
        pauseAudio()
    }
    console.log("play or pause")
}

function tocarOuParar(){
    if(taTocando){
        playAudio()
    } else{
        pauseAudio()
    }
}

function formatarTempo(segundo){
    if(isNaN(segundo)) return "00:00" 
    const minuto = Math.floor(segundo / 60);
    const seg = Math.floor(segundo % 60);
    return `${String(minuto).padStart(2, "0")}:${String(seg).padStart(2, "0")}`
}

btnPlayPause.addEventListener('click', playOrPause)
btnAnterior.addEventListener('click', anterior)
btnProximo.addEventListener('click', proximo)
audio.addEventListener("ended", ()=>{
    proximo();
});
audio.addEventListener('timeupdate', ()=>{
    progress.max = audio.duration;
    progress.value = audio.currentTime;

    tempoAtual.textContent = formatarTempo(audio.currentTime)
});
progress.addEventListener("input", ()=>{
    audio.currentTime = progress.value;
});
audio.addEventListener("loadedmetadata", ()=>{
    tempoTotal.textContent = formatarTempo(audio.duration)
})