import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import '../public/css/App.css'
import Bookmark from './components/Bookmark'
import DateItem from './components/DateItem'

import Clock from './components/Clock'

function App() {
  const [count, setCount] = useState(0)


  useEffect(() => {

    const bookmarks = fetch("http://127.0.0.1:8000/bookmarks", {
                        method: 'GET'
                      })
                        .then(response => response.json())
                        .then(data => console.log(data))
  }, []);


  return (
    <>
      <Clock />
      <DateItem />
    </>
  )
}

export default App
