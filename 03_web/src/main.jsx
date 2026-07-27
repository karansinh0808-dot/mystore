import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.css" 
import "bootstrap/dist/js/bootstrap.bundle.js"
import Header from './Header'
import Footer from './Footer'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Productsdetails from './Productsdetails'
import Homepage from './Homepage'
import Product from './Product'
import Contact from './Contact'
import Cart from './Cart'
import App from './App'

let allRoutes = createBrowserRouter([

  {
    path: "/",
    element: <App />,
    children: [
      {
        index:true,
        element:<Homepage/>,
      },
      {
        path: "Product",
        element: <Product/>,
      },
      {
        path: "Product/:id",
        element: <Productsdetails  />
      },
      {
        path:'Contact',
        element:<Contact/>,
      },
      {
        path:'Cart',
        element:<Cart/>
      }
    
    ]
  },



])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={allRoutes} ></RouterProvider>
  </StrictMode>,
)
