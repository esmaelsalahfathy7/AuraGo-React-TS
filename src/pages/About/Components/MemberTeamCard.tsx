import type { TeamMember } from "../../../utilties/interfaces";

export default function MemberTeamCard({
  memberData,
  color = "orange",
}: {
  memberData: TeamMember;
  color?: "orange" | "skyblue";
}) {
  const elementBefore = `before:w-full before:h-[1px] before:bottom-[-1px] before:right-0 before:content-[""] before:absolute before:bg-linear-to-r  before:from-transparent  ${color === "orange" ? "before:via-main" : "before:via-secondary"}  before:to-transparent`;
  return (
    <>
      <div
        className={`group card  hover:translate-y-[-10px] rounded-4xl bg-[#161616] p-7 relative duration-300 ${elementBefore}`}
      >
        <img
          src={memberData.image}
          alt={"Team Member"}
          className="w-full rounded-4xl duration-500 grayscale hover:grayscale-0"
        />

        <div className="info py-4! px-0!">
          <h4 className="m-0 mb-1 text-2xl text-white">{memberData.name}</h4>
          <p
            className={`m-0 text-[#ddd] text-base leading-1 tracking-widest  ${color === "orange" ? "text-main" : "text-secondary"}`}
          >
            {memberData.role}
          </p>
        </div>
        <p className="border-t-1 border-[#2b2b2bbd] duration-300 text-white pt-4 text-sm opacity-0 group-hover:opacity-100">
          {memberData.description}
        </p>
      </div>
    </>
  );
}
