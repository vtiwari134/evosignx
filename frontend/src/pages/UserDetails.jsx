// // import DashboardLayout from "../layout/DashboardLayout";
// // import BackButton from "../components/common/BackButton";
// // import UserDetailsCard from "../components/users/UserDetailsCard";

// // const UserDetails = () => {
// //   return (
// //     <DashboardLayout>
// //       <div className="max-w-6xl mx-auto">

// //         <BackButton />

// //         <div className="mb-8">

// //           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
// //             User Details
// //           </h1>

// //           <p className="text-gray-500 dark:text-gray-400 mt-2">
// //             View complete information about the selected user.
// //           </p>

// //         </div>

// //         <UserDetailsCard />

// //       </div>
// //     </DashboardLayout>
// //   );
// // };

// // export default UserDetails;


// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// import DashboardLayout from "../layout/DashboardLayout";
// import BackButton from "../components/common/BackButton";
// import UserDetailsCard from "../components/users/UserDetailsCard";

// import { getUser } from "../api/userApi";

// const UserDetails = () => {
//   const { id } = useParams();

//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     loadUser();
//   }, [id]);

//   const loadUser = async () => {
//     try {
//       const response = await getUser(id);

//       // Adjust this if your API response shape is different
//       setUser(response.data);
//     } catch (error) {
//       console.error(error);
//       alert("Unable to load user details.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <DashboardLayout>
//         <div className="p-10 text-center dark:text-white">
//           Loading user details...
//         </div>
//       </DashboardLayout>
//     );
//   }

//   if (!user) {
//     return (
//       <DashboardLayout>
//         <div className="p-10 text-center text-red-500">
//           User not found.
//         </div>
//       </DashboardLayout>
//     );
//   }

//   console.log(user);

//   return (
//     <DashboardLayout>
//       <div className="max-w-6xl mx-auto">

//         <BackButton />

//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
//             User Details
//           </h1>

//           <p className="text-gray-500 dark:text-gray-400 mt-2">
//             View complete information about the selected user.
//           </p>
//         </div>

//         <UserDetailsCard user={user} />

//       </div>
//     </DashboardLayout>
//   );
// };

// export default UserDetails;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import UserDetailsCard from "../components/users/UserDetailsCard";

import { getUser } from "../api/userApi";

const UserDetails = () => {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const response = await getUser(id);

      console.log("User Details API:", response.data);

      const apiUser = response.data;

      // Split full name if first_name & last_name are missing
      const names = apiUser.full_name
        ? apiUser.full_name.trim().split(" ")
        : [];

      const normalizedUser = {
        ...apiUser,

        first_name:
          apiUser.first_name ||
          names[0] ||
          "",

        last_name:
          apiUser.last_name ||
          names.slice(1).join(" ") ||
          "",

        full_name:
          apiUser.full_name ||
          `${apiUser.first_name || ""} ${apiUser.last_name || ""}`.trim(),

        username:
          apiUser.username ||
          apiUser.email?.split("@")[0] ||
          "-",

        role:
          apiUser.roles?.[0]?.name ||
          apiUser.role?.name ||
          apiUser.role ||
          apiUser.role_name ||
          "N/A",

        is_active:
          apiUser.is_active ??
          apiUser.active ??
          (typeof apiUser.status === "string"
            ? apiUser.status.toLowerCase() === "active"
            : true),

        employee_code:
          apiUser.employee_code || "-",
      };

      console.log("Normalized User:", normalizedUser);

      setUser(normalizedUser);
    } catch (error) {
      console.error(error);
      alert("Unable to load user details.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <p className="text-lg font-medium dark:text-white">
            Loading user details...
          </p>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <p className="text-red-500 text-lg font-medium">
            User not found.
          </p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <BackButton />

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            User Details
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            View complete information about the selected user.
          </p>
        </div>

        <UserDetailsCard user={user} />

      </div>
    </DashboardLayout>
  );
};

export default UserDetails;