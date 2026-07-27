import React, { useState } from 'react'

export default function Count() {

    let [count, setCount] = useState(0)

    return (
        <>
            <h4>{count}</h4>
            <button onClick={() => setCount(count++)}>+BUTTON</button>
            <button onClick={() => setCount(count--)}>-BUTTON</button>
            <button onClick={() => setCount(0)}>RESET BUTTON</button>
        </>
    )
}




