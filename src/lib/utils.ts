// import { redirect } from "next/navigation";

import axios, { type AxiosResponse } from "axios";
import { clsx, type ClassValue } from "clsx";
import { SignJWT, JWTPayload, decodeJwt } from "jose";
import { twMerge } from "tailwind-merge";

import { deleteCookie, getCookie } from "@/actions/cookies";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const secretKey = process.env.SECRET_KEY as string;
const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: JWTPayload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("48 hours from now")
    .sign(key);
}

export async function decrypt(input: string): Promise<JWTPayload> {
  const payload = decodeJwt(input);
  return payload;
}

export async function signup(formData: FormData) {
  const user = {
    email: formData.get("email"),
    password: formData.get("password"),
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    password_confirmation: formData.get("password_confirmation"),
    api_access_key: process.env.API_ACCESS_KEY,
  };
  axios
    .post("http://127.0.0.1:8000/api/save-user", user)
    .then(async (response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return user;
      }
      throw new Error("Failed to create user");
    });
  // .catch((error) => {
  //   // Handle error
  //   // console.error(error.response?.data || error.message);
  // });
}

export async function login(formData: FormData) {
  const user = {
    email: formData.get("email"),
    password: formData.get("password"),
    api_access_key: process.env.API_ACCESS_KEY,
  };
  axios
    .post("http://127.0.0.1:8000/api/login", user)
    .then(async (response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return user;
      }
      throw new Error("Failed to log in");
    });
  // .catch((error) => {
  //   // Handle error
  //   // console.error(error.response?.data || error.message);
  // });
}

export async function logout() {
  deleteCookie();
  const cookie = getCookie();
  if (!cookie) {
    return {
      success: true,
      message: "User logged out successfully",
    };
  }
}

export async function getUsers() {
  return axios
    .get("http://127.0.0.1:8000/api/get-users", {
      params: {
        api_access_key: process.env.API_ACCESS_KEY,
      },
    })
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return { users: response.data };
      }
      return "Failed to fetch users";
    });
}

export async function getUsersWithAddresses() {
  return axios
    .get("http://127.0.0.1:8000/api/get-users-with-addresses", {
      params: {
        api_access_key: process.env.API_ACCESS_KEY,
      },
    })
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return { users: response.data };
      }
      return "Failed to fetch users";
    });
}

export async function getUsersWithAddressesAndSubscriptions() {
  return axios
    .get(
      "http://127.0.0.1:8000/api/get-users-with-addresses-and-subscriptions",
      {
        params: {
          api_access_key: process.env.API_ACCESS_KEY,
        },
      },
    )
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return { users: response.data };
      }
      return "Failed to fetch users";
    });
}

export async function getUserWithAddressesAndSubscriptions(id: string) {
  return axios
    .get(
      `http://127.0.0.1:8000/api/get-user-with-addresses-and-subscriptions/${id}`,
      {
        params: {
          api_access_key: process.env.API_ACCESS_KEY,
        },
      },
    )
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        console.log({ user: response.data });
        return { user: response.data };
      }
      return "Failed to fetch user";
    });
}

export async function deleteUser(userId: string) {
  const headers = {
    "Content-Type": "application/json",
  };

  // Request body (data to send)
  const requestBody = {
    api_access_key: process.env.API_ACCESS_KEY, // Send the task ID to delete
    userId: userId,
  };
  axios
    .delete(`http://127.0.0.1:8000/api/user/delete`, {
      headers: headers,
      data: requestBody,
    })
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results) {
        return true;
      }
      return false;
    });
}

export async function getStreamApps() {
  return axios
    .get("http://127.0.0.1:8000/api/get-streamapps", {
      params: {
        api_access_key: process.env.API_ACCESS_KEY,
      },
    })
    .then((response: AxiosResponse) => {
      const results = checkResults(response);
      if (results === true) {
        return { streamApps: response.data };
      }
      return "Failed to fetch stream apps";
    })
    .catch((error) => {
      return error;
    });
}

export function checkResults(results: AxiosResponse) {
  if (results.status === 200) {
    return true;
  }
  return false;
}
