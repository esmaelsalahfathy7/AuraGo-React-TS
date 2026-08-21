import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";

export default function Contact() {
  return (
    <>
      <main className="contact my-[150px]!">
        <div className="container px-3 mx-auto px-3 flex flex-col md:flex-row gap-5 max-w-[1000px]">
          <ContactInfo />
          <ContactForm />
        </div>
      </main>
    </>
  );
}
