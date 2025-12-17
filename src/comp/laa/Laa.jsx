import React from 'react'
import Navbar from '../navbar/Navbar'
import Forder from '../forder/Forder';
import { Outlet } from 'react-router-dom';
export default function Laa() {
  return (
    <div>
      <Navbar/>
      <Outlet/>

            <Forder/>

    </div>
  )
}
