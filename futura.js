function futuraPage(){
 const art=(file,alt,label)=>`<figure><img src="${file}" alt="${alt}" role="button" tabindex="0" aria-label="Enlarge ${alt}"><figcaption>${label}</figcaption></figure>`
 return `<article class="issue specimen"><a href="#work">← All work</a>
 <div class="lead"><div><small>Typography &nbsp; / &nbsp; Type specimen poster</small>
 <h1>Futura</h1>
 <p>I designed a poster that introduces Futura through its letterforms. I wanted someone looking at it to see how a few simple shapes give the typeface its character.</p>
 <p>I started by researching where Futura came from, how Paul Renner developed it and what made it distinctive. As I studied the letters, I kept seeing the same shapes. I used them to organize the poster.</p></div>
 ${art('2.webp','Futura type specimen with a red circle and a grid of letters','Final poster · Designed for the Future')}</div>
 <section><h2>01 &nbsp; Reading the shapes</h2>
 <p>Look at the U and A in the title. The U joins two straight strokes with a rounded base. The A comes to a sharp point. I used circles and fine construction lines to trace those relationships across the headline.</p>
 <figure class="detail"><img src="2.webp" alt="Detail of the Futura title showing the curved U and pointed A" role="button" tabindex="0" aria-label="View the complete poster"></figure></section>
 <section><h2>02 &nbsp; Two approaches to the layout</h2>
 <p>In both drafts, I explored how a single letter could shape the rest of the page.</p>
 <div class="studies"><div>${art('blue-study.webp','Blue Futura draft with a large white F and angled shadows','Scale and shadow')}
 <p>I enlarged the white F until it became part of the background. Shadows give the remaining letters depth, but the gap in scale makes the name harder to read as one word.</p></div>
 <div>${art('pink-study.jpg','Pink Futura draft with a diagonal stroke extending from the f','Direction and spacing')}
 <p>I extended the stroke of the lowercase f toward the top corner. The diagonal connects the title to the date, while the widely spaced letters leave room to study individual forms. The line draws the eye away from the smaller type samples.</p></div></div></section>
 <section class="name-story"><h2>03 &nbsp; The final grid</h2><div>
 <p>In the final poster, I brought the letters of FUTURA together and placed a red circle behind the F and U. The title reads as a single word again.</p>
 <p>I grouped capitals, lowercase letters and numbers into separate rows so readers can compare them at a glance. The narrow column on the left pairs the alphabet with its building blocks, including a circle, a triangle and a square.</p>
 <p>A red square at the bottom echoes the circle at the top and leads into the closing line, “Designed for the Future.”</p></div><div style="grid-column:1/-1;width:min(100%,680px);margin:20px auto 0">${art('2.webp','Complete Futura type specimen poster','Final poster · Designed for the Future')}</div></section>
 <div class="line"><a href="#work">← All work</a><a href="#third">Next · Third Places →</a></div></article>`
}
