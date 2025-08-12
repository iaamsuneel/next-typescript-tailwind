import React from "react";
interface CalenderUIProps {
  item: number;
}
export default function CalenderUI({ item }: CalenderUIProps) {
  return <div className="text-center font-semibold">{item}</div>;
}
