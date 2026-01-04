import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Tasks from "./pages/Tasks";

function App() {
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
    const [isRegister, setIsRegister] = useState(false);

    if (loggedIn) return <Tasks />;

    return isRegister ? (
        <Register
            onRegister={() => setLoggedIn(true)}
            goToLogin={() => setIsRegister(false)}
        />
    ) : (
        <Login
            onLogin={() => setLoggedIn(true)}
            goToRegister={() => setIsRegister(true)}
        />
    );
}

export default App;
