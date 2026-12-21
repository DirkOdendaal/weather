import React, { FC } from "react";

const WeatherDetail: FC<{
  label: string;
  value: string;
}> = ({ label, value }) => {
  return (
    <div>
      <dt className="text-sm text-foreground/60">{label}</dt>
      <dd className="font-mono text-base tabular-nums">{value}</dd>
    </div>
  );
};

export default WeatherDetail;
