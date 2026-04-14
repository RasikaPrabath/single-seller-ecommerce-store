import api from "./api";

export const uploadService = {
  upload: (formData) =>
    api.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};