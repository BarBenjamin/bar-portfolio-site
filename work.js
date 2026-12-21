const work = [
['ambient','AMBIENT','Editorial design',5],
['futura','Futura','Typography',2,'A type specimen that lets readers compare Futura’s shapes across a headline, a full alphabet and a short line of display text.',
['Working with circles','I placed a red circle behind the opening letters to draw attention to the curves in the type. Fine rules divide the smaller samples so the reader can compare letters and numbers at a glance.',2,'Final type specimen']],
['third','Third Places','UX/UI design',10,'A tool for students looking for a free place to study or meet in New York. The key question is whether a space will work for the next few hours.',
['Finding a quiet spot','I mapped the decisions a student makes between opening the app and choosing a place. Noise level matters as much as distance when the goal is to concentrate.','flow','User flow · Finding a quiet spot'],
['Testing the sequence','The wireframes show how a student moves from search to filters, then compares nearby options and checks a location in detail.','wire','Mobile wireframes'],
['The first interface','The early concept used the name Agora. A list and map offer two ways to compare places. Based on feedback, I moved filters closer to search and kept one entry point for favorites in the main navigation.',10,'Agora · Early interface study']],
['cuny','CUNY Arts','Website redesign · Figma','cuny-10'],
['film','More Than Meets the Eye','Web design & development','cinema/images/lighting'],
['petly','Petly','Web design',1,'A landing page for a fictional pet adoption service. I designed the page in Figma around one decision, choosing a pet to learn more about.',
['The first screen','I paired a close-up photograph with a short invitation. The curved edge of the pink panel keeps the headline readable without covering the dog’s face.',1,'Hero banner'],
['Browsing pets','Below the banner, the layout shifts from a single image to a row of pet profiles. The following sections give visitors more context before they start the adoption process.',0,'Full landing page']],
['support','Help Is Available','Social poster',3,'A mental health awareness poster designed to make the 988 support number easy to remember.',
['A familiar object','A telephone hangs from its cord in a large field of warm color. I kept the message short and gave the number its own line so it stands apart from the illustration.',3,'Final awareness poster']],
['paper','Paper Morphing','Hand-drawn animation · 0:10','bird'],
['sack','Flour Sack','Character animation · Two studies','sack'],
['reel','Animation Demo Reel','Semester collection · 1:06','reel'],
['lookup','LOOK UP','Campaign design · Team project','lu0'],
['root','ROOT','Visual identity',8,'A wordmark for a fictional nonprofit, built around the idea of growth and connection.',
['Connecting the letters','I linked the two round letters into a continuous loop. Small leaves grow directly from the strokes, letting the lettering carry the botanical motif.',8,'Final wordmark']],
['event','Design Culture Now','Digital typography',4,'An online event announcement for a contemporary design series. The challenge was to make a dense schedule easy to scan.',
['Reading by date','I separated dates from speaker names and aligned each event to the same grid. A bright green accent connects the headline to the information at the bottom.',4,'Final event announcement']],
['usa','Made in USA','Image making',9,'A conceptual image about cultural identity, manufacturing and the American Dream.',
['An unexpected fortune','I replaced the familiar fortune with a country-of-origin label. The space between the two halves of the cookie draws the eye to the phrase and leaves its meaning open.',9,'Final composition']]
]
const main=document.querySelector('main'), modal=document.querySelector('dialog')
const groups=[
 ['digital','UX/UI & Web Design',['third','film','cuny','petly'],'<img src="cuny-10.webp" alt=""><img src="cuny-16.webp" alt="">'],
 ['print','Editorial & Typography',['ambient','futura','event'],'<img src="portrait.webp" alt="">'],
 ['animation','Animation',['paper','sack','reel'],''],
 ['visual','Branding & Visual Communication',['lookup','root','support','usa'],'<img src="3.webp" alt="">']
]
function tiles(keys){
 return keys.map(k=>work.find(w=>w[0]===k)).map(([id,name,type,img])=>`<a href="#${id}"><div class="stage ${id}">${id==="third"?phones():id==="film"?'<img src="cinema/images/lighting.webp" alt=""><div class="movie-title" aria-hidden="true">MORE THAN<br>MEETS THE EYE<span>SEE MOVIES DIFFERENTLY</span></div>': '<img src="'+img+'.webp" alt="">'}</div><div class="caption">${name}<span>↗</span></div><small>${type}</small></a>`).join('')
}
const allGroup=['all','All Projects',work.map(w=>w[0])]
const filters=[allGroup,...groups]
function portfolio(key){
 const group=filters.find(g=>g[0]===key)
 if(group){
 document.title=group[1]+' — Bar Benjamin'
 return `<section class="directory"><a class="back" href="#work">← All categories</a><h1>${group[1]}</h1>
 <div class="browse">${filters.map(([slug,title])=>`<a href="#${slug}" ${slug===key?'aria-current="page"':''}>${title}</a>`).join('')}</div>
 <div class="grid">${key==='all'?tiles(group[2]).replaceAll('href="#','href="#all/'):tiles(group[2])}</div></section>`
 }
 return `<section class="signature"><h1>Bar <i>Benjamin</i></h1><p>New York–based visual designer working across digital products, print, animation and brand identity.</p></section>
 <section id="work" class="collection"><div class="tools"><h2>Selected work</h2><nav aria-label="Categories">${groups.map(([id],i)=>`<a href="#${id}">${['UX/UI & Web','Editorial & Type','Animation','Branding & Visuals'][i]}</a>`).join('')}</nav><a class="everything" href="#all">View All Projects <span>↗</span></a></div>
 <div class="grid">${tiles(['third','futura','film','ambient','support','root'])}</div></section>`
}
function projectLinks(key,fromAll){
 const [slug,title,ids]=fromAll?allGroup:groups.find(g=>g[2].includes(key))
 const next=ids[(ids.indexOf(key)+1)%ids.length]
 main.querySelectorAll('article a[href="#work"]').forEach(a=>{a.href='#'+slug;a.textContent='← '+title;a.classList.add('back')})
 const a=main.querySelector('article > .line:last-child a:last-child')
 if(a){a.href=(fromAll?'#all/':'#')+next;a.textContent='Next · '+work.find(w=>w[0]===next)[1]+' →'}
}
function render(){
 modal.close()
 const fromAll=location.hash.startsWith('#all/')
 const key=location.hash.slice(fromAll?5:1),i=work.findIndex(w=>w[0]===key)
 document.title='Bar Benjamin — '+(work[i]?.[1]||'Visual Designer')
 if(key==='ambient')main.innerHTML=ambientPage()
 else if(key==='futura')main.innerHTML=futuraPage()
 else if(key==='third')main.innerHTML=placesPage()
 else if(key==='cuny')main.innerHTML=artsPage()
 else if(key==='film')main.innerHTML=filmPage()
 else if(key==='sack')main.innerHTML=sackPage()
 else if(key==='paper'||key==='reel')main.innerHTML=motionPage(key)
 else if(key==='lookup')main.innerHTML=lookupPage()
 else if(key==='about')main.innerHTML=`<div class="bio">
<section class="bio-row"><h1>About Me</h1><div><h2>Hi, I’m Bar Benjamin.</h2>
<p class="bio-lead">A multidisciplinary designer and problem solver based in New York City.</p>
<p>My background in management and leadership has shaped the way I approach design. Leading teams, training employees, and managing operations in fast-paced environments taught me how to understand people, adapt to challenges, and find practical solutions.</p>
<p>Today, I bring that perspective into UX/UI, product design, and visual communication. I’m interested in how design influences the way people think, feel, and interact with the world around them.</p>
<p>I enjoy combining creative thinking with problem-solving, exploring different perspectives, and turning complex ideas into simple, intuitive experiences.</p></div></section>
<section><h2>Skills &amp; Tools</h2><div class="bio-skills"><div><h3>Design</h3><ul><li>UX/UI Design</li><li>Product Design</li><li>Graphic Design</li><li>Branding &amp; Visual Identity</li><li>Editorial Design</li><li>Typography</li><li>Web Design</li><li>2D Animation</li></ul></div><div><h3>Tools &amp; Technologies</h3><ul><li>Figma</li><li>Procreate</li><li>Adobe Photoshop</li><li>Adobe Illustrator</li><li>Adobe InDesign</li><li>HTML &amp; CSS</li><li>JavaScript</li></ul></div><div><h3>Professional Skills</h3><ul><li>Leadership &amp; Team Management</li><li>Creative Problem-Solving</li><li>Communication</li><li>Collaboration</li><li>Critical Thinking</li><li>Adaptability</li></ul></div></div></section>
<section class="bio-row"><h2>Get in Touch</h2><div><p>I’m open to new opportunities, creative collaborations, and conversations about design.</p>
<div class="bio-links"><a href="mailto:Hibarbenjamin@gmail.com">Hibarbenjamin@gmail.com ↗</a><a href="https://www.linkedin.com/in/bar-benjamin/" target="_blank" rel="noopener">LinkedIn ↗</a></div><a class="back" href="#work">Browse my work ↗</a></div></section></div>`
 else if(i<0)main.innerHTML=portfolio(key)
 else{
 const [id,name,type,img,intro,...steps]=work[i],next=work[(i+1)%work.length]
 main.innerHTML=`<article><a href="#work">← All work</a><h1>${name}</h1><small>${type}</small><p>${intro}</p>${steps.map(([title,body,file,caption])=>`<h2>${title}</h2><p>${body}</p><figure><img tabindex="0" role="button" aria-label="Enlarge ${caption}" src="${file}.webp" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}<div class="line"><a href="#work">← All work</a><a href="#${next[0]}">Next · ${next[1]} →</a></div></article>`
 }
 if(i>=0)projectLinks(key,fromAll)
 document.querySelector('header nav').querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===(key==='about'?'#about':'#work')))
 window.scrollTo(0,0)
 if(key==='work')document.querySelector('#work').scrollIntoView()
}
main.onclick=e=>{
 if(!e.target.matches('figure img'))return
 const img=modal.querySelector('img')
 img.src=e.target.src
 img.alt=e.target.alt
 modal.showModal()
 modal.scrollTop=0
}
main.onkeydown=e=>{if(e.target.matches('figure img')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}}
modal.onclick=()=>modal.close()
window.onhashchange=render
render()

function lookupPage(){
 const art=(i,alt,label)=>`<figure><img src="lu${i}.webp" alt="${alt}" tabindex="0" role="button" aria-label="Enlarge ${alt}"><figcaption>${label}</figcaption></figure>`
 return `<article class="issue lookup-case"><a href="#work">← All work</a>
 <section><small>NYC pedestrian awareness campaign · Team project</small>
 <h1>LOOK UP</h1>
 <p>How do you catch the attention of someone looking at a phone? Our team created LOOK UP to encourage New Yorkers to notice the people sharing their sidewalk.</p>
 <p><strong>My role</strong> &nbsp; Project manager and social media designer. I developed the traffic cone concept, created the poster imagery, wrote campaign copy and designed the four logo concepts and all four mockups shown here. The campaign logo in my mockups was designed by a teammate.</p>
 ${art(0,'Billboard with three pedestrians wearing traffic cones over their heads','01 / Billboard study · “Don’t get caught up”')}</section>
 <section><h2>Research &amp; key findings</h2>
 <p>Our team, Visionary Studio, kept noticing how one person slowing down could change the pace of an entire sidewalk. We asked 28 people about walking in New York City. This small, exploratory survey reflects their experiences and cannot represent all New Yorkers.</p>
 <ul class="lu-findings">
 <li><strong>67.9%</strong><span>19 of 28</span>Often or very often had to slow down, stop or change direction because someone seemed distracted by a phone.</li>
 <li><strong>82.1%</strong><span>23 of 28</span>Selected busy sidewalks as a place where distracted walking caused the most problems.</li>
 <li><strong>46.4%</strong><span>13 of 28</span>Chose slow walking as the most frustrating behavior, ahead of sudden stops.</li>
 </ul>
 <small>NYC Pedestrian Experience Survey · Questions 10, 13 and 11 · Respondents could select multiple locations.</small>
 </section>
 <section><h2>Why a traffic cone?</h2>
 <p>When I see an orange cone in the road, I know I have to move around it. On a crowded sidewalk, I make the same adjustment when someone stops to check their phone.</p>
 <p>For my posters, I put the cone over the pedestrian’s head. It blocks their view and tells everyone behind them to change course. The person absorbed in the screen becomes the obstacle.</p>
 <div class="lu-pair lu-cones">${art(10,'Three pedestrians holding phones with orange traffic cones covering their heads','Street scene · The cone as a warning')}${art(8,'Three figures in pink and orange against a black-and-white crowd','Billboard artwork · Selective color')}</div>
 <p>I kept the crowd in black and white and picked out the three walkers in hot pink and orange. Even from across the street, I wanted people to spot who was blocking the way.</p></section>
 <section><h2>Finding a New York voice</h2>
 <p>I tried a few ways to get someone’s attention in the time it takes to pass a poster. These are three of my lines from our team brainstorm.</p>
 <dl class="lu-copy">
 <div><dt>Headline</dt><dd>“Your Phone Can Wait. NYC Can’t.”</dd></div>
 <div><dt>Tagline</dt><dd>“Same City, Shared Space.”</dd></div>
 <div><dt>Slogan</dt><dd>“Walk, Don’t Block.”</dd></div>
 </dl>
 <p>In the slogan, I cut the message down to three words. For the mockups, I worked with Eliane J.’s lines, including “Don’t be a roadblock on the sidewalk.” The billboard shows a literal obstacle, while the phone screen puts the word “roadblock” across the pedestrian.</p></section>
 <section><h2>Two ways to read a gesture</h2>
 <p>My first question was whether a single line could suggest looking up. I paired an L with a face tilted toward the sky. In a second direction, I flipped the gesture. A pedestrian looking down at a phone takes the place of the K.</p>
 <div class="lu-pair lu-type">${art(4,'An L beside a face looking upward','Profile symbol')}${art(5,'A walking phone user forms the K in LOOK UP','Walking K · Wordmark')}</div>
 <p>I kept the stride and changed the lettering. A heavy outline brings the figure into the graffiti version. In the sticker, sneakers and an upward arrow carry the movement even after the phone disappears.</p>
 <div class="lu-pair">${art(6,'Outlined bubble lettering around the walking figure','Graffiti wordmark')}${art(7,'Pink outlined lettering with sneakers and an arrow','Sticker concept')}</div>
 <h2>Choosing the campaign logo</h2>
 <p>After discussing the different directions, we chose graffiti lettering because it felt at home on New York City streets. The bold outlines and playful letterforms echoed the street art we saw around us. We selected a teammate’s design as the campaign logo, and I used it across my billboard, bus shelter, social story and street posters.</p></section>
 <section><h2>From one pedestrian to a poster</h2>
 <p>For the vertical poster, I focused on one person with a coffee in one hand and a phone in the other. I shifted the image to orange and magenta, then flipped it horizontally. I split “Don’t be a” around the cone and set “ROADBLOCK” across the walker’s body.</p>
 <div class="lu-pair lu-process">${art(9,'A walker in a tan coat carrying coffee and a phone beneath a traffic cone','01 / Original composition')}${art(12,'The same pedestrian in orange and magenta','02 / Color treatment')}${art(11,'Finished poster reading Don’t be a roadblock on the sidewalk','03 / Final poster')}</div></section>
 <section><h2>From the bus stop to the phone</h2>
 <p>For “Don’t be a roadblock on the sidewalk,” I stacked the words over a single pedestrian. The bus shelter and social story share a tall frame, but the phone puts the reminder on the very screen competing for attention.</p>
 <div class="lu-pair lu-social">${art(1,'Campaign poster at a New York bus shelter','02 / Bus shelter')}${art(3,'Vertical campaign story displayed on a phone','03 / Social story')}</div>
 <p>On the wall, I repeated the poster three times. The yellow headline runs across the row, giving someone walking past another chance to catch the message.</p>
 ${art(2,'Three orange campaign posters pasted side by side','04 / Street poster series')}</section>
 <div class="line"><a href="#work">← All work</a><a href="#root">Next · ROOT →</a></div></article>`
}

function motionPage(key){
 const paper=key==='paper'
 const [,title,sub,poster]=work.find(w=>w[0]===key)
 return `<article class="issue motion"><a href="#work">Back</a>
 <section><small>${sub}</small><h1>${title}</h1>
 <p>${paper?'I drew this short animation by hand in Procreate on my iPad for an animation class. A sheet of lined paper crumples into a ball, then unfolds into a plane, a bird and a boat.':'I put together this reel from projects I animated over one semester. It opens with a bouncing ball and a shape study, then moves into walk cycles, paper transformations and character animation.'}</p>
 <video controls playsinline preload="none" poster="${poster}.webp" aria-label="${title}" src="${key}.mp4" ${paper?'loop':''}></video>
 ${paper?`<h2>One sheet, three silhouettes</h2>
 <p>The crumpled ball gave me a way to move between shapes. I kept the blue lines and red margin visible through each fold so you can follow the same sheet from the night sky to the water.</p>
 <div class="frames">${[['plane','Paper plane against a starry sky'],['bird','Folded bird in flight'],['boat','Paper boat riding blue waves']].map(([file,alt])=>`<figure><img tabindex="0" role="button" aria-label="Enlarge ${alt}" alt="${alt}" src="${file}.webp"><figcaption>${alt}</figcaption></figure>`).join('')}</div>`:`<h2>Inside the reel</h2><p>Watch for the change in pace between the figure walking past neon storefronts and the quieter scene of a young man coming home to his dog.</p><a class="back" href="#paper">Watch Paper Morphing on its own →</a>`}
 </section><div class="line"><a href="#work">Back</a><a href="#">Next</a></div></article>`
}

function sackPage(){
 return `<article class="issue motion"><a href="#work">Back</a>
 <section><small>Character animation · Two studies</small><h1>Flour Sack</h1>
 <p>How do you show hesitation without a face? In these two animations for class, I used the shape of a flour sack and the timing of each jump to show what the character was thinking.</p>
 <div class="sack-grid">
 <div><h2>Across the canyon</h2>
 <video aria-label="Flour sack jumping across a canyon" controls playsinline preload="none" loop poster="sack.webp" src="sack.mp4"></video>
 <p>The sack leans over the edge, backs up and takes a running jump. I held the pause at the cliff to give the leap a moment of doubt.</p></div>
 <div><h2>Into the pool</h2>
 <video aria-label="Flour sack climbing a block and diving into a small pool" controls playsinline preload="none" loop poster="heavy.webp" src="heavy.mp4"></video>
 <p>I used the block to show the effort of climbing. The sack flattens against the top, gathers itself at the edge and tumbles into the tiny pool below.</p></div></div></section>
 <section><h2>Class references</h2><p>My instructor provided these two reference sheets. I used them to study how a sack can shift its weight, stretch and fold while keeping its volume.</p>
 <div class="sack-grid">${[['distortions','Squash, stretch and twists'],['poses','Emotion through posture']].map(([file,label])=>`<figure><img src="${file}.jpg" tabindex="0" role="button" aria-label="Enlarge reference sheet for ${label}" alt="${label}"><figcaption>${label} · Reference supplied by instructor</figcaption></figure>`).join('')}</div></section>
 <div class="line"><a href="#work">Back</a><a href="#">Next</a></div></article>`
}
