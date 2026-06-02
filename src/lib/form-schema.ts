import * as z from "zod";

export interface ActionResponse<T = unknown> {
  success: boolean;
  message: string;
  errors?: {
    [K in keyof T]?: string[];
  };
  inputs?: T;
}
export const formSchema = z.object({
  name: z.string({ message: "This field is required" }),
  email: z.string({ message: "This field is required" }),
  company: z.string({ message: "This field is required" }).optional(),
  employees: z.string().min(1, "Please select an item").optional(),
  message: z.string({ message: "This field is required" }),
  agree: z.literal(true, { message: "This field is required" }),
});

export const newStreamAppFormSchema = z.object({
  name: z.string({ message: "This field is required" }),
  url: z.string({ message: "This field is required" }),
  agree: z.literal(true, { message: "This field is required" }),
});

export const newUserFormSchema = z.object({
  first_name: z.string({ message: "This field is required" }),
  middle_name: z.string({ message: "This field is required" }).optional(),
  last_name: z.string({ message: "This field is required" }),
  dob: z.string({ message: "This field is required" }).optional(),
  gender: z.string({ message: "This field is required" }).optional(),
  email: z.email({ message: "This field is required" }),
  address1: z.string({ message: "This field is required" }),
  address2: z.string({ message: "This field is required" }).optional(),
  city: z.string({ message: "This field is required" }),
  state: z.string({ message: "This field is required" }),
  zipcode: z.string({ message: "This field is required" }),
  password: z.string({ message: "This field is required" }),
  password_confirmation: z.string({ message: "This field is required" }),
  agree: z.literal(true, { message: "This field is required" }),
});
