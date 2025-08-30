import React, {useContext} from 'react';
import {AuthContext} from "../../context/AuthProvider.jsx";

const AllTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    return (
        <div className="bg-[#1C1C1C] rounded mt-5 p-5 h-48">
            {/* Header Row */}
            <div className="mb-2 py-2 px-2 grid grid-cols-5 gap-2 rounded text-center">
                <h2 className="bg-purple-600 rounded-2xl px-3 py-1 text-sm font-semibold">Employee</h2>
                <h3 className="bg-blue-600 rounded-2xl px-3 py-1 text-sm font-semibold">New Task</h3>
                <h3 className="bg-orange-600 rounded-2xl px-3 py-1 text-sm font-semibold">Active Task</h3>
                <h3 className="bg-green-600 rounded-2xl px-3 py-1 text-sm font-semibold">Completed Task</h3>
                <h3 className="bg-red-600 rounded-2xl px-3 py-1 text-sm font-semibold">Failed Task</h3>
            </div>

            {/* Employee Rows */}
            <div className="h-[80%] overflow-auto">
                {userData.map((e, index) => (
                    <div key={index} className="mb-2 py-2 px-2 grid grid-cols-5 gap-2 rounded text-center">
                        <h4>{e.firstName}</h4>
                        <h4>{e.taskCounts.newTask}</h4>
                        <h4>{e.taskCounts.active}</h4>
                        <h4>{e.taskCounts.completed}</h4>
                        <h4>{e.taskCounts.failed}</h4>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllTask;