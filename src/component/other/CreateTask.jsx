import React, {useContext, useState} from 'react';
import {AuthContext} from "../../context/AuthProvider.jsx";

const CreateTask = () => {

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    const [userData, setUserData] = useContext(AuthContext)

    //const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault();

        const taskObj = {
            taskTitle,
            taskDescription,
            taskDate,
            assignTo,
            category,
            active: false,
            newTask: true,
            completed: false,
            failed: false
        }

        console.log(taskObj)


        const data = userData

        data.forEach(function (item) {
            if (assignTo.toLowerCase() === item.firstName.toLowerCase()) {
                item.tasks.push(taskObj)
                item.taskCounts.newTask += 1
            }

        setUserData(data)
        console.log(userData)
        })


        setTaskTitle('')
        setTaskDescription('')
        setTaskDate('')
        setAssignTo('')
        setCategory('')
    }

    return (
        <div className={'p-5 bg-[#1C1C1C] mt-7 rounded'}>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className={'flex w-full flex-wrap items-start justify-between'}>
                <div className={'w-1/2'}>
                    <div>
                        <h3 className={'text-sm text-gray-300 mb-0.5'}>Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className={'text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4'}
                            type={'text'} placeholder={'Task Title'}/>
                    </div>

                    <div>
                        <h3 className={'text-sm text-gray-300 mb-0.5'}>Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className={'text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4'}
                            type='date' placeholder={'Task Date'}/>
                    </div>
                    <div>
                        <h3 className={'text-sm text-gray-300 mb-0.5'}>Assign To</h3>
                        <input
                            value={assignTo}
                            onChange={(e) => {
                                setAssignTo(e.target.value)
                            }}
                            className={'text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4'}
                            type={'text'} placeholder={'Employee Name'}/>
                    </div>
                    <div>
                        <h3 className={'text-sm text-gray-300 mb-0.5'}>Category</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className={'text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-grey-400 mb-4'}
                            type={'text'} placeholder={'Design, Dev etc'}/>
                    </div>

                </div>


                <div className={'w-1/2 flex flex-col items-start'}>
                    <h3 className={'text-sm text-gray-300 mb-0.5'}>Task Description</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }}
                        className={'w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'}
                        placeholder={'Task Description'}/>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create
                        Task
                    </button>
                </div>


            </form>
        </div>
    );
};

export default CreateTask;