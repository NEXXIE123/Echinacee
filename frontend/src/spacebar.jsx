import React from 'react'
import page_principale from './Home';
import Home from './Home';
import './spacebar.css'

export default function Spacebarre({props}) {
  return (
    <div className="card">
      <h2 className="title">Ma barre centrée</h2>
      <p className="description">
        Voici quelques mots à afficher dans la barre. Tu peux écrire tout ce que tu veux ici.
      </p>
      <div className="bottom">
        <div className="infos">Info 1</div>
        <div className="infos">Info 2</div>
        <button className="pdf">Télécharger</button>
      </div>
    </div>
  );
}

