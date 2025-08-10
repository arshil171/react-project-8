import React, { useState } from 'react'
import Todolist from './component/todolist'

const App = () => {

  const [data, setData] = useState({ title: " ", img: "", price: "" })

  function handleAdd(){
     
  }

  return (
    <div>
      <Todolist />
    </div>
  )
}

export default App