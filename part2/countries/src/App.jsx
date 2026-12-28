import axios from 'axios'
import { useEffect, useState } from 'react'

function Results({searchValue, filtered, handleClick, selectedCountry}) {
  if (selectedCountry !== null) {
    return (
      <div>
        <SingleCountry key={selectedCountry.cca2} country={selectedCountry}/>
      </div>
    )
  }
  else if (filtered.length == 1) {
    return (
      <div>
        <SingleCountry key={filtered[0].cca2} country={filtered[0]}/>
      </div>
    )
  }
  else if (filtered.length <= 10) {
    return (
      <div>
        {filtered.map(country =>
          <p key={country.cca2}>{country.name.common}
            <button onClick={() => handleClick(country)}>Show</button>
          </p> )}
      </div>
    )
  }
  else if (!searchValue){
    return null
  }
  else {
    return (
      <div>
        Too many matches, specify another filter
      </div>
    )
  }
}

function SingleCountry({country}) {
    const [weather, setWeather] = useState(null)
    const languages = Object.values(country.languages || {})
    const api_key = import.meta.env.VITE_SOME_KEY

    useEffect(() =>{
      if (!country.capitalInfo.latlng) return

      const [lat, lon] = country.capitalInfo.latlng
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=en&appid=${api_key}`

      axios.get(url)
      .then(response => {setWeather(response.data)})
    }, [country])

    return(
      <div>
        <h1>{country.name.common}</h1>
        Capital {country.capital}<br/>
        Area {country.area}
        <h2>Languages</h2>
        <ul>
          {languages.map(lang => <li key={lang}>{lang}</li>)}
        </ul>
        <img src={country.flags.png} alt={country.flags.alt} />
        <Weather country={country} weather={weather} />
      </div>
    )
}

function Weather({country, weather}) {
  if (weather) {
    return(
    <div>
      <h2>Weather in {country.capital}</h2>
      <p>Temperature: {weather.main.temp} Celsius</p>
      <img
        src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
        alt={weather.weather[0].description}
      />
      <p>Wind {weather.wind.speed} m/s</p>
    </div>
    )
  }
  return null
}

function App() {
  const [searchValue, setSearchValue] = useState('')
  const [countries, setCountries] = useState([])
  const url = 'https://studies.cs.helsinki.fi/restcountries/api/all'
  const filtered = countries.filter(country => country.name.common.toLowerCase().includes(searchValue.toLowerCase()))
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    axios.get(url)
    .then(response => response.data)
    .then(initialCountries => setCountries(initialCountries))
  }, [])

  

  const handleSearch = (e) => {
    const newSearch = e.target.value
    setSearchValue(newSearch)
    setSelectedCountry(null)
  }

  const handleClick = (country) => {
    setSelectedCountry(country)
  }

  return (
    <div>
        find countries
        <input value={searchValue} onChange={handleSearch}/>
        <Results
          filtered={filtered}
          searchValue={searchValue}
          handleClick={handleClick}
          selectedCountry={selectedCountry}
        />
    </div>
  )
}

export default App
