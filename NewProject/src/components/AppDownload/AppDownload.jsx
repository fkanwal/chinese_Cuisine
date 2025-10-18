import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='AppDownload' id='AppDownload'>
        <p>For Better Experince Downlaod </p>
        <div className='app-platform'>
            <img src={assets.playstore} alt="" />
        <img src={assets.appstore} alt=""  />
        </div>
      
    </div>
  )
}

export default AppDownload
