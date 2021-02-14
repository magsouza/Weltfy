import React from 'react';
import queryString from 'query-string';
import { Redirect } from 'react-router-dom';

const Redirecting = ({ location }) => {
  const { code } = queryString.parse(location.search);
  localStorage.setItem('code', code);

  return (
    <Redirect to="/selection" />
  );
};

export default Redirecting;
