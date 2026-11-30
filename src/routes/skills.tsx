import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, portfolioHead, skillItems } from "@/components/portfolio/shared";
import { reportConfirmedSkills } from "@/components/portfolio/retail-project";
export const Route = createFileRoute("/skills")({
  head: () =>
    portfolioHead(
      "Technical Skills",
      "Explore Jishnu’s evolving toolkit across programming, frontend development, databases, and version control.",
    ),
  component: Skills,
});
function Skills() {
  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState(skillItems);
  const [confirmed, setConfirmed] = useState<string[]>(reportConfirmedSkills);
  const [newSkill, setNewSkill] = useState("");
  return (
    <>
      <PageIntro
        number="02 /"
        title="A toolkit that keeps growing"
        description="From a first line of code to a thoughtful application. The technologies behind the journey."
      />
      <section className="container-wide section pt-0">
        <div className="section-heading">
          <p className="text-muted-foreground text-xs">
            {confirmed.length
              ? `${confirmed.length} confirmed · ${items.length - confirmed.length} draft skills`
              : "Draft toolkit · awaiting confirmation"}
          </p>
          <Button variant="outline" onClick={() => setEditing(!editing)}>
            {editing ? <Check /> : <Pencil />}
            {editing ? "Done" : "Edit skills"}
          </Button>
        </div>
        <div className="skill-grid">
          {items.map((s) => (
            <article className="skill-item" key={s.name}>
              <s.icon />
              <h3>{s.name}</h3>
              <p>{s.category}</p>
              {editing ? (
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={confirmed.includes(s.name)}
                    onChange={(e) =>
                      setConfirmed(
                        e.target.checked
                          ? [...confirmed, s.name]
                          : confirmed.filter((n) => n !== s.name),
                      )
                    }
                  />
                  Confirmed skill
                </label>
              ) : (
                <span
                  className={`block mt-5 text-[10px] ${confirmed.includes(s.name) ? "text-success" : "text-muted-foreground"}`}
                >
                  {confirmed.includes(s.name) ? "Confirmed" : "Draft"}
                </span>
              )}
            </article>
          ))}
        </div>
        {editing && (
          <form
            className="mt-8 flex gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const name = newSkill.trim();
              if (!name || items.some((s) => s.name.toLowerCase() === name.toLowerCase())) return;
              setItems([...items, { name, category: "Additional technology", icon: Plus }]);
              setNewSkill("");
            }}
          >
            <div className="field flex-1">
              <label htmlFor="new-skill">Additional technology</label>
              <input
                id="new-skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Technology name"
                required
                maxLength={50}
              />
            </div>
            <Button className="mt-7" type="submit">
              <Plus />
              Add
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
