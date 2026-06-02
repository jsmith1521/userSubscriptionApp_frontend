"use server";
import axios, { type AxiosResponse } from "axios";

import { actionClient } from "./safe-action";

import {
  formSchema,
  newStreamAppFormSchema,
  newUserFormSchema,
} from "@/lib/form-schema";
import { checkResults } from "@/lib/utils";

export const serverActionContact = actionClient
  .inputSchema(formSchema)
  .action(async ({ parsedInput }) => {
    // do something with the data
    // eslint-disable-next-line no-console
    console.log(parsedInput);
    return {
      success: true,
      message: "Form submitted successfully",
    };
  });

export const serverActionNewStreamApp = actionClient
  .inputSchema(newStreamAppFormSchema)
  .action(async ({ parsedInput }) => {
    axios
      .post("http://127.0.0.1:8000/api/save-streamapp", {
        api_access_key: process.env.API_ACCESS_KEY,
        name: parsedInput.name,
        url: parsedInput.url,
      })
      .then((response: AxiosResponse) => {
        const results = checkResults(response);
        if (results === true) {
          return true;
        }
        return false;
      });
  });

export const serverActionNewUser = actionClient
  .inputSchema(newUserFormSchema)
  .action(async ({ parsedInput }) => {
    axios
      .post("http://127.0.0.1:8000/api/save-user", {
        api_access_key: process.env.API_ACCESS_KEY,
        first_name: parsedInput.first_name,
        middle_name: parsedInput.middle_name,
        last_name: parsedInput.last_name,
        dob: parsedInput.dob,
        gender: parsedInput.gender,
        email: parsedInput.email,
        password: parsedInput.password,
        password_confirmation: parsedInput.password_confirmation,
      })
      .then((response: AxiosResponse) => {
        const results = checkResults(response);
        if (results === true) {
          return true;
        }
        return results;
      });
  });

export const serverActionEditUser = actionClient
  .inputSchema(newUserFormSchema)
  .action(async ({ parsedInput }) => {
    axios
      .post("", {
        api_access_key: process.env.API_ACCESS_KEY,
        first_name: parsedInput.first_name,
        middle_name: parsedInput.middle_name,
        last_name: parsedInput.last_name,
        dob: parsedInput.dob,
        gender: parsedInput.gender,
        email: parsedInput.email,
        address: parsedInput.address1,
        address2: parsedInput.address2,
        city: parsedInput.city,
        state: parsedInput.state,
        zipcode: parsedInput.zipcode,
        password: parsedInput.password,
        password_confirmation: parsedInput.password_confirmation,
      })
      .then((response: AxiosResponse) => {
        const results = checkResults(response);
        if (results === true) {
          return true;
        }
        return results;
      });
  });

export const serverActionEditStreamApp = actionClient
  .inputSchema(newStreamAppFormSchema)
  .action(async ({ parsedInput }) => {
    axios
      .post("", {
        api_access_key: process.env.API_ACCESS_KEY,
      })
      .then((response: AxiosResponse) => {
        const results = checkResults(response);
        if (results === true) {
          return true;
        }
        return results;
      });
  });
