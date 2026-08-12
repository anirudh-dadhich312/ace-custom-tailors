"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Mail, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

type LoginData = {
  email: string;
  password: string;
  remember: boolean;
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>();
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: LoginData) => {
    setLoading(true);
    setError("");
    try {
      await login(data.email, data.password);
      router.push("/my-account/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] grid lg:grid-cols-2 bg-white">

      {/* LEFT IMAGE */}

      <div className="relative hidden lg:block">

        <Image
          src="/images/login/login-banner.png"
          alt="Tailored"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute bottom-[40%] left-10 text-white">

          <h1 className="text-5xl font-light tracking-[8px]">
            TAILORED
          </h1>

          <h2 className="text-3xl text-[#B5882C] tracking-[5px]">
            TO PERFECTION
          </h2>

          <p className="mt-6 text-xl">
            Every stitch. Every detail.
            <br />
            Just for you.
          </p>

        </div>

      </div>

      {/* RIGHT */}

      <div className="flex items-center justify-center px-5 sm:px-8 py-8 sm:py-10">

        <div className="w-full max-w-md">

          <div className="text-right text-xs sm:text-sm mb-6 sm:mb-10">

            New to Ace Custom?

            <Link
              href="/sign-up"
              className="ml-2 text-[#867739] font-semibold"
            >
              CREATE ACCOUNT
            </Link>

          </div>

          <div className="text-center">

            <div className="flex items-center justify-center mb-2">
            {/* Left Line */}
            <div className="flex items-center flex-1 max-w-10 sm:max-w-24">
                <div className="h-[1px] flex-1 bg-[#867739]"></div>
                <div className="w-2 h-2 rounded-full bg-[#867739] "></div>
            </div>

            {/* Text */}
            <p className="mx-4 text-[#867739] text-sm sm:text-lg md:text-xl tracking-widest uppercase whitespace-nowrap">
                Welcome Back
            </p>

            {/* Right Line */}
            <div className="flex items-center flex-1 max-w-10 sm:max-w-24">
                <div className="w-2 h-2 rounded-full bg-[#867739] "></div>
                <div className="h-[1px] flex-1 bg-[#867739]"></div>
            </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif">
              SIGN IN
            </h1>

            <p className="text-[#454343] text-sm sm:text-base md:text-xl mt-2 sm:mt-3">
              Please Sign in to continue your account
            </p>

          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 sm:mt-8 md:mt-10 space-y-4 sm:space-y-6"
          >

            {/* Email */}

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
                  className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
                />

                <Mail
                  className="absolute right-3 top-3 text-gray-400"
                  size={18}
                />

              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* Password */}

            <div>

              <label className="font-medium text-[#2C2C2C]">
                Password*
              </label>

              <div className="relative mt-2">

                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                  })}
                  aria-invalid={errors.password ? "true" : "false"}
                  placeholder="Enter Your Password"
                  className="w-full border rounded-md h-12 px-4 pr-10 outline-none focus:border-black"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-3 text-gray-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}

            </div>

            {/* Remember */}

            <div className="flex justify-between items-center text-xs sm:text-sm gap-2">

              <label className="flex items-center gap-2">

                <input
                  type="checkbox"
                  {...register("remember")}
                />

                Remember Me

              </label>

              <Link
                href="/forgot-password"
                className="text-[#867739]"
              >
                Forgot Password?
              </Link>

            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-black text-white font-bold rounded-md hover:bg-neutral-800 transition disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>

          </form>

          {/* Divider */}

          <div className="flex items-center gap-4 my-6 sm:my-8">

            <div className="flex-1 h-px bg-black" />

            <span>Or</span>

            <div className="flex-1 h-px bg-black" />

          </div>

          {/* Google — OAuth not configured yet; disabled so it doesn't mislead */}

          <button
            type="button"
            disabled
            title="Social sign-in coming soon"
            className="w-full border rounded-md h-12 flex items-center justify-center gap-3 opacity-50 cursor-not-allowed"
          >

            <Image
              src="/images/login/google.svg"
              width={20}
              height={20}
              alt=""
            />

            Continue with Google

          </button>

          {/* Apple — OAuth not configured yet; disabled */}

          <button
            type="button"
            disabled
            title="Social sign-in coming soon"
            className="w-full border rounded-md h-12 flex items-center justify-center gap-3 mt-4 opacity-50 cursor-not-allowed"
          >

            <Image
              src="/images/login/apple.svg"
              width={20}
              height={20}
              alt=""
            />

            Continue with Apple

          </button>

          {/* Guest — real: continue to the site without an account */}

          <button
            type="button"
            onClick={() => router.push("/")}
            className="w-full border rounded-md h-12 flex items-center justify-center gap-3 mt-4 hover:bg-gray-50"
          >
            <Image
              src="/images/login/user.svg"
              width={20}
              height={20}
              alt=""
            />
            Continue As a Guest

          </button>

          <p className="text-center text-xs text-gray-400 mt-5">
            You can create an account later for a faster checkout
          </p>

        </div>

      </div>

    </div>
  );
}