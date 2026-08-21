import BlogsHead from "./Components/BlogsHead";
import BlogsCards from "./Components/BlogsCards";
import BlogsContentProvider from "../../Contexts/BlogsContentProvider";
import BlogsFilter from "./Components/BlogsFilter";
import CustomButton from "../../Components/CustomButton";

export default function Blogs() {
  return (
    <BlogsContentProvider>
      <main className="blogs my-[120px]">
        <div className="container px-3 mx-auto flex flex-col gap-7">
          <BlogsHead />
          <BlogsFilter />
          <BlogsCards />

          <CustomButton
            variant="orange"
            styleTailwind="w-fit font-[900] m-auto p-4! hover:bg-[#cc55004b]! text-main bg-transparent! hover:shadow-orange-lg "
          >
            Load More Adventures
          </CustomButton>
        </div>
      </main>
    </BlogsContentProvider>
  );
}
