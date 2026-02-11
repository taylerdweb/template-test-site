import { redirectToPreviewURL } from "@prismicio/next";
import type { FilledContentRelationshipField } from "@prismicio/client";
import { getPrismicClientForPreview } from "@/lib/cms/prismic";

function linkResolver(doc: FilledContentRelationshipField): string {
  const lang = doc.lang ?? "sv";
  const type = doc.type;
  const uid = doc.uid ?? "";
  if (type === "page") return uid === "home" ? `/${lang}` : `/${lang}/${uid}`;
  if (type === "blog_post") return `/${lang}/blog/${uid}`;
  if (type === "case_study") return `/${lang}/cases/${uid}`;
  return `/${lang}`;
}

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  if (!token) {
    return new Response("Missing token", { status: 400 });
  }
  const client = getPrismicClientForPreview(token);
  return redirectToPreviewURL({
    client,
    request: request as unknown as Parameters<typeof redirectToPreviewURL>[0]["request"],
    linkResolver,
    defaultURL: "/sv",
  });
}
