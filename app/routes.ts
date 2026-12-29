import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home/index.tsx"),
  route("/add", "routes/add.tsx"),
  route("/planning/:lessonId", "routes/planning.tsx"),
] satisfies RouteConfig;
