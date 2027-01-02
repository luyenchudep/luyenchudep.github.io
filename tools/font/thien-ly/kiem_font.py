"""Kiểm font: đủ ký tự bài học; luật nối tự động ra đúng hình chữ mà app sẽ chọn bằng mã riêng; khoảng cách trong từ so với quy tắc nối; đường tâm nét nằm trong nét chữ."""
import json,os,re,unicodedata as ud
os.chdir(os.path.dirname(os.path.abspath(__file__)))
import uharfbuzz as hb
from fontTools.ttLib import TTFont
F='ra/ThienLy-Regular.ttf';f=TTFont(F);cm=f.getBestCmap();J=json.load(open('ra/thien_ly.json',encoding='utf-8'));chu={g['ten']:g for g in J['chu']}
face=hb.Face(hb.Blob.from_file_path(F));font=hb.Font(face);ds=f.getGlyphOrder()
def hinh(s,tat=False):
    b=hb.Buffer();b.add_str(s);b.guess_segment_properties();hb.shape(font,b,{'calt':not tat});return[(ds[i.codepoint],p.x_advance)for i,p in zip(b.glyph_infos,b.glyph_positions)]
ra={g['ch'] for g in J['chu'] if g['kieu']=='r'};vao={g['ch'] for g in J['chu'] if g['kieu']=='v'}
def chon(s):
    o=''
    for i,c in enumerate(s):
        v=i>0 and s[i-1] in ra and c in vao;r=c in ra and i+1<len(s) and s[i+1] in vao;k='.'+'v'*v+'r'*r if v or r else ''
        o+=chr(chu[c+k]['ma'])
    return o
src=open('../../../src/data/scripts-td.js',encoding='utf-8').read()
bai=[ud.normalize('NFC',x) for x in re.findall(r'\["(?:rep|pair|line|word|text|para)","((?:[^"\\]|\\.)*)"',src)]
thieu=sorted({c for t in bai for c in t if ord(c) not in cm});print('dòng bài học',len(bai),'| ký tự thiếu:',thieu)
tu=sorted({w for t in bai for w in t.split()});doi=[a+b for a in ra for b in vao]+[a+b+'n' for a in 'oơôbvw' for b in 'oơôbvw']
sai=[w for w in tu+doi if all(ord(c) in cm for c in w) and hinh(w)!=hinh(chon(w),True)]
print('từ và cặp chữ',len(tu)+len(doi),'| nối tự động khác cách app chọn:',len(sai),sai[:5])
# đường tâm nét phải nằm trong nét chữ (cho phép lệch 0,03 thân chữ)
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import distance_transform_edt as dt
def cat(p,n=10):
    if len(p)<3:return[(p[0][0]+(p[-1][0]-p[0][0])*t/20,p[0][1]+(p[-1][1]-p[0][1])*t/20)for t in range(21)]
    q=[p[0],*p,p[-1]];o=[]
    for a,b,c,d in zip(q,q[1:],q[2:],q[3:]):
        for k in range(n):
            u=k/n;o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u**3)for j in(0,1)))
    return o+[tuple(p[-1])]
X=60;pf=ImageFont.truetype(F,round(X/.32),layout_engine=ImageFont.Layout.BASIC);xau=[];phu=[]
for g in J['chu']:
    if not g['tam']:continue
    im=Image.new('L',(560,420));ImageDraw.Draw(im).text((180,290),chr(g['ma']),font=pf,fill=255,anchor='ls');m=np.asarray(im)>100
    P=np.array([(180+x*X,290-y*X)for s in g['tam'] for r in s['r'] for x,y in cat(r)]);d=dt(~m);e=d[P[:,1].round().astype(int),P[:,0].round().astype(int)].max()/X
    z=np.ones_like(m);z[P[:,1].round().astype(int),P[:,0].round().astype(int)]=0;h=dt(z)[m].max()/X
    if e>.045:xau.append((g['ten'],round(float(e),3)))
    if h>.2:phu.append((g['ten'],round(float(h),3)))
print('hình chữ có đường tâm nét:',sum(1 for g in J['chu'] if g['tam']),'| đường ra ngoài nét:',xau[:12],'| nét chữ không có đường đi qua:',phu[:12])
