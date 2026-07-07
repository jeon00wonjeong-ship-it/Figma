import {
  ArrowLeftIcon,
  SearchIcon,
  SettingsIcon,
  Share2Icon,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { AcademicBackgroundSection } from "./sections/AcademicBackgroundSection";
import { BottomNavigationSection } from "./sections/BottomNavigationSection";
import { ProfessionalExperienceSection } from "./sections/ProfessionalExperienceSection";
import { ProfileSummarySection } from "./sections/ProfileSummarySection";
import { SkillEndorsementsSection } from "./sections/SkillEndorsementsSection";
import { UserProfileHeaderSection } from "./sections/UserProfileHeaderSection";

const headerActions = [
  {
    icon: SettingsIcon,
    label: "Settings",
  },
  {
    icon: Share2Icon,
    label: "Share profile",
  },
];

export const Profile = (): JSX.Element => {
  return (
    <main className="w-full min-w-[390px] bg-[#faf9f6]">
      <header className="sticky top-0 z-20 w-full border-b border-[#c1c6d4] bg-[#faf9f6]">
        <div className="mx-auto flex w-full max-w-[1128px] items-center justify-between gap-3 px-4 py-1.5">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 rounded-md text-[#4b5563] hover:bg-[#efeeeb]"
              aria-label="Go back"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </Button>
            <div className="relative w-full max-w-[224px]">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                defaultValue=""
                aria-label="Search"
                placeholder="Search"
                className="h-8 border-0 bg-[#efeeeb] pl-8 pr-3 text-sm text-gray-500 placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-[#c1c6d4]"
              />
            </div>
          </div>
          <nav aria-label="Profile actions" className="flex items-center gap-1">
            {headerActions.map((action) => {
              const Icon = action.icon;

              return (
                <Button
                  key={action.label}
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-md text-[#4b5563] hover:bg-[#efeeeb]"
                  aria-label={action.label}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              );
            })}
          </nav>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[1128px] flex-col gap-2 px-0 pb-20 pt-0">
        <UserProfileHeaderSection />
        <ProfileSummarySection />
        <ProfessionalExperienceSection />
        <AcademicBackgroundSection />
        <SkillEndorsementsSection />
      </div>
      <BottomNavigationSection />
    </main>
  );
};
