const Bone = ({ className = "" }: { className?: string }) => (
    <div className={`bg-deep-3 rounded animate-pulse motion-reduce:animate-none ${className}`} />
);

export default function ArticleCardLoader({ count = 6 }: { count?: number }) {
    return (
        <div
            role="status"
            aria-label="Loading articles"
            className="flex w-full min-w-0 -space-x-16 overflow-hidden py-4"
        >
            {Array.from({ length: count }, (_, i) => (
                <div
                    key={i}
                    aria-hidden="true"
                    className="border-deep-2 bg-deep-2/40 flex h-60 w-60 shrink-0 flex-col gap-4 rounded-lg border p-4 backdrop-blur-sm"
                >
                    {/* Tags */}
                    <div className="flex gap-4">
                        <Bone className="h-5 w-16 rounded-full" />
                        <Bone className="h-5 w-12 rounded-full" />
                    </div>

                    {/* Title (2 lines) */}
                    <div className="space-y-2">
                        <Bone className="h-5 w-full" />
                        <Bone className="h-5 w-2/3" />
                    </div>

                    {/* Excerpt */}
                    <div className="space-y-2">
                        <Bone className="h-3 w-full" />
                        <Bone className="h-3 w-4/5" />
                    </div>

                    {/* Read More */}
                    <Bone className="mt-auto h-4 w-20" />
                </div>
            ))}
        </div>
    );
}
