/**
 * What to read after a page, by doc id. Most pages here mirror the product repository word for word, so the way
 * onward lives beside them instead of inside them. `plugins/seo-contract-links.mts` counts these with the links
 * in the text: every page needs two or more from other pages.
 */
export interface RelatedPage {
  readonly to: string;
  /** The link's words: what the reader gets there, not the page's name on its own. */
  readonly label: string;
}

const page = (to: string, label: string): RelatedPage => ({ to, label });

export const RELATED: Readonly<Record<string, readonly RelatedPage[]>> = {
  installation: [
    page('/quick-start', 'Quick start: the four commands to run once it is installed'),
    page('/profiles', 'Profiles: run a named group of sections'),
    page('/updates', 'Keeping the desktop app up to date'),
    page('/ecosystem', 'On a Mac or Linux? The same idea for those systems'),
  ],
  'quick-start': [
    page('/profiles', 'Profiles: pick a bundle instead of section numbers'),
    page('/admin-and-elevation', 'What the admin step needs, and the hibernation decision'),
    page('/troubleshooting', 'When a section was skipped or a script was blocked'),
    page('/faq', 'Questions people ask before a first real run'),
  ],
  'safety-model': [
    page('/admin-and-elevation', 'What runs with Administrator rights, and what never does'),
    page('/faq', 'Short answers about files, undo and the registry'),
    page('/changelog', 'Every change to a guard, by release'),
  ],
  'developer-mode': [
    page('/profiles', 'The `dev` profile, and the five others'),
    page('/cli-reference', 'Every flag that changes how long a cache is kept'),
    page('/quick-start', 'See the developer question in a first run'),
  ],
  desktop: [
    page('/desktop-tours', 'Tour a screen before you use it'),
    page('/plans', 'What counts as a real run on each plan'),
    page('/updates', 'What an update notice asks of you'),
    page('/legal-notice', 'Where the app links its privacy policy and terms'),
  ],
  sections: [
    page('/profiles', 'Profiles: which sections each bundle runs'),
    page('/admin-and-elevation', 'The sections that need an elevated run'),
    page('/cli-reference', 'Flags for running, skipping and tuning sections'),
  ],
  plans: [
    page('/desktop-tours', 'Learn the Plans screen with its page tour'),
    page('/white-label', 'A licence to ship windowsweep under your own name'),
    page('/installation', 'The command line, which is never counted'),
  ],
  updates: [
    page('/changelog', 'What changed in each release'),
    page('/installation', 'Install a newer command-line package'),
    page('/desktop', 'What the desktop app does on your machine'),
  ],
  'legal-notice': [
    page('/desktop', 'Exactly what the desktop window sends'),
    page('/faq', 'Does the command line phone home?'),
    page('/about', 'Who runs windowsweep'),
  ],
  'desktop-tours': [
    page('/desktop', 'Everything the desktop app adds to the engine'),
    page('/quick-start', 'The same first run on the command line'),
    page('/plans', 'How real runs are counted'),
  ],
  'cli-reference': [
    page('/ai-integration-guide', 'Driving windowsweep from a script or an agent'),
    page('/reports-and-logs', 'The JSON report behind `--json` and `--export`'),
    page('/profiles', 'What `--profile` runs'),
    page('/troubleshooting', 'What to do about a non-zero exit code'),
  ],
  profiles: [
    page('/sections', 'What each section in a profile removes'),
    page('/cli-reference', 'Schedule a weekly run with `--install-task`'),
    page('/developer-mode', 'How the developer answer changes a profile'),
  ],
  'admin-and-elevation': [
    page('/sections', 'The full entry for sections 12 to 16, 20, 27 and 29'),
    page('/safety-model', 'The refusals that still apply when elevated'),
    page('/troubleshooting', 'When elevation is refused or a window closes'),
  ],
  'reports-and-logs': [
    page('/ai-integration-guide', 'Reading a report from a script'),
    page('/troubleshooting', 'Attach the right file to a bug report'),
    page('/changelog', 'When the report format changed'),
  ],
  'ai-integration-guide': [
    page('/cli-reference', 'Every mode, option and exit code'),
    page('/installation', 'Where each file lands, and how to move it'),
    page('/safety-model', 'The guarantees a caller can rely on'),
  ],
  troubleshooting: [
    page('/faq', 'Questions that are not faults'),
    page('/reports-and-logs', 'Find the log of the run that went wrong'),
    page('/updates', 'When an update will not install'),
    page('/sitemap', 'Every page here, with a search box'),
  ],
  faq: [
    page('/troubleshooting', 'Symptoms, causes and fixes'),
    page('/compare', 'How windowsweep compares with the cleaner you use now'),
    page('/about', 'Who makes windowsweep'),
  ],
  changelog: [
    page('/updates', 'How an update reaches the desktop app'),
    page('/installation', 'Install or pin a version of the command line'),
    page('/feed', 'The same releases as a feed'),
  ],
  about: [
    page('/about-developer', 'Ahsan Mahmood, who builds windowsweep, and its dated releases'),
    page('/ecosystem', 'Every other product from Zaions'),
    page('/white-label', 'License windowsweep for your own brand'),
    page('/legal-notice', 'Where the policies are linked'),
  ],
  'about-developer': [
    page('/about', 'The windowsweep team: its channels and the sibling tools'),
    page('/changelog', 'Every release, with what each one changed'),
    page('/ecosystem', 'Every other product from Zaions'),
  ],
};
