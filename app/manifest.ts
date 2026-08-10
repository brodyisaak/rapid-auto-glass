import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rapid Auto Glass",
    short_name: "Rapid Auto Glass",
    description: "Vehicle-glass service information and appointment requests in Coquitlam.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f5f2",
    theme_color: "#d5222a",
  };
}
