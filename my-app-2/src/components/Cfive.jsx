import React, { useContext } from 'react'

const Cfive = ({}) => {
  const uname=useContext(useContext)
  return (
    <div style={{margin: '10px', border: '2px solid black'}}>
        Cfive Hi {uname}
    </div>
  )
}

export default Cfive