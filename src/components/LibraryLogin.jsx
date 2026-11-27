import React, { useState } from 'react'
import LibraryButton from './LibraryButton'
import { useNavigate } from 'react-router-dom'

function LibraryLogin() {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [studentId, setStudentId] = useState("");

    const [hasAccount, setHasAnAccount] = useState(true);


    function loginCheck() {
        if (userName === "Admin" && password === "12345") {
            navigate("/main");
        } else {
            alert("Invalid username or password");
        }
        ;
    }

    function navigateBetweenLoginAndSignUp() {
        setHasAnAccount(!hasAccount);
    }
    return (
        <>
            {hasAccount ? (
                <div style={{ border: "3px solid indigo", marginTop: "200px" }}>
                    <div><h1>Sign In</h1></div>
                    <label>UserName:</label><input type='text'
                        placeholder='Enter your username'
                        onChange={e => setUserName(e.target.value)} /><br />
                    <label>Password:</label><input type='password'
                        onChange={e => setPassword(e.target.value)} /><br /><br />
                    <div><LibraryButton buttonLabel="LOGIN"
                        buttonAction={loginCheck} /></div><br />
                    <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Don't you have an account?" />
                </div>
            ) : (
                <div style={{ border: "3px solid darkBlue", marginTop: "200px" }}>
                    <div><h1>Sign Up</h1></div>
                    <label>Student ID:</label><input type='text'
                        placeholder='Enter your student ID'
                        onChange={e => setStudentId(e.target.value)} /><br />
                    <label>Email:</label><input type='email'
                        onChange={e => setEmail(e.target.value)} /><br />
                    <label>Password:</label><input type='password'
                        onChange={e => setPassword(e.target.value)} /><br /><br />
                    <div><LibraryButton buttonLabel="Create Account"
                        buttonAction={loginCheck} /></div><br />
                    <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Already have an account?" />
                </div>
            )
            }
        </>
    )
}

export default LibraryLogin