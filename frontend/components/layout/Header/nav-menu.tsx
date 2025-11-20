import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { NavigationMenuProps } from "@radix-ui/react-navigation-menu";
import Link from "next/link";
import { Header as HeaderType } from "@/types/payload-types";

interface INavigationMenuProps extends NavigationMenuProps {
  data: HeaderType;
}

export const NavMenu = (props: INavigationMenuProps) => (
  <NavigationMenu {...props}>
    <NavigationMenuList className="gap-6 space-x-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start">
      {props.data?.navigation?.map((nav, i) => {
        const label = nav?.label;
        const href =
          nav.linkType === "page"
            ? `/${
                nav.internalPage &&
                typeof nav.internalPage !== "string" &&
                "slug" in nav.internalPage
                  ? nav.internalPage.slug
                  : ""
              }`
            : nav.externalURL;
        return (
          <NavigationMenuItem key={i}>
            <NavigationMenuLink asChild>
              <Link href={href || "#"}>{label}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        );
      })}
    </NavigationMenuList>
  </NavigationMenu>
);
