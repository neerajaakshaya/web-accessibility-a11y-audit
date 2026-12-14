export interface PourPrinciple {
  id: string;
  title: string;
  label: string;
  icon: string;
  description: string;
  accent: 'primary' | 'secondary';
}

export interface WcagLevel {
  id: string;
  title: string;
  badge: string;
  description: string;
  variant: 'default' | 'primary' | 'secondary';
}

export interface AriaExample {
  id: string;
  attribute: string;
  description: string;
  beforeLabel: string;
  beforeCode: string;
  afterCode: string;
}

export interface KeyboardShortcut {
  action: string;
  keys: string;
}

export interface TabTopic {
  id: string;
  tabId: string;
  panelId: string;
  label: string;
  heading: string;
  description: string;
  codeLines: string[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  defaultChecked: boolean;
}

export interface LighthouseCheck {
  label: string;
  status: string;
  variant: 'pass' | 'review';
}

export interface BestPractice {
  icon: string;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrApTT_ITHLy0lGOBoLb9odNCSwOFef3C7c0lLFJdPhGpKcbc_7BRglsX3fNG26UTHOSupn51YfDQn1RacMIuW_f4uQmDpwKWFgDq8o5ES21hvAiFBeugkquxRPRrXv3CyDx-kwxCYd3Zwg0klxXg3XAzZRVbwjcDF01_0TR9bqBHcjVdBwA84zdPW-WFRiza-67JlXTCBklRUzUQ6vMRCP2vOqUYN5GvRDBUYSV7NggJsFhOmE3X5XaRVM5ePAiGh8';

export const NAV_LINKS = [
  { href: '#overview', label: 'Overview', mobileLabel: 'Overview' },
  { href: '#aria-demo', label: 'ARIA', mobileLabel: 'ARIA Labels' },
  { href: '#keyboard-playground', label: 'Keyboard', mobileLabel: 'Keyboard' },
  { href: '#tabs-demo', label: 'Tabs', mobileLabel: 'Accessible Tabs' },
  { href: '#contrast-checker', label: 'Contrast', mobileLabel: 'Contrast Checker' },
  { href: '#audit-checklist', label: 'Checklist', mobileLabel: 'Audit Checklist' },
  { href: '#lighthouse-audit', label: 'Lighthouse', mobileLabel: 'Lighthouse' },
  { href: '#faq', label: 'FAQ', mobileLabel: 'FAQ' },
];

export const POUR_PRINCIPLES: PourPrinciple[] = [
  {
    id: 'perceivable',
    title: 'Perceivable',
    label: 'Principle 1',
    icon: 'visibility',
    description:
      'Information and UI components must be presentable in ways users can perceive—through text alternatives, captions, and sufficient contrast.',
    accent: 'primary',
  },
  {
    id: 'operable',
    title: 'Operable',
    label: 'Principle 2',
    icon: 'keyboard',
    description:
      'Navigation and interactive controls must work reliably via keyboard alone, with clear focus states and generous timing.',
    accent: 'secondary',
  },
  {
    id: 'understandable',
    title: 'Understandable',
    label: 'Principle 3',
    icon: 'psychology',
    description:
      'Content and UI behavior must be predictable and readable, offering clear labels, consistent navigation, and helpful error recovery.',
    accent: 'primary',
  },
  {
    id: 'robust',
    title: 'Robust',
    label: 'Principle 4',
    icon: 'code',
    description:
      'Markup must be clean and semantic so assistive technologies like screen readers reliably interpret roles, states, and values.',
    accent: 'secondary',
  },
];

export const WCAG_LEVELS: WcagLevel[] = [
  {
    id: 'level-a',
    title: 'Level A',
    badge: 'Essential',
    description:
      'Baseline requirements that prevent severe barriers—such as keyboard access, non-text alternatives, and avoiding keyboard traps.',
    variant: 'default',
  },
  {
    id: 'level-aa',
    title: 'Level AA',
    badge: 'Primary Target',
    description:
      'The global legal and industry benchmark: 4.5:1 text contrast, visible focus indicators, logical headings, and accessible error messaging.',
    variant: 'primary',
  },
  {
    id: 'level-aaa',
    title: 'Level AAA',
    badge: 'Enhanced',
    description:
      'The highest conformance tier: 7:1 normal text contrast, sign language interpretation, and expanded reading-level support.',
    variant: 'secondary',
  },
];

export const ARIA_EXAMPLES: AriaExample[] = [
  {
    id: 'aria-label',
    attribute: 'aria-label',
    description: 'Provides an accessible name when no visible text label exists (such as icon-only buttons).',
    beforeLabel: 'Before (No Accessible Name)',
    beforeCode: `<button type="button">\n  <span class="icon-close"></span>\n</button>`,
    afterCode: `<button type="button" aria-label="Close audit panel">\n  <span aria-hidden="true">&times;</span>\n</button>`,
  },
  {
    id: 'aria-labelledby',
    attribute: 'aria-labelledby',
    description: 'Links an element or landmark region to an existing visible heading ID.',
    beforeLabel: 'Before (Unlabeled Region)',
    beforeCode: `<div role="region">\n  <h2>Contrast Results</h2>\n</div>`,
    afterCode: `<section aria-labelledby="contrast-heading">\n  <h2 id="contrast-heading">Contrast Results</h2>\n</section>`,
  },
  {
    id: 'aria-describedby',
    attribute: 'aria-describedby',
    description: 'Connects an input to helper text or validation hints announced after the label.',
    beforeLabel: 'Before (Disconnected Hint)',
    beforeCode: `<label for="hex">HEX Color</label>\n<input id="hex" type="text">\n<p>Include # and 6 characters.</p>`,
    afterCode: `<label for="hex">HEX Color</label>\n<input id="hex" type="text" aria-describedby="hex-hint">\n<p id="hex-hint">Include # and 6 characters.</p>`,
  },
  {
    id: 'aria-expanded',
    attribute: 'aria-expanded',
    description: 'Communicates whether a collapsible menu, accordion, or drawer is open or closed.',
    beforeLabel: 'Before (Static Trigger)',
    beforeCode: `<div class="btn" onclick="openMenu()">\n  Audit Options\n</div>`,
    afterCode: `<button type="button" aria-expanded="false" aria-controls="audit-menu">\n  Audit Options\n</button>`,
  },
];

export const KEYBOARD_SHORTCUTS: KeyboardShortcut[] = [
  { action: 'Next control', keys: 'Tab' },
  { action: 'Previous control', keys: 'Shift + Tab' },
  { action: 'Activate / Toggle', keys: 'Enter / Space' },
  { action: 'Navigate menu items', keys: 'Arrow Up / Down' },
  { action: 'Close dropdown', keys: 'Esc' },
];

export const AUDIT_PROFILES = [
  'WCAG 2.2 Level AA (Default)',
  'WCAG 2.2 Level AAA (Strict)',
  'Section 508 Compliance',
];

export const TAB_TOPICS: TabTopic[] = [
  {
    id: 'semantic',
    tabId: 'tab-semantic',
    panelId: 'panel-semantic',
    label: 'Semantic Structure',
    heading: 'Landmarks & Heading Hierarchy',
    description:
      'Screen reader users navigate by jumping between landmarks (<header>, <nav>, <main>, <footer>) and headings (<h1> through <h3>) without skipping levels.',
    codeLines: [
      '<main id="main-content">',
      '  <h1>Page Title</h1>',
      '  <section aria-labelledby="s1">',
      '    <h2 id="s1">Audit Results</h2>',
      '  </section>',
      '</main>',
    ],
  },
  {
    id: 'keyboard',
    tabId: 'tab-keyboard',
    panelId: 'panel-keyboard',
    label: 'Keyboard & Focus',
    heading: 'Roving Tabindex Pattern',
    description:
      'Only the active tab sits in the natural Tab order (tabindex="0"). Inactive tabs use tabindex="-1" so pressing Tab moves straight into the panel content instead of stepping through every tab button.',
    codeLines: [
      'ArrowRight / ArrowLeft → Switch tab',
      'Home / End → First / Last tab',
      'Tab → Enter active tabpanel',
    ],
  },
  {
    id: 'screenreader',
    tabId: 'tab-screenreader',
    panelId: 'panel-screenreader',
    label: 'Screen Reader Flow',
    heading: 'Clear Announcements',
    description:
      'When a tab is selected, assistive technology announces its label, role ("tab"), position ("3 of 3"), and selected state. The linked tabpanel uses aria-labelledby to inherit the tab\'s name.',
    codeLines: [
      'Screen Reader Output:',
      '"Screen Reader Flow, tab, selected, 3 of 3"',
    ],
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'alt-text',
    title: 'Images with meaningful alt text',
    description: 'Informative images carry descriptive alt attributes; decorative icons use aria-hidden="true".',
    defaultChecked: true,
  },
  {
    id: 'headings',
    title: 'Proper heading hierarchy',
    description: 'Single <h1> followed by sequential <h2> and <h3> levels without skipped tiers.',
    defaultChecked: true,
  },
  {
    id: 'semantic-html',
    title: 'Semantic HTML elements',
    description: 'Native <header>, <nav>, <main>, <button>, and <footer> landmarks used instead of clickable <div>s.',
    defaultChecked: true,
  },
  {
    id: 'form-labels',
    title: 'Form labels',
    description: 'Every input, select, and color picker is programmatically paired with a visible <label>.',
    defaultChecked: false,
  },
  {
    id: 'keyboard-a11y',
    title: 'Keyboard accessibility',
    description: 'All menus, tabs, accordions, and dialogs operate smoothly with Tab, Enter, Space, and Arrow keys.',
    defaultChecked: false,
  },
  {
    id: 'focus-indicators',
    title: 'Visible focus indicators',
    description: 'High-contrast focus rings remain visible on every interactive element during keyboard navigation.',
    defaultChecked: false,
  },
  {
    id: 'color-contrast',
    title: 'Sufficient color contrast',
    description: 'Text meets 4.5:1 (normal) and 3:1 (large) ratios against its background surface.',
    defaultChecked: false,
  },
  {
    id: 'aria-attributes',
    title: 'ARIA attributes',
    description: 'Custom widgets accurately expose aria-selected, aria-expanded, aria-controls, and live regions.',
    defaultChecked: false,
  },
];

export const LIGHTHOUSE_CHECKS: LighthouseCheck[] = [
  { label: 'Image alt attributes', status: 'Pass', variant: 'pass' },
  { label: 'Button accessible names', status: 'Pass', variant: 'pass' },
  { label: 'Form element labels', status: 'Pass', variant: 'pass' },
  { label: 'Document language', status: 'Pass', variant: 'pass' },
  { label: 'Color contrast', status: '1 Review', variant: 'review' },
  { label: 'Link names', status: 'Pass', variant: 'pass' },
];

export const BEST_PRACTICES: BestPractice[] = [
  {
    icon: 'html',
    title: 'Use semantic HTML',
    description:
      'Choose native <button>, <a>, <nav>, and <main> elements so browsers provide keyboard and screen reader behavior automatically.',
    accent: 'primary',
  },
  {
    icon: 'contrast',
    title: 'Maintain accessible contrast',
    description:
      'Verify 4.5:1 contrast for body copy and 3:1 for large text, icons, and input borders across every state.',
    accent: 'secondary',
  },
  {
    icon: 'keyboard_tab',
    title: 'Ensure keyboard-only usability',
    description:
      'Never trap focus; support Tab, Shift+Tab, Enter, Space, and Escape across all interactive flows.',
    accent: 'primary',
  },
  {
    icon: 'image',
    title: 'Add meaningful alternative text',
    description:
      'Describe the purpose and content of informative images concisely; leave purely decorative graphics with empty alt="".',
    accent: 'secondary',
  },
  {
    icon: 'touch_app',
    title: 'Avoid hover-only interactions',
    description:
      'Tooltips, menus, and secondary actions must be reachable via click, tap, and keyboard focus—never hover alone.',
    accent: 'primary',
  },
  {
    icon: 'error_outline',
    title: 'Provide accessible form validation',
    description:
      'Pair error text with icons, bind messages using aria-describedby, and announce updates with aria-live regions.',
    accent: 'secondary',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-a11y',
    question: 'What is web accessibility?',
    answer:
      'Web accessibility is the practice of designing and engineering websites, apps, and digital tools so that people with disabilities—including visual, auditory, motor, and cognitive impairments—can perceive, understand, navigate, and interact with them effectively.',
    defaultOpen: true,
  },
  {
    id: 'what-does-a11y-mean',
    question: 'What does a11y mean?',
    answer:
      '"a11y" is a numeronym for "accessibility"—there are 11 letters between the first letter "a" and the last letter "y". It is widely used in engineering docs, issue trackers, and design systems.',
  },
  {
    id: 'what-are-aria',
    question: 'What are ARIA attributes?',
    answer:
      'ARIA (Accessible Rich Internet Applications) attributes are HTML attributes—such as aria-label, aria-expanded, and role="tablist"—that communicate widget roles, relationships, and dynamic states to assistive technologies when native HTML semantics are not enough.',
  },
  {
    id: 'what-is-wcag',
    question: 'What is WCAG?',
    answer:
      'WCAG (Web Content Accessibility Guidelines) is the international standard published by the W3C. Version 2.2 defines testable success criteria across Levels A, AA, and AAA, with Level AA serving as the primary compliance target for most web products.',
  },
  {
    id: 'how-lighthouse-works',
    question: 'How does Lighthouse measure accessibility?',
    answer:
      'Lighthouse runs automated axe-core DOM checks—inspecting color contrast, image alt text, form labels, button names, and ARIA validity—to compute a weighted 0–100 score. It also lists manual checks needed to confirm full keyboard and screen reader usability.',
  },
];
