import {
  User,
  ClipboardList,
  Heart,
  Ruler,
  MapPin,
  CreditCard,
  Lock,
  LogOut,
} from "lucide-react";

// Sub-pages that aren't built yet point to the profile page so nothing 404s.
// Wishlist is a real route. The Logout item is handled specially by
// AccountSidebar (action: "logout") — it signs the user out and goes home.
type SidebarItem = {
  title: string;
  href: string;
  icon: typeof User;
  action?: "logout";
};

export const sidebarItems: SidebarItem[] = [
  {
    title: "My Profile",
    href: "/my-account/profile",
    icon: User,
  },
  {
    title: "My Orders",
    href: "/my-account/orders",
    icon: ClipboardList,
  },
  {
    title: "Wishlist",
    href: "/wishlist",
    icon: Heart,
  },
  {
    title: "My Measurements",
    href: "/my-account/profile",
    icon: Ruler,
  },
  {
    title: "Saved Addresses",
    href: "/my-account/profile",
    icon: MapPin,
  },
  {
    title: "Payment Methods",
    href: "/my-account/profile",
    icon: CreditCard,
  },
  {
    title: "Change Password",
    href: "/my-account/change-password",
    icon: Lock,
  },
  {
    title: "Logout",
    href: "#",
    icon: LogOut,
    action: "logout",
  },
];