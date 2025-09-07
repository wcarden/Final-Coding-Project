import { NavLink, Outlet } from "react-router-dom";

//this function is what is being exported to main.tsx to be desplayed
export default function Root() {
    return (
        //Navbar that makes navigating the pages easier
        <div className="container">
            <ul className="nav nav-underline border-bottom fixed-top px-3 py-2">
                <li className="nav-item">
                    <NavLink to="/" className="nav-link">Builds</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/melee" className="nav-link">Melee</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/ranged" className="nav-link">Ranged</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/mage" className="nav-link">Mage</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/summoner" className="nav-link">Summoner</NavLink>
                </li>
                <li className="nav-item">
                    <NavLink to="/hybrid" className="nav-link">Hybrid</NavLink>
                </li>
            </ul>
            <Outlet />
        </div>
    )
}