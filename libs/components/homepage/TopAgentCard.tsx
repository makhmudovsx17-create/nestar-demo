import React from "react";
import { Stack } from "@mui/material";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const TopAgentCard = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return <Stack>TOP AGENT CARD MOBILE</Stack>;
  } else {
    return (
      <Stack className="top-agent-card">
        <img src="/img/profile/girl.svg" alt="" />

        <strong>Rose</strong>
        <span>Agent</span>
      </Stack>
    );
  }
};

export default TopAgentCard;
