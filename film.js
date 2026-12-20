function filmPage(){
 const fig=(id,label)=>`<figure><img src="eye${id}.webp" alt="${label}" tabindex="0" role="button" aria-label="Enlarge ${label}"><figcaption>${label}</figcaption></figure>`
 const link='<a class="filmvisit" href="https://barbenjamin.github.io/more-than-meets-the-eye/" target="_blank" rel="noopener">Visit the live site ↗</a>'
 return `<article class="issue cinema"><a href="#work">← All work</a>
 <div class="lead"><div><small>Responsive web design & development</small><h1>More Than Meets the Eye</h1>
 <p>How does a room make a character look powerful? What changes when half a face falls into shadow?</p>
 <p>I designed and built a guide to visual storytelling in film. Each chapter invites viewers to look at a scene through one lens — color, costume, set design or lighting.</p>
 ${link}</div><div><img class="filmstill" src="cinema/images/herojoker.webp" alt="Opening film still from the homepage"><small>Figma · HTML · CSS · JavaScript</small></div></div>
 <section><h2>01 &nbsp; Four ways into a scene</h2><p>My first Figma drafts gave each topic equal space under a single wide image. I wanted someone interested in lighting to be able to go straight there, while a curious viewer could compare all four topics first.</p>
 ${fig(2,'Early desktop layout · Hero, chapter links and supporting images')}
 <details><summary>View two earlier layout studies</summary><div class="artpair">${fig(4,'First layout study')}${fig(3,'Desktop spacing study')}</div></details></section>
 <section><h2>02 &nbsp; Planning for smaller screens</h2><p>I laid out the three sizes together in Figma. On desktop, the introduction sits beside the image. On tablet, it moves below the image and the navigation folds into a menu. On the phone, the chapters form a single vertical list.</p>
 ${fig(1,'Figma working file · Desktop, tablet and phone')}
 <div class="artpair">${fig(5,'Desktop wireframe · 1440 px')}${fig(0,'Tablet wireframe · 768 px')}</div></section>
 <section><h2>03 &nbsp; From Figma to the browser</h2><p>When I built the homepage, I moved the opening text over the film still. A dark gradient gives the headline contrast while keeping the scene visible. I paired Cormorant Garamond headings with Montserrat for navigation and body text.</p>
 <p>I used HTML for the page structure and CSS Grid for the chapters. The layout starts with one column, expands to two at 48rem and reaches four at 64rem. A short JavaScript function opens and closes the mobile menu.</p>
 <div class="filmstrip">${['colorspic','custompic','setdesign','lighting'].map((src,i)=>`<figure><img src="cinema/images/${src}.webp" alt="${['Color','Costume','Set design','Lighting'][i]} chapter still" tabindex="0" role="button"><figcaption>${['Color','Costume','Set design','Lighting'][i]}</figcaption></figure>`).join('')}</div></section>
 <section><h2>04 &nbsp; The finished homepage</h2><p>Scroll through the homepage or switch to a phone preview to compare the layouts. Chapter links open the published site in a new tab.</p>
 <div class="filmframe"><label><input type="checkbox"> Phone preview</label><iframe loading="lazy" src="cinema/index.html" title="More Than Meets the Eye homepage"></iframe></div>${link}</section>
 <div class="line"><a href="#work">← All work</a><a href="#petly">Next · Petly →</a></div></article>`
}
