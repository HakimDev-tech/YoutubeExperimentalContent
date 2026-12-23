# Épisode 01 — Pourquoi j'ai arrêté le montage vidéo classique pour coder mon propre studio d'animation
**Master :** 16:9 · 1920×1080 · 60 FPS · 180 s · 10 800 frames  
**Direction :** voix posée, experte, dynamique ; débit cible 145–155 mots/minute. Changer le cadrage, le focus ou l'information toutes les 3–5 secondes.

## Acte 1 — Hook (00:00–00:20)
| TC / frames | Voix-off exacte | Action visuelle | Sound design |
|---|---|---|---|
| 00:00–00:04 · 0–239 | Je suis développeur. Et pendant longtemps, monter une vidéo m'a demandé plus de clics que construire un produit. | Grille 3D, noyau filaire Three.js en rotation ; push-in 1.08→1.20. Titre « I STOPPED EDITING VIDEO ». | Impact grave, nappe synthétique, whoosh d'approche. |
| 00:04–00:08 · 240–479 | Couper, déplacer, réaligner… puis refaire exactement la même chose sur la vidéo suivante. | Timeline classique en surimpression ; blocs qui se décalent ; pan droite, tilt X. | Keystrokes rapides, pops synchronisés. |
| 00:08–00:12 · 480–719 | Et surtout, rien n'est vraiment réutilisable. Le montage devient une suite d'actions manuelles. | Timeline fragmentée puis dissoute en particules typographiques ; bascule terminal. | Riser, glitch sec, micro-silence. |
| 00:12–00:16 · 720–959 | Impossible de relire une décision, de la versionner, ou de revoir le résultat à partir du même état. | Terminal Git diff puis commit ; alignement sur la grille. | Keystroke, pop validation, basse stabilisée. |
| 00:16–00:20 · 960–1199 | Alors j'ai changé de modèle : au lieu de monter une vidéo, j'ai décidé de coder le studio qui la produit. | « VIDEO IS CODE », zoom arrière révélant le système. | Whoosh inversé, hit sur « coder le studio ». |

## Acte 2 — Architecture & Product Thinking (00:20–01:05)
| TC / frames | Voix-off exacte | Action visuelle | Sound design |
|---|---|---|---|
| 00:20–00:25 · 1200–1499 | J'ai commencé par traiter la vidéo comme un produit logiciel : une architecture, des contrats et un pipeline de production. | Trois couches en vue d'ensemble ; dolly avant. | Whoosh, musique plus rythmée. |
| 00:25–00:30 · 1500–1799 | Première couche : le Design System. Les couleurs, la typographie, les espacements et les composants visuels. | Carte Design System ; tokens et primitives assemblés ; VectorTrace vers moteur. | Pops doux, accent percussif. |
| 00:30–00:35 · 1800–2099 | Un titre, une carte ou un bloc de code doit avoir une seule définition, réutilisable partout. | Même composant dupliqué dans trois layouts ; pan latéral. | Trois pops, pulse lumineux. |
| 00:35–00:40 · 2100–2399 | Deuxième couche : le moteur. Il orchestre le temps, la caméra, le code et les flux de données. | Engine au centre, quatre primitives autour. | Whoosh circulaire, basse courte. |
| 00:40–00:45 · 2400–2699 | Troisième couche : la production chronologique. Chaque épisode vit dans un mois, une semaine et un dossier daté. | Arborescence 2026-12 / W52 / episode-id construite ligne par ligne ; caméra descend. | Keystrokes réguliers, pops. |
| 00:45–00:50 · 2700–2999 | Cette séparation évite de mélanger le design, les mécanismes d'animation et le contenu éditorial. | Les trois couches s'écartent en 3D ; responsabilités étiquetées. | Trois impacts espacés. |
| 00:50–00:55 · 3000–3299 | Une scène décrit ce qu'on raconte. Le moteur décrit comment le temps et le mouvement sont calculés. | Scène source → timeline → caméra et vecteurs. | Whoosh de transformation. |
| 00:55–01:00 · 3300–3599 | Comme tout est du code, je peux relire les changements, les tester et les versionner avec Git. | Commit, diff, badge CI vert ; zoom sur hash. | Keystroke, pop succès. |
| 01:00–01:05 · 3600–3899 | Maintenant, regardons le moteur en action. | Zoom dans src/engine/. | Riser puis whoosh. |

## Acte 3 — Démonstration du moteur hybride (01:05–02:00)
| TC / frames | Voix-off exacte | Action visuelle | Sound design |
|---|---|---|---|
| 01:05–01:10 · 3900–4199 | Le point d'entrée, c'est une timeline déclarative. Je nomme les étapes et je donne leur durée en frames. | CodeStudio révèle createDirectorTimeline().add(...) ; caméra approche. | Keystrokes synchronisés. |
| 01:10–01:15 · 4200–4499 | Chaque étape connaît son début, sa durée, sa frame locale et sa progression normalisée. | startFrame, durationInFrames, localFrame et progress s'allument. | Pops précis, clics UI. |
| 01:15–01:20 · 4500–4799 | À une frame donnée, le rendu est toujours le même : l'animation est déterministe. | Scrub avant/arrière, même image reconstruite ; micro-zoom. | Tick de scrub, musique stable. |
| 01:20–01:25 · 4800–5099 | DirectorCamera transforme une scène en espace 2.5D : perspective, translation, zoom et inclinaison. | Caméra traverse des panneaux flottants ; tilt X/Y léger. | Whoosh stéréo, basse ample. |
| 01:25–01:30 · 5100–5399 | Je définis des keyframes. L'interpolation calcule le mouvement entre les positions. | Keyframes sur une courbe ; travelling vers un panneau. | Glissando, pops aux keyframes. |
| 01:30–01:35 · 5400–5699 | CodeStudio utilise Prism et une palette inspirée de l'éditeur, avec numéros de lignes et focus. | Code TypeScript coloré ; lignes clés nettes, reste atténué. | Texture terminal, keystroke isolé. |
| 01:35–01:40 · 5700–5999 | Le mode typewriter révèle le code à partir de la frame courante. Le curseur est déterministe lui aussi. | Écriture automatique ; curseur animé. | Keystrokes en rafale, tick curseur. |
| 01:40–01:45 · 6000–6299 | Le mode diff montre une refactorisation : ce qui disparaît, ce qui apparaît et ce qui change. | Anciennes lignes rouges se contractent ; nouvelles lignes entrent. | Pops alternés, whoosh. |
| 01:45–01:50 · 6300–6599 | VectorTrace dessine un chemin SVG et fait circuler un pulse lumineux sur la trajectoire. | Courbe Bézier cyan ; pulse blanc suivi par la caméra. | Pulse sonore synchronisé. |
| 01:50–01:55 · 6600–6899 | Ces briques sont indépendantes, mais elles partagent la même horloge : la timeline Remotion. | Quatre primitives autour de la timeline centrale. | Quatre pops convergents. |
| 01:55–02:00 · 6900–7199 | Je peux composer des scènes complexes sans perdre le contrôle du rendu. | Vue large, éléments alignés ; transition pipeline. | Whoosh de sortie, basse. |

## Acte 4 — IA & Automation (02:00–02:40)
| TC / frames | Voix-off exacte | Action visuelle | Sound design |
|---|---|---|---|
| 02:00–02:05 · 7200–7499 | Le moteur règle l'animation. L'automatisation réduit le travail répétitif autour de chaque épisode. | Pipeline brief → IA → GitHub → n8n → Remotion ; travelling horizontal. | Whoosh, beat rapide. |
| 02:05–02:10 · 7500–7799 | Je pars d'un brief structuré. L'IA peut proposer le script, découper les scènes et préparer les fichiers. | Nœud brief vers LLM ; script et fichiers apparaissent. | Keystrokes, pop IA, pulse. |
| 02:10–02:15 · 7800–8099 | Mais la génération ne remplace pas les contrats : types, schémas et validations restent explicites. | Types TypeScript et schéma Zod ; validation passe ou bloque. | Clic validation, alerte puis confirmation. |
| 02:15–02:20 · 8100–8399 | GitHub garde l'historique. La CI vérifie le typage, le lint, le bundle et des rendus de test. | Commit → CI ; quatre checks s'allument. | Quatre pops, notification positive. |
| 02:20–02:25 · 8400–8699 | n8n ou un script CLI synchronise les assets, lance les tâches et surveille les sorties. | Nœuds n8n reliés ; flux script, audio et metadata. | Pulses séquencés, texture mécanique. |
| 02:25–02:30 · 8700–8999 | Pour la voix-off, je garde un fichier audio comme source et les métadonnées ajustent la durée. | voiceover.mp3 entre dans le pipeline ; waveform sur timeline. | Whoosh doux, waveform ticks. |
| 02:30–02:35 · 9000–9299 | L'IA accélère la préparation. Le code vérifie la structure. Et le rendu reste reproductible. | Colonnes IA / validation / rendu convergent vers MP4. | Trois impacts, montée musicale. |
| 02:35–02:40 · 9300–9599 | Le but n'est pas d'automatiser pour automatiser. C'est de consacrer plus de temps aux idées. | Pipeline s'efface, plan final révélé. | Whoosh de retrait, musique épurée. |

## Acte 5 — Conclusion & Vision (02:40–03:00)
| TC / frames | Voix-off exacte | Action visuelle | Sound design |
|---|---|---|---|
| 02:40–02:45 · 9600–9899 | Ce studio est mon laboratoire pour construire et expliquer des systèmes logiciels. | Logo HakimDev Studio ; caméra avance dans halo cyan. | Hit doux, nappe ouverte. |
| 02:45–02:50 · 9900–10199 | On va explorer le web, le backend, l'intelligence artificielle et l'automatisation. | Quatre thèmes en cartes autour du logo. | Quatre pops. |
| 02:50–02:55 · 10200–10499 | On va construire des produits, montrer les choix d'architecture et partager les résultats. | Cartes → interface produit ; caméra recule. | Whoosh ascendant, beat final. |
| 02:55–03:00 · 10500–10799 | Bienvenue dans HakimDev Studio. On construit, on mesure, on améliore. | Carton BUILD THE SYSTEM. SHOW THE WORK. puis Follow the build. | Hit final, queue 1,5 s, fondu. |

## Enregistrement
- Un master voiceover.mp3, 48 kHz, mono ou stéréo, sans musique ni effets.
- Enregistrer les phrases en respectant les pauses entre actes ; les timecodes sont des cibles.
- Ajouter le sound design séparément. Si la diction dépasse 180 s, réduire les silences avant d'accélérer la voix.
