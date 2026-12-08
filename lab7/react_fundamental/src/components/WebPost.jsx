import React from 'react'

const WebPost = (args) => {
  return (
    <div>
      <h1>{args.title}</h1>
      <h2>{args.season}</h2>
      <h2>{args.genre}</h2>
      <h2>{args.platform}</h2>
      <h3>{args.releaseYear}</h3>
      <h3>{args.rating}</h3>
      <img src={args.img} alt="img" />
    </div>
  )
}
export default WebPost
