# Goldfish review: ROOTBOUND (best-roguelike-deckbuilder-game-20261212-1600)

- Reviewer: Goldfish, penilai independen. Skill makefun-goldfish-review v1.2.0.
- Tanggal: 13 Des 2026, sekitar 15:30 WIB. Metode: penuh.
- Artefak dinilai: 4 screenshot di screenshots/ (01-hero-gameplay.jpg 199.560 B sha256 685fb889, 02-room-map.jpg 120.073 B sha256 b4c78a35, 03-garden-heart-boss.jpg 194.867 B sha256 e94ace01, 04-victory.jpg 112.424 B sha256 8a163d50), top10-analysis.md entry ini, cover top 1 dan top 3 edisi sebelumnya (ROADWRIGHT, SUNPANE) dari tmp-workspace/rootbound-topref/, daftar source game/.
- Keterbatasan: kompetisi blind, tidak ada rank live kita, tidak ada bar top-50 live. Angka papan yang ada hanya field ronde 2 = 11.035 entry ter-rank. Interaksi tidak diuji langsung, penilaian dari screenshot + struktur source. Angka check kit tidak dilampirkan di brief, tidak diverifikasi ulang.

## VERDICT

LAYAK SUBMIT

Catatan gerbang kalibrasi: gerbang AKTIF (log kalibrasi, rantai 4 titik meleset optimis, faktor terakhir 26x ni05 r8). Verdict ini TIDAK BOLEH jadi gerbang submit sendirian. Cek kedua wajib: hasil rank ronde 3 sesudah submit sebelum cutoff 17:00 WIB adalah cek kedua yang paling jujur, atau duel pairwise lawan entry top-50 edisi sebelumnya. Submit v1 sebelum 17:00 untuk mengambil angka ronde itu adalah langkah yang benar, bukan karena estimasi di bawah menjanjikan top 50.

## Blocker

Tidak ada. Kriteria 1 juri terpenuhi penuh di cover: deck, hand 5 kartu terbaca, energy orb 3/3, 2 musuh dengan intent + next intent, mini-map room di combat, map penuh di shot 2 yang mengakhiri run di boss.

## Major

1. Kedalaman konten jauh di bawah top rank. Footer kita jujur: 24 kartu, 3 makhluk + elite + boss, 6 relic, 9 room. ROADWRIGHT rank 1 memamerkan 480 kartu, 160 talisman, 120 musuh, 12 boss, 96 event, 51 room. SUNPANE rank 3: 73 pane, 2.556 fusion, 27 lensa, 20 musuh, 3 boss 7 fase. Kriteria 2 (fun dan depth) adalah tempat kita kalah paling telak, dan footer kita sendiri yang membuktikannya ke juri.
2. Art datar dan lucu lawan art lukis top rank. Botanist, Thornling, Spore Wraith, Garden Heart adalah SVG bentuk dasar bergradien, terbaca jelas tapi terasa kartun anak. SUNPANE memakai portrait lukis dan kaca patri, ROADWRIGHT karakter berarsir detail. Kriteria 4 (look) kita mid, ditolong originalitas mekanik lane.

## Minor

1. Shot 4 victory: Garden Heart masih tampil utuh dan marah di atas teks kemenangan, terbaca seperti boss belum kalah. Panel ringkasan 9/11/13/148 bagus.
2. Shot 2 map: node elite dan combat menyala bersamaan, jalur pilihan terbaca, tapi ikon node generik. Cukup.
3. Banner signature + bar PLAN + footer meniru pola top rank dengan benar, tapi teks PLAN kecil saat screenshot menyusut di contact sheet juri.

## Tabel verifikasi per kriteria juri

| Kriteria | Status | Bukti |
|---|---|---|
| 1. Lengkap: deck, hand, energy, intent, map | LOLOS | Cover: Deck 13, Draw 7, Discard 2, hand 5, energy 3/3, intent + next intent dua musuh, room map kanan, shot 2 map bercabang sampai boss |
| 2. Fun dan depth | LOLOS DENGAN CATATAN | Mekanik lane Seed-Sprout-Bloom + harvest + intent menyerang lane adalah sistem keputusan asli, bar PLAN memforecast hasil giliran. Kalah di jumlah konten lawan top rank |
| 3. Feel dan polish | LOLOS DENGAN CATATAN | Angka melayang -17 dan +17 di cover dan boss, klik harvest berlabel, END TURN besar. Animasi tidak bisa dinilai dari still |
| 4. Look dan originalitas | LOLOS DENGAN CATATAN | Tema greenhouse bioluminescent original, palet konsisten, terbaca sekilas. Art SVG datar kalah dari art lukis top 3 |
| 5. Struktur source | LOLOS | 8 file JS per tugas (art, audio, cards, combat, enemies, main, render, state) + CSS + index.html, total sekitar 2.265 baris source game, nama file jelas di outline dossier |

## Selera juri (dari top10-analysis edisi ini)

Pola yang dihadiahi di edisi sebelumnya: mekanik signature dijelaskan satu kalimat di layar, forecast hasil giliran (PLAN), intent + next intent, map terlihat saat combat, kedalaman konten dibuktikan angka footer, art lukis atau berarsir kaya. ROOTBOUND sudah mengadopsi empat pola pertama persis. Dua pola terakhir adalah gap-nya: angka konten kecil dan art datar. Juri membandingkan berpasangan, jadi gap itu terasa di setiap duel lawan entry sekelas top 10 edisi lalu, tapi field 11.035 entry sebagian besar bukan sekelas itu.

## Estimasi rank dan peluang

- Jangkar papan: field ronde 2 = 11.035 entry, blind, belum final. Tidak ada bar top-50 live, tidak ada rank kita. Estimasi di bawah adalah estimasi craft lawan pola top rank edisi sebelumnya, bukan dari duel.
- Mentah: rank 300 sampai 2.500, peluang top 50 di bawah 10 persen (sekitar 3 sampai 8 persen), peluang top 10 di bawah 1 persen. Alasan: kriteria 1 penuh dan mekanik original mengangkat di atas mayoritas field, konten dan art menahan jauh dari top 50 yang hanya 0,45 persen teratas field.
- Terkoreksi kalibrasi (faktor 26x, titik tertutup terakhir ni05 r8, gerbang AKTIF): rank 7.800 sampai mentok field. Angka terkoreksi ini hampir pasti menghitung pesimisme dua kali, karena estimasi mentah di atas sudah dibangun dari gap lawan top rank, bukan dari rasa pede. Ditulis apa adanya sesuai skill 1.2.0: estimasi Goldfish terbukti tidak bisa dipercaya sebagai gerbang, dan satu-satunya angka yang menentukan adalah rank ronde 3 sesudah submit.
- Ambang CHASE (top 50 minimal 30 persen) TIDAK tercapai menurut estimasi mana pun. Submit tetap layak sebagai pengambilan angka ronde dan entry sah, bukan sebagai klaim contender top 50.

## Daftar perubahan peningkat estimasi (berurutan prioritas)

1. Perluas konten nyata + footer: kartu 24 ke 60+, makhluk 3 ke 8+, event dan relic ditambah, room 9 ke 15+. Ini menyerang kriteria 2, gap terbesar lawan ROADWRIGHT dan SUNPANE. Efek diharapkan: mentah rank 150 sampai 1.200, top 50 sekitar 8 sampai 15 persen. Masih di bawah ambang CHASE.
2. Naikkan art cover: arsir dan tekstur botanist, musuh, boss, art kartu lebih kaya, tetap terbaca. Efek: kriteria 4 naik satu kelas, top 50 tambah beberapa persen bila digabung butir 1.
3. Shot 4: boss tumbang atau memudar, jangan utuh marah. Murah, efek kecil.
4. Untuk top 50 minimal 30 persen dibutuhkan butir 1 + 2 sekaligus dalam satu revisi besar sebelum final 23:00 WIB, dan itu pun belum menjamin. Untuk top 10 dibutuhkan rebuild sekelas top 3 edisi lalu (konten ratusan, art lukis), tidak muat malam ini.

## Rekomendasi

Submit v1 sebelum cutoff ronde 3 jam 17:00 WIB untuk mengambil rank asli sebagai cek kedua gerbang kalibrasi. Satu perbaikan paling berdampak sebelum final 23:00 WIB: perluasan konten nyata (butir 1 daftar di atas) dengan footer diperbarui jujur, karena kriteria 2 adalah kekalahan terbesar dan paling bisa dikejar dalam hitungan jam. Jangan ubah: banner signature, bar PLAN, intent + next intent, mini-map, layout cover. Itu sudah pola pemenang dan terverifikasi terbaca.

## Yang tidak diverifikasi ulang

Angka check kit dan reproduces (tidak dilampirkan di brief), interaksi klik langsung, balance run penuh, audio. Klaim play-test builder diambil dari konteks koordinator, bukan diuji Goldfish.
