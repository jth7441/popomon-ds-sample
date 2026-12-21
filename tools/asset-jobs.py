# Figma SVG 내보내기에서 그래픽 자산을 잘라내기 위한 작업 목록 생성
import json,subprocess,re,os,sys
data=json.loads(subprocess.check_output(['node','-e',"global.window={};require('/home/user/popomon-storybook/data.js');console.log(JSON.stringify(window.FIGMA))"]))
F={c['id']:c for c in data}
def mj(s):
    # Figma 내보내기 id는 UTF-8 바이트를 &#NNN; 로 적어 둡니다. HTML 파서는 128~159를 cp1252 문자로 바꾸므로 똑같이 맞춥니다.
    out=''
    for b in s.encode('utf-8'):
        if 0x80<=b<=0x9f:
            try: out+=bytes([b]).decode('cp1252')
            except UnicodeDecodeError: out+=chr(b)
        else: out+=chr(b)
    return out
def V(cid,name): return next(v for v in F[cid]['v'] if v['n']==name)
jobs={}
def add(cid,job): jobs.setdefault(F[cid]['file'],[]).append(job)
slug=lambda s:re.sub(r'[^A-Za-z0-9]+','-',s).strip('-')
# SNS 채널 아이콘
for v in F['2012:20320']['v']:
    a=v['a']; add('2012:20320',{'file':f"sns/{a['channel']}{'' if a['active']=='true' else '-off'}.svg",'gid':mj(v['n']),'rect':v['r']})
# 카테고리 아이콘
for v in F['5884:65697']['v']:
    a=v['a']; add('5884:65697',{'file':f"category/{slug(a['category'])}{'' if a['active']=='true' else '-off'}.svg",'gid':mj(v['n']),'rect':v['r']})
# 로더 프레임
for v in F['5775:64143']['v']:
    add('5775:64143',{'file':f"loader/frame-{v['a']['frame']}.svg",'gid':mj(v['n']),'rect':v['r']})
# 하단 내비 아이콘 (Active 변형에서 24x24 영역)
for v in F['19606:633']['v']:
    a=v['a']
    if a['state']!='Active' or a['noti']!='false': continue
    x,y,w,h=v['r']; add('19606:633',{'file':f"navi/{a['icon']}.svg",'rect':[x+24,y+12,24,24],'mono':True})
tb=V('19606:633','icon=Toolbox, state=Default, noti=false'); x,y,w,h=tb['r']
add('19606:633',{'file':'navi/Toolbox.svg','rect':[x+24,y+12,24,24],'mono':True})
# 로고 (NaviTop)
v=V('1:40198','type=NaviTop'); x,y,w,h=v['r']; add('1:40198',{'file':'brand/popomon-logo.svg','rect':[x+8,y+8,140,48]})
# 프로필 배지 아이콘
for v in F['19773:190']['v']:
    x,y,w,h=v['r']; t=v['a']['type']
    dx=7 if t in ('Rster','HoneyBling','Jlife_Default','Jlife_Expert') else 6
    add('19773:190',{'file':f"profile-badge/{t}.svg",'rect':[x+dx,y+2,16,16]})
# 결제 로고
for v in F['19781:166']['v']:
    a=v['a']
    if a['type'] in ('Naver','Kakao','Payco') and a['status'] in ('Default','Disabled'):
        x,y,w,h=v['r']; add('19781:166',{'file':f"payment/{a['type'].lower()}{'-disabled' if a['status']=='Disabled' else ''}.svg",'rect':[x+2,y+2,w-4,h-4]})
# 플로팅 버튼 그래픽(글자 제외)
for v in F['8940:125417']['v']:
    t=v['a']['type']
    if t in ('위로가기','Home'): continue
    name={'톡상담':'talk','캠페인':'campaign','고객센터':'support','Channel':'channel'}[t]
    add('8940:125417',{'file':f"floating/{name}.svg",'gid':mj(v['n']),'rect':v['r'],'exclude':[mj('톡 상담'),mj('캠페인 무료등록'),mj('고객 센터')]})
v=F['11297:204111']['v'][0]; add('11297:204111',{'file':'floating/ai-register.svg','gid':mj(v['n']),'rect':v['r'],'exclude':[mj('AI 간편 등록')]})
# 추천 링(글자 제외)
for v in F['19747:526']['v']:
    a=v['a']; add('19747:526',{'file':f"recommend/{a['level'].lower()}-{a['device'].lower()}.svg",'gid':mj(v['n']),'rect':v['r'],'exclude':[mj(s) for s in ['매우추천','추천','보통','비추천']]})
# 알림 앱 아이콘
v=V('20436:132','theme=White'); x,y,w,h=v['r']; add('20436:132',{'file':'notification/app-icon.svg','rect':[x+14,y+13,40,40]})
# iOS 목업
for cid,fn in [('1998:10155','mockup/ios-status-bar.svg'),('19757:32','mockup/ios-home-indicator.svg')]:
    v=F[cid]['v'][0]; add(cid,{'file':fn,'gid':mj(v['n']),'rect':v['r']})
# 찜
for v in F['5357:57256']['v']:
    add('5357:57256',{'file':f"wishlist/{'on' if v['a']['active']=='true' else 'off'}.svg",'gid':mj(v['n']),'rect':v['r']})
os.makedirs('/tmp/claude-0/s/693162276235/scratchpad/jobs',exist_ok=True)
for f,j in jobs.items():
    json.dump(j,open('/tmp/claude-0/s/693162276235/scratchpad/jobs/'+os.path.basename(f)+'.json','w'),ensure_ascii=False)
    print(f,len(j))
