import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.1.46:8001/api",
});

export const searchFlights = async (params: any) => {
  try {
    const response = await API.get("/flights/search/", { params });

    console.log("RESPONSE:", response.data);

    return response.data;

  } catch (error: any) {
    console.log("ERROR COMPLETO:", error);
    console.log("ERROR RESPONSE:", error?.response);
    console.log("ERROR DATA:", error?.response?.data);

    return [];
  }
};