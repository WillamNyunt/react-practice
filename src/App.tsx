import { useState } from 'react'
import './App.css'
import ShoppingCart from './components/Features/Shopping Cart/ShoppingCart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <ShoppingCart/>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
