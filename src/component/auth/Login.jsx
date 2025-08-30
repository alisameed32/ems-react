import React, {useState} from 'react';

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        // console.log(e)
        // console.log("Email: ",email)
        // console.log("Password: ",password)

        setEmail("")
        setPassword("")
    }


    return (
        <div className='flex justify-center items-center h-screen w-screen'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl'>
                <form
                    onSubmit={submitHandler}
                    className='flex flex-col justify-center items-center'>
                    <input
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required
                        className='border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none bg-transparent placeholder:text-grey-400'
                        value={email} type="email" placeholder="Enter your email"/>
                    <input
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required
                        className='border-2 border-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none bg-transparent placeholder:text-grey-400 mt-3'
                        value={password} type="password" placeholder="Enter your password"/>
                    <button
                        className='border-2 bg-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none border-none placeholder:text-white mt-5'>Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;