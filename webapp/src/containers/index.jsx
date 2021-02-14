import React from 'react';
import { Route, Switch, withRouter } from 'react-router-dom';
import Typography from '@material-ui/core/Typography';
import logo from '../assets/imgs/spotify_logo.png';
import './App.css';
import Login from './Login';
import Selection from './Selection';
import Playlist from './Playlist';
import Redirecting from './Redirecting';

const App = () => {
  const desc = 'Weltfy is an app where you can find the most played songs from a selected country by local artists only. Log in Spotify in the button bellow, choose one country and then enjoy the trending local songs from there! :)';

  return (
    <div className="App">
      <header className="App-header">
        <img className="App-logo" src={logo} alt="logo" />
        <Typography variant="h2" className="title">W e l t f y</Typography>
        <Typography variant="body1" className="description">{desc}</Typography>
      </header>

      <Switch>
        <Route path="/playlist" component={Playlist} />
        <Route path="/selection" component={Selection} />
        <Route path="/redirect" component={Redirecting} />
        <Route exact path="/" component={Login} />
      </Switch>
    </div>
  );
};

export default withRouter(App);
