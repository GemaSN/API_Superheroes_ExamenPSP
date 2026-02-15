// Express - framework para crear el servidor
import express from 'express'

// CORS - permitir peticiones desde otros dominios
import cors from 'cors'

// FS - leer/escribir archivos
import fs from 'node:fs'

// Importar la clase JSON
import superheroes from './superheroes.json' with { type: 'json' }

// Impotar los métodos de validacion para POST y PATCH
import { validateSuperhero, validatePartialSuperhero } from './superheroes.mjs'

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
    const { name, alignment, minCombat } = req.query // req.query --> Consultar un valor en el request '?'
    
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

    // Filtrar por combate mínimo
    if (minCombat) {
        filteredHeroes = filteredHeroes.filter(
            hero => parseInt(hero.powerstats.combat) > parseInt(minCombat)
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
app.post('/superheroes', (req, res) => {
    const result = validateSuperhero(req.body)
    
    // Mensaje de error si la petición no se ha podido procesar
    if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    
    //Le pasamos la información del nuevo super heroe
    const newSuperhero = {
        // En caso de querer que el id fuera encriptado, deberiamos de poner lo siguiente
        // id: crypto.randomUUID(), <-- No tendriamos que añadir el ID a nuestro .mjs del ZOD
        ...result.data
    }
    
    superheroes.push(newSuperhero)

    // fs.writeFileSync --> Sobre escribe el fichero 'superheroes.json'
    // JSON.stringify --> Convierte valores de JavaScript a objetos Json
    // PARAMETROS DEL JSON.stringify:
    //      - superheroes: El objeto/array que quieres convertir a JSON
    //      - null: Es una función de reemplazo (replacer). Indica que no queremos filtrar nada, queremos TODO
    //              EJEMPLO SI NO FUERA NULL --> JSON.stringify(superheroes, ['name', 'id'], 2) <-- Solo incluir name e id
    //      - 2: Indentación (espacios para formato bonito). usa 2 espacios por nivel
    fs.writeFileSync('./superheroes.json', JSON.stringify(superheroes, null, 2))
    
    res.status(201).json(newSuperhero) // Mensaje de creacion exitosa
})

///////////////////////////// METODO PATCH /////////////////////////////
app.patch('/superheroes/:id', (req, res) => {
    const { id } = req.params // Le pasamos el id ya que será por lo que "filtremos" para actualizar
    const result = validatePartialSuperhero(req.body) // Valida los datos enviados en el body con Zod.
    
    // Mensaje de error si la petición no se ha podido procesar
    if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    
    // Busca la POSICIÓN del superhéroe en el array.
    const heroIndex = superheroes.findIndex(hero => hero.id === id)
    
    // Si no encuentra nada, devuelve -1 y si devuelve 
    if (heroIndex === -1) {
        return res.status(404).json({ error: 'Superhero not found' })
    }
    
    // Actualizar el superhéroe
    const updatedSuperhero = {
        ...superheroes[heroIndex], // copia TODOS los datos antiguos
        ...result.data // sobrescribe SOLO los campos nuevos
    }

    // Reemplaza el superhéroe antiguo con el actualizado
    superheroes[heroIndex] = updatedSuperhero
    fs.writeFileSync('./superheroes.json', JSON.stringify(superheroes, null, 2))
    
    res.json(updatedSuperhero)
})


///////////////////////////// METODO DELETE /////////////////////////////
app.delete('/superheroes/:id', (req, res) => {
    const { id } = req.params // Le pasamos el id ya que será por lo que "filtremos" para actualizar
    const heroIndex = superheroes.findIndex(hero => hero.id === id) // Busca la POSICIÓN del superhéroe en el array.
    
    // Si no encuentra nada, devuelve -1 y si devuelve 
    if (heroIndex === -1) {
        return res.status(404).json({ error: 'Superhero not found' })
    }
    
    // Elimina el superhéroe del array superheroes que está en la memoria RAM.
    const deletedSuperhero = superheroes.splice(heroIndex, 1)
    // Guarda el array modificado (sin el superhéroe eliminado) en el archivo físico del disco duro.
    fs.writeFileSync('./superheroes.json', JSON.stringify(superheroes, null, 2))
    
    res.json({ message: 'Superhero deleted', superhero: deletedSuperhero[0] })
})


/**
 * INICIAR EL SERVIDOR
 * Esto siempre se realiza para decirle en que puerto estamos escuchando
 * recordar ponerlo siempre al final.
 */ 
const PORT = 1234
app.listen(PORT, () => {
    console.log('Server listening on port ' + PORT)
})