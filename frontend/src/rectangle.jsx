import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './rectangle.css'

export default function Rectangle({props}) {
  
    return (
        <div className='rectangle'>
        ÉCHINACÉE est un site web qui permet de consulter les différents types de pollution selon la commune française sélectionnée.
        Grâce à une carte interactive, l’utilisateur peut visualiser simplement la pollution de l’air, de l’eau et des sols, avec des indicateurs clairs et compréhensibles.
        L’objectif d’ÉCHINACÉE est de prendre l’information environnementale accessible à tous, en quelques clics.

        </div>
    )
}