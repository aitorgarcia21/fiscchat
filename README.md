# FiscChat — Assistant fiscalité française (goal v1)

Chat fiscal **Particulier + Professionnel**, 100 % client, **sans LLM cloud**.

Répond avec une structure fixe :

1. **Règle / fiche** ancrée (base locale multi-domaines)  
2. **Textes** CGI & LPF scellés (ids IFG + sha256)  
3. **Jurisprudence** (ECLI IFG, sans holding inventé)  
4. **Optimisations / arbitrages** (playbooks légaux)  
5. Relances multi-tours  

## Lancer

```bash
npm install
npm run dev          # http://localhost:3000
npm run verify:corpus
npm run test:engine
npm run build
```

## Couverture (embarqué)

| Couche | Contenu |
|--------|---------|
| Fiches KB | IR · IS · TVA · Patrimoine · Contrôle · BOFiP (~93) |
| Textes scellés | Ancres CGI/LPF prioritaires (IFG `citation_verify`) |
| Store IFG | CGI **4502** articles indexés côté store |
| JP | Décisions CE (ECLI) liées aux thèmes |
| Playbooks | IR, TVA, IS, patrimoine, contrôle, dons… |

Voir panneau **Sources** dans l’app pour l’instantané daté.

## Architecture

```
src/lib/chat/          moteur (intent → retrieve → compose)
src/data/kb/           fiches rédigées multi-domaines
src/data/corpus/       ancres IFG, JP, playbooks, currency
src/components/chat/   UI chat + toggle Particulier/Pro
```

## Principes

- **Aucune invention** de taux, article ou holding JP hors corpus  
- Optimisations = **arbitrages légaux documentés**, pas d’abus de droit  
- Conversations en `localStorage` uniquement  
- Outil d’**information** — pas un avis d’avocat / expert-comptable  

## Démo

https://aitorgarcia21.github.io/fiscchat/

## Suite (packs)

- Packs article-par-article (pipeline IFG → chunks offline)  
- WebLLM local pour reformuler **strictement** dans le contexte récupéré  
- Delta `changes_since` en PWA  
