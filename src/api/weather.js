import axios from "axios";

// [수정] .env 파일에 적은 이름과 똑같이 WEATHER로 맞춰줍니다.
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; 

export const fetchWeatherByCoords = async (lat, lon) => {
    const res = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
            lat,
            lon,
            units: 'metric',
            lang: 'kr',
            appid: API_KEY
        }
    });

    return res.data;
};