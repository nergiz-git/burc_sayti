import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Pages/Home'
import ZodiacDetails from './Pages/ZodiacDetails'
import Favorites from './pages/Favorites';
import CompatibilityTest from './pages/CompatibilityTest';
import FindYourZodiac from './pages/FindYourZodiac';
import Elements from './pages/Elements';
import ZodiacHistory from './pages/ZodiacHistory';
import ZodiacQuiz from './pages/ZodiacQuiz';
import Profile from './pages/Profile';
import Navbar from './Components/Navbar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
<Router>
  
</Router>

  return (
    <Router>
    <Navbar>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/elements' element={<Elements/>}/>
    <Route path='/zodiac/:id' element={<ZodiacDetails/>}/>
    <Route path='/favorites' element={<Favorites/>}/>
    <Route path='/compatibility' element={<CompatibilityTest/>} />
    <Route path='/find-zodiac' element={<FindYourZodiac/>}/>
    <Route path='/profile' element={<Profile/>}/>
    <Route path='/quiz' element={<ZodiacQuiz/>}/>
      <Route path="/history" element={<ZodiacHistory />} /> 
    </Routes>
    </Navbar>
    </Router>
  )
}

export default App
