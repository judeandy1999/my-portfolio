import React from "react";

type SectionContainerProps = {
  title: string;
  children: React.ReactNode;
};

export default function SectionContainer({ title, children }: SectionContainerProps) {
  return (
    <section className="py-12 px-6 2xl:px-[8rem]">
      <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">{title}</h2>
      <div>{children}</div>
    </section>
  );
}