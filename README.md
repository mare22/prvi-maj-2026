# Prvi Maj 2026 🐷🔥

Mali sajt za organizaciju Prvog maja 2026 na Tari (Zaovine, Konak Mandića avlija).

Live: https://mare22.github.io/prvi-maj-2026/

## Šta ume
- Odbrojavanje do 1. maja 2026
- Plan smeštaja, prevoza, obroka (sve sekcije su editabilne)
- Čekliste (oprema / namirnice / piće / čorba / zabava) — dodaj, briši, štrikiraj
- Ekipa, galerija sećanja iz prethodnih godina
- Sve izmene se čuvaju lokalno (localStorage). Export/Import JSON za sinhronizaciju.

## Kako se pokreće lokalno
Statičan sajt — nema build korak. Samo otvori `index.html` u pregledaču ili:

```bash
python3 -m http.server 8080
# pa http://localhost:8080
```

Sve sekcije koje imaju pointer cursor mogu se menjati klikom. Duži pritisak (mobilni) ili dupli klik na stavku liste otvara editor.
