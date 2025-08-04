// import { decryptValue, errorNotify } from "@/services";
import moment from "moment";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { authApi } from "../features/auth/authApi";
import { logout, saveAuthData } from "../features/auth/authSlice";

export default function useAuthCheck() {
  const dispatch = useDispatch();
  const [authChecked, setAuthChecked] = useState(false);

  const getAuthUserData = async () => {
    const localAuth = localStorage?.getItem("jazakallah_mmp");
    if (localAuth) {
      const { data } = decryptValue(localAuth);
      const auth = JSON.parse(data);
      const currentTimestamp = moment().unix();
      const checkExpire = auth?.expireAt > currentTimestamp;
      if (auth?.token) {
        if (checkExpire) {
          dispatch(saveAuthData(auth));
          const data = await dispatch(
            authApi.endpoints.getProfile.initiate(auth?.staff_id)
          );
          const newAuth = {
            ...auth,
            ...data?.data?.data,
          };
          dispatch(saveAuthData(newAuth));
        } else {
          dispatch(logout());
          errorNotify("Login Session Expired");
        }
      } else {
        dispatch(logout());
      }
    }
    setAuthChecked(true);
  };

  useEffect(() => {
    getAuthUserData();
  }, [dispatch, setAuthChecked]);
  return authChecked;
}
