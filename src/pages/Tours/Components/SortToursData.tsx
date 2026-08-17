export default function SortToursData() {
  return (
    <>
      <div className="text-base ms-auto text-text">
        Sort By:
        <select
          name="sorting"
          id=""
          className="bg-[#1e293b80] p-3 text-white border-none outline-none"
        >
          <option className="bg-[#1e293b]" value="popular">
            Popularity
          </option>
          <option className="bg-[#1e293b]" value="name">
            Name
          </option>
          <option className="bg-[#1e293b]" value="price">
            Price
          </option>
          <option className="bg-[#1e293b]" value="duration">
            Duration
          </option>
        </select>
      </div>
    </>
  );
}
