import axios from "axios";
import type { EnquiryData } from "../types/enquiry";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const submitEnquiry = async (
  data: EnquiryData
) => {
  try {
    const response = await axios.post(
      `${API_URL}/enquiry`,
      data
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ||
        "Failed to submit form"
      );
    }

    throw new Error("Failed to submit form");
  }
};



