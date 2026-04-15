import React from "react";
export default function UserProfile({username, age, isAdmin = false}){
    return (
        <>
        <div className="user-profile">
            <h2>User Profile</h2>
            <p><strong>Username:</strong> {username}</p>
            <p><strong>Age:</strong> {age}</p>
            <p>
                <strong>Role:</strong> {isAdmin ? "Administrator" : "Regular User"}
            </p>
        </div>
        </>
    )
}