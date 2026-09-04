import { Link } from "react-router";

export default function LayoutFooter() {
  return (
    <>
      <footer className="border-t-2 border-[#4a2109] shadow-[0_0_10px_2px_#4a2109]">
        <div className="container mx-auto px-3">
          <div className="content gap-4 py-9 border-b-1 border-text grid grid-cols-1 md:grid-cols-4">
            <FooterAbout />
            <QuickLinks />
            <SocialMedialLinks />
            <NewsLetter />
          </div>
          <CopyRight />
        </div>
      </footer>
    </>
  );
}

function FooterAbout() {
  return (
    <div className="col about">
      <h2 className="text-white text-xl mb-3">AuraGo</h2>
      <p className="text-base leading-[1.6] text-text">
        Redefining modern travel with curated high-energy experiences. From the
        neon streets of Shinjuku to the golden glow of the Sahara.
      </p>
    </div>
  );
}

function QuickLinks() {
  const linksList = [
    { id: 0, navigation: "/destinations", title: "Find a Trip" },
    { id: 1, navigation: "/tours", title: "Our Tours" },
    // { id: 2, navigation: "/blogs", title: "Travel Blog" },
    { id: 3, navigation: "/contact", title: "Support" },
  ];
  return (
    <div className="col quick-links">
      <h2 className="text-white text-xl mb-3">Quick Links</h2>
      <ul className="flex flex-col gap-5">
        {linksList.map((link) => {
          return (
            <li key={link.id}>
              <Link
                className=" duration-300 text-text hover:text-main"
                to={link.navigation}
              >
                {link.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SocialMedialLinks() {
  const linksList = [
    { id: 0, navigation: "https://www.instagram.com", title: "Instagram" },
    { id: 1, navigation: "https://www.tiktok.com", title: "TikTok" },
    { id: 2, navigation: "https://www.toutube.com", title: "YouTube" },
    { id: 3, navigation: "https://www.x.com", title: "Twitter-X" },
  ];
  return (
    <div className="col social-media">
      <h2 className="text-white text-xl mb-3">Social</h2>
      <ul className="flex flex-col gap-5">
        {linksList.map((link) => {
          return (
            <li key={link.id}>
              <a
                className="duration-300 text-text hover:text-main"
                href={link.navigation}
              >
                {link.title}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function NewsLetter() {
  return (
    <div className="col newsletter">
      <h2 className="text-white text-xl mb-3">Newsletter</h2>
      <p className="text-white text-base">
        Get travel tips and inspo straight to your inbox.
      </p>
      <div className="flex gap-3">
        <input
          type="text"
          className="focus:border-main! flex-1 bg-[#adadad1f] outline-none p-3 rounded-xl text-sm text-white border-1 border-[transparent] deuration-300 mr-3 min-w-2 "
        />
        <button className="custom-btn orange">
          <i className="fas fa-solid fa-arrow-right-from-bracket"></i>
        </button>
      </div>
    </div>
  );
}

function CopyRight() {
  return (
    <div className="copyright text-text flex flex-col md:flex-row justify-between items-center text-center py-8">
      <div>
        &copy; 2026 <span className="text-main">AuraGo Co.</span> All rights
        reserved.
      </div>
      <div>
        <Link
          to="/privacy-policy"
          className="ml-3 duration-300 text-text hover:text-main"
        >
          Privacy Policy
        </Link>
        <Link
          to="/terms-of-service"
          className="ml-3 duration-300 text-text hover:text-main"
        >
          Terms of Service
        </Link>
      </div>
    </div>
  );
}
