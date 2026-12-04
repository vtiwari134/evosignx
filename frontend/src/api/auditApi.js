// import axiosInstance from "../services/axiosInstance";

// // Get Audit Logs
// export const getAuditLogs = async (params = {}) => {
//   const response = await axiosInstance.get("/audit", {
//     params,
//   });

//   return response.data;
// };

// // Get Audit Statistics
// export const getAuditStats = async () => {
//   const response = await axiosInstance.get("/audit/stats");

//   return response.data;
// };

import axiosInstance from "../services/axiosInstance";

// Get Audit Logs
export const getAuditLogs = async (params = {}) => {
  console.log("===== CALLING AUDIT LOG API =====");

  try {
    const response = await axiosInstance.get("/audit", {
      params: {
        schema: "esign",
        ...params,
      },
    });

    console.log("SUCCESS");
    console.log(response);

    return response.data;
  } catch (err) {
    console.log("FAILED");
    console.log(err);
    console.log(err.response);

    throw err;
  }
};

// Get Audit Stats
export const getAuditStats = async () => {
  console.log("===== CALLING AUDIT STATS API =====");

  try {
    const response = await axiosInstance.get("/audit/stats", {
      params: {
        schema: "esign",
      },
    });

    console.log("SUCCESS");
    console.log(response);

    return response.data;
  } catch (err) {
    console.log("FAILED");
    console.log(err);
    console.log(err.response);

    throw err;
  }
};