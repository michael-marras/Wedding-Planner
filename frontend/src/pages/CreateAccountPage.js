/**
 * Page for users to create an account
 *
 * @module CreateAccountPage
 */

import CreateAccount from '../components/CreateAccount.js';
import Header from '../components/Header.js'

/**
 * Component to render create account page
 *
 * @component
 * @returns {React.ReactElement} Renders the username, password, and password confirmation entries
 */
export default function CreateAccountPage() {
    return (
        <>
            <Header/>
            <h1>Create Account</h1>
            <CreateAccount />
        </>
    );
}