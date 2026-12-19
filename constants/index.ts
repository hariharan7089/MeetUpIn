import {
  CalendarClock,
  History,
  Home,
  PlaySquare,
  UserRound,
} from "lucide-react";

export const SIDEBAR_LINKS = [
  {
    label: "Home",
    route: "/",
    icon: Home,
  },
  {
    label: "Upcoming",
    route: "/upcoming",
    icon: CalendarClock,
  },
  {
    label: "Previous",
    route: "/previous",
    icon: History,
  },
  {
    label: "Recordings",
    route: "/recordings",
    icon: PlaySquare,
  },
  {
    label: "Personal Room",
    route: "/personal-room",
    icon: UserRound,
  },
] as const;

export const avatarImages = [
  "/images/avatar-1.jpeg",
  "/images/avatar-2.jpeg",
  "/images/avatar-3.png",
  "/images/avatar-4.png",
  "/images/avatar-5.png",
] as const;
