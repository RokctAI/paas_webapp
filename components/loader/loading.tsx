import React from "react";
import { Skeleton } from "@mui/material";
import cls from "./loading.module.scss";

type Props = {};

// Lies over the part of the page that is loading and shimmers in its shape.
export default function Loading({}: Props) {
  return (
    <div className={cls.loading} aria-busy="true">
      <Skeleton variant="rectangular" animation="wave" width="100%" height="100%" />
    </div>
  );
}
