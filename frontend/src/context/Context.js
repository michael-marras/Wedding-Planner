/**
 * Auth provider
 *
 * @module TODO_MODULE_NAME
 */

import { createContext, useState, useContext } from "react";

/**
 * Invitation record
 *
 * @typedef {Object} Invite
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} plusOne
 * @property {string} plusOneEmail
 * @property {string} plusOnePhone
 * @property {string} rsvp
 */

/**
 * User data
 *
 * @typedef {Object} User
 * @property {number} id
 * @property {string} username
 * @property {string} email
 * @property {string} role
 * @property {string} token
 * @property {number} budget
 * @property {number} spent
 * @property {Invite[]} invites
 */

/**
 * TODO: Describe this authentication context.
 *
 * @type {React.Context<Object|null>}
 */
const AuthContext = createContext(null);

/**
 * TODO: Describe the sample invite data.
 *
 * @type {Invite[]}
 */
const dummyInvites = [
    { name: "Avery Nakamura", email: "avery.nakamura@example.com", phone: "(415) 555-0101", plusOne: "Jordan Lee", plusOneEmail: "jordan.lee@example.com", plusOnePhone: "(415) 555-0102", rsvp: "Accepted" },
    { name: "Priya Raman", email: "priya.raman@example.com", phone: "(650) 555-0114", plusOne: "", plusOneEmail: "", plusOnePhone: "", rsvp: "Accepted" },
    { name: "Marcus Bellamy", email: "marcus.bellamy@example.com", phone: "(707) 555-0127", plusOne: "Tasha Bellamy", plusOneEmail: "tasha.bellamy@example.com", plusOnePhone: "(707) 555-0128", rsvp: "Pending" },
    { name: "Elena Vasquez", email: "elena.vasquez@example.com", phone: "(858) 555-0133", plusOne: "Diego Vasquez", plusOneEmail: "diego.vasquez@example.com", plusOnePhone: "(858) 555-0134", rsvp: "Declined" },
    { name: "Tom Whitfield", email: "tom.whitfield@example.com", phone: "(619) 555-0145", plusOne: "", plusOneEmail: "", plusOnePhone: "", rsvp: "Pending" },
    { name: "Sofia Moretti", email: "sofia.moretti@example.com", phone: "(310) 555-0156", plusOne: "Luca Moretti", plusOneEmail: "luca.moretti@example.com", plusOnePhone: "(310) 555-0157", rsvp: "Accepted" },
    { name: "Daniel Okafor", email: "daniel.okafor@example.com", phone: "(408) 555-0168", plusOne: "Amara Okafor", plusOneEmail: "amara.okafor@example.com", plusOnePhone: "(408) 555-0169", rsvp: "Accepted" },
    { name: "Hannah Brooks", email: "hannah.brooks@example.com", phone: "(916) 555-0179", plusOne: "", plusOneEmail: "", plusOnePhone: "", rsvp: "Declined" },
    { name: "Kenji Watanabe", email: "kenji.watanabe@example.com", phone: "(510) 555-0182", plusOne: "Mei Watanabe", plusOneEmail: "mei.watanabe@example.com", plusOnePhone: "(510) 555-0183", rsvp: "Pending" },
    { name: "Olivia Grant", email: "olivia.grant@example.com", phone: "(925) 555-0194", plusOne: "Ben Grant", plusOneEmail: "ben.grant@example.com", plusOnePhone: "(925) 555-0195", rsvp: "Accepted" },
];

/**
 * TODO: Describe the dummy user data.
 *
 * @type {User}
 */
export const dummyUser = {
    id: 1,
    username: "Steve WillDoIt",
    email: "Steve@gmail.com",
    role: "user",
    token: "dummy-token",
    budget: 2000,
    spent: 499,
    invites: dummyInvites
};

/**
 * TODO: Describe this provider component.
 *
 * @component
 * @param {Object} props
 * @param {React.ReactNode} props.children TODO: Describe the provider children.
 * @returns {React.ReactElement} TODO: Describe the rendered provider.
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    /**
     * TODO: Describe what login does.
     *
     * @param {Object} credentials TODO: Describe the credentials object.
     * @returns {void}
     */
    function login(credentials) {
        setUser({ 
            username: credentials.username, 
            email: credentials.email,
            budget: credentials.budget,
            spent: credentials.spent,
            invites: credentials.invites,
        })
    }

    /**
     * TODO: Describe what logout does.
     *
     * @returns {void}
     */
    function logout() {
        setUser(null);
    }

    /**
     * TODO: Describe what updateInvites does.
     *
     * @param {Invite} newInvite TODO: Describe the invite being added.
     * @returns {void}
     */
    function updateInvites(newInvite) {
        setUser((prevUser) => ({
            ...prevUser,
            invites: [...prevUser.invites, newInvite], // Append the new invite
        }));
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, updateInvites }}>
        {children}
        </AuthContext.Provider>
    )
}

/**
 * TODO: Describe this authentication hook.
 *
 * @returns {Object} TODO: Describe the authentication context value.
 * @throws {Error} TODO: Describe when this hook throws.
 */
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside an AuthProvider');
    return ctx;
}
