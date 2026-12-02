// Tells the page which Indian state the visitor is in (from Vercel's edge headers) so it can offer the right language.
// Nothing is stored or logged here.
module.exports=(req,res)=>{
  res.statusCode=200;
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  res.end(JSON.stringify({country:String(req.headers['x-vercel-ip-country']||''),region:String(req.headers['x-vercel-ip-country-region']||'')}));
};
