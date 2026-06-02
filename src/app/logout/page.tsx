import { Background } from "@/components/background";

export async function generateMetadata() {
  return {
    title: "Logout",
    description: "You have been successfully logged out.",
  };
}

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="space-y-4 text-center">
            <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
              Logout
            </h2>
            <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
              You have been successfully logged out. Click the 'Login' button in
              the nav bar to log back in.
            </p>
          </div>
        </div>
      </section>
    </Background>
  );
}
