"use client";

import Image from "next/image";
import Link from "next/link";
import { playfair_display } from "../fonts";
import PasswordInput from "../password-input";
import { useActionState, useState } from "react";
import { authenticate } from "@/app/lib/actions";
import { useSearchParams } from "next/navigation";
import clsx from "clsx";
import { Ellipsis } from "lucide-react";

export default function LoginSignup() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );
  const [isSignup, setIsSignup] = useState(false);
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/products";
  const text = isSignup ? "register" : "login";

  return (
    <div className="rounded-2xl overflow-hidden w-5xl shadow-2xl">
      <div className="flex w-full bg-white ">
        <div className="w-1/2 relative ">
          <Image
            src="/login-image.jpg"
            alt="login image"
            width={500}
            height={600}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <p
            className={`${playfair_display.className}   absolute  text-white top-1/2 left-15 text-4xl`}
          >
            Get 20% off <br /> when you Signup
          </p>
        </div>
        <div className="p-4 flex-1/2">
          <div className="text-center mb-10">
            <h2 className="text-5xl mb-9 mt-10">HI there</h2>
            <p className="my-5">
              Welcome to <span className="font-bold">Threaded</span>, so happy
              to see you!
            </p>
            <p className="text-[#726e6e] text-sm">
              {isSignup ? "Already have an account ?" : "Not a member ?"}
              <button
                onClick={() => setIsSignup(!isSignup)}
                className="pl-2 text-blue-600 hover:underline cursor-pointer"
              >
                {isSignup ? "Login!" : "Sign Up!"}
              </button>
            </p>
          </div>
          <form
            className="mr-auto ml-auto px-13 max-w-100  w-full "
            action={formAction}
          >
            <div className="grid gap-y-4">
              {isSignup && (
                <div className="grid">
                  <label
                    className="font-bold tracking-wider pl-1 text-[#514f4f] text-sm"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    required
                    className="border rounded-md py-1.5 pl-3 text-gray-700  focus:border-black focus:outline focus:outline-black mt-1"
                    type="name"
                    name="name"
                    id="name"
                    placeholder="Enter Name"
                  />
                </div>
              )}
              <div className="grid">
                <label
                  className="font-bold tracking-wider pl-1 text-[#514f4f] text-sm"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  required
                  className="border rounded-md py-1.5 pl-3 text-gray-700  focus:border-black focus:outline focus:outline-black mt-1"
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter Email"
                />
              </div>
              {/* <p>Please enter a valid email format</p> */}
              <PasswordInput />
            </div>
            <input type="hidden" name="redirectTo" value={callbackUrl} />
            <input type="hidden" name={text} />
            {errorMessage && (
              <>
                <p className="text-sm ml-2 mt-1 text-red-500">{errorMessage}</p>
              </>
            )}
            <button
              aria-disabled={isPending}
              className={clsx(
                "block bg-black w-full text-white p-2 rounded-md mt-5 tracking-wider cursor-pointer transition-all duration-200",
                isPending && "bg-gray-400",
              )}
            >
              {isPending ? (
                <Ellipsis className="animate-ping ml-auto mr-auto" />
              ) : (
                text.slice(0, 1).toUpperCase() + text.slice(1)
              )}
            </button>
            {!isSignup && (
              <Link
                href="/signup"
                className="text-blue-600 text-center block mt-4 hover:underline text-sm cursor-pointer"
              >
                Forgot Password?
              </Link>
            )}
            <div
              className="flex h-8 items-end space-x-1"
              aria-live="polite"
              aria-atomic="true"
            ></div>
          </form>
        </div>
      </div>
    </div>
  );
}
