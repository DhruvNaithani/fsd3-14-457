import React from 'react'
import {webseries}  from '../data'
import WebPost from './WebPost'

const Weblist = () => {
  return (
    <div>
      {webseries.map((item)=><WebPost {...item}/>)}
    </div>
  )
}

export default Weblist