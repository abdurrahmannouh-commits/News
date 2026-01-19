import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Article = {
  id: string;
  title: string;
  author: string;
  publication: string;
  date: string;
  category: string;
  categorySlug: string;
  estimatedReadingTime: number; // in minutes
  snippet: string;
  content: string;
  image: ImagePlaceholder;
};

export type Category = {
  name: string;
  slug: string;
};

export const categories: Category[] = [
  { name: 'Technology', slug: 'technology' },
  { name: 'Business', slug: 'business' },
  { name: 'Science', slug: 'science' },
  { name: 'Culture', slug: 'culture' },
  { name: 'World News', slug: 'world-news' },
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'The Quantum Leap in Computing',
    author: 'Dr. Evelyn Reed',
    publication: 'Tech Horizon',
    date: '2026-10-22',
    category: 'Technology',
    categorySlug: 'technology',
    estimatedReadingTime: 8,
    snippet:
      'Quantum computers are poised to revolutionize industries by solving problems currently intractable for classical computers. This article explores the latest breakthroughs.',
    content: `Quantum computing represents a fundamental shift in computation. Unlike classical computers that use bits to represent information as either a 0 or a 1, quantum computers use qubits. A qubit can represent a 0, a 1, or both simultaneously, a state known as superposition. This, combined with another quantum phenomenon called entanglement, allows quantum computers to perform complex calculations at speeds unimaginable for their classical counterparts.

The implications are vast. In medicine, quantum computers could simulate molecular interactions, leading to the rapid discovery of new drugs and therapies. For finance, they could optimize investment strategies and create unbreakable encryption methods. Materials science could see the design of novel materials with extraordinary properties.

However, the path to a fully functional, fault-tolerant quantum computer is fraught with challenges. Qubits are notoriously fragile and susceptible to environmental "noise," which can corrupt calculations. Scientists and engineers are working on sophisticated error-correction codes and improving the physical hardware to overcome these hurdles.

Recent advancements from leading research institutions and tech giants have shown promising results. Processors with increasing qubit counts and improved coherence times are being unveiled regularly. While a consumer-grade quantum computer is still decades away, specialized quantum machines are already being used to tackle specific, complex problems, heralding a new era of technological advancement. The journey is long, but the quantum leap has begun.`,
    image: PlaceHolderImages[0],
  },
  {
    id: '2',
    title: 'The Future of Decentralized Finance',
    author: 'John Atherton',
    publication: 'Crypto & Chain',
    date: '2026-10-21',
    category: 'Business',
    categorySlug: 'business',
    estimatedReadingTime: 4,
    snippet:
      'Decentralized Finance (DeFi) is reshaping the financial landscape. Is it a fleeting trend or the foundation of a new economic paradigm?',
    content: `Decentralized Finance, or DeFi, aims to build a new financial system that is open, transparent, and accessible to everyone. Built on blockchain technology, DeFi platforms allow users to lend, borrow, trade, and earn interest on their assets without relying on traditional intermediaries like banks.

The core appeal of DeFi is its "permissionless" nature. Anyone with an internet connection and a compatible crypto wallet can access these services. Smart contracts—self-executing contracts with the terms of the agreement directly written into code—automate the processes, reducing costs and increasing efficiency.

Despite its potential, DeFi is not without risks. The space is still nascent and has been targeted by hackers, leading to significant losses. The regulatory landscape is also uncertain, with governments worldwide grappling with how to approach this new technology. Volatility remains a major concern for mainstream adoption. However, advocates believe these are growing pains for a technology that could democratize finance and create a more equitable global economy.`,
    image: PlaceHolderImages[1],
  },
  {
    id: '3',
    title: 'Mapping the Brain: A New Frontier',
    author: 'Aria Chen',
    publication: 'Scientific Discoveries',
    date: '2026-10-20',
    category: 'Science',
    categorySlug: 'science',
    estimatedReadingTime: 12,
    snippet:
      'Neuroscientists are making unprecedented strides in mapping the human brain, promising new treatments for neurological disorders and a deeper understanding of consciousness itself.',
    content: `The human brain, with its estimated 86 billion neurons and trillions of connections, is the most complex structure known to science. For centuries, its inner workings were largely a mystery. Today, a convergence of technologies is allowing us to map it in stunning detail.

Techniques like functional magnetic resonance imaging (fMRI), diffusion tensor imaging (DTI), and advanced microscopy are creating intricate "connectomes"—comprehensive maps of neural connections. These maps are revealing how different brain regions communicate and form functional networks.

This research has profound implications for medicine. By understanding the neural circuits underlying conditions like Alzheimer's, Parkinson's, and depression, scientists hope to develop targeted therapies. Brain-computer interfaces (BCIs), which translate neural activity into commands for external devices, are already helping patients with paralysis regain movement and communication.

Beyond medicine, the quest to map the brain touches on fundamental questions about what it means to be human. How does this intricate network of cells give rise to thoughts, emotions, and consciousness? While we are still in the early stages of this grand endeavor, each new discovery brings us closer to unraveling the ultimate puzzle of the mind. The data being generated is immense, requiring supercomputers and AI to analyze. International collaborations are pooling resources and knowledge, accelerating the pace of discovery in this exciting new frontier.`,
    image: PlaceHolderImages[2],
  },
  {
    id: '4',
    title: 'The Renaissance of Analogue Culture',
    author: 'Sophia Benoit',
    publication: 'The Modern Aesthete',
    date: '2026-10-19',
    category: 'Culture',
    categorySlug: 'culture',
    estimatedReadingTime: 6,
    snippet:
      'In a world saturated by digital, a growing movement is finding beauty and meaning in the tangible. From vinyl records to film photography, analogue is back.',
    content: `In an age of endless streams and ephemeral digital content, a counter-movement is gaining momentum. People are increasingly turning to analogue technologies for a more tactile and intentional experience. The crackle of a vinyl record, the deliberate process of shooting on film, the feel of a physical book—these experiences offer a respite from the frictionless, and often soulless, digital world.

This isn't just about nostalgia. For many, it's a conscious choice to slow down and engage more deeply with media. The limitations of analogue formats—the finite number of exposures on a film roll, the need to flip a record—encourage a more mindful consumption. It's a rejection of the "infinite scroll" and the attention economy that drives it.

The market has responded. Vinyl sales have been growing for over a decade, independent bookstores are thriving, and film photography is seeing a resurgence among a new generation. This "analogue renaissance" suggests a growing desire for authenticity and permanence in a world that often feels transient. It's a reminder that sometimes, the old ways offer a value that technology can't replicate.`,
    image: PlaceHolderImages[3],
  },
  {
    id: '5',
    title: 'Global Supply Chains in Flux',
    author: 'Kenji Tanaka',
    publication: 'Economic Review',
    date: '2026-10-18',
    category: 'World News',
    categorySlug: 'world-news',
    estimatedReadingTime: 3,
    snippet:
      'Recent geopolitical shifts and a push for resilience are forcing a dramatic rethinking of the global supply chains that underpin modern commerce.',
    content: `For decades, the mantra of global commerce was efficiency above all else. This led to complex, far-flung supply chains optimized for "just-in-time" manufacturing. Recent events, however, have exposed the fragility of this system.

Geopolitical tensions, trade disputes, and a renewed focus on national security are compelling companies and countries to prioritize resilience over pure efficiency. This has sparked a move towards "nearshoring" and "friend-shoring"—relocating production to countries that are geographically or politically closer.

The transition is complex and costly. It involves building new factories, training workforces, and establishing new logistics networks. While this may lead to higher consumer prices in the short term, the goal is to create more stable and predictable supply chains that are less vulnerable to disruption. This shift marks a significant unwinding of the globalization that has defined the world economy for the past thirty years.`,
    image: PlaceHolderImages[4],
  },
  {
    id: '6',
    title: 'AI in Artistic Creation',
    author: 'Alex Devereaux',
    publication: 'Art & Code',
    date: '2026-10-17',
    category: 'Technology',
    categorySlug: 'technology',
    estimatedReadingTime: 7,
    snippet: 'Generative AI is no longer just a tool for artists, but a creative partner. How is this collaboration changing the nature of art?',
    content: `The intersection of artificial intelligence and art has evolved from a novelty to a burgeoning creative field. Generative models can now produce stunning visuals, compose music, and write prose, raising profound questions about the nature of creativity and authorship. Is the artist the one who conceives the prompt, or is the AI a co-creator?

Artists are using these tools not as replacements, but as collaborators. An AI can generate thousands of variations on a theme, providing a rich source of inspiration that a human might never have conceived. It can blend styles, create impossible geometries, and render textures with inhuman precision. This allows artists to explore new aesthetic territories and push the boundaries of their own imagination.

The art world is taking notice. AI-generated artworks are being exhibited in galleries and sold at major auction houses. Critics and curators are debating how to evaluate this new form of creation. Does the technical skill lie in the artist's ability to craft the perfect prompt and curate the output? Or does the conceptual framework behind the work hold the most importance? As these tools become more sophisticated and accessible, they are set to have a lasting and transformative impact on the entire creative landscape.`,
    image: PlaceHolderImages[5],
  },
];

export const getArticleById = (id: string) => articles.find(article => article.id === id);
export const getArticlesByCategory = (slug: string) => articles.filter(article => article.categorySlug === slug);
