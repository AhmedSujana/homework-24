import React from 'react'

const Button = ({btnText, className}) => {
  return (
    <button className={`bg-[#f31738] py-4 px-5 rounded-xl text-white uppercase ${className} `}>{btnText}</button>
  )
}

export default Button