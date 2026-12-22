import useAuthStore from "../../features/auth/store/useAuthStore"

export default async function apiFetch(
    endPoint,
    {
        method = "GET",
        headers = {},
        body,
        authenticated = false,
    } = {}
) {
    const accessToken = useAuthStore.getState().accessToken
    const isFormData = body instanceof FormData

    const response = await fetch(`http://localhost:8080/${endPoint}`, {
        method,
        headers: {
            ...(!isFormData && body !==  undefined && {
                "Content-Type": "application/json",
            }),
            ...(authenticated && accessToken && {
                Authorization: `Bearer ${accessToken}`,
            }),
            ...headers,
        },
        credentials: "include",
        ...(body !== undefined && method !== "GET" && {
            body: isFormData ? body : JSON.stringify(body)
        }),
    })

    if (!response.ok) {
        const error = new Error("Erro na requisição")
        error.status = response.status
        error.body = await response.json().catch(() => null)

        throw error
    }

    const text = await response.text()

    return text ? JSON.parse(text) : null
}