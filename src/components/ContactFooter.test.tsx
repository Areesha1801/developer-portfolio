import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { ContactFooter } from "./ContactFooter";

const github = "https://github.com/example";

test("contact details that do not exist are left out", () => {
  const html = renderToStaticMarkup(<ContactFooter profile={{ name: "Sample Name", github }} />);

  expect(html).toContain(`href="${github}"`);
  expect(html).toContain("github.com/example");
  expect(html).not.toContain("Email");
  expect(html).not.toContain("LinkedIn");
});

test("email and LinkedIn appear once they are filled in", () => {
  const html = renderToStaticMarkup(
    <ContactFooter
      profile={{
        name: "Sample Name",
        github,
        email: "name@example.com",
        linkedIn: "https://www.linkedin.com/in/example/",
      }}
    />,
  );

  expect(html).toContain('href="mailto:name@example.com"');
  expect(html).toContain("Email is the fastest way to reach me.");
  expect(html).toContain('href="https://www.linkedin.com/in/example/"');
  expect(html).toContain(">linkedin.com/in/example<");
});

test("one missing detail does not hide the other", () => {
  const onlyEmail = renderToStaticMarkup(
    <ContactFooter profile={{ name: "Sample Name", github, email: "name@example.com" }} />,
  );
  expect(onlyEmail).toContain('href="mailto:name@example.com"');
  expect(onlyEmail).not.toContain("LinkedIn");

  const onlyLinkedIn = renderToStaticMarkup(
    <ContactFooter
      profile={{ name: "Sample Name", github, linkedIn: "https://www.linkedin.com/in/example/" }}
    />,
  );
  expect(onlyLinkedIn).toContain('href="https://www.linkedin.com/in/example/"');
  expect(onlyLinkedIn).not.toContain("Email");
});
