import moment from "moment";
import { apiSlice } from "../api/apiSlice";
import { saveAuthData } from "./authSlice";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (formData) => ({
        url: "/masjid/login",
        method: "POST",
        body: formData,
      }),
      async onQueryStarted(_arg, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          const results = data?.data;
          console.log("results", results);
          const currentDate = moment();
          const futureDate = currentDate.add(30, "days");
          const expireAt = futureDate.unix();
          dispatch(saveAuthData({ ...results, expireAt }));
          const auth = await dispatch(
            authApi.endpoints.getProfile.initiate({
              forceRefetch: true,
            })
          ).unwrap();
          dispatch(saveAuthData(auth?.data));
        } catch (error) {
          console.error("Error", error);
          return { error };
        }
      },
    }),

    getProfile: builder.query({
      query: () => ({
        url: `/masjid/profile`,
      }),
    }),
  }),
});

export const { useLoginMutation, useGetProfileQuery } = authApi;
