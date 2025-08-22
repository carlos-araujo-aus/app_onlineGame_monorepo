const sectionSeleccionarAtaque = document.getElementById("Seleccion-ataque")      
const sectionBotonReiniciar = document.getElementById("Reiniciar")                
const botonJugador = document.getElementById("boton-jugador")                     

const botonReiniciar = document.getElementById("boton-reiniciar")                 

const sectionSeleccionarJugador = document.getElementById("Seleccion-jugador")    

const spanNombreContrincante = document.getElementById("nombre-contrincante")     

const sectionJugador = document.getElementById("imagen-del-jugador")              
const imagenA = document.createElement("img");                                    

const sectionEnemigo = document.getElementById("imagen-del-contrincante")         
const imagenB = document.createElement("img");                                    

const spanVidasJugador = document.getElementById("vidas-jugador")                 
const spanVidasContrincante = document.getElementById("vidas-contrincante")       

const sectionMensajes = document.getElementById("resultado")   
const sectionAtaqueJugador = document.getElementById("Ataque-Jugador")    
const sectionAtaqueEnemigo = document.getElementById("Ataque-Enemigo")

const opcionesDeTarjetas = document.getElementById("contenedorTarjetas")     

const spanJugadorSeleccionado = document.getElementById("nombre-jugador")         

const contenedorAtaques = document.getElementById("contenedorAtaques")

const sectionVerMapa = document.getElementById("ver-mapa")
const mapa = document.getElementById("mapa")

let jugadorId = null
let enemigoId = null
let ataqueJugador = []   
let avataresEnemigos = []       
let ataqueContrincante = []     
let resultado = ""              
let jugador = ""                
let enemigo = ""                

let avatares = []              
let botonesPoderes = []
let victoriasJugador = 0
let victoriasContrincante = 0
let empates = 0
let indexAtaqueJugador = []
let indexAtaqueContrincante = []
let lienzo = mapa.getContext("2d")
let intervalo
let mapaBackground = new Image()
mapaBackground.src = "./images/map.png"
let objetoJugador 

let alturaDeseada 
let anchoDelMapa = window.innerWidth - 20
const anchoMaxMapa = 550

if (anchoDelMapa > anchoMaxMapa) {
    anchoDelMapa = anchoMaxMapa
}

alturaDeseada = anchoDelMapa * 0.75

mapa.width = anchoDelMapa
mapa.height = alturaDeseada

class Avatar {
    constructor (nombre, foto, vida, fotoCombate, id = null) {   
        this.id = id     
        this.nombre = nombre                  
        this.foto = foto                      
        this.vida = vida                      
        this.ataque = []                    
        this.fotoCombate = fotoCombate
        this.ancho = 70
        this.alto = 100  
        this.x = aleatorio(0, mapa.width - this.ancho)
        this.y = aleatorio(0, mapa.height - this.alto)
        this.mapaFoto = new Image()
        this.mapaFoto.src = fotoCombate
        this.velocidadX = 0
        this.velocidadY = 0            
    }

    pintarAvatar(){
        lienzo.drawImage(
            this.mapaFoto, 
            this.x, 
            this.y,
            this.ancho,
            this.alto
        )
    }
}
 
let kangaroo = new Avatar("Kangaroo", "./images/Kangaroo.png", 3, "./images2/Kangaroo.png")   
let koala = new Avatar("Koala", "./images/Koala.png", 3, "./images2/Koala.png")    
let quokka = new Avatar("Quokka", "./images/Quokka.png", 3, "./images2/Quokka.png")    

const kangaroo_ataques = [                                                            
    {nombre: "Rock 🪨", id: "boton-rock", foto: "./images/piedra.png"},
    {nombre: "Rock 🪨", id: "boton-rock", foto: "./images/piedra.png"},
    {nombre: "Rock 🪨", id: "boton-rock", foto: "./images/piedra.png"},
    {nombre: "Paper 📃", id: "boton-paper", foto: "./images/papel.png"},
    {nombre: "Scissors ✂️", id: "boton-scissors", foto: "./images/tijeras.png"},
]
kangaroo.ataque.push(...kangaroo_ataques)

const koala_ataques = [                                                                
    {nombre: "Rock 🪨", id: "boton-rock", foto: "./images/piedra.png"},
    {nombre: "Paper 📃", id: "boton-paper", foto: "./images/papel.png"},
    {nombre: "Paper 📃", id: "boton-paper", foto: "./images/papel.png"},
    {nombre: "Paper 📃", id: "boton-paper", foto: "./images/papel.png"},
    {nombre: "Scissors ✂️", id: "boton-scissors", foto: "./images/tijeras.png"},         
]
koala.ataque.push(...koala_ataques)

const quokka_ataques =[                                                              
    {nombre: "Rock 🪨", id: "boton-rock", foto: "./images/piedra.png"},
    {nombre: "Paper 📃", id: "boton-paper", foto: "./images/papel.png"},
    {nombre: "Scissors ✂️", id: "boton-scissors", foto: "./images/tijeras.png"},
    {nombre: "Scissors ✂️", id: "boton-scissors", foto: "./images/tijeras.png"},
    {nombre: "Scissors ✂️", id: "boton-scissors", foto: "./images/tijeras.png"},
]
quokka.ataque.push(...quokka_ataques)

avatares.push(kangaroo, koala, quokka)                                          

function iniciarJuego() {
    sectionSeleccionarAtaque.style.display = "none"
    sectionVerMapa.style.display = "none"

    
    avatares.forEach((avatar) => {                                                
        opcionDeAvatar = 
        `<input type="radio" name="jugador" id="${avatar.nombre}" />  
        <label class="tarjeta-jugador" for="${avatar.nombre}">  
        <P>${avatar.nombre}</P> 
        <img src="${avatar.foto}">  
        </label>`
        opcionesDeTarjetas.innerHTML += opcionDeAvatar               
    })
    
    sectionBotonReiniciar.style.display = "none"                                   
    
    botonJugador.addEventListener("click", seleccionarJugador)
    
    unirseAlJuego()
    
    botonReiniciar.addEventListener("click", reiniciarJuego)   
    
    
} 
 
function unirseAlJuego() {
    fetch("http://192.168.187.43:8080/unirse").then(function (res){
            res.text().then(function(respuesta){
                jugadorId = respuesta
            })
    })
}

function seleccionarJugador() {
    const radioSeleccionado = document.querySelector('input[name="jugador"]:checked')
    if (!radioSeleccionado) {
      alert("Por favor selecciona un jugador")
      return
    }

    sectionSeleccionarJugador.style.display = "none"                                
    
    
    if (document.getElementById("Kangaroo").checked) {                          
        spanJugadorSeleccionado.innerHTML = "Kangaroo"                          
        jugador = "Kangaroo"                                                    
    }
    else if (document.getElementById("Koala").checked) {                       
        spanJugadorSeleccionado.innerHTML = "Koala"                             
        jugador = "Koala"                                                      
    }
    else if (document.getElementById("Quokka").checked) {                      
        spanJugadorSeleccionado.innerHTML = "Quokka"                           
        jugador = "Quokka"                                                     
    }
    else {                                                                     
        alert("Por favor selecciona un jugador")                               
        return                                                                 
    }

    seleccionarAvatar(jugador) 
    
    extraerAtaques(jugador)
    sectionVerMapa.style.display = "flex"
    iniciarMapa()
}

function seleccionarAvatar(jugador) { 
fetch(`http://192.168.187.43:8080/avatar/${jugadorId}`, {
    method: "post", 
    headers: {
        "Content-Type": "application/json"
    }, 
    body: JSON.stringify({
        avatar: jugador
    }) 
})}

function extraerAtaques(jugador) {
    let ataques 
    for (let i = 0; i < avatares.length; i++) {
        if (jugador === avatares[i].nombre) {
            ataques = avatares[i].ataque
        }
    }
    mostrarAtaques(ataques)   
}

function mostrarAtaques(ataques) {
    ataques.forEach((ataque) => {
        ataquesDelAvatar = 
        `<button id=${ataque.id} class="boton-poder BAtaque">  
        <P>${ataque.nombre}</P>  
        <img src="${ataque.foto}">  
        
        </button>`
        contenedorAtaques.innerHTML += ataquesDelAvatar  
    })


    botonesPoderes = document.querySelectorAll(".BAtaque")                         
}

function secuenciaAtaque() {
        botonesPoderes.forEach((boton) => {
            boton.addEventListener("click", (e) => {
              if (ataqueJugador.length >= 5) return;
          
              const id = e.currentTarget.id;
              let tipo;
              if (id === "boton-rock")      tipo = "Rock 🪨";
              else if (id === "boton-paper")   tipo = "Paper 📃";
              else if (id === "boton-scissors") tipo = "Scissors ✂️";
          
              ataqueJugador.push(tipo);
          
              e.currentTarget.disabled = true;
              e.currentTarget.style.background = "#112f58";
          
              if (ataqueJugador.length === 5) {
              enviarAtaques()
              }
            });
          });
}

function enviarAtaques() {
    fetch(`http://192.168.187.43:8080/avatar/${jugadorId}/ataques`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ataques: ataqueJugador
        })
    })

    intervalo = setInterval (obtenerAtaques, 50)
}

function obtenerAtaques() {
    fetch(`http://192.168.187.43:8080/avatar/${enemigoId}/ataques`).then(function (res) {
        if (res.ok) {
            res.json().then(function ({ ataques }) {
                if (ataques.length === 5) {
                    ataqueContrincante = ataques
                    batalla()
                }
            })
        }
    })



}

function imagenJugador() {
    let avatarSeleccionado = avatares.find(avatar => avatar.nombre === jugador)
    imagenA.src = avatarSeleccionado.fotoCombate;
    sectionJugador.appendChild(imagenA);
}

function imagenEnemigo() {
    let avatarEnemigo = avatares.find(avatar => avatar.nombre === enemigo)
    imagenB.src = avatarEnemigo.fotoCombate;
    sectionEnemigo.appendChild(imagenB);
}


function indexAmbosOponentes(jugador, enemigo){
    indexAtaqueJugador = ataqueJugador[jugador]
    indexAtaqueContrincante = ataqueContrincante[enemigo]
}

function batalla() {
    clearInterval(intervalo)

    for (let index = 0; index < ataqueJugador.length; index++) {
        if (ataqueJugador[index] === ataqueContrincante[index]){
            empates++
            resultado = "It's a tie! 🤝"
            indexAmbosOponentes(index, index)
        }
        else if ((ataqueJugador[index] === "Rock 🪨" && ataqueContrincante[index] === "Scissors ✂️") || (ataqueJugador[index] === "Paper 📃" && ataqueContrincante[index] === "Rock 🪨") || (ataqueJugador[index] === "Scissors ✂️" && ataqueContrincante[index] === "Paper 📃")){
            victoriasJugador++
            resultado = "Woohoo! You did it! 🥳🎉"                                                
            indexAmbosOponentes(index, index)
            spanVidasJugador.innerHTML = victoriasJugador
        }
        else {                                                                          
            victoriasContrincante++                                                              
            resultado = "You lost! ☹️😭"                                                
            indexAmbosOponentes(index, index)
            spanVidasContrincante.innerHTML = victoriasContrincante
        }
        crearMensaje()
    }
    revisarVictorias()                                                                  
}

function revisarVictorias() {
    if (victoriasJugador === victoriasContrincante) {
        crearMensajeFinal("It's a tie! 🤝")
    }   
    else if (victoriasJugador > victoriasContrincante) {
        crearMensajeFinal("You are the champion! 🏆🥇")
    }
    else {
        crearMensajeFinal("Oops! You lost the game! 😭")                            
    }
}

function crearMensaje() {
    let nuevoAtaqueJugador = document.createElement("p")                    
    let nuevoAtaqueEnemigo = document.createElement("p")
    sectionMensajes.innerHTML = resultado
    nuevoAtaqueJugador.innerHTML = indexAtaqueJugador
    nuevoAtaqueEnemigo.innerHTML = indexAtaqueContrincante
    sectionAtaqueJugador.appendChild(nuevoAtaqueJugador)                
    sectionAtaqueEnemigo.appendChild(nuevoAtaqueEnemigo)                
    return
} 

function crearMensajeFinal(resultadoFinal) {
    sectionMensajes.innerHTML = resultadoFinal   
    sectionBotonReiniciar.style.display = "flex"                    
} 

function reiniciarJuego() {
    location.reload()    
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}


function iniciarMapa(){
    objetoJugador = avatares.find(avatar => avatar.nombre === jugador)
    
    intervalo = setInterval (pintarCanvas, 50)
    window.addEventListener("keydown" , teclaPresionada)
    window.addEventListener("keyup" , detenerMovimiento)
}


function pintarCanvas() {
    objetoJugador.x = objetoJugador.x + objetoJugador.velocidadX
    objetoJugador.y = objetoJugador.y + objetoJugador.velocidadY
    
    lienzo.clearRect(0, 0, mapa.width, mapa.height)
    lienzo.drawImage(
        mapaBackground,
        0,
        0,
        mapa.width,
        mapa.height
    )
    lienzo.drawImage(
        objetoJugador.mapaFoto, 
        objetoJugador.x, 
        objetoJugador.y,
        objetoJugador.ancho,
        objetoJugador.alto
    )
 
    objetoJugador.pintarAvatar()

    enviarPosition(objetoJugador.x, objetoJugador.y)

    avataresEnemigos.forEach(function (avatar) {
        avatar.pintarAvatar()
        revisarColision(avatar)
    })
}

function enviarPosition(x, y) {
    fetch(`http://192.168.187.43:8080/avatar/${jugadorId}/position`, {
        method: "post",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            x: x,
            y: y
        })
    })
    
    .then(function (res) {
        if (res.ok) {
            res.json().then(function ({ enemigos }) {
                avataresEnemigos = enemigos
                .filter(enemigo => 
                    enemigo.avatar != null && 
                    enemigo.x !== undefined && 
                    enemigo.y !== undefined
                )
                .map(function (enemigo) {
                    let avatarContrincante = null
                    const avatarNombre = enemigo.avatar.nombre
                    if (avatarNombre === "Kangaroo") {
                        avatarContrincante = new Avatar("Kangaroo", "./images/Kangaroo.png", 3, "./images2/Kangaroo.png", enemigo.id)   
                    }
                    else if (avatarNombre === "Koala") {
                        avatarContrincante = new Avatar("Koala", "./images/Koala.png", 3, "./images2/Koala.png", enemigo.id)   
                    }
                    else if (avatarNombre === "Quokka") {
                        avatarContrincante = new Avatar("Quokka", "./images/Quokka.png", 3, "./images2/Quokka.png",enemigo.id)
                    }
                    else {
                        console.error("Avatar no reconocido")
                    }

                    avatarContrincante.x = enemigo.x
                    avatarContrincante.y = enemigo.y

                    return avatarContrincante
                })
            })        
        }
    })
}

function teclaPresionada(event) {
    switch (event.key) {
        case "ArrowUp":
            moverAvatarUp()            
            break
        case "ArrowDown":
            moverAvatarDown()            
            break
        case "ArrowRight":
            moverAvatarRight()            
            break
        case "ArrowLeft":
            moverAvatarLeft()            
            break
        default:
            break
    }
}

function revisarColision(enemigoAvatar) {
    const arribaEnemigo = enemigoAvatar.y
    const abajoEnemigo = enemigoAvatar.y + enemigoAvatar.alto
    const derechaEnemigo = enemigoAvatar.x + enemigoAvatar.ancho
    const izquierdaEnemigo = enemigoAvatar.x 

    const arribaJugador = objetoJugador.y
    const abajoJugador = objetoJugador.y + objetoJugador.alto
    const derechaJugador = objetoJugador.x + objetoJugador.ancho
    const izquierdaJugador = objetoJugador.x

        if (
            abajoJugador < arribaEnemigo ||
            arribaJugador > abajoEnemigo ||
            derechaJugador < izquierdaEnemigo ||
            izquierdaJugador > derechaEnemigo
        ) {return}

        detenerMovimiento()
        clearInterval(intervalo)
        sectionSeleccionarAtaque.style.display = 'flex'
        sectionVerMapa.style.display = "none"

        enemigo = enemigoAvatar.nombre
        enemigoId = enemigoAvatar.id
        spanNombreContrincante.innerText = enemigo



        imagenJugador()
        imagenEnemigo()
        secuenciaAtaque()
}

function moverAvatarRight() {
    objetoJugador.velocidadX = 5
}
function moverAvatarLeft(){
    objetoJugador.velocidadX = -5
}
function moverAvatarUp() {
    objetoJugador.velocidadY = -5
}
function moverAvatarDown(){
    objetoJugador.velocidadY = 5
}
function detenerMovimiento(){
    objetoJugador.velocidadX = 0
    objetoJugador.velocidadY = 0
}

window.addEventListener("load", iniciarJuego)