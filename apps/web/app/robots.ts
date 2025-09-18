import { test } from "@repo/test-package";
import type { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
  console.log(test);
  return {
    rules: [
      {
        userAgent: "DatoCmsSearchBot",
        allow: "/",
        disallow: ["/test"],
      },
      // ...(siteMeta.data.site.noIndex === true
      //   ? [{ userAgent: "*", disallow: "/" }]
      //   : []),
    ],
    sitemap: `/sitemap.xml`,
  };
}
