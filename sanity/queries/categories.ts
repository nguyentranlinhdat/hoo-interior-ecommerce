// sanity/lib/queries/categories.ts

import { defineQuery, groq } from "next-sanity";

// Query lấy tất cả categories
export const ALL_CATEGORIES_QUERY =
  defineQuery(`*[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    "image":image{asset->{_id, url}, hotpot}
  }
`);
// lấy 1 category theo slug
export const CATEGORY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "category" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    "image": image{
      "asset": asset->{
        _id,
        url
      },
      hotspot
    }
  }
`);
