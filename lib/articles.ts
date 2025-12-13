export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  content: string;
  image?: string;
}

export const articles: Article[] = [
  {
    id: 1,
    slug: "miracle-tree-moringa",
    title: "The Miracle Tree: Why Moringa is a Superfood for Skin",
    excerpt:
      "Discover the ancient secrets of Moringa Oleifera and how its rich antioxidant profile can transform your skincare routine.",
    date: "Oct 12, 2024",
    category: "Ingredients",
    readTime: "5 min read",
    image: "/assets/moringa-oil.png",
    content: `
      <p>Moringa Oleifera, often referred to as the "Miracle Tree," has been used for centuries in traditional medicine for its remarkable healing properties. But did you know it's also a powerhouse for your skin?</p>
      
      <h3>Rich in Antioxidants</h3>
      <p>Moringa oil is packed with antioxidants, including Vitamin C, beta-carotene, and chlorogenic acid. These compounds help fight free radicals, which are unstable molecules that damage skin cells and accelerate aging. By neutralizing these free radicals, Moringa oil helps keep your skin looking youthful and radiant.</p>

      <h3>Deep Hydration</h3>
      <p>One of the unique benefits of Moringa oil is its ability to penetrate deep into the skin. Its high oleic acid content makes it an excellent moisturizer, especially for dry and mature skin. It mimics the skin's natural oils, ensuring long-lasting hydration without clogging pores.</p>

      <h3>Soothing Inflammation</h3>
      <p>Moringa has potent anti-inflammatory properties. It can help soothe irritated skin, reduce redness, and calm conditions like eczema and psoriasis. Its antiseptic qualities also make it beneficial for treating minor cuts and abrasions.</p>

      <h3>How to Incorporate It</h3>
      <p>At Veridian, we use cold-pressed organic Moringa oil in our signature face oil. Apply a few drops after cleansing and toning to seal in moisture and give your skin a healthy glow.</p>
    `,
  },
  {
    id: 2,
    slug: "morning-routine-glowing-skin",
    title: "Morning Routine for Glowing, Hydrated Skin",
    excerpt:
      "A step-by-step guide to starting your day right, featuring our signature facial mist and serum combo.",
    date: "Sep 28, 2024",
    category: "Rituals",
    readTime: "4 min read",
    image: "/assets/moringa-facial-mist.png",
    content: `
      <p>How you start your morning sets the tone for the rest of the day. A consistent skincare ritual not only benefits your skin but also provides a moment of mindfulness before the rush begins.</p>

      <h3>Step 1: Gentle Cleanse</h3>
      <p>Start by splashing your face with lukewarm water. If you have oily skin, use a gentle cleanser. For dry types, water alone is often enough to remove the night's impurities without stripping natural oils.</p>

      <h3>Step 2: Hydrate with Mist</h3>
      <p>Generously spritz our <strong>Moringa Facial Mist</strong>. This wakes up your skin and provides a hydration base for the products to follow. The scent of cucumber and green tea is also incredibly refreshing!</p>

      <h3>Step 3: Treat with Serum</h3>
      <p>While your skin is still damp, apply a Vitamin C or Hyaluronic Acid serum. Damp skin absorbs active ingredients better, maximizing their effectiveness.</p>

      <h3>Step 4: Lock it in</h3>
      <p>Finish with a moisturizer and, crucially, SPF. Even on cloudy days, UV rays can damage your skin.</p>

      <p>Taking these five minutes for yourself can make a world of difference in how you look and feel throughout the day.</p>
    `,
  },
  {
    id: 3,
    slug: "sustainability-farm-to-bottle",
    title: "Sustainability: From Farm to Bottle",
    excerpt:
      "We take you behind the scenes to show how we ethically source our ingredients and support local farming communities.",
    date: "Sep 15, 2024",
    category: "Impact",
    readTime: "6 min read",
    image: "/assets/moringa-fields.png",
    content: `
      <p>At Veridian, sustainability isn't just a buzzword; it's the core of our business model. We believe that beauty shouldn't come at the cost of the planet or its people.</p>

      <h3>Ethical Sourcing</h3>
      <p>We source our Moringa directly from smallholder farmers in Ghana and India. By cutting out middlemen, we ensure that farmers receive fair wages that allow them to invest in their communities and families.</p>

      <h3>Regenerative Farming</h3>
      <p>Our partners practice regenerative agriculture. This means they farm in a way that improves soil health, increases biodiversity, and captures carbon. Moringa trees are drought-resistant and fast-growing, making them an ideal crop for a changing climate.</p>

      <h3>Eco-Friendly Packaging</h3>
      <p>We are committed to reducing plastic waste. Our bottles are made from glass and are fully recyclable. Our outer packaging is made from post-consumer recycled paper and printed with vegetable-based inks.</p>

      <p>Every purchase you make supports this cycle of good, from the soil to your skin.</p>
    `,
  },
  {
    id: 4,
    slug: "facial-oils-vs-serums",
    title: "Understanding Facial Oils vs. Serums",
    excerpt:
      "Confused about the difference? We break down when and how to use oils and serums for maximum benefit.",
    date: "Aug 30, 2024",
    category: "Education",
    readTime: "3 min read",
    image: "/assets/skincare-setup.png",
    content: `
      <p>Walk down any skincare aisle, and you'll be bombarded with serums, oils, essences, and ampoules. It can be confusing to know what you actually need.</p>

      <h3>Serums: The Heavy Lifters</h3>
      <p>Serums are typically water-based and contain a high concentration of active ingredients like vitamins, peptides, and acids. Their molecules are small, allowing them to penetrate deep into the skin to target specific concerns like wrinkles, pigmentation, or dehydration.</p>

      <h3>Facial Oils: The Protectors</h3>
      <p>Facial oils, like our Moringa Oil, have larger molecules. They primarily work on the surface to repair and strengthen the skin barrier. Their main job is to seal in moisture and prevent it from evaporating (transepidermal water loss).</p>

      <h3>The Correct Order</h3>
      <p>Think "thinnest to thickest." Since serums are lighter, they go on first. Oils are heavier and occulsive, so they should be applied last (or mixed into your moisturizer) to lock everything in.</p>

      <p>Using both in your routine ensures you get the deep treatment of a serum with the protective nourishment of an oil.</p>
    `,
  },
];
