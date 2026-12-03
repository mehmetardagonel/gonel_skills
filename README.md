# gonel_skills

Global Claude Code kurulumum: 2 mod, 7 skill ve caveman plugin'i. Amaç iş çıkarmayı (shipping) öğrenmekten ayırmak.

| Mod | Amaç | Caveman | Sıra |
|---|---|---|---|
| `/development` (varsayılan) | İş çıkarmak | Açık, plan modunda duraklar | `/grill-me` → `/unslop` → `/verification` → `/recall` |
| `/learning` | Anlamak | Kapalı | `/first-principles` → `/pair-mentor` → `/active-recall` |

Kuralların tamamı [CLAUDE.md](CLAUDE.md) dosyasında.

## Neden iki mod

İş çıkarırken kısa cevap ve bitmiş kod isterim. Öğrenirken ikisi de zarar verir: kısa cevap açıklamayı keser, hazır kod da düşünme işini elimden alır. Mod her oturum için ayrı tutulur, yani bir pencerede çalışırken diğerinde öğrenebilirim.

Modu Claude değil, caveman'in hook'u değiştirir. Yazılan komuta bakar ve `~/.claude/session-modes/<session_id>` dosyasına kaydeder. Bir moda ait skill'i yazmak da o moda geçirir: `/pair-mentor` öğrenmeye, `/verification` geliştirmeye. `/grill-me` modu değiştirmez.

## Neden bu skill'ler

**grill-me.** Plan kilitlenmeden önce açık kararları tur tur sorar, her soruya önerilen cevabı ekler. Koddan bulunabilecek şeyi sormaz.

**unslop.** Yapay zekâ kokan yazıyı temizler: dolgu cümleler, abartılı kelimeler, gereksiz kalıplar. Kod değil, metin düzenler. Kök nedeni düzeltme ve şişirmeme kuralı `CLAUDE.md` içinde.

**verification.** "Bitti" demeden önce gerçek çıktıya bakmayı zorunlu tutar. "Derlendi" kanıt sayılmaz.

**recall.** Geçmiş sohbetlerden, git'ten ve issue'lardan nerede kaldığımı çıkarır. Tekrarlanan düzeltmeleri lint kuralına ya da `CLAUDE.md` satırına çevirme kuralı `CLAUDE.md` içinde.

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

Git Bash, macOS ya da Linux. `~/.claude/CLAUDE.md` doluysa üstüne kopyalama, içeriği elle birleştir.

```bash
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/
cp -n CLAUDE.md ~/.claude/CLAUDE.md

claude plugin marketplace add JuliusBrussee/caveman
claude plugin install caveman@caveman

# Modları ve plan modu duraklatmasını ekleyen yama (caveman 5.1.0)
patch -p1 -d ~/.claude/plugins/cache/caveman/caveman/5.1.0 < patches/caveman-modes.patch

# Yamayı dene
node tests/test-modes.js ~/.claude/plugins/cache/caveman/caveman/5.1.0/src/hooks
```

Caveman güncellenince yama silinir ve yeni sürümün klasörüne tekrar uygulanması gerekir. O arada mod geçişi ve otomatik duraklatma çalışmaz, yalnızca `CLAUDE.md` ve skill kuralları kalır.
