/**
 * TODO: Describe this home navigation module.
 *
 * @module HomeButton
 */


import { Link } from "react-router";

/**
 * TODO: Describe the HomeButton component.
 *
 * @component
 * @returns {React.ReactElement} TODO: Describe the rendered home link.
 */
export default function HomeButton() {
    return (
        <Link className='icon-button'to='/'> Home</Link>
    );    
}