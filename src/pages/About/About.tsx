import Story from "./Components/Story";
import Mission from "./Components/Mission";
import Journy from "./Components/Journy";
import TeamMembers from "./Components/TeamMembers";
import Join from "./Components/Join";

export default function About() {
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
