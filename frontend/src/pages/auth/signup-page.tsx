import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import { NavLink, useNavigate } from "react-router-dom";
import { ImageUploadComponent, InputComponent, InputLabelComponent, PasswordInputComponent, TextareaComponent } from "@/components/form/form-components";

import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { authSvc } from "./auth-service";
import { useState } from "react";
import { FormBtnComponent } from "@/components/buttons/button-component";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { setErrorInfo } from "@/utilities/helpers";

const registerDTO = Yup.object({
  username: Yup.string()
    .required("Username is required")
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must not exceed 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),
  email: Yup.string().email("Enter a valid email").required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,25}$/, "8-25 characters with upper, lower, number & symbol"),
  confirmPassword: Yup.string()
    .required("Confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
  bio: Yup.string().max(500, "Bio must not exceed 500 characters").optional(),
});

const SignupPage = () => {
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState<File | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(registerDTO),
  });

  const { mutateAsync: registerUser, isPending } = useMutation({
    mutationFn: (formData: any) => {
      const payload = { ...formData, avatar };
      return authSvc.registerUser(payload);
    },
  });

  const onSubmit = async (data: any) => {
    try {
      await registerUser(data);
      toast.success("Account created! Please sign in.");
      navigate("/login");
    } catch (exception) {
      setErrorInfo(exception, setError);
    }
  };

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted px-4 py-10">
      <div className="flex w-full max-w-lg flex-col">
        <div className={cn("flex flex-col")}>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-display">Create your account</CardTitle>
              <CardDescription>Join Inkline and start publishing.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)}>
                <FieldGroup>
                  <Field>
                    <InputLabelComponent htmlFor="username" label="Username" />
                    <InputComponent control={control} errorMsg={errors.username?.message} name={"username"} placeholder="janedoe" type={"text"} />
                  </Field>

                  <Field>
                    <InputLabelComponent htmlFor="email" label="Email" />
                    <InputComponent control={control} errorMsg={errors.email?.message} name={"email"} placeholder="you@example.com" type={"email"} />
                  </Field>

                  <Field className="grid grid-cols-2 gap-4 mb-2">
                    <Field>
                      <InputLabelComponent htmlFor="password" label="Password" />
                      <PasswordInputComponent control={control} name={"password"} placeholder="Enter password" errorMsg={errors.password?.message} showPasswordField={true} />
                    </Field>
                    <Field>
                      <InputLabelComponent htmlFor="confirmPassword" label="Confirm Password" />
                      <PasswordInputComponent control={control} name={"confirmPassword"} placeholder="Repeat password" errorMsg={errors.confirmPassword?.message} showPasswordField={true} />
                    </Field>
                  </Field>

                  <Field>
                    <InputLabelComponent htmlFor="bio" label="Bio (optional)" />
                    <TextareaComponent control={control} name={"bio"} placeholder="A short line about yourself" errorMsg={errors.bio?.message} rows={3} />
                  </Field>

                  <Field>
                    <InputLabelComponent htmlFor="avatar" label="Avatar (optional)" />
                    <ImageUploadComponent setImage={setAvatar} name="avatar" />
                  </Field>

                  <Field>
                    <FormBtnComponent label={"Create account"} loading={isPending} />
                    <FieldDescription className="text-center">
                      Already have an account?{" "}
                      <NavLink to={"/login"} className="text-primary hover:underline">
                        Sign in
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

export default SignupPage;
