# Deteksi Phishing Email dan URL (Extension Chrome)

Pendeteksi phishing pada email Gmail dan URL menggunakan dua lapisan: Naive Bayes (TF-IDF) dan LLM Gemini.

## Cara Kerja
1. Extension mengirim URL atau isi email ke backend Flask.
2. Naive Bayes menghitung peluang phishing.
3. Gemini menganalisis data dan memberi alasan.
4. Keputusan:
   - Peluang 90% atau lebih: diblokir.
   - Di bawah 90%: mengikuti hasil Gemini.
   - Gemini tidak tersedia: diblokir jika peluang 50% atau lebih.

## Struktur Folder
```
phishing-extension/
├── backend/      # API Flask, preprocessing, pemanggilan Gemini
├── extension/    # Extension Chrome
└── training/     # Notebook training
```

## Dataset
Dataset tidak diunggah ke GitHub karena ukurannya besar. Unduh dari Kaggle:

| Dataset | File yang dipakai | Data setelah dibersihkan | Link |
|---|---|---|---|
| URL | phishing_site_urls.csv | 501.446 | https://www.kaggle.com/datasets/taruntiwarihp/phishing-site-urls |
| Email | phishing_email.csv | 82.076 | https://www.kaggle.com/datasets/naserabdullahalam/phishing-email-dataset |

Simpan kedua file CSV di folder `training/data/`.

## Cara Menjalankan

### 1. Training model
Buka `training/train_phishing.ipynb`, lalu klik Run All. Model akan tersimpan di `backend/model/`.

### 2. Backend
Buat file `backend/.env`:
```
GEMINI_API_KEY=api_key_kamu
GEMINI_MODEL=gemini-3.8-flash
```

Jalankan:
```
cd backend
pip install -r requirements.txt
pip install scikit-learn==1.6.1
python app.py
```

### 3. Extension
1. Buka `chrome://extensions`.
2. Aktifkan Developer mode.
3. Klik Load unpacked, pilih folder `extension`.

## Hasil Pengujian Naive Bayes

| Model | Accuracy | Recall Phishing |
|---|---|---|
| URL | 97,21% | 90% |
| Email | 97,69% | 96% |

## Keterbatasan
- Dataset email berbahasa Inggris.
- Pemeriksaan email masih harus diklik manual.
- Backend hanya berjalan di komputer lokal.
