import app from '../../worker/index.js';
export const prerender = false;
export async function GET({request}) {return app.fetch(request);}
