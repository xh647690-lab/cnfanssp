import { labels, faqs, guides } from './content.mjs';

const english = {...labels};
for (const [slug,question,answer] of faqs) {
  english['q:'+slug] = question;
  english['a:'+slug] = answer;
}
for (const [slug,title,description,sections] of guides) {
  english['g:'+slug] = title;
  english['d:'+slug] = description;
  sections.forEach(([heading,body],index) => {
    english['h:'+slug+':'+index] = heading;
    english['b:'+slug+':'+index] = body;
  });
}
export default english;
