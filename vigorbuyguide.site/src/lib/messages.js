import { copy } from './ui.js'
import { faqs, guides, topics } from './editorial.js'

export const editorialMessages = { ...copy }
for (const [slug, label] of topics) editorialMessages['topic.' + slug] = label
for (const {slug, question, answer} of faqs) {
  editorialMessages['question.' + slug] = question
  editorialMessages['answer.' + slug] = answer
}
for (const {slug, title, description, sections, sources} of guides) {
  editorialMessages['title.' + slug] = title
  editorialMessages['description.' + slug] = description
  sections.forEach(([heading, body], index) => {
    editorialMessages[`heading.${slug}.${index}`] = heading
    editorialMessages[`body.${slug}.${index}`] = body
  })
  sources.forEach(([, label], index) => {
    editorialMessages[`source.${slug}.${index}`] = label
  })
}
