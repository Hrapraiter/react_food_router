import './Header.css';
import { NavLink } from 'react-router-dom'; 

function Header()
{
    return (
        <header>
            <ul>
                <li><NavLink to="/">            Home        </NavLink> </li>
                <li><NavLink to="/about">       About       </NavLink> </li>
                <li><NavLink to="/contacts">    Contacts    </NavLink> </li>
            </ul>
        </header>
    );
}
export default Header;