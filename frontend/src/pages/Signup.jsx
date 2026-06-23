import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import { toast } from "sonner";



const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const submitHandler=async(e)=>{
    e.preventDefault();
    console.log(formData);

    try{
      setLoading(true)
        const res = await axios.post('http://localhost:8000/api/v1/user/register',formData,{
          headers:{
            "Content-Type":"application/json "
          }
        })
        if(res.data.success){
          navigate('/verify')
        
          toast.success(res.data.message)
        }
    }catch(error){
      console.log(error)
      toast.error(error.response.data.message)
    }
    finally{
      setLoading(false)
    }

  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter give details belos to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
       
            <div className="flex flex-col gap-3">
              <div className="grid  grid-cols-2 gap-4">
                <div className="grid gap-2 ">
                  <Label htmlFor="fist Name">Fist Name</Label>
                  <Input
                    id="first Name"
                    name="firstName"
                    type="text"
                    placeholder="First Name"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-2 ">
                  <Label htmlFor="last Name">Last Name</Label>
                  <Input
                    id="last Name"
                    name="lastName"
                    type="text"
                    placeholder="Last Name"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-2 col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@gmail.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>

                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"}
                    required
                  />

                  {showPassword ? (
                    <EyeOff
                      onClick={() => setShowPassword(false)}
                      className="w-5 h-5 text-gray-700 absolute right-5 bottom-2"
                    />
                  ) : (
                    <Eye
                      onClick={() => setShowPassword(true)}
                      className="w-5 h-5 text-gray-700 absolute right-5 bottom-2"
                    />
                  )}
                </div>
              </div>
            </div>
         
        </CardContent>
        <CardFooter className="flex-col gap-2">
          
        <Button
  disabled={loading}
  onClick={submitHandler}
  className="w-full cursor-pointer bg-pink-800"
>
  {loading ? <> <Loader2 className="h-4 w-4 animate-spin mr-2"/> Please wait </> : "Sign Up"}
</Button>
          <p className="text-gray-700 text-sm">
            Already hav an account ?{" "}
            <Link
              to={"/login"}
              className="hover:underline cursor-pointer text-pink-800"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Signup;
