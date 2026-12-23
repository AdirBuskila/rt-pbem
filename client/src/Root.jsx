import { useState } from 'react'
import App from './App'
import HomeScreen from './components/HomeScreen'

export default function Root() {
  const [entered, setEntered] = useState(false)
  return entered ? <App /> : <HomeScreen onEnter={() => setEntered(true)} />
}
