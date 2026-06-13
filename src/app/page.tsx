import HomeClient from "../components/HomeClient";
import { getProjects, getEssays } from "../lib/notion";

export const revalidate = 3600;

export default async function Home() {
  const projects = await getProjects();
  const essays = await getEssays();

  return <HomeClient projects={projects} essays={essays} />;
}