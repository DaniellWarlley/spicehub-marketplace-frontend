import z from "zod"

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const ACCEPTED_IMAGE_TYPES = [
    'image/png',
    'image/jpeg',
    'image/webp'
]

const productSchema = z.object({
    name: z.string().trim().min(1, 'Nome muito curto').max(150, 'Nome muito longo'),
    categoryId: z.string().uuid('Selecione uma categoria válida'),
    description: z.string().trim().optional(),
    image: z.instanceof(File, {
        message: 'Selecione uma imagem'
    }).refine(
        file => file.size <= MAX_IMAGE_SIZE,
        'A imagem deve possuir no máximo 5 MB'
    ).refine(
        file => ACCEPTED_IMAGE_TYPES.includes(file.type),
        'Formato da imagem inválido'
    ).nullable()
})

export default productSchema