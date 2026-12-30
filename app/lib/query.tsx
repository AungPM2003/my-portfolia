"use server";


import { sanityFetch } from "@/sanity/lib/live";
import { ARTICLES_BY_CATERGORIES_QUERY, ARTICLES_QUERY } from "@/sanity/queries/query";

/**
 * Fetch a list of all articles
 *
 * @returns Promise<ARTICLES_QUERY_RESULT>
 */

export async function getArticles() {
  return sanityFetch({ query: ARTICLES_QUERY });
}

/**
 * Fetch a list of all articles
 *
 * @returns Primise<ARTICLES_QUERY_RESULT>
 */
export async function getArticleByCategory({ category, }: { category: string }) {
  return sanityFetch({ query: ARTICLES_BY_CATERGORIES_QUERY, params: { catergory: category ?? "" } });
}
