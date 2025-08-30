import React from 'react';

const AcceptTask = ({data}) => {
    return (
        <div className={'h-full w-[400px] bg-orange-400 p-5 rounded-xl shrink-0'}>
            <div className={'flex justify-between items-center'}>
                <h3 className={'bg-red-600 rounded text-sm px-2 py-1 font-bold'}>{data.category}</h3>
                <h4 className={'text-sm'}> {data.taskDate} </h4>
            </div>
            <h2 className={'mt-5 text-3xl font-semibold'}> {data.taskTitle} </h2>
            <p className={'text-sm mt-2'}> {data.taskDescription} </p>
            <div className={'flex justify-between mt-6'}>
                <button className={'rounded-2xl bg-green-500 py-1.5 px-2 font-semibold text-sm'}>Mark as completed</button>
                <button className={'rounded-2xl bg-red-500 py-1.5 px-2 font-semibold text-sm'}>Mark as failed</button>
            </div>
        </div>
    );
};

export default AcceptTask;