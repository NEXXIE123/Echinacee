import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Background from './Background.jsx'
import Rectangle from './rectangle.jsx'
import Picture from './Picture.jsx'
import Spacebarre from './spacebar.jsx'
import Rectangle_plusieur from './rectangles_plusieur.jsx'

export default function Home(props) {
    return (
        <div>
            <Background />
            <Rectangle />
            <Picture />
            <Spacebarre />
            <Rectangle_plusieur />
    </div>
    )
}