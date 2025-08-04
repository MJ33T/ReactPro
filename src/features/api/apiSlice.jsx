import { envConfig } from "@/services";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../auth/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: envConfig.baseUrl,
  prepareHeaders: async (headers, { getState, endpoint }) => {
    // console.log("-----------------------" + getState()?.auth?.auth?.token);
    const token = getState()?.auth?.auth?.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Accept", "application/json");
    return headers;
  },
});

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: async (args, api, extraOptions) => {
      const result = await baseQuery(args, api, extraOptions);
      const response = result?.error?.data?.error;
      if (response === "Invalid token" || response === "Unauthorized") {
        api.dispatch(logout());
      }
      return result;
    },
    tagTypes: [],
    endpoints: (builder) => ({}),
  });
