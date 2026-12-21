"use client";

import dynamic from "next/dynamic";

const OnchainProviders = dynamic(
  () => import("@/components/onchainkit/onchain-providers"),
  {
    ssr: false,
  }
);

export default OnchainProviders;
