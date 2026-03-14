# React Movie App

![Uygulama Ekran Görüntüsü](./github/tmdb_movie_app.png)

## Özellikler
- TMDB API ile film arama ve popüler filmleri listeleme
- Arama geçmişi ve trendler Appwrite ile saklanır
- Modern ve responsive arayüz (React + Tailwind CSS)
- Arama sonuçlarında film detayları, puan, yıl ve dil bilgisi

## Kurulum

```bash
pnpm install
```

## Geliştirme Sunucusu

```bash
pnpm dev
```

## Yapı Alma

```bash
pnpm build
```

## Ortam Değişkenleri
Aşağıdaki ortam değişkenlerini `.env` dosyanıza ekleyin:

```
VITE_API_BASE_URL=...           # TMDB API base url
VITE_TMDB_API_KEY=...           # TMDB API anahtarı
VITE_APPWRITE_ENDPOINT=...      # Appwrite endpoint
VITE_APPWRITE_PROJECT_ID=...    # Appwrite proje ID
VITE_APPWRITE_DATABASE_ID=...   # Appwrite veritabanı ID
VITE_APPWRITE_COLLECTION_ID=... # Appwrite tablo ID
```

## Kullanılan Teknolojiler
- React 19
- TypeScript
- Tailwind CSS
- Appwrite
- Vite

## Lisans
MIT
