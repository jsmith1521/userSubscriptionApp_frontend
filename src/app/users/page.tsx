import Link from "next/link";

import { Background } from "@/components/background";
import Confirmation from "@/components/confirmation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUsersWithAddressesAndSubscriptions } from "@/lib/utils";

export async function generateMetadata() {
  return {
    title: "Home",
    description: "Welcome to the home page of our Next.js application.",
  };
}

const users = await getUsersWithAddressesAndSubscriptions();

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="space-y-4 text-center">
            <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
              Users
            </h2>
            <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
              Click the button below to view all users in the database. This is
              a protected route that requires authentication, so you must be
              logged in to access it.
            </p>
          </div>
          <div className="space-y-4 pt-10">
            <Card>
              <CardHeader>
                <CardTitle>User Information</CardTitle>
                <CardDescription>
                  A users information including their email, first name, and
                  last name, subscribed plan, and when they signed up.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {users?.users?.map((user: array) => (
                    <AccordionItem key={user.id} value={`user-${user.id}`}>
                      <AccordionTrigger>
                        {user.firstName} {user.middleName} {user.lastName}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p>
                          <strong>Email: </strong> {user.email}
                        </p>
                        <p>
                          <strong>Date of Birth: </strong> {user.dob}
                        </p>
                        <p>
                          <strong>Gender: </strong>{" "}
                          {user.gender === "m"
                            ? "Male"
                            : user.gender === "f"
                              ? "Female"
                              : "Other"}
                        </p>
                        <p>
                          <strong>streetAddress: </strong> {user.streetAddress}
                        </p>
                        <p>
                          <strong>Apt/Suit Number: </strong>{" "}
                          {user.streetAddress2}
                        </p>
                        <p>
                          <strong>city: </strong> {user.city}
                        </p>
                        <p>
                          <strong>state: </strong> {user.state}
                        </p>
                        <p>
                          <strong>postalCode: </strong> {user.zipcode}
                        </p>
                        <p>
                          <strong>Account created: </strong> {user.created_at}
                        </p>
                        <p>
                          <strong>Subscribed Stream App Name: </strong>
                          {user.streamAppName ? user.streamAppName : "N/A"}
                        </p>
                        <p>
                          <strong>Subscribed Stream App URL: </strong>
                          {user.url ? user.url : "N/A"}
                        </p>
                        <p>
                          <strong>Subscribed Stream App Active: </strong>
                          {user.activeSubscription === 1 ? "Yes" : "No"}
                        </p>
                        <p>
                          <strong>Subscribed Stream App Active Date: </strong>
                          {user.activeSubscriptionActiveDate
                            ? user.activeSubscriptionActiveDate
                            : "N/A"}
                        </p>
                        <Link
                          href={{
                            pathname: "/edit-user/" + user.id,
                          }}
                          className="max-lg:hidden"
                        >
                          <Button variant="outline">
                            <span className="relative z-10">Edit User</span>
                          </Button>
                        </Link>
                        <Confirmation
                          path="User"
                          id={user.id}
                          firstName={user.firstName}
                          middleName={user.middleName}
                          lastName={user.lastName}
                          email={user.email}
                        />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Background>
  );
}
