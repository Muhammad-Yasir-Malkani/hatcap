import { AqrosStudio } from '@/components/aqros-studio'
import { getProjects } from '@/lib/cms'
import { PageEditorial } from '@/components/page-editorial'

export default async function WorkPage() {
  return <AqrosStudio projects={await getProjects()} editorial={<PageEditorial slug="work" />} />
}
