"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { social_links } from "./static-content";
import { USER } from "@/data/user.data";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";

export function UserInfo() {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <>
      <div className="flex gap-4 lg:mt-6 select-none selection-none">
        <div className="relative select-none">
          <div className="rounded-full border-none max-h-[96px] max-w-[96px] overflow-hidden cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setIsImageOpen(true)}>
            <Image
              src={USER.avatar}
              height={96}
              width={96}
              sizes="(max-width: 768px) 64px, 96px"
              alt={`${USER.displayName} profile picture`}
              className="rounded-full hover:transition-transform scale-110 hover:scale-125 duration-300 ease-in-out bg-slate-500 object-cover"
              priority
            />
          </div>
        </div>

        {/* Animated About */}
        <div className="flex flex-col gap-2">
          <h1 className="lg:text-xl">Hey👋, I&apos;m {USER.displayName}</h1>
          <h2 className="max-lg:text-sm">
            {USER.jobTitle} | {USER.address}
          </h2>

          <div className="flex gap-x-2">
            {social_links.map((link, idx) => (
              <Tooltip key={idx}>
                <TooltipTrigger asChild>
                  <Link
                    href={link.url}
                    target="_blank"
                    className="rounded-full p-1"
                    aria-label={link.name}
                  >
                    <link.icon
                      aria-hidden="true"
                      size={16}
                      className="text-zinc-900 dark:text-zinc-300"
                    />
                  </Link>
                </TooltipTrigger>

                <TooltipContent>
                  <p>{link.name}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>

      {/* Image Popup Modal with Circular Image and Website Background */}
      {isImageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setIsImageOpen(false)}
        >
          {/* Circular Image Container */}
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsImageOpen(false)}
              className="absolute -top-12 right-0 text-white text-3xl font-bold hover:text-gray-300 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
            <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl">
              <Image
                src={USER.avatar}
                fill
                alt={`${USER.displayName} profile picture`}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
