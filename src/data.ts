export type Project = {
  title: string
  category: 'Métallerie' | 'Studio' | 'Digital'
  description: string
  image: string
  tag: string
}

export const projects: Project[] = [
  { title: 'Structure métallique contemporaine', category: 'Métallerie', description: 'Conception et fabrication de structures robustes adaptées à leur environnement.', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85', tag: 'Structure' },
  { title: 'Portail sur mesure', category: 'Métallerie', description: 'Un ouvrage métallique pensé pour conjuguer sécurité, durabilité et esthétique.', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85', tag: 'Fabrication' },
  { title: 'Identité de marque', category: 'Studio', description: 'Un langage visuel cohérent pour rendre une marque reconnaissable.', image: 'https://images.unsplash.com/photo-1634942536790-2534db7a6c3d?auto=format&fit=crop&w=1200&q=85', tag: 'Branding' },
  { title: 'Campagne publicitaire', category: 'Studio', description: 'Des supports graphiques conçus pour attirer l’attention et transmettre un message.', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85', tag: 'Communication' },
  { title: 'Interface web', category: 'Digital', description: 'Une expérience numérique claire, rapide et adaptée aux usages modernes.', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=85', tag: 'Web' },
  { title: 'Application mobile', category: 'Digital', description: 'Des outils mobiles utiles, accessibles et pensés autour de leurs utilisateurs.', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85', tag: 'Mobile' }
]

export const services = [
  { number: '01', name: 'NOUMU Métallerie', line: 'La matière prend forme.', description: 'Nous concevons et réalisons des ouvrages métalliques qui associent solidité, précision et finition.', items: ['Charpentes et structures métalliques', 'Clôtures et portails', 'Vérandas et pergolas', 'Grilles antivol et protections', 'Abris et parkings métalliques', 'Fabrication sur mesure'], image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=90', className: 'metal' },
  { number: '02', name: 'NOUMU Studio', line: 'Les idées deviennent visibles.', description: 'Nous construisons des univers visuels qui donnent une personnalité forte aux marques et aux projets.', items: ['Création de logos', 'Identité visuelle', 'Affiches et flyers publicitaires', 'Brochures et supports imprimés', 'Communication audiovisuelle', 'Création de contenus'], image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=90', className: 'studio' },
  { number: '03', name: 'NOUMU Digital', line: 'La technologie devient utile.', description: 'Nous transformons les besoins en produits numériques pratiques, performants et évolutifs.', items: ['Développement de logiciels', 'Sites web professionnels', 'Applications Android et mobiles', 'Plateformes web', 'Design UI/UX', 'Automatisation et outils métier'], image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90', className: 'digital' }
]
