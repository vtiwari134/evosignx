// // import { useState } from "react";

// // const EditUserForm = () => {

// //   const [formData, setFormData] = useState({

// //     first_name: "Abhinav",

// //     last_name: "Singh",

// //     username: "abhinav",

// //     email: "abhi@test.com",

// //     phone: "9999999999",

// //   });

// //   const handleChange = (e) => {

// //     setFormData({

// //       ...formData,

// //       [e.target.name]: e.target.value,

// //     });

// //   };

// //   const handleSubmit = (e) => {

// //     e.preventDefault();

// //     console.log(formData);

// //     alert("Update API will be integrated.");

// //   };

// //   return (

// //     <form
// //       onSubmit={handleSubmit}
// //       className="
// //       bg-white
// //       dark:bg-[#252B3B]
// //       rounded-2xl
// //       shadow-lg
// //       p-8
// //       space-y-6
// //       "
// //     >

// //       <div className="grid md:grid-cols-2 gap-6">

// //         <div>

// //           <label className="block mb-2 font-medium dark:text-white">

// //             First Name

// //           </label>

// //           <input
// //             type="text"
// //             name="first_name"
// //             value={formData.first_name}
// //             onChange={handleChange}
// //             className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
// //           />

// //         </div>

// //         <div>

// //           <label className="block mb-2 font-medium dark:text-white">

// //             Last Name

// //           </label>

// //           <input
// //             type="text"
// //             name="last_name"
// //             value={formData.last_name}
// //             onChange={handleChange}
// //             className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
// //           />

// //         </div>

// //       </div>

// //       <div className="grid md:grid-cols-2 gap-6">

// //         <div>

// //           <label className="block mb-2 font-medium dark:text-white">

// //             Username

// //           </label>

// //           <input
// //             type="text"
// //             name="username"
// //             value={formData.username}
// //             onChange={handleChange}
// //             className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
// //           />

// //         </div>

// //         <div>

// //           <label className="block mb-2 font-medium dark:text-white">

// //             Email

// //           </label>

// //           <input
// //             type="email"
// //             name="email"
// //             value={formData.email}
// //             onChange={handleChange}
// //             className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
// //           />

// //         </div>

// //       </div>

// //       <div>

// //         <label className="block mb-2 font-medium dark:text-white">

// //           Phone

// //         </label>

// //         <input
// //           type="text"
// //           name="phone"
// //           value={formData.phone}
// //           onChange={handleChange}
// //           className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
// //         />

// //       </div>

// //       <div className="flex justify-end">

// //         <button
// //           type="submit"
// //           className="
// //           bg-blue-600
// //           hover:bg-blue-700
// //           text-white
// //           px-8
// //           py-3
// //           rounded-lg
// //           transition
// //           "
// //         >

// //           Update User

// //         </button>

// //       </div>

// //     </form>

// //   );

// // };

// // export default EditUserForm;


// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { getUser, updateUser } from "../../api/userApi";

// const EditUserForm = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [loadingPage, setLoadingPage] = useState(true);
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     first_name: "",
//     last_name: "",
//     username: "",
//     email: "",
//     phone: "",
//     avatar_url: "",
//     is_active: true,
//   });

//   useEffect(() => {
//     loadUser();
//   }, []);

//   const loadUser = async () => {
//     try {
//       const response = await getUser(id);

//       const user = response.data;

//       setFormData({
//         first_name: user.first_name || "",
//         last_name: user.last_name || "",
//         username: user.username || "",
//         email: user.email || "",
//         phone: user.phone || "",
//         avatar_url: user.avatar_url || "",
//         is_active: user.is_active ?? true,
//       });
//     } catch (error) {
//       console.log(error);
//       alert("Unable to load user.");
//     } finally {
//       setLoadingPage(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setLoading(true);

//     const payload = {
//       first_name: formData.first_name,
//       last_name: formData.last_name,
//       phone: formData.phone,
//       avatar_url: formData.avatar_url,
//       is_active: formData.is_active,
//     };

//     try {
//       await updateUser(id, payload);

//       alert("User Updated Successfully");

//       navigate("/users");
//     } catch (error) {
//       console.log(error);

//       if (error.response?.data?.detail) {
//         alert(
//           error.response.data.detail
//             .map((item) => item.msg)
//             .join("\n")
//         );
//       } else {
//         alert("Unable to update user.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loadingPage) {
//     return (
//       <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8 text-center dark:text-white">
//         Loading user...
//       </div>
//     );
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="bg-white dark:bg-[#252B3B] rounded-xl shadow-lg p-8 space-y-6"
//     >
//       {/* First Name & Last Name */}

//       <div className="grid md:grid-cols-2 gap-6">

//         <div>
//           <label className="block mb-2 font-medium dark:text-white">
//             First Name
//             <span className="text-red-500 ml-1">*</span>
//           </label>

//           <input
//             type="text"
//             name="first_name"
//             required
//             value={formData.first_name}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-medium dark:text-white">
//             Last Name
//             <span className="text-red-500 ml-1">*</span>
//           </label>

//           <input
//             type="text"
//             name="last_name"
//             required
//             value={formData.last_name}
//             onChange={handleChange}
//             className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
//           />
//         </div>

//       </div>

//       {/* Username & Email */}

//       <div className="grid md:grid-cols-2 gap-6">

//         <div>
//           <label className="block mb-2 font-medium dark:text-white">
//             Username
//           </label>

//           <input
//             type="text"
//             value={formData.username}
//             disabled
//             className="w-full border rounded-lg p-3 bg-gray-100 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
//           />
//         </div>

//         <div>
//           <label className="block mb-2 font-medium dark:text-white">
//             Email
//           </label>

//           <input
//             type="email"
//             value={formData.email}
//             disabled
//             className="w-full border rounded-lg p-3 bg-gray-100 dark:bg-gray-800 dark:text-gray-400 cursor-not-allowed"
//           />
//         </div>

//       </div>

//       {/* Phone */}

//       <div>

//         <label className="block mb-2 font-medium dark:text-white">
//           Phone
//           <span className="text-red-500 ml-1">*</span>
//         </label>

//         <input
//           type="text"
//           name="phone"
//           required
//           value={formData.phone}
//           onChange={handleChange}
//           className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
//         />

//       </div>

//       {/* Avatar */}

//       <div>

//         <label className="block mb-2 font-medium dark:text-white">
//           Avatar URL
//         </label>

//         <input
//           type="text"
//           name="avatar_url"
//           value={formData.avatar_url}
//           onChange={handleChange}
//           placeholder="https://example.com/avatar.png"
//           className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
//         />

//       </div>

//       {/* Active */}

//       <div className="flex items-center gap-3">

//         <input
//           type="checkbox"
//           name="is_active"
//           checked={formData.is_active}
//           onChange={handleChange}
//           className="w-5 h-5"
//         />

//         <label className="font-medium dark:text-white">
//           Active User
//         </label>

//       </div>

//       {/* Buttons */}

//       <div className="flex justify-end gap-4">

//         <button
//           type="button"
//           onClick={() => navigate("/users")}
//           className="px-6 py-3 rounded-lg border dark:border-gray-600 dark:text-white"
//         >
//           Cancel
//         </button>

//         <button
//           type="submit"
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white px-8 py-3 rounded-lg transition"
//         >
//           {loading ? "Updating..." : "Update User"}
//         </button>

//       </div>

//     </form>
//   );
// };

// export default EditUserForm;



import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUser, updateUser } from "../../api/userApi";

const EditUserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loadingPage, setLoadingPage] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    avatar_url: "",
    is_active: true,
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const response = await getUser(id);

      // If your API returns { success, data: {...} }
      const user = response.data;

      setFormData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone: user.phone || "",
        avatar_url: user.avatar_url || "",
        is_active: user.is_active ?? true,
      });
    } catch (error) {
      console.log(error);
      alert("Unable to load user details.");
    } finally {
      setLoadingPage(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   setLoading(true);

  //   try {
  //     await updateUser(id, formData);

  //     alert("User updated successfully.");

  //     navigate("/users");
  //   } catch (error) {
  //     console.log(error);

  //     if (error.response?.data?.detail) {
  //       alert(
  //         error.response.data.detail
  //           .map((item) => item.msg)
  //           .join("\n")
  //       );
  //     } else {
  //       alert("Unable to update user.");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // const payload = {
    //   first_name: formData.first_name,
    //   last_name: formData.last_name,
    //   phone: formData.phone,
    //   avatar_url: formData.avatar_url,
    //   is_active: formData.is_active,
    // };

    const payload = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      full_name: `${formData.first_name} ${formData.last_name}`.trim(),
      phone: formData.phone,
      avatar_url: formData.avatar_url,
      is_active: formData.is_active,
    };

    console.log(payload);

    await updateUser(id, payload);

    console.log("Updating User ID:", id);
    console.log("Update Payload:", payload);

    try {
      const response = await updateUser(id, payload);

      // console.log("Update Response:", response);
      console.log("Update Response Data:", response.data);
      console.log(JSON.stringify(response.data, null, 2));

      alert("User updated successfully.");

      navigate("/users");
    } catch (error) {
      console.log("Update Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);
      }

      alert("Unable to update user.");
    } finally {
      setLoading(false);
    }
  };

  if (loadingPage) {
    return (
      <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8 text-center dark:text-white">
        Loading user...
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#252B3B] rounded-2xl shadow-lg p-8 space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium dark:text-white">
            First Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Last Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium dark:text-white">
          Phone <span className="text-red-500">*</span>
        </label>

        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium dark:text-white">
          Avatar URL
        </label>

        <input
          type="text"
          name="avatar_url"
          value={formData.avatar_url}
          onChange={handleChange}
          placeholder="https://example.com/avatar.png"
          className="w-full rounded-lg border p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          name="is_active"
          checked={formData.is_active}
          onChange={handleChange}
          className="w-5 h-5 accent-blue-600"
        />

        <label className="font-medium dark:text-white">
          Active User
        </label>
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => navigate("/users")}
          className="px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white px-8 py-3 rounded-lg transition"
        >
          {loading ? "Updating..." : "Update User"}
        </button>
      </div>
    </form>
  );
};

export default EditUserForm;