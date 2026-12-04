import axiosInstance from "../services/axiosInstance";

/*
==================================
GET ALL WORKFLOWS
==================================
*/

export const getWorkflows = async (
  page = 1,
  pageSize = 10
) => {
  const response = await axiosInstance.get("/workflows", {
    params: {
      page,
      page_size: pageSize,
      schema: "esign",
    },
  });

  return response.data;
};

/*
==================================
CREATE WORKFLOW
==================================
*/

export const createWorkflow = async (data) => {
  const response = await axiosInstance.post(
    "/workflows?schema=esign",
    data
  );

  return response.data;
};

/*
==================================
GET WORKFLOW DETAILS
==================================
*/

export const getWorkflow = async (id) => {
  const response = await axiosInstance.get(
    `/workflows/${id}?schema=esign`
  );

  return response.data;
};

/*
==================================
UPDATE WORKFLOW
==================================
*/

export const updateWorkflow = async (
  id,
  data
) => {
  const response = await axiosInstance.put(
    `/workflows/${id}?schema=esign`,
    data
  );

  return response.data;
};

/*
==================================
DELETE WORKFLOW
==================================
*/

export const deleteWorkflow = async (id) => {
  const response = await axiosInstance.delete(
    `/workflows/${id}?schema=esign`
  );

  return response.data;
};

/*
==================================
LAUNCH WORKFLOW
==================================
*/

export const launchWorkflow = async (id) => {
  const response = await axiosInstance.post(
    `/workflows/${id}/launch?schema=esign`
  );

  return response.data;
};




/*
=====================================
PAUSE WORKFLOW
=====================================
*/

export const pauseWorkflow = async (id) => {

    const response =
        await axiosInstance.post(
            `/workflows/${id}/pause`
        );

    return response.data;

};

/*
=====================================
RESUME WORKFLOW
=====================================
*/

export const resumeWorkflow = async (id) => {

    const response =
        await axiosInstance.post(
            `/workflows/${id}/resume`
        );

    return response.data;

};

/*
=====================================
CANCEL WORKFLOW
=====================================
*/

export const cancelWorkflow = async (id) => {

    const response =
        await axiosInstance.post(
            `/workflows/${id}/cancel`
        );

    return response.data;

};