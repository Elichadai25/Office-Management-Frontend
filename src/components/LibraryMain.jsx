import React, { useState } from "react";
import LibraryButton from "./LibraryButton";
import { Link } from "react-router-dom";

function LibraryMain() {
  const [count, setCount] = useState(0);

  function incrementNumber() {

    setCount(count + 1);
    console.log("This is increment");
  }
  return (
    <>
      <nav>
        <Link to="/main" style={{ padding: '10px' }}>Dashboard</Link>
        <Link to="/" style={{ padding: '10px' }}>Login</Link>
        <Link to="/office" style={{ padding: '10px' }}>Office</Link>
      </nav>
      <div>
        this is the main page of the library management system. Here you can find information about the library, search for books, and manage your account.

        <main>
          <h2>WELCOMING PAGE</h2>
          <LibraryButton buttonLabel="Increment"
            buttonAction={incrementNumber} />
          <div>Increment value is {count}</div>
        </main>
      </div>
    </>
  )
}
export default LibraryMain

