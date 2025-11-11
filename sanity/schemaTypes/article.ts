export default {
  name: 'article',
  title: 'Article',
  type: 'document',
  icon: () => '📝',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Article title (50-60 characters for SEO)',
      validation: Rule => Rule.required().min(10).max(100)
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL-friendly version (e.g., 10-corner-shelves-save-space)',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: input => input
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w\-]+/g, '')
          .slice(0, 96)
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
      description: 'Select which category this article belongs to',
      validation: Rule => Rule.required()
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'Short summary for preview cards (150-160 characters)',
      rows: 3,
      validation: Rule => Rule.required().min(50).max(300)
    },
    {
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'image',
      description: 'Main article image (recommended: 1200x800px)',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: Rule => Rule.required()
        }
      ],
      validation: Rule => Rule.required()
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'author' }],
      validation: Rule => Rule.required()
    },
    {
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      description: 'When this article was published',
      validation: Rule => Rule.required()
    },
    {
      name: 'readTime',
      title: 'Read Time (minutes)',
      type: 'number',
      description: 'Estimated reading time in minutes',
      validation: Rule => Rule.required().integer().min(1).max(60)
    },
    {
      name: 'introduction',
      title: 'Introduction',
      type: 'text',
      description: 'Opening paragraph(s) of the article',
      rows: 5,
      validation: Rule => Rule.required().min(100).max(1000)
    },
    {
      name: 'items',
      title: 'Listicle Items',
      type: 'array',
      of: [{ type: 'listicleItem' }],
      description: 'The main content items (e.g., 10 corner shelves)',
      validation: Rule => Rule.required().min(5).max(100)
    },
    {
      name: 'conclusion',
      title: 'Conclusion',
      type: 'text',
      description: 'Closing thoughts and summary',
      rows: 4,
      validation: Rule => Rule.required().min(100).max(800)
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'SEO tags and keywords',
      options: {
        layout: 'tags'
      },
      validation: Rule => Rule.required().min(3).max(10)
    },
    {
      name: 'featured',
      title: 'Featured Article',
      type: 'boolean',
      description: 'Show in featured section?',
      initialValue: false
    },
    {
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'Custom title for search engines (leave empty to use title)',
      validation: Rule => Rule.max(60)
    },
    {
      name: 'seoDescription',
      title: 'SEO Meta Description',
      type: 'text',
      description: 'Custom description for search engines (leave empty to use excerpt)',
      rows: 2,
      validation: Rule => Rule.max(160)
    },
    {
      name: 'views',
      title: 'Views',
      type: 'number',
      description: 'Number of times this article has been viewed',
      readOnly: true,
      initialValue: 0
    },
    {
      name: 'likes',
      title: 'Likes',
      type: 'number',
      description: 'Number of likes',
      readOnly: true,
      initialValue: 0
    },
    {
      name: 'saves',
      title: 'Saves',
      type: 'number',
      description: 'Number of saves/bookmarks',
      readOnly: true,
      initialValue: 0
    }
  ],
  orderings: [
    {
      title: 'Published Date, New',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    },
    {
      title: 'Published Date, Old',
      name: 'publishedAtAsc',
      by: [{ field: 'publishedAt', direction: 'asc' }]
    },
    {
      title: 'Views, High to Low',
      name: 'viewsDesc',
      by: [{ field: 'views', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category.title',
      media: 'featuredImage',
      author: 'author.name'
    },
    prepare(selection) {
      const { title, subtitle, media, author } = selection
      return {
        title: title,
        subtitle: `${subtitle} • by ${author}`,
        media: media
      }
    }
  }
}