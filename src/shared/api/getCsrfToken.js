import apiFetch from "./apiFetch"
import getCookie from "../utils/getCookie"

export default async function getCsrfToken() {
    let csrfToken = getCookie("XSRF-TOKEN")

    if (!csrfToken) {
        await apiFetch("auth/csrf")
        csrfToken = getCookie("XSRF-TOKEN")
    }

    if (!csrfToken) {
        throw new Error("Não foi possível obter o token CSRF")
    }

    return csrfToken
}