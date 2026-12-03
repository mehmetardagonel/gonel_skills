# gonel_skills

Global Claude Code kurulumum: 4 skill ve caveman plugin'i. Her aşamanın tek sahibi var, aynı işi yapan ikinci bir skill yok.

| Aşama | Sahibi | Caveman |
|---|---|---|
| 1. Plan | `/grill-me` | Kapalı |
| 2. Uygulama | `/unslop` | Açık |
| 3. Doğrulama | `/verification` | Açık |
| 4. Bakım | `/recall` | Açık |

Kuralların tamamı [CLAUDE.md](CLAUDE.md) dosyasında.

## Neden bunlar

**grill-me.** Plan kilitlenmeden önce açık kararları tur tur sorar, her soruya önerilen cevabı ekler. Koddan bulunabilecek şeyi sormaz.

**unslop.** Yapay zekâ kokan yazıyı temizler: dolgu cümleler, abartılı kelimeler, gereksiz kalıplar. Kod değil, metin düzenler. Kök nedeni düzeltme ve şişirmeme kuralı `CLAUDE.md` içinde.

**verification.** "Bitti" demeden önce gerçek çıktıya bakmayı zorunlu tutar. "Derlendi" kanıt sayılmaz.

**recall.** Geçmiş sohbetlerden, git'ten ve issue'lardan nerede kaldığımı çıkarır. Tekrarlanan düzeltmeleri lint kuralına ya da `CLAUDE.md` satırına çevirme kuralı `CLAUDE.md` içinde.

**caveman (plugin).** Cevapları kısaltır, teknik ayrıntıyı korur. Plan modunda kapanır, çünkü karar verirken tam cümle gerekir.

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

Orijinaller MIT lisanslı, metinleri [licenses/](licenses/) klasöründe.

## Kurulum

Git Bash, macOS ya da Linux. `~/.claude/CLAUDE.md` doluysa üstüne kopyalama, içeriği elle birleştir.

```bash
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/
cp -n CLAUDE.md ~/.claude/CLAUDE.md

claude plugin marketplace add JuliusBrussee/caveman
claude plugin install caveman@caveman

# Plan modunda caveman'i duraklatan yama (caveman 5.1.0)
patch -p1 -d ~/.claude/plugins/cache/caveman/caveman/5.1.0 < patches/caveman-plan-mode.patch
```

Caveman güncellenince yama silinir ve yeni sürümün klasörüne tekrar uygulanması gerekir. O arada `CLAUDE.md` kuralı geçerli kalır.
