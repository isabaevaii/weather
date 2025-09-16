import React, { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import Current from './components/Current/Current'
import { useDispatch, useSelector } from 'react-redux'
import { getLatLon } from './store/features/weather'
import { images } from './assets/image'
import Daily from './components/Daily/Daily'
import Loader from './components/Loader/Loader'

const App = () => {
  const dispatch = useDispatch()
  const {weather, isError} = useSelector((state)=>state.weather);
  useEffect(()=>{
    dispatch(getLatLon('Tashkent'))
  }, [])
  return (
    <div className='container'>
      <Navbar/>
      {
        weather ? 
        
        <>
          <Current/>
          <Daily/>
        </>
        : isError ? <h2>{isError}</h2> :
        <Loader/>
      }
    </div>
  )
}

export default App