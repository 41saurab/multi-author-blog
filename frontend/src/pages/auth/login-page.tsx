import { FormBtnComponent } from "@/components/buttons/button-component";
import { InputComponent, InputLabelComponent, PasswordInputComponent } from "@/components/form/form-components";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { authSvc } from "./auth-service";
import { toast } from "sonner";
import { setErrorInfo } from "@/utilities/helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const loginDTO = Yup.object({
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const LoginPage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [query] = useSearchParams();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(loginDTO),
  });

  const { mutateAsync: loginMutation, isPending } = useMutation({
    mutationFn: authSvc.login,
  });

  const loginEvent = async (data: any) => {
    try {
      const response = await loginMutation(data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("refresh", response.data.refreshToken);

      queryClient.setQueryData(["me"], response.data.user);
      toast.success("Logged in successfully");

      const redirectTo = query.get("redirectTo");
      navigate(redirectTo || "/");
    } catch (exception) {
      setErrorInfo(exception, setError);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const cachedUser = queryClient.getQueryData(["me"]);

    if (token && cachedUser) {
      navigate("/");
    }
  }, []);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted px-4">
      <div className="flex w-full max-w-sm flex-col">
        <div className={cn("flex flex-col")}>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-display">Welcome back</CardTitle>
              <CardDescription>Sign in to keep writing.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(loginEvent)}>
                <FieldGroup>
                  <Field>
                    <InputLabelComponent htmlFor="email" label="Email" />
                    <InputComponent control={control} errorMsg={errors.email?.message} name={"email"} placeholder="you@example.com" type={"email"} />
                  </Field>

                  <Field className="mb-4">
                    <InputLabelComponent htmlFor="password" label="Password" />
                    <PasswordInputComponent control={control} name={"password"} placeholder="Enter password" errorMsg={errors.password?.message} showPasswordField={true} />
                    <NavLink to={"/forgot-password"} className="w-full flex justify-end text-xs text-muted-foreground hover:underline">
                      Forgot password?
                    </NavLink>
                  </Field>

                  <Field>
                    <FormBtnComponent label={"Login"} loading={isPending} />
                    <FieldDescription className="text-center">
                      Don't have an account?{" "}
                      <NavLink to={"/sign-up"} className="text-primary hover:underline">
                        Sign up
                      </NavLink>
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
