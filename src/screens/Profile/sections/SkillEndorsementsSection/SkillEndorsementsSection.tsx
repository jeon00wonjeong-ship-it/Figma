import { PencilIcon, PlusIcon, UsersIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const skills = [
  { name: "Product Management", endorsements: 32 },
  { name: "Agile Methodologies", endorsements: 18 },
  { name: "Fintech Strategy", endorsements: 14 },
];

export const SkillEndorsementsSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="w-full rounded-lg border border-[#c1c6d44c] bg-white shadow-[0px_1px_2px_#0000000d]">
        <CardContent className="p-4 pb-[18px]">
          <header className="flex items-center justify-between">
            <h2 className="mt-[-1.00px] [font-family:'Inter',Helvetica] text-xl font-normal leading-7 tracking-[0] text-[#1b1c1a]">
              Skills
            </h2>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 p-1 text-[#414752] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Add skill"
              >
                <PlusIcon className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 p-1 text-[#414752] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Edit skills"
              >
                <PencilIcon className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </header>
          <div className="mt-4 flex flex-col">
            {skills.map((skill, index) => {
              const isLast = index === skills.length - 1;

              return (
                <article
                  key={skill.name}
                  className={`flex flex-col gap-[3.5px] pb-3 ${!isLast ? "mb-4 border-b border-[#c1c6d4]" : ""}`}
                >
                  <h3 className="mt-[-1.00px] [font-family:'Inter',Helvetica] text-xl font-normal leading-7 tracking-[0] text-[#1b1c1a]">
                    {skill.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <UsersIcon
                      className="h-4 w-4 shrink-0 text-[#004e99]"
                      aria-hidden="true"
                    />
                    <p className="mt-[-1.00px] w-fit whitespace-nowrap [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#414752]">
                      Endorsed by {skill.endorsements} connections
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-center border-t border-[#c1c6d4] pt-2">
            <Button
              type="button"
              variant="ghost"
              className="h-auto p-0 [font-family:'Inter',Helvetica] text-center text-xs font-bold leading-4 tracking-[0] text-[#004e99] hover:bg-transparent hover:text-[#004e99]"
            >
              Show all 24 skills
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
