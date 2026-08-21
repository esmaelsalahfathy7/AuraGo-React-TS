import MemberTeamCard from "./MemberTeamCard";
import avatar1 from "../../../Assets/team-1.png";
import avatar2 from "../../../Assets/team-2.png";
import avatar3 from "../../../Assets/team-3.png";
import avatar4 from "../../../Assets/team-4.png";

export default function TeamMembers() {
  const teamMembers = [
    {
      id: 1,
      name: "Alex 'Neon' Rivers",
      role: "Lead Explorer",
      description: "Specializes in high-altitude kinetic scouting.",
      image: avatar1,
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Protocol Architect",
      description: "Designing the future of travel algorithms.",
      image: avatar2,
    },
    {
      id: 3,
      name: "Marcus Vane",
      role: "Field Logistics",
      description: "Ensuring safety in the world's most extreme zones.",
      image: avatar3,
    },
    {
      id: 4,
      name: "Elena Rodriguez",
      role: "Cultural Liaison",
      description: "Bridging modern tech with ancient local wisdom.",
      image: avatar4,
    },
  ];
  return (
    <>
      <section className="team py-[100px]! px-0">
        <div className="container mx-auto px-3">
          <div className="head flex flex-col md:flex-row justify-between items-end">
            <div>
              <span className="text-[green] font-bold uppercase mb-4 block">
                The Explorers{" "}
              </span>
              <h2 className="text-white m-0 text-3xl">Meet the Team</h2>
            </div>
            <p className="text-[#ddd] max-w-[500px] text-right m-0">
              Meet the visionaries, engineers, and adventurers behind the AuraGo
              movement.
            </p>
          </div>
          <div className="cards grid grid-cols-1 md:grid-cols-2 mt-10 gap-5">
            {teamMembers.map((member) => {
              return (
                <MemberTeamCard
                  key={member.id}
                  memberData={member}
                  color={member.id % 2 == 0 ? "orange" : "skyblue"}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
