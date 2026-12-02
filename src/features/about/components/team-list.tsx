import { team } from "@/features/about/data/team";

export function TeamList() {
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {team.map((member) => (
        <li key={member.id} className="border-t-2 border-ink py-4">
          <h3 className="text-xl">{member.name}</h3>
          <p className="text-muted">{member.role}</p>
        </li>
      ))}
    </ul>
  );
}
