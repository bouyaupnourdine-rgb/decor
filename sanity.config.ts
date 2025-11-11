import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { schemaTypes } from './sanity/schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Wooden Home Decor',
  
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!, // Using environment variable
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  
  plugins: [
    deskTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Categories')
              .icon(() => '📁')
              .child(
                S.documentTypeList('category')
                  .title('Categories')
              ),
            S.divider(),
            S.listItem()
              .title('Articles')
              .icon(() => '📝')
              .child(
                S.documentTypeList('article')
                  .title('Articles')
                  .filter('_type == "article"')
                  .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
              ),
            S.divider(),
            S.listItem()
              .title('Authors')
              .icon(() => '👤')
              .child(
                S.documentTypeList('author')
                  .title('Authors')
              ),
          ])
    }),
  ],
  
  schema: {
    types: schemaTypes
  }
})