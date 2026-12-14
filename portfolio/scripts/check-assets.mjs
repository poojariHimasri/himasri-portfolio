import { existsSync } from 'node:fs'
if (!existsSync(new URL('../public/resume.pdf', import.meta.url))) {
  console.warn('\n⚠  public/resume.pdf is missing - the Download Resume button will 404 until you add it.\n')
}
