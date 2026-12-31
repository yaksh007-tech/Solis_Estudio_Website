const http=require('http'),fs=require('fs'),path=require('path');
const port=process.env.PORT||3000;
const parts=['part-aa','part-ab','part-ac','part-ad','part-ae'].map(p=>fs.readFileSync(path.join(__dirname,p)));
const page=Buffer.concat(parts);
http.createServer((req,res)=>{
  if(req.url==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok');}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});
  res.end(page);
}).listen(port,()=>console.log('solis-estudio-website listening on',port,page.length));
