import React from 'react'

const ClickEvent = () => {
    let handleSubmit=e=>{
        e.preventDefault()
        console.log("submitted");
    }
  return (
    <div>
        <form onClick={handleSubmit}>
        <input type="text"/>
        <input type="text"/>
        <input type="submit"/>
        </form>
    </div>
  )
}

export default ClickEvent;