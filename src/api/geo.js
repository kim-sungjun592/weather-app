import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; 

export const fetchCoordinates = async (city) => {
    // ◀여기에 들어갔습니다! 브라우저 콘솔창에서 키가 잘 읽히는지 확인하는 용도입니다.
    console.log("현재 geo.js가 읽어온 API 키 확인:", API_KEY); 

    const res = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
        params: {
            q: city,
            limit: 1,
            appid: API_KEY
        }
    });

    if (!Array.isArray(res.data) || res.data.length === 0) {
        throw new Error('도시를 찾을 수 없습니다');
    }

    const { lat, lon, name, country } = res.data[0];

    return { lat, lon, name, country };
};