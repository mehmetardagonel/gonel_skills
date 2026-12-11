# gonel_skills

Global Claude Code kurulumum: 2 mod, 8 skill ve caveman plugin'i. Amaç iş çıkarmayı (shipping) öğrenmekten ayırmak.

| Mod | Amaç | Caveman | Sıra |
|---|---|---|---|
| `/development` (varsayılan) | İş çıkarmak | Açık, plan modunda duraklar | `/grill-me` → (`/iterate`) → `/unslop` → `/verification` → `/recall` |
| `/learning` | Anlamak | Kapalı | `/first-principles` → `/pair-mentor` → `/active-recall` |

Kuralların tamamı [hooks/rules.md](hooks/rules.md) dosyasında. Plugin bunu her oturumun başında yükler.

İki modda da görsel anlatımlar (şema, akış, karşılaştırma, etkileşimli örnek) HTML sayfası olarak hazırlanır, sohbete ASCII şema çizilmez. Düz veri tabloları sohbette kalabilir.

## Neden iki mod

İş çıkarırken kısa cevap ve bitmiş kod isterim. Öğrenirken ikisi de zarar verir: kısa cevap açıklamayı keser, hazır kod da düşünme işini elimden alır. Mod her oturum için ayrı tutulur, yani bir pencerede çalışırken diğerinde öğrenebilirim.

Modu Claude değil, plugin'in hook'u değiştirir. Yazılan komuta bakar ve `~/.claude/session-modes/<session_id>` dosyasına kaydeder. Bir moda ait skill'i yazmak da o moda geçirir: `/pair-mentor` öğrenmeye, `/verification` ve `/iterate` geliştirmeye. `/grill-me` modu değiştirmez.

## Neden bu skill'ler

**grill-me.** Plan kilitlenmeden önce açık kararları tur tur sorar, her soruya önerilen cevabı ekler. Koddan bulunabilecek şeyi sormaz. Birden fazla soru olan turu İngilizce bir HTML sayfası olarak verir: her soru bir kart, cevaplar sayfanın altında kopyalanıp sohbete yapıştırılır.

**iterate.** Yalnız başarısı bir sayıyla ölçülen işler için (arama doğruluğu, model, hız). Özellik ancak ölçülmüş bir hatayı hedefliyorsa ve hangi metriği ne kadar oynatacağı önceden yazılmışsa yapılır. Önce deterministik testler ve değerlendirme düzeneği kurulur; her iterasyonda tek değişiklik, ayarın arkasında, baseline'a karşı ölçülür, tutulur ya da geri alınır ve karar günlüğüne yazılır. Ayar yalnız dev setle yapılır; 3 iterasyon kazançsız geçerse durulur.

**unslop.** Yapay zekâ kokan yazıyı temizler: dolgu cümleler, abartılı kelimeler, gereksiz kalıplar. Kod değil, metin düzenler. Kök nedeni düzeltme ve şişirmeme kuralı `hooks/rules.md` içinde.

**verification.** "Bitti" demeden önce gerçek çıktıya bakmayı zorunlu tutar. "Derlendi" kanıt sayılmaz. Testlerin de laf kalabalığı olmamasını ister: davranışı dış arayüzden test et, beklenen değeri koddan bağımsız bir kaynaktan al, kırılabildiğini bir kez gör, sırf kapsama için test yazma. Kaliteyi unit test değil değerlendirme düzeneği ölçer.

**recall.** Geçmiş sohbetlerden, git'ten ve issue'lardan nerede kaldığımı çıkarır. Tekrarlanan düzeltmeleri lint kuralına ya da `CLAUDE.md` satırına çevirme kuralı `hooks/rules.md` içinde.

**first-principles.** Konuyu özetlemez. Önce çözdüğü problemi, sonra mekanizmayı, küçük sayılarla bir örneği ve sınırlarını anlatır.

**pair-mentor.** Kodu ben yazarım. Claude adımlara böler, hatanın yerini gösterir ve soru sorar, çözümü yazmaz.

**active-recall.** Anladığımı sandığım şeyi test eder. Tek tek soru sorar, zayıf noktalardan 4-6 kart çıkarır.

**caveman (plugin).** Cevapları kısaltır, teknik ayrıntıyı korur. Plan modunda ve öğrenme modunda duraklar, çünkü karar verirken ve öğrenirken tam cümle gerekir.

## Neden diğerleri yok

- `wayfinder`, `how`, `why`, `state-chart`: planlama ve uygulama aşamalarının zaten sahibi var.
- `superpowers`, `ponytail`: kaldırıldı. Her oturuma kendi iş akışı talimatlarını ekliyorlardı ve bu tabloyla çakışıyorlardı.

## Kaynaklar ve değişiklikler

| Skill | Kaynak | Değişiklik |
|---|---|---|
| `grill-me` | [mattpocock/skills](https://github.com/mattpocock/skills) | Orijinali yalnızca `grilling` skill'ini çağırıyor. İçeriği buraya gömüldü. |
| `unslop` | [cursor/plugins](https://github.com/cursor/plugins), `pstack` | Claude kendisi de çağırabilsin diye `disable-model-invocation` kaldırıldı. |
| `verification` | `pstack`, `principle-prove-it-works` | `pstack` içinde `verification` adlı skill yok, bu en yakını. Adı değişti, `disable-model-invocation` kaldırıldı. |
| `recall` | `pstack` | Sohbet yolu Claude Code'a göre düzeltildi, kurulu olmayan skill'lere atıflar çıkarıldı. |

`development`, `learning`, `first-principles`, `pair-mentor` ve `active-recall` bu repo için yazıldı.

Orijinaller MIT lisanslı, metinleri [licenses/](licenses/) klasöründe.

## Kurulum

Her makinede bir kez. Node gerekir, repo private ise GitHub erişimi de.

```bash
claude plugin marketplace add JuliusBrussee/caveman
claude plugin install caveman@caveman
claude plugin marketplace add mehmetardagonel/gonel_skills
claude plugin install gonel@gonel-skills
```

Sonra `~/.claude/settings.json` dosyasına ekle (`env` varsa içine):

```json
"env": { "CAVEMAN_REINFORCE": "0" }
```

Bu, caveman'in her mesajdaki hatırlatmasını kapatır. Hatırlatmayı mod'a göre bu plugin verir.

Güncelleme: `claude plugin marketplace update gonel-skills`, sonra `claude plugin update gonel@gonel-skills`. Skill değiştirince `.claude-plugin/plugin.json` içindeki `version` değerini artır. Test: `node tests/test-modes.js`.

Caveman yamalanmaz. Öğrenme modunda açılışta yüklenen caveman kuralları context'te kalır, "CAVEMAN PAUSED" mesajı onları geçersiz kılar.
