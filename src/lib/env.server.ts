import "server-only";
import { personalInfo } from "./data";
import { readImprint } from "./env";

export function getImprint() {
  return readImprint(process.env, personalInfo.email);
}
