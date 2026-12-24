import json,urllib.request,urllib.parse,urllib.error,re,time,sys,os
F='cand_mondo.json';out=json.load(open(F)) if os.path.exists(F) else {}
cl=lambda s:re.sub(r'\s+',' ',re.sub('<[^>]+>','',s)).strip()
LIC='haswbstatement:P275=Q6938433|P275=Q20007257|P275=Q19125117|P275=Q14947546|P275=Q18199165'
Q=[l.strip() for l in open(sys.argv[1]) if l.strip()]
for q in Q:
    if q in out: continue
    p={'action':'query','format':'json','prop':'imageinfo','iiprop':'url|size|extmetadata','iiurlwidth':500,'iiextmetadatafilter':'LicenseShortName|Artist|ImageDescription|DateTimeOriginal'}
    if q.startswith('C:'): p.update({'generator':'categorymembers','gcmtitle':'Category:'+q[2:],'gcmtype':'file','gcmlimit':200})
    else: p.update({'generator':'search','gsrnamespace':6,'gsrlimit':50,'gsrsearch':q+' filetype:bitmap filew:>1800 '+LIC})
    r=None
    for t in range(16):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers={'User-Agent':'photo-research/1.0'}),timeout=40))
            if 'error' in r: print(q,r['error'].get('code'),r['error'].get('info','')[:80],flush=True);r=None;time.sleep(8);continue
            break
        except urllib.error.HTTPError as e: w=int(e.headers.get('retry-after') or 20)+1;print(q,e.code,w,flush=True);time.sleep(min(w,70))
        except Exception as e: print(q,e,flush=True);time.sleep(5)
    if r is None: print('SALTO',q,flush=True);continue
    d={};n=0
    for x in r.get('query',{}).get('pages',{}).values():
        n+=1;i=(x.get('imageinfo') or [None])[0]
        if not i or not re.search(r'\.jpe?g$',x['title'],re.I): continue
        m=i['extmetadata'];lic=m.get('LicenseShortName',{}).get('value','')
        if 'SA' in lic or not re.match(r'^(CC0|CC BY [234]|Public)',lic) or min(i['width'],i['height'])<1300 or i['width']/i['height']>2.1: continue
        d[x['title']]={'lic':lic,'w':i['width'],'h':i['height'],'url':i['url'],'th':i['thumburl'],'art':cl(m.get('Artist',{}).get('value',''))[:60],'d':cl(m.get('ImageDescription',{}).get('value',''))[:160],'data':cl(m.get('DateTimeOriginal',{}).get('value',''))[:10]}
    out[q]=d;json.dump(out,open(F,'w'),ensure_ascii=False,indent=1);print('##',q,n,len(d),flush=True);time.sleep(1.5)
print('FINE')
