import React from 'react';
import queryString from 'query-string';
import { Redirect } from 'react-router-dom';

function Redirecting(props) {
    
    const code = queryString.parse(props.location.search).code
    localStorage.setItem("code", code)
    
    return(
        <Redirect to="/selection" />
    );
}

export default Redirecting;