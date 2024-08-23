import React, { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../../hooks/useLogin";

const Login = () => {
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { loading, login } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(username, password)
  }


  return (
    <div className="flex flex-col items-center min-w-96 mx-auto">
      <div className="w-full p-6 rounded-lg shadow-md bg-purple-500 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-50">
        <h1 className="text-3xl font-semibold text-center text-gray-50">
          Login
          <span className="text-amber-500"> ConvoHub</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label className="label p-2">
              <span className="text-base label-text text-gray-50">Username</span>
            </label>
            <input
              type="text"
              placeholder="Enter Username"
              className="w-full input input-bordered h-10 text-gray-50"
              value={username}
              onChange={ (e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="label">
              <span className="text-base label-text text-gray-50">Password</span>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full input input-bordered h-10 text-gray-50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Link to="/signup" className='text-gray-50 text-sm hover:underline hover:text-amber-500'>
            {"Don't"} have an account?
          </Link>


          <div>
            <button className='btn btn-block btn-sm mt-2 text-gray-50 hover:bg-amber-500'>
              {loading ? <span className="loading loading-spinner"></span> : "Login"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Login;






















// starter code
// const Login = () => {
//   return (
//     <div className="flex flex-col items-center min-w-96 mx-auto">
//       <div className="w-full p-6 rounded-lg shadow-md bg-purple-500 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-50">
//         <h1 className="text-3xl font-semibold text-center text-gray-50">
//           Login
//           <span className="text-amber-500"> ConvoHub</span>
//         </h1>

//         <form>
//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-gray-50">
//                 Username
//               </span>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Username"
//               className="w-full input input-bordered h-10"
//             />
//           </div>

//           <div>
//             <label className="label">
//               <span className="text-base label-text text-gray-50">
//                 Password
//               </span>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Password"
//               className="w-full input input-bordered h-10"
//             />
//           </div>

//           <a
//             href="#"
//             className="text-gray-50 text-sm hover:underline hover:text-amber-500"
//           >
//             {"Don't"} have an account?
//           </a>

//           <div>
//             <button className="btn btn-block btn-sm mt-2 text-gray-50 hover:bg-amber-500">
//               Login
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };