import React from 'react'
import page_principale from './Home';
import Home from './Home';

async function getApiData(cityName) {
    const response = await fetch(`/api/gov?cityname=${cityName}`);
    return await response.json();
}

export default function App() {
  return (
      <div>
        <Home/>
      </div>
  )
}
