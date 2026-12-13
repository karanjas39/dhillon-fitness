export const NavLinks = [
  {
    link: "/dashboard",
    title: "Dashboard",
    auth: true,
  },
  {
    link: "/customer",
    title: "Customers",
    auth: true,
  },
  {
    link: "/membership",
    title: "Memberships",
    auth: true,
  },
  {
    link: "/settings",
    title: "Settings",
    auth: true,
  },
];

export const navButtons = [
  {
    link: "/",
    title: "Sign In",
    auth: false,
  },
  {
    link: "/",
    title: "Logout",
    auth: true,
  },
];

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const APP_NAME = "DHILLON FITNESS";
