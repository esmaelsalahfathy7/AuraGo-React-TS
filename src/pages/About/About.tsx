import Story from "./Components/Story";
import Mission from "./Components/Mission";
import Journy from "./Components/Journy";
import TeamMembers from "./Components/TeamMembers";
import Join from "./Components/Join";
import { useEffect, useState } from "react";
import Loader from "../../Components/Loader";

export default function About() {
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
      <main className="about bg-[#0a0a0a]">
        <Story />
        <Mission />
        <Journy />
        <TeamMembers />
        <Join />
      </main>
    </>
  );
}
