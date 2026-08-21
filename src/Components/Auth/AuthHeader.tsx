import { Link } from "react-router";

export default function AuthHeader() {
  return (
    <>
      <header className="bg-transparent border-b border-b-[#353535]!">
        <div className="container mx-auto px-3 flex justify-between items-center">
          <div className="logo">
            <Link
              to="/"
              className="text-4xl font-bold tracking-widest py-5! block hover:text-shadow-[0px_0px_5px_white] duration-300 text-[#828e9f] hover:text-white"
            >
              AuraGo
            </Link>
          </div>
          <div>
            <Link
              to=""
              className="text-base py-5! block hover:text-shadow-[0px_0px_5px_white] duration-300 text-[#828e9f] hover:text-white"
            >
              Support
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
