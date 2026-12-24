import json,urllib.request,urllib.error,time,sys,re,os,subprocess
c=json.load(open('cand_mondo.json'));os.makedirs('cm',exist_ok=True)
nome=sys.argv[1];fs=[];lab=[];seen=set()
for k in sys.argv[2:]:
    for t,x in c.get('C:'+k,{}).items():
        if t in seen: continue
        seen.add(t);f='cm/%s.jpg'%re.sub(r'\W+','_',t[5:70])
        if not os.path.exists(f):
            for a in range(5):
                try: open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(x['th'],headers={'User-Agent':'photo-research/1.0'}),timeout=20).read());break
                except urllib.error.HTTPError as e: time.sleep(int(e.headers.get('retry-after') or 5)+1)
                except Exception: time.sleep(2)
            time.sleep(.25)
        if os.path.exists(f): fs.append(f);lab.append((t,x['lic'],x['w'],x['h']))
idx=[]
for i in range(0,len(fs),35):
    a=[]
    for j,f in enumerate(fs[i:i+35]): a+=['-label',str(i+j),f]
    o='foglio_%s_%d.jpg'%(nome,i//35);subprocess.run(['montage']+a+['-geometry','230x230+4+4','-tile','7x','-pointsize','18',o])
json.dump(lab,open('idx_%s.json'%nome,'w'),ensure_ascii=False);print(nome,len(fs))
