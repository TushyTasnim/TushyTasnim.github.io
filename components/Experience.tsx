import Section from "./Section";
import Timeline from "./Timeline";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" title="Work Experience" index={6} accent="teal">
      <Timeline items={experience} accent="teal" />
    </Section>
  );
}
