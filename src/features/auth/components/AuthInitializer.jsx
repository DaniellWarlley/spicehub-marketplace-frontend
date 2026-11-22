import { useEffect, useState } from "react"
import restoreSession from '../services/restoreSession.js'
import Loading from '../../../shared/components/Loading.jsx'

export default function AuthInitializer({ children }){
    const [status, setStatus] = useState("loading")

    useEffect(() => {
        let active = true

        restoreSession().then(() => {
            if (active) {
                setStatus("ready")
            }
        }).catch(() => {
            if (active) {
                setStatus("error")
            }
        })

        return () => {
            active = false
        }
    }, [])

    if (status == "loading") {
        return (
            <Loading/>
        )
    }

    return children
}