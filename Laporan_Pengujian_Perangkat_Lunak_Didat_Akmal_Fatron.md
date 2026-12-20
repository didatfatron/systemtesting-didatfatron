# Laporan Dokumentasi Pengujian Perangkat Lunak (UAS)

------------------------------------------------------------------------

## Identitas Mahasiswa

  Keterangan                Data
  ------------------------- -----------------------------------------------
  **Nama**                  Didat Akmal Fatron
  **NIM**                   2455011012
  **Kelas**                 TRPL 5A
  **Program Studi**         D-4 Teknologi Rekayasa Perangkat Lunak (TRPL)
  **Jurusan**               Teknik Informatika
  **Fakultas**              Fakultas Teknik dan Kejuruan
  **Universitas**           Universitas Pendidikan Ganesha (Undiksha)
  **Mata Kuliah**           Pengujian Perangkat Lunak
  **Proyek Uji**            NODE-MART Kiosk (`systemtestingproject`)
  **Framework Pengujian**   Vitest v4.1.12

------------------------------------------------------------------------

## 1. Ringkasan Eksekusi Test

Pengujian dijalankan terhadap seluruh test suite menggunakan Vitest
melalui perintah `npm test`. Hasil eksekusi terakhir adalah sebagai
berikut:

  Metrik Eksekusi                       Hasil
  ------------------------------------- -----------------------------------
  **Total File Test**                   11 file (`10 passed`, `1 failed`)
  **Total Test Case Terdaftar**         235 test case
  **Jumlah Pass**                       **196**
  **Jumlah Fail**                       **2**
  **Jumlah Todo (Stub Latihan)**        **37**
  **Test Aktif**                        198 (196 passed + 2 failed)
  **Tingkat Keberhasilan Test Aktif**   **98,99%**
  **Durasi Eksekusi Total**             2,09 detik

> **Catatan:** Pengujian tambahan dibuat pada `test/errors.test.js`
> sebanyak 2 test. File tersebut merupakan file baru, sedangkan file
> kode sumber dan file pengujian bawaan lainnya tidak diubah. Test
> dengan status TODO belum dijalankan dan tidak dihitung sebagai pass
> atau fail.

------------------------------------------------------------------------

## 2. Ruang Lingkup Pengujian

Pengujian mencakup fungsi-fungsi utama pada sistem NODE-MART Kiosk,
yaitu keranjang belanja, error khusus, inventori, pembayaran,
perhitungan harga, struk transaksi, dan terminal pembayaran.

  -----------------------------------------------------------------------
              No.             Modul                 Ruang Lingkup
                                                    Pengujian
  --------------------------- --------------------- ---------------------
               1              Cart                  Penambahan dan
                                                    penghapusan barang,
                                                    subtotal, validasi
                                                    jumlah, produk tidak
                                                    dikenal, batas
                                                    transaksi, dan
                                                    verifikasi usia.

               2              Errors                Pewarisan kelas error
                                                    khusus dari
                                                    `KioskError` dan
                                                    `Error`.

               3              Inventory             Reservasi stok,
                                                    validasi jumlah, SKU
                                                    tidak dikenal,
                                                    pengembalian stok,
                                                    penambahan stok, dan
                                                    batas stok minimum.

               4              Payment               Pembayaran tunai dan
                                                    kartu, pembayaran
                                                    gabungan, perhitungan
                                                    kembalian, konversi
                                                    nilai uang, serta
                                                    validasi nominal.

               5              Pricing               Pembulatan, validasi
                                                    barcode, kupon,
                                                    diskon, BOGO, dan
                                                    poin loyalitas.

               6              Receipt               Format uang, ID
                                                    transaksi,
                                                    pagination, pembuatan
                                                    struk, dan alur
                                                    checkout.

               7              Terminal              Mock dan spy,
                                                    checkout kartu,
                                                    retry, exponential
                                                    backoff, idempotency
                                                    key, serta refund.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 3. Lingkungan Pengujian

  Komponen                  Keterangan
  ------------------------- ------------------
  **Sistem Operasi**        Windows 11
  **Runtime**               Node.js v22.19.0
  **Package Manager**       npm 10.9.3
  **Framework Pengujian**   Vitest v4.1.12
  **Terminal**              Git Bash
  **Branch Repository**     `main`

Instalasi dependensi berhasil dilakukan menggunakan perintah:

``` bash
npm install --package-lock=false --legacy-peer-deps
```

Perintah tersebut digunakan karena terdapat ketidaksesuaian versi Vitest
antara `package.json` dan `package-lock.json`. Setelah instalasi, npm
melaporkan 0 vulnerabilities.

------------------------------------------------------------------------

## 4. Metode Pengujian

Pengujian dilakukan dengan menjalankan test case menggunakan Vitest.
Pemeriksaan yang dilakukan meliputi:

1.  **Functional Testing** --- memeriksa apakah fungsi utama berjalan
    sesuai hasil yang diharapkan.
2.  **Positive Testing** --- menguji fungsi menggunakan input yang
    valid.
3.  **Negative Testing** --- menguji respons sistem terhadap input yang
    tidak valid.
4.  **Boundary Testing** --- menguji nilai pada batas tertentu, seperti
    jumlah stok dan batas transaksi.
5.  **Integration Testing** --- memeriksa alur yang menghubungkan
    beberapa fungsi, seperti proses checkout.
6.  **Mocking dan Spying** --- memeriksa interaksi dengan terminal
    pembayaran menggunakan mock dan spy.

------------------------------------------------------------------------

## 5. Hasil Pengujian

### 5.1 Hasil Pengujian Berdasarkan File

  -----------------------------------------------------------------------------------------------------------
       No.       File Pengujian                                   Passed      Failed        Todo Keterangan
  -------------- ------------------------------------------- ----------- ----------- ----------- ------------
        1        `test/cart.demo.test.js`                             16           0           0 Berhasil

        2        `test/errors.test.js`                                 2           0           0 Berhasil
                                                                                                 (pengujian
                                                                                                 tambahan)

        3        `test/inventory.bughunt.test.js`                     14           2           0 Terdapat 2
                                                                                                 kegagalan

        4        `test/payment.edge.test.js`                          35           0           0 Berhasil

        5        `test/pricing.param.test.js`                         64           0           0 Berhasil

        6        `test/receipt.demo.test.js`                          27           0           0 Berhasil

        7        `test/terminal.mock.demo.test.js`                    16           0           0 Berhasil

        8        `test/practice/pricing.practice.test.js`              4           0           9 9 test TODO

        9        `test/practice/products.practice.test.js`             9           0           6 6 test TODO

        10       `test/practice/receipt.practice.test.js`              7           0          10 10 test TODO

        11       `test/practice/terminal.practice.test.js`             2           0          12 12 test TODO

                 **TOTAL**                                       **196**       **2**      **37** **235 test**
  -----------------------------------------------------------------------------------------------------------

Persentase keberhasilan dihitung dari seluruh test aktif, yaitu:

\[ `\frac{196}{196+2}`{=tex}`\times 100`{=tex}% = 98,99% \]

Test berstatus TODO tidak dimasukkan ke perhitungan karena belum
dijalankan.

### 5.2 Ringkasan Hasil Berdasarkan Modul

  -----------------------------------------------------------------------
  Modul             Jumlah Test Aktif Hasil             Ringkasan
  ----------------- ----------------- ----------------- -----------------
  Cart                             16 Lulus             Seluruh test
                                                        operasi keranjang
                                                        dan validasi
                                                        berhasil.

  Errors                            2 Lulus             Pengujian
                                                        tambahan
                                                        pewarisan kelas
                                                        error berhasil.

  Inventory                        16 14 lulus, 2 gagal Kegagalan terjadi
                                                        pada reservasi
                                                        dengan jumlah
                                                        yang sama dengan
                                                        stok tersedia.

  Payment                          35 Lulus             Seluruh test
                                                        pembayaran tunai,
                                                        kartu, kembalian,
                                                        dan pembayaran
                                                        gabungan
                                                        berhasil.

  Pricing                          64 Lulus             Seluruh test
                                                        pembulatan,
                                                        kupon, diskon,
                                                        BOGO, barcode,
                                                        dan poin
                                                        loyalitas
                                                        berhasil.

  Receipt                          27 Lulus             Seluruh test
                                                        format uang, ID
                                                        transaksi,
                                                        pagination,
                                                        struk, dan
                                                        checkout
                                                        berhasil.

  Terminal                         16 Lulus             Seluruh test
                                                        mock, retry,
                                                        idempotency key,
                                                        checkout kartu,
                                                        dan refund
                                                        berhasil.

  Practice Tests                   22 Lulus sebagian;   Test aktif pada
                                      37 TODO           file latihan
                                                        berhasil, tetapi
                                                        masih ada 37 test
                                                        TODO yang belum
                                                        dijalankan.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 6. Temuan Kegagalan Pengujian

Ditemukan dua test gagal pada file `test/inventory.bughunt.test.js`.
Kedua kegagalan berkaitan dengan reservasi stok ketika jumlah yang
diminta sama persis dengan stok yang tersedia.

### 6.1 Detail Kegagalan

  --------------------------------------------------------------------------------------
  ID             Skenario       Hasil yang     Hasil Aktual               Status
                 Pengujian      Diharapkan                                
  -------------- -------------- -------------- -------------------------- --------------
  BUG-INV-001    Stok 5,        Reservasi      Sistem melempar            Failed
                 reservasi 5    berhasil dan   `InsufficientStockError`   
                                sisa stok                                 
                                menjadi 0                                 

  BUG-INV-002    Stok 1,        Reservasi      Sistem melempar            Failed
                 reservasi 1    berhasil dan   `InsufficientStockError`   
                                sisa stok                                 
                                menjadi 0                                 
  --------------------------------------------------------------------------------------

### 6.2 Analisis Penyebab

Berdasarkan pemeriksaan kode pada `src/inventory.js`, method `reserve()`
memiliki kondisi:

``` js
const available = this._stock.get(sku) ?? 0;
if (qty >= available) {
  throw new InsufficientStockError(
    `want ${qty} of ${sku}, only ${available} on shelf`
  );
}
```

Penggunaan operator `>=` menyebabkan reservasi ditolak ketika jumlah
yang diminta sama dengan stok yang tersedia. Dengan demikian, stok yang
sebenarnya cukup untuk memenuhi permintaan justru dianggap tidak
mencukupi.

**Dampak:** Pengguna tidak dapat melakukan reservasi terhadap seluruh
stok yang tersedia, termasuk ketika jumlah permintaan sama dengan jumlah
stok.

**Rekomendasi:** Jika aturan bisnis memperbolehkan seluruh stok
direservasi, kondisi pembanding dapat diubah menjadi `qty > available`.
Pada pengujian ini tidak dilakukan perubahan atau perbaikan kode sumber;
temuan hanya dicatat berdasarkan hasil pengujian.

------------------------------------------------------------------------

## 7. Test yang Belum Dijalankan

Terdapat 37 test berstatus TODO pada empat file latihan. Rinciannya
sebagai berikut:

   No.  File Pengujian                                Jumlah TODO
  ----- ------------------------------------------- -------------
    1   `test/practice/pricing.practice.test.js`                9
    2   `test/practice/products.practice.test.js`               6
    3   `test/practice/receipt.practice.test.js`               10
    4   `test/practice/terminal.practice.test.js`              12
        **TOTAL**                                          **37**

Test TODO merupakan test yang belum diimplementasikan atau belum
dijalankan. Oleh karena itu, test tersebut tidak dikategorikan sebagai
kegagalan pengujian.

------------------------------------------------------------------------

## 8. Cara Menjalankan Test

Pengujian dapat dijalankan kembali melalui terminal dari direktori utama
proyek dengan perintah berikut.

**Menjalankan seluruh test suite:**

``` bash
npm test
```

**Menjalankan test dengan output lebih rinci:**

``` bash
npm run test:verbose
```

**Menjalankan pengujian tambahan untuk kelas error:**

``` bash
npx vitest run test/errors.test.js --reporter=verbose
```

------------------------------------------------------------------------

## 9. Kesimpulan

Berdasarkan hasil pengujian menggunakan Vitest, terdapat 196 test
berhasil, 2 test gagal, dan 37 test berstatus TODO dari total 235 test
terdaftar. Dari 198 test aktif, tingkat keberhasilan mencapai 98,99%.

Sebagian besar fungsi yang diuji berjalan sesuai dengan hasil yang
diharapkan. Kegagalan ditemukan pada modul Inventory, khususnya ketika
jumlah reservasi sama dengan jumlah stok yang tersedia. Selain itu,
masih terdapat 37 test latihan yang belum dijalankan.

Pengujian ini berfokus pada pemeriksaan dan pencatatan hasil. Tidak
dilakukan perubahan atau perbaikan terhadap kode sumber proyek.
