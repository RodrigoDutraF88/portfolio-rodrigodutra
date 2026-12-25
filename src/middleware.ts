import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // /health has no locale prefix
  matcher: ["/((?!api|health|_next|_vercel|.*\\..*).*)"],
};
