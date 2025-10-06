import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import MyApp from './MyApp'
import Register from './Register'
import Products from './Products'
import Profile from './Profile'
import ProductDetails from './ProductDetails'
import Orders from './Orders'
import Carts from './Carts'
import Dashboard from './Dashboard'
import Addprod from './Addprod'
import Allprod from './Allprod'
import Login from './login'



const MyRoutes = () => {
    return (
        <>
        
            <MyApp/>
            
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/products' element={<Products/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/proddetails' element={<ProductDetails/>}/>
                <Route path='/profile' element={<Profile/>}/>
                <Route path='/order' element={<Orders/>}/>
                <Route path='/cart' element={<Carts/>}/>
                <Route path='/dash' element={<Dashboard/>}/>
                <Route path='/add' element={<Addprod/>}/>
                <Route path='/all' element={<Allprod/>}/>
                <Route path='/login' element={<Login/>}/>
            </Routes>
        </>
    )
}

export default MyRoutes