import apiFetch from '../../../shared/api/apiFetch.js'
import getCsrfToken from '../../../shared/api/getCsrfToken.js'

const catalogManagementService = {
    newCategory: async (data) => {
        const csrfToken = await getCsrfToken()

        const res = await apiFetch('categories', {
            method: 'POST',
            body: data,
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken,
            },
        })

        return res
    },
    newProduct: async({ name, description, categoryId }) => {
        const csrfToken = await getCsrfToken()

        const res = apiFetch('products', {
            method: 'POST',
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken
            },
            body: {
                name,
                description,
                categoryId
            }
        })

        return res;
    },
    uploadProductImage: async (productId, image) => {
        const csrfToken = await getCsrfToken()

        const formData = new FormData()

        formData.append('image', image)

        const res = apiFetch(`products/${productId}/image`, {
            method: 'PUT',
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken
            },
            body: formData
        })

        return res
    },
    archiveProduct: async (productId) => {
        const csrfToken = await getCsrfToken()

        const res = apiFetch(`products/${productId}/archive`, {
            method: 'PATCH',
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken
            },
        })

        return res
    },
    deactivateCategory: async (categoryId) => {
        const csrfToken = await getCsrfToken()

        const res = apiFetch(`categories/${categoryId}/deactivate`, {
            method: 'PATCH',
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken
            },
        })

        return res
    }
}

export default catalogManagementService