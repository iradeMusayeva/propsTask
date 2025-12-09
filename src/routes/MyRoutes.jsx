import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Homa from "../pages/Homa"
import About from "../pages/About"
import Contact from "../pages/Contact"
import ProductDetails from "../pages/ProductDetails"
const MyRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<Homa />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/products/:id' element={<ProductDetails />} />
        </Routes>
    )
}

export default MyRoutes
