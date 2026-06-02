import Link from "next/link";

import { Background } from "@/components/background";
import confirmation from "@/components/confirmation";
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
import { getStreamApps } from "@/lib/utils";

export async function generateMetadata() {
  return {
    title: "Stream App",
    description: "Welcome to the home page of our Next.js application.",
  };
}

const streamApps = await getStreamApps();

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="space-y-4 text-center">
            <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
              Stream apps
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
                <CardTitle>Stream apps Information</CardTitle>
                <CardDescription>
                  Stream apps information including their name, url and if they
                  are active or not
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {streamApps.streamApps.map((row: any) => (
                    <AccordionItem key={row.id} value={"streamApp-" + row.id}>
                      <AccordionTrigger>{row.name}</AccordionTrigger>
                      <AccordionContent>
                        <p>
                          <strong>Url: </strong> {row.url}
                        </p>
                        <Link
                          href={`/edit-stream-apps/${row.id}`}
                          className="max-lg:hidden"
                        >
                          <Button variant="outline">
                            <span className="relative z-10">
                              Edit Stream App
                            </span>
                          </Button>
                        </Link>
                        <confirmation />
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
