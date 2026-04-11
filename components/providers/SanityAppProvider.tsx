"use client";

import { SanityApp } from "@sanity/sdk-react";
import { createClient, type ClientConfig } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

const writeToken = process.env.NEXT_PUBLIC_SANITY_API_WRITE_TOKEN;

const sanityConfig = writeToken
  ? [
      {
        projectId,
        dataset,
        auth: {
          clientFactory: (config: ClientConfig) =>
            createClient({
              ...config,
              projectId,
              dataset,
              apiVersion,
              useCdn: false,
              token: writeToken,
            }),
        },
      },
    ]
  : [
      {
        projectId,
        dataset,
      },
    ];

function SanityAppProvider({ children }: { children: React.ReactNode }) {
  return (
    <SanityApp
      config={sanityConfig}
      // We handle the loading state in the Providers component by showing a loading indicator via the dynamic import
      fallback={<div />}
    >
      {children}
    </SanityApp>
  );
}

export default SanityAppProvider;
