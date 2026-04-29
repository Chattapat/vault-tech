/**
 * GROQ queries for the public site.
 *
 * Conventions:
 * - Always project a stable shape that maps cleanly to lib/types.ts.
 * - Filter `!(_id in path("drafts.**"))` to exclude drafts in production reads.
 * - Order posts by publishedAt desc unless otherwise noted.
 */

const POST_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  excerpt,
  dek,
  body,
  "coverImage": coverImage{
    "src": asset->url,
    "alt": coalesce(alt, ""),
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  "pixelHero": pixelHero->{
    _id,
    name,
    "image": { "src": image.asset->url, "alt": coalesce(alt, "") },
    width,
    category,
    alt
  },
  "author": author->{
    _id,
    name,
    "slug": slug.current,
    role,
    bio,
    "avatar": avatar{
      "src": asset->url,
      "alt": coalesce(alt, "")
    },
    socials
  },
  "categories": categories[]->{
    _id,
    name,
    "slug": slug.current,
    description,
    accentToken,
    order,
    "pixelIcon": pixelIcon->{
      _id,
      name,
      "image": { "src": image.asset->url, "alt": coalesce(alt, "") },
      width,
      category,
      alt
    }
  },
  "tags": tags[]->{
    _id,
    name,
    "slug": slug.current
  },
  tickers,
  featured,
  aiAssisted,
  publishedAt,
  updatedAt,
  "readingTime": round(length(pt::text(body)) / 5 / 200)
`

const PUBLISHED_FILTER = `_type == "post" && !(_id in path("drafts.**")) && publishedAt < now()`

export const allPostsQuery = `
*[${PUBLISHED_FILTER}] | order(publishedAt desc) {
  ${POST_FIELDS}
}
`

export const postBySlugQuery = `
*[${PUBLISHED_FILTER} && slug.current == $slug][0] {
  ${POST_FIELDS}
}
`

export const postsByCategoryQuery = `
*[${PUBLISHED_FILTER} && $slug in categories[]->slug.current] | order(publishedAt desc) {
  ${POST_FIELDS}
}
`

export const postsByAuthorQuery = `
*[${PUBLISHED_FILTER} && author->slug.current == $slug] | order(publishedAt desc) {
  ${POST_FIELDS}
}
`

export const postsByTagQuery = `
*[${PUBLISHED_FILTER} && $slug in tags[]->slug.current] | order(publishedAt desc) {
  ${POST_FIELDS}
}
`

export const featuredPostsQuery = `
*[${PUBLISHED_FILTER} && featured == true] | order(publishedAt desc) {
  ${POST_FIELDS}
}
`

export const relatedPostsQuery = `
*[${PUBLISHED_FILTER}
  && _id != $excludeId
  && count(categories[@->slug.current in $categorySlugs]) > 0
] | order(publishedAt desc)[0...$limit] {
  ${POST_FIELDS}
}
`

export const allPostSlugsQuery = `*[${PUBLISHED_FILTER}].slug.current`

export const allCategoriesQuery = `
*[_type == "category" && !(_id in path("drafts.**"))] | order(order asc) {
  _id,
  name,
  "slug": slug.current,
  description,
  accentToken,
  order,
  "pixelIcon": pixelIcon->{
    _id,
    name,
    "image": { "src": image.asset->url, "alt": coalesce(alt, "") },
    width,
    category,
    alt
  }
}
`

export const categoryBySlugQuery = `
*[_type == "category" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
  _id,
  name,
  "slug": slug.current,
  description,
  accentToken,
  order,
  "pixelIcon": pixelIcon->{
    _id,
    name,
    "image": { "src": image.asset->url, "alt": coalesce(alt, "") },
    width,
    category,
    alt
  }
}
`

export const allAuthorsQuery = `
*[_type == "author" && !(_id in path("drafts.**"))] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  role,
  bio
}
`

export const authorBySlugQuery = `
*[_type == "author" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
  _id,
  name,
  "slug": slug.current,
  role,
  bio,
  "avatar": avatar{
    "src": asset->url,
    "alt": coalesce(alt, "")
  },
  socials
}
`

export const allTagsQuery = `
*[_type == "tag" && !(_id in path("drafts.**"))] | order(name asc) {
  _id,
  name,
  "slug": slug.current
}
`

export const tagBySlugQuery = `
*[_type == "tag" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
  _id,
  name,
  "slug": slug.current
}
`
