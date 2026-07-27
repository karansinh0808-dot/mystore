import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Header from './Header'
import Footer from './Footer'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import Contact from './Contact'
import Products from './Products'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from './Layout'
import Productsdetails from './Pr++++oductsdetails'
import Homepage from './Homepage'

let allRoutes = createBrowserRouter([

  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index:true,
        element:<Homepage/>,
      },
      {
         path:"Products",
         element:<Products/>
      },
      {
        path:"Products/:id",
        element:<Productsdetails/>
      },
      {
        path: 'Contact',
        element: <Contact />,
      },
    ]
  },



])

createRoot(document.getElementById('root')).render(
  <StrictMode> <RouterProvider router={allRoutes} ></RouterProvider></StrictMode>,
)
