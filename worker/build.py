import json
src=open('dealscore-api.js').read()
html=open('staging.html').read()
route="""  if (p === '/staging' || p === '/staging/') return new Response(STAGING_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } });
  if (p === '/api/health')"""
assert src.count("  if (p === '/api/health')")==1
out="// BUILT FILE: dealscore-api.js + staging.html (python3 build.py). Edit the sources, not this.\nconst STAGING_HTML = "+json.dumps(html)+";\n"+src.replace("  if (p === '/api/health')",route,1)
open('dist.js','w').write(out)
print(len(out))
