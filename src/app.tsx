import { useState } from "react"
import Recipe from "./components/recipe"
import './style.css' 

function app() {
    const [show, setShow] = useState(false)

    return (
        <div className="container">
            <h1>Simple Chowmin App</h1>
            <button onClick={() => setShow(true)}>
                Make Chowmin
            </button>
            {show && <Recipe dishName="Chowmin" />}
        </div>
    )
}

export default app