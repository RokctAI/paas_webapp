import React from "react";
import { Skeleton } from "@mui/material";

type Props = {
  width?: number;
};

// The small one, for a pressed button or a row that waits: a bar the shape of
// a short word, shimmering in the colour of the text around it, never a
// spinner.
export default function ShimmerMark({ width = 40 }: Props) {
  return (
    <Skeleton
      animation="wave"
      variant="rectangular"
      width={width}
      height={10}
      sx={{
        borderRadius: "5px",
        bgcolor: "currentColor",
        opacity: 0.45,
        "&::after": {
          background:
            "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent)",
        },
      }}
    />
  );
}
