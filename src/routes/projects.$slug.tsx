import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetailPage } from "@/components/portfolio/ProjectDetailPage";
import { projects } from "@/data/portfolio";
export const Route = createFileRoute("/projects/$slug")({
  loader:({params})=>{const project=projects.find(item=>item.slug===params.slug);if(!project)throw notFound();return{project}},
  head:({loaderData})=>{const project=loaderData?.project;const title=project?`${project.name} — Ahmed Yousef`:`Project unavailable — Ahmed Yousef`;const description=project?.description??"Explore Ahmed Yousef's Flutter and software engineering projects.";return{meta:[{title},{name:"description",content:description},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"article"},{name:"twitter:card",content:"summary_large_image"}]};},
  component:ProjectRoute,
});
function ProjectRoute(){const {project}=Route.useLoaderData();return <ProjectDetailPage project={project}/>}
