Panduan singkat: Menghubungkan GitHub Actions ke Vercel

Tujuan:
- Workflow akan membangun `frontend` dan mendeploy ke Vercel otomatis saat ada push ke branch `main`.

Langkah yang perlu Anda lakukan di GitHub:
1. Buat token Vercel (Personal Token):
   - Buka https://vercel.com -> Settings -> Tokens -> "Create Token".
   - Salin token yang dihasilkan (rahasia).

2. Tambahkan token ke GitHub repository secrets:
   - Buka repository Anda di GitHub -> Settings -> Secrets and variables -> Actions -> New repository secret.
   - Nama secret: `VERCEL_TOKEN`
   - Nilai: (token yang Anda salin dari Vercel)

3. Pastikan project di Vercel sudah terhubung ke repository ini atau project sudah dibuat di Vercel.
   - Jika Anda ingin workflow melakukan deploy otomatis ke project tertentu tanpa interaksi, Anda juga dapat menambahkan `VERCEL_ORG_ID` dan `VERCEL_PROJECT_ID` sebagai secrets dan menambahkan `--scope`/`--prod` opsi sesuai dokumentasi Vercel. Namun biasanya `vercel --prod --token` cukup jika project sudah di-link dari dashboard Vercel.

4. Setelah `VERCEL_TOKEN` ditambahkan, setiap `git push` ke branch `main` akan menjalankan workflow `.github/workflows/deploy-vercel.yml`.

Catatan keamanan:
- Jaga `VERCEL_TOKEN` agar tidak bocor; jangan masukkan token ke kode.
- Workflow ini men-deploy langsung ke produksi (`--prod`). Jika Anda ingin deploy preview terlebih dahulu, ubah perintah menjadi `npx vercel --token "$VERCEL_TOKEN" --confirm` tanpa `--prod`.

Ingin saya bantu juga membuat GitHub Action yang hanya menjalankan `build` dan menunggu konfirmasi manual sebelum deploy ke produksi? (lebih aman)