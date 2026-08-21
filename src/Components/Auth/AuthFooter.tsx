import { Link } from "react-router";
import { CreditCard, Globe, ShieldHalf } from "lucide-react";
export default function AuthFooter() {
  return (
    <>
      <footer className="light-bg border-t-1 border-[#353535]">
        <div className="container mx-auto px-3">
          <div className="copyright text-text style-2 flex flex-col md:flex-row md:justify-between items-center gap-4 text-center py-[30px]">
            <Link
              className="home font-bold text-3xl duration-300 hover:text-secondary"
              to="/"
            >
              AuraGo
            </Link>
            <div className="flex gap-2">
              <Link to="" className="duration-300 hover:text-secondary">
                <Globe />
              </Link>
              <Link to="" className="duration-300 hover:text-secondary">
                <CreditCard />
              </Link>
              <Link to="" className="duration-300 hover:text-secondary">
                <ShieldHalf />
              </Link>
            </div>
            <div>
              <Link className="hover:text-secondary" to="">
                Privacy Policy
              </Link>
              <Link className="hover:text-secondary" to="">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
