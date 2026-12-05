import React from "react";
import { Grow, Grid, Stack, Typography } from "@mui/material";

import Footer from "../../components/Footer";
import Title from "../../components/Title";
// import Thread1Image from "../../assets/2026/thread-1.webp";
import ProgrammeHighlights from "../../components/highlights/ProgrammeHighlights";
import ProjectCard from "../../components/ProjectCard";
import {
  thread2Events,
} from "../../constants/2027/ProgrammeEvents";
import { COLOURS } from "../../constants/Colours";
import { ELEMENT_PADDING, FONT_SIZES } from "../../constants/Sizes";

const Thread2 = () => {
  return (
    <Stack spacing={0}>
      <Title title="Thread 2: In-Synergy" />
      {/* <Box component="img" src={Thread1Image} sx={{ width: "100%" }} /> */}
      <Stack
        spacing={2}
        sx={{
          backgroundColor: COLOURS.brandTeal,
          paddingInline: "10%",
          paddingBlock: ELEMENT_PADDING,
        }}
      >
        <Grow in timeout={1000} style={{ transformOrigin: "center bottom" }}>
          <Stack spacing={1}>
            <Typography
              variant="h4"
              sx={{
                color: COLOURS.white,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              In-Synergy
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontSize: { md: "16pt" },
                color: COLOURS.white,
                textAlign: "center",
                fontStyle: "italic",
              }}
            >
              Co-Creating Inclusive Futures
            </Typography>
          </Stack>
        </Grow>
        <Grow
          in
          timeout={1000}
          style={{ transformOrigin: "center bottom", transitionDelay: "250ms" }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: { md: FONT_SIZES.descriptionText }, color: COLOURS.white, textAlign: "justify" }}>
              Highlighting how heritage and culture shape communities in a rapidly changing world, 
              this thread explores the importance of developing soft skills and cultural awareness 
              in building a more equitable shared future. Through conversations on cultural expressions 
              and preservation, this thread aims to foster meaningful interactions between people and 
              places while deepening understanding of the diverse perspectives across ASEAN. The thread 
              also showcases student workplace readiness through internships and projects with industry 
              and community partners, where students develop professional, communication, and intercultural 
              competencies while applying their learning to real-world contexts. 
            </Typography>
          </Stack>
        </Grow>
      </Stack>

      <div id="MPR2" style={{ marginBottom: "32px" }}>
        <ProgrammeHighlights
          title="Thread 2 Presentations"
          subtitle="MPR 2 (Level 3, RVRC Block G)"
          events={thread2Events}
        />

        <Stack spacing={2} sx={{ px: { xs: "5%", md: "10%" } }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", color: COLOURS.brandPurple, textAlign: "center" }}>
            Presentation Abstracts
          </Typography>
          <Grid container spacing={2}>
            {thread2Events.filter((event) => event.abstract).map((project) => (
              <Grid item xs={12} md={6} key={project.titles[0]} sx={{ display: "flex" }}>
                <ProjectCard
                  title={project.titles[0]}
                  subtitle={project.course}
                  presenters={project.locations}
                  abstract={project.abstract}
                />
              </Grid>
            ))}
          </Grid>
        </Stack>
      </div>

      <Footer />
    </Stack>
  );
};

export default Thread2;
