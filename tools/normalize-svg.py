# viewBox 원점을 0,0으로 옮기고 공백 정리, 파일별 고유 id 접두어 부여
import os,re,sys
root=sys.argv[1]
for dp,_,fs in os.walk(root):
  for f in fs:
    if not f.endswith('.svg'): continue
    p=os.path.join(dp,f); s=open(p).read()
    m=re.search(r'viewBox="([\d.\-]+) ([\d.\-]+) ([\d.]+) ([\d.]+)"',s); x,y,w,h=[float(v) for v in m.groups()]
    inner=s[s.index('>',s.index('<svg'))+1:s.rindex('</svg>')]; inner=re.sub(r'>\s+<','><',inner).strip()
    pre=re.sub(r'[^a-z0-9]+','-',os.path.relpath(p,root)[:-4].lower())+'-'
    for idv in set(re.findall(r' id="([^"]+)"',inner)):
        if idv.startswith(pre): continue
        inner=inner.replace(f'id="{idv}"',f'id="{pre}{idv}"').replace(f'url(#{idv})',f'url(#{pre}{idv})').replace(f'href="#{idv}"',f'href="#{pre}{idv}"')
    if x or y:
        if inner.startswith('<defs>'):
            e=inner.index('</defs>')+7; inner=inner[:e]+f'<g transform="translate({-x:g} {-y:g})">'+inner[e:]+'</g>'
        else: inner=f'<g transform="translate({-x:g} {-y:g})">'+inner+'</g>'
    open(p,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w:g}" height="{h:g}" viewBox="0 0 {w:g} {h:g}" fill="none">{inner}</svg>')
print('ok')
