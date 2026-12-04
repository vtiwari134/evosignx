import axiosInstance from "../services/axiosInstance";

/*
=====================================
GET ALL SIGNATORIES
=====================================
*/

export const getSignatories = async (
  page = 1,
  pageSize = 20
) => {
  const response = await axiosInstance.get(
    "/signatories",
    {
      params: {
        page,
        page_size: pageSize,
      },
    }
  );

  return response.data;
};

/*
=====================================
GET SINGLE SIGNATORY
=====================================
*/

// export const getSignatory = async (id) => {
//   const response = await axiosInstance.get(
//     `/signatories/${id}`
//   );

//   return response.data;
// };

export const getSignatory = async (id) => {

  const response = await axiosInstance.get(
    `/signatories/${id}`,
    {
      params: {
        schema: "esign",
      },
    }
  );

  return response.data;
};

/*
=====================================
CREATE SIGNATORY
=====================================
*/

export const createSignatory = async (data) => {
  const response = await axiosInstance.post(
    "/signatories",
    data
  );

  return response.data;
};

/*
=====================================
UPDATE SIGNATORY
=====================================
*/

export const updateSignatory = async (
  id,
  data
) => {
  const response = await axiosInstance.put(
    `/signatories/${id}`,
    data
  );

  return response.data;
};

/*
=====================================
DELETE SIGNATORY
=====================================
*/

export const deleteSignatory = async (id) => {
  const response = await axiosInstance.delete(
    `/signatories/${id}`
  );

  return response.data;
};

/*
=====================================
BULK IMPORT
=====================================
*/
export const bulkImportSignatories = async (
    signatories
) => {

    const response =
        await axiosInstance.post(

            "/signatories/bulk-import",

            {

                signatories,

            }

        );

    return response.data;

};