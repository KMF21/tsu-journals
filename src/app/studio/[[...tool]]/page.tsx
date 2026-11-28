/**
 * Embedded Sanity Studio, served at /studio.
 * Content editors sign in with their Sanity account; the public never sees this route.
 */
import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
