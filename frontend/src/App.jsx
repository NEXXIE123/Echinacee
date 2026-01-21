import React from 'react'
import page_principale from './page_accueil';

async function getApiData(cityName) {
    const response = await fetch(`/api/gov?cityname=${cityName}`);
    return await response.json();
}

export default function App() {
  return (
      <div>
          <input id="cityNameText" type="text" placeholder="City name" />
          <button onClick={() => getApiData(document.getElementById("cityNameText").value)}>Search</button>
      </div>
  )
}
