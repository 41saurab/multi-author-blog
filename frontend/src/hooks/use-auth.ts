import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authSvc } from "@/pages/auth/auth-service";

export const useAuth = () => {
  const queryClient = useQueryClient();

  const token = localStorage.getItem("token");

  const authQuery = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const response = await authSvc.getLoggedInUserDetail();
      localStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    },
    enabled: !!token,
    retry: false,
  });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    queryClient.removeQueries({ queryKey: ["me"] });

    window.location.href = "/login";
  };

  return {
    loggedInUser: authQuery.data,
    isLoading: authQuery.isLoading,
    logout,
  };
};
