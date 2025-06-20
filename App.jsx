import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from './components/Header'

import Footer from './components/Footer'
import Movie from './pages/Movie'


const App = () => {
  return (
<BrowserRouter>
<Header />
<Routes>

  <Route path="/Movie" element={<Movie />} />
  </Routes>
  <Footer /></BrowserRouter>
  )
}

export default App