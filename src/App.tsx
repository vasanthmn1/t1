import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import AOS from 'aos';
import 'aos/dist/aos.css';
function App() {
  const [count, setCount] = useState(0)
    useEffect(() => {
        AOS.init();
      }, [])
  return (
    <>
      <Navbar />
    </>
  )
}

export default App
