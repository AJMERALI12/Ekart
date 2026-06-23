
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Profile = () => {
  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      <Tabs defaultValue="Profile" className="max-w-7xl mx-auto">
        <TabsList>
          <TabsTrigger value="Profile" className="cursor-pointer">
            Profile
          </TabsTrigger>
          <TabsTrigger value="Orders" className="cursor-pointer">
            Orders
          </TabsTrigger>
        </TabsList>
        <TabsContent value="Profile">

         <div>
          <div className="flex flex-col justify-center items-center bg-gray-100">
            <h1 className="font-bold mb-7 text-2xl text-gray-800">Update profile</h1>
            <div className="w-full flex gap-4 justify-between items-start px-7 max-w-2xl">

             {/*  profile image */}
             <div className="flex flex-col itmes-center">
              <img src="./ajmer.jpg" className="w-32 h-32 rounded-full object-cover border-4 border-pink-800"></img>
              <label className="mt-4 cursor-pointer bg-pink-600 text-white px-4 py-2 rounded-lg text-justify-center font-semibold 
              hover:bg-pink-700">change Picture
              <input type="file" className="hidden"></input>
              </label>

             </div>
             {/* profile form */}
             <form className="space-y-4 shadow-lg p-5 rounded-lg bg-white ">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="block text-sm font-medium">First Name </Label>
                  <input type="text" name="firstName" placeholder="Enter your first name" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
                </div>

                   <div>
                  <Label className="block text-sm font-medium">Last Name </Label>
                  <input type="text" name="lastName" placeholder="Enter your last name" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
                </div>


              </div>

              <div>
                 <Label className="block text-sm font-medium">Email </Label>
                  <input type="email" name="email" placeholder="Enter your email" disabled className="w-full  border rounded-lg px-3 py-2 mt-1 bg-gray-200 cursor-not-allowed" />

              </div>
              <div>

                 <Label className="block text-sm font-medium">Phone Number </Label>
                  <input type="number" name="phone" placeholder="Enter your phone number" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
              </div>

              <div>
                 <Label className="block text-sm font-medium">Address </Label>
                  <input type="text" name="address" placeholder="Enter your address" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
              </div>

               <div>

                 <Label className="block text-sm font-medium">City </Label>
                  <input type="text" name="city" placeholder="Enter your city" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
              </div>
               <div>

                 <Label className="block text-sm font-medium">Zip Code </Label>
                  <input type="number"  name="zipCode" placeholder="Enter your zip code" className="w-full  border rounded-lg px-3 py-2 mt-1 " />
              </div>
              <Button type="submit" className="w-full mat-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-lg">Update Profile</Button>
             </form>


            </div>
          </div>

         </div>

        </TabsContent>
        <TabsContent value="Orders">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>View your order history here.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="current">Current Password</Label>
                <Input id="current" type="password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="new">New Password</Label>
                <Input id="new" type="password" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm">Confirm New Password</Label>
                <Input id="confirm" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;




// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import {
//   Tabs,
//   TabsContent,
//   TabsList,
//   TabsTrigger,
// } from "@/components/ui/tabs";

// const Profile = () => {
//   return (
//     <div className="container mx-auto py-24 ">
//       <Tabs defaultValue="account" className="w-full max-w-2xl">
//         <TabsList className="grid w-full grid-cols-2">
//           <TabsTrigger value="account" className="cursor-pointer bg-pink-600 ">
//             Profile
//           </TabsTrigger>

//           <TabsTrigger value="orders" className="cursor-pointer bg-pink-600">
//             Orders
//           </TabsTrigger>
//         </TabsList>

//         {/* Profile Tab */}
//         <TabsContent value="account"  >
//           <Card className=" bg-amber-500">
//             <CardHeader>
//               <CardTitle>Account</CardTitle>

//               <CardDescription>
//                 Make changes to your account here. Click save when you're done.
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">
//                   Name
//                 </Label>

//                 <Input
//                   id="name"
//                   placeholder="Enter your name"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="username">
//                   Username
//                 </Label>

//                 <Input
//                   id="username"
//                   placeholder="Enter your username"
//                 />
//               </div>
//             </CardContent>

//             <CardFooter>
//               <Button>
//                 Save changes
//               </Button>
//             </CardFooter>
//           </Card>
//         </TabsContent>

//         {/* Orders Tab */}
//         <TabsContent value="orders"  >
//           <Card className="bg-amber-500">
//             <CardHeader>
//               <CardTitle>Orders</CardTitle>

//               <CardDescription>
//                 View and manage your order details here.
//               </CardDescription>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div className="rounded-lg border p-4">
//                 <p className="font-medium">
//                   Order #12345
//                 </p>

//                 <p className="text-sm text-muted-foreground">
//                   Status: Delivered
//                 </p>
//               </div>

//               <div className="rounded-lg border p-4">
//                 <p className="font-medium">
//                   Order #12346
//                 </p>

//                 <p className="text-sm text-muted-foreground">
//                   Status: Processing
//                 </p>
//               </div>
//             </CardContent>

//             <CardFooter>
//               <Button variant="outline">
//                 View All Orders
//               </Button>
//             </CardFooter>
//           </Card>
//         </TabsContent>
//       </Tabs>
//     </div>
//   );
// };

// export default Profile;