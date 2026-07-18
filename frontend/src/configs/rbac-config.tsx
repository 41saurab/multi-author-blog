import { useContext, useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { AuthContext } from "@/context/auth-context";
import { authSvc } from "@/pages/auth/auth-service";
import type { Role } from "@/types";

export const RequireAuth = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useContext(AuthContext);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login to continue");
      navigate(`/login?redirectTo=${encodeURIComponent(location.pathname)}`);
      return;
    }

    authSvc
      .getLoggedInUserDetail()
      .then((res) => {
        setAuth({ loggedInUser: res.data });
        setLoading(false);
      })
      .catch(() => {
        toast.error("Session expired, please login again");
        navigate(`/login?redirectTo=${encodeURIComponent(location.pathname)}`);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner className="size-6" />
      </div>
    );
  }

  return <>{children}</>;
};

const AllowedBy = ({ role, component }: { role: Role[]; component: ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useContext(AuthContext);

  const checkLoggedInUser = async () => {
    try {
      const loggedInUserDetail = await authSvc.getLoggedInUserDetail();

      if (role.includes(loggedInUserDetail.data.role)) {
        setAuth({ loggedInUser: loggedInUserDetail.data });
        setLoading(false);
      } else {
        setLoading(false);
        toast.warning("You are not allowed to access this page");
        navigate("/");
      }
    } catch {
      setLoading(false);
      toast.error("Error while checking logged in user");
      navigate("/login");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token") || null;
    if (token) {
      checkLoggedInUser();
    } else {
      toast.error("You are logged out");
      navigate(`/login?redirectTo=${encodeURIComponent(location.pathname)}`);
    }
  }, []);

  return <>{loading ? <Spinner /> : <>{component}</>}</>;
};

export default AllowedBy;
