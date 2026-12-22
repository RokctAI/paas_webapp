import React from "react";
import { Skeleton } from "@mui/material";

type Props = {
  size?: number;
};

// The next rows of a list while they load: shimmers, never a spinner.
export default function Loader({ size }: Props) {
  if (size) {
    return <Skeleton variant="rounded" animation="wave" width={size * 3} height={size} />;
  }
  return (
    <div
      aria-busy="true"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 16,
        padding: "10px 0",
      }}
    >
      {[0, 1, 2, 3].map((item) => (
        <Skeleton key={item} variant="rounded" animation="wave" height={120} />
      ))}
    </div>
  );
}
