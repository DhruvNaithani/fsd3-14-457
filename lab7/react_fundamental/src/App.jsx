import React from 'react'
import BookList from './components/BookList'
import Weblist from './components/Weblist'
import Btn from './components/Btn'
import Btndec from './components/Btndec'
import Products from './components/Products'


import { useState } from 'react'
import { use } from 'react'
import Products19 from './components/Products19'
import Login from './components/login'
import Login19 from './components/Login19'

const App = () => {
  const [counter,setcounter] = useState(0);
        function handleIncrement(){
          const c=counter+1;
          setcounter(c);
          console.log("counter:",c);
      
        }
        function handleDecrement(){
        const c=Math.max(0, counter - 1);
        setcounter(c);
        console.log("counter:",c);
    
      }
  return (
    <div>
      {/* <h1>hello world</h1>
      <h3>{counter}</h3>
      <Btn onIncrement={handleIncrement} />
      <Btndec onDecrement={handleDecrement} /> */}
      <Login19/>
    </div>
  )
}

export default App


