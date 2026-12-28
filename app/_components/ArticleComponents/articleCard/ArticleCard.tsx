import { urlFor } from "@/sanity/lib/image";
import { sanityFetch } from "@/sanity/lib/live";
import { ARTICLES_QUERY } from "@/sanity/queries/query";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import ArticleTag from "@/app/_components/ArticleComponents/articleTag/ArticleTag"
import EmptyCard from "@/app/_components/ArticleComponents/emptyCard/EmptyCard"
import ArticleTimeDate from "@/app/_components/ArticleComponents/articleTimeDate/ArticleTimeDate"
import Image from "next/image";
import Link from "next/link";

type componentProps = {
  filter: string;
};

export default async function index({ filter }: componentProps) {
  const { data: articles } = await sanityFetch({ query: ARTICLES_QUERY });
  const filterArticles = articles.filter((article) =>
    article.catergories?.some((item) => item.title == filter),
  );
  if (filterArticles.length <= 0) return <EmptyCard filter={filter} />;

  return (
    <article className="grid gap-y-4 gap-x-5 py-4 text-white min-[500px]:grid-cols-2 xl:grid-cols-3">
      {filterArticles.map((article) => (
        <Link href={`articles/${article.slug?.current}`} className="border-deep-2 bg-deep-2/40 rounded-lg border flex flex-col gap-4 hover:-translate-y-1.5
         hover:border-[#ff6b6b]/70
         hover:shadow-[0_12px_30px_rgba(0,0,0,0.45),0_0_24px_rgba(255,107,107,0.18)] transition duration-300"
          key={article._id}>

          {article?.poster ? (
            <div className="relative w-full aspect-2/1 ">
              <Image
                src={urlFor(article.poster)
                  .auto("format")
                  .width(400)
                  .height(250)
                  .url()}
                fill
                className="rounded-t-lg"
                alt={article.title || "Image"}
              />
            </div>
          ) : null}
          <div className="flex flex-col ps-4 gap-2 h-full">
            <div className="flex gap-3">
              {article.catergories?.map((catergory) => (
                <ArticleTag key={catergory._id} title={catergory.title} />
              ))}
            </div>
            <div>
              <h1 className="text-lgBody text-creamyWhite font-bold">
                {article?.title}
              </h1>

            </div>
            <div className="mt-auto  py-2 text-tag gap-2 flex flex-col">
              <ArticleTimeDate
                publishedAt={article?.publishedAt}
                timeToRead={article?.timeToRead}
              />
              <div className="flex items-center gap-2 text-highlight">
                Read More <ArrowRightIcon className="h-3 w-3" />
              </div>
            </div>
          </div>
        </Link>

      ))
      }

    </article >
  );
}
