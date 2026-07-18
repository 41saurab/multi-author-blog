import { FormBtnComponent } from "@/components/buttons/button-component";
import { InputComponent, InputLabelComponent } from "@/components/form/form-components";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";
import { setErrorInfo } from "@/utilities/helpers";
import { authSvc } from "./auth-service";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const loginDTO = Yup.object({
    email: Yup.string().required("Email is required"),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(loginDTO),
  });

  const sendLink = async (data: any) => {
    setLoading(true);
    try {
      await authSvc.resetLink(data);
      toast.success("Password reset email sent");
      localStorage.setItem("resetEmail", data.email);
      navigate("/reset-password");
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
              <CardTitle className="text-xl underline">Forgot Password</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(sendLink)}>
                <FieldGroup>
                  <Field>
                    <InputLabelComponent htmlFor="email" label="Email" />
                    <InputComponent control={control} errorMsg={errors.email?.message} name={"email"} placeholder="Enter email" type={"email"} />
                  </Field>

                  <Field>
                    <FormBtnComponent label={"Send Reset Link"} loading={loading} />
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

export default ForgotPassword;
