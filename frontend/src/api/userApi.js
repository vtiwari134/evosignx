import axiosInstance from "../services/axiosInstance";

/*
==================================
CREATE USER
POST /users?schema=esign
==================================
*/

export const createUser = async (userData) => {
  const response = await axiosInstance.post(
    "/users?schema=esign",
    userData
  );

  return response.data;
};

/*
==================================
SEARCH USERS
GET /users/search
==================================
*/

// export const searchUsers = async (
//   query = "",
//   page = 1,
//   pageSize = 20
// ) => {
//   const response = await axiosInstance.get(
//     `/users/search?q=${query}&page=${page}&page_size=${pageSize}&schema=esign`
//   );

//   return response.data;
// };

export const searchUsers = async (
  query = "",
  page = 1,
  pageSize = 20
) => {

  const response = await axiosInstance.get(
    "/users/search",
    {
      params: {
        q: query,
        page,
        page_size: pageSize,
        schema: "esign",
      },
    }
  );

  return response.data;

};

/*
==================================
GET USER DETAILS
GET /users/:id
==================================
*/

export const getUser = async (userId) => {
  const response = await axiosInstance.get(
    `/users/${userId}?schema=esign`
  );

  return response.data;
};

/*
==================================
UPDATE USER
PUT /users/:id
==================================
*/

export const updateUser = async (
  userId,
  userData
) => {
  const response = await axiosInstance.put(
    `/users/${userId}?schema=esign`,
    userData
  );

  return response.data;
};

/*
==================================
CHANGE PASSWORD
POST /auth/change-password
==================================
*/

export const changePassword = async (
  passwordData
) => {
  const response = await axiosInstance.post(
    "/auth/change-password",
    passwordData
  );

  return response.data;
};

/*
==================================
GET ROLE
GET /roles/:id
==================================
*/

export const getRole = async (
  roleId
) => {
  const response = await axiosInstance.get(
    `/roles/${roleId}`
  );

  return response.data;
};



/*
====================================
LIST ROLES
GET /roles
====================================
*/

export const getRoles = async () => {
  const response = await axiosInstance.get(
    "/roles?schema=esign"
  );

  return response.data;
};


/*
==================================
ACTIVATE USER
==================================
*/

export const activateUser = async (userId) => {

  const response = await axiosInstance.post(
    `/users/${userId}/activate?schema=esign`
  );

  return response.data;

};


/*
==================================
DEACTIVATE USER
==================================
*/

export const deactivateUser = async(userId)=>{

    const response=await axiosInstance.post(

        `/users/${userId}/deactivate?schema=esign`

    );

    return response.data;

}


/*
==================================
DELETE USER
==================================
*/

export const deleteUser=async(userId)=>{

    const response=await axiosInstance.delete(

        `/users/${userId}?schema=esign`

    );

    return response.data;

}


// ==============================
// GET ALL USERS
// ==============================

export const getUsers = async (
  page = 1,
  pageSize = 20
) => {
  const response = await axiosInstance.get("/users", {
    params: {
      page,
      page_size: pageSize,
      schema: "esign",
    },
  });

  return response.data;
};