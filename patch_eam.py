# patch_eam.py : panel "Length of day excitation" (ESMGFZ AAM, OAM, HAM, SLAM)
# Letakkan di folder yang sama dengan geodetic_globe.html, lalu RUN (perlu internet).
import os, re, sys, json, shutil, datetime
import urllib.request
from urllib.parse import urljoin

BASE = "https://rz-vm480.gfz.de/files/ESMGFZ/EAM/"
HERE = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(HERE, "geodetic_globe.html")
BACKUP = os.path.join(HERE, "geodetic_globe_backup_eam.html")
NAMES = ["AAM", "OAM", "HAM", "SLAM"]
PAST = 30  # hari ke belakang

def stop(msg):
    sys.exit("BERHENTI (HTML tidak diubah): " + msg)

def get(url):
    print("Unduh:", url)
    req = urllib.request.Request(url, headers={"User-Agent": "geodetic-globe-patch"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "replace")

def links(url):
    found = re.findall(r'href="([^"?#]+)"', get(url), re.I)
    out = [urljoin(url, h) for h in found]
    return sorted({u for u in out if u.startswith(url) and u != url})

def leaf(u):
    return u.rstrip("/").split("/")[-1]

def parse(text):
    """Kembalikan {mjd_hari: (massa_z, gerak_z)} berupa rata-rata harian."""
    acc = {}
    for line in text.splitlines():
        p = line.split()
        if len(p) < 8 or not re.fullmatch(r"(19|20)\d\d", p[0]):
            continue
        try:
            # baris: YYYY MM DD [HH] MJD massa(x,y,z) [gerak(x,y,z)]
            i = next(k for k in (3, 4) if 40000 < float(p[k]) < 90000)
            mjd = float(p[i])
            v = [float(s) for s in p[i + 1:]]
        except (StopIteration, ValueError, IndexError):
            continue
        if len(v) not in (3, 6):
            continue
        a = acc.setdefault(int(mjd), [0.0, 0.0, 0])
        a[0] += v[2]
        a[1] += v[5] if len(v) == 6 else 0.0
        a[2] += 1
    return {d: (a[0] / a[2], a[1] / a[2]) for d, a in acc.items()}

def find_dir(dirs, name, forecast):
    want = "operational_%s%s" % (name, "_forecast" if forecast else "")
    hit = [d for d in dirs if leaf(d).lower() == want.lower()]
    return hit[0] if hit else None

def load(dirs, name, today):
    year = (datetime.date(1858, 11, 17) + datetime.timedelta(today)).year
    data = {}
    # prakiraan dulu, analisis menimpa hari yang sama
    fdir = find_dir(dirs, name, True)
    if fdir:
        files = [u for u in links(fdir) if u.endswith(".asc") and name in leaf(u)]
        if files:
            for d, v in parse(get(files[-1])).items():
                data[d] = (v[0], v[1], 1)
    if not any(x[2] for x in data.values()):
        print("PERINGATAN: prakiraan %s tidak ditemukan." % name)
    adir = find_dir(dirs, name, False)
    if not adir:
        stop("folder operational_%s tidak ada. Isi: %s" % (name, [leaf(d) for d in dirs]))
    listing = links(adir)
    files = [u for u in listing if u.endswith(".asc")
             and re.search(r"_(%d|%d)\.asc$" % (year - 1, year), u)]
    if not files:
        stop("berkas tahunan %s tidak ditemukan. Isi: %s" % (name, [leaf(u) for u in listing][-10:]))
    for u in files:
        for d, v in parse(get(u)).items():
            data[d] = (v[0], v[1], 0)
    return data

CSS = """#eam{font-size:12px;color:var(--dim);border-top:1px solid #16334f;padding:0 12px}
#eam summary{padding:8px 0;cursor:pointer;color:var(--ink);font-size:13px}
#eam .box{max-height:40vh;overflow:auto;padding-bottom:8px}
#eam table{width:100%;border-collapse:collapse}#eam td,#eam th{text-align:right;padding:2px 0;font-weight:400}
#eam td:first-child,#eam th:first-child{text-align:left}#eam td{color:var(--ink)}
#eam svg{display:block;width:100%;height:auto;margin-top:6px}#eam p{margin:6px 0 0}
"""

PANEL = """<details id="eam"><summary>Length of day excitation <span id="eamNow"></span></summary><div class="box">
<table id="eamT"></table><div id="eamG"></div>
<p>Daily means of χ3 from <a style="color:var(--ink)" href="https://rz-vm480.gfz.de/files/ESMGFZ/EAM/" target="_blank" rel="noopener">ESMGFZ (GFZ Potsdam)</a>, as ΔLOD = χ3 × 86400 s. Anomalies from the 2003–2014 mean, tides not included, so this is not the observed LOD. Dashed lines are forecasts. Downloaded <span id="eamAt"></span>.</p>
</div></details>
"""

JS = r"""
// length of day excitation (ESMGFZ)
(()=>{const S=__DATA__,at='__AT__';
const names=['AAM','OAM','HAM','SLAM'],col=['#4fb8e8','#82e6aa','#f2bd6b','#c4a6ff'];
const q=i=>document.getElementById(i),ms=x=>(x>=0?'+':'\u2212')+Math.abs(x).toFixed(3);
const day=m=>new Date((m-40587)*864e5).toISOString().slice(0,10);
q('eamAt').textContent=at;
function table(){const d=Math.floor(Date.now()/864e5+40587),i=d-S.d0;
if(i<0||i>=S.n){q('eamT').innerHTML='<tr><td>No data for today. Refresh the table.</td></tr>';q('eamNow').textContent='';return}
let h='<tr><th>'+day(d)+(names.some(k=>S[k][i][2])?' (forecast)':'')+'</th><th>Mass</th><th>Motion</th><th>Total ms</th></tr>',a=0,b=0;
names.forEach((k,j)=>{const v=S[k][i];a+=v[0];b+=v[1];h+='<tr><td style="color:'+col[j]+'">'+k+'</td><td>'+ms(v[0])+'</td><td>'+ms(v[1])+'</td><td>'+ms(v[0]+v[1])+'</td></tr>'});
q('eamT').innerHTML=h+'<tr><td>Sum</td><td>'+ms(a)+'</td><td>'+ms(b)+'</td><td>'+ms(a+b)+'</td></tr>';
q('eamNow').textContent=ms(a+b)+' ms'}
function chart(){const W=360,H=150,L=34,n=S.n;
const series=names.map(k=>({k,y:S[k].map(v=>v[0]+v[1]),f:S[k].map(v=>v[2])}));
series.push({y:series[0].y.map((_,i)=>series.reduce((s,o)=>s+o.y[i],0)),f:series[0].y.map((_,i)=>Math.max(...series.map(o=>o.f[i])))});
const all=series.flatMap(o=>o.y),lo=Math.min(0,...all),hi=Math.max(0,...all),p=(hi-lo||1)*.05;
const X=i=>L+i*(W-L-2)/Math.max(1,n-1),Y=v=>4+(hi+p-v)/(hi-lo+2*p||1)*(H-22);
let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Length of day excitation by source">';
for(const v of[hi,0,lo])s+='<path d="M'+L+' '+Y(v)+'H'+W+'" stroke="#1b3b5a" fill="none"/><text x="0" y="'+(Y(v)+3)+'" fill="#6f93b5" font-size="9">'+v.toFixed(2)+'</text>';
series.forEach((o,j)=>{for(const f of[0,1]){let d='',pen=false;
o.y.forEach((v,i)=>{const use=f?(o.f[i]||o.f[i+1]):!o.f[i];if(!use){pen=false;return}d+=(pen?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1);pen=true});
s+='<path d="'+d+'" fill="none" stroke="'+(col[j]||'#d7ecff')+'" stroke-width="'+(j<4?1:1.8)+'"'+(f?' stroke-dasharray="4 3"':'')+'/>'}});
const t=Date.now()/864e5+40587-S.d0-.5;
if(t>=0&&t<=n-1)s+='<path d="M'+X(t)+' 4V'+(H-18)+'" stroke="#ff7a6b" fill="none"/>';
s+='<text x="'+L+'" y="'+(H-4)+'" fill="#6f93b5" font-size="9">'+day(S.d0)+'</text><text x="'+W+'" y="'+(H-4)+'" text-anchor="end" fill="#6f93b5" font-size="9">'+day(S.d0+n-1)+'</text></svg>';
q('eamG').innerHTML=s}
table();chart();setInterval(()=>{table();chart()},600000)})();
"""

def main():
    if not os.path.isfile(HTML):
        stop("geodetic_globe.html tidak ada di folder ini.")
    with open(HTML, encoding="utf-8", newline="") as f:
        html = f.read()
    if 'id="eam"' in html:
        stop("patch ini sudah pernah diterapkan.")
    anchors = ["</style></head>", '<details id="src">', "</script></body></html>"]
    for a in anchors:
        if html.count(a) != 1:
            stop("anchor %r ditemukan %d kali." % (a, html.count(a)))
    now = datetime.datetime.now(datetime.timezone.utc)
    today = (now.date() - datetime.date(1858, 11, 17)).days
    try:
        dirs = [u for u in links(BASE) if u.endswith("/")]
        raw = {k: load(dirs, k, today) for k in NAMES}
    except OSError as e:
        stop("unduhan gagal: %s" % e)
    d0 = today - PAST
    end = min(max(raw[k], default=0) for k in NAMES)
    if end < today:
        stop("data hanya sampai MJD %d, hari ini %d." % (end, today))
    for k in NAMES:
        miss = [d for d in range(d0, end + 1) if d not in raw[k]]
        if miss:
            stop("%s bolong pada MJD %s" % (k, miss[:5]))
    S = {"d0": d0, "n": end - d0 + 1}
    for k in NAMES:
        S[k] = [[round(raw[k][d][0] * 86400e3, 4), round(raw[k][d][1] * 86400e3, 4), raw[k][d][2]]
                for d in range(d0, end + 1)]
    js = JS.replace("__DATA__", json.dumps(S, separators=(",", ":"))).replace(
        "__AT__", now.strftime("%Y-%m-%d %H:%M UTC"))
    new = html.replace(anchors[0], CSS + anchors[0])
    new = new.replace(anchors[1], PANEL + anchors[1])
    new = new.replace(anchors[2], js + anchors[2])
    shutil.copy2(HTML, BACKUP)
    with open(HTML, "w", encoding="utf-8", newline="") as f:
        f.write(new)
    print("\nSELESAI. Cadangan:", os.path.basename(BACKUP))
    i = today - d0
    for k in NAMES:
        print("%-4s hari ini: %+.3f ms" % (k, S[k][i][0] + S[k][i][1]))
    print("Data sampai MJD %d (%d hari ke depan)." % (end, end - today))

main()
