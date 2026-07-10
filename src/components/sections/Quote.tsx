"use client";

import DotPattern from "@/components/ui/dot-pattern-1";

export function Quote() {
  return (
    <>
      <div className="mx-auto mb-10 max-w-7xl px-6 md:mb-20 xl:px-0 mt-20">
        <div className="relative flex flex-col items-center border border-accent">
          <DotPattern width={5} height={5} />

          <div className="absolute -left-1.5 -top-1.5 h-3 w-3 bg-accent text-white" />
          <div className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-accent text-white" />
          <div className="absolute -right-1.5 -top-1.5 h-3 w-3 bg-accent text-white" />
          <div className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-accent text-white" />

          <div className="relative z-20 mx-auto max-w-7xl rounded-[40px] py-6 md:p-10 xl:py-20 bg-background/80 backdrop-blur-sm">
            <p className="md:text-md text-xs text-accent lg:text-lg xl:text-2xl">
              We believe
            </p>
            <div className="text-2xl tracking-tighter md:text-5xl lg:text-7xl xl:text-8xl">
              <div className="flex gap-1 md:gap-2 lg:gap-3 xl:gap-4">
                <h1 className="font-semibold">"Finance should be</h1>
                <p className="font-thin">easy to</p>
              </div>
              <div className="flex gap-1 md:gap-2 lg:gap-3 xl:gap-4">
                <p className="font-thin">understand</p>
                <h1 className="font-semibold">because</h1>
                <p className="font-thin">clear</p>
              </div>
              <div className="flex gap-1 md:gap-2 lg:gap-3 xl:gap-4">
                <p className="font-thin">numbers</p>
                <h1 className="font-semibold">are quicker to</h1>
              </div>
              <h1 className="font-semibold">scale..."</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Quote;
