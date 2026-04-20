import MyData from "./components/MyData"
import { useState } from "react"

function App() {
const [items, setItems] = useState([])
  return (
    <>
    <MyData items={items} setItems={setItems} />
    <br/>total items : {items.length}<br/>
    </>
  )
}

export default App
