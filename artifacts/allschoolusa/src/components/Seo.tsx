import { Helmet } from "react-helmet-async";

interface SeoProps {
  title: string;
  description?: string;
}

export function Seo({ title, description = "AllSchoolUSA is your trusted partner in global education and immigration, helping students from around the world gain admission and secure visas." }: SeoProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
