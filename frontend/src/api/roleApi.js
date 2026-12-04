import axiosInstance from "../services/axiosInstance";

/*
========================================
GET ALL ROLES
========================================
*/

export const getRoles = async (params = {}) => {
  const response = await axiosInstance.get("/roles", {
    params: {
      schema: "esign",
      ...params,
    },
  });

  return response.data;
};


/*
========================================
GET ROLE BY ID
========================================
*/

export const getRoleById = async (roleId) => {
  const response = await axiosInstance.get(
    `/roles/${roleId}`,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};


/*
========================================
CREATE ROLE
========================================
*/

export const createRole = async (payload) => {
  const response = await axiosInstance.post(
    "/roles",
    payload,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};


/*
========================================
UPDATE ROLE
========================================
*/

export const updateRole = async (
  roleId,
  payload
) => {
  const response = await axiosInstance.put(
    `/roles/${roleId}`,
    payload,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};


/*
========================================
DELETE ROLE
========================================
*/

export const deleteRole = async (roleId) => {
  const response = await axiosInstance.delete(
    `/roles/${roleId}`,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};


/*
========================================
GET ALL PERMISSIONS
========================================
*/

export const getPermissions = async () => {
  const response = await axiosInstance.get(
    "/roles/permissions/all",
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};


/*
========================================
ASSIGN PERMISSIONS
========================================
*/

export const assignPermissions = async (
  roleId,
  permissionIds
) => {

  /*
  Backend expects:
  
  permission_ids: [1, 2, 3]

  Make sure IDs are numbers.
  */

  const numericPermissionIds =
    permissionIds.map((id) => Number(id));

  const response = await axiosInstance.put(
    `/roles/${roleId}/permissions`,
    {
      permission_ids: numericPermissionIds,
    },
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};