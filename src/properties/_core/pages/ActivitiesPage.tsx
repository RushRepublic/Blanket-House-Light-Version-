import ActivityBrowser from "../components/ActivityBrowser";
import { CtaBand } from "../components/Blocks";
import { propertyPath } from "../paths";
import type { Property } from "../types";

// Laid out like the brand-wide /experiences page (heading, filter tabs, photo-card grid).
export default function ActivitiesPage({ property }: { property: Property }) {
  const c = property.content.activities;
  if (!c) return null;
  const book = property.bookingUrl ?? propertyPath(property, "contact");
  return (
    <>
      <ActivityBrowser property={property} groups={c.groups} intro={c.intro} />
      <CtaBand title="Plan your days with us" body="Most activities are included or arranged at the resort. Tell us what your group enjoys and we will set it up." bookHref={book} contactHref={propertyPath(property, "contact")} />
    </>
  );
}
