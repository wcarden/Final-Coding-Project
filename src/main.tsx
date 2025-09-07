import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './Root'
import  CreatedBuilds, { buildLoader } from './Components/CreatedBuilds'
import Melee from './Components/Melee'
import Ranged from './Components/Ranged'
import Mage from './Components/Mage'
import Summoner from './Components/Summoner'
import Hybrid from './Components/Hybrid'

/*
What do I want this app to have/be?
- Based on the video game terraria
- Has home page that displays created builds
- The other pages lets you build different class
  ex: Melee page has a function to let you build a Melee class and so on
*/

//This is the router that connects all the pages together with the corresponding components inside.
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root/>,
    children: [
      {
        path: "/",
        element: <CreatedBuilds/>,
        loader: buildLoader
      },
      {
        path: "/melee",
        element: <Melee/>
      },
      {
        path: "/ranged",
        element: <Ranged/>
      },
      {
        path: "/mage",
        element: <Mage/>
      },
      {
        path: "/summoner",
        element: <Summoner/>
      },
      {
        path: "/hybrid",
        element: <Hybrid/>
      }
    ]
  }
])

//router
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
