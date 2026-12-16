import type { Resource } from './types';

export const CAREER_GUIDE_SLUG = 'how-to-become-a-webflow-developer-2026';

const content = `
<p>A Webflow career can start in several places: building sites as a developer, designing in the platform, leading projects or handling SEO for Webflow sites. This guide shows what a Webflow career looks like, which skills employers ask for, and how to go from learning the platform to landing your first Webflow developer job in the US or Canada.</p>
<p>If you are starting from zero, the short route is to learn the platform, build real projects, show them in a portfolio and then apply to roles that match your level. The sections below walk through each step.</p>

<h2>What a Webflow career looks like</h2>
<p>The roles on our job board fall into a few groups, and each one is a different way into a Webflow career:</p>
<ul>
<li><strong>Developer:</strong> builds and maintains sites in Webflow, sets up CMS collections, adds interactions and custom code.</li>
<li><strong>Designer:</strong> shapes layouts, typography and brand in the platform, often building the design directly.</li>
<li><strong>Project lead:</strong> coordinates designers, developers and clients so a site ships on time.</li>
<li><strong>SEO and growth roles:</strong> configure titles, structure and content so Webflow sites can be found on Google.</li>
</ul>
<p>Many people move between these over time. Not sure whether the developer or designer path fits you? Read our guide to <a href="/resources/webflow-designer-vs-webflow-developer">Webflow designer vs Webflow developer</a>.</p>

<h2>Skills Webflow employers ask for</h2>
<p>Job listings on the board repeatedly mention the same kinds of work:</p>
<ul>
<li>CMS work: structuring collections, fields and templates so content teams can publish on their own.</li>
<li>Building landing pages and marketing pages that are responsive on every screen size.</li>
<li>Front-end code: HTML, CSS and, for some roles, JavaScript for custom behaviour.</li>
<li>Interactions and animation inside Webflow.</li>
<li>Connecting forms and third-party tools.</li>
</ul>
<p>Read the full description of any role you want, because requirements differ between companies. Compare each listing with your own experience and note the gaps.</p>

<h2>Building a portfolio that gets you hired</h2>
<p>Employers want proof that you can ship. A strong portfolio has a handful of live Webflow sites, even if they are personal or practice projects. For each one, say what the goal was, what you built and what your role was.</p>
<ul>
<li>Show at least one project with a CMS, and one with a clear landing page goal.</li>
<li>Link to the live site so reviewers can test it on their phone.</li>
<li>Explain your decisions briefly: how you structured classes, collections or layouts.</li>
</ul>

<h2>Freelance, part-time or full-time: choosing your path</h2>
<p>Webflow work comes in several forms. Full-time roles give stability and a team to learn from. Part-time and contract roles let you build experience alongside other work. Freelancing gives control over your clients and schedule, but you also handle finding work and managing projects yourself.</p>
<p>Many people start with small freelance or part-time projects to build their portfolio, then move to the path that suits them. You can see what is on offer right now in the <a href="/jobs/category/freelance">freelance Webflow jobs</a> category.</p>

<h2>Where to find Webflow careers and your first Webflow developer job</h2>
<p>Start with a board that lists only Webflow roles. Browse the current <a href="/jobs/category/webflow-developer">Webflow developer openings</a>, and if you want to work from home, check the <a href="/jobs/category/remote">remote Webflow jobs</a> as well. Our listings serve the US and Canada.</p>
<ul>
<li>Apply with a portfolio link, not only a resume.</li>
<li>Match your cover note to the skills named in the listing.</li>
<li>Check whether the role is full-time, part-time, freelance or contract before you apply.</li>
</ul>

<h2>Keeping your skills current</h2>
<p>Webflow adds features over time, so keep learning once you are working. The official <a href="https://university.webflow.com" target="_blank" rel="noopener noreferrer">Webflow University</a> has free lessons and courses on the platform. Practise new features on a real project and add the results to your portfolio.</p>

<h2>Frequently asked questions</h2>
<h3>How do I start a Webflow career?</h3>
<p>Learn the platform through Webflow University, build a few real sites, put them in a portfolio and apply to roles that match your skills.</p>
<h3>Do I need to code to get a Webflow developer job?</h3>
<p>Knowing HTML and CSS helps a lot, because Webflow generates that code from visual settings. JavaScript is useful for some roles but not all.</p>
<h3>Can I build a Webflow career as a freelancer?</h3>
<p>Yes. Many people freelance from the start or alongside a job. You handle finding clients and managing projects yourself.</p>
<h3>Where can I find Webflow developer jobs?</h3>
<p>Browse the Webflow developer, remote and freelance categories on this job board.</p>
`;

export function applyCareerGuideOverride(r: Resource): Resource {
  if (r.slug !== CAREER_GUIDE_SLUG) return r;
  return {
    ...r,
    title: 'How to Become a Webflow Developer and Build a Webflow Career',
    metaTitle: 'Webflow Career Guide 2026: How to Become a Webflow Developer | Webflow Jobs',
    metaDescription:
      'Plan your Webflow career: the skills employers ask for, how to build a portfolio, and where to find Webflow developer jobs in the US and Canada.',
    content,
    updatedAt: '2026-12-15T00:00:00.000Z',
  };
}
