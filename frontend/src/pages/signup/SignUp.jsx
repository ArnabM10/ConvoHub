import React from "react";
import GenderCheckbox from "./GenderCheckbox";

const SignUp = () => {
  return (
    <div className="flex flex-col items-center min-w-96 mx-auto">
      <div className="w-full p-6 rounded-lg shadow-md bg-purple-500 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-50">
        <h1 className="text-3xl font-semibold text-center text-gray-50">
          Sign Up
          <span className="text-amber-500"> ConvoHub</span>
        </h1>

        <form>
          <div>
            <label className="label p-2">
              <span className="text-base label-text text-gray-50">
                Full Name
              </span>
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full input input-bordered h-10"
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
              placeholder="johndoe"
              className="w-full input input-bordered h-10"
            />
          </div>

          <div>
            <label className="label">
              <span className="text-base label-text text-gray-50">
                Password
              </span>
            </label>
            <input
              type="text"
              placeholder="Enter Password"
              className="w-full input input-bordered h-10"
            />
          </div>

          <div>
            <label className="label">
              <span className="text-base label-text text-gray-50">
                Confirm Password
              </span>
            </label>
            <input
              type="text"
              placeholder="Confirm Password"
              className="w-full input input-bordered h-10"
            />
          </div>

          {/*  Gender Checkbox goes here*/}
          <GenderCheckbox />

          <a
            href="#"
            className="text-gray-50 text-sm mt-2 hover:underline hover:text-amber-500"
          >
            Already have an account?
          </a>

          <div>
            <button className="btn btn-block btn-sm mt-2 text-gray-50 hover: bg-amber-500">
              Sign Up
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
