from app import app
from flask import request, session

import utils.spotify_services as sp
from utils.date_handler import get_3weeks
from utils.csv_gen import generate_csv

@app.route('/playlist', methods=['GET', 'POST'])
def playlist():
    query = request.get_json()
    country = query['country']
    code = query['code']

    if 'auth_header' not in session:
        sp.authorize(code)

    auth_header = session['auth_header']
    interval = get_3weeks()
    tracklist = generate_csv(interval, country)
    playlist_id = sp.create_playlist(auth_header, country)  # create the playlist
    sp.fill_playlist(tracklist, playlist_id, auth_header)  # fill the playlist
    url = f'http://open.spotify.com/playlist/{playlist_id}'
    return {'url': url}
