import React from 'react';

const Playlist = ({ location }) => (
  <div>
    Listen to your playlist
    {' '}
    <a href={location.state.url}>here!</a>
  </div>
);

export default Playlist;
