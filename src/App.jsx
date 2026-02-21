import React, { useState } from 'react'
import'./App.css'
const API_KEY = '0fc4b3d0f7526e692e69f304b0559e9d'
export default function App() {
  const[city,setCity]=useState("");
  const[weather,setWeather]=useState(null);
  const[error,setError]=useState("");
  const getWeather= async(e)=>{
    if(!city){
      setError("Please enter a city name");
    return;
    } 
    try{
      setError("");
      const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      if(!response.ok){
        throw new Error("City not found");
      }
      const data= await response.json();
      setWeather(data);
    }catch(err){
      setError(err.message);
      setWeather(null);
    }
  };
    return (
      <div className='app'>
        <div className='headder'>
        <h1>Wheather App</h1></div>
        <div className='section'>
          <div className="search">
            <input type="text" placeholder='Enter city name' value={city} onChange={(e)=>setCity(e.target.value)}/>
            <button type='submit' placeholder="Submit" onClick={getWeather}>abcd</button>
          </div>
          {error && <p className='error'>{error}</p>}
          {weather &&(
            <div className="weather-card">
              <h2>{weather.name}</h2>
              <p>Temperature: {weather.main.temp}C</p>
              <p>Description: {weather.weather[0].description}</p>
              <p>Humidity: {weather.main.humidity}m</p>
        </div>
          )}
        </div>
        <div className='footer'> 
          <p>Copyright-@ sruthi karanam</p>
        </div>
      </div>
    )
  }