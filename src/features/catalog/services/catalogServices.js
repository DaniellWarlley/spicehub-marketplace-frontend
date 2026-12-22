import apiFetch from '../../../shared/api/apiFetch.js'

const catalogServices = {
    getCategories: async () => {
        const res = await apiFetch('categories')

        return res
    },
    getProducts: async (page = 0, size = 20) => {
        const params = new URLSearchParams()

        params.append('page', page)
        params.append('size', size)

        const res = await apiFetch(`products?${params.toString()}`)

        return res
    }
}

export default catalogServices