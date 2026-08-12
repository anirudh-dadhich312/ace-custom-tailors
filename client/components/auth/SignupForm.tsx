"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Mail, Eye, EyeOff, Phone, Lock, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type SignupData = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
};

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupData>();
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = async (data: SignupData) => {
    setError("");
    setLoading(true);
    try {
      // Strapi requires a unique username — build one from the name (fallback:
      // email local-part). If it collides, registerUser transparently retries
      // with a disambiguated username, so a name clash never blocks signup.
      const username =
        `${data.firstName ?? ""}${data.lastName ?? ""}`
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9._-]/g, "") ||
        data.email.split("@")[0];
      // Combine the selected dialing code with the number (the "-CA" suffix on
      // Canada's option only disambiguates the select; strip it for the code).
      const dialCode = (data.countryCode || "+91").replace(/-.*$/, "");
      const fullPhone = data.phone ? `${dialCode}${data.phone}` : "";
      await registerUser(username, data.email, data.password, fullPhone, {
        firstName: data.firstName?.trim(),
        lastName: data.lastName?.trim(),
      });
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not create your account.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] grid lg:grid-cols-2 bg-white">
      {/* ===========================
              LEFT IMAGE
      ============================ */}

      <div className="relative hidden lg:block">
        <Image
          src="/images/login/signup-banner.png"
          alt="Signup"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* ===========================
              RIGHT SIDE
      ============================ */}

      <div className="flex items-center justify-center px-5 sm:px-8 py-8 sm:py-10">
        <div className="w-full max-w-xl">
          {/* Top Text */}

          <div className="text-right text-xs sm:text-sm mb-6 sm:mb-10">
            Already have an account?
            <Link href="/sign-in" className="ml-2 font-semibold text-[#867739]">
              Sign In
            </Link>
          </div>

          {/* Heading */}

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="flex items-center flex-1 max-w-10 sm:max-w-20">
                <div className="h-[1px] flex-1 bg-[#867739]" />

                <div className="w-2 h-2 rounded-full bg-[#867739]" />
              </div>

              <p className="mx-4 uppercase tracking-widest text-[#867739] text-sm sm:text-base">
                Welcome
              </p>

              <div className="flex items-center flex-1 max-w-10 sm:max-w-20">
                <div className="w-2 h-2 rounded-full bg-[#867739]" />

                <div className="h-[1px] flex-1 bg-[#867739]" />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif">Create Your Account</h1>

            <p className="text-[#454343] mt-2 sm:mt-3 text-sm sm:text-base md:text-lg">
              Fill in the details below to get started
            </p>
          </div>

          {/* ===========================
                  FORM
          ============================ */}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 sm:mt-8 md:mt-10 space-y-4 sm:space-y-5">
            {/* ===================
                First & Last Name
            ==================== */}

            <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="font-medium text-[#2C2C2C]">
                  First Name*
                </label>

                <div className="relative mt-2">
                  <input
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    aria-invalid={errors.firstName ? "true" : "false"}
                    placeholder="Enter Your First Name"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <User
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="font-medium text-[#2C2C2C]">Last Name*</label>

                <div className="relative mt-2">
                  <input
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    aria-invalid={errors.lastName ? "true" : "false"}
                    placeholder="Enter Your Last Name"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <User
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* ===================
                    EMAIL
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">
                Email Address*
              </label>

              <div className="relative mt-2">
                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  aria-invalid={errors.email ? "true" : "false"}
                  placeholder="Enter Your Email Address"
                  className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                />

                <Mail
                  size={18}
                  className="absolute right-3 top-3 text-gray-400"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>
            {/* ===================
                    PHONE NUMBER
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">
                Phone Number*
              </label>

              <div className="grid grid-cols-[76px_1fr] sm:grid-cols-[90px_1fr] gap-2 mt-2">
                {/* Country Code */}

                <select
                  {...register("countryCode")}
                  defaultValue="+91"
                  className="h-12 border rounded-md px-1 sm:px-2 text-sm outline-none focus:border-black bg-white"
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+61">🇦🇺 +61</option>
                  <option value="+1-CA">🇨🇦 +1</option>
                </select>

                {/* Phone */}

                <div className="relative">
                  <input
                    type="tel"
                    inputMode="tel"
                    maxLength={20}
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^\+?[0-9]{7,15}$/,
                        message: "Enter a valid phone number (digits only)",
                      },
                    })}
                    aria-invalid={errors.phone ? "true" : "false"}
                    placeholder="Enter Your Phone Number"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <Phone
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
              </div>
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* ===================
                    PASSWORD
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">Password</label>

              <div className="relative mt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  aria-invalid={errors.password ? "true" : "false"}
                  placeholder="Create a password"
                  className="w-full h-12 border rounded-md px-4 pr-16 outline-none focus:border-black"
                />

                <div className="absolute right-3 top-3 flex gap-2">
                  <Lock size={18} className="text-gray-400" />

                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} className="text-gray-400 cursor-pointer" />
                    ) : (
                      <Eye size={18} className="text-gray-400 cursor-pointer" />
                    )}
                  </button>
                </div>
              </div>

              {errors.password ? (
                <p className="mt-1 text-sm text-red-600">
                  {errors.password.message}
                </p>
              ) : (
                <p className="text-xs text-gray-500 mt-2">
                  Minimum 6 characters.
                </p>
              )}
            </div>

            {/* ===================
              CONFIRM PASSWORD
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">
                Confirm Password
              </label>

              <div className="relative mt-2">
                <input
                  type={showConfirm ? "text" : "password"}
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") ||
                      "Passwords do not match",
                  })}
                  aria-invalid={errors.confirmPassword ? "true" : "false"}
                  placeholder="Confirm Password"
                  className="w-full h-12 border rounded-md px-4 pr-16 outline-none focus:border-black"
                />

                <div className="absolute right-3 top-3 flex gap-2">
                  <Lock size={18} className="text-gray-400" />

                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    {showConfirm ? (
                      <EyeOff size={18} className="text-gray-400 cursor-pointer" />
                    ) : (
                      <Eye size={18} className="text-gray-400 cursor-pointer" />
                    )}
                  </button>
                </div>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* ===================
                TERMS
            ==================== */}

            <label className="flex items-start gap-3 text-sm text-gray-600">
              <input
                type="checkbox"
                {...register("agree", {
                  required: "You must accept the terms to continue",
                })}
                className="mt-1 accent-[#867739]"
              />

              <span>
                I agree to the{" "}
                <Link href="/terms" className="text-[#867739] hover:underline">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#867739] hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>
            {errors.agree && (
              <p className="text-sm text-red-600">{errors.agree.message}</p>
            )}

            {/* ===================
                BUTTON
            ==================== */}

            {error && (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-black text-white font-bold rounded-md hover:bg-neutral-800 transition disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          {/* ===========================
                  DIVIDER
          ============================ */}

          <div className="flex items-center gap-4 my-6 sm:my-8">
            <div className="flex-1 h-px bg-black"></div>

            <span className="text-sm text-gray-500">Or</span>

            <div className="flex-1 h-px bg-black"></div>
          </div>

          {/* ===========================
              GOOGLE SIGNUP
          ============================ */}

          <button
            type="button"
            disabled
            title="Social sign-up coming soon"
            className="w-full h-12 border rounded-md flex items-center justify-center gap-3 opacity-50 cursor-not-allowed transition"
          >
            <Image
              src="/images/login/google.svg"
              width={20}
              height={20}
              alt="Google"
            />

            <span className="font-medium">Continue with Google</span>
          </button>

          {/* ===========================
              APPLE SIGNUP
          ============================ */}

          <button
            type="button"
            disabled
            title="Social sign-up coming soon"
            className="w-full h-12 border rounded-md flex items-center justify-center gap-3 mt-4 opacity-50 cursor-not-allowed transition"
          >
            <Image
              src="/images/login/apple.svg"
              width={20}
              height={20}
              alt="Apple"
            />

            <span className="font-medium">Continue with Apple</span>
          </button>

          {/* ===========================
                  FOOTER TEXT
          ============================ */}

          <p className="text-center text-xs text-gray-400 mt-6">
            <Image
              src="/images/login/shild.svg"
              width={12}
              height={12}
              alt=""
              className="inline mr-2"
            />
            You can create an account later for a faster checkout
          </p>
        </div>
      </div>
    </div>
  );
}
