"use client";

import * as React from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
import { deleteUser } from "@/lib/utils";

export default function Confirmation({
  path,
  id,
  firstName,
  middleName,
  lastName,
  email,
}) {
  const formSchema = z.object({
    hiddenInputId: z.string(),
  });

  function FormHiddenIdInput() {
    const form = useForm<z.infer<typeof formSchema>>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        hiddenInputId: "",
      },
    });
  }

  function onSubmit() {
    console.log(id);
    const results = deleteUser(id);
    console.log(process.env.API_ACCESS_KEY);
    toast("You submitted the following values:", {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(id, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    });
  }

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Delete {path}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete {path}</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this {path}? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <div id="name-1">
                name: {firstName} {middleName} {lastName}
              </div>
            </Field>
            <Field>
              <div id="email-1">Email: {email}</div>
            </Field>
            <input type="hidden" value={id} />
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" onClick={onSubmit}>
              Delete User
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
