export type Lesson = {
  id: string;
  title: string;
  target: string;
  explanation?: {
    text: string;
    example?: string; // a code snippet to show, optional
  };
};

export const lessons: Lesson[] = [
  {
    id: "figure",
    title: "Figures",
    target: '#figure(\n  image("cat.jpg"),\n  caption: [A cat],\n)',
    explanation: {
      text: "Figures wrap content like images with an optional caption. The caption uses square bracket syntax, which in Typst means 'content' — it can contain any markup.",
      example: '#figure(\n  image("file.jpg"),\n  caption: [Your caption],\n)',
    },
  },
  {
    id: "text",
    title: "Plain Text",
    target:
      "Typst documents are just text. No special syntax needed for paragraphs.",
  },
  {
    id: "heading-1",
    title: "Level 1 Heading",
    target: "= My First Heading",
  },
  {
    id: "heading-2",
    title: "Level 2 Heading",
    target: "== A Subheading",
  },
  {
    id: "bold",
    title: "Bold Text",
    target: "*this is bold*",
    explanation: {
      text: "Wrap text in asterisks to make it bold. Think of it like a hug that makes words stronger.",
      example: "*bold*",
    },
  },
  {
    id: "figure",
    title: "Figures",
    target: '#figure(\n  image("cat.jpg"),\n  caption: [A cat],\n)',
    explanation: {
      text: "Figures wrap content like images with an optional caption. The caption uses square bracket syntax, which in Typst means 'content' — it can contain any markup.",
      example: '#figure(\n  image("file.jpg"),\n  caption: [Your caption],\n)',
    },
  },
];
