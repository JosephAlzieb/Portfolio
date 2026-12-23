import "server-only";
import { personalInfo } from "./data";
import { loadImprint, readImprint } from "./env";

export function getImprint() {
  return readImprint(process.env, personalInfo.email);
}

export function getImprintOrMissing() {
  return loadImprint(process.env, personalInfo.email, process.env.NODE_ENV);
}
