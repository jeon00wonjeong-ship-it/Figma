import { PencilIcon, PlusIcon, UniversityIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const educationItems = [
  {
    school: "University of London",
    degree: "Bachelor of Science, Computer Science",
    period: "2012 - 2015",
  },
];

export const AcademicBackgroundSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <p className="sr-only">
        The image shows a mobile profile screen section highlighted in magenta
        for Education. It is a rounded white card with a header row containing
        the title, a plus action, and an edit action. Below it is one education
        entry with a small square logo on the left and three lines of text on
        the right: university name, degree, and years.
      </p>
      <Card className="w-full rounded-lg border border-[#c1c6d44c] bg-white shadow-[0px_1px_2px_#0000000d]">
        <CardContent className="flex flex-col gap-4 p-4">
          <header className="flex w-full items-center justify-between">
            <h2 className="text-xl font-normal leading-7 tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
              Education
            </h2>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 p-1 text-[#414752] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Add education"
              >
                <PlusIcon className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 p-1 text-[#414752] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Edit education"
              >
                <PencilIcon className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </header>
          {educationItems.map((item) => (
            <article key={item.school} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#efeeeb]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f497d] text-white">
                  <UniversityIcon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <div className="flex min-w-0 flex-col items-start">
                <h3 className="text-xl font-normal leading-7 tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
                  {item.school}
                </h3>
                <p className="text-sm font-normal leading-5 tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
                  {item.degree}
                </p>
                <p className="text-sm font-normal leading-5 tracking-[0] text-[#414752] [font-family:'Inter',Helvetica]">
                  {item.period}
                </p>
              </div>
            </article>
          ))}
        </CardContent>
      </Card>
    </section>
  );
};
