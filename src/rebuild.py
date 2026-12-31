import re,sys
# same as src/build.py but keeps the picture already inside index.html
old=open('index.html').read();img=re.search(r'const IMG=(\{.*?\});</script>',old,re.S).group(1)
h=open('src/page.html').read()
for tag,f in re.findall(r"replace\('/\*(\w+)\*/',open\('([\w.]+)'\)",open('src/build.py').read()):h=h.replace('/*%s*/'%tag,open('src/'+f).read())
h=h.replace('/*IMG*/{}',img);open(sys.argv[1],'w').write(h);print('same as live:',h==old)
