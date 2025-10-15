import { redirect } from "react-router";

export default async function authMiddleware({ context }, next) {
  console.log("🚀 ~ authMiddleware ~ authMiddleware");
  const isAdmin = false;
  if (!isAdmin) {
    throw redirect("/login");
  }
}
