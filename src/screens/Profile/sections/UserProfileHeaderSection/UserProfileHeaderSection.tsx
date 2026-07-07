import { MoreHorizontalIcon, PencilIcon } from "lucide-react";
import { Button } from "../../../../components/button";
import { Card, CardContent } from "../../../../components/card";
import coverpic from "../../funny-monkeys-animals-wallpaper-preview.jpg";
import profilepic from "../../TakeMyMoney.jpg";

const profileData = {
  name: "Sims Rice",
  title: "Senior Product Manager at Fintech Solutions",
  location: "London, United Kingdom",
  contactLabel: "Contact info",
  connections: "500+ connections",
  coverPhoto: coverpic,
  profileImage: profilepic,
  actions: ["Open to", "Add section"],
};

export const UserProfileHeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <Card className="w-full rounded-none border-0 bg-white shadow-[0px_1px_2px_#0000000d]">
        <CardContent className="p-0">
          <div className="relative w-full">
            <img
              className="block h-64 w-full object-cover"
              alt="Cover photo"
              src={profileData.coverPhoto}
            />
            <div className="absolute left-4 top-[205px] z-10 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]">
              <img
                className="h-full w-full object-cover"
                alt={profileData.name}
                src={profileData.profileImage}
              />
            </div>
            <div className="absolute right-4 top-4">
              <button
                type="button"
                aria-label="Edit cover photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d0d7de] bg-white text-[#004e99] shadow-sm"
              >
                <PencilIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="relative px-4 pb-6 pt-16">
            <div className="absolute right-4 top-3">
              <button
                type="button"
                aria-label="Edit profile"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d0d7de] bg-white text-[#414752] shadow-sm"
              >
                <PencilIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <header className="flex flex-col gap-1">
              <h1 className="[font-family:'Inter',Helvetica] text-2xl font-normal leading-8 tracking-[-0.24px] text-[#1b1c1a]">
                {profileData.name}
              </h1>
              <p className="[font-family:'Inter',Helvetica] text-base font-normal leading-6 tracking-[0] text-[#414752]">
                {profileData.title}
              </p>
              <div className="flex flex-wrap items-center gap-1 pt-1 text-sm leading-5">
                <span className="[font-family:'Inter',Helvetica] font-normal tracking-[0] text-[#414752]">
                  {profileData.location}
                </span>
                <span className="[font-family:'Inter',Helvetica] font-normal tracking-[0] text-[#414752]">
                  {"\u2022"}
                </span>
                <button
                  type="button"
                  className="h-auto p-0 [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#004e99]"
                >
                  {profileData.contactLabel}
                </button>
              </div>
              <button
                type="button"
                className="mt-1 h-auto w-fit p-0 text-left [font-family:'Inter',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#004e99]"
              >
                {profileData.connections}
              </button>
            </header>
            <div className="mt-5 flex items-center gap-2">
              <Button
                type="button"
                className="h-auto min-w-[148.98px] rounded-full bg-[#004e99] px-6 py-3 [font-family:'Inter',Helvetica] text-xs font-bold leading-4 tracking-[0] text-white hover:bg-[#004e99]/90"
              >
                {profileData.actions[0]}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-auto min-w-[151px] rounded-full border-[#004e99] bg-white px-6 py-3 [font-family:'Inter',Helvetica] text-xs font-bold leading-4 tracking-[0] text-[#004e99] hover:bg-white hover:text-[#004e99]"
              >
                {profileData.actions[1]}
              </Button>
              <button
                type="button"
                aria-label="More actions"
                className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#c1c6d4] text-[#414752]"
              >
                <MoreHorizontalIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
