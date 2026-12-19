"use client";

import { Calendar, Group } from "@boxicons/react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Day = {
  contributionCount: number;
  date: string;
};

type Week = {
  contributionDays: Day[];
};

type GithubStats = {
  followers: number;
  repos: number;
  joinedYear: number;
  contributions?: {
    totalContributions: number;
    weeks: Week[];
  };
};

type StatKey = "repos" | "contributions" | "followers" | "joinedYear";

export default function GithubDetail() {
  const [github, setGithub] = useState<GithubStats | null>(null);
  const [weeks, setWeeks] = useState<Day[][]>([]);
  const [total, setTotal] = useState(0);

  const parentRef = useRef<HTMLDivElement>(null);

  const getColor = (count: number) => {
    if (count === 0) return "bg-amber-50";
    if (count < 3) return "bg-amber-200";
    if (count < 6) return "bg-amber-400";
    if (count < 10) return "bg-amber-600";
    return "bg-amber-800";
  };

  const getMonth = (dateStr: string) => {
    return new Date(dateStr).toLocaleString("en-US", { month: "short" });
  };

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/github", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) return null;
        return res.json() as Promise<GithubStats>;
      })
      .then((data) => {
        if (!data) return;
        const rawWeeks = Array.isArray(data.contributions?.weeks)
          ? data.contributions.weeks
          : [];
        setWeeks(
          rawWeeks.map((w) =>
            Array.isArray(w?.contributionDays) ? w.contributionDays : []
          )
        );
        setTotal(Number(data.contributions?.totalContributions) || 0);
        setGithub({
          repos: Number(data.repos) || 0,
          followers: Number(data.followers) || 0,
          joinedYear: Number(data.joinedYear) || 0,
        });
      })
      .catch(() => {
        // Ignore abort / network errors so the section degrades gracefully
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const container = parentRef.current;
    if (!container || !github) return;

    gsap.registerPlugin(ScrollTrigger);

    const targets: Record<StatKey, number> = {
      repos: Number(github.repos) || 0,
      contributions: Number(total) || 0,
      followers: Number(github.followers) || 0,
      joinedYear: Number(github.joinedYear) || 0,
    };

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(".animcount");

      elements.forEach((el) => {
        const key = el.dataset.stat as StatKey | undefined;
        const targetVal = key ? targets[key] : 0;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: targetVal,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.floor(obj.val));
          },
        });
      });
    }, parentRef);

    return () => ctx.revert();
  }, [github, total]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        ref={parentRef}
        className="mt-12 md:mt-14 flex lg:flex-row flex-col border-y border-stone-300 overflow-hidden"
      >
        <div className="flex flex-col">
          <div className="flex flex-1">
            <div className="flex flex-col p-4 sm:p-6 pb-6 sm:pb-8 border-b border-e border-stone-300 min-w-0 lg:min-w-45 w-full lg:max-w-45">
              <div className="flex items-center text-stone-500 text-sm justify-between">
                <span>{"<>"}</span>
                <span className="text-xs">REPOS</span>
              </div>
              <span
                className="md:text-5xl sm:text-4xl text-3xl mt-3 sm:mt-4 tabular-nums animcount"
                data-stat="repos"
              >
                -
              </span>
              <span className="text-stone-500 text-xs sm:text-base mt-1">Total Repos</span>
            </div>
            <div className="flex flex-col p-4 sm:p-6 pb-6 sm:pb-8 border-b border-stone-300 min-w-0 lg:min-w-45 w-full lg:max-w-45">
              <div className="flex items-center text-stone-500 text-sm justify-between">
                <span>{">_"}</span>
                <span className="text-xs">TOTAL</span>
              </div>
              <span
                className="md:text-5xl sm:text-4xl text-3xl mt-3 sm:mt-4 tabular-nums animcount"
                data-stat="contributions"
              >
                -
              </span>
              <span className="text-stone-500 text-xs sm:text-base mt-1">Contributions</span>
            </div>
          </div>
          <div className="flex flex-1">
            <div className="flex flex-col p-4 sm:p-6 pb-6 sm:pb-8 border-e border-stone-300 min-w-0 lg:min-w-45 w-full lg:max-w-45">
              <div className="flex items-center text-stone-500 text-sm justify-between">
                <span>
                  <Group className="h-4.5 w-4.5" />
                </span>
                <span className="text-xs">FOLLOW</span>
              </div>
              <span
                className="md:text-5xl sm:text-4xl text-3xl mt-3 sm:mt-4 tabular-nums animcount"
                data-stat="followers"
              >
                -
              </span>
              <span className="text-stone-500 text-xs sm:text-base mt-1">Followers</span>
            </div>
            <div className="flex flex-col p-4 sm:p-6 pb-6 sm:pb-8 border-stone-300 min-w-0 lg:min-w-45 w-full lg:max-w-45">
              <div className="flex items-center text-stone-500 text-sm justify-between">
                <span>
                  <Calendar className="h-4.5 w-4.5" />
                </span>
                <span className="text-xs">SINCE</span>
              </div>
              <span
                className="md:text-5xl sm:text-4xl text-3xl mt-3 sm:mt-4 tabular-nums animcount"
                data-stat="joinedYear"
              >
                -
              </span>
              <span className="text-stone-500 text-xs sm:text-base mt-1">Year Joined</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between md:p-8 p-5 sm:p-6 py-7 sm:py-8 lg:border-s border-t lg:border-t-0 w-full border-stone-300 flex-col overflow-hidden">
          <div className="text-stone-500 text-xs">
            <span>CONTRIBUTION MAP</span>
          </div>
          <div className="flex items-center mt-3 pb-4 border-b border-stone-300 justify-between gap-2">
            <span className="md:text-3xl sm:text-2xl text-xl">Last 12 Months</span>
            <span className="p-1 px-3 bg-stone-200 text-xs sm:text-sm border border-stone-300 rounded-4xl tabular-nums shrink-0">
              {total} TOTAL
            </span>
          </div>

          <div className="pt-6">
            {weeks.length > 0 ? (
              <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
                <div className="min-w-[560px]">
                  <div className="grid overflow-hidden grid-flow-col auto-cols-fr mb-2 uppercase text-[10px] text-gray-500">
                    {weeks.map((week, i) => {
                      const firstDate = week?.[0]?.date;
                      const prevDate = i > 0 ? weeks[i - 1]?.[0]?.date : null;
                      if (!firstDate) {
                        return <div key={i} className="text-left" />;
                      }
                      const currentMonth = getMonth(firstDate);
                      const prevMonth = prevDate ? getMonth(prevDate) : null;
                      const show =
                        prevMonth === null ? false : currentMonth !== prevMonth;

                      return (
                        <div key={i} className="text-left">
                          {show ? currentMonth : ""}
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-flow-col pb-8 border-b border-stone-300 auto-cols-fr gap-[2.5px]">
                    {weeks.map((week, i) => (
                      <div key={i} className="grid grid-rows-7 gap-[2.5px]">
                        {week.map((day, j) => (
                          <div
                            key={j}
                            title={`${day.date}: ${day.contributionCount}`}
                            data-cursor-text={`${day.contributionCount} commits`}
                            className={`w-full aspect-square rounded-[3.8px] hover-target transition-transform duration-150 hover:scale-125 ${getColor(
                              day.contributionCount
                            )}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="pb-8 border-b border-stone-300 text-sm text-stone-500 py-10 text-center">
                Contribution heatmap appears automatically when a GitHub token
                is configured.
              </div>
            )}

            <div className="flex mt-4 justify-between items-center">
              <span className="text-xs">LESS</span>
              <div className="w-25">
                <div className="grid grid-flow-col border-stone-300 auto-cols-fr gap-2">
                  {[0, 2, 5, 9, 12].map((count) => (
                    <div
                      key={count}
                      className={`w-full aspect-square rounded-[3.8px] ${getColor(
                        count
                      )}`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-xs">MORE</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
