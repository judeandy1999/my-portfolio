import Intro from "@/components/intro";
import WorkCards from "@/components/work-cards";

export default function Home() {
  return (
    <main className="pt-28 px-6 sm:px-10 lg:px-[12rem]">
      <Intro />
      <WorkCards></WorkCards>
    </main>
  );
}
