import { profileSchema, type Profile } from "./schema";

const content: Profile = {
  name: "Areesha Asif",
  github: "https://github.com/Areesha1801",
};

// "parse" checks the content and stops the tests and the build on a broken rule.
export const profile: Profile = profileSchema.parse(content);
