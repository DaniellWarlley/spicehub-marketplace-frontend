import apiFetch from '../../../shared/api/apiFetch.js'
import getCookie from '../../../shared/utils/getCookie.js'

const catalogManegementService = {
    newCategory: async (data) => {
        let csrfToken = getCookie("XSRF-TOKEN")

        if(!csrfToken){
            try{
                await apiFetch("auth/csrf")
                csrfToken = getCookie("XSRF-TOKEN")
            }catch{
                throw new Error("Não foi possível obter o token CSRF.")
            }
        }

        

        const res = await apiFetch('categories', {
            method: 'POST',
            body: data,
            authenticated: true,
            headers: {
                "X-XSRF-TOKEN": csrfToken,
            },
        })

        return res
    }
}

export default catalogManegementService