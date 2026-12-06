import * as React from "react";
import {
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
  TimelineDot,
} from "@mui/lab";
import { Stack, Typography } from "@mui/material";

const TimelineEvent = ({
  time,
  titles,
  locations,
  icon,
  iconBackgroundColor,
}) => {
  return (
    <TimelineItem>
      <TimelineOppositeContent
        sx={{ m: "auto 0", fontSize: { xs: "0.75rem", md: "1rem" } }}
        variant="body2"
        color="text.secondary"
        fontFamily={"Jost"}
      >
        {time}
      </TimelineOppositeContent>
      <TimelineSeparator>
        <TimelineConnector />
        <TimelineDot sx={{ background: iconBackgroundColor }}>
          {icon}
        </TimelineDot>
        <TimelineConnector />
      </TimelineSeparator>
      <TimelineContent sx={{ py: "12px", px: 2 }}>
        {zipParallelSessions(titles, locations)}
      </TimelineContent>
    </TimelineItem>
  );
};

const zipParallelSessions = (titles, locations) =>
  titles.map((title, i) => {
    const location = locations[i];
    return (
      <Stack key={i}>
        <Typography
          variant="h6"
          sx={{ fontSize: { xs: "0.875rem", md: "1.125rem" }, fontWeight: "bold" }}
        >
          {title}
        </Typography>
        <Typography sx={{ fontSize: { xs: "0.75rem", md: "1rem" }, mb: "10px" }}>
          {location}
        </Typography>
      </Stack>
    );
  });

export default TimelineEvent;
