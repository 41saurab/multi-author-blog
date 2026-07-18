import { FormBtnComponent } from "@/components/buttons/button-component";
import { InputLabelComponent, PasswordInputComponent } from "@/components/form/form-components";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { authSvc } from "./auth-service";
import { toast } from "sonner";
import { setErrorInfo } from "@/utilities/helpers";

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [query] = useSearchParams();

  const loginDTO = Yup.object({
    newPassword: Yup.string().required("Password is required").min(8, "").max(50, ""),
    confirmPassword: Yup.string().oneOf([Yup.ref("newPassword")], "Passwords must match"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(loginDTO),
  });

  const loginEvent = async (data: any) => {
    setLoading(true);
    try {
      const email = query.get("email");
      const token = query.get("token");

      data.email = email;
      data.token = token;
      await authSvc.resetPassword(data);

      navigate("/login");
      toast.success("Password reset successfully, please login with new password");
    } catch (exception) {
      setErrorInfo(exception, setError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center  bg-muted">
      <div className="flex w-full max-w-sm flex-col">
        <div className={cn("flex flex-col ")}>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-xl underline">Reset Password</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(loginEvent)}>
                <FieldGroup>
                  <Field className="mb-4">
                    <InputLabelComponent htmlFor="newPassword" label="New password" />
                    <PasswordInputComponent control={control} name={"newPassword"} placeholder="Enter new password" errorMsg={errors.newPassword?.message} showPasswordField={true} />
                  </Field>

                  <Field className="mb-4">
                    <InputLabelComponent htmlFor="confirmPassword" label="Confirm password" />
                    <PasswordInputComponent control={control} name={"confirmPassword"} placeholder="Enter confirm password" errorMsg={errors.confirmPassword?.message} showPasswordField={true} />
                  </Field>

                  <Field>
                    <FormBtnComponent label={"Reset"} loading={loading} />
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

export default ResetPassword;
