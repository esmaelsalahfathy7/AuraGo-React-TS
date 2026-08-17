import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import Loader from "../../Components/Loader";

export default function Contact() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, []);
  if (loading) {
    return <Loader />;
  }
  return (
    <>
      <main className="contact my-[150px]!">
        <div className="container mx-auto flex flex-col md:flex-row gap-5 max-w-[1000px]">
          <ContactInfo />
          <ContactForm />
        </div>
      </main>
    </>
  );
}
