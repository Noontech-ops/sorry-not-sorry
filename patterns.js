const PATTERNS = [
  // Responsibility deflectors
  { phrase: "mistakes were made", decoded: "we did it but won't say who", category: "deflector" },
  { phrase: "we take full responsibility", decoded: "we're saying this so you stop asking", category: "deflector" },
  { phrase: "take full responsibility", decoded: "saying this so you stop asking", category: "deflector" },
  { phrase: "regrettable situation", decoded: "bad thing we caused", category: "deflector" },
  { phrase: "unfortunate situation", decoded: "thing we caused that we wish you didn't know about", category: "deflector" },
  { phrase: "fell short of our standards", decoded: "got caught not meeting the bar we publicly set", category: "deflector" },
  { phrase: "did not meet our expectations", decoded: "did exactly what our incentives rewarded", category: "deflector" },
  { phrase: "not reflective of our values", decoded: "extremely reflective of our values, just not the ones on the wall", category: "deflector" },
  { phrase: "does not reflect who we are", decoded: "reflects exactly who we are when no one's looking", category: "deflector" },
  { phrase: "an oversight on our part", decoded: "we knew and hoped no one would notice", category: "deflector" },

  // Passive voice shields
  { phrase: "it has come to our attention", decoded: "we got caught", category: "passive" },
  { phrase: "it was brought to our attention", decoded: "someone forced us to look at this", category: "passive" },
  { phrase: "concerns have been raised", decoded: "people are angry", category: "passive" },
  { phrase: "questions have been raised", decoded: "people are demanding answers", category: "passive" },
  { phrase: "the situation has evolved", decoded: "it got worse and we can't hide it", category: "passive" },
  { phrase: "we have become aware", decoded: "we can no longer pretend we don't know", category: "passive" },

  // Minimizers
  { phrase: "isolated incident", decoded: "pattern we hope you don't notice", category: "minimizer" },
  { phrase: "a small number of", decoded: "enough to be a problem", category: "minimizer" },
  { phrase: "a limited number of", decoded: "more than we want to admit", category: "minimizer" },
  { phrase: "may have been affected", decoded: "were definitely affected", category: "minimizer" },
  { phrase: "some users may have experienced", decoded: "many users definitely experienced", category: "minimizer" },
  { phrase: "minor disruption", decoded: "significant disruption we're downplaying", category: "minimizer" },
  { phrase: "briefly impacted", decoded: "impacted for longer than we'll admit", category: "minimizer" },
  { phrase: "a subset of", decoded: "a lot of", category: "minimizer" },

  // Future deflectors
  { phrase: "going forward", decoded: "please forget what happened", category: "future" },
  { phrase: "moving forward", decoded: "let's stop talking about this", category: "future" },
  { phrase: "committed to doing better", decoded: "we'll try until the news cycle moves on", category: "future" },
  { phrase: "committed to improvement", decoded: "committed to appearing to improve", category: "future" },
  { phrase: "lessons learned", decoded: "we got caught this time", category: "future" },
  { phrase: "taken steps to ensure", decoded: "created a committee that meets quarterly", category: "future" },
  { phrase: "working around the clock", decoded: "sent an email about it", category: "future" },
  { phrase: "top priority", decoded: "one of forty-seven top priorities", category: "future" },
  { phrase: "immediate action", decoded: "action sometime this quarter", category: "future" },

  // Non-apologies
  { phrase: "sorry if you were offended", decoded: "this is your fault for having feelings", category: "nonapology" },
  { phrase: "sorry if anyone was offended", decoded: "this is everyone's fault but ours", category: "nonapology" },
  { phrase: "we apologize for any inconvenience", decoded: "we don't think this is a big deal", category: "nonapology" },
  { phrase: "apologize for any inconvenience", decoded: "don't think this is a big deal", category: "nonapology" },
  { phrase: "we regret any confusion", decoded: "you misunderstood and that's on you", category: "nonapology" },
  { phrase: "we're sorry you feel that way", decoded: "we're not sorry for what we did", category: "nonapology" },
  { phrase: "sorry you feel that way", decoded: "not sorry for what we did", category: "nonapology" },
  { phrase: "we hear your concerns", decoded: "we've noted your complaints and filed them nowhere", category: "nonapology" },
  { phrase: "we hear you", decoded: "we hear you and are choosing to ignore you", category: "nonapology" },
  { phrase: "we understand your frustration", decoded: "we understand you're frustrated and don't care enough to fix it", category: "nonapology" },
  { phrase: "appreciate your patience", decoded: "thanks for not leaving yet", category: "nonapology" },
  { phrase: "thank you for your patience", decoded: "we know you had no choice but to wait", category: "nonapology" },

  // Vague promises
  { phrase: "thorough review", decoded: "internal meeting that changes nothing", category: "vague" },
  { phrase: "thorough investigation", decoded: "internal review designed to find nothing", category: "vague" },
  { phrase: "appropriate action", decoded: "whatever we can get away with", category: "vague" },
  { phrase: "appropriate measures", decoded: "the minimum we can do without legal risk", category: "vague" },
  { phrase: "comprehensive plan", decoded: "PowerPoint we'll present once", category: "vague" },
  { phrase: "robust processes", decoded: "the same process with a new name", category: "vague" },
  { phrase: "enhanced protocols", decoded: "added a checkbox to a form", category: "vague" },
  { phrase: "dedicated team", decoded: "two interns and a Slack channel", category: "vague" },
  { phrase: "industry-leading", decoded: "roughly average", category: "vague" },
  { phrase: "best-in-class", decoded: "we chose the class", category: "vague" },
  { phrase: "world-class", decoded: "normal", category: "vague" },
  { phrase: "deeply committed", decoded: "mildly interested when convenient", category: "vague" },
  { phrase: "at the core of everything we do", decoded: "mentioned in our annual report", category: "vague" },
  { phrase: "stakeholders", decoded: "people we're legally obligated to inform", category: "vague" },
  { phrase: "transparency", decoded: "telling you as little as legally required", category: "vague" },
  { phrase: "proactive steps", decoded: "reactive steps we're rebranding", category: "vague" },
  { phrase: "remain committed", decoded: "haven't changed anything yet", category: "vague" },
];

const CATEGORY_LABELS = {
  deflector: "Responsibility Deflector",
  passive: "Passive Voice Shield",
  minimizer: "Minimizer",
  future: "Future Deflector",
  nonapology: "Non-Apology",
  vague: "Vague Promise",
};

const CATEGORY_COLORS = {
  deflector: "var(--cat-deflector)",
  passive: "var(--cat-passive)",
  minimizer: "var(--cat-minimizer)",
  future: "var(--cat-future)",
  nonapology: "var(--cat-nonapology)",
  vague: "var(--cat-vague)",
};

const EXAMPLES = [
  {
    label: "Tech Data Breach",
    text: `We recently became aware of a security incident that may have affected a small number of our users. We take the privacy and security of our users' data very seriously, and this isolated incident does not reflect who we are as a company.

We have taken immediate action and assembled a dedicated team to conduct a thorough investigation. Going forward, we are committed to implementing enhanced protocols and robust processes to ensure this does not happen again.

We apologize for any inconvenience this may have caused and appreciate your patience as we work through this. Transparency remains at the core of everything we do.`
  },
  {
    label: "CEO Steps Down",
    text: `After much reflection, I have decided to step down from my role as CEO. It has come to our attention that some of my actions fell short of our standards and did not meet our expectations for leadership at this company.

Mistakes were made during my tenure, and while these were not reflective of our values, I take full responsibility. I'm sorry if anyone was offended by my conduct.

The board has taken appropriate action and will conduct a thorough review to ensure the company moves forward with the world-class leadership it deserves. We remain committed to doing better and have already taken proactive steps toward improvement.`
  },
  {
    label: "Product Failure",
    text: `We understand your frustration regarding the recent service disruption. Some users may have experienced a minor disruption that briefly impacted a subset of our platform's functionality.

Our team has been working around the clock to resolve this, and it is now our top priority. We hear your concerns and have taken steps to ensure this regrettable situation does not recur.

Lessons learned from this experience will inform our comprehensive plan for building industry-leading reliability. We hear you, and we are deeply committed to providing the best-in-class experience you expect. Thank you for your patience.`
  },
  {
    label: "Airline Overbooking",
    text: `We regret any confusion surrounding Flight 2847. An unfortunate situation arose when a limited number of passengers were asked to deplane due to an oversight on our part.

Concerns have been raised about how this was handled, and we're sorry you feel that way. The situation has evolved, and we have become aware that our existing protocols need to be updated.

Moving forward, we are taking immediate action to implement appropriate measures. We remain committed to our stakeholders and to providing the transparency our customers deserve. We apologize for any inconvenience.`
  }
];
