import json,urllib.request,urllib.error,time,os
P={'k':'idx_kyoto.json','m':'idx_marocco.json','a':'idx_peru1.json','p':'idx_peru2.json','d':'idx_deserto.json'}
I={k:json.load(open(v)) for k,v in P.items()}
M={'torii':'k1','fushimi':'k38','kiyomizu':'k55','yasaka':'k8','bambu':'d31','kinkaku':'k85','kinkaku2':'k89',
'mpnebbia':'p37','lima':'p39','arequipa':'p69','valle':'p55','machu':'p22','cusco':'a24','arcobaleno':'a15','alpaca':'a8','arcob2':'a17','olla':'p51',
'koutoubia':'m18','chef':'m42','essa':'d38','dune':'d25','palme':'m19','porta':'m24','frutta':'m14'}
c=json.load(open('cand_mondo.json'));T={}
for v in c.values(): T.update(v)
cr=json.load(open('crediti.json'))
for k,r in M.items():
    t=I[r[0]][int(r[1:])][0];x=T[t];cr[k]={'file':t,**{a:x[a] for a in('lic','art','d','data','w','h')},'pagina':'https://commons.wikimedia.org/wiki/'+t.replace(' ','_')}
    print(k,'|',t[5:],'|',x['lic'],'|',x['art'],'|',x['d'][:90],'|',x['w'],x['h'],flush=True)
    f='grandi/%s.jpg'%k
    if os.path.exists(f): continue
    p=x['w']/x['h'];W=next((s for s in(1280,1920,3840) if s>=1920*p*(1 if k in('lima','arequipa','valle','machu','cusco','arcobaleno','alpaca','arcob2','olla','mpnebbia') else .72) and s<x['w']),None) or (1920 if x['w']>1920 else 1280)
    u=x['th'].split('?')[0].replace('/500px-','/%dpx-'%W)
    for a in range(6):
        try: b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'photo-research/1.0'}),timeout=40).read();open(f,'wb').write(b);print('  ok',W,len(b)//1024,flush=True);break
        except urllib.error.HTTPError as e:
            r2=int(e.headers.get('retry-after') or 5);print('  ',W,e.code,r2,flush=True)
            if r2>90: break
            time.sleep(r2+1)
    time.sleep(.5)
json.dump(cr,open('crediti.json','w'),ensure_ascii=False,indent=1)
