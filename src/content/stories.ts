/**
 * Client films for /stories. The page shows an empty chair until the first one is added here.
 * Put the files in public/stories/ (mp4, H.264, 1080p or smaller) and add an entry only for a real client who agreed to it.
 */
export type Story = {
  name: string;
  role: string;
  company: string;
  /** Their own words, taken from the film. */
  quote: string;
  /** "/stories/amy.mp4" */
  video: string;
  /** Subtitles as a .vtt file. Many people watch without sound, so every film needs them. */
  captions: string;
  /** The project's page, if it has one: "kestrel". */
  project?: string;
};

export const STORIES: Story[] = [];

export const QUESTIONS: [string, string][] = [
  ["What was broken?", "The late nights, the lost orders, the spreadsheet nobody dared to touch."],
  ["What were we like?", "To work with, week after week. The annoying parts stay in the film."],
  ["What changed?", "What the team does now that it couldn’t do before."],
];
