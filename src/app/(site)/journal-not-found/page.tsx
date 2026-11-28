import { notFound } from "next/navigation";

/**
 * Target of the proxy rewrite for unknown journal addresses. Calling notFound()
 * at prerender time makes this a static 404 page, served with a real 404 status.
 */
export default function JournalNotFoundPage() {
  notFound();
}
