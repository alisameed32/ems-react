import React, {useState} from 'react';

const Header = (props) => {

    // const [username, setUsername] = useState('')
    //
    // if(!data){
    //     setUsername('admin')
    // } else {
    //     setUsername(data)
    // }

    const logout = () => {
        localStorage.setItem("loggedInUser",'')
        //window.location.reload(); // to reload
        props.changeUser('')

    }


    return (
        <div className={'flex items-end justify-between'}>
            <h1 className={'text-2xl font-medium'}>Hello <br/> <span
                className={'text-3xl font-semibold'}>Admin 👋</span></h1>
            <button onClick={logout} className={'bg-red-600 text-white py-2 px-4 rounded-full font-medium text-lg'}>Log Out</button>
        </div>
    );
};

export default Header;