# Kişisel Portföy Web Sitesi

Harici framework veya build aracı kullanılmadan saf **HTML5**, **CSS3** ve **Vanilla JavaScript** ile hazırlanmış kişisel geliştirici portföyü.

## Özellikler

- Duyarlı (responsive) tasarım ve mobil navigasyon menüsü
- Kaydırma konumuna bağlı aktif bölüm takibi ve yumuşak görünürlük (progressive reveal) animasyonları
- Masaüstü cihazlar için kart üzeri ışık (spotlight) efekti
- Tek tıkla e-posta kopyalama (HTTPS + yerel dosya yedekli)
- `prefers-reduced-motion` erişilebilirlik desteği

## Kullanılan Teknolojiler

- HTML5 (semantik yapı)
- CSS3 (CSS Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (IntersectionObserver, Clipboard API)

## Kurulum ve Çalıştırma

Herhangi bir paket kurulumu gerektirmez.

### Yerel Önizleme

1. Repoyu klonlayın veya dosyaları indirin.
2. `index.html` dosyasını doğrudan tarayıcıda açın ya da basit bir yerel sunucu ile çalıştırın:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

### GitHub Pages ile Yayınlama

1. Dosyaları `RYNN732.github.io` (veya seçtiğiniz repo) deposunun ana dalına yükleyin.
2. **Settings > Pages** bölümünden kaynak olarak `Deploy from a branch` ve ilgili dalı (`main` / `root`) seçin.
