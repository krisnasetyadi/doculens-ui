import { PaperDrawing } from "../../_components/paper-drawing";
import { SAMPLE_COMPANY, SAMPLES } from "../_lib/samples";

/** The first example of the page as a drawing: a policy with the answering passage lifted off it. */
export function HeroPaper() {
  const [{ question, source }] = SAMPLES;

  return (
    <PaperDrawing
      label={`An example: the question “${question}” is answered with “12 months, then archived”, and the passage is marked on page 4 of the Information Security Policy.`}
      owner={
        <>
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16 0 30 8 16 16 2 8zM2 12l14 8 14-8v6l-14 8-14-8zM2 22l14 8 14-8v3l-14 7-14-7z" />
          </svg>
          {SAMPLE_COMPANY}
        </>
      }
      kind="IT Policy"
      title="Information Security Policy"
      heading={source.heading}
      before="The IT team records sign-ins and administrator actions."
      after="Designated administrators can retrieve archived logs."
      passage={
        <>
          Access logs are retained for <mark>12 months</mark>
        </>
      }
      location={source.location}
      pageNumber="4"
      question={question}
      answer="12 months, then archived."
    />
  );
}
