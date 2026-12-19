import { NextResponse } from "next/server";

const GITHUB_USERNAME = "nurdiansyahagung10";
const DEFAULT_JOINED_YEAR = 2023;

const EMPTY_CONTRIBUTIONS = {
  totalContributions: 0,
  weeks: [] as {
    contributionDays: {
      contributionCount: number;
      date: string;
    }[];
  }[],
};

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN?.trim();
    const restHeaders: HeadersInit = {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const userRes = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      {
        headers: restHeaders,
        cache: "no-store",
      }
    );

    const user = userRes.ok ? await userRes.json() : null;

    let contributions = EMPTY_CONTRIBUTIONS;

    if (token) {
      const query = `
        query {
          viewer {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    contributionCount
                    date
                  }
                }
              }
            }
          }
        }
      `;

      const gqlRes = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
        cache: "no-store",
      });

      if (gqlRes.ok) {
        const gqlData = await gqlRes.json();
        const calendar =
          gqlData?.data?.viewer?.contributionsCollection?.contributionCalendar;
        if (calendar && Array.isArray(calendar.weeks)) {
          contributions = {
            totalContributions: Number(calendar.totalContributions) || 0,
            weeks: calendar.weeks,
          };
        }
      }
    }

    const joinedYear = user?.created_at
      ? new Date(user.created_at).getFullYear()
      : DEFAULT_JOINED_YEAR;

    return NextResponse.json({
      repos: Number(user?.public_repos) || 0,
      followers: Number(user?.followers) || 0,
      joinedYear: Number.isFinite(joinedYear) ? joinedYear : DEFAULT_JOINED_YEAR,
      contributions,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to fetch GitHub data",
      },
      { status: 500 }
    );
  }
}
