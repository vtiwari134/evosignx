import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { getProfile } from "../api/authApi";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const loadProfile = async () => {
    try {
      setLoading(true);

      const response = await getProfile();

      setUser(response.data);

      setError(null);
    } catch (err) {
      console.log(err);

      setError(err);

      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token =
      localStorage.getItem("access_token");

    if (token) {
      loadProfile();
    } else {
      setLoading(false);
    }
  }, []);

//     useEffect(() => {
//   const token = localStorage.getItem("access_token");

//   console.log("TOKEN:", token);

//   if (token) {
//     console.log("Calling loadProfile...");
//     loadProfile();
//   } else {
//     console.log("No token found");
//     setLoading(false);
//   }
// }, []);


  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        reloadProfile: loadProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);



// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
// } from "react";

// import { getProfile } from "../api/authApi";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // =========================
//   // LOAD PROFILE
//   // =========================
//   const loadProfile = async () => {
//     try {
//       setLoading(true);

//       const token = localStorage.getItem("access_token");

//       if (!token) {
//         setUser(null);
//         setError(null);
//         return;
//       }

//       console.log("Loading user profile...");

//       const response = await getProfile();

//       console.log("PROFILE RESPONSE:", response);

//       if (response?.success) {
//         setUser(response.data);
//         setError(null);
//       } else {
//         setUser(null);

//         setError(
//           new Error(
//             response?.message || "Failed to load profile"
//           )
//         );
//       }
//     } catch (err) {
//       console.error("PROFILE ERROR:", err);

//       setUser(null);
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // =========================
//   // INITIAL AUTH CHECK
//   // =========================
//   useEffect(() => {
//     const token = localStorage.getItem("access_token");

//     console.log("TOKEN EXISTS:", !!token);

//     if (token) {
//       console.log("Calling loadProfile...");
//       loadProfile();
//     } else {
//       console.log("No token found");
//       setLoading(false);
//     }
//   }, []);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         error,
//         reloadProfile: loadProfile,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   return useContext(AuthContext);
// };


// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
// } from "react";

// import { getProfile } from "../api/authApi";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {

//   const [user, setUser] = useState(null);

//   const [loading, setLoading] = useState(true);

//   const [error, setError] = useState(null);


//   /*
//   =====================================
//   LOAD USER PROFILE
//   =====================================
//   */

//   const loadProfile = async () => {

//     try {

//       setLoading(true);

//       const token =
//         localStorage.getItem("access_token");


//       // No token
//       if (!token) {

//         setUser(null);

//         setError(null);

//         return;

//       }


//       const response = await getProfile();


//       console.log(
//         "===== PROFILE RESPONSE ====="
//       );

//       console.log(response);


//       if (response?.success) {

//         setUser(response.data);

//         setError(null);

//       } else {

//         setUser(null);

//         setError(
//           new Error(
//             response?.message ||
//             "Failed to load profile"
//           )
//         );

//       }

//     } catch (err) {

//       console.error(
//         "PROFILE ERROR:",
//         err
//       );

//       setError(err);

//       setUser(null);

//     } finally {

//       setLoading(false);

//     }

//   };


//   /*
//   =====================================
//   INITIAL AUTH CHECK
//   =====================================
//   */

//   useEffect(() => {

//     const token =
//       localStorage.getItem("access_token");


//     if (token) {

//       console.log(
//         "Token found → loading profile"
//       );

//       loadProfile();

//     } else {

//       console.log(
//         "No token found"
//       );

//       setLoading(false);

//     }

//   }, []);


//   return (

//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         error,
//         reloadProfile: loadProfile,
//       }}
//     >

//       {children}

//     </AuthContext.Provider>

//   );

// };


// export const useAuth = () =>
//   useContext(AuthContext);