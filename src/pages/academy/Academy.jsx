import PageMeta from "../../components/PageMeta";
import { academyPages, academySchema } from "../../data/academy.js";
import { AcademyIndexContent, Sc300Content } from "./academyContent.js";
import "./Academy.css";

function AcademyMeta({ page }) {
  return <PageMeta title={page.title} description={page.description} path={page.path} type="website" schema={academySchema(page)} />;
}

export function Academy() {
  return <><AcademyMeta page={academyPages[0]} /><AcademyIndexContent /></>;
}

export function Sc300() {
  return <><AcademyMeta page={academyPages[1]} /><Sc300Content /></>;
}
