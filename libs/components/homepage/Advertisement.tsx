import React from "react";
import { Stack } from "@mui/material";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";

const Advertisement = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return <Stack>ADVERTISEMENT MOBILE</Stack>;
  } else {
    return (
      <Stack className={"video-frame"}>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        >
          <source src="/video/ads.mov" type="video/mp4" />
        </video>
      </Stack>
    );
  }
};

export default Advertisement;
