import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";
import { isAdminEnabled } from "@/lib/content";

const keystatic = makeRouteHandler({ config });

/**
 * GitHub accounts that may sign in to the CMS. Saving is additionally limited by
 * GitHub itself: only accounts with write access to the repository can commit.
 */
const allowedUsers = (process.env.KEYSTATIC_ALLOWED_USERS ?? "tim-lpb")
    .split(",")
    .map((user) => user.trim().toLowerCase())
    .filter(Boolean);

const ACCESS_TOKEN_COOKIE = "keystatic-gh-access-token";

/** Routes where Keystatic hands out a GitHub token as a cookie. */
const tokenRoutes = ["/api/keystatic/github/oauth/callback", "/api/keystatic/github/refresh-token"];

function notFound() {
    return new Response("Not Found", { status: 404 });
}

async function getGitHubLogin(token: string) {
    const res = await fetch("https://api.github.com/user", {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
        cache: "no-store",
    });
    if (!res.ok) return null;
    const user = (await res.json()) as { login?: string };
    return user.login?.toLowerCase() ?? null;
}

async function handle(request: Request, handler: (req: Request) => Promise<Response>) {
    // Without GitHub storage the CMS only runs locally: in production the API
    // would otherwise expose the local file system handler.
    if (!isAdminEnabled()) return notFound();

    const response = await handler(request);
    if (!tokenRoutes.includes(new URL(request.url).pathname)) return response;

    // Only let allowed accounts keep the GitHub token that unlocks the admin UI.
    const tokenCookie = response.headers
        .getSetCookie()
        .find((cookie) => cookie.startsWith(`${ACCESS_TOKEN_COOKIE}=`));
    if (!tokenCookie) return response;

    const token = decodeURIComponent(tokenCookie.slice(ACCESS_TOKEN_COOKIE.length + 1).split(";")[0]);
    const login = await getGitHubLogin(token);
    if (login && allowedUsers.includes(login)) return response;

    return new Response("This account is not allowed to use the CMS.", { status: 403 });
}

export function GET(request: Request) {
    return handle(request, keystatic.GET);
}

export function POST(request: Request) {
    return handle(request, keystatic.POST);
}
