import swisseph as swe, json, random
swe.set_ephe_path('/tmp/ephe')
random.seed(7); cases=[]
ids={'sol':0,'lua':1,'mercurio':2,'venus':3,'marte':4,'jupiter':5,'saturno':6,'urano':7,'netuno':8,'plutao':9,'nodoNorte':11,'quiron':15}
cases_in=[(1991,8,29,22.0,-32.5667,-53.3833),(1974,12,29,7+20/60,-30.89,-55.53)]
for _ in range(300):
  cases_in.append((random.randint(1920,2079),random.randint(1,12),random.randint(1,28),random.uniform(0,24),random.uniform(-60,60),random.uniform(-180,180)))
for y,m,d,h,lat,lon in cases_in:
  jd=swe.julday(y,m,d,h)
  p={k:swe.calc_ut(jd,i)[0][0] for k,i in ids.items()}
  c,a=swe.houses(jd,lat,lon,b'P')
  cases.append(dict(y=y,m=m,d=d,h=h,lat=lat,lon=lon,p=p,cusps=list(c)))
json.dump(cases,open('/tmp/ref.json','w'))
