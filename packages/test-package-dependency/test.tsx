"use client";

import dynamic from "next/dynamic";

const DynamicComponent = dynamic(
  () => import("./dynamic-component").then((mod) => mod.DynamicComponent),
  { ssr: false }
);

export const TestFromDependency = () => <DynamicComponent />;
