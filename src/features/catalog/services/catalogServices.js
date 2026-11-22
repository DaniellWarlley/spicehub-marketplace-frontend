import apiFetch from '../../../shared/api/apiFetch.js'

const catalogServices = {
    getCategories: async () => {
        const res = await apiFetch('categories')

        return res
    }
}

export default catalogServices