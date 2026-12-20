function ambientPage(){
 const fig=(file,label)=>`<figure><img src="${file==='type'?'type.png':file+'.webp'}" alt="${label}" role="button" tabindex="0" aria-label="Enlarge ${label}"><figcaption>${label}</figcaption></figure>`
 return `<article class="issue"><a href="#work">← All work</a>
 <div class="lead"><div><small>Editorial design &nbsp; / &nbsp; Issue 01 &nbsp; / &nbsp; 2026</small>
 <h1>AMBIENT</h1>
 <p>AMBIENT is a visual magazine about the everyday moments that are easy to miss in New York City. It pairs street photography with personal stories, inviting readers to slow down and look closer.</p>
 <p>I built the first issue around the contrast between the city’s pace and the quiet moments people find within it. The cover story follows Michelle, a chef, from a busy kitchen to her small apartment on the Lower East Side.</p>
 <small>Art direction &nbsp; · &nbsp; Layout &nbsp; · &nbsp; Typography</small></div>
 ${fig(5,'Final cover · Small Spaces, Big Life')}</div>
 <section class="name-story"><h2>Why AMBIENT?</h2>
 <div><p>The name AMBIENT was inspired by the Ambient Sound feature found in headphones, which allows you to stay connected to your surroundings while listening to music.</p>
 <p>The magazine reflects that same idea, encouraging readers to be present, engage with their environment, and discover the stories unfolding around them every day.</p></div></section>
 <section><h2>01 &nbsp; Exploring names and covers</h2>
 <p>One early name was RATLEASS. I tested it on a cover about a chance encounter over a chessboard, with the tagline “The City. The People. The Moments.”</p>
 <p>When I tried AMBIENT, I kept the tagline and changed the lettering. The narrow capitals gave way to a wide serif masthead. I then explored how the name felt against a street portrait, a mural and the Manhattan skyline.</p>
 <div class="studies">
 <div>${fig('chess','RATLEASS · A game of chess')}<p>A shared laugh across a chessboard captures a fleeting connection. The bright type gives the scene energy, but the headline about algorithms draws attention away from the players’ expressions.</p></div>
 <div>${fig('street','AMBIENT · Street portrait')}<p>A backward glance pulls the reader into a busy street. The oversized masthead and staggered lines of type echo the city’s movement, leaving little space for that glance to hold our attention.</p></div>
 <div>${fig('mural','AMBIENT · Public art')}<p>The yellow mural is exactly the kind of discovery the magazine celebrates. Cropping it tightly gives the artwork such prominence that the cover suggests an issue devoted to street art.</p></div>
 <div>${fig('sky','AMBIENT · Skyline')}<p>The open sky gives the title room to breathe. From this distance, though, we see the buildings and can only imagine the people living inside them.</p></div>
 </div></section>
 <section><h2>02 &nbsp; Choosing a portrait</h2><p>The final cover takes us into a kitchen to meet Michelle, a 29-year-old chef on the Lower East Side. The close-up draws attention to Michelle’s expression. The subway scene catches her between destinations. I chose the kitchen portrait for the cover because her gaze meets the reader while the stacks of plates tell us where she works.</p>
 <div class="three photos">${fig('portrait','Close-up')}${fig('train','On the train')}${fig('kitchen','Selected image · Kitchen')}</div></section>
 <section><h2>03 &nbsp; Making room for movement</h2><p>In an early feature called <em>Steam & Motion</em>, I tried laying the story over a vertical crop. The text covered much of the kitchen. In the wider version, I moved it into the lower right, leaving the arc of the noodles visible across the spread.</p>
 <div class="pair">${fig('steam','Single-page draft')}${fig('noodles','Spread study · Chelsea Market')}</div></section>
 <section><h2>04 &nbsp; Setting the type</h2>
 <p>I used Bodoni for the magazine’s name and major headings. On the feature opener, I set Michelle’s name in Bold and her age in Light. The shift in weight separates the two without changing the size of the line.</p>
 <div class="sample">${fig('type','Feature detail · Bodoni Bold and Light with Helvetica Neue LT Pro Medium')}</div>
 <p>Helvetica Neue LT Pro carries the smaller text. On the contents page, Medium marks each story title and Light gives the description a quieter voice.</p>
 <div class="pair">${fig('contents','Draft · Page numbers and rules')}${fig(7,'Final contents · Pages 04–05')}</div></section>
 <section><h2>05 &nbsp; Inside the apartment</h2>
 <p>After the black-and-white cover and city view, the first color image brings the reader into Michelle’s room. The books on the windowsill and the narrow space beside the bed give the title <em>Small Spaces, Big Life</em> a sense of scale.</p>
 ${fig(6,'Final feature · The Small Apartment Above the Noise')}
 </section><div class="line"><a href="#work">← All work</a><a href="#futura">Next · Futura →</a></div></article>`
}
