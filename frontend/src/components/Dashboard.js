/**
 * TODO: Describe this dashboard module.
 *
 * @module Dashboard
 */

import { useState } from "react";

/**
 * TODO: Describe the Widget component.
 *
 * @component
 * @param {Object} props
 * @param {string} props.title TODO: Describe the widget title.
 * @param {React.ReactNode} props.content TODO: Describe the widget content.
 * @param {React.ComponentType|undefined} props.EditOptions TODO: Describe the widget edit component.
 * @param {Object} props.dimensions TODO: Describe the widget dimensions.
 * @param {number} props.dimensions.width TODO: Describe the widget width.
 * @returns {React.ReactElement} TODO: Describe the rendered widget.
 */
export function Widget({ title, content, EditOptions, dimensions }) {
    const [editMode, setEditMode] = useState(false);

    function handleClick(editMode, setEditMode) {
        setEditMode(!editMode);
    }

    if (!editMode) {
        return (
            <section
                style={{
                    border: "2px solid black", // Add a black border
                    borderRadius: "8px", // Optional: Add rounded corners
                    padding: "16px", // Optional: Add padding inside the widget
                    margin: "16px 0",
                    width: dimensions.width,
                }}
            >
                <h1>{title}</h1>
                {content}
                <button onClick={() => handleClick(editMode, setEditMode)}>Edit</button>
            </section>
        )
    } else {
        return (
            <section
                style={{
                    border: "2px solid black", // Add a black border
                    borderRadius: "8px", // Optional: Add rounded corners
                    padding: "16px", // Optional: Add padding inside the widget
                    margin: "16px 0",
                    width: dimensions.width,
                }}
            >
                <h1>{title}</h1>
                {content}
                <button onClick={() => handleClick(editMode, setEditMode)}>Edit</button>
                <h1>EditMode</h1>
                {EditOptions && <EditOptions />}
            </section>
        )
    }
}

/**
 * TODO: Describe the Dashboard component.
 *
 * @component
 * @param {Object} props
 * @param {React.ReactNode} props.children TODO: Describe the dashboard children.
 * @returns {React.ReactElement} TODO: Describe the rendered dashboard.
 */
export default function Dashboard({ children, dimensions }) {
    return (
        <section style={{
            border: "2px solid black", // Add a black border
            borderRadius: "8px", // Optional: Add rounded corners
            padding: "16px", // Optional: Add padding inside the widget
            margin: "16px 0",
            width: dimensions.width,
            height: dimensions.height,
        }}>
            <h1>Dashboard</h1>
            {children}
        </section>
    );
}
