function phones(){
 return '<img src="s6-14.png" alt="Study spots list"><img src="s6-28.png" alt="Map of nearby locations">'
}
function placesPage(){
 const fig=(src,label)=>`<figure><img tabindex="0" role="button" aria-label="Enlarge ${label}" src="${src}" alt="${label}"><figcaption>${label}</figcaption></figure>`
 const screen=(n,label)=>fig('s6-'+n+'.png',label)
 const gallery=[[14,'List · Compare nearby places'],[28,'Map · See nearby locations'],[15,'Filters'],[22,'Filtered results · School Spaces'],[20,'Place details'],[17,'Saved spots']]
 return `<article class="issue places"><a href="#work">← All work</a>
 <div class="lead"><div><small>Mobile UX/UI &nbsp; / &nbsp; Figma prototype</small>
 <h1>Third Places</h1>
 <p>Third Places is a mobile app concept that helps New York City students find free places to study on their own or meet with classmates.</p>
 <p>I designed it for days when home is distracting and campus is a long ride away. Students can browse a map or list, filter for Wi-Fi and outlets, and check how quiet a place is and when it closes before heading out.</p>
 <small>Interaction design · Prototyping · Usability testing</small></div>
 <div class="stage third">${phones()}</div></div>
 <section class="name-story"><h2>Why Third Places?</h2><div>
 <p>Sociologist Ray Oldenburg described home as our first place and work as our second. A third place is somewhere people gather regularly and informally, like a neighborhood café or a local park.</p>
 <p>I adapted that idea to student life. A library close to home might start as a quiet spot to finish an assignment and become the place a study group meets every Thursday.</p>
 </div></section>
 <section><h2>01 &nbsp; Designing for commuters</h2>
 <p>The project began as a class assignment at Borough of Manhattan Community College (BMCC). The goal was to design a mobile app that would help students complete up to three everyday tasks. I focused on commuters who need a place to work between classes or closer to home.</p>
 <div class="charlie"><div><h3>Meet Charlie</h3>
 <p>I created Charlie, a 29-year-old student who commutes from Queens to Manhattan. Home can be distracting, and a trip to campus can end with a crowded library.</p>
 <p>Her priorities shaped the results cards. With Wi-Fi, outlets and noise level visible alongside distance and closing time, she can compare places before making the trip.</p></div>
 ${fig('charlie.webp','Design persona · Charlie, Queens, NY')}</div></section>
 <section><h2>02 &nbsp; Early drafts</h2>
 <div class="agoradraft"><div><h3>Agora NYC</h3>
 <p>I first called the app Agora NYC. In ancient Greece, the agora was a public square where people gathered to talk, trade and take part in community life. That idea of a shared meeting place inspired the name and the Greek column in the logo.</p>
 <p>In one early layout, I tried placing quick filters for quiet spaces, Wi-Fi and outlets above the results. A map preview let students check a place without losing sight of nearby options.</p></div>
 ${fig('10.webp','Agora NYC · Early logo, map and mobile screens')}</div>
 <h3>From Agora NYC to Third Places</h3>
 <p>The Figma prototype focused on places around BMCC and used the working title Third Spaces. I later renamed the project Third Places and broadened the concept to include students across New York City. The new name captures how a place students discover for a single study session can become part of their weekly routine.</p>
 <h3>Mapping the three main tasks</h3>
 <p>I mapped the decisions Charlie would make on her phone. She can browse immediately, refine the list if she needs something specific, or open a location to plan her visit.</p>
 <div class="paths">
 ${[['Find a study spot','Browse a list or switch to the map to see what’s nearby.'],['Filter results','Choose amenities, then apply the filters or cancel to keep the original results.'],['Check a location','Review hours and amenities, then get directions, save the spot or return to browsing.']].map(([title,body],i)=>`<details><summary>${title}</summary><p>${body}</p>${fig('task'+(i+1)+'.webp','User flow 0'+(i+1)+' · '+title)}</details>`).join('')}
 </div>
 ${fig('wire.webp','Early wireframes · StudySpot was a placeholder name')}
 <details><summary>View the early search flow</summary>
 <div style="max-width:480px;margin:auto">${fig('flow.webp','User flow · Browse or filter')}</div></details></section>
 <section><h2>03 &nbsp; What testing changed</h2>
 <h3 class="round">Round 1 · Finding the controls</h3>
 <p>The version I tested used a different layout from the Agora NYC draft. I had grouped Filters with Home and Saved in the bottom bar. Feedback pointed to two problems. The filter button was hard to find, and two shortcuts led to the same saved places.</p>
 <div class="compare">${fig('s3-04.png','Before · Filters in the bottom bar')}${screen(14,'After · Filters below search')}
 <div><h3>Filtering a search</h3><p>The feedback suggested that students associated filtering with search. I moved the filter button directly below the search field, alongside the category shortcuts.</p>
 <h3>Returning to saved places</h3><p>The heart at the top and the Saved tab both led to favorites. I removed the top shortcut. Now the heart on each card saves that place, and the Saved tab opens the collection.</p></div></div>
 <details><summary>View three more screens from the early prototype</summary><div class="phonegrid">${fig('early-start.webp','Welcome · Third Spaces')}${fig('early-saved.webp','Saved libraries')}${fig('early-details.webp','Library hours and amenities')}</div></details>
 <div class="secondtest"><div><h3>Round 2 · Deciding where to go</h3>
 <p>In the second test, the participant immediately understood the app’s purpose. Distance, hours, Wi-Fi, outlets and ratings made it easy to compare places. But once they picked a spot, they wanted more information before making the trip.</p>
 <p>I expanded the details screen to bring the address, map, opening hours, amenities and ratings together. I also added a directions button so the next step was right there.</p></div>
 ${screen(20,'Revised place details · BMCC Library')}</div></section>
 <section><h2>04 &nbsp; Interface components</h2>
 <p>I used Inter throughout the interface. A bold place name anchors each card, while icons and short labels group amenities together. Color helps distinguish the type of place, its opening status and whether it’s saved.</p>
 <div class="parts"><div><div class="cardexample" role="img" aria-label="Library card showing distance, closing time, amenities and rating"></div></div>
 <div><div class="actionexample" role="img" aria-label="Get Started and Apply Filters buttons"></div><div class="chipexample" role="img" aria-label="Filter shortcuts with All selected"></div></div></div>
 <div class="palette">${[['101828','Primary text'],['155DFC','School'],['8200DB','Library'],['00A63E','Open'],['FB2C36','Saved'],['FDC700','Rating']].map(([hex,label])=>`<div><div style="background:#${hex};height:48px"></div>${label}<br><small>#${hex}</small></div>`).join('')}</div>
 <details><summary>View more colors and icons</summary>
 <div class="palette">${['364153','99A1AF','2B7FFF','DBEAFE','1447E6','F3E8FF','000000','F54900'].map(hex=>`<div><div style="background:#${hex};height:40px"></div><small>#${hex}</small></div>`).join('')}</div>
 <div class="iconexample" role="img" aria-label="Location pin, navigation, category and amenity icons from the Figma file"></div></details></section>
 <section><h2>05 &nbsp; Final screens</h2>
 <p>Students can switch between two views of the same search results. The list makes it easy to compare closing times, amenities and ratings. Tapping Map in the upper right shows where each spot is relative to campus. Tapping List brings the cards back.</p>
 <div class="phonegrid">${gallery.map(([n,label])=>screen(n,label)).join('')}</div></section>
 <section class="name-story"><div><h2>06 &nbsp; Prototype walkthrough</h2>
 <p>Compare two saved libraries by hours and reviews, then explore nearby study spots on the map and narrow the results with filters.</p>
 <small>Figma prototype · 26 seconds</small>
 <tour-chapters style="display:grid;margin-top:20px">
 ${[[0,'Compare saved libraries'],[11,'Browse categories'],[18,'Switch to the map'],[21,'Explore filters']].map(([t,label])=>`<button type="button" data-time="${t}" style="position:static;width:100%;height:auto;border-radius:0;border-top:1px solid #ddd;background:transparent;color:inherit;text-align:left;padding:14px 0;font:inherit"><span style="font-variant-numeric:tabular-nums;margin-right:14px">0:${String(t).padStart(2,'0')}</span>${label}</button>`).join('')}
 </tour-chapters></div>
 <video controls muted playsinline loop preload="metadata" aria-label="Third Places prototype walkthrough" width="720" height="1558" style="display:block;width:min(100%,36vh,380px);height:auto;margin:auto;border-radius:18px;box-shadow:0 0 0 1px #ddd" src="third-tour.mp4"></video></section>
 <section class="name-story"><h2>07 &nbsp; What I learned</h2><div><p>I knew where every button was because I had put it there. Feedback about where people expected to find Filters made me question how I had grouped the controls.</p><p>The second test taught me to separate two decisions. A student comparing libraries needs a quick overview. A student about to leave needs to know exactly where to go and how long the library will stay open.</p></div></section>
 <div class="line"><a href="#work">← All work</a><a href="#cuny">Next · CUNY Arts →</a></div></article>`
}

customElements.define('tour-chapters',class extends HTMLElement {
 connectedCallback(){
  const video=this.closest('section').querySelector('video')
  const play=()=>video.play().catch(()=>{})
  this.onclick=e=>{
   const button=e.target.closest('button')
   if(!button)return
   this.observer?.disconnect()
   video.currentTime=Number(button.dataset.time)
   play()
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  this.observer=new IntersectionObserver(([entry])=>{
   if(entry.intersectionRatio>=0.5){
    this.observer.disconnect()
    play()
   }
  },{threshold:0.5})
  this.observer.observe(video)
 }
 disconnectedCallback(){this.observer?.disconnect()}
})
