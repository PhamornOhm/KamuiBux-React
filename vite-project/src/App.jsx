import { useState } from 'react'

import Navbar from './component/Navbar'
import './App.css'
import Header from './component/Header'
import Clients from './component/Clients'
import Community from './component/Community'
import Pixelgrade from './component/Pixelgrade'
import Stat from './component/Stat'
import How from './component/How'
import Article from './component/Article'
import Footer from './component/Footer'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Header/>
      <Clients/>
      <Community/>
      <Pixelgrade/>
       <Stat/>
        <How/>
         <Article/>
          <Footer/>
    </>
  )
}

export default App
