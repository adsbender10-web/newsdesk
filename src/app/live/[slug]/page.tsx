import { storyRoute } from "@/lib/story-route";

const route = storyRoute((s) => s.type === "live");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
