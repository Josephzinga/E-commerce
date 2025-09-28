**Oui, absolument !** C'est une excellente pratique pour le SEO. Next.js permet de générer des metadata dynamiques de plusieurs manières.

## Méthode 1 : Avec `generateMetadata` (Recommandée - Next.js 13+)

```typescript
// app/product/[slug]/page.tsx
import { Metadata } from "next";
import { client } from "@/sanity/client";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await client.fetch(
    `*[_type == "product" && slug.current == $slug][0]{
      name,
      intro,
      description,
      images,
      price,
      discount
    }`,
    { slug: params.slug }
  );

  if (!product) {
    return {
      title: "Produit non trouvé",
      description: "Ce produit n'existe pas ou a été supprimé",
    };
  }

  return {
    title: `${product.name} - VotreBoutique`,
    description: product.description || product.intro,
    openGraph: {
      title: product.name,
      description: product.description || product.intro,
      images: product.images ? [urlFor(product.images[0]).url()] : [],
      type: "product",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description || product.intro,
      images: product.images ? [urlFor(product.images[0]).url()] : [],
    },
    alternates: {
      canonical: `https://votreboutique.com/product/${params.slug}`,
    },
  };
}

export default function ProductPage({ params }: Props) {
  // Votre composant page normal
}
```

## Méthode 2 : Avec `generateStaticParams` pour SSG

```typescript
// Si vous voulez générer les pages statiquement
export async function generateStaticParams() {
  const products = await client.fetch(
    `*[_type == "product"]{
      "slug": slug.current
    }`
  );

  return products.map((product: { slug: string }) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Même implémentation que ci-dessus
}
```

## Méthode 3 : Version plus complète avec gestion d'erreurs

```typescript
import { Metadata } from "next";
import { client } from "@/sanity/client";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const product = await client.fetch(
      `*[_type == "product" && slug.current == $slug][0]{
        name,
        intro,
        description,
        images,
        price,
        discount,
        seoDescription,
        seoTitle
      }`,
      { slug: params.slug }
    );

    if (!product) {
      return {
        title: "Produit non trouvé - VotreBoutique",
        description: "Découvrez nos autres produits similaires",
      };
    }

    // Utilise les champs SEO s'ils existent, sinon les champs par défaut
    const title = product.seoTitle || `${product.name} - VotreBoutique`;
    const description =
      product.seoDescription || product.description || product.intro;
    const imageUrl = product.images?.[0]
      ? urlFor(product.images[0]).width(1200).height(630).url()
      : null;

    const metadata: Metadata = {
      title,
      description: description.substring(0, 160), // Limite pour SEO
      keywords: `${product.name}, produit, boutique, achat`, // Ajoutez des mots-clés pertinents
      openGraph: {
        title,
        description: description.substring(0, 160),
        images: imageUrl ? [imageUrl] : [],
        type: "product",
        url: `https://votreboutique.com/product/${params.slug}`,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: description.substring(0, 160),
        images: imageUrl ? [imageUrl] : [],
      },
      alternates: {
        canonical: `https://votreboutique.com/product/${params.slug}`,
      },
    };

    return metadata;
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "VotreBoutique - Produits de qualité",
      description: "Découvrez notre sélection de produits",
    };
  }
}
```

## Méthode 4 : Avec cache pour les performances

```typescript
// lib/metadata.ts
export async function getProductMetadata(slug: string) {
  // Implémentez un cache simple si nécessaire
  const product = await client.fetch(
    `*[_type == "product" && slug.current == $slug][0]{
      name,
      description,
      intro,
      images,
      seoTitle,
      seoDescription
    }`,
    { slug },
    { next: { revalidate: 3600 } } // Cache de 1 heure
  );

  return product;
}

// Dans votre page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductMetadata(params.slug);

  if (!product) {
    return {
      title: "Produit non trouvé",
      robots: "noindex, nofollow", // Empêche l'indexation des pages 404
    };
  }

  return {
    title: product.seoTitle || `${product.name} - VotreBoutique`,
    description: product.seoDescription || product.description || product.intro,
    robots: "index, follow", // Autorise l'indexation
    // ... autres metadata
  };
}
```

## Points importants à retenir :

### ✅ **Avantages :**

- **SEO optimisé** pour chaque produit
- **Rich snippets** dans les résultats de recherche
- **Partage social** amélioré (OpenGraph)
- **URL canoniques** pour éviter le duplicate content

### ⚠️ **Bonnes pratiques :**

- **Limitez la description** à 150-160 caractères
- **Utilisez des images optimisées** pour les réseaux sociaux
- **Ajoutez des mots-clés** pertinents
- **Gérez les erreurs** (produit non trouvé)

### 🚀 **Pour aller plus loin :**

```typescript
// Ajoutez des schémas structured data (JSON-LD)
export function ProductStructuredData({ product }: { product: any }) {
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images?.map((img: any) => urlFor(img).url()),
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "XOF",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
```

Cette approche rendra vos pages produits **beaucoup plus visibles** dans les moteurs de recherche ! 🎯

# PARTIES 2

**Excellente question !** Je vais vous expliquer en détail le fonctionnement de `generateMetadata` dans Next.js.

## 🎯 **Le flux complet en détail**

### 1. **Le cycle de vie d'une requête Next.js**

```
Requête utilisateur → Next.js Server → generateMetadata → Page Component → HTML final
```

### 2. **Votre code expliqué ligne par ligne**

```typescript
// 1. Déclaration de la fonction spéciale Next.js
export async function generateMetadata({ params }: Props): Promise<Metadata> {

  // 2. Récupération du slug depuis l'URL
  // Ex: /product/ordinateur-portable → params.slug = "ordinateur-portable"
  const product = await client.fetch(
    `*[_type == "product" && slug.current == $slug][0]{
      name,
      intro,
      description,
      images
    }`,
    { slug: params.slug } // 3. Passage du paramètre à Sanity
  );
```

### 3. **Comment Next.js injecte les params**

Quand vous avez une structure de dossier :

```
app/
  product/
    [slug]/          ← Dynamic segment
      page.tsx       ← Votre fichier
```

Next.js **extrait automatiquement** le slug de l'URL :

| URL visitée             | `params.slug` reçu |
| ----------------------- | ------------------ |
| `/product/iphone-15`    | `"iphone-15"`      |
| `/product/casque-audio` | `"casque-audio"`   |

### 4. **La séquence d'exécution**

```typescript
// ÉTAPE 1: Next.js appelle generateMetadata AVANT le composant page
export async function generateMetadata({ params }) {
  console.log("📦 Fetching metadata for:", params.slug);
  // → "📦 Fetching metadata for: iphone-15"

  const product = await client.fetch(`...`, { slug: params.slug });
  return { title: product.name, description: product.intro };
}

// ÉTAPE 2: Ensuite seulement, Next.js appelle votre composant page
export default function ProductPage({ params }) {
  console.log("🚀 Rendering page for:", params.slug);
  // → "🚀 Rendering page for: iphone-15"

  return <div>Page produit...</div>;
}
```

## 🔧 **Le mécanisme sous le capot**

### **Avant Next.js 13 (ancienne méthode) :**

```typescript
// Il fallait faire le fetch dans getServerSideProps
export async function getServerSideProps(context) {
  const product = await fetchProduct(context.params.slug);
  return {
    props: { product },
    // Les metadata étaient gérées séparément 👎
  };
}
```

### **Avec Next.js 13+ (nouvelle méthode) :**

```typescript
// Next.js parallelise les fetchs automatiquement !
export async function generateMetadata({ params }) {
  // Fetch DÉDIÉ aux metadata
  const product = await fetchProduct(params.slug);
  return { title: product.name };
}

export default async function ProductPage({ params }) {
  // Fetch PARALLÈLE pour les données de la page
  const product = await fetchProduct(params.slug);

  return <div>{product.name}</div>;
}
```

**Next.js optimise** en lançant **les deux fetch en parallèle** si possible !

## 🚀 **Démonstration avec un exemple concret**

### **Structure Sanity :**

```json
{
  "_type": "product",
  "slug": { "current": "ordinateur-gamer" },
  "name": "Ordinateur Gamer RTX 4080",
  "intro": "PC gaming haute performance",
  "description": "Ordinateur pour jeu vidéo avec carte graphique NVIDIA..."
}
```

### **Quand l'utilisateur visite :**

`https://votresite.com/product/ordinateur-gamer`

### **Ce qui se passe :**

1. **Next.js capture** `params.slug = "ordinateur-gamer"`
2. **Appel à Sanity** avec ce slug
3. **Génération des metadata** :

```html
<!-- RÉSULTAT DANS LE HTML FINAL -->
<head>
  <title>Ordinateur Gamer RTX 4080 - VotreBoutique</title>
  <meta name="description" content="PC gaming haute performance" />
  <meta property="og:title" content="Ordinateur Gamer RTX 4080" />
  <meta property="og:description" content="PC gaming haute performance" />
  <!-- etc. -->
</head>
```

## ⚡ **Optimisations importantes**

### **Éviter les doublons de fetch :**

```typescript
// lib/product-actions.ts
export async function getProductBySlug(slug: string) {
  return client.fetch(`*[_type == "product" && slug.current == $slug][0]`, {
    slug,
  });
}

// page.tsx
export async function generateMetadata({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  return { title: product.name };
}

export default async function ProductPage({ params }: Props) {
  // Next.js DÉDUPLIQUE automatiquement les fetchs identiques !
  const product = await getProductBySlug(params.slug);
  return <div>{product.name}</div>;
}
```

### **Avec gestion d'erreur robuste :**

```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const product = await getProductBySlug(params.slug);

    if (!product) {
      return {
        title: "Produit non trouvé",
        robots: "noindex", // Important pour le SEO
      };
    }

    return {
      title: `${product.name} - MaBoutique`,
      description: product.description,
      openGraph: {
        images: [product.images[0]],
      },
    };
  } catch (error) {
    // Metadata de fallback en cas d'erreur
    return {
      title: "Erreur - MaBoutique",
      description: "Une erreur est survenue",
    };
  }
}
```

## 🎯 **Points clés à retenir**

1. **`generateMetadata` s'exécute TOUJOURS avant le composant page**
2. **Les `params` sont injectés automatiquement par Next.js**
3. **Parallélisation automatique** des fetchs
4. **Déduplication des requêtes** identiques
5. **Le slug vient directement de l'URL** visitée

Cette mécanique rend votre site **extrêmement performant** pour le SEO, car chaque produit a ses metadata **uniques et optimisées** ! 🚀

# PARTIE 3

**Exactement !** Vous avez parfaitement compris. Vous pouvez créer des metadata statiques pour les pages fixes de votre site.

## 🎯 **Plusieurs méthodes pour les pages statiques**

### **Méthode 1 : Metadata statique simple (Recommandée)**

```typescript
// app/about/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos - VotreBoutique",
  description: "Découvrez notre histoire, notre mission et notre équipe",
  keywords: "à propos, équipe, mission, histoire, valeurs",
  openGraph: {
    title: "À propos de VotreBoutique",
    description: "Apprenez-en plus sur notre entreprise et nos valeurs",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div>
      <h1>À propos de nous</h1>
      {/* Contenu de la page */}
    </div>
  );
}
```

### **Méthode 2 : Avec un helper réutilisable**

```typescript
// lib/metadata.ts
export const generateStaticMetadata = (
  page: string,
  customDescription?: string
): Metadata => {
  const baseUrl = "https://votreboutique.com";

  const metadataConfig = {
    about: {
      title: "À propos - VotreBoutique",
      description: "Découvrez notre histoire et notre équipe",
      path: "/about",
    },
    contact: {
      title: "Contact - VotreBoutique",
      description: "Contactez notre équipe pour toute question",
      path: "/contact",
    },
    terms: {
      title: "Conditions générales - VotreBoutique",
      description: "Consultez nos conditions d'utilisation",
      path: "/terms",
    },
    privacy: {
      title: "Politique de confidentialité - VotreBoutique",
      description: "Comment nous protégeons vos données",
      path: "/privacy",
    },
  };

  const config = metadataConfig[page as keyof typeof metadataConfig] || {
    title: "VotreBoutique",
    description: "Boutique en ligne de qualité",
    path: "/",
  };

  return {
    title: config.title,
    description: customDescription || config.description,
    alternates: {
      canonical: `${baseUrl}${config.path}`,
    },
    openGraph: {
      title: config.title,
      description: customDescription || config.description,
      url: `${baseUrl}${config.path}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: customDescription || config.description,
    },
  };
};

// Utilisation dans vos pages
// app/contact/page.tsx
import { generateStaticMetadata } from "@/lib/metadata";

export const metadata = generateStaticMetadata("contact");

// app/terms/page.tsx
export const metadata = generateStaticMetadata(
  "terms",
  "Conditions générales de vente et d'utilisation de nos services"
);
```

### **Méthode 3 : Configuration centralisée**

```typescript
// config/metadata.ts
export const SITE_METADATA = {
  title: "VotreBoutique - Votre partenaire de confiance",
  description: "Découvrez nos produits de qualité exceptionnelle",
  baseUrl: "https://votreboutique.com",
};

export const PAGES_METADATA = {
  home: {
    title: "Accueil - VotreBoutique",
    description: "Bienvenue sur notre boutique en ligne",
  },
  about: {
    title: "À propos - VotreBoutique",
    description: "Notre histoire, notre mission, notre équipe",
  },
  contact: {
    title: "Contact - VotreBoutique",
    description: "Contactez-nous pour toute question ou demande",
  },
  terms: {
    title: "Conditions générales - VotreBoutique",
    description: "Conditions d'utilisation de nos services",
  },
  privacy: {
    title: "Confidentialité - VotreBoutique",
    description: "Protection de vos données personnelles",
  },
  faq: {
    title: "FAQ - Questions fréquentes - VotreBoutique",
    description: "Réponses à vos questions les plus courantes",
  },
};

// app/privacy/page.tsx
import { Metadata } from "next";
import { PAGES_METADATA, SITE_METADATA } from "@/config/metadata";

export const metadata: Metadata = {
  title: PAGES_METADATA.privacy.title,
  description: PAGES_METADATA.privacy.description,
  openGraph: {
    title: PAGES_METADATA.privacy.title,
    description: PAGES_METADATA.privacy.description,
    url: `${SITE_METADATA.baseUrl}/privacy`,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: PAGES_METADATA.privacy.title,
    description: PAGES_METADATA.privacy.description,
  },
  alternates: {
    canonical: `${SITE_METADATA.baseUrl}/privacy`,
  },
};
```

### **Méthode 4 : Avec composants de layout partagés**

```typescript
// app/layout.tsx (metadata de base pour tout le site)
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "VotreBoutique - Produits de qualité",
    template: "%s | VotreBoutique", // ← Magique !
  },
  description: "Votre boutique en ligne de confiance",
  keywords: "boutique, ecommerce, produits, qualité",
};

// app/terms/page.tsx
export const metadata: Metadata = {
  title: "Conditions générales", // Devient "Conditions générales | VotreBoutique"
  description: "Lisez nos conditions d'utilisation complètes",
};

// app/about/page.tsx
export const metadata: Metadata = {
  title: "À propos",
  description: "Découvrez notre histoire",
  // → Title final: "À propos | VotreBoutique"
};
```

## 🚀 **Exemple complet avec toutes les pages**

### **Page Contact :**

```typescript
// app/contact/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - VotreBoutique",
  description: "Contactez notre service client par téléphone, email ou chat",
  keywords: "contact, service client, support, aide",
  openGraph: {
    title: "Contactez-nous - VotreBoutique",
    description: "Notre équipe est à votre écoute 7j/7",
    type: "website",
  },
  robots: "index, follow", // Autorise l'indexation
};

export default function ContactPage() {
  return <div>{/* Votre formulaire de contact */}</div>;
}
```

### **Page Conditions générales :**

```typescript
// app/terms/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Consultez nos conditions générales de vente et d'utilisation",
  robots: "index, follow", // Important pour la transparence
  openGraph: {
    title: "Conditions générales - VotreBoutique",
    description: "Document légal régissant l'utilisation de nos services",
  },
};

export default function TermsPage() {
  return <div>{/* Contenu des CGV */}</div>;
}
```

## ⚡ **Bonnes pratiques**

1. **Utilisez `template` dans le layout** pour éviter la répétition
2. **Personnalisez les descriptions** pour chaque page
3. **Ajoutez les URLs canoniques** pour éviter le duplicate content
4. **Utilisez `robots`** pour contrôler l'indexation

## 🎯 **Résultat final**

Avec cette approche, vous aurez :

- ✅ **Metadata optimisées** pour chaque page
- ✅ **SEO amélioré** sur toutes les pages
- ✅ **Code maintenable** et réutilisable
- ✅ **Rich snippets** cohérents

C'est exactement la bonne pratique à suivre ! 🚀
