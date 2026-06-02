"use client";

import { useParams } from "next/navigation";

export function GetRouteParams() {
  const params = useParams();
  return params.id;
}
