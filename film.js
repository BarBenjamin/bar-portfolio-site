function filmPage(){
 const fig=(id,label)=>`<figure><img src="eye${id}.webp" alt="${label}" tabindex="0" role="button" aria-label="Enlarge ${label}"><figcaption>${label}</figcaption></figure>`
 const link='<a class="filmvisit" href="https://barbenjamin.github.io/more-than-meets-the-eye/" target="_blank" rel="noopener">Visit the live site ↗</a>'
 return `<article class="issue cinema"><a href="#work">← All work</a>
 <div class="lead"><div><small>Responsive web design & development</small><h1>More Than Meets the Eye</h1>
 <p>How does a room make a character look powerful? What changes when half a face falls into shadow?</p>
 <p>I designed and built a guide to visual storytelling in film. Each chapter invites viewers to look at a scene through one lens — color, costume, set design or lighting.</p>
 ${link}</div><div><img class="filmstill" src="cinema/images/herojoker.webp" alt="Opening film still from the homepage"><small>Figma · HTML · CSS · JavaScript</small></div></div>
 <section><h2>01 &nbsp; The concept</h2>
 <p>When I watch a movie, I often find myself looking past the action. I notice the color of a room, what a character is wearing, or a detail in the background. I wanted to give other viewers a way to explore how those choices shape what we feel.</p></section>
 <section><h2>02 &nbsp; Information architecture</h2>
 <p>I organized the guide around four questions. What colors stand out? What do the clothes tell us? What belongs in this room? Where does the light fall? Each question leads to a chapter that viewers can explore in any order.</p>
 <div class="filmstrip">${['colorspic','custompic','setdesign','lighting'].map((src,i)=>`<figure><img src="cinema/images/${src}.webp" alt="${['Color','Costume','Set design','Lighting'][i]} chapter still" tabindex="0" role="button"><figcaption>${['Color','Costume','Set design','Lighting'][i]}</figcaption></figure>`).join('')}</div></section>
 <section><h2>03 &nbsp; Wireframing in Figma</h2>
 <p>My first sketch gave the opening image most of the space. In the next draft, I added a headline, a short introduction and a button. Below that, I kept all four chapters in one row so viewers could compare their options at a glance.</p>
 <div class="artpair">${fig(2,'First sketch · Image and chapter links')}${fig('-1','Revised homepage · Headline, introduction and button')}</div>
 <details><summary>View two earlier layout studies</summary><div class="artpair">${fig(4,'First layout study')}${fig(3,'Desktop spacing study')}</div></details></section>
 <section><h2>04 &nbsp; Designing the inner pages</h2>
 <p>On the Color page, I reused the four-card layout to explore emotion, tension, mood and visual style. The challenge was to make those ideas distinct. For example, one card pairs saturated colors with emotional intensity, while another uses dark tones and contrast to explain tension.</p>
 <p>About the Creator needed a different structure. I put my reasons for building the guide in the main column and grouped my education, skills and interests in a sidebar.</p>
 <div class="artpair">${fig('-5','Color · Desktop chapter layout')}${fig('-9','About the Creator · Story and sidebar')}</div>
 <details><summary>Compare the tablet and phone layouts for Color</summary><div class="artpair">${fig('-6','Tablet · Images alongside explanations')}${fig('-8','Phone · Four stacked topics')}</div></details></section>
 <section><h2>05 &nbsp; Responsive design</h2><p>I laid out the three sizes together in Figma. On desktop, the introduction sits beside the image. On tablet, it moves below the image and the navigation folds into a menu. On the phone, the chapters form a single vertical list.</p>
 <details><summary>View the three layouts together in Figma</summary>${fig(1,'Figma working file · Desktop, tablet and phone')}</details>
 <div class="artpair devices">${fig(5,'Desktop wireframe · 1440 px')}${fig(0,'Tablet wireframe · 768 px')}${fig('-4','Phone · Stacked chapters')}</div></section>
 <section><h2>06 &nbsp; Development</h2><p>When I built the homepage, I moved the opening text over the film still. A dark gradient gives the headline contrast while keeping the scene visible. I paired Cormorant Garamond headings with Montserrat for navigation and body text.</p>
 <p>I used HTML for the page structure and CSS Grid for the chapters. The layout starts with one column, expands to two at 48rem and reaches four at 64rem. A short JavaScript function opens and closes the mobile menu.</p>
 </section>
 <section><h2>07 &nbsp; Final website</h2><p>Scroll through the homepage or switch to a phone preview to compare the layouts. Chapter links open the published site in a new tab.</p>
 <div class="filmframe"><label><input type="checkbox"> Phone preview</label><iframe loading="lazy" src="cinema/index.html" title="More Than Meets the Eye homepage"></iframe></div>${link}</section>
 <div class="line"><a href="#work">← All work</a><a href="#petly">Next · Petly →</a></div></article>`
}
