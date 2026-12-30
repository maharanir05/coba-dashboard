# Dashboard Kemiskinan Indonesia (Maret 2026)

Dashboard statis (HTML, CSS, JavaScript) tanpa proses build. Mendukung mode gelap dan layar ponsel.

## Jalankan
Buka `index.html` di browser.

## Push ke GitHub
    git init
    git add .
    git commit -m "Dashboard kemiskinan Indonesia"
    git branch -M main
    git remote add origin https://github.com/USERNAME/dashboard-kemiskinan-indonesia.git
    git push -u origin main

Lalu buka Settings > Pages > Source: **GitHub Actions**. Jika deploy pertama gagal, jalankan ulang di tab Actions.

## Perbarui data
Ubah `data/data.js`, serta teks ringkasan di `index.html` dan konstanta `NAT` di `assets/app.js`.

## Sumber
- BPS, rilis 5 Agustus 2026: https://www.bps.go.id/id/pressrelease/2026/08/05/2594/persentase-penduduk-miskin-maret-2026-turun-menjadi-8-07-persen-.html
- Provinsi: https://dataloka.id/ekonomi/10262/persentase-penduduk-miskin-maret-provinsi-2026/
- Tren 2019-2024 disusun dari catatan rilis BPS dan belum dicek ulang secara daring.
