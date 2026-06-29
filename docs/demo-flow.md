# Salon Kalkanı — Demo Akışı

## Ürün özeti

Salon Kalkanı, kuaför ve güzellik salonlarının gelmeme (no-show) kayıplarını azaltmasına, boş saatleri doldurmasına ve gelirini korumasına yardımcı olan bir mobil web uygulaması.

**Tasarım sistemi:** Pink Mauve Beauty Luxe — gül/şampanya renk paleti, modern Geist yazı tipi, premium kart sistemi.  
**Demo modu:** Yerel mock data. Gerçek WhatsApp API, ödeme ve backend entegrasyonu MVP sonrası aşama.

---

## Demo rotası (60 saniye)

```
/ → /bugun → /kalkan → /takvim → /musteriler → /musteriler/[id] → /salon
```

---

## Ekran ekran

### 1. /bugun — Bugün ne kaybedebilirsin?

**Göster:** Korunan gelir (2.800 TL) + Kayıp riski (1.200 TL) KPI kartları, "Acil Aksiyonlar" bölümü  
**Söyle:** "Bugün salonunda 1.200 TL kayıp riski var. Bu ekran sana sabah neye dikkat etmen gerektiğini gösteriyor."  
**CTA:** "Kalkan'a git" butonuna tıkla.

---

### 2. /kalkan — Risk nerede, ne yapabilirsin?

**Göster:** Elif Yıldız kartı ("Son 3 randevudan 2'sine gelmedi"), "Onay mesajı gönder" butonu  
**Söyle:** "Elif'in gelmeme ihtimali yüksek. Bir onay mesajı gönder ya da kapora iste — tek dokunuşla."  
**CTA:** "Onay mesajı gönder" butonuna tıkla → WhatsApp önizleme ekranı açılır → mesajı göster, düzenle, kopyala.

---

### 3. /takvim — Boş saat oluşursa ne olur?

**Göster:** 16:00 "Boş Saat Kalkanı", yedek müşteri listesi (güven skoru ile sıralı)  
**Söyle:** "16:00 iptal olursa sistem sana 3 yedek müşteri öneriyor. En güvenilir olana tek mesajla ulaşabilirsin."  
**CTA:** "Çağır" butonuna tıkla → WhatsApp önizleme açılır.

---

### 4. /musteriler — Kimi nasıl yönetirsin?

**Göster:** Elif Yıldız (42 güven skoru, Riskli), Merve Aksoy (91 güven skoru, Güvenilir), arama + filtre  
**Söyle:** "Her müşterinin güven skoru var. Riskli olana kapora istiyorsun, güvenilir olana sadece hatırlatma."  
**CTA:** "Kapora iste" butonuna tıkla → WhatsApp önizleme açılır.

---

### 5. /musteriler/[id] — Müşteri profili

**Göster:** Elif Yıldız profili — güven skoru 42, randevu geçmişi (Gelmedi/Geldi), aksiyon butonları  
**Alternatif:** Ayça Demir — güven skoru 86, aktif paket (Kirpik lifting, 3 seans kaldı)  
**Söyle:** "Her müşteri için tam bir profil var — geçmiş, skor, paket durumu ve önerilen aksiyon."  
**CTA:** Birincil CTA butonuna tıkla → WhatsApp mesaj önizleme.

---

### 6. /salon — Sistem nasıl çalışıyor?

**Göster:** WhatsApp şablonları (Randevu onayı, Kapora isteği vb.), Hızlı ayarlar, Demo modu notu  
**Söyle:** "Mesajları sen belirliyorsun. Kapora politikasını, iptal kuralını buradan ayarlıyorsun."  
**CTA:** "Kopyala" ile bir şablon kopyala.

---

## WhatsApp mesaj önizleme (MessageShareSheet)

Her desteklenen CTA butonu tıklandığında bir mesaj önizleme ekranı açılır:

- Türkçe mesaj otomatik doldurulur (müşteri adı + saat + durum)
- Mesaj düzenlenebilir
- **Kopyala** → panoya kopyalar, buton "Kopyalandı ✓" olur
- **WhatsApp'ta aç** → wa.me deep-link ile WhatsApp'ı açar
- **Kapat** → ekranı kapatır, state güncellenir

Desteklenen mesaj tipleri: randevu onayı, kapora isteği, hatırlatma, paket hatırlatma, boş saat teklifi.

---

## Açılış cümleleri

1. "Geçen ay gelmeyenlerden kaç TL kaybettin? Şimdi sana bunu önlemenin yolunu göstereyim."
2. "Salon Kalkanı, seni sabahleyin uyandırmadan önce zaten çalışıyor — bugünkü riskleri görelim."
3. "Sana şunu sormak istiyorum: Son 30 günde kaç randevu iptal oldu, yerine biri geldi mi?"

## Kapanış cümleleri

1. "Bu akış her sabah 5 dakikanda yapabileceğin bir rutin. Salonun için çalışırken sen başka şeylerle ilgileniyorsun."
2. "Şu an gördüğün her şey mock data ile çalışıyor — gerçek verilerle bağlandığında bu rakamlar senin salonun olacak."
3. "1.200 TL kayıp riskini önlemek için sadece bir onay mesajı gerekiyor. Bunu her gün yapmak artık otomatik."

---

## İtiraz cevapları

**"Biz zaten WhatsApp kullanıyoruz."**
> WhatsApp kullanmak yeterli değil — doğru kişiye, doğru zamanda, doğru mesajı göndermek gerekiyor. Salon Kalkanı kimi arayacağını ve ne söyleyeceğini söylüyor.

**"Müşteriler kapora vermek istemez."**
> Herkes için kapora istemiyorsun — sadece risk skoru düşük, geçmişte gelmemiş olanlar için. Güvenilir müşteriye kapora sormuyorsun.

**"Bu gerçek WhatsApp gönderiyor mu?"**
> Şu an demo modunda. Mesajı kopyalayıp kendin gönderebilirsin, ya da entegrasyon eklediğimizde otomatik çalışır.

**"Bana ne kadar kazandırır?"**
> Bugünkü örnekte 1.200 TL kayıp riski var. Ayda 20 iş günü üzerinden bu rakam 24.000 TL. Bunun sadece %30'unu önlesen bile 7.000 TL korunmuş gelir.

---

## Demo öncesi kontrol listesi

- [ ] `npm run dev` çalışıyor, `localhost:3000` açık
- [ ] Tarayıcı 390px mobil genişlikte (Chrome DevTools)
- [ ] `/bugun` ile başla
- [ ] `/kalkan` → "Onay mesajı gönder" → mesaj önizleme ekranını göster
- [ ] `/takvim` → "Çağır" → mesaj önizleme
- [ ] `/musteriler` → "Kapora iste" → mesaj önizleme
- [ ] `/musteriler/elif-yildiz` → birincil CTA → önizleme
- [ ] `/salon` → şablon kopyala
- [ ] Backend/gerçek API yoksa, sorulmadıkça belirtme
