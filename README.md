# RepoCheck Test Data

Repository contoh **sintetis** untuk demo dan uji asap [RepoCheck](https://repocheck.web.id).
**Synthetic** sample repository for [RepoCheck](https://repocheck.web.id) demos and smoke tests.

| Branch | Isi / Contents |
|---|---|
| `demo-malicious` | Meniru pola serangan "Contagious Interview" (skrip `postinstall` dan task VS Code yang mengunduh lalu menjalankan skrip). Semua host memakai `.invalid`, jadi tidak ada yang bisa diunduh atau dijalankan. / Mimics the "Contagious Interview" attack pattern. Every host is `.invalid`, so nothing can download or run. |
| `demo-benign` | Proyek Node.js kecil tanpa skrip instalasi. / A small Node.js project with no install scripts. |

Tidak ada malware asli di sini. Tetap jangan jalankan `npm install` di branch `demo-malicious`.
There is no real malware here. Still, do not run `npm install` on the `demo-malicious` branch.
