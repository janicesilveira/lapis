import swisseph as swe, json
swe.set_ephe_path('/tmp/ephe')
start=swe.julday(1900,1,1,0); step=5; out=[]
jd=start
while jd < swe.julday(2101,1,1,0):
    out.append(round(swe.calc_ut(jd,15)[0][0]*100)); jd+=step
json.dump({'start':start,'step':step,'lon':out},open('site/data/chiron.json','w'),separators=(',',':'))
print(len(out))
