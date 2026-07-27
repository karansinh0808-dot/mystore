import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header';


function App() {
  const [cart, setCart] = useState([]);
  return (
    <>

      <Header cart={cart} />
      <Outlet context={{ cart, setCart }} />
    </>

  )
}

export default App