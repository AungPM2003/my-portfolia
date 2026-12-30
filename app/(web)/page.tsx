import ArticleCard from '@/app/_components/ArticleComponents/articleLinkCard/ArticleLinkCard'

export const revalidate = 60;
export default async function Page() {

  return (
    <div className='min-w-0'>
      <div className="border-b-body flex flex-col gap-4 border-b-[0.5px] py-4">
        <h2 className="text-hero/tight font-bold tracking-wide text-white">
          Hello,I&apos;m <span className="text-highlight">Aung Phone Myat</span>
        </h2>
        <p className="text-body/relaxed text-body tracking-tight">
          An Inspired Developer who love to create amazing things.In this
          Section,I will Share my blog journey.
        </p>
      </div>

      <ArticleCard category="DSA">
        <h2 className="text-section/tight text-creamyWhite font-bold tracking-tight">
          Basic Data Structure
        </h2>
        <p className="text-body/relaxed tracking-tighter">
          Here are explanations of Basic Data Structures.
        </p>
      </ArticleCard>

      <ArticleCard category="Docker">
        <h2 className="text-section/tight text-creamyWhite font-bold tracking-tight">
          Docker Time
        </h2>
        <p className="text-body/relaxed tracking-tighter">
          Here are some of the Docker facts that I have learned.
        </p>
      </ArticleCard>
    </div>
  );
}
