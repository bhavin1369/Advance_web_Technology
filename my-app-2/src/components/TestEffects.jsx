import React, { useEffect } from 'react'

const TestEffects = () => {
  const [count, setCount] = React.useState(0);
  const [double, setDouble] = React.useState(0);
  const handleClick = (e) => {
    setCount(count + 1);
  }

  useEffect(() => {
    setDouble(count * 2);

    return () => {
      // second
    }
  }, [count])

  return (
    <div style = {{align : 'center', margin : '20px', border : '2px solid black'}}>
      <center>
        <p>{count}</p>
        <p>{double}</p>
        <button onClick={handleClick}>Click Me</button>
      </center>
    </div>
  )
}

export default TestEffects