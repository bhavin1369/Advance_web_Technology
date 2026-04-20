import React from 'react'
import Ctwo from './Ctwo'
import Cthree from './Cthree'

const Cone = () => {
    const uname = "RAJU THE DON";
    return (
        <div>
            welcome {uname}
            <div style={{display: 'inline-block', margin: '10px', border: '2px solid black'}}>
                <Ctwo unm = {uname}/>
                <Cthree/>
            </div>
        </div>
    )
}
export default Cone