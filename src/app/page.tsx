// Tasks 7 and 8 fill these sections. Until then the header links need somewhere to go.
const sections = [
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "experience", title: "Experience" },
  { id: "about", title: "About" },
];

export default function HomePage() {
  return (
    <main className="page-width pb-space-10">
      <h1>Areesha Asif</h1>
      {sections.map(({ id, title }) => (
        <section key={id} id={id} className="pt-20 tablet:pt-space-10">
          <h2 className="text-h2">{title}</h2>
        </section>
      ))}
    </main>
  );
}
