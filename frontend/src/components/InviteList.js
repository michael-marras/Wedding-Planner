/**
 * TODO: Describe this invite list module.
 *
 * @module InviteList
 */

import { useState } from "react";
import { useAuth } from "../context/Context";

/**
 * TODO: Describe an invite record.
 *
 * @typedef {Object} InviteRecord
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} plusOne
 * @property {string} plusOneEmail
 * @property {string} plusOnePhone
 * @property {string} rsvp
 */

/**
 * TODO: Describe the InviteListItem component.
 *
 * @component
 * @param {Object} props
 * @param {InviteRecord} props.invite TODO: Describe the invite record.
 * @returns {import("react").ReactElement} TODO: Describe the rendered table row.
 */
function InviteListItem({ invite }) {
    return (
        <tr>
            <td>{invite.name}</td>
            <td>{invite.email}</td>
            <td>{invite.phone}</td>
            <td>{invite.plusOne}</td>
            <td>{invite.plusOneEmail}</td>
            <td>{invite.plusOnePhone}</td>
            <td>{invite.rsvp}</td>
        </tr>
    );
}

/**
 * TODO: Describe the InviteList component.
 *
 * @component
 * @param {Object} props
 * @param {InviteRecord[]} props.invites TODO: Describe the invite records.
 * @returns {import("react").ReactElement} TODO: Describe the rendered invite table.
 */
export default function InviteList({ invites }) {
    return (
        <div>
            <table border="1" cellPadding="8" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone Number</th>
                        <th>Plus One</th>
                        <th>Plus One Email</th>
                        <th>Plus One Phone Number</th>
                        <th>RSVP</th>
                    </tr>
                </thead>
                <tbody>
                    {invites.map((invite, index) => (
                        <InviteListItem key={index} invite={invite} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}