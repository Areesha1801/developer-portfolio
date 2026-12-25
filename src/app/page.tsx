// Deliberate type error, to prove that CI turns red. Reverted in the next commit.
const fullName: number = "Areesha Asif";

export default function HomePage() {
  return (
    <main>
      <h1>{fullName}</h1>
    </main>
  );
}
