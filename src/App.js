import React, { useState } from "react";
import "./App.css";
import Login from "./Login";
import Register from "./Register";
import CompoundInterest from "./CompoundInterest";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {!user ? (
        <div className="wrapper">
          <Login setUser={setUser} />
          <Register />
        </div>
      ) : (
        <CompoundInterest />
      )}
    </div>
  );
}

export default App;
