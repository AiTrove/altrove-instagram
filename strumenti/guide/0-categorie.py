import json,urllib.request,urllib.parse,urllib.error,time,sys
# elenco sottocategorie con numero di file: python3 cat.py "Gion" ...
for c in sys.argv[1:]:
    for t in range(8):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','generator':'categorymembers','gcmtitle':'Category:'+c,'gcmtype':'subcat','gcmlimit':200,'prop':'categoryinfo'}),headers={'User-Agent':'photo-research/1.0'}),timeout=25))
            if 'error' in r: time.sleep(10);continue
            print('##',c,sorted([(x['title'][9:],x.get('categoryinfo',{}).get('files',0)) for x in r.get('query',{}).get('pages',{}).values() if x.get('categoryinfo',{}).get('files',0)>7],key=lambda a:-a[1])[:28],flush=True);break
        except urllib.error.HTTPError as e: time.sleep(int(e.headers.get('retry-after') or 20)+1)
        except Exception as e: time.sleep(4)
    time.sleep(1.5)
