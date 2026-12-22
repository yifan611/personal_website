import { Approach } from "@/components/home/Approach";
import { Exploring } from "@/components/home/Exploring";
import { Hero } from "@/components/home/Hero";
import { Now } from "@/components/home/Now";
import { SelectedWork } from "@/components/home/SelectedWork";
import { DocumentTitle } from "@/components/site/DocumentTitle";
import { site } from "@/content/site";

export function HomePage() {
  return (
    <>
      <DocumentTitle title={site.home.title} description={site.home.description} />
      <Hero />
      <Now />
      <SelectedWork />
      <Approach />
      <Exploring />
    </>
  );
}
