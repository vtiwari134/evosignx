import axiosInstance from "../services/axiosInstance";


export const getDashboardMetrics = async () => {

  const response = await axiosInstance.get(
    "/dashboard/metrics",
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;

};


export const getWorkflowMetrics = async () => {

  const response = await axiosInstance.get(
    "/dashboard/workflows",
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;

};