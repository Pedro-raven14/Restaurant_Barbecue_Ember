import { createBrowserRouter, RouterProvider, ScrollRestoration } from 'react-router-dom'

import Layout      from './components/Layout'
import Home        from './pages/Home'
import Menu        from './pages/Menu'
import Histoire    from './pages/Histoire'
import Galerie     from './pages/Galerie'
import Reservation from './pages/Reservation'
import NotFound    from './pages/NotFound'

/* Wrapper qui remet la page en haut à chaque navigation */
function AppLayout() {
  return (
    <>
      <ScrollRestoration />
      <Layout />
    </>
  )
}

const router = createBrowserRouter([
  {
    path:    '/',
    element: <AppLayout />,
    children: [
      { index: true,          element: <Home /> },
      { path: 'menu',         element: <Menu /> },
      { path: 'histoire',     element: <Histoire /> },
      { path: 'galerie',      element: <Galerie /> },
      { path: 'reservation',  element: <Reservation /> },
      /* Pages légales légères — on redirige vers l'accueil pour l'instant */
      { path: 'mentions-legales', element: <NotFound /> },
      { path: 'confidentialite',  element: <NotFound /> },
      { path: 'cookies',          element: <NotFound /> },
      /* Catch-all */
      { path: '*',            element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
