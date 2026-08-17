import { useBlogsData } from "../../../hooks/useBlogsData";
import type { BlogCardData } from "../../../utilties/interfaces";
import BlogCard from "./BlogCard";

export default function BlogsCards() {
  const { filterdData } = useBlogsData();

  return (
    <>
      <div className="content grid grid-cols-1 md:grid-cols-2 gap-10">
        {filterdData.length === 0
          ? "No Data To Show"
          : filterdData.map((card: BlogCardData) => {
              return <BlogCard card={card} key={card.id} />;
            })}
      </div>
    </>
  );
}
