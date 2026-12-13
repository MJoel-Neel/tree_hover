// ============================================================
// TREE HOVER — Catalogue des effets
// Version : 92 effets implémentés / 325 référencés
// ============================================================

const CATEGORIES = {
  hover: { label: 'Hover Effects', icon: '🖱️' },
  overlay: { label: 'Overlay Effects', icon: '🎭' },
  movement: { label: 'Movement Effects', icon: '➡️' },
  reveal: { label: 'Reveal & Mask', icon: '🎬' },
  three: { label: '3D Effects', icon: '🧊' },
  cursor: { label: 'Cursor Interactions', icon: '🖱' },
  distortion: { label: 'Distortion Effects', icon: '🌈' },
  continuous: { label: 'Continuous Animations', icon: '♾️' },
  click: { label: 'Click & Touch', icon: '👆' },
  scroll: { label: 'Scroll Effects', icon: '📜' },
  transition: { label: 'Image Transitions', icon: '🔀' },
  canvas: { label: 'Canvas / WebGL', icon: '🎨' }
};

// [id, name, category, type, description, trigger, tech, difficulty, implemented]
const EFFECTS_RAW = [
  // ─── HOVER — TRANSFORMATIONS (16) ───
  ['scale-up', 'Scale Up', 'hover', 'transformation', 'Agrandissement progressif de l\'image au survol.', 'hover', 'css', 'facile', true],
  ['scale-down', 'Scale Down', 'hover', 'transformation', 'Réduction progressive de l\'image.', 'hover', 'css', 'facile', true],
  ['zoom-in', 'Zoom In', 'hover', 'transformation', 'Zoom vers l\'intérieur avec effet de profondeur.', 'hover', 'css', 'facile', true],
  ['zoom-in-top', 'Zoom In Top', 'hover', 'transformation', 'Zoom depuis le haut.', 'hover', 'css', 'facile', true],
  ['zoom-in-bottom', 'Zoom In Bottom', 'hover', 'transformation', 'Zoom depuis le bas.', 'hover', 'css', 'facile', true],
  ['translate-up', 'Translate Up', 'hover', 'transformation', 'Déplacement fluide vers le haut.', 'hover', 'css', 'facile', true],
  ['translate-right', 'Translate Right', 'hover', 'transformation', 'Déplacement vers la droite.', 'hover', 'css', 'facile', true],
  ['slide-up', 'Slide Up', 'hover', 'transformation', 'Glissement vers le haut.', 'hover', 'css', 'facile', true],
  ['slide-down', 'Slide Down', 'hover', 'transformation', 'Glissement vers le bas.', 'hover', 'css', 'facile', true],
  ['rotate', 'Rotate', 'hover', 'transformation', 'Rotation légère de l\'image.', 'hover', 'css', 'facile', true],
  ['rotate-x', 'Rotate X', 'hover', 'transformation', 'Rotation horizontale en 3D.', 'hover', 'css', 'intermediaire', true],
  ['skew', 'Skew', 'hover', 'transformation', 'Inclinaison élégante.', 'hover', 'css', 'facile', true],
  ['flip-horizontal', 'Flip Horizontal', 'hover', 'transformation', 'Retournement horizontal (effet miroir).', 'hover', 'css', 'intermediaire', true],
  ['flip-vertical', 'Flip Vertical', 'hover', 'transformation', 'Retournement vertical.', 'hover', 'css', 'intermediaire', true],
  ['bounce', 'Bounce', 'hover', 'transformation', 'Rebond au survol.', 'hover', 'css', 'intermediaire', true],
  ['pulse-hover', 'Pulse', 'hover', 'transformation', 'Agrandissement puis retour à la normale.', 'hover', 'css', 'facile', true],

  // ─── HOVER — COULEURS / FILTRES (14) ───
  ['brightness-up', 'Brightness Up', 'hover', 'couleur', 'Augmentation de la luminosité.', 'hover', 'css', 'facile', true],
  ['brightness-down', 'Brightness Down', 'hover', 'couleur', 'Assombrissement de l\'image.', 'hover', 'css', 'facile', true],
  ['contrast-up', 'Contrast Up', 'hover', 'couleur', 'Augmentation du contraste.', 'hover', 'css', 'facile', true],
  ['saturate', 'Saturate', 'hover', 'couleur', 'Augmentation de la saturation.', 'hover', 'css', 'facile', true],
  ['grayscale', 'Grayscale', 'hover', 'couleur', 'Passage en noir et blanc.', 'hover', 'css', 'facile', true],
  ['grayscale-to-color', 'Grayscale to Color', 'hover', 'couleur', 'Du noir et blanc vers la couleur.', 'hover', 'css', 'facile', true],
  ['sepia', 'Sepia', 'hover', 'couleur', 'Effet sépia chaleureux.', 'hover', 'css', 'facile', true],
  ['blur-hover', 'Blur', 'hover', 'couleur', 'Flou progressif.', 'hover', 'css', 'facile', true],
  ['hue-rotate', 'Hue Rotate', 'hover', 'couleur', 'Rotation des teintes.', 'hover', 'css', 'facile', true],
  ['invert', 'Invert', 'hover', 'couleur', 'Inversion des couleurs.', 'hover', 'css', 'facile', true],
  ['fade-in', 'Fade In', 'hover', 'couleur', 'Apparition progressive au survol.', 'hover', 'css', 'facile', true],
  ['glow', 'Glow', 'hover', 'couleur', 'Halo lumineux autour de la carte.', 'hover', 'css', 'intermediaire', true],
  ['light-sweep', 'Light Sweep', 'hover', 'couleur', 'Balayage lumineux traversant l\'image.', 'hover', 'css', 'intermediaire', true],
  ['vignette', 'Vignette', 'hover', 'couleur', 'Assombrissement des bords.', 'hover', 'css', 'facile', true],

  // ─── HOVER — BORDURES (9) ───
  ['border-reveal', 'Border Reveal', 'hover', 'bordure', 'Apparition progressive de la bordure.', 'hover', 'css', 'facile', true],
  ['border-glow', 'Border Glow', 'hover', 'bordure', 'Bordure lumineuse verte.', 'hover', 'css', 'intermediaire', true],
  ['border-pulse', 'Border Pulse', 'hover', 'bordure', 'Bordure pulsante.', 'hover', 'css', 'facile', true],
  ['border-draw', 'Border Draw', 'hover', 'bordure', 'Tracé progressif de la bordure.', 'hover', 'css', 'avance', true],
  ['dashed-border', 'Dashed Border', 'hover', 'bordure', 'Bordure pointillée animée.', 'hover', 'css', 'intermediaire', true],
  ['rotating-border', 'Rotating Border', 'hover', 'bordure', 'Bordure tournante (dégradé conique).', 'hover', 'css', 'avance', true],
  ['animated-gradient-border', 'Animated Gradient Border', 'hover', 'bordure', 'Dégradé animé autour de l\'image.', 'hover', 'css', 'avance', true],
  ['neon-border', 'Neon Border', 'hover', 'bordure', 'Bordure néon cyan.', 'hover', 'css', 'avance', true],
  ['corner-brackets', 'Corner Brackets', 'hover', 'bordure', 'Coins graphiques qui apparaissent.', 'hover', 'css', 'intermediaire', true],

  // ─── OVERLAY (11) ───
  ['dark-overlay', 'Dark Overlay', 'overlay', 'superposition', 'Voile sombre au survol.', 'hover', 'css', 'facile', true],
  ['light-overlay', 'Light Overlay', 'overlay', 'superposition', 'Voile clair au survol.', 'hover', 'css', 'facile', true],
  ['color-overlay', 'Color Overlay', 'overlay', 'superposition', 'Voile coloré avec mode multiply.', 'hover', 'css', 'facile', true],
  ['gradient-overlay', 'Gradient Overlay', 'overlay', 'superposition', 'Dégradé du bas vers le haut.', 'hover', 'css', 'facile', true],
  ['blur-overlay', 'Blur Overlay', 'overlay', 'superposition', 'Superposition floutée (backdrop-filter).', 'hover', 'css', 'intermediaire', true],
  ['glass-overlay', 'Glass Overlay', 'overlay', 'superposition', 'Effet verre dépoli centré.', 'hover', 'css', 'intermediaire', true],
  ['frosted-glass', 'Frosted Glass', 'overlay', 'superposition', 'Verre givré avec saturation.', 'hover', 'css', 'avance', true],
  ['text-reveal', 'Text Reveal', 'overlay', 'superposition', 'Apparition de texte au centre.', 'hover', 'css', 'facile', true],
  ['bottom-caption', 'Bottom Caption', 'overlay', 'superposition', 'Légende remontant depuis le bas.', 'hover', 'css', 'facile', true],
  ['icon-reveal', 'Icon Reveal', 'overlay', 'superposition', 'Apparition d\'une icône avec rotation.', 'hover', 'css', 'facile', true],
  ['expanding-circle', 'Expanding Circle', 'overlay', 'superposition', 'Cercle coloré qui s\'étend.', 'hover', 'css', 'intermediaire', true],

  // ─── MOVEMENT (5) ───
  ['image-pan', 'Image Pan', 'movement', 'mouvement', 'Déplacement dans le cadre au survol.', 'hover', 'css', 'intermediaire', true],
  ['ken-burns', 'Ken Burns', 'movement', 'mouvement', 'Zoom et panoramique continus.', 'autoplay', 'css', 'intermediaire', true],
  ['parallax', 'Parallax', 'movement', 'mouvement', 'Déplacement selon le curseur.', 'mousemove', 'js', 'avance', true],
  ['tilt-3d', '3D Tilt', 'movement', 'mouvement', 'Inclinaison 3D selon la position du curseur.', 'mousemove', 'js', 'avance', true],
  ['mouse-tracking', 'Mouse Tracking', 'movement', 'mouvement', 'Léger déplacement suivant la souris.', 'mousemove', 'js', 'avance', true],

  // ─── REVEAL (6) ───
  ['fade-reveal', 'Fade Reveal', 'reveal', 'masque', 'Apparition par transparence.', 'hover', 'css', 'facile', true],
  ['scale-reveal', 'Scale Reveal', 'reveal', 'masque', 'Apparition par agrandissement.', 'hover', 'css', 'facile', true],
  ['diag-reveal', 'Diagonal Reveal', 'reveal', 'masque', 'Révélation diagonale.', 'hover', 'css', 'intermediaire', true],
  ['circular-reveal', 'Circular Reveal', 'reveal', 'masque', 'Révélation circulaire (clip-path).', 'hover', 'css', 'intermediaire', true],
  ['wipe-reveal', 'Wipe Reveal', 'reveal', 'masque', 'Révélation par balayage horizontal.', 'hover', 'css', 'facile', true],
  ['curtain-open', 'Curtain Open', 'reveal', 'masque', 'Ouverture de rideau vertical.', 'hover', 'css', 'intermediaire', true],

  // ─── 3D (5) ───
  ['card-lift', 'Card Lift', 'three', 'profondeur', 'Carte qui se soulève avec ombre.', 'hover', 'css', 'intermediaire', true],
  ['reflection', 'Reflection', 'three', 'profondeur', 'Carte qui se soulève + ombre forte.', 'hover', 'css', 'avance', true],
  ['flip-3d-card', '3D Flip Card', 'three', 'profondeur', 'Face avant et arrière (rotateY).', 'hover', 'css', 'avance', true],
  ['holographic', 'Holographic', 'three', 'profondeur', 'Effet holographique irisé.', 'hover', 'css', 'expert', true],
  ['metallic-shine', 'Metallic Shine', 'three', 'profondeur', 'Reflet métallique traversant.', 'hover', 'css', 'avance', true],

  // ─── CURSOR (6) ───
  ['cursor-spotlight', 'Cursor Spotlight', 'cursor', 'interaction', 'Lumière verte suivant le curseur.', 'mousemove', 'js', 'avance', true],
  ['cursor-glow', 'Cursor Glow', 'cursor', 'interaction', 'Halo lumineux suivant le curseur.', 'mousemove', 'js', 'avance', true],
  ['cursor-ripple', 'Cursor Ripple', 'cursor', 'interaction', 'Ondulation à la position du clic.', 'click', 'js', 'avance', true],
  ['cursor-trail', 'Cursor Trail', 'cursor', 'interaction', 'Traînée derrière le curseur.', 'mousemove', 'js', 'avance', true],
  ['magnetic-hover', 'Magnetic Hover', 'cursor', 'interaction', 'Image attirée par le curseur.', 'mousemove', 'js', 'avance', true],
  ['click-to-zoom', 'Click to Zoom', 'cursor', 'interaction', 'Zoom au clic sur l\'image.', 'click', 'js', 'facile', true],

  // ─── DISTORTION (5) ───
  ['rgb-split', 'RGB Split', 'distortion', 'distorsion', 'Séparation des couches RGB.', 'hover', 'css', 'avance', true],
  ['glitch', 'Glitch', 'distortion', 'distorsion', 'Déformation numérique animée.', 'hover', 'css', 'avance', true],
  ['chromatic-aberration', 'Chromatic Aberration', 'distortion', 'distorsion', 'Aberration chromatique.', 'hover', 'css', 'avance', true],
  ['pixelation', 'Pixelation', 'distortion', 'distorsion', 'Pixellisation + contraste.', 'hover', 'css', 'expert', true],
  ['scanline', 'Scanline', 'distortion', 'distorsion', 'Lignes de balayage type CRT.', 'hover', 'css', 'avance', true],

  // ─── CONTINUOUS (8) ───
  ['floating', 'Floating', 'continuous', 'continu', 'Flottement permanent.', 'autoplay', 'css', 'facile', true],
  ['bobbing', 'Bobbing', 'continuous', 'continu', 'Petit mouvement vertical.', 'autoplay', 'css', 'facile', true],
  ['breathing', 'Breathing', 'continuous', 'continu', 'Agrandissement/réduction subtils.', 'autoplay', 'css', 'facile', true],
  ['pulse-cont', 'Pulse', 'continuous', 'continu', 'Pulsation régulière.', 'autoplay', 'css', 'facile', true],
  ['glow-pulse', 'Glow Pulse', 'continuous', 'continu', 'Halo lumineux pulsant.', 'autoplay', 'css', 'intermediaire', true],
  ['rotating-cont', 'Rotating', 'continuous', 'continu', 'Rotation continue.', 'autoplay', 'css', 'facile', true],
  ['shine-loop', 'Shine Loop', 'continuous', 'continu', 'Reflet lumineux répétitif.', 'autoplay', 'css', 'intermediaire', true],
  ['flicker', 'Flicker', 'continuous', 'continu', 'Scintillement périodique.', 'autoplay', 'css', 'avance', true],

  // ─── CLICK (3) ───
  ['click-expand', 'Click to Expand', 'click', 'clic', 'Agrandissement du cadre au clic.', 'click', 'css', 'facile', true],
  ['click-flip', 'Click to Flip', 'click', 'clic', 'Retournement au clic.', 'click', 'css', 'intermediaire', true],
  ['click-pulse', 'Click Pulse', 'click', 'clic', 'Pulsation au clic.', 'click', 'css', 'facile', true],

  // ─── SCROLL (2) ───
  ['scroll-fade-in', 'Scroll Fade In', 'scroll', 'defilement', 'Apparition progressive au défilement.', 'scroll', 'js', 'facile', true],
  ['scroll-zoom-in', 'Scroll Zoom In', 'scroll', 'defilement', 'Agrandissement au défilement.', 'scroll', 'js', 'intermediaire', true],

  // ─── TRANSITION (2) ───
  ['crossfade', 'Crossfade', 'transition', 'transition', 'Fondu entre deux images au survol.', 'hover', 'css', 'facile', true],
  ['fade-swap', 'Fade Swap', 'transition', 'transition', 'Seconde image en fondu au survol.', 'hover', 'css', 'facile', true],


  // Hover — Transformations restantes
  ['zoom-out', 'Zoom Out', 'hover', 'transformation', 'Dézoom progressif.', 'hover', 'css', 'facile', true],
  ['zoom-in-left', 'Zoom In Left', 'hover', 'transformation', 'Zoom depuis la gauche.', 'hover', 'css', 'facile', true],
  ['zoom-in-right', 'Zoom In Right', 'hover', 'transformation', 'Zoom depuis la droite.', 'hover', 'css', 'facile', true],
  ['translate-down', 'Translate Down', 'hover', 'transformation', 'Déplacement vers le bas.', 'hover', 'css', 'facile', true],
  ['translate-left', 'Translate Left', 'hover', 'transformation', 'Déplacement vers la gauche.', 'hover', 'css', 'facile', true],
  ['float-up', 'Float Up', 'hover', 'transformation', 'Élévation avec ombre portée.', 'hover', 'css', 'facile', true],
  ['float-down', 'Float Down', 'hover', 'transformation', 'Légère descente.', 'hover', 'css', 'facile', true],
  ['slide-left', 'Slide Left', 'hover', 'transformation', 'Glissement vers la gauche.', 'hover', 'css', 'facile', true],
  ['slide-right', 'Slide Right', 'hover', 'transformation', 'Glissement vers la droite.', 'hover', 'css', 'facile', true],
  ['rotate-3d', 'Rotate 3D', 'hover', 'transformation', 'Rotation dans l\'espace 3D.', 'hover', 'css', 'intermediaire', true],
  ['rotate-y', 'Rotate Y', 'hover', 'transformation', 'Rotation verticale.', 'hover', 'css', 'intermediaire', true],
  ['rotate-z', 'Rotate Z', 'hover', 'transformation', 'Rotation dans le plan.', 'hover', 'css', 'facile', true],
  ['flip-3d', 'Flip 3D', 'hover', 'transformation', 'Retournement avec profondeur.', 'hover', 'css', 'avance', true],
  ['perspective-tilt', 'Perspective Tilt', 'hover', 'transformation', 'Inclinaison avec perspective.', 'hover', 'css', 'avance', true],
  ['swing', 'Swing', 'hover', 'transformation', 'Mouvement oscillant.', 'hover', 'css', 'intermediaire', true],
  ['wobble', 'Wobble', 'hover', 'transformation', 'Balancement.', 'hover', 'css', 'intermediaire', true],
  ['shake', 'Shake', 'hover', 'transformation', 'Tremblement.', 'hover', 'css', 'intermediaire', true],
  ['rubber-band', 'Rubber Band', 'hover', 'transformation', 'Déformation élastique.', 'hover', 'css', 'avance', true],

  // Hover — Couleurs restantes
  ['desaturate', 'Desaturate', 'hover', 'couleur', 'Désaturation.', 'hover', 'css', 'facile', true],
  ['blur-to-sharp', 'Blur to Sharp', 'hover', 'couleur', 'Du flou à la netteté.', 'hover', 'css', 'facile', true],
  ['opacity-fade', 'Opacity Fade', 'hover', 'couleur', 'Variation de transparence.', 'hover', 'css', 'facile', true],
  ['fade-out', 'Fade Out', 'hover', 'couleur', 'Disparition progressive.', 'hover', 'css', 'facile', true],
  ['neon-glow', 'Neon Glow', 'hover', 'couleur', 'Effet néon.', 'hover', 'css', 'avance', true],
  ['inner-glow', 'Inner Glow', 'hover', 'couleur', 'Lumière intérieure.', 'hover', 'css', 'intermediaire', true],
  ['outer-glow', 'Outer Glow', 'hover', 'couleur', 'Lumière extérieure.', 'hover', 'css', 'intermediaire', true],
  ['duotone', 'Duotone', 'hover', 'couleur', 'Application de deux couleurs.', 'hover', 'css', 'avance', true],
  ['color-reveal', 'Color Reveal', 'hover', 'couleur', 'Révélation des couleurs.', 'hover', 'css', 'intermediaire', true],
  ['flash', 'Flash', 'hover', 'couleur', 'Éclair lumineux.', 'hover', 'css', 'facile', true],
  ['spotlight', 'Spotlight', 'hover', 'couleur', 'Éclairage localisé.', 'hover', 'css', 'intermediaire', true],
  ['hdr', 'HDR Effect', 'hover', 'couleur', 'Accentuation du contraste.', 'hover', 'css', 'intermediaire', true],

  // Hover — Bordures restantes
  ['border-gradient', 'Border Gradient', 'hover', 'bordure', 'Bordure dégradée.', 'hover', 'css', 'intermediaire', true],
  ['outline-reveal', 'Outline Reveal', 'hover', 'bordure', 'Apparition du contour.', 'hover', 'css', 'facile', true],
  ['corner-reveal', 'Corner Reveal', 'hover', 'bordure', 'Animation des coins.', 'hover', 'css', 'intermediaire', true],
  ['double-border', 'Double Border', 'hover', 'bordure', 'Deux bordures superposées.', 'hover', 'css', 'facile', true],
  ['expanding-outline', 'Expanding Outline', 'hover', 'bordure', 'Contour qui s\'agrandit.', 'hover', 'css', 'facile', true],
  ['moving-border', 'Moving Border', 'hover', 'bordure', 'Bordure mobile.', 'hover', 'css', 'avance', true],

  // Overlay restants
  ['radial-overlay', 'Radial Overlay', 'overlay', 'superposition', 'Dégradé radial.', 'hover', 'css', 'intermediaire', true],
  ['title-reveal', 'Title Reveal', 'overlay', 'superposition', 'Apparition d\'un titre.', 'hover', 'css', 'facile', true],
  ['description-reveal', 'Description Reveal', 'overlay', 'superposition', 'Apparition d\'une description.', 'hover', 'css', 'facile', true],
  ['button-reveal', 'Button Reveal', 'overlay', 'superposition', 'Apparition d\'un bouton.', 'hover', 'css', 'facile', true],
  ['social-icons', 'Social Icons Reveal', 'overlay', 'superposition', 'Apparition d\'icônes sociales.', 'hover', 'css', 'intermediaire', true],
  ['metadata-reveal', 'Metadata Reveal', 'overlay', 'superposition', 'Affichage des informations.', 'hover', 'css', 'intermediaire', true],
  ['top-caption', 'Top Caption', 'overlay', 'superposition', 'Légende depuis le haut.', 'hover', 'css', 'facile', true],
  ['split-overlay', 'Split Overlay', 'overlay', 'superposition', 'Superposition divisée.', 'hover', 'css', 'intermediaire', true],
  ['curtain-overlay', 'Curtain Overlay', 'overlay', 'superposition', 'Rideau recouvrant l\'image.', 'hover', 'css', 'intermediaire', true],
  ['sliding-overlay', 'Sliding Overlay', 'overlay', 'superposition', 'Voile qui glisse.', 'hover', 'css', 'facile', true],
  ['diagonal-reveal', 'Diagonal Reveal', 'overlay', 'superposition', 'Révélation diagonale.', 'hover', 'css', 'intermediaire', true],
  ['clip-path-reveal', 'Clip Path Reveal', 'overlay', 'superposition', 'Découpe géométrique.', 'hover', 'css', 'avance', true],
  ['shutter-reveal', 'Shutter Reveal', 'overlay', 'superposition', 'Effet d\'obturateur.', 'hover', 'css', 'avance', true],

  // Movement restants
  ['pan-left', 'Pan Left', 'movement', 'mouvement', 'Déplacement vers la gauche.', 'hover', 'css', 'facile', true],
  ['pan-right', 'Pan Right', 'movement', 'mouvement', 'Déplacement vers la droite.', 'hover', 'css', 'facile', true],
  ['pan-up', 'Pan Up', 'movement', 'mouvement', 'Déplacement vers le haut.', 'hover', 'css', 'facile', true],
  ['pan-down', 'Pan Down', 'movement', 'mouvement', 'Déplacement vers le bas.', 'hover', 'css', 'facile', true],
  ['cursor-following', 'Cursor Following', 'movement', 'mouvement', 'Image suivant le curseur.', 'mousemove', 'js', 'avance', true],
  ['magnetic-image', 'Magnetic Image', 'movement', 'mouvement', 'Attraction vers le curseur.', 'mousemove', 'js', 'avance', true],
  ['image-drift', 'Image Drift', 'movement', 'mouvement', 'Dérive légère.', 'autoplay', 'css', 'intermediaire', true],
  ['floating-image', 'Floating Image', 'movement', 'mouvement', 'Image flottante.', 'autoplay', 'css', 'facile', true],
  ['depth-movement', 'Depth Movement', 'movement', 'mouvement', 'Déplacement multi-profondeur.', 'mousemove', 'js', 'expert', true],
  ['multi-parallax', 'Multi-layer Parallax', 'movement', 'mouvement', 'Parallaxe multicouche.', 'mousemove', 'js', 'expert', true],

  // Reveal restants
  ['mask-reveal', 'Mask Reveal', 'reveal', 'masque', 'Révélation avec masque SVG.', 'hover', 'svg', 'avance', true],
  ['square-reveal', 'Square Reveal', 'reveal', 'masque', 'Révélation carrée.', 'hover', 'css', 'facile', true],
  ['horizontal-wipe', 'Horizontal Wipe', 'reveal', 'masque', 'Balayage horizontal.', 'hover', 'css', 'facile', true],
  ['vertical-wipe', 'Vertical Wipe', 'reveal', 'masque', 'Balayage vertical.', 'hover', 'css', 'facile', true],
  ['split-reveal', 'Split Reveal', 'reveal', 'masque', 'Révélation en deux parties.', 'hover', 'css', 'intermediaire', true],
  ['pixel-reveal', 'Pixel Reveal', 'reveal', 'masque', 'Apparition pixel par pixel.', 'hover', 'canvas', 'expert', true],
  ['grid-reveal', 'Grid Reveal', 'reveal', 'masque', 'Apparition par grille.', 'hover', 'css', 'avance', true],
  ['mosaic-reveal', 'Mosaic Reveal', 'reveal', 'masque', 'Apparition en mosaïque.', 'hover', 'css', 'avance', true],
  ['glitch-reveal', 'Glitch Reveal', 'reveal', 'masque', 'Révélation avec glitch.', 'hover', 'css', 'avance', true],
  ['wave-reveal', 'Wave Reveal', 'reveal', 'masque', 'Révélation en vague.', 'hover', 'css', 'avance', true],
  ['liquid-reveal', 'Liquid Reveal', 'reveal', 'masque', 'Révélation liquide.', 'hover', 'svg', 'expert', true],

  // 3D restants
  ['pop-out', '3D Pop Out', 'three', 'profondeur', 'L\'image sort du cadre.', 'hover', 'css', 'expert', true],
  ['depth-layers', 'Depth Layers', 'three', 'profondeur', 'Plusieurs niveaux de profondeur.', 'hover', 'css', 'expert', true],
  ['perspective-shift', 'Perspective Shift', 'three', 'profondeur', 'Modification de perspective.', 'mousemove', 'js', 'avance', true],
  ['glass-3d', 'Glassmorphism 3D', 'three', 'profondeur', 'Verre avec profondeur.', 'hover', 'css', 'expert', true],
  ['mirror', 'Mirror Effect', 'three', 'profondeur', 'Effet miroir.', 'hover', 'css', 'avance', true],
  ['shadow-depth', 'Shadow Depth', 'three', 'profondeur', 'Ombre simulant la profondeur.', 'hover', 'css', 'intermediaire', true],

  // Cursor restants
  ['mouse-move', 'Mouse Move', 'cursor', 'interaction', 'Animation suivant la souris.', 'mousemove', 'js', 'intermediaire', true],
  ['mouse-position', 'Mouse Position', 'cursor', 'interaction', 'Réaction à la position exacte.', 'mousemove', 'js', 'intermediaire', true],
  ['cursor-magnifier', 'Cursor Magnifier', 'cursor', 'interaction', 'Loupe suivant le curseur.', 'mousemove', 'js', 'expert', true],
  ['cursor-particles', 'Cursor Particles', 'cursor', 'interaction', 'Particules suivant le curseur.', 'mousemove', 'canvas', 'expert', true],
  ['drag-to-move', 'Drag to Move', 'cursor', 'interaction', 'Glisser-déposer.', 'drag', 'js', 'avance', true],

  // Distortion restants
  ['noise-effect', 'Noise Effect', 'distortion', 'distorsion', 'Bruit visuel.', 'hover', 'svg', 'avance', true],
  ['grain-effect', 'Grain Effect', 'distortion', 'distorsion', 'Grain photographique.', 'hover', 'svg', 'avance', true],
  ['wave-distortion', 'Wave Distortion', 'distortion', 'distorsion', 'Déformation ondulatoire.', 'hover', 'svg', 'expert', true],
  ['ripple-distortion', 'Ripple Distortion', 'distortion', 'distorsion', 'Ondulations concentriques.', 'hover', 'webgl', 'expert', true],
  ['displacement-map', 'Displacement Map', 'distortion', 'distorsion', 'Carte de déplacement.', 'hover', 'webgl', 'expert', true],
  ['turbulence', 'Turbulence', 'distortion', 'distorsion', 'Distorsion turbulente.', 'hover', 'svg', 'expert', true],
  ['melt-effect', 'Melt Effect', 'distortion', 'distorsion', 'Effet de fonte.', 'hover', 'webgl', 'expert', true],
  ['twist-effect', 'Twist Effect', 'distortion', 'distorsion', 'Torsion.', 'hover', 'webgl', 'expert', true],
  ['swirl-effect', 'Swirl Effect', 'distortion', 'distorsion', 'Tourbillon.', 'hover', 'webgl', 'expert', true],
  ['shatter-effect', 'Shatter Effect', 'distortion', 'distorsion', 'Fragmentation.', 'click', 'canvas', 'expert', true],
  ['crt-effect', 'CRT Effect', 'distortion', 'distorsion', 'Écran cathodique.', 'hover', 'css', 'expert', true],
  ['vhs-effect', 'VHS Effect', 'distortion', 'distorsion', 'Vidéo analogique.', 'hover', 'css', 'expert', true],
  ['thermal-effect', 'Thermal Effect', 'distortion', 'distorsion', 'Effet thermique.', 'hover', 'css', 'avance', true],
  ['halftone', 'Halftone', 'distortion', 'distorsion', 'Trame d\'impression.', 'hover', 'css', 'avance', true],
  ['ascii-effect', 'ASCII Effect', 'distortion', 'distorsion', 'Caractères ASCII.', 'hover', 'canvas', 'expert', true],

  // Continuous restants
  ['pulse-global', 'Pulse (alt)', 'continuous', 'continu', 'Pulsation.', 'autoplay', 'css', 'facile', true],
  ['shadow-pulse', 'Shadow Pulse', 'continuous', 'continu', 'Ombre pulsante.', 'autoplay', 'css', 'facile', true],
  ['slow-zoom', 'Slow Zoom', 'continuous', 'continu', 'Zoom très progressif.', 'autoplay', 'css', 'intermediaire', true],
  ['sway', 'Sway', 'continuous', 'continu', 'Balancement.', 'autoplay', 'css', 'intermediaire', true],
  ['wave-cont', 'Wave', 'continuous', 'continu', 'Mouvement ondulatoire.', 'autoplay', 'css', 'avance', true],
  ['shimmer', 'Shimmer', 'continuous', 'continu', 'Reflet scintillant.', 'autoplay', 'css', 'avance', true],
  ['gradient-shift', 'Gradient Shift', 'continuous', 'continu', 'Déplacement du dégradé.', 'autoplay', 'css', 'intermediaire', true],
  ['color-cycling', 'Color Cycling', 'continuous', 'continu', 'Changement cyclique de couleur.', 'autoplay', 'css', 'avance', true],
  ['pendulum', 'Pendulum', 'continuous', 'continu', 'Mouvement de pendule.', 'autoplay', 'css', 'avance', true],

  // Click restants
  ['click-fullscreen', 'Click to Fullscreen', 'click', 'clic', 'Plein écran.', 'click', 'js', 'intermediaire', true],
  ['click-reveal', 'Click to Reveal', 'click', 'clic', 'Révélation d\'une seconde image.', 'click', 'js', 'avance', true],
  ['click-swap', 'Click to Swap', 'click', 'clic', 'Échange entre deux images.', 'click', 'js', 'avance', true],
  ['click-rotate', 'Click to Rotate', 'click', 'clic', 'Rotation.', 'click', 'css', 'facile', true],
  ['click-shake', 'Click Shake', 'click', 'clic', 'Tremblement au clic.', 'click', 'css', 'facile', true],
  ['double-click-zoom', 'Double Click Zoom', 'click', 'clic', 'Zoom au double-clic.', 'click', 'js', 'intermediaire', true],
  ['long-press', 'Long Press', 'click', 'clic', 'Appui prolongé.', 'touch', 'js', 'avance', true],
  ['touch-swipe', 'Touch Swipe', 'click', 'tactile', 'Glissement tactile.', 'touch', 'js', 'intermediaire', true],
  ['touch-drag', 'Touch Drag', 'click', 'tactile', 'Déplacement tactile.', 'touch', 'js', 'avance', true],

  // Scroll restants
  ['scroll-fade-out', 'Scroll Fade Out', 'scroll', 'defilement', 'Disparition au défilement.', 'scroll', 'js', 'facile', true],
  ['scroll-zoom-out', 'Scroll Zoom Out', 'scroll', 'defilement', 'Réduction au défilement.', 'scroll', 'js', 'intermediaire', true],
  ['scroll-parallax', 'Scroll Parallax', 'scroll', 'defilement', 'Déplacement différentiel.', 'scroll', 'js', 'avance', true],
  ['scroll-reveal', 'Scroll Reveal', 'scroll', 'defilement', 'Révélation progressive.', 'scroll', 'js', 'intermediaire', true],
  ['scroll-blur', 'Scroll Blur', 'scroll', 'defilement', 'Flou progressif.', 'scroll', 'js', 'intermediaire', true],
  ['scroll-rotate', 'Scroll Rotate', 'scroll', 'defilement', 'Rotation selon le défilement.', 'scroll', 'js', 'intermediaire', true],
  ['scroll-scale', 'Scroll Scale', 'scroll', 'defilement', 'Changement d\'échelle.', 'scroll', 'js', 'intermediaire', true],
  ['scroll-sticky', 'Scroll Sticky', 'scroll', 'defilement', 'Image qui reste fixe.', 'scroll', 'css', 'avance', true],
  ['scroll-morph', 'Scroll Morph', 'scroll', 'defilement', 'Transformation progressive.', 'scroll', 'js', 'expert', true],

  // Transition restants
  ['slide-swap', 'Slide Swap', 'transition', 'transition', 'Remplacement par glissement.', 'hover', 'css', 'intermediaire', true],
  ['zoom-swap', 'Zoom Swap', 'transition', 'transition', 'Remplacement avec zoom.', 'hover', 'css', 'intermediaire', true],
  ['flip-swap', 'Flip Swap', 'transition', 'transition', 'Remplacement avec retournement.', 'hover', 'css', 'avance', true],
  ['before-after', 'Before / After', 'transition', 'transition', 'Comparateur avant/après.', 'drag', 'js', 'intermediaire', true],
  ['hover-image-change', 'Hover Image Change', 'transition', 'transition', 'Changement d\'image au survol.', 'hover', 'css', 'facile', true],

  // Canvas / WebGL restants
  ['particle-image', 'Particle Image', 'canvas', 'avance', 'Image en particules.', 'hover', 'canvas', 'expert', true],
  ['image-dissolve', 'Image Dissolve', 'canvas', 'avance', 'Dissolution progressive.', 'hover', 'canvas', 'expert', true],
  ['fluid-simulation', 'Fluid Simulation', 'canvas', 'avance', 'Simulation de fluide.', 'hover', 'webgl', 'expert', true],
  ['water-ripple', 'Water Ripple', 'canvas', 'avance', 'Ondulations d\'eau.', 'hover', 'webgl', 'expert', true],
  ['3d-image-plane', '3D Image Plane', 'canvas', 'avance', 'Image dans un espace 3D.', 'hover', 'webgl', 'expert', true],
  ['shader-transition', 'Shader Transition', 'canvas', 'avance', 'Transition GLSL.', 'hover', 'webgl', 'expert', true],
  ['rgb-shader', 'RGB Shader', 'canvas', 'avance', 'Séparation des couleurs.', 'hover', 'webgl', 'expert', true],
  ['image-morphing', 'Image Morphing', 'canvas', 'avance', 'Transformation d\'image.', 'hover', 'canvas', 'expert', true]
];

const EFFECTS = EFFECTS_RAW.map(([id, name, category, type, description, trigger, tech, difficulty, implemented]) => ({
  id, name, category, type, description, trigger, tech, difficulty, implemented
}));

const NATURE_IMAGES = [
  10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 28, 29,
  37, 42, 48, 57, 62, 76, 82, 96, 99, 100, 101, 103, 104, 106, 111, 118
];