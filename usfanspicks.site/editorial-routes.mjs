// Existing URLs are retained for the seven equivalent topics; legacy paths redirect to the nearest current topic.
const guideRoutes = [
 ['usfans-shipping-calculator',['https://www.usfans.com/estimation','https://www.usfans.com/help/HCON_STATIC_053','https://www.usfans.com/beginner-guide']],
 ['usfans-qc-photos',['https://www.usfans.com/help/HCON_STATIC_047','https://www.usfans.com/help/HCON_STATIC_014']],
 ['how-to-order-from-usfans',['https://www.usfans.com/beginner-guide','https://www.usfans.com/']],
 ['usfans-weidian-taobao-1688-links',['https://www.usfans.com/help/HCON_STATIC_073','https://www.usfans.com/beginner-guide']],
 ['usfans-size-chart-guide',['https://www.usfans.com/help/HCON_STATIC_047','https://www.usfans.com/beginner-guide']],
 ['usfans-consolidate-haul',['https://www.usfans.com/beginner-guide','https://www.usfans.com/help/HCON_STATIC_045']],
 ['usfans-returns-and-exchanges',['https://www.usfans.com/beginner-guide','https://www.usfans.com/help/HCON_STATIC_045']],
 ['usfans-registration-guide',['https://www.usfans.com/register','https://www.usfans.com/beginner-guide']],
 ['usfans-spreadsheet-beginner-guide',['https://www.cnfanssp.com/','https://www.usfans.com/beginner-guide']],
 ['usfans-agent-comparison',['https://www.usfans.com/beginner-guide','https://www.usfans.com/help/HCON_STATIC_045']]
];
const legacyGuides = {
 'usfans-warehouse-storage':'usfans-consolidate-haul',
 'usfans-track-parcel':'usfans-returns-and-exchanges',
 'usfans-taobao-1688-weidian':'usfans-weidian-taobao-1688-links'
};
const getArticles=(language)=>localizedEditorial[language].articles.map((item,i)=>({slug:guideRoutes[i][0], title:item.title, summary:item.intro, sections:item.sections,sources:guideRoutes[i][1].map((url,j)=>[url,localizedEditorial[language].ui.sources+' '+(j+1)+' · '+new URL(url).hostname.replace(/^www\\./,'')])}));
const getFaq=(language)=>localizedEditorial[language].faq.map(([q,a],i)=>[q,a,i===0?'https://www.usfans.com/estimation':i===1?'https://www.usfans.com/help/HCON_STATIC_047':'https://www.usfans.com/beginner-guide']);
