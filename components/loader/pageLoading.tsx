import React from "react";
import { Skeleton } from "@mui/material";
import cls from "./loading.module.scss";

type Props = {};

// A shop's page while it loads: the top bar, the banner, the name and the
// products as they will look, never a spinner.
export default function PageLoading({}: Props) {
  return (
    <div className={cls.pageLoading} aria-busy="true">
      <Skeleton variant="rounded" animation="wave" height={48} />
      <Skeleton variant="rounded" animation="wave" height={220} />
      <Skeleton variant="text" animation="wave" width={220} height={40} />
      <div className={cls.cards}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
          <Skeleton key={item} variant="rounded" animation="wave" height={200} />
        ))}
      </div>
    </div>
  );
}
