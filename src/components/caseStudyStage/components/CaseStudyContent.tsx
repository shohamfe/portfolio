import ProjectCard from "@/components/projectCard/ProjectCard";
import {
  CASE_STUDY_INTRO,
  CASE_STUDY_PROJECTS,
  CASE_STUDY_THREADS,
  COMMON_THREAD_INTRO,
} from "@/content/caseStudy";
import CaseStudySectionIntro from "./CaseStudySectionIntro";
import ThreadNote from "./ThreadNote";
import {
  contentRoot,
  introGroupSpaced,
  projectGrid,
  projectList,
  threadRow,
} from "./caseStudyStage.variants";

const [leadProject, ...otherProjects] = CASE_STUDY_PROJECTS;

const CaseStudyContent: React.FC = () => {
  return (
    <div id="case-study-content" className={contentRoot}>
      <CaseStudySectionIntro
        title={CASE_STUDY_INTRO.title}
        lines={CASE_STUDY_INTRO.lines}
      />

      <div className={projectList}>
        <ProjectCard project={leadProject} layout="wide" priority />

        <div className={projectGrid}>
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <CaseStudySectionIntro
        title={COMMON_THREAD_INTRO.title}
        lines={[COMMON_THREAD_INTRO.body]}
        className={introGroupSpaced}
      />

      <div className={threadRow}>
        {CASE_STUDY_THREADS.map((thread) => (
          <ThreadNote key={thread.id} thread={thread} />
        ))}
      </div>
    </div>
  );
};

export default CaseStudyContent;
