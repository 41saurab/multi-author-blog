import { Eye, EyeClosed } from "lucide-react";
import { FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { useController } from "react-hook-form";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";

type ErrorMsg = string | null | undefined;

export const InputLabelComponent = ({ htmlFor, label }: { htmlFor: string; label: string }) => {
  return <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>;
};

export const InputComponent = ({ type, name, placeholder, control, errorMsg = null }: { type: string; name: string; placeholder?: string; control: any; errorMsg?: ErrorMsg }) => {
  const { field } = useController({
    control: control,
    name: name,
    defaultValue: "",
  });
  return (
    <>
      <Input type={type} id={name} {...field} placeholder={placeholder} />
      <span className="text-xs text-destructive">{errorMsg}</span>
    </>
  );
};

export const PasswordInputComponent = ({ control, name, errorMsg = null, showPasswordField = false, placeholder }: { control: any; name: string; errorMsg?: ErrorMsg; showPasswordField?: boolean; placeholder?: string }) => {
  const [showPassword, setShowPassword] = useState(false);

  const { field } = useController({
    control: control,
    name: name,
  });

  return (
    <div className="relative w-full">
      <input {...field} type={showPassword ? "text" : "password"} id={name} placeholder={placeholder} data-slot="input" className="h-9 w-full min-w-0 rounded-3xl border border-transparent bg-input/50 px-3 pr-10 py-1 text-base transition-[color,box-shadow,background-color] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 md:text-sm" />

      {showPasswordField && (
        <span onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground">
          {showPassword ? <Eye /> : <EyeClosed />}
        </span>
      )}

      <span className="text-xs text-destructive">{errorMsg}</span>
    </div>
  );
};

export const RadioBtnComponent = ({ name, control, options, errorMsg = null }: { name: string; control: any; options: { value: string; label: string }[]; errorMsg?: ErrorMsg }) => {
  const { field } = useController({
    name: name,
    control: control,
  });
  return (
    <div>
      <div className="flex space-x-3">
        {options &&
          options.map((radioOptions, index) => (
            <div className="flex space-x-2" key={index}>
              <input {...field} type="radio" id={name + "-" + radioOptions.value} value={radioOptions.value} className="accent-blue-600" />
              <InputLabelComponent htmlFor={name + "-" + radioOptions.value} label={radioOptions.label} />
            </div>
          ))}
      </div>
      <span className="text-xs text-destructive">{errorMsg}</span>
    </div>
  );
};

export const SelectOptionsComponent = ({ name, control, options, errorMsg = null }: { name: string; control: any; options: { value: string; label: string }[]; errorMsg?: ErrorMsg }) => {
  const { field } = useController({
    control,
    name,
  });

  const selectedOption = options.find((opt) => opt.value === field.value);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="outline">
            {selectedOption?.label || "-- Select --"}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuGroup>
            {options.map((row, id) => (
              <DropdownMenuItem key={id} onClick={() => field.onChange(row.value)}>
                {row.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <span className="text-xs text-destructive">{errorMsg}</span>
    </>
  );
};

export const TextareaComponent = ({ name, placeholder, control, errorMsg = null, rows = 4 }: { name: string; placeholder?: string; control: any; errorMsg?: ErrorMsg; rows?: number }) => {
  const { field } = useController({
    control: control,
    name: name,
    defaultValue: "",
  });
  return (
    <>
      <textarea {...field} id={name} rows={rows} placeholder={placeholder} className="w-full resize-none rounded-2xl border border-transparent bg-input/50 px-3 py-2 text-sm transition-[color,box-shadow,background-color] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30" />
      <span className="text-xs text-destructive">{errorMsg}</span>
    </>
  );
};

export const TagInputComponent = ({ value, onChange, placeholder = "Type a tag and press Enter" }: { value: string[]; onChange: (tags: string[]) => void; placeholder?: string }) => {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const clean = draft.trim();
    if (!clean) return;
    if (value.includes(clean)) {
      setDraft("");
      return;
    }
    if (value.length >= 10) return;
    onChange([...value, clean]);
    setDraft("");
  };

  return (
    <div className="rounded-2xl border border-transparent bg-input/50 px-3 py-2 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
      <div className="flex flex-wrap gap-1.5">
        {value.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-moss/15 px-2.5 py-0.5 text-xs font-medium text-moss">
            {tag}
            <button type="button" onClick={() => onChange(value.filter((t) => t !== tag))} className="cursor-pointer text-moss/70 hover:text-moss">
              &times;
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              addTag();
            } else if (e.key === "Backspace" && !draft && value.length) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={addTag}
          placeholder={value.length ? "" : placeholder}
          className="min-w-32 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
    </div>
  );
};

export const ImageUploadComponent = ({ setImage, thumb = null, name = "image" }: { setImage: (file: File | null) => void; thumb?: string | File | null; name?: string }) => {
  return (
    <>
      <div className="flex gap-3">
        <div className={`${thumb ? "w-3/4" : "w-full"}`}>
          <input
            onChange={(e) => {
              setImage(e.target.files?.[0] ?? null);
            }}
            name={name}
            type="file"
            className={`border rounded  block w-full text-sm text-gray-500 file:mr-4 file:rounded-e-lg file:border-0 file:bg-[#171717] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[#c4c4c4] file:cursor-pointer cursor-pointer`}
          />
        </div>
        {thumb ? (
          <div className="w-1/4">
            <img className="w-full" src={typeof thumb === "string" ? thumb : URL.createObjectURL(thumb)} />
          </div>
        ) : (
          <></>
        )}
      </div>
    </>
  );
};
