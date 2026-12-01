/**
 * Page for users to login
 *
 * @module LoginPage
 */

import Header from '../components/Header.js'
import Login from '../components/Login.js';

/**
 * TODO: Describe the LoginPage component.
 *
 * @component
 * @returns {React.ReactElement} TODO: Describe the rendered login page.
 */
export default function LoginPage() {
    return (
        <>
            <Header/>
            <h1>Login</h1>
            <Login />
        </>
    );
}