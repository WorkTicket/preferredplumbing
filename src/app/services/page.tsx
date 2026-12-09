import type { Metadata } from "next";
import { withSocialMetadata } from "@/lib/metadata";
import { seoH1, seoMetadata } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { ServicesExplorer } from "@/components/ServicesExplorer";

export const metadata: Metadata = seoMetadata(
  "/services/",
  withSocialMetadata({
    title: "Plumbing Services",
    description:
      "Emergency plumbing, water heaters, drains, radiant heat, heated driveways, septic, and new construction. Free estimates — call 208-290-3889.",
    alternates: {
      canonical: "/services/",
    },
  }),
);

export default function Page() {
  return (
    <>
      <section className={"pagehero"}>
        <div className={"wrap"}>
          <div className={"bread"}>
            <a href={"/"}>{"Home"}</a>
            <Icon name="arrow" />
            <span>{"Our services"}</span>
          </div>
          <div className={"hero-grid"}>
            <div>
              <div className={"eyebrow"}>{"Our services"}</div>
              <h1 className="seo-h1">
                {seoH1("/services/") ?? "Plumbing services"}
              </h1>
              <p>
                {
                  "All the plumbing expertise your home or business needs, from one owner-operated team."
                }
              </p>
              <div className={"actions"}>
                <a className={"btn"} href={"/contact/"}>
                  {"Get a free estimate "}
                  <Icon name="arrow" />
                </a>
                <a
                  href={"tel:2082903889"}
                  style={{ fontWeight: "800", fontSize: "14px" }}
                >
                  {"208-290-3889"}
                </a>
              </div>
            </div>
            <img
              className={"cutout"}
              src={"/assets/tools-services.webp"}
              alt={"Big builds.  Everyday fixes."}
              fetchPriority={"high"}
              width={960}
              height={827}
            />
          </div>
        </div>
      </section>
      <ServicesExplorer />
      <section className={"cta-band"}>
        <div className={"wrap"}>
          <div>
            <div className={"eyebrow cyan"}>{"Let’s get it handled."}</div>
            <h2>{"Your plumbing. Let's get it handled."}</h2>
            <p>
              {"Tell us what you need. We’ll help you work out the next step."}
            </p>
          </div>
          <a className={"btn"} href={"/contact/"}>
            {"Request a free estimate "}
            <Icon name="arrow" />
          </a>
        </div>
      </section>
    </>
  );
}
