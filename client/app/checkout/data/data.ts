// app/checkout/data/checkout.ts

import { CheckoutStep, PaymentMethod, PaymentMethodId } from "../type";
import { FiCreditCard, FiGift } from "react-icons/fi";
import { BsWallet2 } from "react-icons/bs";
import { MdAccountBalance } from "react-icons/md";
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaPaypal } from "react-icons/fa";
import { SiGooglepay, SiPaytm } from "react-icons/si";
// import { PaymentMethod } from "../types";
export const CHECKOUT_STEPS: CheckoutStep[] = [
  { id: "shipping", label: "Shipping", href: "/checkout/shipping" },
  { id: "delivery", label: "Delivery", href: "/checkout/delivery" },
  { id: "payment", label: "Payment", href: "/checkout/payment" },
  { id: "review", label: "Review", href: "/checkout/review" },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Visa, Mastercard, Rupay & more",
    Icon: FiCreditCard,
    brands: [
      { Icon: FaCcVisa, label: "Visa", color: "#1A1F71" },
      { Icon: FaCcMastercard, label: "Mastercard", color: "#EB001B" },
      // No dedicated RuPay mark in react-icons — rendered as a styled text badge.
      { label: "RuPay" },
    ],
  },
  {
    id: "wallet",
    title: "Wallets",
    description: "Pay using PhonePe, Paytm, Amazon Pay & more",
    Icon: BsWallet2,
    brands: [{ Icon: SiPaytm, label: "Paytm", color: "#00BAF2" }],
  },
  {
    id: "upi",
    title: "UPI / Net Banking",
    description: "Pay using UPI ID or Net Banking",
    Icon: MdAccountBalance,
    brands: [{ Icon: SiGooglepay, label: "Google Pay", color: "#5F6368" }],
  },
  {
    id: "paypal",
    title: "PayPal",
    description: "Secure payment via PayPal account",
    Icon: FaPaypal,
    brands: [{ Icon: FaCcPaypal, label: "PayPal", color: "#003087" }],
  },
  {
    id: "gift-card",
    title: "Gift Card / Store Credit",
    description: "Use your gift card or store credit",
    Icon: FiGift,
    brands: [],
  },
];