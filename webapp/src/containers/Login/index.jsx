import React from 'react';
import Button from '@material-ui/core/Button';
import { clientId, redirectUri, scopes } from '../../utils/config';

const Login = () => {
  const responseType = 'code';
  const scope = scopes.join(' ');

  const host = 'accounts.spotify.com';
  let path = 'authorize/?';
  path += `client_id=${clientId}&`;
  path += `response_type=${responseType}&`;
  path += `redirect_uri=${redirectUri}&`;
  path += `scope=${scope}&`;
  path += `show_dialog=${true}`;

  const uri = `https://${host}/${path}`;

  return (
    <div>
      <Button variant="outlined" href={uri} disableElevation>login here</Button>
    </div>
  );
};

export default Login;
