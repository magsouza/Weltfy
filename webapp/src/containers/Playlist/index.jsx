import React from 'react';

function Playlist(props) {

    return (
        <div>
            <a href={props.location.state.url}>Veja a playlist aqui</a>      
        </div>
    );
}

export default Playlist;
