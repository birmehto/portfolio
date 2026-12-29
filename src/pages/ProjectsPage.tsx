import { ProjectGallery } from '../components/sections/ProjectGallery'
import { ContactSection } from '../components/sections/ContactSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function ProjectsPage() {
  useDocumentTitle('Projects | Bir Mehto')

  return (
    <main>
      <ProjectGallery showAll />
      <ContactSection />
    </main>
  )
}
