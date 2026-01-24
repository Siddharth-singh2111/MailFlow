import http from "@/services/http";
export const getCampaigns = () =>
  http.get("/campaigns").then((res) => res.data);

export const createCampaign = (data: any) =>
  http.post("/campaigns", data).then(res => res.data);

export const uploadRecipients = (id: string, file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return http.post(`/campaigns/${id}/upload`, formData);
};

export const getCampaignAnalytics = (id: string) =>
  http.get(`/campaigns/${id}/analytics`).then(res => res.data);
