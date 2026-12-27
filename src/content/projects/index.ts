import { projectsSchema, type Project } from "../schema";
import { produceOrderingSystem } from "./produce-ordering-system";

// The order here is the order on the site. "parse" checks every project and stops on a broken rule.
export const projects: Project[] = projectsSchema.parse([produceOrderingSystem]);
