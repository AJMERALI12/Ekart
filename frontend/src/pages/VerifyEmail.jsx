
// import axios from "axios";
// import  { useEffect, useState } from "react";
// import {  useNavigate, useParams } from "react-router-dom";
// const VerifyEmail = () => {
//   const { token } = useParams();
//   const [status, setStatus] = useState("Verifying...");
// const navigate= useNavigate()

// const verifyEmail=async()=>{
//     try{
// const res = await axios.post(
//   "http://localhost:8000/api/v1/user/verify",
//   {},
//  {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// }
// )
    
// if(res.data.success){
//     setStatus('✅Email Verified Successfully')
//     setTimeout(()=>{
// navigate('/login')
//     },2000)
// }
//     }catch(error){
//     console.log(error.response?.data || error.message);
//         setStatus("❌Verification failed Please try again")

//     }
//   }

// useEffect(() => {
//     verifyEmail();
// }, [token]);

//   return (
//     <div className="relative w-full  bg-pink-100 overflow-hidden">
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="bg-white p-6 rounded-2xl shadow-md text-center w-[90%] max-w-md">
//           <h2 className="text-xl font-semibold text-gray-800"> {status}</h2>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VerifyEmail;



import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying...");
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.post(
          "http://localhost:8000/api/v1/user/verify",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data.success) {
          setStatus("✅ Email Verified Successfully!");
          setIsLoading(false);
          setTimeout(() => {
            navigate("/login");
          }, 2000);
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
        setStatus("❌ Verification Failed. Please try again.");
        setIsLoading(false);
      }
    };

    if (token) {
      verifyEmail();
    } else {
      setStatus("❌ Invalid or missing token.");
      setIsLoading(false);
    }
  }, [token, navigate]);

  return (
    <div className="relative w-full bg-pink-100 overflow-hidden">
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center w-[90%] max-w-md">
          
          {/* Spinner */}
          {isLoading && (
            <div className="flex justify-center mb-4">
              <div className="w-10 h-10 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* Status Message */}
          <h2 className="text-xl font-semibold text-gray-800">{status}</h2>

          {/* Redirect notice */}
          {!isLoading && status.includes("✅") && (
            <p className="text-sm text-gray-500 mt-2">
              Redirecting to login page...
            </p>
          )}

          {/* Retry button on failure */}
          {!isLoading && status.includes("❌") && (
            <button
              onClick={() => navigate("/")}
              className="mt-4 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
            >
              Go to Home
            </button>
          )}

        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
