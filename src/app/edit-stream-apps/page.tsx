import { Background } from "@/components/background";
import { AddNewUserForm } from "@/components/blocks/edit-new-user-form";

export async function generateMetadata() {
  return {
    title: "Add User",
    description: "Add a new user to the database.",
  };
}

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="mx-auto">
            <h2 className="mb-4 text-lg font-semibold">Add New Stream app</h2>
            <AddNewUserForm />
          </div>
        </div>
      </section>
    </Background>
  );
}
