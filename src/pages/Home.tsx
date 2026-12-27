import type React from "react";
import { useState } from "react";
import { FlowerRow } from "@/components/flower-row";
import { PageGrid } from "@/components/item-grids.tsx";
import { SparkleText } from "@/components/sparkle-text.tsx";
import {
  type Note,
  NumberedNote,
  NumberedNotes,
} from "@/components/numbered-notes.tsx";
import "@/styling/Animations.css";
import { Link } from "react-router-dom";

const exploreLinks = [
  {
    to: "/blog",
    label: "Blog",
    description:
      "Articles I've written about tech, projects, living abroad, and other topics.",
    background: "bg-(--petal-frost)/90",
    title: "text-black",
    body: "text-black/80",
  },
  {
    to: "/projects",
    label: "Projects",
    description:
      "Coding, research, and other projects I've built or worked on.",
    background: "bg-(--jungle-green)/80",
    title: "text-black",
    body: "text-black/80",
  },
  {
    to: "/binjo",
    label: "BINJO",
    description:
      "A card where I keep track of my bucket list items for the year.",
    background: "bg-(--rosy-copper)/80",
    title: "text-black",
    body: "text-black/80",
  },
];

const linkClass = "underline hover:text-(--sky-reflection)";
const panelLinkClass = "underline text-white hover:text-white/80";
const listClass = "list-disc pl-4 space-y-1";

const proNotes: Note[] = [
  {
    label: "Organizations",
    content: (
      <ul className={listClass}>
        <li><a href="https://www.demnext.org/" className={linkClass}>DemocracyNext</a> (work on facilitating and making resources for facilitating citizens assemblies)</li>
        <li><a href="https://metagov.org/" className={linkClass}>Metagov</a> (work on tools to enable online communities to govern themselves)</li>
        <li><a href="https://www.cip.org/" className={linkClass}>The Collective Intelligence Project</a> (work on ways for communities and the wider public to shape how AI is built, evaluated, and governed)</li>
      </ul>
    ),
  },
  {
    label: "Platforms",
    content: (
      <ul className={listClass}>
        <li><a href="https://pol.is/home2" className={linkClass}>Pol.is</a> (open-source, has been <a href="https://compdemocracy.org/Case-studies/" className={linkClass}>widely used in deliberations</a>)</li>
        <li><a href="https://www.civicdialogues.org/" className={linkClass}>Civic Dialogues</a> (smaller-scale, live deliberations)</li>
        <li><a href="https://deliberation.stanford.edu/tools-resources/online-deliberation-platform" className={linkClass}>Stanford’s Online Deliberation Platform</a> (also open-source, AI-assisted deliberation platform)</li>
        <li><a href="https://www.remesh.ai/approach/collective-dialogue" className={linkClass}>Remesh Collective Dialogue System</a> (commercial, AI-assisted group consultations)</li>
      </ul>
    ),
  },
  {
    label: "Citizens Assemblies",
    content: <><a href="https://assemblyguide.demnext.org/" className={linkClass}>This guide from DemNext</a> has a pretty good overview on how they work and where they can be useful.<br /><br /> These types of assemblies have been adopted on national (e.g. <a href="https://www.conventioncitoyennepourleclimat.fr/en/" className={linkClass}>France</a> and <a href="https://citizensassembly.ie/" className={linkClass}>Ireland</a>), and local levels (eg. <a href="https://www.victoriasaanich.ca/" className={linkClass}>Victoria and Saanich</a> - Canada, <a href="https://www.burnaby.ca/our-city/news/2024-07-19/burnaby-community-assembly-presents-recommendations-official-community" className={linkClass}>Burnaby</a> - Canada, <a href="https://ct-citizens-assembly.org/" className={linkClass}>Connecticut</a> - United States, <a href="https://www.demnext.org/action/vilnius" className={linkClass}>Vilnius</a> - Lithuania, <a href="https://healthydemocracy.org/petaluma-case-study/" className={linkClass}>Petaluma</a> - United States, <a href="https://oidp.net/en/practice.php?id=1388" className={linkClass}>Paris</a> - France, and many many more).</>,
  },
  {
    label: "Public Involvement in AI Governance",
    content: (
      <ul className={listClass}>
        <li><a href="https://www.noemamag.com/how-to-give-everyday-people-a-say-in-ai-governance/" className={linkClass}>How To Give Everyday People A Say In AI Governance</a> and <a href="https://www.noemamag.com/let-the-people-decide-the-pace-of-frontier-ai/" className={linkClass}>Let The People Set The Pace Of Frontier AI</a> (propose a standing global assembly of 1,000 people selected by lottery)</li>
        <li><a href="https://oneproject.org/how-to-make-ai-serve-the-public/#section8" className={linkClass}>How to Make AI Serve the Public</a> (proposes a global AI authority in which citizens’ assemblies help decide what AI should serve and which risks are unacceptable)</li>
        <li><a href="http://citizens-track.org/2026/report/" className={linkClass}>A Citizens Track on AI Governance: Alignment, Agency and Accountability</a> (proposes linking local deliberations and a periodic global citizens’ assembly to existing forums such as the UN Global Dialogue on AI Governance, so public input can inform decisions over time)</li>
      </ul>
    ),
  },
  {
    label: "",
    content: <>I built a <a href="https://smhr.utoronto.ca/inlight-toolkit-for-student-engagement-in-mental-health-research/" className={linkClass}>Toolkit for Student Engagement in Mental Health Research</a> with Inlight at the University of Toronto - the idea is that students should be involved in mental health research being done for and about them, so this toolkit supports researchers in consulting and engaging them in their projects. It is now a required part of Inlight's grant process.</>,
  },
  {
    label: "",
    content: <>I built a <Link to="/blog/tech_(chatJTP)/sm_polarization_project" className={linkClass}>project aimed at disrupting echo chambers on social media</Link>, which builds a knowledge graph of arguments from Mastodon posts and, given a polarizing post, surfaces the range of perspectives other users have expressed on the topic.
    <br />
    <br />
    I co-authored a <a href="https://aclanthology.org/2026.findings-eacl.310.pdf" className={linkClass}>paper on how language models explain toxicity judgments</a>, which came out of a project evaluating whether LLMs could be used to counteract toxic content on social media.
    <br />
    <br />
    See the <Link to="/projects" className={linkClass}>projects page</Link> for more.
    </>,
  },
];

const tabs = [
  {
    id: "professionally",
    label: "Professionally",
    content: (
      <NumberedNotes notes={proNotes}>
        <p className="text-sm text-black leading-relaxed">
          I am currently a software engineer on the AI Governance team at <a href="https://www.collibra.com/#tabs-blade-tabs-4-data-governance" className={panelLinkClass}>Collibra</a> (through its recent acquisition of <a href="https://trail-ml.com/" className={panelLinkClass}>trail</a>). I previously studied <a href="https://discover.engineering.utoronto.ca/programs/engineering-programs/engineering-science/" className={panelLinkClass}>Engineering Science</a>, in the Electrical and Computer Engineering major, at the University of Toronto.
          <br />
          <br />
          Outside of this, I am also interested in how the public can be more involved in conversations around AI regulation. There are many cool organizations<NumberedNote n={1} /> and platforms<NumberedNote n={2} /> that focus on different ways to facilitate public deliberation – ranging from completely in-person (citizens assemblies<NumberedNote n={3} /> are a common example), completely online, to some mix of technically-mediated and face-to-face interactions – and more recently, there have been calls for more consultations like this in the context of AI governance<NumberedNote n={4} />. I previously worked on similar topics in the context of student mental health research at the University of Toronto<NumberedNote n={5} />. 
          <br />
          <br />
          I've also long been interested in topics like polarization on social media<NumberedNote n={6} />. The throughline between this and my AI policy interest is coming up with ways to better facilitate technology-mediated conversations, for example by finding ways to represent different perspectives and find common ground between them - whether that be to conduct higher quality public consultations, or to make online environments more conducive to conversations between groups of people whose views generally differ.
          <br />
          <br />
        </p>
      </NumberedNotes>
    ),
  },
  {
    id: "personally",
    label: "Personally",
    content: (
      <>
        <p className="text-sm text-black leading-relaxed">
          I grew up in Canada but I'm currently living in Germany. I
          have a cat named Barney, and a guinea pig named Bonnie.
          I love running, hiking, cross-country skiing, and
          generally exploring outside & trying new sports or races. I
          also really love reading and listening to podcasts and am
          always open to recommendations! :)
        </p>
      </>
    ),
  },
  {
    id: "all-the-rest",
    label: "All the Rest",
    content: (
      <>
        <p className="text-sm text-black leading-relaxed">
          Of course there is lots more to me than can be shown here! 
          If anything on this site is of interest to you,
          definitely reach out. I love meeting new people (and
          re-finding old people) so I'd love to chat :)
        </p>
      </>
    ),
  },
];

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className="flex flex-col justify-center min-h-[calc(100vh-200px)]">
      <PageGrid columns={0} style={{ width: "100%", maxWidth: "100vw" }}>
        <div className="flex flex-col w-full px-4 md:px-8 lg:px-20 max-w-full">
          <div className="flex flex-row items-center gap-8 md:gap-12 mb-6 md:my-14 z-10">
            <div className="flex items-center justify-center shrink-0">
              <img
                src="/assets/jo.jpeg"
                alt="jo"
                className="h-32 md:h-48 max-w-full rounded-xl"
              />
            </div>
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <SparkleText>Hello! My name is Joanna.</SparkleText>
              </h2>
              <p
                className="mt-2 hidden md:block text-sm md:text-base text-black/70"
              >
                <SparkleText>Welcome to my little corner of the internet :)</SparkleText>
              </p>
            </div>
          </div>
          <div className="border-b-2 border-black mb-6 md:mb-8" />
          <div className="flex flex-col md:flex-row w-full items-stretch gap-4 md:gap-4 max-w-full">

              <div className="relative z-10 flex flex-col md:flex-row flex-1 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-3 gap-3 md:gap-8 bg-(--light-gold) border-2 border-black rounded-lg">
              <div className="flex flex-row md:flex-col justify-center md:justify-start gap-1 shrink-0 mt-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center justify-center text-center text-xs px-1 py-3 mx-0.5 my-1 md:px-2 md:mx-1 rounded transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "text-black font-medium bg-(--sunflower-gold) border-2 border-black/30"
                        : "bg-(--light-gold) border-2 border-black/30 text-black/70 hover:text-black"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 rounded-lg py-1 px-1 sm:px-3 sm:py-2 md:px-4 md:py-2 overflow-hidden min-h-[180px] md:min-h-[200px]">
                {activeContent}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2 md:mt-4">
            {exploreLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`group flex flex-col gap-1 p-3 md:p-4 rounded-lg border-2 border-black ${link.background} hover:border-black/40 transition-colors no-underline`}
              >
                <span className={`text-sm md:text-base font-bold ${link.title}`}>
                  {link.label} →
                </span>
                <span className={`text-xs md:text-sm leading-snug ${link.body}`}>
                  {link.description}
                </span>
              </Link>
            ))}
          </div>
          <FlowerRow count={20} />
        </div>
      </PageGrid>
    </div>
  );
};

export default Home;
