import React from 'react'

const MyData = ({items, setItems}) => {
  const [Imp,setImp] = React.useState("")
  const handleAdd = () => {
    // add new items into items
    setItems(items=>[...items, Imp])
    setImp("")
  }
  return (

    <div>
      <br/>
      <input 
          type='text'
          value={Imp}
          onChange={(e)=> setImp(e.target.value)}/>
          <button onClick={handleAdd}>Add Item</button>
      <br/>
        MyData 
       {items.length > 0 && 
        <p>
         Items are {
            items.map(item => (<p key={item}>{item}</p>))
        }
        </p>}
    </div>
  )} 
export default MyData
