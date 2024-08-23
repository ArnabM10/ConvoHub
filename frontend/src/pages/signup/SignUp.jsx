import React, { useState } from "react";
import GenderCheckbox from "./GenderCheckbox";
import { Link } from "react-router-dom";
import useSignup from "../../hooks/useSignup.js";

const SignUp = () => {
  const [inputs, setInputs] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const { loading, signup } = useSignup();
  
  const handleCheckboxChange = (gender) => {
    setInputs({...inputs, gender});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(inputs);
  };

  return (
    <div className="flex flex-col items-center min-w-96 mx-auto">
      <div className="w-full p-6 rounded-lg shadow-md bg-purple-500 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-50">
        <h1 className="text-3xl font-semibold text-center text-gray-50">
          Sign Up
          <span className="text-amber-500"> ConvoHub</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label className="label p-2">
              <span className="text-base label-text text-gray-50">
                Full Name
              </span>
            </label>
            <input
              type="text"
              placeholder="Enter Full Name"
              className="w-full input input-bordered h-10  text-gray-50"
              value={inputs.fullName}
              onChange={(e) =>
                setInputs({...inputs, fullName: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label p-2">
              <span className="text-base label-text text-gray-50">
                Username
              </span>
            </label>
            <input
              type="text"
              placeholder="Enter username"
              className="w-full input input-bordered h-10  text-gray-50"
              value={inputs.username}
              onChange={(e) =>
                setInputs({...inputs, username: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">
              <span className="text-base label-text text-gray-50">
                Password
              </span>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full input input-bordered h-10 text-gray-50"
              value={inputs.password}
              onChange={(e) =>
                setInputs({...inputs, password: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">
              <span className="text-base label-text text-gray-50">
                Confirm Password
              </span>
            </label>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full input input-bordered h-10 text-gray-50"
              value={inputs.confirmPassword}
              onChange={(e) =>
                setInputs({...inputs, confirmPassword: e.target.value })
              }
            />
          </div>

          {/*  Gender Checkbox goes here*/}
          <GenderCheckbox
            onCheckboxChange={handleCheckboxChange}
            selectedGender={inputs.gender}
          />

          <Link
            to={"/login"}
            className="text-gray-50 text-sm mt-2 hover:underline hover:text-amber-500"
          >
            Already have an account?
          </Link>

          <div>
            <button
              type="submit"
              className="btn btn-block btn-sm mt-2 text-gray-50 hover: bg-amber-500" disabled = {loading}
            >
              {loading ? <span className="loading loading-spinner"></span> :  "Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;




















// starter code
// const SignUp = () => {
//   return (
//     <div className="flex flex-col items-center min-w-96 mx-auto">
//       <div className="w-full p-6 rounded-lg shadow-md bg-purple-500 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-50">
//         <h1 className="text-3xl font-semibold text-center text-gray-50">
//           Sign Up
//           <span className="text-amber-500"> ConvoHub</span>
//         </h1>

//         <form>
//           <div>
//             <label className="label p-2">
//               <span className="text-base label-text text-gray-50">
//                 Full Name
//               </span>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter Full Name"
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

//           <div>
//             <label className="label">
//               <span className="text-base label-text text-gray-50">
//                 Confirm Password
//               </span>
//             </label>
//             <input
//               type="text"
//               placeholder="Confirm Password"
//               className="w-full input input-bordered h-10"
//             />
//           </div>

//           {/*  Gender Checkbox goes here*/}
//           <GenderCheckbox />

//           <a
//             href="#"
//             className="text-gray-50 text-sm mt-2 hover:underline hover:text-amber-500"
//           >
//             Already have an account?
//           </a>

//           <div>
//             <button className="btn btn-block btn-sm mt-2 text-gray-50 hover: bg-amber-500">
//               Sign Up
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };
