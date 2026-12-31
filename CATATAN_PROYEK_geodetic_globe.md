# Catatan Proyek: Geodetic Globe

Tanggal: 31 Desember 2026

## Tujuan
Globe HUD interaktif bergaya ilmiah futuristik dengan garis lintang dan bujur yang elegan, rapi, dan profesional. Teks antarmuka berbahasa Inggris profesional.

## Aturan untuk AI di sesi berikutnya
- File HTML utuh tidak diunggah. Yang diunggah: catatan ini dan `geodetic_globe_ringkas.txt` (dibuat dengan `ringkas_html.py` di Pydroid3).
- `<<DATA OMITTED: n chars>>` adalah penanda di ringkasan saja; tidak ada di HTML asli.
- Anchor patch (teks yang dicari di HTML asli) harus diambil dari kode yang tampil utuh di ringkasan, tidak boleh memuat atau melintasi penanda itu.
- Patch harus berhenti tanpa mengubah apa pun jika ada anchor yang tidak ditemukan tepat satu kali, menolak diterapkan dua kali, dan membuat cadangan sebelum menulis.
- Data yang dipotong tidak boleh ditebak; jika data harus diubah, minta sumber datanya.
- Setelah patch dijalankan, ringkasan dibuat ulang sebelum dipakai lagi.

## File kerja
- `geodetic_globe.html` (versi pertama, tetap memakai nama ini)
- Sumber data: `ne_10m_coastline.zip` (Natural Earth 1:10m, 410.957 titik, tertanam di HTML dengan presisi penuh)
- Matahari: `VSOP87A.ear` (hanya diperlukan saat `patch_vsop.py` dijalankan)
- Citra: `bmng_tiles.zip` (hanya diperlukan saat `patch_bmng.py` dijalankan)
- Citra malam: `BlackMarble_2016_3km.jpg`, 13500 × 6750 (hanya diperlukan saat `patch_lampu.py` dijalankan; perlu Pillow)
- Zona waktu: `ne_10m_time_zones.zip` (Natural Earth, shapefile; hanya diperlukan saat `patch_zona.py` dijalankan)
- Nama dan batas (hanya diperlukan saat patch dijalankan): `ne_50m_admin_0_countries`, `ne_10m_admin_1_label_points`, `ne_10m_populated_places_simple`, `ne_10m_geography_marine_polys`, `ne_10m_geography_regions_elevation_points`, `ne_10m_geography_regions_polys`, `gebco_0`, `gebco_1`, `gebco_2` (semua `.geojson`)

## Cara kerja
- Setiap perubahan atau perbaikan dikirim sebagai patch Python, bukan file HTML utuh (hemat kuota).
- Patch dan tombol RUN diletakkan di folder yang sama dengan HTML, lalu dijalankan di Pydroid3.
- Nama file HTML tidak diganti sebelum diminta.

## Isi versi sekarang
- Kendali waktu di bawah baris tombol (lihat `patch_waktu_kendali.py`); Now kembali ke waktu sekarang.
- Judul tab dan judul halaman: "EARTH ORIENTATION" (nama proyek dan nama file HTML tetap).
- Proyeksi ortografik, model bola.
- Panel: View center, Pointer position (4 desimal), Zoom.
- Lapisan: Imagery (Blue Marble), Coastline, Graticule, Reference, Labels, Rotate, Real-time.
- Tombol Oblique: kutub utara ekliptika di atas layar.
- Tombol Twilight: cahaya siang/malam dengan gradasi warna senja, terminator, garis senja −6°, −12°, −18°, titik subsolar (4 desimal).
- Pendar atmosfer di tepi globe (selalu tampil).
- Kilau Matahari di laut dan danau (saat Twilight dan Imagery menyala).
- Relief daratan dibayangi sesuai arah Matahari (saat Twilight dan Imagery menyala).
- Tombol Terminator (di sebelah Time zones; menyala saat dibuka): menampilkan/menyembunyikan garis terminator dan garis senja.
- Lampu kota (Black Marble 2016) di sisi malam, saat Twilight dan Imagery menyala.
- Tombol Borders (batas negara), Places (negara, provinsi, kota dengan titik) dan Physical (laut, puncak, dasar laut, pulau, pegunungan; mati saat dibuka); label muncul bertahap sesuai zoom.
- Tombol Time zones (di sebelah Physical; mati saat dibuka): garis batas dan warna transparan per zona waktu.
- Saat penanda aktif, waktu lokal (UTC+/−) tampil di bawah UT1 dan TAI.
- Kotak input menerima koordinat (desimal atau derajat-menit-detik) dan nama kota, negara, provinsi, puncak, wilayah, laut, dasar laut; saran muncul setelah 2 huruf, dengan koordinat dan UTC+.
- Ketuk globe: kartu berisi koordinat, UTC+, jam dan tanggal lokal, selisih dengan jam HP, kota terdekat; tombol pin menjadikan titik itu penanda, × menutup.
- Panel lipat "Rotation at marker" (muncul bila ada penanda): Speed, LAST, Coriolis f, Inertial, Foucault, Sun alt.; tabel Zenith CIRS dan GCRS (RA, Dec).
- Info Real-time juga memuat EO dan s′; TAI−UTC tampil bersama UT1 dan TAI.
- Interval grid 10°, 15°, 30°; tombol zoom dan Reset.
- Panel lipat "Celestial pole (CIP)": X, Y total, presesi, nutasi; grafik presesi 1900–2100, lintasan nutasi 18,6 tahun, suku 18,6 tahun, setengah tahunan, 13,66 hari.
- Di panel CIP: dX, dY teramati (IERS C04), hanya tampilan.
- Panel lipat "Annual and Chandler wobble": penguraian gerak kutub dari IERS C04 (tahunan, Chandler, kutub rata-rata, sisa), grafik x, y dan amplitudo sejak 1962.
- Panel lipat "Time scales": UTC, UT1, TAI, GPS, TT, TDB, TCG, TCB, TDB−TT, ΔT, MJD (TT), Julian epoch; peringatan "Outside data range" bila UT1/GAST di luar rentang tabel.
- Panel lipat "Length of day excitation": AAM, OAM, HAM, SLAM (mass, motion, total dalam ms) dan grafik.
- Panel lipat "Polar motion and LOD": grafik LOD, jejak kutub x, y, serta pasang surut zonal dan sisanya (ms) dengan nilai hari ini.
- Info Real-time, Twilight, dan Oblique tampil di empat sudut ruang globe (kiri atas: ERA, GMST, GAST; kanan atas: UT1−UTC, LOD, Pole x, y, Subd. UT1, s′; Subd. x/y dan EO di kiri, di bawah GAST; kiri bawah: Subsolar, Twilight; kanan bawah: obliquity, axis tilt).
- Tombol berupa ikon (grid tetap angka 10°, 15°, 30°); nama tombol muncul sebentar saat diketuk.
- Panel membuka ke bawah (halaman bisa digulir); tinggi globe tidak bergantung pada panel yang dibuka.
- Garis acuan: ekuator, meridian 0°/180°, Tropic of Cancer/Capricorn, Arctic/Antarctic Circle.

## Perbaikan yang sudah diterapkan (bagian dari versi pertama)
- Garis ekuator ditipiskan menjadi 1 px tanpa pendar.
- Teks label ditipiskan dan diperkecil (sekitar 10 px), garis tepi gelap lebih halus.

`patch_title.py` (judul panel "LOD LOD"): sudah diterapkan di HP; aman.
`refresh_eam.py` sudah dibuat (diuji dengan data tiruan); sudah dijalankan di HP (30 Des 2026 02:05 WIB): semua unduhan berjalan, berhenti dengan "belum ada data baru", HTML tidak diubah. Penulisan data baru ke HTML belum teruji di HP. Berkas prakiraan yang diambil: AAM `..._363F.asc` versi `MLcorrected`, OAM `..._363F10corr.asc`, HAM dan SLAM `..._363F.asc`. Data EAM di ringkasan 30 Des 2026 hanya sampai 7 Jan 2027 (diunduh 29 Des 2026 13:50 UTC).

## Patch yang sudah diterapkan
- `patch_rotate.py` (30 Des 2026): sudah diterapkan; sudah dicek pengguna, aman.
  - Arah rotasi otomatis (Rotate) dibalik: bujur tengah berkurang, sehingga permukaan bergerak dari barat ke timur.
- `patch_waktu_kendali.py` (30 Des 2026): sudah diterapkan; sudah dicek pengguna, aman.
  - Kendali waktu: −1 d, −1 h, jeda/lanjut, +1 h, +1 d, kecepatan (1×, 60×, 600×, 3600×), dan Now.
  - Waktu simulasi menggantikan `Date.now` di atas waktu yang sudah dikoreksi; saat simulasi, jam UTC berwarna kuning.
- `patch_eo.py` (30 Des 2026): sudah diterapkan di HP; sudah dicek pengguna (30 Des 2026). Info sudut Real-time: EO = ERA − GAST (″) dan s′ = −47 µas × t (TN 36 Pers. 5.30, 5.13).
- `patch_zenith.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 15:03 WIB).
  - Baris Zenith CIRS dan GCRS (RA, Dec) di panel "Rotation at marker": normal geodetik, ITRS → CIRS → GCRS (TN 36 Pers. 5.3, 5.10, 5.40; Tabel 5.2d, 5.2e).
  - Nutasi dipulihkan dari tabel `DE` dan `EE`; gerak kutub dan suku sub-harian diterapkan; dX, dY dan aberasi tidak diterapkan (arah, bukan posisi katalog).
  - Versi kedua hanya mengganti kalimat verifikasi yang usang di panel sumber data; sudah dijalankan; teks baru tampil di panel (screenshot 15:22 WIB).
- `patch_zenith_layout.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 15:08 dan 15:10 WIB).
  - Zenit dipindah ke tabel tersendiri (Right ascension, Declination) di bawah kisi panel.
- `patch_ee.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 13:54 dan 13:57 WIB).
  - Tabel `EE` diganti dari `index.html` baru: 375 nilai mulai MJD 61391; GAST berlaku s.d. sekitar 24 Des 2027.
  - Panel sumber data: kecocokan dengan ERFA `ee06a` 0,005 ms.
- `patch_zoom.py` (29 Des 2026): sudah aman di HP.
  - Zoom maksimum naik dari 12× menjadi 50×.
  - Garis pantai ditanam ulang dengan presisi penuh dari `ne_10m_coastline.zip`; ukuran HTML sekitar 4,4 MB.
  - Rotasi otomatis melambat mengikuti zoom.
- `patch_grid.py` (29 Des 2026): sudah aman di HP.
  - Grid adaptif: interval makin rapat saat di-zoom, 0,5° pada 50×.
  - Interval aktif tampil di bawah angka Zoom; label derajat di tepi kiri dan bawah.
  - Di bawah 2×, tombol 10°/15°/30° bekerja seperti biasa.
- `patch_locate.py` (29 Des 2026): sudah aman di HP.
  - Jam UTC di kanan atas, dari jam HP (belum disinkronkan ke jaringan).
  - Kotak "Latitude, longitude" dengan tombol Go, GPS, dan Clear; penanda merah pada lokasi.
- `patch_realtime.py` (29 Des 2026): sudah diterapkan di HP.
  - Tombol Real-time: globe berputar sesuai rotasi nyata, offline, tanpa sinkronisasi jaringan.
  - Panel ERA, GMST, GAST, UT1−UTC; garis ungu = bujur yang menghadap vernal equinox (bujur = −GAST).
  - Sumber data: `index.html` (NetTime).
- `patch_sources.py` (29 Des 2026): sudah diterapkan di HP.
  - Panel lipat "Data sources and methods", menggantikan teks kaki.
- `patch_polar.py` (29 Des 2026): sudah diterapkan di HP.
  - Baris Pole x dan Pole y di panel Real-time; UT1−UTC dari terbitan yang sama.
  - Data dari `ser7.dat` (IERS Bulletin A); hapus file itu lalu jalankan lagi untuk menyegarkan.
  - Nilai di layar cocok dengan `ser7.dat` pada 29 Des 2026 07:53:39 UTC.
- `patch_oblique.py` (29 Des 2026): sudah diterapkan di HP dan berjalan.
  - Tombol Oblique, garis ekliptika (hijau putus-putus), sumbu rotasi; arah geser mengikuti kemiringan layar.
  - Baris info: true obliquity dan kemiringan sumbu di layar.
  - Obliquity = IAU 2006 mean + nutasi IAU 2000A (tabel harian dari pyerfa); di luar rentang tabel, label menjadi "Mean obliquity".
- `patch_terminator.py` (29 Des 2026): sudah diterapkan di HP; geser dan zoom tetap lancar dengan Twilight menyala.
  - Posisi Matahari: rumus presisi rendah Astronomical Almanac, TT = UTC + 69,184 s; bujur subsolar = α − GAST.
  - Terminator pada ketinggian pusat Matahari 0° (tanpa refraksi dan jari-jari Matahari).
- `patch_night.py` (29 Des 2026): sudah diterapkan di HP; hasil diterima.
  - Kegelapan empat tingkat malam (alfa) dari 50/90/130/170 menjadi 35/60/85/110.
- `patch_location.py` (29 Des 2026): sudah diterapkan di HP; aman.
  - WGS84, tinggi 0, ω = 7,292115×10⁻⁵ rad/s; LAST = GAST + bujur (gerak kutub tidak diterapkan).
  - Screenshot (13:26:51 UTC, -7,521951, 112,566089): 461,13 m/s; -0,1909×10⁻⁴/s; 91,42 h; 1,969°/h CCW; LAST 03:29:11,8 (cocok dengan GAST 19:58:55,9 + bujur/15); Sun alt. -35,4°.
  - Panel mengurangi ruang globe saat Real-time dan Twilight menyala; judulnya bisa diketuk untuk melipat.
- `patch_eam.py`: sudah diterapkan di HP; berjalan aman.
  - Rata-rata harian χ3 dari ESMGFZ, ΔLOD = χ3 × 86400 s; anomali terhadap rata-rata 2003–2014, tanpa pasang surut, jadi bukan LOD teramati.
  - Data 30 hari ke belakang sampai akhir prakiraan, tertanam di HTML (perlu internet saat patch dijalankan); garis putus-putus = prakiraan.
  - Penyegaran: patch menolak diterapkan dua kali; penyegaran lewat `refresh_eam.py`.
- `patch_panels.py`: sudah diterapkan di HP; berjalan aman.
  - Tinggi globe tetap saat panel di bawah tombol dibuka. Panel "Rotation at marker" ada di header, jadi masih memengaruhi tinggi globe.
- `patch_polarlod.py` (29 Des 2026): sudah diterapkan di HP dan berjalan (screenshot 21:11 WIB).
  - Panel "Polar motion and LOD": grafik LOD (minus selisih harian UT1−UTC, termasuk pasang surut) dan jejak kutub x, y dari tabel di HTML; offline.
  - Screenshot: LOD +1,65 ms; rentang grafik -0,81 s.d. 2,09 ms; x 0,067–0,263″; y 0,276–0,465″. Panel EAM +0,699 ms (tidak sebanding).
- `patch_tides.py` (29 Des 2026): sudah diterapkan.
  - Di panel "Polar motion and LOD": LOD dipisah menjadi pasang surut zonal (jingga) dan sisanya (hijau), dalam ms; offline.
  - Model: turunan RG_ZONT2 (IERS Conventions 2010, Tabel 8.1), ditulis ulang dalam JavaScript (`globeZonalLod`), hanya keluaran LOD; bukan perangkat lunak IERS. Pemberitahuan lisensi di dalam kode harus tetap utuh.
  - Uji (30 Des 2026) terhadap `RG_ZONT2.F` (dipindahkan ke JavaScript):
    - Logika `globeZonalLod`, dengan tabel diisi dari berkas, menghasilkan dLOD nilai uji di kepala berkas (T = 0,07995893223819302; 5,035331113978199×10⁻⁵ s).
    - 4 baris tabel yang terlihat di ringkasan sama dengan berkas; baris lainnya terpotong.
    - `cek_zonal.py` dijalankan di HP (30 Des 2026 03:03 WIB): 62 suku di HTML sama dengan `RG_ZONT2.F`.
- `patch_hud.py` (29 Des 2026): sudah diterapkan di HP.
  - Info Real-time, Twilight, Oblique pindah dari header ke sudut ruang globe (`#hud`), sehingga ruang globe tidak mengecil.
  - Tombol bawah globe dan Go, GPS, Clear menjadi ikon.
  - Panel "Rotation at marker" tidak diubah; masih mengecilkan globe saat ada penanda.
- `patch_hud_zoom.py` (29 Des 2026): sudah diterapkan di HP; aman (screenshot 21:51 WIB, 50×).
  - Label peta tidak lagi menumpuk dengan info sudut; label bujur dinaikkan; latar gelap di info sudut saat zoom ≥ 2×.
- `patch_bmng.py`: sudah diterapkan di HP; aman.
  - Citra NASA Blue Marble Next Generation (topografi dan batimetri, Agustus 2004), 72 ubin 30°, dari `bmng_tiles.zip`, tertanam di HTML.
  - Tombol Imagery di baris pertama untuk menyalakan/mematikan citra; kredit citra di panel sumber data.
  - Resolusi ubin mengikuti zoom (256, 900, 1800 px); sekitar 1,9 km per piksel di ekuator pada resolusi penuh.
  - Ukuran HTML sekitar 32,8 MB.
- `patch_subdaily.py` (30 Des 2026): sudah diterapkan di HP, termasuk perbaikan tata letak; aman (screenshot 01:30 WIB).
  - Menambahkan suku sub-harian pasang surut laut (Ray dkk. 1994) dan librasi (TN 36 Tabel 5.1a, 5.1b) ke Pole x, y dan UT1−UTC. Ditulis ulang dalam JavaScript (`globeSubDaily`); bukan perangkat lunak IERS. Pemberitahuan lisensi di dalam kode harus tetap utuh.
  - Perbaikan: nilai sub-harian menimpa UT1−UTC di HUD; kini dipisah menjadi "Subd. x/y" (kiri) dan "Subd. UT1" (kanan) di baris keempat.
  - Screenshot (18:30:27 UTC): x/y -0,221/0,145 mas; UT1 -7,8 µs.
  - Uji librasi UT1 (30 Des 2026) terhadap `UTLIBR.F` (disalin pengguna ke `UTLIBR.txt`; rutin dipindahkan ke JavaScript untuk uji, argumen fundamental dari globe, bukan `FUNDARG.F`):
    - Hasil pindahan cocok dengan kedua nilai uji di kepala berkas (MJD 44239,1 dan 55227,4) sampai sekitar 0,00000002 µs.
    - Globe berbeda paling besar 0,01 µs (1975–2050), dari satu koefisien: suku T2, sin UT1 = 0,05 di globe, 0,04 di `UTLIBR.F`. Sepuluh suku lain sama.
    - Tabel 5.1b (`icc5.pdf`, bab 5 versi pembaruan 10 Agu 2012) menulis 0,05, jadi globe mengikuti tabel. Tidak diubah.
    - Suku pasang surut laut dan librasi gerak kutub diuji kemudian (butir berikut).
  - Uji pasang surut laut dan librasi gerak kutub (30 Des 2026) terhadap `ORTHO_EOP.F`, `CNMTX.F`, `PMSDNUT2.F`, `FUNDARG.F` (rutin dipindahkan ke JavaScript):
    - Pindahan cocok dengan nilai uji di kepala berkas (selisih < 0,000001).
    - Koefisien `SDW`, `SDS`, `SDP` di globe sama dengan berkas. Selisih librasi kutub 1975–2050 < 0,000001 µas.
    - Logika pasang surut laut di globe sama dengan `ORTHO_EOP` bila tabelnya diisi dari `CNMTX.F`.
    - Tabel `SDT` asli terpotong di ringkasan. Diperiksa tidak langsung: nilai Subd. di layar (29 Des 2026 18:30:27 dan 18:49:19 UTC) sama dengan hitungan dari berkas.
    - `cek_sdt.py` dijalankan di HP (30 Des 2026 02:58 WIB): 71 baris `SDT` di HTML sama dengan `CNMTX.F`.
- `patch_night_bm.py` (30 Des 2026): sudah diterapkan di HP; hasil diterima (screenshot 01:37 WIB).
  - Saat citra menyala (`on.bm`), kegelapan malam (alfa) 70/110/145/175; tanpa citra tetap 35/60/85/110.
- `patch_judul.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 01:49 WIB).
  - `<title>` dan `<h1>` dari "Geodetic Globe" menjadi "EARTH ORIENTATION".
- `patch_lampu.py` (30 Des 2026): sudah diterapkan di HP; cek visual aman (laporan pengguna).
  - Citra NASA Black Marble 2016, 72 ubin 30° (JPEG kualitas 85), tertanam di HTML (`NL`); resolusi mengikuti zoom (256, 560, 1125 px).
  - Lampu memudar masuk dari ketinggian Matahari 0° sampai sekitar −6°.
  - Selama lampu dan citra aktif, lapisan gelap malam dibuat transparan (alfa 0), jadi tingkat kegelapan `patch_night_bm.py` tidak terlihat.
  - Kredit ditambahkan di panel sumber data.
- `patch_nama.py` (30 Des 2026): sudah diterapkan di HP (screenshot 04:25 WIB).
  - Perbatasan darat dari negara 50m (WebGL); nama ditanam sebagai JSON (`gaz`), tambahan sekitar 0,75 MB pada uji.
  - Isi: 242 negara, 4.587 provinsi, 7.342 kota, 295 laut, 644 puncak, 5.477 nama dasar laut. "Irian Jaya Barat" ditampilkan sebagai "Papua Barat".
- `patch_wilayah.py` (30 Des 2026): sudah diterapkan di HP.
  - 1.047 nama pulau, pegunungan, gurun, dll. (lapisan Physical, mulai zoom 2×). Memakai fungsi dari `patch_nama.py`.
- `patch_label.py` (30 Des 2026): sudah diterapkan di HP.
  - Label negara 300/10 px, agak transparan; maks. 12 pada zoom di bawah 2×, 25 di bawah 5×; negara terluas didahulukan.
- `patch_titik.py` (30 Des 2026): sudah diterapkan di HP.
  - Titik putih kecil pada kota yang namanya tampil (mulai zoom 2×).
  - Screenshot 04:44 WIB (1×, Borders, Places, Physical, Twilight menyala): label tampil. Titik kota belum terlihat pada screenshot karena zoom 1×.

- `patch_garis.py` (30 Des 2026): sudah diterapkan di HP; hasil diterima.
  - Ekuator 1 → 0,6 px; terminator 1,3 → 0,7 px; garis senja 0,8 → 0,5 px; warna sedikit lebih transparan.
- `patch_meridian.py` (30 Des 2026): sudah diterapkan di HP; hasil diterima (screenshot 05:53 WIB).
  - Meridian 0° 1,3 → 0,7 px; meridian 180° 1,1 → 0,6 px; garis vernal equinox 1,1 → 0,6 px.

- `refresh_eop.py` (30 Des 2026): penyegar UT1−UTC, gerak kutub x, y, dan tanggal Bulletin A dari `ser7.dat`; boleh dijalankan berulang.
  - Dijalankan di HP (30 Des 2026 06:05 WIB): unduhan dan pembacaan berjalan, berhenti dengan "belum ada data baru", HTML tidak diubah. Tabel hasil baca sama persis dengan tabel di HTML. Penulisan data baru belum teruji di HP.
  - Terbitan berikutnya: Kamis, 31 Des 2026.
  - Bila unduhan gagal: simpan `ser7.dat` sebagai `ser7_baru.dat` (hapus lagi setelah dipakai).

- `patch_jam.py` + `patch_titik_jam.py` (30 Des 2026): sudah diterapkan di HP; berhasil (screenshot 06:27–06:28 WIB).
  - Jam HP dikoreksi dengan waktu Cloudflare (`cdn-cgi/trace`) saat online, diulang tiap 10 menit dan saat kembali ke halaman; `Date.now` diganti dengan versi terkoreksi.
  - Titik hijau di sebelah UTC = koreksi pernah berhasil pada sesi ini; nilainya di panel sumber data.
  - Koreksi terukur: sekitar −1,6 s (`uji_jam.html`, 06:13), lalu −1,03 ± 0,26 s dan −1,09 ± 0,22 s. Penyebab perbedaannya belum diketahui.

- `patch_jam_presisi.py` (30 Des 2026): sudah diterapkan di HP (screenshot 06:53 WIB).
  - Satu permintaan pembuka dibuang, 10 sampel, irisan rentang; ukur ulang bila jam HP melompat lebih dari 0,5 s.
  - Hasil: −1,08 ± 0,10 s, 10 sampel, "fastest one used": rentang semua sampel tidak beririsan. Penyebabnya belum diketahui, jadi ± tersebut belum tentu batas yang pasti.

- `patch_tinggi.py` (30 Des 2026): sudah diterapkan di HP; baris Borders/Places/Physical tidak lagi mengecilkan globe.
- `patch_waktu.py` + `patch_posisi_waktu.py` (30 Des 2026): sudah diterapkan di HP (screenshot 11:43 WIB).
  - UT1 (dari tabel Bulletin A) dan TAI (UTC + 37 s) di kanan bawah globe, di atas info Oblique.
  - `tai-utc.f` tidak dipakai (tabel berhenti 31 Des 2003).
- `patch_leapsec.py`: sudah diterapkan di HP; sudah dicek pengguna (30 Des 2026). Membaca TAI−UTC dari `leapsec.dat` (28 entri, terakhir 37 s sejak 1 Jan 2017). TT pada hitungan globe tetap 69,184 s.
- Pelajaran: sebelum menambah elemen di area globe, periksa semua sudut HUD di ringkasan (termasuk mode Oblique dan Twilight).

- `patch_zona.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 12:20–12:23 WIB).
  - Data `ne_10m_time_zones.zip`: 120 zona, warna dari `map_color8`, disederhanakan sekitar 1 km, tambahan sekitar 0,9 MB.
  - Waktu lokal memakai aturan zona waktu browser bila ada nama zona (`tz_name1st`), selain itu offset Natural Earth.
  - Batas berasal dari peta 2012, jadi sebagian bisa sudah usang.
  - Screenshot: penanda di Mojokerto menampilkan GMT+7.
- `patch_cari.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 12:39–12:40 WIB).
  - Pencarian tempat dari data nama yang tertanam (`gaz`) dan kartu ketuk; offline.
- `patch_utc.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 12:59 WIB).
  - Kartu menampilkan UTC+n, bukan nama kota wakil Natural Earth (sebelumnya Bali tertulis Australia/Perth, Ambon Asia/Tokyo).
- `patch_kartu.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 13:07 WIB).
  - Label GMT+ menjadi UTC+ (baris di bawah TAI dan saran pencarian); GMT+ di samping jam pada kartu dihapus.
- `patch_tzid.py`: dibuat, tidak dipakai (unduhan 83 MB dinilai tidak sepadan).
- `patch_tumpuk.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 13:24–13:26 WIB).
  - Kotak UT1/TAI/UTC ikut dihitung dalam pencegahan tumpang tindih label.
  - Daftar posisi label direset sekali di awal setiap gambar ulang, termasuk mode Real-time.
- `patch_vernal.py` (30 Des 2026): sudah diterapkan di HP; aman (screenshot 13:32–13:33 WIB).
  - Posisi cadangan label "Vernal equinox" ditambah; label muncul pada 1,0× dan 1,4×.

Ringkasan terbaru (30 Des 2026; HTML 41.237.400 byte, sha256 diawali `301810e4`) memuat seluruh patch yang diterapkan sebelum `patch_rotate.py` dan `patch_waktu_kendali.py`; buat ulang ringkasan sebelum patch berikutnya. `patch_tzid.py` tidak dipakai.
- `patch_vsop.py` (30 Des 2026): sudah diterapkan di HP (screenshot 19:08–19:09 WIB).
  - Posisi Matahari memakai `VSOP87A.ear` (Bumi, 3.538 suku), menggantikan rumus Almanac dari `patch_terminator.py`. Waktu tempuh cahaya dan aberasi → FK5 J2000 (dianggap GCRS) → CIRS; bujur subsolar = RA − ERA.
  - Di luar rentang tabel nutasi memakai deret nutasi empat suku.
  - Titik subsolar tampil 4 desimal. Screenshot (12:08:56 UTC): 23,1458° S, 1,6144° W.
  - Uji: posisi Bumi vs `vsop87.chk` maks. 5×10⁻¹¹ au (10 epoch). 
  - Uji ERFA (`uji_vsop.py`, dijalankan di HP 30 Des 2026): arah Matahari (GCRS) 2026–2050, 6.665 epoch, RMS 0,0247″, maks. 0,0415″ (2041-04-13).
  - Subsolar di layar (12:08:56 UTC) cocok dengan ERFA sampai 4 desimal.
- `patch_skala_waktu.py` (30 Des 2026): sudah diterapkan di HP (screenshot 21:05 WIB).
  - Panel "Time scales"; TDB−TT dari `dtdb.for` (787 suku, geosentrik), dibaca dari `sofa_f-20231011.zip` saat patch dijalankan; TAI−UTC dari tabel detik kabisat di HTML.
  - Uji: kode hasil patch terhadap nilai uji `t_sofa_f.for` (`iau_DTDB`), selisih < 10⁻¹⁷ s. Konstanta TT, TCG, TCB, epoch Julian sama dengan `taitt.for`, `tttcg.for`, `tdbtcb.for`, `epj.for`.
  - Screenshot (UTC 14:05:24,116): TAI, GPS, TT, TCG, TCB, TDB−TT (−123,059 µs), MJD, epoch Julian cocok dengan hitungan ulang.
  - UT1 berasal dari tabel Bulletin A, bukan dari SOFA. Peringatan luar rentang belum diuji.
- `patch_lisensi_sofa.py` (30 Des 2026): sudah dijalankan di HP (laporan pengguna).
  - Menambahkan komentar `SOFA DERIVED WORK NOTICE` di kode sumber HTML: uraian perbedaan dari SOFA (butir 3b) dan teks lisensi dari `dtdb.for` (butir 3e). Tidak tampil di layar.
  - Diperiksa lewat ringkasan baru (41.416.900 byte, sha256 diawali `de2c7a22`): blok komentar ada satu kali dan utuh; satu-satunya perubahan isi dibanding ringkasan sebelumnya. Perlu `sofa_f-20231011.zip` hanya saat patch dijalankan.

- `patch_cip.py` (31 Des 2026): sudah diterapkan di HP; lolos (screenshot 07:01–07:02 WIB). Perlu `sofa_f-20231011.zip` hanya saat patch dijalankan.
  - Panel "Celestial pole (CIP)", offline, mengikuti waktu yang ditampilkan; dibuat lewat JavaScript di luar daftar panel `fit`, agar tinggi globe tidak berkurang (belum dicek lewat screenshot).
  - Presesi = bagian polinomial TN 36 Pers. 5.16 (termasuk frame bias); nutasi = total (`globeNut` + `zenXYS`) dikurangi polinomial; tiga suku dari Tabel 5.2a, 5.2b.
  - Uji di HP terhadap nilai uji SOFA XY06 (MJD 53736, dibaca dari `t_sofa_f.for`): X −0,08 µas, Y 0,58 µas.
  - Screenshot (31 Des 2026): X +545,2627″, Y +5,1998″; nutasi +4,2513″, +6,8468″.
  - Versi pertama patch gagal membaca `t_sofa_f.for` (HTML tidak diubah); pembaca nilai uji diperbaiki.
  - HTML 46.231.185 byte; ringkasan perlu dibuat ulang.

- `patch_chandler.py` (31 Des 2026): sudah diterapkan di HP; berjalan (screenshot 07:15 WIB).
  - Data IERS EOP C04 operasional (`eopc04.1962-now`, sekitar 5 MB), x dan y harian tertanam; hari terakhir 30 Nov 2026. Perlu internet atau file lokal hanya saat patch dijalankan.
  - Kuadrat terkecil, jendela 2336 hari: konstanta, pergeseran linear, 365,25 hari, 433 hari. Bukan produk IERS. Sesudah hari terakhir data, nilainya ekstrapolasi.
  - Screenshot, jendela 9 Jul 2020 s.d. 30 Nov 2026: amplitudo x, y tahunan 104, 94 mas; Chandler 55, 53 mas; sisa RMS 19, 20 mas.
  - Pembanding: ekstrapolasi (x 80, y 334 mas) terhadap earthrotation.net 30 Des 2026 (x 72, y 363 mas): selisih +8 dan -29 mas.
  - Uji data tiruan (tahunan 90 mas, Chandler 150 mas) terbaca kembali tepat.
  - Tidak ada `refresh` untuk data C04. Ringkasan baru (memuat `patch_cip.py` dan `patch_chandler.py`): 46.467.929 byte, sha256 diawali `bc594d48`.

- `patch_sinkron.py` (31 Des 2026): sudah diterapkan pada globe (terverifikasi lewat ringkasan: `clock correction v3` ada satu kali, v2 tidak ada). Berlaku juga untuk `earth_clock.html`.
  - Temuan dari `uji_jam2.html` (31 Des 2026 07:23 UTC, 30 sampel): semua `ts` Cloudflare bulat per detik, jadi tiap sampel bisa meleset sampai 1 s (rentang −2254 s.d. −1327 ms). Ini menjelaskan hasil koreksi yang berbeda-beda dan "fastest one used" sebelumnya.
  - v3 menganggap waktu server di antara `ts` dan `ts` + 1 s, dan mengatur permintaan dekat pergantian detik (maks. 16 sampel).
  - Uji server tiruan (pada `earth_clock.html`): galat sekitar 0,01 s, 6–8 sampel.
  - Dicek di HP (screenshot 14:35–14:36 WIB) pada `earth_clock.html`: koreksi −1,30 ± 0,04 s (13 sampel); time.is: jam HP 1,4 s lebih cepat (±0,193 s). Cocok; `ts` dibulatkan ke bawah (bila ke terdekat, hasilnya sekitar −1,8 s, di luar rentang time.is). Globe (screenshot 14:39–14:40 WIB): −1,28 ± 0,04 s (16 sampel); time.is 1,4 s lebih cepat (±0,164 s). Cocok.
  - Baris "Phone clock ... moved" di `uji_jam2.html` salah hitung (ikut memuat lama respons).
  - Ringkasan baru: 46.468.422 byte, sha256 diawali `787746db`.

- `patch_dxdy.py` (31 Des 2026): sudah diterapkan di HP; tampil benar (screenshot 15:14 WIB).
  - Panel CIP menampilkan dX, dY teramati dari IERS C04 (tabel dan grafik sejak 2000). Hanya tampilan: tidak diterapkan pada X, Y, atau zenit (keputusan pengguna).
  - Screenshot: data terakhir 30 Nov 2026, dX +0,376, dY −0,101 mas; sejalan dengan Bulletin A (30 Sep 2026: +0,361, −0,107).
  - Tidak ada `refresh`. Ringkasan baru: 46.551.689 byte, sha256 diawali `b52db04d`.

## Sumber data dan hasil pemeriksaan
- Skala waktu: IAU SOFA Fortran 77, rilis 2023-10-11 (`sofa_f-20231011.zip`; hanya diperlukan saat `patch_skala_waktu.py` dijalankan).
- Matahari: VSOP87A (Bretagnon & Francou 1988), berkas `VSOP87A.ear` dari pengguna.
- Garis pantai: Natural Earth 1:10m, versi 5.0.0-pre9.
- Citra: NASA Blue Marble Next Generation, Agustus 2004, 21600 × 10800 (keterangan dari `patch_bmng.py`; belum dicek silang).
- Zona waktu: Natural Earth 1:10m Time Zones (sumber utama peta CIA, Mei 2012).
- Batas dan nama: Natural Earth; nama dasar laut: berkas `gebco_*` dari pengguna (asal dan versinya belum dicek).
- Lampu kota: NASA Black Marble 2016 (Suomi NPP VIIRS), sekitar 3 km per piksel (keterangan dari `patch_lampu.py`; belum dicek silang).
- Eksitasi LOD: ESMGFZ (GFZ Potsdam), https://rz-vm480.gfz.de/files/ESMGFZ/EAM/. Tabel di ringkasan: 40 hari mulai MJD 61373 (29 Nov 2026 s.d. 7 Jan 2027). Nilainya belum dicek silang.
- UT1−UTC: IERS Bulletin A, 24 Des 2026, Vol. XXXIX No. 052; 372 hari, 18 Des 2026 s.d. 24 Des 2027, dibaca langsung dari `ser7.dat`. Tabel ekuinoks (GAST) berlaku s.d. sekitar 24 Des 2027.
- Oblique, dicek dari screenshot (29 Des 2026 08:27:42 UTC, bujur tengah 141,8005° E, lintang 0°): tan(tilt) = tan ε · sin(270° − GAST − λ); ε = 23,43768° (nilai layar), GAST ≈ GMST = 224,738°; hasil 23,30°, cocok dengan layar. Ini memeriksa geometri, bukan nilai ε.
- TT = UTC + 69,184 s (IERS Bulletin C 72).
- ERA, GMST, GAST cocok dengan ERFA dalam 0,001 detik busur (satu epoch uji).
- Dikonfirmasi 29 Des 2026 dari PDF IERS Conventions (2010), TN 36 (`tn36.pdf`):
  - Persamaan 5.15 (ERA), hlm. 52, dan 5.32 (GMST), hlm. 61: nomor benar; koefisien sama dengan kode `compute()`.
  - Uji hitung memakai dua rumus itu terhadap nilai uji SOFA `t_sofa_c` (dikutip dari ingatan AI, berkas SOFA tidak dibuka): `iauEra00(2400000.5, 54388.0)` = 0,4022837240028158 rad; `iauGmst06` (UT1 = TT = MJD 53736) = 1,7541749718700912 rad; selisih keduanya < 0,000001 mas.
  - Persamaan 5.40 (mean obliquity ε_A), hlm. 65: koefisien sama dengan kode Oblique; ε0 = 84381,406″.
  - Tabel 5.2e (hlm. 60): deret EO (suku > 0,5 µas), GST = ERA − EO. Aplikasi tidak memakai tabel ini; GAST memakai tabel harian equation of the equinoxes.

## Verifikasi dengan tabel IERS (29 Des 2026, `verify_tables.py`)
- Tabel dipakai: `tab5_3a.txt` (Δψ, 1358 suku), `tab5_3b.txt` (Δε, 1056 suku), `tab5_2e.txt` (GST, 34 suku); argumen fundamental TN 36 Pers. 5.43–5.44.
- Contoh uji Wallace & Capitaine (2006), A&A 459, 981, lampiran: selisih Δψ 0,06 µas, Δε 0,05 µas, ERA 4,5 µas, GST 4,3 µas.
- Tabel `DE` di HTML (373 hari dari MJD 61391): selisih maks. 0,50 mas (setara pembulatan 1 mas).
- Tabel `EE` lama (372 hari): selisih maks. 0,027 ms (0,4 mas). Ditelusuri 30 Des 2026:
  - Selisih terhadap `erfa.ee06a` (pyerfa 2.0.1.5) berupa pergeseran halus ditambah galat pembulatan; `ee00a`, `ee00b`, `eqeq94`, dan geseran waktu tidak menghasilkan tabel itu.
  - `ut1.yml` memakai `ee06a`; `index.html` baru hasil workflow cocok dalam 0,005 ms. Jadi tabel lama dibuat dengan cara lain; cara persisnya tidak diketahui.
  - Diganti lewat `patch_ee.py`.
- Diperiksa di titik tabel saja; interpolasi di antara titik belum diuji.

## Verifikasi zenit (30 Des 2026)
- Contoh SOFA Tools for Earth Attitude (`sofa_pn_f.pdf`, versi 18), 5 April 2007 12:00 UTC:
  - ERA (rumus globe) selisih 0,0007 mas.
  - Rantai ITRS → GCRS dengan gerak kutub (X, Y, s, ERA dari SOFA): maks. 0,0017 µas.
  - Deret s di patch: selisih 1,3 µas.
  - X, Y dari deret nutasi lengkap (`tab5_3a.txt`, `tab5_3b.txt`) lewat rumus patch: maks. 0,35 µas terhadap §5.5 dan §5.6.
- 2026–2027, 2698 sampel, tabel harian simulasi dari deret lengkap (bukan isi HTML) dan interpolasi patch: X maks. 0,26 mas, Y maks. 0,68 mas.
- Screenshot 15:10 WIB (UTC 08:10:28), lintang -7,521951, bujur 112,566089:
  - Dec CIRS -07°31′19,38″; lintang geodetik -07°31′19,02″; selisih -0,36″ = x cos λ − y sin λ (x 0,0727″, y 0,3606″).
  - ERA 221,0591° + bujur = 22:14:30,05; RA CIRS di layar 22:14:30,040.
  - GAST 14:45:37,8 + bujur/15 = 22:15:53,7; cocok dengan LAST.

## Uji posisi Matahari (29 Des 2026, `uji_matahari.py`, dijalankan di HP)
- Rumus Almanac dibandingkan dengan ERFA (`epv00` + aberasi + `pnm06a`), 2026–2050, 24.676 epoch.
- Selisih RMS 0,00496°; maksimum 0,01464° (1,63 km), pada 2037-05-07.
- Screenshot Real-time: subsolar 23,20° S, 18,37° W (13:15:30 UTC) dan 19,25° W (13:19:01 UTC); pergeserannya sesuai rotasi bumi.

## Referensi yang sudah ditinjau, belum dipakai
- `uai2000_mat.f` (Ch. Bizouard, Des 2006, memuat rutin SOFA): konversi celestial pole offsets antara dψ/dε (IAU 1980, IAU 2000) dan dX/dY (IAU 2000A). Tidak ada rutin GMST, GAST, atau ERA; presesinya IAU 2000, bukan 2006. Tidak diperlukan selama aplikasi tidak menerapkan pole offsets; tidak dikompilasi atau diuji.
- L. Petrov, memo eksitasi atmosfer (30 Jul 2015, `memo_chi.pdf`): cara menghitung χ1–χ3 dari medan atmosfer. Aplikasi memakai χ3 jadi dari ESMGFZ.
  - Periksa sebelum dipakai: u dan v tertukar di Pers. 6; e² = 0,0033528 adalah nilai penggepengan f; puncak atmosfer 80.000 km (mungkin 80 km); satuan konstanta hlm. 5 tidak konsisten (angkanya cocok saat dihitung ulang, tanpa bagian imajiner).

## Keterbatasan
- Jam lokal masih dihitung dari aturan kota wakil zona Natural Earth, jadi di sebagian wilayah bisa keliru (misalnya DST), meski namanya tidak ditampilkan lagi.
- Pencarian hanya mengenal nama yang ada di data tertanam.
- Belum ada garis batas provinsi (perlu `ne_10m_admin_1_states_provinces_lines`); provinsi Indonesia baru 33 dari 38.
- Perbatasan skala 50m dapat bergeser pada zoom tinggi.
- Lampu kota adalah komposit 2016, bukan lampu saat ini.
- Waktu dari jam HP, dikoreksi Cloudflare hanya saat online (v3 cocok dengan time.is dalam ketidakpastiannya, ±0,2 s; dicek pada jam dan globe, 31 Des 2026); gerak kutub ditampilkan tetapi tidak diterapkan pada gambar; model bola.
- UTC kontinu (tanpa detik kabisat baru) berlaku 20 Mei 2027, CGPM 2026 Resolusi 5 (sumber sekunder); tabel UT1 perlu diperbarui berkala.
- Suku Oppolzer planet tidak ada di IAU 2000A (Ferrándiz dkk. 2018, A&A 618, A69): suku terbesar di Tabel 1 sekitar 47 µas (Δψ) dan 17 µas (Δε), jauh di bawah pembulatan tabel aplikasi.

## Aturan kerja

- Jangan menulis daftar file cadangan (backup) di catatan proyek. Skrip tetap membuat cadangan.

- `patch_nutasi.py` (30 Des 2026): sudah diterapkan di HP (screenshot 22:02–22:04 WIB).
  - Nutasi IAU 2006/2000A dihitung di dalam HTML (`globeNut`, turunan SOFA `nut00a`, `nut06a`, `eect00`; pemberitahuan lisensi harus tetap utuh), menggantikan tabel `DE` dan `EE`. Kedua tabel masih ada di HTML tetapi tidak dipakai.
  - Obliquity, equation of the equinoxes, posisi Matahari, dan zenit tidak lagi dibatasi rentang tabel. GAST tetap dibatasi tabel UT1−UTC; `refresh_eop.py` tetap diperlukan. Catatan lama bahwa GAST berlaku s.d. 24 Des 2027 sekarang hanya karena UT1−UTC.
  - Uji terhadap `t_sofa_f.for` (MJD 53736): Δψ 9×10⁻¹⁹ rad, Δε 1,5×10⁻¹⁹ rad (`NUT06A`); ekuinoks 8,4×10⁻¹³ rad (`EE06A`).
  - Screenshot (15:04:07 UTC): true obliquity 23,43768° dan GAST − GMST 0,7 s cocok dengan hitungan ulang (23,437678°; 0,648 s).
  - Ringkasan baru: 41.468.368 byte, sha256 diawali `dc30c21e`. Perlu `sofa_f-20231011.zip` hanya saat patch dijalankan.
- `patch_lod.py` (31 Des 2026): sudah diterapkan di HP; aman (screenshot 03:01 WIB).
  - Label "LOD" di HUD kanan atas, tepat di bawah UT1−UTC (LOD diturunkan dari perubahan harian UT1−UTC); gaya sama dengan baris HUD lain.
  - Nilai dari tabel `UT1` (Bulletin A), termasuk pasang surut, mengikuti waktu yang ditampilkan; hanya muncul saat Real-time menyala.
  - Screenshot: LOD +1,60 ms; sama dengan judul panel "Polar motion and LOD".
  - Pembanding: earthrotation.net (L. Petrov), 30 Des 2026 19:50:15 TAI: `lod` 1,590 ms; UT1−UTC −0,12395 s; x 0,072136″; y 0,362717″.
  - Ringkasan baru: 41.468.929 byte, sha256 diawali `fa0fb9ac`.
- `patch_cahaya.py` (31 Des 2026): sudah diterapkan di HP; aman (screenshot 03:21 WIB).
  - Lapisan WebGL `drawSky` setelah citra siang dan sebelum lampu kota: gelap malam halus (menggantikan empat tingkat `patch_night_bm.py`) dan pendar atmosfer di tepi.
- `patch_senja.py` (31 Des 2026): sudah diterapkan di HP; diterima (screenshot 03:27 WIB).
  - Warna menurut tinggi Matahari (`twi`): emas–jingga (+8° s.d. 0°), ungu–biru (civil), biru tua (nautical), biru sangat gelap (astronomical), lalu malam.
  - Warna bersifat artistik, bukan simulasi hamburan atmosfer.
- `patch_garis_senja.py` (31 Des 2026): sudah diterapkan di HP; aman (screenshot 03:31 WIB).
  - Tombol Terminator (`on.term`); gradasi, lampu kota, dan titik subsolar tidak terpengaruh.
  - Ringkasan baru: 41.471.808 byte, sha256 diawali `d167e35d`.
- `unduh_daratan.py` (31 Des 2026): mengunduh `ne_10m_land.geojson` (10,2 MB) dan `ne_10m_lakes.geojson` (5,0 MB) dari repositori `nvkelso/natural-earth-vector`; hanya diperlukan saat `patch_kilau.py` dijalankan.
- `patch_kilau.py` (31 Des 2026): sudah diterapkan di HP; aman (screenshot 03:48–03:49 WIB). Perlu `patch_cahaya.py` dan Pillow.
  - Masker air 4096 × 2048 dari kedua GeoJSON, tertanam sebagai PNG di HTML (sekitar 123 KB pada uji).
  - Lapisan `kilau` setelah pencahayaan, mode screen; posisi mengikuti arah antara Matahari dan pandangan. Bentuknya tiruan visual, tanpa angin dan gelombang.
  - Ringkasan baru: 41.600.676 byte, sha256 diawali `b184419a`.
- `cek_etopo.py` (31 Des 2026): memeriksa isi file ETOPO; dijalankan di HP. File: `ETOPO_2022_v1_60s_..._U1797879400365.nc` (24,8 MB, NetCDF3, grid global 0,1°, 1800 × 3600, `z` dalam meter).
- `patch_relief.py` (31 Des 2026): sudah diterapkan di HP; hasil diterima (screenshot 04:09–04:10 WIB). Perlu `patch_cahaya.py`, Pillow, dan file ETOPO di folder yang sama (hanya saat patch dijalankan).
  - Kemiringan lereng dari ETOPO 2022 tertanam sebagai PNG 3600 × 1800; lapisan `relief` dengan tinggi dilebihkan 14× (diganti 8× oleh `patch_relief8.py`).
  - Hanya daratan; dasar laut rata. Tidak ada bayangan jatuh antar gunung. Pada zoom tinggi relief melunak (grid sekitar 11 km).
  - Ringkasan baru: 46.224.026 byte, sha256 diawali `3c8c995e` (bertambah sekitar 4,6 MB).
- `patch_relief8.py` (31 Des 2026): sudah diterapkan di HP; aman (laporan pengguna).
  - Pembesaran tinggi relief 14× → 8× (satu baris di shader `relief`).
  - Ringkasan baru: 46.224.025 byte, sha256 diawali `e88da9d5` (1 byte lebih kecil, sesuai `14.` → `8.`). Di ringkasan, bentuk 8× ada satu kali dan bentuk 14× tidak ada.
- Percobaan lapisan awan (31 Des 2026): **dibatalkan atas keputusan pengguna; globe tidak memakai awan.** Jangan diusulkan atau dibuat ulang tanpa diminta.
  - Dicoba di HP: `patch_awan.py` (2048 × 1024), `patch_awan2.py` (4096 × 2048), `patch_awan3.py` (warna dan tekstur), `patch_warna.py`. `patch_atur.py` dibuat, tidak ada laporan penerapan. Semua blok awan dihapus dengan `patch_hapus_awan.py`.
  - Sumber: live-cloud-maps (`clouds.matteason.co.uk`, data EUMETSAT). Pengambilan dari HTML yang dibuka lewat `content://` berhasil; waktu berkas tidak terbaca ("time unknown").
  - Hasil: ketebalan seperti 3D dinilai bagus, tetapi warna terlalu kuat; setelah diredam dan lintang tinggi dipudarkan (`patch_warna.py`) dinilai lebih buruk.
  - Pelajaran: shader tidak bisa dirender di sisi AI, jadi penyesuaian visual bergantung pada screenshot.
- Latar gelap info sudut kini aktif mulai zoom di atas 1,05× (sebelumnya 2×): bagian dari `patch_awan3.py`, dipertahankan setelah awan dihapus. Screenshot 05:56 WIB: latar tampil pada 1,9×.
- `patch_hapus_awan.py` (31 Des 2026): sudah diterapkan di HP (terverifikasi lewat ringkasan baru: blok awan tidak ada).
  - Ringkasan baru: 46.224.030 byte, sha256 diawali `ddbf36b0` (5 byte lebih besar dari `e88da9d5`, sesuai `deep` → `zoom>1.05`).
- `patch_provinsi.py` (31 Des 2026): dibuat, **tidak diterapkan** (tidak penting untuk proyek rotasi bumi); disimpan untuk bila diperlukan. Perlu `provinsi.geojson` (GADM 4.1, 34 provinsi; nonkomersial, penyebaran ulang perlu izin).

## Pekerjaan selanjutnya (belum dikerjakan)
Tidak ada butir yang tersisa dari daftar sebelumnya.

Gagasan untuk nanti, saat proyek menjadi PWA: posisi Matahari globe memakai SOFA `epv00` (sumber yang sama dengan `earth_clock.html`), menggantikan VSOP87A. Selisih arah Matahari keduanya RMS 0,025″, maks. 0,042″ (2026–2050), jadi alasannya kerapian, bukan ketelitian.
