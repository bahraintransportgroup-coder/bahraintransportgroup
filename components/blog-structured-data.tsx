interface Props {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}

export function BlogStructuredData({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName = 'Bahrain Transport Group Editorial Team',
}: Props) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      '@type': 'Organization',
      name: authorName,
      url: 'https://bahraintransportgroup.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Bahrain Transport Group',
      url: 'https://bahraintransportgroup.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://bahraintransportgroup.com/favicon.svg',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  const isArabic = url.includes('/ar/');
  const root = `https://bahraintransportgroup.com${isArabic ? '/ar' : ''}`;
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isArabic ? 'الرئيسية' : 'Home', item: `${root}/` },
      { '@type': 'ListItem', position: 2, name: isArabic ? 'المدونة' : 'Blog', item: `${root}/blog/` },
      { '@type': 'ListItem', position: 3, name: title },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, breadcrumbs]) }}
    />
  );
}
