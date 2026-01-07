import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './home'
import Addtask from './addtask'
import Showtask from './showtask'

const App = () => {
  return (
    <>

    <Router>
      <Home/>
      <Routes>
        <Route path='/' element={<Home/>}  />
        <Route path='/addtask' element={<Addtask/>}  />
        <Route path='/showtask' element={<Showtask/>}  />
      </Routes>
    </Router>

    </>
  )
}

export default App
