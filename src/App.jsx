import React, {useContext, useEffect, useState} from 'react';
import Login from './component/auth/Login.jsx'
import EmployeeDashboard from "./component/dashboard/EmployeeDashboard.jsx";
import AdminDashboard from "./component/dashboard/AdminDashboard.jsx";
import {getLocalStorage, setLocalStorage} from "./utils/LocalStorage.jsx";
import {AuthContext} from "./context/AuthProvider.jsx";


const App = () => {

    const [user, setUser] = useState(null)
    const [loggedInUserData, setLoggedInUserData] = useState(null)
    const [userData, setUserData] = useContext(AuthContext)

    useEffect(() => {
        const loggedInUser = localStorage.getItem("loggedInUser");
        if (loggedInUser) {
            const userData = JSON.parse(loggedInUser)
            setUser(userData.role)
            setLoggedInUserData(userData.data)
        }

    }, [])

    console.log(user)



    const handleLogin = (email, password) => {
        if (email=="admin@me.com" && password=="123"){
            setUser("admin")
            localStorage.setItem("loggedInUser", JSON.stringify({role: "admin"}))
        } else if(userData){
            const employee = userData.find((e) => e.email==email && e.password == password);
            if(employee){
                setUser("employee")
                setLoggedInUserData(employee)
                localStorage.setItem("loggedInUser", JSON.stringify({role: "employee", data: employee}))
            }
        } else {
            alert("Invalid email or password")
        }
    }


    return (
        <>
            {!user ? <Login handleLogin={handleLogin} /> : ''}
            {user === "admin" ? <AdminDashboard changeUser={setUser} data={loggedInUserData} /> : (user=="employee" ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null) }

        </>
    );
};

export default App;