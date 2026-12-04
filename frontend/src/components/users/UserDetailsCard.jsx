// import { Mail, Phone, User, Shield } from "lucide-react";

// const user = {
//   first_name: "Abhinav",
//   last_name: "Singh",
//   username: "abhinav",
//   email: "abhi@test.com",
//   phone: "9999999999",
//   role: "Admin",
//   status: "Active",
//   employee_code: "EMP-1001",
//   created_at: "28 Jun 2026",
//   updated_at: "29 Jun 2026",
// };

// const UserDetailsCard = () => {
//   return (
//     <div className="bg-white dark:bg-[#252B3B] rounded-2xl shadow-lg p-8">

//       <div className="flex items-center gap-5 mb-8">

//         <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
//           {user.first_name[0]}
//         </div>

//         <div>

//           <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
//             {user.first_name} {user.last_name}
//           </h2>

//           <p className="text-gray-500 dark:text-gray-400">
//             @{user.username}
//           </p>

//         </div>

//       </div>

//       <div className="grid md:grid-cols-2 gap-8">

//         <div className="space-y-6">

//           <div className="flex items-center gap-4">
//             <User className="text-blue-600" />
//             <div>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Employee Code
//               </p>
//               <p className="font-medium dark:text-white">
//                 {user.employee_code}
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <Mail className="text-blue-600" />
//             <div>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Email
//               </p>
//               <p className="font-medium dark:text-white">
//                 {user.email}
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <Phone className="text-blue-600" />
//             <div>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Phone
//               </p>
//               <p className="font-medium dark:text-white">
//                 {user.phone}
//               </p>
//             </div>
//           </div>

//         </div>

//         <div className="space-y-6">

//           <div className="flex items-center gap-4">
//             <Shield className="text-blue-600" />
//             <div>
//               <p className="text-sm text-gray-500 dark:text-gray-400">
//                 Role
//               </p>
//               <p className="font-medium dark:text-white">
//                 {user.role}
//               </p>
//             </div>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Status
//             </p>

//             <span className="inline-block mt-2 px-4 py-1 rounded-full bg-green-100 text-green-700 font-medium">
//               {user.status}
//             </span>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Created At
//             </p>

//             <p className="font-medium dark:text-white">
//               {user.created_at}
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-gray-500 dark:text-gray-400">
//               Updated At
//             </p>

//             <p className="font-medium dark:text-white">
//               {user.updated_at}
//             </p>
//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default UserDetailsCard;


import { Mail, Phone, User, Shield, Calendar } from "lucide-react";

const UserDetailsCard = ({ user }) => {

  console.log(user);
  
  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-2xl shadow-lg p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-center gap-6 mb-10">

        <div className="w-24 h-24 rounded-full overflow-hidden bg-blue-600 flex items-center justify-center text-white text-4xl font-bold shadow-md">

          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            user.first_name?.charAt(0).toUpperCase()
          )}

        </div>

        <div className="text-center sm:text-left">

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {user.first_name} {user.last_name}
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-1">
            @{user.username || "-"}
          </p>

        </div>

      </div>

      {/* Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Left Section */}
        <div className="space-y-7">

          <div className="flex items-start gap-4">
            <User className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Employee Code
              </p>

              <p className="font-semibold text-gray-900 dark:text-white">
                {user.employee_code || "-"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Email
              </p>

              <p className="font-semibold text-gray-900 dark:text-white break-all">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Phone
              </p>

              <p className="font-semibold text-gray-900 dark:text-white">
                {user.phone || "-"}
              </p>
            </div>
          </div>

        </div>

        {/* Right Section */}
        <div className="space-y-7">

          <div className="flex items-start gap-4">
            <Shield className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Role
              </p>

              <p className="font-semibold text-gray-900 dark:text-white">
                {user.roles?.[0]?.name ||
                  user.role?.name ||
                  user.role ||
                  "N/A"}
              </p>
            </div>
          </div>

          <div>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Status
            </p>

            <span
              className={`inline-block mt-2 px-4 py-1 rounded-full text-sm font-semibold ${
                user.is_active
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {user.is_active ? "Active" : "Inactive"}
            </span>

            

          </div>

          <div className="flex items-start gap-4">
            <Calendar className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Created At
              </p>

              <p className="font-semibold text-gray-900 dark:text-white">
                {user.created_at
                  ? new Date(user.created_at).toLocaleString()
                  : "-"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Calendar className="text-blue-600 mt-1" size={22} />

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Updated At
              </p>

              <p className="font-semibold text-gray-900 dark:text-white">
                {user.updated_at
                  ? new Date(user.updated_at).toLocaleString()
                  : "-"}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default UserDetailsCard;