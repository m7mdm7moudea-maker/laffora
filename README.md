# Laffora | لافورا

متجر ورد وهدايا هاند ميد: موقع ثابت (HTML/CSS/JS) من غير build.

## تشغيل محلي
```bash
python -m http.server 8000
# افتح http://localhost:8000
```

## التعديل
- **كل البيانات** (واتساب، انستجرام، منتجات، أسعار، أقسام) في `assets/js/config.js`
- صور المنتجات في `assets/img/products/<id>-800.webp`، بمقاس 800×1000. الصورة الجديدة لازم تاخد نفس اسم الـ `id`.
- الألوان والتصميم في `assets/css/style.css`
- الخطة الكاملة في [PLAN.md](PLAN.md)

## النشر على GitHub Pages
Settings ← Pages ← Source: `Deploy from a branch` ← `main` / `root`

## حزمة الهوية الكاملة
`laffora-complete.zip` (٣١٢ ميجا) مرفوعة في Releases، لأن GitHub مش بيقبل ملف أكبر من ١٠٠ ميجا جوه الريبو.
