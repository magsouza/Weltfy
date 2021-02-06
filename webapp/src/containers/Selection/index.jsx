import React, { useState } from 'react';
import { Redirect } from 'react-router-dom';
import './index.css'
import countries from '../../assets/jsons/spotify_countries.json'

function Selection() {
    
    const code = localStorage.getItem('code')

    const [country, setCountry] = useState('')
    const [playlistUrl, setPlaylistUrl] = useState('')
    const [isDone, setIsDone] = useState(false)
    const [loading, setLoading] = useState(false)
    
    function handleSubmit(event) {
        event.preventDefault()
        setLoading(true)

        fetch('http://localhost:5000/playlist', {
            method:'POST',
            cache:'no-cache',
            headers:{
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                'country': country,
                'code': code
            })
        }).then(response => response.json()).then(data => {
            setPlaylistUrl(data.url)
            setIsDone(true)
        })
    }

    if (isDone) {
        return (
            <Redirect to={{
                    pathname: "/playlist",
                    state: { url: playlistUrl }
            }}
            />
        )
    }

    return (
        <div>
            {loading ?
                (<div class="lds-ripple"><div></div><div></div></div>) :
                (<form onSubmit={handleSubmit}>
                    <label>
                        Select the country:
                        <select value={country} onChange={event => setCountry(event.target.value)}>
                            {countries['countries'].map((country, index) => {
                                return <option key={country.toString()} value={country}>{country}</option>
                            })}
                        </select>
                    </label>
                    <input type="submit" value="Go!" />
                </form>)}
        </div>
    );
}

export default Selection;
