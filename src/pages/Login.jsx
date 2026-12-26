function Login (){
    function emailHandleChange(e){
        console.log(e.target.value)

    }
    function passwordHandleChange(e){
        console.log(e.target.value)
    }
    return(

        
        <div className="  flex  justify-center bg-gray-200 ">
            <div className="flex flex-col gap-6">
        <h1 className="text-6xl ">Login </h1>
        <div className="flex flex-col gap-3">
            <input onChange={emailHandleChange} type="text" placeholder="email" className="flex justify-center border-2 "/>
            <input onChange={passwordHandleChange} type="text" placeholder="password" className="flex justify-center border-2"/>
            <button className="bg-blue-600 text-2xl text-white rounded-lg">Register</button>
        </div>
        </div>
        </div>
    )

}
export default Login;