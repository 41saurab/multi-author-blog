import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { useNavigate, useParams } from "react-router-dom";
import { ImageUploadComponent, InputComponent, InputLabelComponent, PasswordInputComponent } from "@/components/form/form-components";

import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { authSvc } from "./auth-service";
import { useContext, useEffect, useState } from "react";
import { FormBtnComponent } from "@/components/buttons/button-component";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { setErrorInfo } from "@/utilities/helpers";
import { AuthContext } from "@/context/auth-context";
import BackButton from "@/components/common/back-button";

const profileSchema = Yup.object({
  email: Yup.string().email("Enter a valid email").optional(),
  password: Yup.string()
    .optional()
    .test("len", "Password must be 8-25 characters", (v) => !v || (v.length >= 8 && v.length <= 25)),
  confirmPassword: Yup.string().test("match", "Passwords must match", function (value) {
    return !this.parent.password || value === this.parent.password;
  }),
});

const ProfileEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setAuth } = useContext(AuthContext);
  const [avatar, setAvatar] = useState<File | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(profileSchema),
  });

  const {
    data: profileData,
    isLoading: fetching,
    isError,
  } = useQuery({
    queryKey: ["profile", id],
    queryFn: () => authSvc.getUserDetailById(id!),
    enabled: !!id,
  });

  useEffect(() => {
    if (profileData?.data) {
      reset({ email: profileData.data.email });
    }
  }, [profileData, reset]);

  const { mutate: updateProfile, isPending } = useMutation({
    mutationFn: (formData: any) => {
      const payload: any = { email: formData.email };
      if (formData.password) payload.password = formData.password;
      if (avatar) payload.image = avatar;
      return authSvc.updateProfile(id!, payload);
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      setAuth({ loggedInUser: res.data });
      toast.success("Profile updated successfully");
      navigate("/");
    },
    onError: (exception: any) => {
      setErrorInfo(exception, setError);
    },
  });

  const onSubmit = (data: any) => {
    updateProfile(data);
  };

  if (fetching) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <p className="text-sm text-destructive">Profile not found.</p>
        <button onClick={() => navigate("/")} className="text-sm text-muted-foreground underline">
          Back
        </button>
      </div>
    );
  }

  const imageURL = avatar || profileData?.data?.avatar;

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-10">
      <BackButton label="Back" onClick={() => navigate(-1)} />
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-display">Edit profile</CardTitle>
          <CardDescription>Update your email, password, or avatar.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field>
                <InputLabelComponent htmlFor="email" label="Email" />
                <InputComponent control={control} errorMsg={errors.email?.message} name={"email"} placeholder="you@example.com" type={"email"} />
              </Field>

              <Field className="grid grid-cols-2 gap-4">
                <Field>
                  <InputLabelComponent htmlFor="password" label="New password" />
                  <PasswordInputComponent control={control} name={"password"} placeholder="Leave blank to keep current" errorMsg={errors.password?.message} showPasswordField={true} />
                </Field>
                <Field>
                  <InputLabelComponent htmlFor="confirmPassword" label="Confirm password" />
                  <PasswordInputComponent control={control} name={"confirmPassword"} placeholder="Repeat new password" errorMsg={errors.confirmPassword?.message} showPasswordField={true} />
                </Field>
              </Field>

              <Field>
                <InputLabelComponent htmlFor="avatar" label="Avatar" />
                <ImageUploadComponent setImage={setAvatar} thumb={imageURL} name="image" />
              </Field>

              <Field>
                <FormBtnComponent label={"Save changes"} loading={isPending} />
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileEditPage;
