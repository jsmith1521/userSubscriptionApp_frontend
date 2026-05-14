import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { FcGoogle } from "react-icons/fc";

import { getCookie, setCookie } from "@/actions/cookies";
import { Background } from "@/components/background";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { signup } from "@/lib/utils";

const Signup = async () => {
  const cookies = getCookie();
  if (await cookies) {
    redirect("/home");
  }
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="flex flex-col gap-4">
            <Card className="mx-auto w-full max-w-sm">
              <CardHeader className="flex flex-col items-center space-y-0">
                <Image
                  src="/logo.svg"
                  alt="logo"
                  width={94}
                  height={18}
                  className="mb-7 dark:invert"
                />
                <p className="mb-2 text-2xl font-bold">Start your free trial</p>
                <p className="text-muted-foreground">
                  Sign up in less than 2 minutes.
                </p>
              </CardHeader>
              <CardContent>
                <form
                  action={async (formData) => {
                    "use server";
                    const user = await signup(formData);
                    await setCookie(user);
                    redirect("/home");
                  }}
                >
                  <div className="grid gap-4">
                    <Input
                      name="firstName"
                      type="text"
                      placeholder="Enter your first name"
                      required
                    />
                    <Input
                      name="lastName"
                      type="text"
                      placeholder="Enter your last name"
                      required
                    />
                    <Input
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                    <div>
                      <Input
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        required
                      />
                      <p className="text-muted-foreground mt-1 text-sm">
                        Must be at least 8 characters.
                      </p>
                    </div>
                    <div>
                      <Input
                        name="password_confirmation"
                        type="password"
                        placeholder="Confirm your password"
                        required
                      />
                      <p className="text-muted-foreground mt-1 text-sm">
                        Must be at least 8 characters.
                      </p>
                    </div>
                    <Button type="submit" className="mt-2 w-full">
                      Create an account
                    </Button>
                  </div>
                </form>
                <Button variant="outline" className="mt-2 w-full">
                  <FcGoogle className="mr-2 size-5" />
                  Sign up with Google
                </Button>
                <div className="text-muted-foreground mx-auto mt-8 flex justify-center gap-1 text-sm">
                  <p>Already have an account?</p>
                  <Link href="/login" className="text-primary font-medium">
                    Log in
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Background>
  );
};

export default Signup;
