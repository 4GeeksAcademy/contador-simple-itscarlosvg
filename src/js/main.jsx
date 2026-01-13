import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import SecondsCounter from './components/SecondsCounter'

let seconds = 0

const root = ReactDOM.createRoot(document.getElementById('root'))

setInterval(() => {
    seconds++

    root.render(
        <React.StrictMode>
            <SecondsCounter seconds={seconds} />
        </React.StrictMode>
    )
}, 1000)
