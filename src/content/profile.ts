import { profileSchema, type Profile } from "./schema";

const content: Profile = {
  name: "Areesha Asif",
  headline: "Full-stack developer",
  introduction:
    "I build complete applications, from the screens people use to the database behind them. I work with AI-assisted development to plan, build and review what I ship.",
  github: "https://github.com/Areesha1801",
};

// "parse" checks the content and stops the tests and the build on a broken rule.
export const profile: Profile = profileSchema.parse(content);
