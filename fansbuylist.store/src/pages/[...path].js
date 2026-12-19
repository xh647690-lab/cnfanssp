import app from '../../worker/index.js';
export const prerender = false;
export async function ALL({request}) {return app.fetch(request);}
