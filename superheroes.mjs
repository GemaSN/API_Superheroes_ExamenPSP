// Zod - validar datos
import z from 'zod'

const superheroSchema = z.object({
    id: z.string({
        required_error: 'Superhero id is required.'
    }),
    name: z.string({
        invalid_type_error: 'Superhero name must be a string',
        required_error: 'Superhero name is required.'
    }),
    powerstats: z.object({
        intelligence: z.string(),
        strength: z.string(),
        speed: z.string(),
        durability: z.string(),
        power: z.string(),
        combat: z.string()
    }),
    'full-name': z.string(),
    alignment: z.enum(['good', 'bad', 'neutral'], {
        required_error: 'Alignment is required.',
        invalid_type_error: 'Alignment must be good, bad or neutral'
    }),
    gender: z.enum(['Male', 'Female', 'Other']),
    race: z.string(),
    height: z.string(),
    weight: z.string(),
    'eye-color': z.string(),
    'hair-color': z.string(),
    image: z.string().url({
        message: 'Image must be a valid URL'
    })
})

// PARA MÉTODO POST
export function validateSuperhero(input) {
    return superheroSchema.safeParse(input)
}

// PARA MÉTODO PATCH
export function validatePartialSuperhero(input) {
    return superheroSchema.partial().safeParse(input)
}