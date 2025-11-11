export default {
  name: 'listicleItem',
  title: 'Listicle Item',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Item Title',
      type: 'string',
      description: 'Title of this specific item (e.g., "Floating Corner Shelf with LED Lighting")',
      validation: Rule => Rule.required().min(10).max(100)
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Detailed description of the item',
      rows: 5,
      validation: Rule => Rule.required().min(100).max(1000)
    },
    {
      name: 'image',
      title: 'Item Image',
      type: 'image',
      description: 'Main image for this item (recommended: 1200x800px)',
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
      name: 'pros',
      title: 'Pros',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of advantages/benefits',
      validation: Rule => Rule.required().min(2).max(6)
    },
    {
      name: 'cons',
      title: 'Cons',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of disadvantages/limitations',
      validation: Rule => Rule.required().min(1).max(5)
    },
    {
      name: 'priceRange',
      title: 'Price Range',
      type: 'string',
      description: 'Price range (e.g., "$45 - $80")',
      validation: Rule => Rule.required()
    },
    {
      name: 'whereToFind',
      title: 'Where to Find',
      type: 'string',
      description: 'Where readers can purchase or find this item',
      validation: Rule => Rule.required()
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'priceRange',
      media: 'image'
    }
  }
}
