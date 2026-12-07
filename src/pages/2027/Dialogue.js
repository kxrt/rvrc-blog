import React from "react";
import { Box, Stack, Grow, Typography, Grid } from "@mui/material";

import Title from "../../components/Title";
import Footer from "../../components/Footer";
import { COLOURS } from "../../constants/Colours";
import { ELEMENT_PADDING, FONT_SIZES } from "../../constants/Sizes";

import SpeakerBiography from "../../components/SpeakerBiography";
import humanLibrarySpeakers, { lightningWorkshops } from "../../constants/2027/Programme";
import ProgrammeHighlights from "../../components/highlights/ProgrammeHighlights";
import WorkshopCard from "../../components/WorkshopCard";
import { lightningWorkshopEvents, studentRoundtableEvents, dialogueSessionsEvents } from "../../constants/2027/ProgrammeEvents";

import Movin from "../../assets/2027/movin.webp";

const Dialogue = () => {
  return (
    <Stack>
      <Title title="Dialogue" />
      <Stack
        spacing={2}
        sx={{
          backgroundColor: COLOURS.brandTeal,
          paddingInline: "10%",
          paddingBlock: ELEMENT_PADDING,
        }}
        id="lightning"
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
              Lightning Workshops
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
            Lightning Workshops are short, hands-on sessions where community partners
            share their work through activities such as case studies, skills workshops, and interactive
            scenarios. In two 30-minute sessions, participants can try out the kinds of tasks and processes
            involved in each presenter’s work. With two workshops running simultaneously, participants
            can choose the activity that interests them most.
          </Typography>
          </Stack>
        </Grow>
      </Stack>
      <Box
        sx={{
          backgroundColor: COLOURS.white,
          paddingInline: "10%",
          paddingBlock: ELEMENT_PADDING,
        }}
      >
        <Stack spacing={2}>
          <ProgrammeHighlights 
            title="Lightning Workshop Programme"
            events={lightningWorkshopEvents}
          />
          <Grid container spacing={2} alignItems="stretch">
            {lightningWorkshops.map((workshop) => (
              <Grid item xs={12} md={6} key={workshop.partner} sx={{ display: "flex" }}>
                <WorkshopCard {...workshop} />
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Box>
      <Stack
        spacing={2}
        sx={{
          backgroundColor: COLOURS.brandTeal,
          paddingInline: "10%",
          paddingBlock: ELEMENT_PADDING,
        }}
        id="roundtable"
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
              Student Roundtable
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
            The Student Roundtable will introduce a distinctive forum for engaging with pressing 
            global sustainability challenges. In place of a traditional white paper format, 
            delegates will participate in a structured discussion examining the benefits and 
            drawbacks of ecotourism on Southeast Asian economies, as well as the varying approaches 
            to its promotion across the region. Under the guidance of an experienced moderator 
            and subject-matter expert, student participants and international delegates will be 
            encouraged to engage in substantive dialogue and develop innovative, evidence-informed 
            responses to the challenges under consideration.
          </Typography>
          </Stack>
        </Grow>
      </Stack>

      <ProgrammeHighlights
        title="Student Roundtable Programme"
        events={studentRoundtableEvents}
      />

      <Box
        sx={{
          backgroundColor: COLOURS.white,
          paddingInline: "10%",
          paddingBlock: { xs: "28px", md: "40px" },
        }}
      >
        <Stack spacing={2}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: COLOURS.brandPurple,
              textAlign: "center",
            }}
          >
            Overview
          </Typography>
          <Typography sx={{ fontSize: { md: FONT_SIZES.descriptionText }, textAlign: "center", fontStyle: "italic"}}>
            Key Discussion Question: Is a shift to ecotourism in Southeast Asian viable?
          </Typography>
          <Typography sx={{ fontSize: { md: FONT_SIZES.descriptionText }, textAlign: "justify" }}>
            As Southeast Asia's natural landscapes face mounting pressure from mass tourism 
            and development, ecotourism has emerged as a proposed middle path — one that 
            promises economic opportunity without the environmental cost. Yet its viability 
            remains contested: while countries like Indonesia and the Philippines have built 
            ecotourism into national conservation strategy, questions persist over whether 
            it genuinely protects ecosystems and local communities, or merely rebrands 
            tourism for a more conscientious market. This roundtable invites students and 
            delegates to examine ecotourism not as a settled solution, but as a model still 
            being tested — weighing its promise against its practical and ethical limitations 
            across different national contexts.
          </Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          backgroundColor: COLOURS.lightPurple,
          paddingInline: "10%",
          paddingBlock: { xs: "28px", md: "40px" },
        }}
      >
        <Grow in timeout={1000} style={{ transformOrigin: "center bottom" }}>
          <Stack spacing={{ xs: 2.5, md: 3 }}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 3, md: 5 }}
              alignItems={{ xs: "center", md: "stretch" }}
            >
              <Stack spacing={1.5} sx={{ flex: 1 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    color: COLOURS.brandPurple,
                    textAlign: "center",
                  }}
                >
                  Moderator
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "18pt", md: "24pt" },
                    color: COLOURS.accentGreen,
                    textAlign: "center",
                    paddingTop: "8px",
                  }}
                >
                  Dr. Movin Nyanasengaran
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "12pt", md: "16pt" },
                    textAlign: "center",
                  }}
                >
                  RVRC Fellow
                </Typography>
                <Typography sx={{ fontSize: { md: FONT_SIZES.descriptionText }, textAlign: "justify" }}>
                  Dr. Movin will serve as the moderator for the Student Roundtable focused on 
                  'Ecotourism in ASEAN'. His research focuses on biodiversity impact assessments, 
                  community-based conservation, and developing regional frameworks for biodiversity. 
                  A trained ornithologist and freshwater biologist, he has conducted fieldwork across 
                  Southeast Asia, with a particular focus on the Philippines. 
                </Typography>
              </Stack>
              <Box
                sx={{
                  width: { xs: "100%", md: "auto" },
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-end" },
                }}
              >
                <Box sx={{ display: "flex", gap: "20px", height: { xs: "220px", md: "300px" } }}>
                  <Box
                    component="img"
                    src={Movin}
                    alt="Moderator"
                    sx={{ height: "100%", borderRadius: "8px" }}
                  />
                </Box>
              </Box>
            </Stack>
          </Stack>
        </Grow>
      </Box>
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
              Off-the-Record Human Library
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
              Dialogue Sessions with RVRC Alumni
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
            In this segment, attendees gain deeper insight into Singapore's career landscape. 
            We are joined by three alumni speakers from different sectors who share their 
            experiences and perspectives within a safe and interactive space. The segment is 
            conducted in a human library format, allowing attendees to engage in one-on-one 
            conversations with the speakers and gain a better understanding of their career paths 
            and experiences. This provides attendees with a unique opportunity to learn from the 
            experiences of our alumni and gain valuable insights into the different career paths 
            available in Singapore.
          </Typography>
          </Stack>
        </Grow>
      </Stack>

      <ProgrammeHighlights
        title="Off-the-Record Human Library"
        events={dialogueSessionsEvents}
      />

      <Stack gap={2} sx={{ paddingInline: "10%", marginBottom: 4, marginTop: 4 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            color: COLOURS.brandPurple,
          }}
        >
          Alumni Speakers
        </Typography>

        {humanLibrarySpeakers.map((speaker) => (
          <SpeakerBiography
            key={speaker.name}
            name={speaker.name}
            title={speaker.title}
            biography={speaker.biography}
            image={speaker.image}
            imagePosition={speaker.imagePosition}
            isAlignedLeft={true}
          />
        ))}
      </Stack>
      <Footer />
    </Stack>
  );
};

export default Dialogue;
