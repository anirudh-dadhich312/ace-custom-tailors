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

export const sidebarItems = [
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
    href: "/my-account/measurements",
    icon: Ruler,
  },
  {
    title: "Saved Addresses",
    href: "/my-account/addresses",
    icon: MapPin,
  },
  {
    title: "Payment Methods",
    href: "/my-account/payment-methods",
    icon: CreditCard,
  },
  {
    title: "Change Password",
    href: "/my-account/change-password",
    icon: Lock,
  },
  {
    title: "Logout",
    href: "/logout",
    icon: LogOut,
  },
];