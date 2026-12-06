/**
 * TODO: Describe this header module.
 *
 * @module Header
 */

import './../styles/components/Header.css'
import { useState } from "react";
import { Link } from "react-router";
import HomeButton from '../components/HomeButton';

/**
 * TODO: Describe the Header component.
 *
 * @component
 * @returns {React.ReactElement} TODO: Describe the rendered header.
 */
export default function Header() {
    return (
        <Navbar>
            <div className="navbar-left">
                <HomeButton />
            </div>
            <div className="navbar-right">
                <NavItem icon="Profile">
                    <DropdownMenu />
                </NavItem>
            </div>
        </Navbar>
  );
}

function Navbar(props) {
  /**
   * TODO: Describe this Navbar component.
   *
   * @component
   * @param {Object} props
   * @param {React.ReactNode} props.children TODO: Describe the navbar children.
   * @returns {React.ReactElement} TODO: Describe the rendered navigation bar.
   */
  return (
    <nav className="navbar">
      {props.children}
    </nav>
  );
}

function NavItem(props) {

    const [open, setOpen] = useState(false);

    /**
     * TODO: Describe this NavItem component.
     *
     * @component
     * @param {Object} props
     * @param {React.ReactNode} props.icon TODO: Describe the navigation icon.
     * @param {React.ReactNode} props.children TODO: Describe the navigation item children.
     * @returns {React.ReactElement} TODO: Describe the rendered navigation item.
     */
    return (
        <li className="nav-item">
            <a className="icon-button" onClick={() => setOpen(!open)}>
                {props.icon}
            </a>

            {open && props.children}
        </li>
    );
}

function DropdownMenu() {

    /**
     * TODO: Describe this DropdownMenu component.
     *
     * @component
     * @returns {React.ReactElement} TODO: Describe the rendered dropdown menu.
     */
    return (
        <div className="dropdown">
            <DropdownItem to="/profile">Profile</DropdownItem>
            <DropdownItem to="/login">Login</DropdownItem>
            <DropdownItem to="/create-account">Create Account</DropdownItem>
        </div>
    );
}

function DropdownItem({ to, children }) {
    /**
     * TODO: Describe this DropdownItem component.
     *
     * @component
     * @param {Object} props
     * @param {string} props.to TODO: Describe the destination route.
     * @param {React.ReactNode} props.children TODO: Describe the link content.
     * @returns {React.ReactElement} TODO: Describe the rendered dropdown link.
     */
    return (
        <Link to={to} className="menu-item">
            {children}
        </Link>
    );
}

