function artsPage(){
 const pic=(n,title,cls='')=>`<figure class="${cls}"><img loading="lazy" src="cuny-${n}.${[11,12].includes(n)?'png':'webp'}" alt="${title}" tabindex="0" role="button" aria-label="Enlarge ${title}"><figcaption>${title}</figcaption></figure>`
 const views=['All opportunities','Museums','Performing Arts','Special Access','CUNY Venues','Manhattan']
 return `<article class="issue arts"><a href="#work">← All work</a>
 <div class="lead"><div><small>Academic project · Desktop & mobile design · Figma</small>
 <h1>CUNY Arts</h1><p>What can I see with my student ID, and how far would I have to travel?</p>
 <p>I redesigned the CUNY Arts homepage in Figma to help CUNY students find free or low-cost museum visits, concerts and theatre tickets across New York City. I also wanted to give them a reason to try something unfamiliar.</p></div>
 ${pic(10,'Final design · Special Access','artcover')}</div>
 <section class="name-story"><h2>01 &nbsp; The design brief</h2><div><p>The assignment called for high-fidelity Figma prototypes for large and small screens. I designed a desktop directory and a mobile layout with a compact menu.</p>
<p>The <a href="https://www.cuny.edu/academics/current-initiatives/cuny-arts/" target="_blank" rel="noopener">original CUNY Arts page ↗</a> opens with the program’s mission. The brief asked us to set aside the university-wide navigation and build a dedicated menu from our sitemap. I started by considering how much a student might already know when they arrive.</p></div></section>
 <section><h2>02 &nbsp; Three ways to find an opportunity</h2>
 <div class="arts-needs"><div><small>Discovery</small><h3>“What can I do for free?”</h3><p>The All view puts offers on the homepage. A first-time visitor can spot free admission to MoMA without choosing a category first.</p></div>
 <div><small>Exploration</small><h3>“I’d like to see a show.”</h3><p>Performing Arts brings jazz, theatre and storytelling into one view. Students who care more about travel can start with a borough instead.</p></div>
 <div><small>Known-item search</small><h3>“Where’s the Whitney?”</h3><p>A returning visitor can choose Museums and scan the blue venue names for Whitney Museum. The card lists the admission offer and borough.</p></div></div></section>
 <section><h2>03 &nbsp; From wireframe to first draft</h2><div class="artpair">${pic(0,'Wireframe · Two rows for interests and locations')}${pic(2,'First visual draft · Photography, blue and yellow')}</div><details><summary>More drafts from Figma</summary><div class="artpair">${pic(1,"Testing borough photos in the wireframe")}${pic(4,"Exploring the centered headline")}</div>${pic(5,"Adjusting the headline and spacing in Figma")}</details><p>Once I added photos, both rows competed for attention. A student looking for a museum still had to choose a category before seeing a single offer.</p></section>
 <section><h2>04 &nbsp; Finding room for the offers</h2><p>I tried moving the headline to the darker side of the photograph and adding an Explore Events button. The darker background made the text easier to read, but the button gave little indication of the choices ahead.</p>
 ${pic(3,'Intermediate draft · Photo cards for museums, music and theatre')}
 <p>In the final design, I kept the museum photograph, added a blue overlay and brought the headline back to the center. I replaced the button and large category tiles with filters above the image. The first row of offers now follows the headline.</p>
 ${pic(8,'Final design · Museums selected','arthead')}</section>
 <section><h2>05 &nbsp; Comparing options</h2><p>Each desktop card puts the venue first, followed by the student offer and location. That keeps a free visit and a discounted ticket easy to compare across a row.</p>
 ${pic(14,'Museum listings · Select the image to see the complete grid','artcards')}
 <p>I kept photography for the boroughs. A student planning a day in Manhattan can see how many venues are listed before narrowing the results.</p>
 ${pic(13,'Explore by Borough · Brooklyn, Manhattan and Queens')}</section>
 <section><h2>06 &nbsp; Desktop screens</h2><p>The blue highlight marks the active category. In the Manhattan view, the location filter narrows the list to 17 opportunities and includes a link to clear it. Choose a screen below to compare the Figma exports. Scroll inside the preview to see the full page, or select the image to enlarge it.</p>
 <div class="artviews" role="group" aria-label="Figma screens">${views.map((v,i)=>`<label><input type="radio" name="artsview" ${i?'':'checked'}><span>${v}</span></label><div class="artpanel" tabindex="0" aria-label="${v} preview">${pic(7+i,v)}</div>`).join('')}</div>
 <details><summary>Footer and student resources</summary>${pic(15,'Quick links and contact information')}</details></section>
 <section><h2>07 &nbsp; Mobile navigation</h2><p>On a phone, I moved the five category choices into a menu. The blue highlight still marks the active choice. I also shortened the cards to the venue name and borough, so students can scan six places in two columns before choosing View All (29).</p>
 <div class="artsphones">${pic(16,'Mobile homepage · Six of 29 opportunities')}${pic(6,'Open menu · All selected')}</div></section>
 <section class="name-story"><h2>08 &nbsp; What I learned</h2><div><p>The most useful change was giving each kind of content a different job. Photos help students recognize a borough. Short text labels let them switch categories. The cards carry the details they need to decide where to go.</p><p>For repeat visitors, I’d test a short “What’s new” section to highlight recently added offers. I’d also bring the borough filter closer to the category filters so students could narrow a long list without scrolling past every offer.</p></div></section>
 <div class="line"><a href="#work">← All work</a><a href="#film">Next · More Than Meets the Eye →</a></div></article>`
}
