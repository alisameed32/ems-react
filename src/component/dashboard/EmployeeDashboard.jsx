import React from 'react';
import Header from "../other/Header.jsx";
import TaskStatusCards from "../other/TaskStatusCards.jsx";
import TaskList from "../tasklist/TaskList.jsx";

const EmployeeDashboard = (props) => {
    //console.log(data);
    return (
        <div className={'p-10 bg-[#1C1C1C] h-screen'}>
            <Header changeUser={props.changeUser} data={props.data} />
            <TaskStatusCards data={props.data} />
            <TaskList data={props.data} />
        </div>
    );
};

export default EmployeeDashboard;