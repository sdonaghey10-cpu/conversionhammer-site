import './growth-orbit.js';
export function createHome(React,runtime,Layout,LogoStrip,Counter,Link,Stories){
 const h=(type,props,...children)=>children.length===0?runtime.jsx(type,props||{}):children.length===1?runtime.jsx(type,{...props,children:children[0]}):runtime.jsxs(type,{...props,children});
 const cta=(label='See if you qualify',href='/qualify',variant='')=>h(href==='/qualify'?'a':Link,{href,className:'ed-button '+variant},h('span',{},label),h('span',{'aria-hidden':true,className:'ed-button-icon'},'↗'));
 const eyebrow=(number,text)=>h('div',{className:'ed-eyebrow'},h('span',{},number),text);
 const faqs=[
  ["Will ads work for my business?", "Start with your offer, market and what happens after a lead comes in. A campaign review shows what needs attention first."],
  ["Where is my ad budget going?", "See which ads lead to sales calls and where prospects drop off."],
  ["Is this a fit for my business?", "This is for established service businesses that already run ads and have someone to take sales calls."],
  ["What will I see in the reports?", "See what changed, what it cost and how many qualified calls or bookings it produced."],
  ["What if referrals already keep my team busy?", "Ads can help fill quieter weeks with people who need the same work your best referrals call about."]
 ];
 function Home(){return h(Layout,{},h('div',{className:'ed-home'},
  h('section',{className:'ch-hero ed-hero'},
   h('ch-impact-scene',{'aria-hidden':'true'}),
   h('div',{className:'ed-wrap ed-hero-inner'},
    h('div',{className:'ed-hero-top'},h('span',{className:'ed-eyebrow'},'Sales teams. Qualified opportunities.'),h('span',{className:'ed-availability'},h('i',{}),'Taking on a limited number of partners')),
    h('div',{className:'ed-hero-copy'},h('h1',{},'Fill your sales team’s',h('br',{}),'calendar with',h('br',{}),h('span',{},'qualified opportunities.')),
     h('p',{},'Get your existing campaigns reviewed. See which ads bring in people ready to book and how many of those inquiries reach your sales team.'),
     h('div',{className:'ed-hero-actions'},cta(),h(Link,{href:'/results',className:'ed-text-link'},'See the results',h('span',{'aria-hidden':true},'↗')))),
    h('p',{className:'ed-entry-note'},'Built for service businesses doing over $1M in revenue with a sales team in place.'),h('div',{className:'ed-hero-baseline'},h('span',{},'Your sales team. Better opportunities.'),h('button',{type:'button',onClick:()=>document.getElementById('the-system')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})},'Explore the system',h('span',{'aria-hidden':true},'↓')))
   )
  ),
  h(LogoStrip,{}),
  h(Stories.ProofBar,{}),
  h('section',{id:'the-system',className:'ed-system ed-paper'},h('div',{className:'ed-wrap'},
   eyebrow('01','The whole system'),
   h('div',{className:'ed-intro-grid'},h('h2',{},'Better opportunities.',h('br',{}),'Built around your sales team.'),h('div',{},h('p',{className:'ed-lead'},'Start with the team you already have.'),h('p',{},'Find the ads that bring in good inquiries. Then make it easier for those people to get a reply, book a call and talk to your sales team.'))),
   h('div',{className:'ed-service-list'},
    ...[
     ["01", "Ads that bring more of the right clients, immediately.", "Paid advertising & market research", "Get your existing campaigns audited. See which ads bring in people ready to book and which ones eat up your budget. Put more behind the ads that bring your sales team real opportunities."],
     ["02", "Make the right people stop scrolling.", "Creative optimization", "Test new hooks, videos and landing pages against the ads running today. Keep the ideas that bring in better conversations for your sales team."],
     ["03", "Reply while the lead is still looking.", "AI appointment setter", "A lead comes in after dinner. The AI appointment setter texts back, answers common questions and books a time on your calendar when there’s a fit."],
     ["04", "Never stop improving.", "Reporting & continuous improvement", "See which campaigns turn into qualified calls and booked work. Use that feedback to decide what to test next and where to put more budget."]
    ].map(([num,title,label,body])=>h('div',{className:'ed-service-row',key:num},h('span',{className:'ed-service-number'},num),h('div',{},h('h3',{},title),h('span',{className:'ed-service-label'},label)),h('p',{},body)))
   ),h('div',{className:'ed-section-end'},h('p',{},'A review of your current setup. A focused plan to make it work harder.'),cta('Explore services','/services','ed-button-dark'))
  )),
  h('section',{className:'ed-fit'},h('div',{className:'ed-wrap ed-fit-grid'},
   h('div',{},eyebrow('02','A stronger next chapter'),h('h2',{},'Is this',h('br',{}),'for you?'),h('p',{className:'ed-fit-intro'},'You have a sales team. Now you want marketing that keeps it busy with the right people.'),h('ch-growth-orbit',{'aria-hidden':'true'})),
   h('div',{className:'ed-fit-copy'},h('p',{className:'ed-lead'},'For established service businesses with a sales team and marketing already running.'),h('p',{},'Get a clear picture of which ads bring in good calls and what to fix first.'),h('dl',{className:'ed-fit-checklist'},...[
    ['Business stage','Over $1 million in annual revenue'],['Business type','Service business'],['Sales team','Someone other than the owner sells'],['Years in business','5+ years in business'],['Your goal','More qualified clients'],['Ad spend','Already investing in paid ads'],['Systems','A CRM and marketing already in place']
   ].map(([label,value])=>h('div',{key:label},h('dt',{},label),h('dd',{},value))))),
  )),
  h('section',{className:'ed-standard'},h('div',{className:'ed-wrap'},h('span',{className:'ed-eyebrow'},'The no-waste standard'),h('h2',{},'Less noise.',h('br',{}),'More ',h('span',{},'impact.')),h('div',{className:'ed-standard-bottom'},h('p',{},'Every campaign, follow-up sequence, and creative decision is built around one outcome: more qualified opportunities in front of your sales team.'),cta('See if you qualify','/qualify','ed-button-dark')))),
  h('section',{className:'ed-results ed-paper'},h('div',{className:'ed-wrap'},
   eyebrow('03','Proof over promises'),h('div',{className:'ed-results-heading'},h('h2',{},'The work.',h('br',{}),'The numbers.'),h('p',{},'Real businesses. Real campaigns. A clear view of what happens after the click.')),
   h('div',{className:'ed-evidence-grid'},h('figure',{className:'ed-evidence ed-evidence-wide'},h('div',{className:'ed-evidence-image'},h('img',{src:'/manus-storage/dashboard_meta_ads_129d2b31.png',alt:'Client campaign performance in Meta Ads Manager',width:1280,height:720,loading:'lazy'})),h('figcaption',{},h('span',{},'01 / Paid media'),h('strong',{},'Performance you can actually see.')))),
   h('div',{className:'ed-section-end'},h('p',{},'See the dashboards, stories, and results behind the work.'),cta('Explore client results','/results','ed-button-dark'))
  )),
  h(Stories.Showcase,{}),h(Stories.Marquee,{}),
  h('section',{className:'ed-faq ed-paper'},h('div',{className:'ed-wrap ed-faq-grid'},h('div',{},eyebrow('05','Straight answers'),h('h2',{},'Fair questions.',h('br',{}),'Honest answers.'),h('p',{},'Get answers before you change how you spend on ads.')),h('div',{className:'ed-faq-list'},...faqs.map(([question,answer],i)=>h('details',{key:question,open:i===0},h('summary',{},question,h('span',{'aria-hidden':true},'+')),h('p',{},answer)))))),
  h('section',{className:'ed-final'},h('div',{className:'ed-wrap'},eyebrow('Your next move','Starts with a conversation'),h('h2',{},'Get your current',h('br',{}),h('span',{},'campaigns reviewed.')),h('div',{className:'ed-final-bottom'},h('p',{},'Bring the ads you already run and find out what could bring your team better calls.'),cta('See if you qualify'))))
 ));}
 return Home;
}
