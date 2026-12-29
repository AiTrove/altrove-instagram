import json,urllib.request,urllib.parse,urllib.error,re,time,sys
cl=lambda s:re.sub(r'\s+',' ',re.sub('<[^>]+>','',s)).strip()
def call(host,p):
    for t in range(12):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://%s/w/api.php?'%host+urllib.parse.urlencode(p),headers={'User-Agent':'photo-research/1.0'}),timeout=40))
            if 'error' in r: print(host,r['error'].get('code'),flush=True);time.sleep(6);continue
            return r
        except urllib.error.HTTPError as e: w=int(e.headers.get('retry-after') or 10)+1;print(host,e.code,w,flush=True);time.sleep(w)
        except Exception as e: print(e);time.sleep(3)
host,nome=sys.argv[1:3];tit='|'.join(sys.argv[3:]);d={};n=0
p={'action':'query','format':'json','generator':'images','titles':tit,'gimlimit':50,'redirects':1,'prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':500,'iiextmetadatafilter':'LicenseShortName|Artist|ImageDescription|DateTimeOriginal'}
cont={}
for k in range(9):
    r=call(host,{**p,**cont})
    if not r: break
    for x in r.get('query',{}).get('pages',{}).values():
        n+=1;i=(x.get('imageinfo') or [None])[0]
        if not i or not re.search(r'\.jpe?g$',x['title'],re.I): continue
        m=i.get('extmetadata',{});lic=m.get('LicenseShortName',{}).get('value','')
        if 'SA' in lic or not re.match(r'^(CC0|CC BY [234]|Public)',lic) or min(i['width'],i['height'])<1200 or i['width']/i['height']>2.1: continue
        t='File:'+x['title'].split(':',1)[1];d[t]={'lic':lic,'w':i['width'],'h':i['height'],'url':i['url'],'th':i['thumburl'],'art':cl(m.get('Artist',{}).get('value',''))[:60],'d':cl(m.get('ImageDescription',{}).get('value',''))[:160],'data':cl(m.get('DateTimeOriginal',{}).get('value',''))[:10]}
    json.dump(d,open('pag_%s.json'%nome,'w'),ensure_ascii=False);print(nome,k,n,len(d),flush=True)
    if 'continue' not in r: print('FINE');break
    cont=r['continue'];time.sleep(1)
