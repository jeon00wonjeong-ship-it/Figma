import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const educationItems = [
  {
    school: "University of London",
    degree: "Bachelor of Science, Computer Science",
    period: "2012 - 2015",
    logo: "/ab6axuc-x-aoh-vq4kcqa9ew7bgcxbxfmcqfmyrjjyxtrkt3qtwl1seak8k4nir8.png",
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
                className="h-auto p-1 text-[#1b1c1a] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Add education"
              >
                <img src="/container-2.svg" alt="" className="block" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-auto p-1 text-[#1b1c1a] hover:bg-transparent hover:text-[#1b1c1a]"
                aria-label="Edit education"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="block h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M11.667 3.33336H5.83366C5.39163 3.33336 4.96771 3.50896 4.65515 3.82152C4.34259 4.13408 4.16699 4.558 4.16699 5.00003V14.1667C4.16699 14.6087 4.34259 15.0326 4.65515 15.3452C4.96771 15.6578 5.39163 15.8334 5.83366 15.8334H15.0003C15.4424 15.8334 15.8663 15.6578 16.1788 15.3452C16.4914 15.0326 16.667 14.6087 16.667 14.1667V8.33336"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.417 2.08335C15.7485 1.75184 16.1981 1.56558 16.667 1.56558C17.1359 1.56558 17.5855 1.75184 17.917 2.08335C18.2485 2.41487 18.4348 2.86452 18.4348 3.33335C18.4348 3.80218 18.2485 4.25184 17.917 4.58335L12.5003 10L10.0003 10.8334L10.8337 8.33335L15.417 2.08335Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </div>
          </header>
          {educationItems.map((item) => (
            <article key={item.school} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[#efeeeb]">
                <div
                  className="h-10 w-10 max-w-12 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.logo})` }}
                  aria-hidden="true"
                />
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
