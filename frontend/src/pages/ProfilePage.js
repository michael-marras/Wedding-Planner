/**
 * Page where users can edit their settings
 *
 * @module ProfilePage
 */

import Header from '../components/Header.js'
import { useAuth } from '../context/Context.js';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

/**
 * Component to render Profile Page
 *
 * @component
 * @returns {React.ReactElement} Shows interface to edit user settings
 */
export default function ProfilePage() {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login')
        }
    }, [user, navigate]);

    return (
        <>
            <Header/>
            <h1>{user?.username}</h1>
        </>
    );
}