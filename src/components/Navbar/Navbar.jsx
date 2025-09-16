import React, { useEffect, useState } from 'react'
import { images } from '../../assets/image'
import s from './navbar.module.scss'
import { getLatLon } from '../../store/features/weather'
import { useDispatch } from 'react-redux'

const Navbar = () => {
  const [query, setQuery] = useState('')
 
  const dispatch = useDispatch()
  const setWeather = (event)=>{
    const city = query.trim()
    if(event.key == "Enter" && city) {
      dispatch(getLatLon(city))      
    }
  }

  const [theme, setTheme] = useState('light')
  const changeTheme = ()=>{
    if (theme == 'light') {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }

  useEffect(()=>{
    const localTheme = localStorage.getItem('theme');
    setTheme(localTheme)
    
  }, [])

  useEffect(()=>{
    if (theme == 'light') {
      document.body.classList.remove('active')
    } else {
      document.body.classList.add('active')      
    }
    localStorage.setItem('theme', theme)    
  }, [theme])

  return (
    <header className={s.header}>
      <a href="" className={s.logo}>
        <img src={images.logo} alt="" />
        vue weather
      </a>
      <div className={s.search}>
        <img onClick={()=>{changeTheme()}} src={images.city} alt="" />
        <input onKeyDown={setWeather} value={query} onChange={(event)=>{setQuery(event.target.value);}} type="text" className={s.search__input} placeholder='Выбрать город' />
      </div>
    </header>
  )
}

export default Navbar