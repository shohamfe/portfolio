import ProjectTitleTransition from "@/components/projectTitleTransition/ProjectTitleTransition";
import Image from "next/image";
import Link from "next/link";
import { caseStudyHref } from "@/constants/caseStudyPages";
import { MOBILE_PROJECT_IMAGE_SIZES } from "../constants/mobileHome.constants";
import type { MobileProjectLinkProps } from "../types/mobileHome.types";
import {
  projectLink,
  projectLinkImage,
  projectLinkMeta,
  projectLinkText,
  projectLinkTitle,
} from "./mobileHome.variants";

const MobileProjectLink: React.FC<MobileProjectLinkProps> = ({ project }) => {
  return (
    <Link href={caseStudyHref(project.id)} className={projectLink}>
      <span className={projectLinkImage}>
        <Image
          src={project.image}
          alt=""
          fill
          sizes={MOBILE_PROJECT_IMAGE_SIZES}
          className="object-cover"
        />
      </span>

      <span className={projectLinkText}>
        <ProjectTitleTransition projectId={project.id}>
          <span className={projectLinkTitle}>{project.title}</span>
        </ProjectTitleTransition>
        <span className={projectLinkMeta}>{project.meta}</span>
      </span>
    </Link>
  );
};

export default MobileProjectLink;
