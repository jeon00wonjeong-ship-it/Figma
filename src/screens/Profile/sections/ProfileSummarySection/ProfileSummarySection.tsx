import { PencilIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const aboutParagraphs = [
  "Strategic Product Leader with 8+ years of experience in the Fintech and SaaS sectors.",
  "Passionate about building user-centric financial products that bridge the gap between complex technology and intuitive user experiences.",
  "Expert in agile methodologies, data-driven roadmapping, and cross-functional team management.",
];

export const ProfileSummarySection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="w-full rounded-lg border border-[#c1c6d44c] bg-white shadow-[0px_1px_2px_#0000000d]">
        <CardContent className="flex flex-col gap-[14.75px] p-4">
          <header className="flex items-start justify-between gap-3">
            <h2 className="text-xl leading-7 font-normal tracking-[0] text-[#1b1c1a] [font-family:'Inter',Helvetica]">
              About
            </h2>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 p-0 text-[#414752] hover:bg-transparent hover:text-[#1b1c1a]"
              aria-label="Edit About"
            >
              <PencilIcon className="h-5 w-5" aria-hidden="true" />
            </Button>
          </header>
          <div className="text-sm font-normal leading-[22.8px] tracking-[0] text-[#414752] [font-family:'Inter',Helvetica]">
            {aboutParagraphs.map((paragraph, index) => (
              <p key={`about-paragraph-${index}`}>{paragraph}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
