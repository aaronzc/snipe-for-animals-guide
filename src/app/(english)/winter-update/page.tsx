import { localePageMetadata } from "@/lib/i18n/metadata";
import { PageView } from "@/views/PageView";

export const metadata = localePageMetadata("en", "/winter-update");

export default function Page() {
  return <PageView locale="en" basePath="/winter-update" />;
}