"use client";
import Image from "next/image";
import EventCard from "@/components/card";
import events from "@/data/event.json";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-100 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/window.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center mt-10 gap-6 text-center sm:items-start sm:text-left">
          <h1 className="text-5xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Welcome to the Event App.
          </h1>
          <div className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            This is a simple event app that allows you to create, manage, and attend events. <br />
            Click here to get started: {" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
               Event center
            </a>            
          </div>
        </div>

        <div className="w-full flex flex-wrap items-center mt-10 gap-6 text-center sm:items-start sm:text-left">
          {events.map((event, index) => (
            <EventCard key={index} event={event} />
          ))}
        </div>
      </main>
    </div>
  );
}
