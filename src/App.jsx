import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Histoire from './pages/Histoire'
import Reservation from './pages/Reservation'
import Mentions from './pages/Mentions'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'menu', element: <Menu /> },
      { path: 'histoire', element: <Histoire /> },
      { path: 'galerie', element: <Navigate to="/histoire" replace /> },
      { path: 'reservation', element: <Reservation /> },
      { path: 'mentions-legales', element: <Mentions /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
