import api from "@/lib/axios";

/**
 * Login User
 * POST /users/loginuser
 */
export async function loginUser(credentials) {
  try {
    const response = await api.post(
      "/users/loginuser",
      credentials,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data?.message ||
          "Invalid employee ID or password."
      );
    }

    throw new Error(
      "Unable to connect to the server. Please try again."
    );
  }
}