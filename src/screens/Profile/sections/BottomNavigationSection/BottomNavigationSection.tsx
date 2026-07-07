import {
  BriefcaseBusinessIcon,
  HomeIcon,
  RouteIcon,
  SquarePlusIcon,
  UsersIcon,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    label: "Home",
    icon: HomeIcon,
  },
  {
    label: "My Network",
    icon: UsersIcon,
  },
  {
    label: "Post",
    icon: SquarePlusIcon,
  },
  {
    label: "Roadmap",
    icon: RouteIcon,
  },
  {
    label: "Jobs",
    icon: BriefcaseBusinessIcon,
  },
] as const;

export const BottomNavigationSection = (): JSX.Element => {
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <nav
      aria-label="Bottom navigation"
      className="w-full border-t border-[#c1c6d4] bg-white shadow-[0px_-2px_10px_#0000000d]"
    >
      <ul className="grid min-h-[63px] w-full grid-cols-5">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;

          return (
            <li key={item.label} className="flex">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setActiveItem(item.label)}
                className={`h-auto min-h-[63px] w-full rounded-none border-t-2 px-1 py-2 hover:bg-transparent ${
                  isActive
                    ? "border-[#004e99] text-[#004e99]"
                    : "border-transparent text-[#414752] hover:text-[#414752]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="flex flex-col items-center justify-center gap-0.5">
                  <Icon
                    className={`h-5 w-5 ${
                      isActive ? "text-[#004e99]" : "text-[#414752]"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`whitespace-nowrap text-[10px] leading-[15px] ${
                      isActive
                        ? "font-bold text-[#004e99]"
                        : "font-normal text-[#414752]"
                    } ${
                      item.label === "Roadmap"
                        ? "[font-family:'Inter',Helvetica]"
                        : "[font-family:'Actor',Helvetica]"
                    }`}
                  >
                    {item.label}
                  </span>
                </span>
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
