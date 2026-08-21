import blog1 from "../../../Assets/blog-1.jpg";
import blog2 from "../../../Assets/blog-2.jpg";
import blog3 from "../../../Assets/blog-3.png";
import blog4 from "../../../Assets/blog-4.jpg";
import SpecialHeading from "./SpecialHeading";
export default function BlogsSection() {
  const shortListCards = [
    {
      id: 0,
      image: blog1,
      title: "Photography",
      description: "How to capture Egyptian nights",
    },
    {
      id: 1,
      image: blog2,
      title: "Guide",
      description: "Hidden Sahara gems revealed",
    },
    {
      id: 2,
      image: blog3,
      title: "Lifestyle",
      description: "The modern digital nomad",
    },
    {
      id: 3,
      image: blog4,
      title: "Gear",
      description: "Best kits for 2024 travel",
    },
  ];
  return (
    <>
      <section id="blogs" className="blogs  bg-main-light py-[60px]">
        <div className="container px-3 mx-auto">
          <SpecialHeading
            heading="Travel Blog"
            description="Insider Stories"
            navigation="blogs"
            btnText="View All Posts"
            style="skyblue"
          />
          <div className="cards grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {shortListCards.map((card) => {
              return <CustomHomeCardBlogs key={card.id} card={card} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function CustomHomeCardBlogs({
  card,
}: {
  card: {
    id: number;
    image: string;
    title: string;
    description: string;
  };
}) {
  return (
    <div className="group card cursor-pointer">
      <div className="image overflow-hidden rounded-2xl">
        <img
          src={card.image}
          alt=""
          className="w-full group-hover:scale-[1.1] object-cover duration-500 aspect-square"
        />
      </div>
      <div className="card-info">
        <h4 className="my-3 font-[600] text-main">{card.title}</h4>
        <p className="duration-300 text-white font-bold text-lg m-0 group-hover:text-secondary">
          {card.description}
        </p>
      </div>
    </div>
  );
}
