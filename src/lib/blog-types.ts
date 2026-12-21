export type BlogSection = { heading: string; paragraphs: string[] };
export type BlogArticle = {
  slug: string;
  category: string;
  title: string;
  description: string;
  intro: string;
  sections: BlogSection[];
  related: string[];
};
