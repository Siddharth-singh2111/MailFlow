import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";
const API_URL = `${API_BASE}/campaigns`;

// Helper to get token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      // Axios automatically sets 'Content-Type': 'multipart/form-data' 
      // when you pass a FormData object, so we don't need to force it here.
    },
  };
};

export const getCampaigns = async () => {
  const res = await axios.get(API_URL, getAuthHeaders());
  return res.data;
};

// 👇 UPDATE THIS FUNCTION
export const createCampaign = async (data: FormData | any) => {
  const res = await axios.post(API_URL, data, getAuthHeaders());
  return res.data;
};

export const getCampaignAnalytics = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}/analytics`, getAuthHeaders());
  return res.data;
};

export const uploadRecipients = async (id: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file); // Must match 'upload.single("file")' in backend

  const res = await axios.post(
    `${API_URL}/${id}/upload`,
    formData,
    getAuthHeaders()
  );
  return res.data;
};