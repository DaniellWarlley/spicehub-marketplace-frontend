import { createBrowserRouter } from "react-router-dom"
import Auth from "../../../features/auth/Auth"
import Login from "../../../features/auth/pages/Login"
import Register from "../../../features/auth/pages/Register"
import EmailVerify from "../../../features/auth/pages/EmailVerify"
import ResetPassword from "../../../features/auth/pages/ResetPassword"
import CatalogPage from "../../../features/catalog/CatalogPage"
import CatalogManagement from "../../../features/catalogManagement/CatalogManegement"

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Auth/>,
        children: [
            {
                element: <Login/>,
                index: true
            },
            {
                element: <Register/>,
                path: 'register'
            },
            {
                element: <EmailVerify/>,
                path: 'verificarEmail'
            },
            {
                element: <ResetPassword/>,
                path: 'recuperarSenha'
            }
        ]
    },
    {
        path: '/catalogo',
        element: <CatalogPage/>,
    },
    {
        path: '/adimin/gerenciarCatalogo',
        element: <CatalogManagement/>
    }
])