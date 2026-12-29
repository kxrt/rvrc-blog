import React from "react";
import { Grow, Grid, Stack, Typography } from "@mui/material";

import Footer from "../../components/Footer";
import Title from "../../components/Title";
// import Thread1Image from "../../assets/2026/thread-1.webp";
import ProgrammeHighlights from "../../components/highlights/ProgrammeHighlights";
import ProjectCard from "../../components/ProjectCard";
import {
  thread1Events,
} from "../../constants/2027/ProgrammeEvents";
import { COLOURS } from "../../constants/Colours";
import { ELEMENT_PADDING, FONT_SIZES } from "../../constants/Sizes";

const Thread1 = () => {
  return (
    <Stack spacing={0}>
      <Title title="Thread 1: Re-Synergy" />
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
              Re-Synergy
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
              Reimagining Resilient Futures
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
              Presentations in this thread explore the interconnected challenges of environmental sustainability, 
              social equity, and community resilience in Singapore and across the region. They examine the nexus 
              between biodiversity conservation and sustainable development, while considering how policymaking 
              and social structures shape opportunities and strengthen community and environmental resilience. 
              The thread further showcases student workplace readiness through internships and industry-partnered 
              projects that provide authentic learning experiences beyond the classroom. By applying their knowledge 
              to real-world challenges, students are empowered to think critically, develop professional skills, 
              and build their capacity to drive meaningful change in support of the sustainable development goals.
            </Typography>
          </Stack>
        </Grow>
      </Stack>

      <div id="MPR1" style={{ marginBottom: "32px" }}>
        <ProgrammeHighlights
          title="Thread 1 Presentations"
          subtitle="MPR 1 (Level 3, RVRC Block G)"
          events={thread1Events}
        />

        <Stack spacing={2} sx={{ px: { xs: "5%", md: "10%" } }}>
          <Typography variant="h4" sx={{ fontWeight: "bold", color: COLOURS.brandPurple, textAlign: "center" }}>
            Presentation Abstracts
          </Typography>
          <Grid container spacing={2}>
            {thread1Events.filter((event) => event.abstract).map((project) => (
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

export default Thread1;
