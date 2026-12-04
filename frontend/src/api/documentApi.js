import axiosInstance from "../services/axiosInstance";

/*
========================================
LIST DOCUMENTS
GET /documents
========================================
*/

export const getDocuments = async (
  page = 1,
  pageSize = 10
) => {

  const response = await axiosInstance.get(
    "/documents",
    {
      params: {
        page,
        page_size: pageSize,
        schema: "esign",
      },
    }
  );

  return response.data;
};

/*
========================================
UPLOAD DOCUMENT
POST /documents/upload
========================================
*/

export const uploadDocument = async (
  formData,
  onUploadProgress
) => {

  const response = await axiosInstance.post(
    "/documents/upload?schema=esign",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },

      onUploadProgress,
    }
  );

  return response.data;
};

/*
========================================
GET DOCUMENT
GET /documents/:id
========================================
*/

export const getDocument = async (
  documentId
) => {

  const response = await axiosInstance.get(
    `/documents/${documentId}?schema=esign`
  );

  return response.data;
};

/*
========================================
UPDATE DOCUMENT
PUT /documents/:id
========================================
*/

export const updateDocument = async (
  documentId,
  data
) => {

  const response = await axiosInstance.put(
    `/documents/${documentId}?schema=esign`,
    data
  );

  return response.data;
};

/*
========================================
DELETE DOCUMENT
DELETE /documents/:id
========================================
*/

export const deleteDocument = async (
  documentId
) => {

  const response = await axiosInstance.delete(
    `/documents/${documentId}?schema=esign`
  );

  return response.data;
};

/*
========================================
DOWNLOAD DOCUMENT
GET /documents/:id/download
========================================
*/

export const downloadDocument = async (
  documentId
) => {

  const response = await axiosInstance.get(
    `/documents/${documentId}/download?schema=esign`,
    {
      responseType: "blob",
    }
  );

  return response;
};

/*
========================================
UPLOAD NEW VERSION
POST /documents/:id/versions
========================================
*/

export const uploadNewVersion = async (
  documentId,
  formData
) => {

  const response = await axiosInstance.post(
    `/documents/${documentId}/versions?schema=esign`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};