import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const profileData = {
  name: "Sims Rice",
  title: "Senior Product Manager at Fintech Solutions",
  location: "London, United Kingdom",
  contactLabel: "Contact info",
  connections: "500+ connections",
  coverPhoto: "/cover-photo.svg",
  profileImage:
    "..//ab6axubxkittsqzwpbtsd-sicusn4axijoqet1v23h--rpc0y4-t353gvv8gyu23.png",
  actions: ["Open to", "Add section"],
};

export const UserProfileHeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <Card className="w-full rounded-none border-0 bg-white shadow-[0px_1px_2px_#0000000d]">
        <CardContent className="p-0">
          <div className="relative w-full">
            <img
              className="block h-32 w-full object-cover"
              alt="Cover photo"
              src={profileData.coverPhoto}
            />
            <div className="absolute left-4 top-[76px] z-10 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]">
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d0d7de] bg-white shadow-sm"
              >
                <img className="h-5 w-5" alt="" src="/button.svg" />
              </button>
            </div>
          </div>
          <div className="px-4 pb-6 pt-14">
            <div className="flex justify-end">
              <button
                type="button"
                aria-label="Edit profile"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d0d7de] bg-white shadow-sm"
              >
                <img className="h-5 w-5" alt="" src="/button.svg" />
              </button>
            </div>
            <header className="mt-3 flex flex-col gap-1">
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
                  •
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
                className="ml-auto flex h-8 w-8 items-center justify-center"
              >
                <img className="block" alt="More actions" src="/button.svg" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
