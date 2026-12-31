"""Segarkan EOP dan EAM di index.html (dijalankan GitHub Actions).
Memakai fungsi unduh dan baca dari refresh_eop.py dan patch_eam.py."""
import datetime, json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
INDEX = ROOT / 'index.html'

def borrow(name):
    code = (ROOT / name).read_text(encoding='utf-8').rstrip()
    if not code.endswith('\nmain()'):
        sys.exit(f'{name}: isi tidak sesuai dugaan')
    ns = {'__file__': str(ROOT / name), '__name__': name[:-3]}
    exec(compile(code[:-len('main()')], name, 'exec'), ns)
    return ns

def one(pattern, text):
    m = list(re.finditer(pattern, text))
    if len(m) != 1:
        raise SystemExit(f'anchor {pattern!r} ditemukan {len(m)} kali')
    return m[0]

def swap(text, pattern, new):
    m = one(pattern, text)
    return text[:m.start()] + new + text[m.end():]

def migrate(html):
    """Sekali saja: pindahkan data/eop.js dan data/eam.js ke index.html."""
    if '<script src="data/eop.js"></script>' not in html:
        return html
    hits = [p for p in (ROOT / 'js').glob('*.js') if 'const S=window.EAM,at=' in p.read_text(encoding='utf-8')]
    if len(hits) != 1:
        sys.exit(f'kode EAM ditemukan di {len(hits)} file')
    code = hits[0].read_text(encoding='utf-8')
    at = one(r"const S=window\.EAM,at='([^'\n]*)';", code)
    eop = (ROOT / 'data/eop.js').read_text(encoding='utf-8')
    eam = (ROOT / 'data/eam.js').read_text(encoding='utf-8')
    for name, body in (('eop', eop), ('eam', eam + f"window.EAM_AT='{at[1]}';\n")):
        tag = f'<script src="data/{name}.js"></script>'
        if html.count(tag) != 1:
            sys.exit(f'tag {name} tidak tepat satu kali')
        html = html.replace(tag, f'<script>\n{body}</script>')
    hits[0].write_text(code.replace(at[0], 'const S=window.EAM,at=window.EAM_AT;'), encoding='utf-8')
    INDEX.write_text(html, encoding='utf-8')
    (ROOT / 'data/eop.js').unlink()
    (ROOT / 'data/eam.js').unlink()
    print('Data EOP dan EAM dipindah ke index.html.')
    return html

def eop(html):
    r = borrow('refresh_eop.py')
    ut_m = one(r'const UT1=\[([-0-9,]+)\],UT0=(\d+),', html)
    xy_m = one(r'const XP=\[([-0-9,]+)\],YP=\[([-0-9,]+)\]', html)
    d0, rows, date, vol = r['parse'](r['fetch']())
    ut = [round(v[2] * 1e5) for v in rows]
    x = [round(v[0] * 1e4) for v in rows]
    y = [round(v[1] * 1e4) for v in rows]
    old0 = int(ut_m[2])
    old = [[int(v) for v in s.split(',')] for s in (ut_m[1], xy_m[1], xy_m[2])]
    if d0 < old0:
        raise SystemExit('ser7.dat lebih lama daripada data di index.html')
    if d0 == old0 and [ut, x, y] == old:
        print('EOP: belum ada data baru.')
        return html
    i = d0 - old0
    if i < len(old[0]) and (abs(ut[0] - old[0][i]) > 2000 or abs(x[0] - old[1][i]) > 200
                            or abs(y[0] - old[2][i]) > 200):
        raise SystemExit('nilai baru berbeda jauh dari tabel lama')
    if any(abs(b - a) > 50000 for a, b in zip(ut, ut[1:])):
        raise SystemExit('ada lompatan UT1-UTC')
    j = lambda a: ','.join(map(str, a))
    html = swap(html, r'const UT1=\[[-0-9,]+\],UT0=\d+,', f'const UT1=[{j(ut)}],UT0={d0},')
    html = swap(html, r'const XP=\[[-0-9,]+\],YP=\[[-0-9,]+\]', f'const XP=[{j(x)}],YP=[{j(y)}]')
    m = one(r'(IERS Bulletin A</a>, )\d{1,2} [A-Z][a-z]+ \d{4}, Vol\. [IVXL]+ No\. \d+', html)
    print(f'EOP: Bulletin A {date}, {vol}')
    return html[:m.start()] + f'{m[1]}{date}, {vol}' + html[m.end():]

def eam(html):
    e = borrow('patch_eam.py')
    m = one(r'window\.EAM=(\{[^\n]*\});', html)
    now = datetime.datetime.now(datetime.timezone.utc)
    today = (now.date() - datetime.date(1858, 11, 17)).days
    dirs = [u for u in e['links'](e['BASE']) if u.endswith('/')]
    raw = {k: e['load'](dirs, k, today) for k in e['NAMES']}
    d0, end = today - e['PAST'], min(max(raw[k], default=0) for k in raw)
    if end < today:
        raise SystemExit(f'data EAM hanya sampai MJD {end}')
    s = {'d0': d0, 'n': end - d0 + 1}
    for k in raw:
        if any(d not in raw[k] for d in range(d0, end + 1)):
            raise SystemExit(f'{k} bolong')
        s[k] = [[round(raw[k][d][0] * 86400e3, 4), round(raw[k][d][1] * 86400e3, 4), raw[k][d][2]]
                for d in range(d0, end + 1)]
    if json.loads(m[1]) == s:
        print('EAM: belum ada data baru.')
        return html
    html = swap(html, r'window\.EAM=\{[^\n]*\};', 'window.EAM=' + json.dumps(s, separators=(',', ':')) + ';')
    print(f'EAM: sampai MJD {end}')
    return swap(html, r"window\.EAM_AT='[^'\n]*';", f"window.EAM_AT='{now:%Y-%m-%d %H:%M} UTC';")

def font(html):
    """Sekali saja: simpan font Google di data/ agar tersedia offline."""
    links = re.findall(r'<link href="(https://fonts\.googleapis\.com/css2\?[^"]+)" rel="stylesheet">', html)
    if not links:
        return html
    if len(links) != 1:
        raise SystemExit('tautan font tidak tepat satu')
    def get(url):
        agent = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36'}
        with urllib.request.urlopen(urllib.request.Request(url, headers=agent), timeout=60) as r:
            return r.read()
    css = get(links[0].replace('&amp;', '&')).decode('utf-8')
    urls = sorted(set(re.findall(r'url\((https://fonts\.gstatic\.com/[^)]+\.woff2)\)', css)))
    if not urls:
        raise SystemExit('berkas woff2 tidak ditemukan')
    for i, url in enumerate(urls):
        raw = get(url)
        if raw[:4] != b'wOF2':
            raise SystemExit('unduhan font bukan woff2')
        (ROOT / f'data/font-{i}.woff2').write_bytes(raw)
        css = css.replace(url, f'data/font-{i}.woff2')
    tag = f'<link href="{links[0]}" rel="stylesheet">'
    print(f'Font: {len(urls)} berkas disimpan di data/.')
    return html.replace(tag, f'<style>\n{css}</style>')

html = migrate(INDEX.read_text(encoding='utf-8'))
failed = False
for step in (font, eop, eam):            # kegagalan satu sumber tidak menahan yang lain
    try:
        html = step(html)
        INDEX.write_text(html, encoding='utf-8')
    except (SystemExit, Exception) as err:
        print(f'GAGAL {step.__name__.upper()}: {err}')
        failed = True
sys.exit(1 if failed else 0)
