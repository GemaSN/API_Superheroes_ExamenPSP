// Express - framework para crear el servidor
import express from 'express'

// CORS - permitir peticiones desde otros dominios
import cors from 'cors'

// Crypto - generar IDs únicos (UUID)
import crypto from 'node:crypto'

// FS - leer/escribir archivos
import fs from 'node:fs'

// Importar la clase JSON
import superheroes from './superheroes.json' with { type: 'json' }

/**
 * Creamos una aplicación de Express
 */ 

// Le damos a app el valor de express
const app = express()

// Le decimos que queremos que saque la info del fichero express.json
// que hemos obtenido del comando 'npm i express -E'
app.use(express.json()) 

// Le decimos que queremos usar el paquete cors() que sirve para permitir peticiones a la API
// lo activamos con el comando 'npm i cors'
app.use(cors())


/**
 * Vamos con los ENDPOINTS
 * Hay que recordar que hay que poner siempre primero la rutas mas específicas
 * 
 *      Tenemos 5 tipos de "llamadas"
 *          - Get --> Para obtener un recurso
 *          - Post --> Crear un nuevo recurso
 *          - Put --> Actualizar totalmente un recurso.
 *          - Patch -->  Actualizar parcialmente un recurso.
 *          - Delete --> Eliminar un recurso
 */


///////////////////////////// METODO GET /////////////////////////////

// Recuperar todos los superheroes con o sin filtros
//      ¿Porque lo hacemos así? --> Porque no podemos tener la misma llamada a la API
//      por lo tanto usamos 'if' para añadir condiciones de filtrado  
app.get('/superheroes', (req, res) => {
    const { name, alignment } = req.query // req.query --> Consultar un valor en el request '?'
    
    let filteredHeroes = superheroes
    
    // Filtro por nombre
    if (name) {
        filteredHeroes = filteredHeroes.filter(
            hero => hero.name.toLowerCase() === name.toLowerCase()
        )
    }
    
    // Filtro por alignment
    if (alignment) {
        filteredHeroes = filteredHeroes.filter(
            hero => hero.alignment.toLowerCase() === alignment.toLowerCase()
        )
    }
    
    res.json(filteredHeroes)
})

// Obtener un superheroe por su id
app.get('/superhero/:id', (req, res) => {
    const {id} = req.params // req.params --> Consultar parametro '/'

    // Le pasamos un 'filtro' para que nos encuente un heroe por su id
    const hero = superheroes.find(hero => hero.id === id)

    if(hero){
        return res.json(hero)
    }    
    else {
        res.status(404).json({ error: 'Hero not found with id:' + id})
    }
})


///////////////////////////// METODO POST /////////////////////////////
app.post('/heroes', (req, res) => {
    const result = validateHeros(req.body)

    if(!result.success) {
        return res.status(400).json({error: JSON.parse(result.error.message)})
    }

    const newHero = {
        id: crypto.randomUUID(),
        ...result.data
    }

    superheroes.push(newHero)
    fs.writeFileSync('./superheroes.json', JSON.stringify(superheroes, null, 2))
    res.status(201).json(newHero)
})


// Esto siempre se realiza para decirle en que puerto estamos escuchando
// recordar ponerlo siempre al final.
const PORT = 1234
app.listen(PORT, () => {
    console.log('Server listening on port ' + PORT)
})