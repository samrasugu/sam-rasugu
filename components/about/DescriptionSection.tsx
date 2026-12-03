import React from "react";

export default function DescriptionSection() {
  return (
    <section className="md:pt-16">
      <p className="eyebrow mb-2">No. 01</p>
      <h1 className="font-display text-4xl text-ink mb-2">About</h1>
      <p className="font-display italic text-lg text-accent mb-6">
        A working record.
      </p>
      <p className="text-sub leading-relaxed">
        I&apos;m a full-stack software engineer with 4+ years of experience
        building and shipping production applications across healthcare, civic
        tech, and research environments. I work primarily in TypeScript,
        Node.js, Python, and React/Next.js, with a track record of taking
        projects from early scoping through to deployment and documentation.
      </p>
      <p className="text-sub leading-relaxed mt-4">
        I&apos;m currently Technical Lead at Harmony Family Care, leading the
        build of an AI-native care platform for a home care agency in Washington
        State, on Next.js, FastAPI, PostgreSQL and Azure.
      </p>
      <p className="text-sub leading-relaxed mt-4">
        Before that, I led software engineering for healthcare products at
        Nurture Connect, built and ran program websites at C4DLab (University of
        Nairobi), and led frontend development at MONOS.
      </p>
      <p className="text-sub leading-relaxed mt-4">
        I have worked in small teams and independently, and I&apos;m comfortable
        owning a problem end-to-end. I&apos;m an AWS Certified Solutions
        Architect – Associate.
      </p>
    </section>
  );
}
