import { toast } from "sonner";

export const setErrorInfo = (exception: any, setError: any) => {
  let errorObj = exception?.data || null;
  if (errorObj && errorObj.status === "VALIDATION_FAILED") {
    Object.keys(errorObj.message).map((field) => {
      setError(field, { message: errorObj.message[field] });
    });
    toast.error("Validation failed!");
  } else {
    console.log("exception", exception);
    toast.error(exception.data.message);
  }
};

export const ucFirst = (str: any) => {
  return String(str).charAt(0).toUpperCase() + String(str).slice(1);
};

export const buildFormData = (payload: Record<string, any>): FormData => {
  const formData = new FormData();

  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;

    if (value instanceof File) {
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      value.forEach((item) => {
        formData.append(key, item instanceof File ? item : String(item));
      });
    } else {
      formData.append(key, String(value));
    }
  });

  return formData;
};
