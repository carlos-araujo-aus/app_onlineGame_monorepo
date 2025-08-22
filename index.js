const express = require("express") // Importar el paquete express
const cors = require("cors") // Importar el paquete cors

const app = express() // Crear una instancia de express

app.use(express.static("public")) // Usar express.static() para servir archivos estáticos desde la carpeta "public"
app.use(cors()) // Usar cors para permitir peticiones de otros dominios
app.use(express.json()) // Usar express.json() para parsear el cuerpo de las peticiones a JSON
 
const jugadores = []

class Jugador { 
    constructor(id) { 
        this.id = id
        this.avatar = null // Inicializar el avatar como null
    }
    asignarAvatar(avatar) { // Método para asignar un avatar al jugador
        this.avatar = avatar // Asignar el avatar al jugador
    }
    actualizarPosicion(x, y) { // Método para actualizar la posición del jugador
        this.x = x // Asignar la posición x al jugador
        this.y = y // Asignar la posición y al jugador
    }
    asignarAtaques(ataques) { // Método para asignar ataques al jugador
        this.ataques = ataques // Asignar los ataques al jugador
    }
}

class Avatar {
    constructor(nombre) {
        this.nombre = nombre
    }
}
   
app.get("/unirse", (req, res) => {
    const id = `${Math.random()}` // Generar un id aleatorio para el jugador y se convierte a texto

    const jugador = new Jugador(id) // Crear una nueva instancia de Jugador con el id generado

    jugadores.push(jugador) // Agregar el jugador al array de jugadores

    res.setHeader("Access-Control-Allow-Origin", "*") // Permitir el acceso desde cualquier origen

    res.send(id) // Enviar el id del jugador como respuesta
    //console.log(jugadores)
})

// Endpoint para obtener la lista de jugadores
app.post("/avatar/:jugadorId", (req, res) => { 
    const jugadorId = req.params.jugadorId // Obtener el id del jugador de los parámetros de la URL
    const nombre = req.body.avatar // Obtener el nombre del avatar del cuerpo de la petición
    const avatar = new Avatar(nombre) // Crear una nueva instancia de Avatar con el nombre recibido
    
    const jugadorIndex = jugadores.findIndex((jugador) => jugadorId === jugador.id ) // Buscar el índice del jugador en el array de jugadores

    if (jugadorIndex >= 0) { // Verificar si el jugador existe en el array de jugadores
        jugadores[jugadorIndex].asignarAvatar(avatar) // Asignar el avatar al jugador
    }

    //console.log(jugadores)
    //console.log(jugadorId)

    res.end() // Terminar la respuesta
})    
 
// Endpoint para actualizar la posición del jugador
app.post("/avatar/:jugadorId/position", (req, res) => {
    const jugadorId = req.params.jugadorId // Obtener el id del jugador de los parámetros de la URL
    const x = req.body.x // Obtener la posición x del cuerpo de la petición
    const y = req.body.y // Obtener la posición y del cuerpo de la petición

    const jugadorIndex = jugadores.findIndex((jugador) => jugadorId === jugador.id ) // Buscar el índice del jugador en el array de jugadores

    if (jugadorIndex >= 0) { // Verificar si el jugador existe en el array de jugadores
        jugadores[jugadorIndex].actualizarPosicion(x, y) // Actualizar la posición del jugador
    }

    const enemigos = jugadores.filter((jugador) => jugadorId !== jugador.id) // Filtrar los jugadores que no son el jugador actual

    res.send({enemigos}) // Enviar la lista de enemigos como respuesta
})

app.post("/avatar/:jugadorId/ataques", (req, res) => {
    const jugadorId = req.params.jugadorId // Obtener el id del jugador de los parámetros de la URL
    const ataques = req.body.ataques // Obtener los ataques del cuerpo de la petición

    const jugadorIndex = jugadores.findIndex((jugador) => jugadorId === jugador.id ) // Buscar el índice del jugador en el array de jugadores

    if (jugadorIndex >= 0) { // Verificar si el jugador existe en el array de jugadores
        jugadores[jugadorIndex].asignarAtaques(ataques) // Asignar los ataques al jugador
    }


    res.send({enemigos}) // Enviar la lista de enemigos como respuesta
})
 
app.get("/avatar/:jugadorId/ataques", (req, res) => {
    const jugadorId = req.params.jugadorId // Obtener el id del jugador de los parámetros de la URL
    const jugador = jugadores.find((jugador) => jugador.id === jugadorId) // Buscar el jugador en el array de jugadores
    res.send({ataques: jugador.ataques}) // Enviar los ataques del jugador como respuesta
})


app.listen(8080, () => {
    console.log("servidor funcionando");
})

   