import React from 'react';

function Playlist(props) {

    return (
        <div>
            Listen to your playlist <a href={props.location.state.url}>here!</a>      
        </div>
    );
}

export default Playlist;
