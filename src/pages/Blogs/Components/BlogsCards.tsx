import { useBlogsData } from "../../../hooks/useBlogsData";
import type { BlogCardData } from "../../../utilties/interfaces";
import CardSkeleton from "../CardSkeleton";
import BlogCard from "./BlogCard";

export default function BlogsCards() {
  const { loading, filterdData } = useBlogsData();

  return (
    <>
      <div className="content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {loading ? (
          <>
            {Array(6)
              .fill(null)
              .map((_, index) => (
                <CardSkeleton key={index} />
              ))}
          </>
        ) : (
          <>
            {filterdData.length === 0
              ? "No Data To Show"
              : filterdData.map((card: BlogCardData) => {
                  return <BlogCard card={card} key={card.id} />;
                })}
          </>
        )}
      </div>
    </>
  );
}
