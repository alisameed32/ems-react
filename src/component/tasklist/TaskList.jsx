import React from 'react';
import AcceptTask from "./AcceptTask.jsx";
import NewTask from "./NewTask.jsx";
import CompleteTask from "./CompleteTask.jsx";
import FailedTask from "./FailedTask.jsx";

const TaskList = ({data}) => {
    return (
        <div id={'tasklist'}
             className={'h-[55%] w-full py-5 overflow-x-auto mt-10 flex items-center justify-start gap-5 flex-nowrap'}>

            {data.tasks.map((element, idx) => {

                if (element.active) {
                    return (<AcceptTask key={idx} data={element}/>)
                }
                if (element.completed) {
                    return (<CompleteTask key={idx} data={element}/>)
                }
                if(element.failed) {
                    return (<FailedTask key={idx} data={element}/>)
                }
                if (element.newTask){
                    return (<NewTask key={idx} data={element}/>)
                }


            })}

        </div>
    );
};

export default TaskList;