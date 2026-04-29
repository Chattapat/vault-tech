import type { StructureResolver } from 'sanity/structure'

/**
 * Custom desk structure for the Vault-tech Studio.
 * Mirrors how editors think about content rather than the raw schema list.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Vault-tech')
    .items([
      S.listItem()
        .title('Content')
        .child(
          S.list()
            .title('Content')
            .items([
              S.documentTypeListItem('post').title('Posts'),
              S.documentTypeListItem('page').title('Pages'),
              S.documentTypeListItem('author').title('Authors'),
            ]),
        ),

      S.listItem()
        .title('Taxonomy')
        .child(
          S.list()
            .title('Taxonomy')
            .items([
              S.documentTypeListItem('category').title('Categories'),
              S.documentTypeListItem('tag').title('Tags'),
            ]),
        ),

      S.listItem()
        .title('Pixel library')
        .child(
          S.list()
            .title('Pixel library')
            .items([
              S.listItem()
                .title('Mascots')
                .child(
                  S.documentTypeList('pixelAsset')
                    .title('Mascots')
                    .apiVersion('2025-02-19')
                    .filter('_type == "pixelAsset" && category == "mascot"'),
                ),
              S.listItem()
                .title('Icons')
                .child(
                  S.documentTypeList('pixelAsset')
                    .title('Icons')
                    .apiVersion('2025-02-19')
                    .filter('_type == "pixelAsset" && category == "icon"'),
                ),
              S.listItem()
                .title('Heroes')
                .child(
                  S.documentTypeList('pixelAsset')
                    .title('Heroes')
                    .apiVersion('2025-02-19')
                    .filter('_type == "pixelAsset" && category == "hero"'),
                ),
              S.listItem()
                .title('Dividers')
                .child(
                  S.documentTypeList('pixelAsset')
                    .title('Dividers')
                    .apiVersion('2025-02-19')
                    .filter('_type == "pixelAsset" && category == "divider"'),
                ),
              S.listItem()
                .title('UI')
                .child(
                  S.documentTypeList('pixelAsset')
                    .title('UI')
                    .apiVersion('2025-02-19')
                    .filter('_type == "pixelAsset" && category == "ui"'),
                ),
              S.divider(),
              S.documentTypeListItem('pixelAsset').title('All pixel assets'),
            ]),
        ),

      S.divider(),

      // Singleton — site settings
      S.listItem()
        .title('Site settings')
        .child(
          S.editor()
            .id('siteSettings')
            .schemaType('siteSettings')
            .documentId('siteSettings'),
        ),
    ])
