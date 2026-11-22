import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createGlobalStyle } from 'styled-components'
import { RouterProvider } from 'react-router-dom'
import {router} from './app/providers/router/routerProvider.jsx'
import { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from "@tanstack/react-query"
import AuthInitializer from './features/auth/components/AuthInitializer.jsx'

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "Georgian";
    src: url("/fontes/Noto_Sans_Georgian/static/NotoSansGeorgian-Medium.ttf") format("truetype");
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: "Inter";
    src: url("/fontes/Inter/static/Inter_18pt-Medium.ttf") format("truetype");
    font-weight: 400;
    font-style: normal;
  }
  *{
    margin: 0;
    padding: 0;
  }
  h1,h4, thead{
    font-family: "Poppins", sans-serif;
  }
  p,label, span, tbody {
    font-family: "Inter", sans-serif;
  }
    
`
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false
    }
  }
})
createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <GlobalStyle/>
      <AuthInitializer>
        <RouterProvider router={router}/>
      </AuthInitializer>
    </StrictMode>
  </QueryClientProvider>
)
