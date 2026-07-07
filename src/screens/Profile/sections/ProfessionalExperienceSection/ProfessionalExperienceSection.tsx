import { PencilIcon, PlusIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const experiences = [
  {
    title: "Senior Product Manager",
    company: "Fintech Solutions \u2022 Full-time",
    period: "Jan 2021 - Present \u2022 3 yrs 4 mos",
    description: [
      "Leading the core payments team to",
      "optimize checkout conversion rates",
      "across EMEA markets. Reduced churn by",
      "12% through iterative UX improvements.",
    ],
    logoLabel: "F",
    logoColor: "#0f6fb6",
  },
  {
    title: "Product Manager",
    company: "SaaS Horizon \u2022 Full-time",
    period: "Aug 2018 - Dec 2020 \u2022 2 yrs 5 mos",
    description: [
      "Managed the end-to-end lifecycle of the",
      "Analytics Dashboard, increasing monthly",
      "active users by 40% in the first year.",
    ],
    logoLabel: "S",
    logoColor: "#2b8a9a",
  },
];

export const ProfessionalExperienceSection = (): JSX.Element => {
  return (
    <>
      <p className="sr-only">
        The highlighted image section shows a profile card block titled
        Experience with two professional roles, a plus action, and an edit
        action inside a rounded bordered white card.
      </p>
      <section className="w-full">
        <Card className="w-full rounded-lg border border-[#c1c6d44c] bg-white shadow-[0px_1px_2px_#0000000d]">
          <CardContent className="flex flex-col gap-4 p-4">
            <header className="flex items-start justify-between gap-4">
              <h2 className="text-xl leading-7 font-normal tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
                Experience
              </h2>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 p-1 text-[#414752] hover:bg-[#f5f4f1] hover:text-[#1b1c1a]"
                  aria-label="Add experience"
                >
                  <PlusIcon className="h-5 w-5" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 p-1 text-[#414752] hover:bg-[#f5f4f1] hover:text-[#1b1c1a]"
                  aria-label="Edit experience"
                >
                  <PencilIcon className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </header>
            <div className="flex flex-col gap-4">
              {experiences.map((experience, index) => (
                <article
                  key={experience.title}
                  className={
                    index === 1
                      ? "flex items-start gap-4 pt-2"
                      : "flex items-start gap-4"
                  }
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#efeeeb]">
                    <div
                      className="relative h-9 w-9 overflow-hidden rounded-sm border border-[#d7dde5] bg-white shadow-sm"
                      aria-hidden="true"
                    >
                      <span
                        className="absolute left-2 top-2 h-1.5 w-4 rounded-full"
                        style={{ backgroundColor: experience.logoColor }}
                      />
                      <span className="absolute bottom-2 left-2 h-1 w-5 rounded-full bg-[#dce5ef]" />
                      <span
                        className="absolute bottom-1.5 right-1.5 text-[10px] font-bold leading-none"
                        style={{ color: experience.logoColor }}
                      >
                        {experience.logoLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <h3 className="text-xl leading-7 font-normal tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
                      {experience.title}
                    </h3>
                    <p className="text-sm leading-5 font-normal tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
                      {experience.company}
                    </p>
                    <p className="text-sm leading-5 font-normal tracking-[0] text-[#414752] [font-family:'Inter',Helvetica]">
                      {experience.period}
                    </p>
                    <div className="pt-2">
                      <p className="text-sm leading-5 font-normal tracking-[0] text-[#414752] [font-family:'Inter',Helvetica]">
                        {experience.description.map((line, lineIndex) => (
                          <span key={`${experience.title}-line-${lineIndex}`}>
                            {line}
                            {lineIndex < experience.description.length - 1 && (
                              <br />
                            )}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
};
