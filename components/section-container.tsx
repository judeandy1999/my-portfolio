import React from "react";

type SectionContainerProps = {
  title: string;
  children: React.ReactNode;
};

export default function SectionContainer({ title, children }: SectionContainerProps) {
  return (
    <section className="py-12 px-4 2xl:px-[6rem]">
      <h2 className="dark:text-gray-200 text-4xl font-bold mb-12 text-center text-gray-800">{title}</h2>
      <div>{children}</div>
    </section>
  );
}