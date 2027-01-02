"""Bộ sinh font Thiên Lý, phần 2: đóng ra/thien_ly.json thành ra/ThienLy-Regular.ttf, rồi ghi ba file cho app:
src/style/font-thien-ly.css (font màn hình), src/data/pdff-tl.js (font nhúng PDF), src/data/thien-ly.js (đường tâm nét, bảng hình nối)."""
import json,os
from collections import defaultdict
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
os.chdir(os.path.dirname(os.path.abspath(__file__)))
J=json.load(open('ra/thien_ly.json',encoding='utf-8'));U=J['u'];VER='0.100'
ten=lambda g:'space' if g['ch']==' ' else 'net.'+g['ch'][1:] if len(g['ch'])>1 else 'uni%04X'%ord(g['ch'])+{'':'','v':'.vao','r':'.ra','vr':'.vaora'}[g['kieu']]
chu=J['chu'];T={g['ten']:ten(g) for g in chu}
gl,mt,cm={},{},{}
def khung():
    p=TTGlyphPen(None);a,b,c=60,700,1400
    for v in([(a,0),(a,c),(b,c),(b,0)],[(a+70,70),(b-70,70),(b-70,c-70),(a+70,c-70)]):
        p.moveTo(v[0]);[p.lineTo(q) for q in v[1:]];p.closePath()
    return p.glyph()
gl['.notdef']=khung();mt['.notdef']=(760,60);thu=['.notdef']
for g in chu:
    p=TTGlyphPen(None);q=Cu2QuPen(p,.8,reverse_direction=False)
    for v in g['v']:
        q.moveTo(tuple(v['s']))
        for s in v['g']:(q.lineTo if len(s)==1 else q.curveTo)(*map(tuple,s))
        q.closePath()
    n=T[g['ten']];thu.append(n);gl[n]=p.glyph();mt[n]=(g['rong'],0);cm[g['ma']]=n
cm[0xA0]='space';cm[0x2011]=T['-'];cm[0x2019]=T['’']
fb=FontBuilder(J['em'],isTTF=True);fb.setupGlyphOrder(thu);fb.setupCharacterMap(cm);fb.setupGlyf(gl)
tb=fb.font['glyf'];mt={n:(a,getattr(tb[n],'xMin',0) or 0) for n,(a,_) in mt.items()};fb.setupHorizontalMetrics(mt)
ym=max(tb[n].yMax for n in thu if tb[n].numberOfContours);yn=min(tb[n].yMin for n in thu if tb[n].numberOfContours)
fb.setupHorizontalHeader(ascent=ym,descent=yn,caretSlopeRise=1000,caretSlopeRun=754)
CR='Copyright 2027 The Tap Viet Fonts Project Authors (https://github.com/luyenchudep/tap-viet-fonts)'
fb.setupNameTable(dict(copyright=CR,familyName='Thien Ly',styleName='Regular',uniqueFontIdentifier=VER+';ThienLy-Regular',fullName='Thien Ly Regular',version='Version '+VER,psName='ThienLy-Regular',
 licenseDescription='This Font Software is licensed under the SIL Open Font License, Version 1.1. This license is available with a FAQ at: https://openfontlicense.org',licenseInfoURL='https://openfontlicense.org'),mac=False)
fb.setupOS2(version=4,sTypoAscender=ym,sTypoDescender=yn,sTypoLineGap=0,usWinAscent=ym,usWinDescent=-yn,sxHeight=U,sCapHeight=int(2.5*U),fsSelection=0xC0,usWeightClass=400,achVendID='NONE',fsType=0)
fb.setupPost(italicAngle=-37,underlinePosition=-200,underlineThickness=40);fb.font['head'].fontRevision=float(VER)
# ---- luật nối cao: chữ trước mất nét hất, chữ sau nhận nét nối
kho={(g['ch'],g['kieu']):T[g['ten']] for g in chu};sau=[c for c,k in kho if k=='v'];tr=[c for c,k in kho if k=='r'];L=lambda x:'['+' '.join(x)+']'
fea=f"""languagesystem DFLT dflt;languagesystem latn dflt;languagesystem latn VIT;
lookup RA {{sub {L(kho[c,''] for c in tr)} by {L(kho[c,'r'] for c in tr)};}} RA;
lookup VAO {{sub {L([kho[c,''] for c in sau]+[kho[c,'r'] for c in tr])} by {L([kho[c,'v'] for c in sau]+[kho[c,'vr'] for c in tr])};}} VAO;
feature calt {{
 lookup C1 {{sub {L(kho[c,''] for c in tr)}' lookup RA {L(kho[c,''] for c in sau)};}} C1;
 lookup C2 {{sub {L(kho[c,k] for c in tr for k in('r','vr'))} {L([kho[c,''] for c in sau]+[kho[c,'r'] for c in tr])}' lookup VAO;}} C2;
}} calt;
"""
# ---- khoảng cách cặp chữ, gom lớp
trai,phai=defaultdict(list),defaultdict(list)
for g in chu:
    if 'r' not in g['kieu']:trai[g['goc']].append(T[g['ten']])
    if 'v' not in g['kieu']:phai[g['goc']+('+' if g['thanh'] else '')].append(T[g['ten']])
K=J['kern'];hang=defaultdict(list);cot=defaultdict(list);P=list(phai)
for a in K:hang[tuple(K[a].get(h,0) for h in P)].append(a)
for i,h in enumerate(P):cot[tuple(r[i] for r in hang)].append(h)
fea+='feature kern {\n'
for i,(r,a) in enumerate(hang.items()):fea+=f'@T{i}={L(n for g in a for n in trai[g])};\n'
for j,(c,h) in enumerate(cot.items()):fea+=f'@P{j}={L(n for g in h for n in phai[g])};\n'
for j,c in enumerate(cot):
    for i,v in enumerate(c):
        if v:fea+=f'pos @T{i} @P{j} {v};\n'
fea+='} kern;\n'
addOpenTypeFeaturesFromString(fb.font,fea);fb.save('ra/ThienLy-Regular.ttf')

# ---------- đưa vào app ----------
import base64,zlib,io
from fontTools.ttLib import TTFont
GOC='../../../src/';b64=lambda b:base64.b64encode(b).decode()
f=TTFont('ra/ThienLy-Regular.ttf');f.flavor='woff';o=io.BytesIO();f.save(o);woff=o.getvalue()
open(GOC+'style/font-thien-ly.css','w',encoding='utf-8',newline='\n').write("@font-face{font-family:'TL';font-style:normal;font-weight:400;font-display:block;src:url(data:font/woff;base64,"+b64(woff)+") format('woff')}\n")
f=TTFont('ra/ThienLy-Regular.ttf')
for t in('GPOS','GSUB','GDEF'):
    if t in f:del f[t]
o=io.BytesIO();f.save(o);b=o.getvalue();z=zlib.compress(b,9);h=f['head'];tt=f.getGlyphOrder();tid={n:i for i,n in enumerate(tt)}
P={'ps':'ThienLy-Regular','wt':400,'upem':J['em'],'asc':ym,'desc':yn,'cap':int(2.5*U),'bb':[h.xMin,h.yMin,h.xMax,h.yMax],'ia':-37,'len':len(b),
 'cm':','.join('%x:%x'%(c,tid[n]) for c,n in sorted(f.getBestCmap().items())),'aw':','.join('%x'%f['hmtx'][n][0] for n in tt),'lg':{},'z':b64(z)}
open(GOC+'data/pdff-tl.js','w',encoding='utf-8',newline='\n').write('/* Tự sinh từ tools/font/thien-ly/dong_font.py: font Thiên Lý để nhúng vào PDF */\nPDFF.TL = '+json.dumps(P,separators=(',',':'))+';\n')
# đường tâm nét: các nét giống nhau (chữ gốc và chữ có dấu) chỉ ghi một lần; mỗi nét là độ dời từng điểm, đơn vị 1/1000 thân chữ
D=json.load(open('ra/duong_tam_net.json',encoding='utf-8'));net,idx,chuNet=[],{},{}
I=lambda p:[round(v*1000) for v in p]
for c,ds in D.items():
    ra=[]
    for s in ds:
        x=[1 if s.get('mark') else 0]
        for r,ben in zip(s['r'],s['s']):
            q=[I(p) for p in r];k=tuple(v for a,b in zip(q,q[1:]) for v in(b[0]-a[0],b[1]-a[1]))
            if k not in idx:idx[k]=len(net);net.append(list(k))
            x+=[idx[k],*q[0],ben]
        ra.append(x)
    chuNet[c]=ra
vao=''.join(g['ch'] for g in chu if g['kieu']=='v');raC=''.join(g['ch'] for g in chu if g['kieu']=='r')
for g in chu:   # app tính mã hình nối từ vị trí trong hai chuỗi này
    k=g['kieu']
    if k:assert g['ma']==(0xE000+vao.index(g['ch']) if k=='v' else 0xE000+len(vao)+2*raC.index(g['ch'])+(k=='vr'))
RONG={g['ch'][1:]:round(g['rong']/U,3) for g in chu if len(g['ch'])>1}
js='/* Tự sinh từ tools/font/thien-ly/dong_font.py. vao, ra: chữ có hình nhận nối cao, hình đưa nối cao; rong: bề ngang 10 nét cơ bản;\n   net: độ dời từng điểm (1/1000 thân chữ); chu: mỗi nét là [có phải dấu, rồi từng đoạn: số thứ tự trong net, x, y, bên đặt mũi tên] */\n'
open(GOC+'data/thien-ly.js','w',encoding='utf-8',newline='\n').write(js+'const THIEN_LY = '+json.dumps({'vao':vao,'ra':raC,'rong':RONG,'net':net,'chu':chuNet},ensure_ascii=False,separators=(',',':'))+';\n')
kb=lambda p:os.path.getsize(p)//1024
print(len(thu),'hình chữ; cao',ym,'sâu',yn,'| CSS',kb(GOC+'style/font-thien-ly.css'),'KB, PDF',kb(GOC+'data/pdff-tl.js'),'KB, đường tâm nét',kb(GOC+'data/thien-ly.js'),'KB')
