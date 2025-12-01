import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={100} height={20} priority />
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-6xl">Welcome To E-Receipt</h1>
        <p className="mt-6 text-lg text-zinc-600 dark:text-zinc-400">
          Development will begin in next deployment phase. Stay tuned! This is the main page located at{" "}
        </p>
      </main>
    </div>
  );
}
