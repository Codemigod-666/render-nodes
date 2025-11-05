import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NetworkGraph from '../components/nodes'
import data from "../data/data.json"
import data2 from "../data/data2.json"
import NetworkGraph2 from '../components/nodes2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NetworkGraph data={data} />

      <NetworkGraph2 data={data2} />
    </>
  )
}

export default App
