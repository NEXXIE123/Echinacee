import React from 'react'

async function getApiData(cityName) {
    const response = await fetch(`http://localhost:3000/api/gov?cityname=${cityName}`);
    return await response.json();
}

export default function App() {
  return (
      <div>
          <input type="text" placeholder="City name" />
          <button onClick={() => getApiData()}>Search</button>
      </div>
  )
}
