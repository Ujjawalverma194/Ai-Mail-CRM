import { api, useMockApi } from '../services/api/apiClient';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Uploads a file to the server using multipart/form-data
 * @param {File} file - The file to upload
 * @param {string} endpoint - The API endpoint to send the file to
 * @param {Object} [additionalData] - Any extra fields to append to the FormData
 * @param {Function} [onUploadProgress] - Callback for upload progress
 * @returns {Promise<any>} Response from the server
 */
export const uploadFile = async (file, endpoint, additionalData = {}, onUploadProgress) => {
  if (useMockApi) {
    await delay(1500);
    return {
      success: true,
      data: {
        url: `https://mock-storage.com/${file.name}`,
        size: file.size,
        type: file.type
      }
    };
  }

  const formData = new FormData();
  formData.append('file', file);
  
  Object.keys(additionalData).forEach(key => {
    formData.append(key, additionalData[key]);
  });

  return api.post(endpoint, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    onUploadProgress
  });
};

/**
 * Convenience method for uploading CSV lists (e.g., Contacts import)
 */
export const uploadCSV = (file, onUploadProgress) => {
  return uploadFile(file, '/uploads/csv', { type: 'contacts' }, onUploadProgress);
};

/**
 * Convenience method for uploading Images (e.g., Template assets, Logos)
 */
export const uploadImage = (file, onUploadProgress) => {
  return uploadFile(file, '/uploads/images', {}, onUploadProgress);
};

/**
 * Convenience method for uploading general Attachments
 */
export const uploadAttachment = (file, onUploadProgress) => {
  return uploadFile(file, '/uploads/attachments', {}, onUploadProgress);
};
