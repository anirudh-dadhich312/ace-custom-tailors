"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Mail, Eye, Phone, Lock, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type SignupData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
};

export default function SignupForm() {
  const { register, handleSubmit } = useForm<SignupData>();
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: SignupData) => {
    setError("");
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      // Strapi requires a username — build one from the name (fallback: email).
      const username =
        `${data.firstName ?? ""}${data.lastName ?? ""}`.trim() ||
        data.email.split("@")[0];
      await registerUser(username, data.email, data.password);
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

      <div className="flex items-center justify-center px-8 py-10">
        <div className="w-full max-w-xl">
          {/* Top Text */}

          <div className="text-right text-sm mb-10">
            Already have an account?
            <Link href="/sign-in" className="ml-2 font-semibold text-[#867739]">
              Sign In
            </Link>
          </div>

          {/* Heading */}

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="flex items-center flex-1 max-w-20">
                <div className="h-[1px] flex-1 bg-[#867739]" />

                <div className="w-2 h-2 rounded-full bg-[#867739]" />
              </div>

              <p className="mx-4 uppercase tracking-widest text-[#867739]">
                Welcome
              </p>

              <div className="flex items-center flex-1 max-w-20">
                <div className="w-2 h-2 rounded-full bg-[#867739]" />

                <div className="h-[1px] flex-1 bg-[#867739]" />
              </div>
            </div>

            <h1 className="text-5xl font-serif">Create Your Account</h1>

            <p className="text-[#454343] mt-3 text-lg">
              Fill in the details below to get started
            </p>
          </div>

          {/* ===========================
                  FORM
          ============================ */}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
            {/* ===================
                First & Last Name
            ==================== */}

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="font-medium text-[#2C2C2C]">
                  First Name*
                </label>

                <div className="relative mt-2">
                  <input
                    {...register("firstName", { required: true })}
                    required
                    placeholder="Enter Your First Name"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <User
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="font-medium text-[#2C2C2C]">Last Name*</label>

                <div className="relative mt-2">
                  <input
                    {...register("lastName", { required: true })}
                    required
                    placeholder="Enter Your Last Name"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <User
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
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
                  {...register("email", { required: true })}
                  required
                  placeholder="Enter Your Email Address"
                  className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                />

                <Mail
                  size={18}
                  className="absolute right-3 top-3 text-gray-400"
                />
              </div>
            </div>
            {/* ===================
                    PHONE NUMBER
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">
                Phone Number*
              </label>

              <div className="grid grid-cols-[90px_1fr] gap-2 mt-2">
                {/* Country Code */}

                <select className="h-12 border rounded-md px-2 outline-none focus:border-black bg-white">
                  <option>🇮🇳 +91</option>
                  <option>🇺🇸 +1</option>
                  <option>🇬🇧 +44</option>
                  <option>🇦🇺 +61</option>
                  <option>🇨🇦 +1</option>
                </select>

                {/* Phone */}

                <div className="relative">
                  <input
                    {...register("phone", { required: true })}
                    required
                    placeholder="Enter Your Phone Number"
                    className="w-full h-12 border rounded-md px-4 pr-10 outline-none focus:border-black"
                  />

                  <Phone
                    size={18}
                    className="absolute right-3 top-3 text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* ===================
                    PASSWORD
            ==================== */}

            <div>
              <label className="font-medium text-[#2C2C2C]">Password</label>

              <div className="relative mt-2">
                <input
                  type="password"
                  {...register("password", { required: true, minLength: 6 })}
                  required
                  minLength={6}
                  placeholder="Create a password"
                  className="w-full h-12 border rounded-md px-4 pr-16 outline-none focus:border-black"
                />

                <div className="absolute right-3 top-3 flex gap-2">
                  <Lock size={18} className="text-gray-400" />

                  <Eye size={18} className="text-gray-400 cursor-pointer" />
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Minimum 8 characters with uppercase, lowercase, number & symbol
              </p>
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
                  type="password"
                  {...register("confirmPassword", { required: true })}
                  required
                  placeholder="Confirm Password"
                  className="w-full h-12 border rounded-md px-4 pr-16 outline-none focus:border-black"
                />

                <div className="absolute right-3 top-3 flex gap-2">
                  <Lock size={18} className="text-gray-400" />

                  <Eye size={18} className="text-gray-400 cursor-pointer" />
                </div>
              </div>
            </div>

            {/* ===================
                TERMS
            ==================== */}

            <label className="flex items-start gap-3 text-sm text-gray-600">
              <input
                type="checkbox"
                {...register("agree", { required: true })}
                required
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

          <div className="flex items-center gap-4 my-8">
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
