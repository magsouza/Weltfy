import React, { useState } from 'react';
import { Redirect } from 'react-router-dom';
import './index.css';
import { FormControl, NativeSelect, FormHelperText, Button, makeStyles } from '@material-ui/core';
import countries from '../../assets/jsons/spotify_countries.json';

const useStyles = makeStyles((theme) => ({
  button: {
    marginLeft: theme.spacing(3),
  },
}));

const Selection = () => {
  const classes = useStyles();
  const code = localStorage.getItem('code');

  const [country, setCountry] = useState('');
  const [playlistUrl, setPlaylistUrl] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    fetch('http://localhost:5000/playlist', {
      method: 'POST',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        country,
        code,
      }),
    }).then((response) => response.json()).then((data) => {
      setPlaylistUrl(data.url);
      setIsDone(true);
    });
  };

  if (isDone) {
    return (
      <Redirect to={{
        pathname: '/playlist',
        state: { url: playlistUrl },
      }}
      />
    );
  }

  return (
    <div>
      {loading
        ? (
          <div className="lds-ripple">
            <div />
            <div />
          </div>
        )
        : (
          <form onSubmit={handleSubmit}>
            <FormControl>
              <NativeSelect
                value={country}
                name="country"
                onChange={(event) => setCountry(event.target.value)}
              >
                <option value="" disabled>
                  Now, select a country :)
                </option>
                {countries.countries.map((c) => <option key={c.toString()} value={c}>{c}</option>)}
              </NativeSelect>
              <FormHelperText>Country</FormHelperText>
            </FormControl>
            <Button className={classes.button} type="submit" variant="outlined">Go</Button>
          </form>
        )}
    </div>
  );
};

export default Selection;
