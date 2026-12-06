import { ViewTransition } from "react";

/**
 * Re-mounts on every navigation, so each page fades out and the next rises in.
 * The header carries its own transition name and stays put.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
