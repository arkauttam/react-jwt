import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCredentials, clearAuth } from "../features/auth/authSlice";
import { refreshAccess } from "../auth/api/authApi";

export default function useBootstrapAuth() {
  const dispatch = useDispatch();

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const data = await refreshAccess();
        if (!mounted) return;

        dispatch(setCredentials({ access: data.access, user: data.user || null }));
      } catch {
        if (!mounted) return;
        dispatch(clearAuth());
      }
    })();

    return () => { mounted = false; };
  }, [dispatch]);
}
