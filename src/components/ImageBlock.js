import React from 'react'
import '../styles/ImageBlock.css'

export default function ImageBlock(props) {
  return (
    <div className={`image-block ${props.img ? "has-image" : "no-image"}`}>
      {props.img &&(
        <div className='image-container '>
          <img src={props.img} alt="Retina"/>
        </div>
      )}
      <button className="image-upload-btn">Uplaod retina image</button>
    </div>
  )
}
