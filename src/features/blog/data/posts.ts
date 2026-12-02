import type { Post } from "@/features/blog/types";

/** Sample articles: have a dentist review all health content before publishing. */
export const posts: Post[] = [
  {
    slug: "how-to-brush-well",
    title: "How to brush your teeth well",
    excerpt: "Simple habits that protect teeth and gums.",
    publishedAt: "2026-11-20",
    paragraphs: [
      "Brush twice a day for about two minutes with a fluoride toothpaste.",
      "Use a soft brush and gentle pressure, and reach the gum line, the inner surfaces and the chewing surfaces.",
      "Clean between your teeth once a day with floss or interdental brushes.",
    ],
  },
  {
    slug: "your-childs-first-visit",
    title: "Preparing for your child's first dental visit",
    excerpt: "Help your child arrive curious and relaxed.",
    publishedAt: "2026-11-06",
    paragraphs: [
      "A first visit is commonly advised by the first birthday or soon after the first tooth appears.",
      "Describe the visit in simple, positive words and bring a list of any questions you have.",
    ],
  },
];
