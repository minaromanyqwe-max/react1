import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Server from './comp/server/Server';
import Inport from './comp/inport/Inport';
import Laa from './comp/laa/Laa';
import Here from './comp/here/Here';
import Hime from './comp/hime/Hime';
import About from './comp/about/About';

let x= createBrowserRouter([
{path:"",element:<Laa/>,children:[
    { path:"About",element:<Server/>},
    { path:"Contact",element:<Inport />},
        { index:true,element:<Hime />},
        { path:"Portfolio",element:<Here/>},
        { path:"*",element:<About/>},

]}

])
function App() {
  const [mina, setCount] = useState(0)

  return (
    <>
    
<RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
