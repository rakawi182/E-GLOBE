# refresh_eop.py : segarkan UT1-UTC dan gerak kutub x, y (IERS Bulletin A, ser7.dat)
# Letakkan di folder yang sama dengan geodetic_globe.html, lalu RUN.
# Boleh dijalankan berulang kali. Jika unduhan gagal, simpan ser7.dat terbaru
# secara manual dengan nama ser7_baru.dat di folder ini, lalu RUN lagi.
import os, re, sys, shutil, datetime, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.join(HERE, "geodetic_globe.html")
BACKUP = os.path.join(HERE, "geodetic_globe_backup_eop.html")
LOCAL = os.path.join(HERE, "ser7_baru.dat")
URL = "https://maia.usno.navy.mil/ser7/ser7.dat"
NUM = r"\s+(-?\d*\.\d+)"
DATE = r"^\s*\d{2,4}\s+\d{1,2}\s+\d{1,2}\s+(\d{5})"

def stop(msg):
    sys.exit("BERHENTI (HTML tidak diubah): " + msg)

def fetch():
    if os.path.isfile(LOCAL):
        print("Memakai berkas lokal ser7_baru.dat")
        with open(LOCAL, encoding="latin-1") as f:
            return f.read()
    try:
        with urllib.request.urlopen(URL, timeout=60) as r:
            return r.read().decode("latin-1")
    except OSError as e:
        stop("unduhan gagal: %s" % e)

def parse(text):
    obs, pred = {}, {}
    for line in text.splitlines():
        m = re.match(DATE + NUM * 6 + r"\s*$", line)      # pengamatan: nilai dan galat
        if m:
            obs[int(m[1])] = (float(m[2]), float(m[4]), float(m[6]))
            continue
        m = re.match(DATE + NUM * 3 + r"\s*$", line)      # prediksi
        if m:
            pred[int(m[1])] = (float(m[2]), float(m[3]), float(m[4]))
    head = re.search(r"(\d{1,2} [A-Z][a-z]+ \d{4})\s+(Vol\. [IVXL]+ No\. \d+)", text)
    if not obs or not head:
        stop("isi ser7.dat tidak dikenali.")
    rows = dict(pred)
    rows.update(obs)
    days = list(range(min(obs), max(rows) + 1))
    if len(days) < 300 or any(d not in rows for d in days):
        stop("tabel di ser7.dat tidak lengkap (%d hari)." % len(days))
    return days[0], [rows[d] for d in days], head[1], head[2]

def main():
    if not os.path.isfile(HTML):
        stop("geodetic_globe.html tidak ada di folder ini.")
    with open(HTML, encoding="utf-8", newline="") as f:
        html = f.read()
    pats = [r"const UT1=\[([-0-9,]+)\],UT0=(\d+),",
            r"const XP=\[([-0-9,]+)\],YP=\[([-0-9,]+)\]",
            r"(IERS Bulletin A</a>, )\d{1,2} [A-Z][a-z]+ \d{4}, Vol\. [IVXL]+ No\. \d+"]
    found = []
    for p in pats:
        m = list(re.finditer(p, html))
        if len(m) != 1:
            stop("anchor %r ditemukan %d kali." % (p, len(m)))
        found.append(m[0])

    d0, rows, date, vol = parse(fetch())
    ut = [round(r[2] * 1e5) for r in rows]
    x = [round(r[0] * 1e4) for r in rows]
    y = [round(r[1] * 1e4) for r in rows]

    old0 = int(found[0][2])
    old = [[int(v) for v in s.split(",")] for s in (found[0][1], found[1][1], found[1][2])]
    if d0 < old0:
        stop("ser7.dat lebih lama daripada data di HTML.")
    if d0 == old0 and [ut, x, y] == old:
        stop("belum ada data baru (Bulletin A terbit tiap Kamis).")
    # cek kewajaran terhadap tabel lama pada hari pertama tabel baru
    i = d0 - old0
    if i < len(old[0]) and (abs(ut[0] - old[0][i]) > 2000 or abs(x[0] - old[1][i]) > 200
                            or abs(y[0] - old[2][i]) > 200):
        stop("nilai baru berbeda jauh dari tabel lama; periksa ser7.dat.")
    if any(abs(b - a) > 50000 for a, b in zip(ut, ut[1:])):
        stop("ada lompatan UT1-UTC (detik kabisat?); perlu ditangani dulu.")

    join = lambda a: ",".join(map(str, a))
    reps = ["const UT1=[%s],UT0=%d," % (join(ut), d0),
            "const XP=[%s],YP=[%s]" % (join(x), join(y)),
            found[2][1] + "%s, %s" % (date, vol)]
    for m, new in sorted(zip(found, reps), key=lambda z: -z[0].start()):
        html = html[:m.start()] + new + html[m.end():]
    shutil.copy2(HTML, BACKUP)
    with open(HTML, "w", encoding="utf-8", newline="") as f:
        f.write(html)
    day = lambda m: datetime.date(1858, 11, 17) + datetime.timedelta(m)
    print("SELESAI. Bulletin A %s, %s" % (date, vol))
    print("Tabel: %s s.d. %s (%d hari)" % (day(d0), day(d0 + len(rows) - 1), len(rows)))
    print("Cadangan:", os.path.basename(BACKUP))

main()
