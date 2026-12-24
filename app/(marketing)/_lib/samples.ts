/**
 * The made-up company documents behind the examples on the landing page. Every section that shows a
 * document reads from here, so they always tell the same story.
 */
export interface Sample {
  id: string;
  /** Short name of the example, on the button that picks it. */
  label: string;
  question: string;
  answer: string;
  /** The same exchange in Indonesian. The source stays in the language it was written in. */
  indonesian: { question: string; answer: string };
  source: {
    file: string;
    /** Where the passage is: a page or a section. */
    location: string;
    match: string;
    heading: string;
    before: string;
    passage: string;
    after: string;
  };
}

export const SAMPLE_COMPANY = "PT Contoh Teknologi";

export const SAMPLES: readonly [Sample, ...Sample[]] = [
  {
    id: "access-logs",
    label: "Access logs",
    question: "How long are access logs kept?",
    answer: "Access logs are kept for 12 months, then archived.",
    indonesian: {
      question: "Berapa lama log akses disimpan?",
      answer: "Log akses disimpan selama 12 bulan, lalu diarsipkan.",
    },
    source: {
      file: "Information Security Policy.pdf",
      location: "p.4",
      match: "94%",
      heading: "4. Access logging",
      before: "The IT team records sign-ins and administrative actions on production systems.",
      passage: "Access logs are retained for 12 months, then archived.",
      after: "Only designated administrators can retrieve archived logs.",
    },
  },
  {
    id: "backups",
    label: "Backups",
    question: "When do our backups run?",
    answer: "Backups run every day at 23:00.",
    indonesian: {
      question: "Kapan pencadangan dilakukan?",
      answer: "Pencadangan dilakukan setiap hari pukul 23.00.",
    },
    source: {
      file: "Backup Procedure.docx",
      location: "§ 4.2",
      match: "96%",
      heading: "4.2 Backup schedule",
      before: "The IT team is responsible for the backup schedule for production data.",
      passage: "Backups run daily at 23:00.",
      after: "The operator records each completed job in the backup log.",
    },
  },
  {
    id: "access-reviews",
    label: "Access reviews",
    question: "Who reviews user access?",
    answer: "Department managers review access for their teams every quarter.",
    indonesian: {
      question: "Siapa yang meninjau akses pengguna?",
      answer: "Manajer departemen meninjau akses tim mereka setiap triwulan.",
    },
    source: {
      file: "Information Security Policy.pdf",
      location: "p.6",
      match: "92%",
      heading: "6. Access reviews",
      before: "Each account must have an assigned owner.",
      passage: "Department managers review user access quarterly.",
      after: "The IT team records changes to access permissions after each review.",
    },
  },
];

/** The suggested edit in the analysis steps and in the review section. */
export const SAMPLE_EDIT = {
  file: "Backup Procedure.docx",
  heading: "4.2 Backup schedule",
  text: "Backups run daily at 23:00.",
  addedHeading: "4.3 Restore testing.",
  added: "The IT team tests a sample of backups every three months and records the result in the backup log.",
};
