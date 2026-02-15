// Zod - validar datos
import z from 'zod'

const superheroeSchema = z.object({
    name: z.string({
        invalid_type_error: 'Superhero name must be a string'
    })
})