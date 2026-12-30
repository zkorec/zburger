# Zburger, Zkoreç ve Köfteci Zeki QR menü

Üç markanın ürünlerini ve fiyatlarını tek sayfada gösteren dijital menü. Kurulum, derleme veya sunucu kodu gerektirmez; dosyalar olduğu gibi yayınlanır.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfanın iskeleti |
| `menu.js` | Ürünler, fiyatlar, açıklamalar (Türkçe ve İngilizce) |
| `style.css` | Görünüm ve renkler |
| `app.js` | Marka geçişi, arama, dil, ürün penceresi |
| `img/` | Yemek fotoğrafları |

## Fiyat değiştirme

Yalnızca `menu.js` düzenlenir.

- Tek fiyatlı ürün: `p:360`
- Boylu ürün: `s:{c:220,y:348,u:540,t:700}`

Boy kısaltmaları: `c` çeyrek, `y` yarım, `u` üç çeyrek, `t` tam, `p` porsiyon, `k` küçük, `o` orta, `b` büyük, `m` mega, `4` `6` `8` adet, `yr` yarım, `bt` bütün.

Kuruşlu fiyat nokta ile yazılır: `479.2`

## Fotoğraf değiştirme

Fotoğrafın adı ürünün `id` değeridir. Örneğin `id:'bha'` için `img/bha.webp`. Aynı adla yeni dosya konursa fotoğraf değişir. Önerilen ölçü 1200x900 piksel, WebP.

- `yok:1` olan ürünün fotoğrafı yoktur. Fotoğraf eklenince bu ifade silinir.
- `tem:1` olan üründe "Temsilî fotoğraf" yazar. Gerçek fotoğraf konunca silinir.

## GitHub Pages ile yayınlama

1. Depoda **Settings > Pages** bölümünü açın.
2. **Source** için **Deploy from a branch**, dal için **main** ve **/ (root)** seçin, kaydedin.
3. Menü birkaç dakika içinde `https://KULLANICI-ADI.github.io/DEPO-ADI/` adresinde açılır.

Kendi alan adınız varsa aynı sayfadaki **Custom domain** alanına yazılır.

## Doğrudan bir markayı açma

Adresin sonuna `#zburger`, `#zkorec` veya `#zeki` eklenirse menü o markayla açılır.

## Karekod

Basılı karekodlar yayın adresini açar. Kartlar basıldıktan sonra GitHub kullanıcı adı, depo adı ve deponun herkese açık olması değiştirilmemelidir; değişirse karekodlar çalışmaz. Menünün içeriği istenildiği zaman değiştirilebilir.
