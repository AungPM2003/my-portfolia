import { defineQuery } from "next-sanity";

//querying for the author myself
export const AUTHOR_QUERY = defineQuery(
  `*[_type=="author"][0]{
    _id,authorImage,bio,name
  }`,
);

//querying for the catergories related for the article
export const CATERGORIES_QUERY = defineQuery(
  `*[_type=="catergory"]{
        _id,title,slug,description,"articleCount":count(*[_type=="article" && references(^._id)])
    }`,
);

//querying for the individual article
export const ARTICLE_QUERY = defineQuery(
  `*[_type == "article" && slug.current == $slug][0]{
    body,title,publishedAt,timeToRead,
    "categories":catergories[]->{_id,title},
    "headings":body[style=="heading"].children[]{text,_key},
  }
  `,
);
//querying for all article Card by category
export const ARTICLES_BY_CATERGORIES_QUERY = defineQuery(
  `*[_type == "article" && ($catergory == "" || $catergory in catergories[] -> title)]{
    _id,title,slug,poster,publishedAt,timeToRead,catergories[] -> {_id,title},body[style=="normal"][0]{
      children[0]{text}
    }
  }`,
);

//querying for all articles
export const ARTICLES_QUERY = defineQuery(
  `*[_type == "article"]{
    _id,title,slug,poster,publishedAt,timeToRead,catergories[] -> {_id,title},body[style=="normal"][0]{
      children[0]{text}
    }
  }`,
);
//querying catergories type and the individual article card tile
export const TITLE_QUERY = defineQuery(
  `*[_type == "article" && $catergory in catergories[]->title]{
    _id,title,slug,catergories[] -> {title}
  }
  `,
);
