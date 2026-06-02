import { Background } from "@/components/background";
import { AddNewStreamAppForm } from "@/components/blocks/add-new-stream-app-form";

export async function generateMetadata() {
  return {
    title: "Add Stream App",
    description: "Add a new stream app to the database.",
  };
}

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="mx-auto">
            <h2 className="mb-4 text-lg font-semibold">Add New Stream app</h2>
            <AddNewStreamAppForm />
          </div>
        </div>
      </section>
    </Background>
  );
}
