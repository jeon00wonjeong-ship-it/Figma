import { useState } from "react";
import { Button } from "../../../../components/ui/button";

const navigationItems = [
  {
    label: "Home",
    iconSrc: "/container-3.svg",
    iconClassName: "h-auto w-auto",
  },
  {
    label: "My Network",
    iconSrc: "/container-16.svg",
    iconClassName: "h-auto w-auto",
  },
  {
    label: "Post",
    iconSrc: "/container-7.svg",
    iconClassName: "h-auto w-auto",
  },
  {
    label: "Roadmap",
    iconSrc: "/container-13.svg",
    iconClassName: "h-[18px] w-[18px]",
  },
  {
    label: "Jobs",
    iconSrc: "/container-1.svg",
    iconClassName: "h-auto w-auto",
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
        {navigationItems.map((item) => (
          <li key={item.label} className="flex">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setActiveItem(item.label)}
              className="h-auto min-h-[63px] w-full rounded-none px-1 py-2 text-[#414752] hover:bg-transparent hover:text-[#414752]"
              aria-current={activeItem === item.label ? "page" : undefined}
            >
              <span className="flex flex-col items-center justify-center gap-0.5">
                <img
                  className={item.iconClassName}
                  alt={item.label}
                  src={item.iconSrc}
                />
                <span
                  className={`whitespace-nowrap text-[10px] leading-[15px] font-normal text-[#414752] ${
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
        ))}
      </ul>
    </nav>
  );
};
