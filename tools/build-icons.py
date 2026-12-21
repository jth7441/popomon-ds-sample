# src/assets/icons/{stroke,filled}/*.svg -> src/components/Icon/iconData.ts
# Figma "Icons/<이름>" 세트의 style=Stroke|Filled 와 같은 구조입니다. 파일 이름 = 세트 이름(콜론은 -).
import os,re,json
ROOT='src/assets/icons'; out={}
PAINT=re.compile(r'((?:fill|stroke|stop-color)=")([^"]+)(")')
def paints(s):
    s=re.sub(r'<(mask|clipPath)\b.*?</\1>','',s,flags=re.S)  # 마스크·클립 안의 흑백은 색이 아님
    return {c.upper() for _,c,_ in PAINT.findall(s) if c!='none' and not c.startswith('url(')}
for style in ('stroke','filled'):
    d=os.path.join(ROOT,style)
    for f in sorted(os.listdir(d)):
        s=open(os.path.join(d,f)).read()
        m=re.search(r'viewBox="([\d.\-]+) ([\d.\-]+) ([\d.]+) ([\d.]+)"',s)
        x,y,w,h=[float(v) for v in m.groups()]
        inner=s[s.index('>',s.index('<svg'))+1:s.rindex('</svg>')]
        inner=re.sub(r'>\s+<','><',inner).strip()
        if x or y: inner=f'<g transform="translate({-x:g} {-y:g})">{inner}</g>'
        # 회색 한 가지만 쓰면 currentColor로 바꿔 글자색으로 칠할 수 있게 합니다.
        # 브랜드 색 한 가지(찜 빨강·포인트 노랑·인플루언서 보라)는 Figma 색 그대로 둡니다.
        cs=paints(inner)
        gray=lambda c: re.fullmatch(r'#([0-9A-F]{2})\1\1',c) is not None and c!='#FFFFFF'
        if len(cs)==1 and gray(next(iter(cs))):
            c=cs.pop(); inner=re.sub(r'((?:fill|stroke|stop-color)=")'+re.escape(c)+'"',r'\1currentColor"',inner,flags=re.I)
        ids=list(dict.fromkeys(re.findall(r' id="([^"]+)"',inner)))
        for i,idv in enumerate(ids):
            inner=inner.replace(f'id="{idv}"',f'id="__ID__{i}"').replace(f'url(#{idv})',f'url(#__ID__{i})').replace(f'href="#{idv}"',f'href="#__ID__{i}"')
        name=f[:-4]
        out.setdefault(name,{})[style]={'w':w,'h':h,'body':inner,'color':'currentColor' in inner}
        # 정리된 파일을 다시 저장(개발팀이 SVG 파일을 바로 쓸 수 있게)
        uniq=f'{name}-{style}-'
        open(os.path.join(d,f),'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w:g}" height="{h:g}" viewBox="0 0 {w:g} {h:g}" fill="none">'+inner.replace('__ID__',uniq)+'</svg>')
out=dict(sorted(out.items(),key=lambda kv:(kv[0].lower(),kv[0])))
ts='/* 자동 생성 파일: tools/build-icons.py. Figma "Icons – Library"(20767:63)의 Icons/<이름> 세트에서 추출 */\n'
ts+='export const iconData = '+json.dumps(out,ensure_ascii=False,indent=0)+' as const;\n'
ts+='export type IconName = keyof typeof iconData;\n'
open('src/components/Icon/iconData.ts','w').write(ts)
both=sum(1 for v in out.values() if len(v)==2)
print(len(out),'families /',both,'both styles /',sum(len(v) for v in out.values()),'files /',sum(1 for v in out.values() for x in v.values() if not x['color']),'multi-color /',os.path.getsize('src/components/Icon/iconData.ts'),'bytes')
