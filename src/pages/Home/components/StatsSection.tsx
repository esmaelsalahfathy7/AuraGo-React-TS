export default function StatsSection() {
  return (
    <>
      <section className="stats  py-[60px] ">
        <div className="container px-3 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
          <Stat first={true} head={"500+"} title={"Destinations"} />
          <Stat head={"120k"} title={"Travelers"} />
          <Stat head={"4.9/5"} title={"Avg Rating"} />
          <Stat head={"24/7"} title={"Concierge"} />
        </div>
      </section>
    </>
  );
}

function Stat({
  first = false,
  head,
  title,
}: {
  first?: boolean;
  head: string;
  title: string;
}) {
  return (
    <div
      className={`stat ${first ? "" : "sm:border-l-1 sm:border-t-0 pt-5 sm:pt-0 border-t-1 border-l-0 border-[#3f3b3b]"}`}
    >
      <h2 className="text-5xl text-white m-0 font-[500]">{head}</h2>
      <p className="text-3xl m-0 text-main">{title}</p>
    </div>
  );
}
