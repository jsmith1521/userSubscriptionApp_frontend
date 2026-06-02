import { Background } from "@/components/background";
import { EditNewUserForm } from "@/components/blocks/edit-new-user-form";

export async function generateMetadata() {
  return {
    title: "Edit User",
    description: "Edit an existing user in the database.",
  };
}

export default async function AccordionCard() {
  return (
    <Background>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="mx-auto">
            <h2 className="mb-4 text-lg font-semibold">Edit User</h2>
            <EditNewUserForm />
          </div>
        </div>
      </section>
    </Background>
  );
}
