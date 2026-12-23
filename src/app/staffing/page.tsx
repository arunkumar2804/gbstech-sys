import { redirect } from "next/navigation";

export default function LegacyStaffingRedirect() {
  redirect("/services/consulting");
}
