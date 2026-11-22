import { create } from "zustand"

const useAuthStore = create((set) => ({
    acessToken: null,
    expiresAt: null,
    user: null,

    setSession: ({ accessToken, expiresAt, user }) => {
        set({
            accessToken,
            expiresAt,
            user
        })
    },

    clearSession: () => {
        set({
            accessToken: null,
            expiresAt: null,
            user: null,
        })
    }
}))

export default useAuthStore