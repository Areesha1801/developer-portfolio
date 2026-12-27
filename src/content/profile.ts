export type Profile = {
  name: string;
  github: string;
  // Optional: the footer leaves a row out until its value is filled in.
  email?: string;
  linkedIn?: string;
};

export const profile: Profile = {
  name: "Areesha Asif",
  github: "https://github.com/Areesha1801",
};
