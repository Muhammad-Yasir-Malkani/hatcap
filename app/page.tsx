import { AqrosStudio } from "@/components/aqros-studio";
import { cms, getProjects } from "@/lib/cms";
import { PageEditorial } from "@/components/page-editorial";

export default async function Page() {
  const [projects, entries] = await Promise.all([
    getProjects(),
    cms.getEntries("journal"),
  ]);
  const journal = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => b.data.date.localeCompare(a.data.date))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.data.title,
      description: entry.data.description,
    }));
  return (
    <AqrosStudio
      projects={projects}
      journal={journal}
      editorial={<PageEditorial slug="home" />}
    />
  );
}
