import { useEffect, useState } from 'react'
import '../../public/css/app.css'

import Bookmark from '../components/bookmarks/Bookmark'
import DateItem from '../components/time/DateItem'

import Clock from '../components/time/Clock'

function App() {

  return (
    <>
      <section className="app--wrapper">
        <header className="app--heading">
          {/** Weather widget */}
          {/** Settings widget */}
        </header>
        

        <Clock />
        <DateItem />
      </section>

    </>
  )
}

export default App
