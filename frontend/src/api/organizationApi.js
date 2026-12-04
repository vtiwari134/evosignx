import axiosInstance from "../services/axiosInstance";

/*
========================================
CREATE ORGANIZATION
POST /api/v1/organizations
========================================
*/

export const createOrganization = async (organizationData) => {
  const response = await axiosInstance.post(
    "/organizations",
    organizationData,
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
LIST ORGANIZATIONS
GET /api/v1/organizations
========================================
*/

export const getOrganizations = async (
  page = 1,
  pageSize = 20
) => {
  const response = await axiosInstance.get(
    "/organizations",
    {
      params: {
        schema: "esign",
        page,
        page_size: pageSize,
      },
    }
  );

  return response.data;
};


/*
========================================
GET ORGANIZATION
GET /api/v1/organizations/{org_id}
========================================
*/

export const getOrganization = async (orgId) => {
  const response = await axiosInstance.get(
    `/organizations/${orgId}`,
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
UPDATE ORGANIZATION
PUT /api/v1/organizations/{org_id}
========================================
*/

export const updateOrganization = async (
  orgId,
  organizationData
) => {
  const response = await axiosInstance.put(
    `/organizations/${orgId}`,
    organizationData,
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
DELETE ORGANIZATION
DELETE /api/v1/organizations/{org_id}
========================================
*/

export const deleteOrganization = async (orgId) => {
  const response = await axiosInstance.delete(
    `/organizations/${orgId}`,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};