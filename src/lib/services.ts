import { X_RAPIDAPI_KEY } from '$env/static/private';
import Axios from 'axios';
import { error } from '@sveltejs/kit';

const axios = Axios.create({
    baseURL: 'https://youtube138.p.rapidapi.com/',
    headers: {
        'x-rapidapi-key': X_RAPIDAPI_KEY,
        'x-rapidapi-host': 'youtube138.p.rapidapi.com'
    },
    params: {
        hl: 'en',
        gl: 'US'
  },
});

export const getHomepage = async () => {
    try {
        const result = await axios('home/');
        return result.data.contents;
    } catch (e) {
        throw error(500, {
            message: 'Failed to fetch homepage data',
        });
    }
}