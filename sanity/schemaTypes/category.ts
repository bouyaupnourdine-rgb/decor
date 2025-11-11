export default {
  name: 'category',
  title: 'Category',
  type: 'document',
  icon: () => '📁',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Category name (e.g., Living Room, Bedroom)',
      validation: Rule => Rule.required().min(2).max(60)
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL-friendly version (e.g., living-room)',
      options: {
        source: 'title',
        maxLength: 96,
        slugify: input => input
          .toLowerCase()
          .replace(/\s+/g, '-')
          .slice(0, 96)
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'SEO-friendly description of the category (150-160 characters)',
      rows: 3,
      validation: Rule => Rule.required().min(50).max(300)
    },
    {
      name: 'image',
      title: 'Category Image',
      type: 'image',
      description: 'Main category image (recommended: 1200x800px)',
      options: {
        hotspot: true
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the image for SEO and accessibility',
          validation: Rule => Rule.required()
        }
      ],
      validation: Rule => Rule.required()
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
      description: 'Custom description for search engines (leave empty to use description)',
      rows: 2,
      validation: Rule => Rule.max(160)
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which categories appear (lower numbers first)',
      validation: Rule => Rule.integer().min(0)
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
      media: 'image'
    }
  }
}