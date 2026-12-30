import type { MDXComponents } from "mdx/types";
import { Chart } from "@/components/Chart";
import { Picture } from "@/components/Picture";
import { Timeline } from "@/components/Timeline";

export const mdxComponents: MDXComponents = {
  Chart,
  Timeline,
  img: (props) => (
    <Picture src={String(props.src)} alt={props.alt ?? ""} sizes="(min-width: 721px) 620px, calc(100vw - 32px)" />
  ),
};
