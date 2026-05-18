import WeatherCard from './components/WeatherCard'
import './App.css'
import { useState, useRef, useEffect, useMemo } from 'react'
import { fetchCoordinates } from './api/geo'
import { fetchWeatherByCoords } from './api/weather'
import { getColorByWeatherId } from './data/bgColor'

function App() {
  const [city, setCity] = useState('seoul')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  const bg = useMemo(() => {
    const weatherId = weather?.weather?.[0]?.id
    return getColorByWeatherId(weatherId ?? 0)
  }, [weather])

  // form의 onSubmit 이벤트로 작동하므로 e.preventDefault() 추가
  const handleSearch = async (e) => {
    if (e) e.preventDefault() 

    const q = city.trim()
    if (!q) return

    try {
      setLoading(true)
      setErr('')
      setWeather(null) // 새로운 검색 시 이전 날씨 데이터 초기화

      // 1. 좌표 가져오기
      const geoData = await fetchCoordinates(q)
      
      // geoData가 없을 경우 예외 처리
      if (!geoData || !geoData.lat || !geoData.lon) {
        throw new Error('도시를 찾을 수 없습니다. 영문으로 정확히 입력해주세요.')
      }

      const { lat, lon, name, country } = geoData
      console.log(name, country)

      // 2. 날씨 정보 가져오기
      const data = await fetchWeatherByCoords(lat, lon)
      console.log(data)
      
      setWeather(data)
      setCity('') // 성공했을 때만 입력창 비우기

    } catch (error) {
      console.error(error)
      // [수정] error 객체가 아닌, 에러 메시지(문자열)를 저장합니다.
      setErr(error.message || '날씨 정보를 불러오는 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const onChangeInput = (e) => setCity(e.target.value)

  return (
    <div className='app' 
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container">
        <h1>***의 날씨앱</h1>
        
        {/* div를 form 태그로 변경하여 엔터키와 검색 버튼을 동시에 지원 */}
        <form onSubmit={handleSearch} className="input-wrap">
          <input
            value={city}
            onChange={onChangeInput}
            ref={inputRef}
            type="text"
            placeholder='날씨를 입력하세요' 
          />
          <button type="submit">검색</button>
        </form>

        {err && <p style={{ color: 'red' }}>{err}</p>}
        {loading && <p>불러오는 중....</p>}
        
        {/* 로딩 중이 아니고 에러가 없을 때만 카드 출력 */}
        {!loading && !err && <WeatherCard weather={weather}/>}
      </div>
    </div>
  )
}

export default App