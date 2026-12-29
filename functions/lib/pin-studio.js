// Closed editorial vocabulary. Only four indexes are accepted from the owner.
// Keep published recipes immutable. A change to meaning needs a new recipe namespace.
export const STUDIO = "workshop-1";
export const ROTATION = ["cutlist","yarnfit","fabricnest","cushioncut","tilefit"];
export const DAY = 86400;
export const START = Date.UTC(2027,0,19,5)/1000;
export const STEP = 3*DAY, LEAD = 35*DAY, NOTICE = DAY, REST = 120*DAY;
export const WINDOW = 20;
export const LESSONS = 10, SCENES = 14, VARIATIONS = 24;

// Monotone slots on the claimed site, not requested posting times on Pinterest.
// Never backfill missed dates. Use server time for both checks and assignments.
export function nextSlot(product, now, last) {
  const first=START+ROTATION.indexOf(product)*STEP, cycle=STEP*ROTATION.length;
  return first+cycle*Math.max(0,Math.ceil((Math.max(now+NOTICE,last+STEP)-first)/cycle));
}
const n = (x,d=2) => +x.toFixed(d);
const times = (x,unit) => x+" "+unit+(x===1?"":unit==="stitch"?"es":"s");
const ceil=Math.ceil, floor=Math.floor, round=Math.round;
const choose=(xs,k)=>xs[k%xs.length];
const pair=(a,b,c,d)=>[[a,String(b)],[c,String(d)]];
const diagram=(topic,question,line,a,b,summary,math,reason,action)=>({
  topic,question,line,choices:pair(...a,...b),summary,math,reason,action
});

// Dimensions are illustrative net rectangles, never structural specifications.
const timber = [
  ["Drawer bottoms",540,380,"Measure both groove depths before you settle on the blank size. A test piece should slide in without forcing the drawer out of square."],
  ["Record dividers",330,305,"Mock up the gap with a jacket in its sleeve. Leave finger space at the front when deciding how deep the divider should be."],
  ["Tray bases",460,290,"Check the base against the inside of the rim. Decide whether the rim sits on top or wraps around the base before measuring."],
  ["File box sides",390,285,"Stand an actual hanging folder on the mock-up. Its rails and tabs can extend beyond the paper size."],
  ["Cabinet backs",880,520,"Measure the recess at top and bottom. Mark service openings separately so they do not change the blank count."],
  ["Desk organizers",275,160,"Make one paper divider and check the clearance for cables and plugs before committing the rest of the set."],
  ["Display plinths",630,360,"Mark the viewing side on each blank. Keep the same face outward if you plan to use a clear finish."],
  ["Storage bin ends",405,265,"Test the handle position on a cardboard end. The rectangular blank includes the area you will remove for the grip."],
  ["Craft cart liners",565,335,"Trace any corner posts from the cart. A rectangular blank still needs room for the final corner reliefs."],
  ["Speaker baffles",470,315,"Check the driver template against the finished face. The circular opening does not reduce the size of the sheet blank."],
  ["Window seat lids",935,405,"Allow space for the hinge and the wall finish in the finished dimension. Test the opening path with a light template."],
  ["Bookcase doors",745,355,"Plan the reveal at both outer edges and at the center. A repeated size works only if the openings agree."],
  ["Board game inserts",285,205,"Test the insert with sleeved cards and the box lid closed. Those two checks determine the inside clearance."],
  ["Workshop cubbies",415,355,"Measure the actual bins at their widest lip. Check room for the handhold before deciding on the cubby depth."]
];

function wood(i,j,k) {
  const [name,L,W,tip]=timber[i];
  const length=L+5*((j*3+k*7)%17-8),width=W+5*((j*7+k*5)%13-6);
  const kerf=choose([3,2.5,3.2,2],k+j),trim=choose([5,8,10,12],i+k);
  const x=2440-trim*2,y=1220-trim*2;
  const cols=floor((x+kerf)/(length+kerf)),rows=floor((y+kerf)/(width+kerf)),cap=cols*rows;
  const sx=n(cols*length+(cols-1)*kerf), sy=n(rows*width+(rows-1)*kerf);
  const tail=n(x-sx-kerf), stripe=n(y-sy-kerf);
  const kit=choose([2,3,4],i+k), per=floor(cap/kit),left=cap%kit;
  const qty=j===0?Math.max(1,per)*kit:j===4?cap+ceil(cap/3):j===8?Math.max(2,cap-1):cap;
  const sheets=ceil(qty/cap),area=n(qty*length*width/1e6,4),pct=n(100*length*width*cap/(2440*1220),1);
  const edge=n(qty*length/1000,3),perimeter=n(2*(length+width)*qty/1000,3);
  const span=n((x-(cols-1)*kerf)/cols,1),spanDown=floor((x-(cols-1)*kerf)*10/cols)/10;
  const lesson=[
    diagram("sets","How many full sets fit on one sheet?","Complete sets",
      [`Blanks per set`,kit],["Full sets",per],
      `A ${cols} by ${rows} plywood grid has ${cap} positions. Grouping them in sets of ${kit} gives ${times(per,"complete set")} ${left?"with "+times(left,"position")+" left over":"with no empty positions"}.`,
      `${cap} ÷ ${kit} = ${per}, remainder ${left}`,
      `Plan for ${qty} blanks to fill the complete sets. Mark each group as one unit on the layout before deciding whether to keep the remainder intact.`,
      "Sort the blanks by set before labeling any spare positions."),
    diagram("strip","Is there room for a long spare strip?","Spare strip",
      ["Used across",sy+" mm"],["Strip width",stripe+" mm"],
      `After ${rows} rows and a final separating kerf, a full-length strip can be ${stripe} mm wide. The row layout uses ${sy} mm before that last kerf.`,
      `${y} − ${sy} − ${kerf} = ${stripe} mm`,
      `Reserve the full ${x} mm length first. Count only ${times(rows-1,"gap")} inside the panel grid, then subtract the separating gap once at the edge.`,
      "This strip and a full-width end offcut overlap. Choose which rectangle to keep."),
    diagram("tape","How much edging for just one long side?","Edging length",
      ["One side each",edge+" m"],["All four sides",perimeter+" m"],
      `For ${qty} plywood blanks, covering a single ${length} mm edge on each takes ${edge} m. Wrapping every edge would take ${perimeter} m before trimming.`,
      `${qty} × ${length} ÷ 1000 = ${edge} m`,
      `For the full perimeter, count two ${length} mm edges and two ${width} mm edges per part. Converting the batch to metres once avoids rounding every edge.`,
      "Mark visible edges on the drawing. Add your own trimming and corner allowance to the tape estimate."),
    diagram("share","What fraction of the purchased sheet becomes panels?","Panel area",
      ["Panel faces",area+" m²"],["Sheet used",pct+"%"],
      `The ${qty} faces account for ${pct}% of the untrimmed sheet by area. That includes only one face per panel and excludes the gaps between panels.`,
      `${qty} × ${length} × ${width} mm² ≈ ${area} m²`,
      `Divide the unrounded blank area by 2.9768 m², the area of one purchased sheet. The rest includes margins, saw paths and possibly useful remnants.`,
      "A high percentage alone cannot show that a layout fits. Compare the row dimensions too."),
    diagram("split","Which blanks land on the second sheet?","Second sheet",
      ["First sheet",times(cap,"part")],["Second sheet",times(qty-cap,"part")],
      `A run of ${qty} identical parts fills the first sheet with ${cap}. The other ${qty-cap} occupy ${ceil((qty-cap)/cols)} of the ${rows} available rows on a second sheet.`,
      `${qty} − ${cap} = ${times(qty-cap,"part")}`,
      `Fill the first grid in complete rows. Divide the remaining count by ${cols} and round up to see how many rows need space on sheet two.`,
      "Check whether existing stock can supply the last row before ordering a full second sheet."),
    diagram("limit","How long can each blank be without losing a column?","Length limit",
      ["Current length",length+" mm"],["Limit at 0.1 mm",spanDown+" mm"],
      `With ${cols} columns, the maximum equal length rounded down to a tenth is ${spanDown} mm. That leaves ${n(spanDown-length,1)} mm of theoretical headroom per blank.`,
      `(${x} − ${cols-1} × ${kerf}) ÷ ${cols}`,
      `Reserve the internal kerfs before dividing. A rounded-up length could push the last blank past the trimmed boundary, so round down for this limit.`,
      "Leave a real tolerance under this theoretical limit. Measure the sheet and check your equipment allowance."),
    diagram("end","What end rectangle is left after the grid?","End remnant",
      ["Grid length",sx+" mm"],["End length",tail+" mm"],
      `An end remnant measuring ${tail} × ${y} mm is possible if the first separation spans the usable sheet width. The grid itself occupies ${sx} mm of length.`,
      `${x} − ${sx} − ${kerf} = ${tail} mm`,
      `Count ${cols} lengths and ${cols-1} internal gaps. One more kerf separates the end piece. Its other side comes from the usable width, after the two margins.`,
      "Label the actual remnant after measuring it. Do not also budget the same corner as a full-length strip."),
    diagram("finish","How many square metres are on the two faces?","Both faces",
      ["Single face batch",area+" m²"],["Two sides",n(2*qty*length*width/1e6,4)+" m²"],
      `Both sides of ${qty} blanks total approximately ${n(2*qty*length*width/1e6,4)} m². This surface count excludes edges and openings.`,
      `2 × ${qty} × ${length} × ${width} mm²`,
      "Use the two faces of the net parts instead of doubling the purchased sheet area. Keep dimensions in millimetres until the final conversion to square metres.",
      "For multiple coats, work from the actual coverage instructions for the finish you use."),
    diagram("row","How many blanks go in the last row?","Last row",
      ["Full rows",floor(qty/cols)],["Final row",times(qty%cols,"part")],
      `Number ${qty} blanks from left to right. The layout has ${times(floor(qty/cols),"complete row")} followed by ${times(qty%cols,"part")}. The final grid position stays open.`,
      `${qty} = ${floor(qty/cols)} × ${cols} + ${qty%cols}`,
      `A complete row uses ${sx} mm. The partial row only needs ${n((qty%cols)*length+((qty%cols)-1)*kerf)} mm before separating any remainder.`,
      "Collect matching pieces together and keep the partial row distinct on the stock list."),
    diagram("gaps","How much of the grid span is just saw gaps?","Internal gaps",
      ["Along the sheet",n((cols-1)*kerf)+" mm"],["Across the sheet",n((rows-1)*kerf)+" mm"],
      `Count ${times(cols-1,"gap")} along a full row and ${rows-1} along a column. Those gaps add ${n((cols-1)*kerf)} mm and ${n((rows-1)*kerf)} mm to the two spans.`,
      `${cols} × ${length} + ${cols-1} × ${kerf} = ${sx} mm`,
      `A gap belongs between adjacent pieces. The last piece has no following neighbor inside the grid. Across the sheet the same calculation gives ${sy} mm.`,
      "These are projected spans, not total cut lengths. Account for any separate perimeter cuts independently.")
  ][j];
  if(cols<2||rows<2||cap>64||(!j&&!per)||(j===1&&stripe<25)||(j===6&&tail<30)||(j===5&&span-length<2))return null;
  return {name,tip,lesson,caption:`${length} × ${width} mm  /  ${qty} blanks  /  ${kerf} mm kerf`,
    setup:`On a 2440 × 1220 mm sheet, trim ${trim} mm per edge. Keep the ${length} mm side along the sheet and the ${width} mm side across. With ${kerf} mm gaps and rotation off, ${cols} columns and ${rows} rows fit.`,
    examples:[{length,width,qty,kerf,trim,rotate:false,expected:sheets}]};
}

const knitting = [
  ["Scarf panel",24,154,"Measure the scarf after it hangs for a while. A long strip can stretch more under its own weight than a small swatch."],
  ["Pillow front",42,42,"Check the pillow insert and the closure method. Decide on any ease before turning the face into a stitch count."],
  ["Table runner",32,108,"Check the overhang at both ends on the actual table. Measure the patterned center separately from any end bands."],
  ["Tote panel",37,39,"Make the lining pattern from the blocked panel. Handles and the base can change how the finished bag hangs."],
  ["Lap blanket",86,115,"Measure the center before adding a border. If the border has a different gauge, swatch it as a separate fabric."],
  ["Headband strip",12,49,"Check the relaxed and stretched length separately. This example uses the chosen flat dimensions, with no extra ease."],
  ["Book sleeve",21,28,"Allow for the spine and cover thickness in a paper mock-up before choosing the dimensions of each knitted face."],
  ["Shawl rectangle",53,165,"Check how the yarn opens up when blocked. Lay the sample flat in the same way you plan to finish the shawl."],
  ["Basket liner",28,19,"Measure inside the basket at the level of the panel. Tapered walls may need shaping outside this rectangular calculation."],
  ["Wall hanging",46,62,"Measure below the hanging sleeve. A folded channel for a rod needs additional rows outside the display area."],
  ["Throw panel",61,90,"Block a test panel before joining strips. Check both seam lengths side by side before committing to all the panels."],
  ["Chair pad top",39,36,"Measure the usable seat area clear of the back posts. This rectangle excludes ties, seams and the underside."],
  ["Washcloth",23,23,"Wash and dry a sample first. Measure only the center rows if the outer edge uses a different stitch."],
  ["Cowl panel",30,68,"Lay out the flat rectangle and mark which ends will join. Check that the motif runs the intended way after joining."]
];
function knit(i,j,k) {
  const [name,baseW,baseH,tip]=knitting[i];
  const width=baseW+((k*3+j)%7-3)*0.5,height=baseH+((k*5+j*3)%9-4)*0.5;
  const sts=choose([18,20,22,24,26,16,21,23],i+3*j+k),rows=sts+choose([6,8,10,12],k+i);
  const step=choose([4,6,8,5],k+j+i), target=width*sts/10;
  const horizontal=round(target/step)*step, vertical=round(height*rows/10);
  const border=choose([2,3,4],k+j);
  const per=choose([6,8,10,12],i+k), blocks=floor(vertical/per), extra=vertical%per;
  const stripe=choose([4,6,8,10],k+j), full=floor(vertical/(2*stripe)), part=vertical%(2*stripe);
  const first=full*stripe+Math.min(part,stripe),second=vertical-first;
  const chunks=choose([4,5,6],i+k), base=floor(vertical/chunks), remainder=vertical%chunks;
  const motifs=horizontal/step, inactive=horizontal-2*border, actual=n(horizontal*10/sts);
  const inside=round((width-4)*sts/10/step)*step;
  const length=round((height-4)*rows/10),end=vertical-length;
  const lesson=[
    diagram("stripes","How many rows belong to each stripe color?","Stripe planner",
      ["First color",times(first,"row")],["Second color",times(second,"row")],
      `Alternate colors every ${stripe} rows. This ${vertical}-row panel contains ${full} full color pairs and ${part} extra rows. The first color gets ${first} rows and the second gets ${second}.`,
      `${vertical} = ${full} × ${2*stripe} + ${part}`,
      "One complete pair contributes the same number of rows to each color. Allocate the remainder to the first stripe up to its width, then to the second stripe.",
      "Row shares describe the stripe plan. Yarn usage also depends on stitch length, texture and finishing."),
    diagram("frame","Adding edge stitches outside the pattern","Edge stitches",
      ["Pattern only",times(horizontal,"stitch")],["With both edges",times(horizontal+2*border,"stitch")],
      `The patterned section takes ${motifs} repeats of ${step} stitches. Add ${border} stitches outside each edge for a total of ${horizontal+2*border}.`,
      `${motifs} × ${step} + 2 × ${border} = ${horizontal+2*border}`,
      `The closest complete motif spans about ${actual} cm. At the same gauge both edges together add about ${n(2*border*10/sts)} cm. The target here excludes the edges.`,
      "If the quoted pattern already includes its edge stitches, do not add them again."),
    diagram("motifs","Will the last vertical motif be complete?","Motif height",
      ["Complete motifs",blocks],["Rows remaining",extra],
      `A chart ${per} rows tall fits ${blocks} complete times in ${vertical} rows. The remaining ${times(extra,"row")} would start another motif.`,
      `${vertical} = ${blocks} × ${per} + ${extra}`,
      `Stopping at the last complete block gives ${blocks*per} rows, about ${n(blocks*per*10/rows)} cm. Finishing the next block takes ${times(per-extra,"row")} beyond the original count.`,
      "Inspect the last row of the chart before choosing a finishing row or a plain band."),
    diagram("marker","How should progress markers split the rows?","Progress marks",
      ["Long sections",`${remainder} × ${base+1} rows`],["Short sections",`${chunks-remainder} × ${base} rows`],
      `To split ${vertical} rows into ${chunks} nearly equal sections, give each section ${base} rows and the first ${remainder} an extra row. The lengths differ by just one row.`,
      `${chunks} × ${base} + ${remainder} = ${vertical}`,
      `Place markers after rows ${Array.from({length:chunks-1},(_,a)=>(a+1)*base+Math.min(remainder,a+1)).join(", ")}. The final section ends on row ${vertical}.`,
      "Use markers as progress checks only. Keep shaping instructions and chart repeats on their own row numbers."),
    diagram("center","Where is the center of the horizontal repeat?","Center motif",
      ["Whole repeats",motifs],["Middle repeat",`No. ${(motifs+1)/2}`],
      `An odd number of ${step}-stitch repeats puts one whole motif in the middle. On ${horizontal} stitches the center motif spans stitches ${(horizontal-step)/2+1} through ${(horizontal+step)/2}.`,
      `${(motifs-1)/2} + 1 + ${(motifs-1)/2} = ${motifs} motifs`,
      `Count ${(horizontal-step)/2} stitches from the first pattern stitch, mark the next ${step}, then confirm the same count remains on the opposite side.`,
      "Count from the beginning of the motif section. Exclude any separate selvedges."),
    diagram("reserve","Leaving room for two 2 cm end bands","End bands",
      ["Center rows",length],["Both end bands",times(end,"row")],
      `Two 2 cm end bands leave ${n(height-4)} cm for the center. At the same blocked gauge, round the center to ${length} rows and reserve ${end} rows for the ends together.`,
      `${vertical} − ${length} = ${end} rows`,
      `The total is rounded once, so the two ends can use ${floor(end/2)} and ${ceil(end/2)} rows. Counting the center and ends independently can change the total.`,
      "Use separate row gauges if the end bands have a different texture."),
    diagram("border","Fitting a motif inside a fixed outer width","Inside width",
      ["Center target",n(width-4)+" cm"],["Pattern stitches",inside],
      `With two 2 cm borders included in a ${width} cm outside measurement, the patterned center has ${width-4} cm to fill. The nearest ${step}-stitch multiple is ${inside}.`,
      `(${width} − 4) × ${sts} ÷ 10 ≈ ${n((width-4)*sts/10)}`,
      `That leaves ${inside/step} whole repeats. At this gauge they span about ${n(inside*10/sts)} cm before the two borders are attached.`,
      "Estimate each border from its own swatch. This calculation gives just the center stitch count."),
    diagram("paired","Planning two-row texture blocks","Row pairs",
      ["Complete pairs",floor(vertical/2)],["Next even count",vertical+1],
      `The nearest row count is odd at ${vertical}. A two-row texture can finish on ${vertical-1} or ${vertical+1} rows, with finished lengths around ${n((vertical-1)*10/rows)} and ${n((vertical+1)*10/rows)} cm.`,
      `${floor(vertical/2)} × 2 + 1 = ${vertical}`,
      "The return row is part of each repeat. Convert both even counts back to length before choosing a stopping point.",
      "Check which side should face you when you start the finishing instructions."),
    diagram("tally","How many stitch positions are in the chart?","Chart size",
      ["Columns",horizontal],["Chart cells",(horizontal*vertical).toLocaleString("en-US")],
      `A rectangular chart of ${horizontal} stitches and ${vertical} rows contains ${horizontal*vertical} cells. A single ${step}-stitch column of motifs uses ${step*vertical} cells.`,
      `${horizontal} × ${vertical} = ${horizontal*vertical}`,
      `Lay out ${motifs} copies across the width. A cell counts one position on the chart and need not be one individual knitting action.`,
      "Do not treat the number of cells as yarn length. Use a weighed sample for material estimates."),
    diagram("remainder","Do side bands leave room for a full repeat?","Repeat check",
      ["Center stitches",inactive],["Outside repeats",inactive%step],
      `Keep ${horizontal} stitches overall and reserve ${border} at each side. That leaves ${inactive} for the pattern, enough for ${times(floor(inactive/step),"repeat")} of ${step} with ${times(inactive%step,"stitch")} left.`,
      `${horizontal} − 2 × ${border} = ${inactive}`,
      `Move the spare stitches into the plain borders or revise the total. Completing the next center repeat would raise the count by ${times(step-inactive%step,"stitch")}.`,
      "Check for a pattern ending stitch before deciding where the extra stitches belong.")
  ][j];
  if ((!j&&!part)||(j===2&&(!extra||!blocks))||(j===3&&!remainder)||(j===4&&(!(motifs%2)||motifs<3))||
      (j===7&&vertical%2===0)||(j===9&&(!(inactive%step)||inactive<step)))return null;
  const widthUsed=j===6?width-4:width;
  const f=widthUsed*sts/10/step;
  const sample=(w,h)=>({stitches:sts,width:w,repeat:step,rows,height:h,unit:"cm",
    expected:[floor(f)*step,ceil(f)*step,round(f)*step,round(h*rows/10)]});
  return {name,tip,lesson,caption:`${width} × ${height} cm  /  ${sts} sts × ${rows} rows per 10 cm`,
    setup:`Use a blocked 10 × 10 cm sample with ${sts} stitches and ${rows} rows. The target is ${width} cm across by ${height} cm high. ${j===6?"Enter the center width of "+widthUsed+" cm. ":""}Use a ${step}-stitch repeat and round to the nearest whole repeat and row.`,
    examples:[sample(widthUsed,height),...(j===5?[sample(widthUsed,height-4)]:[])]};
}

const sewing = [
  ["Napkin blanks",17,17,"Make a hem sample first. A double fold takes fabric from each side, so your cut rectangle should be larger than the finished napkin."],
  ["Tote bag sides",16,19,"Mark the top of both faces. With a directional print, check which way the bag will hang before marking the second panel."],
  ["Quilt panels",13,16,"Compare the cut size with the finished block plus its seam allowance. Keep a spare swatch for testing the seam."],
  ["Pocket panels",8,10,"Allow separately for the turned top edge on each pocket. A mirrored placement does not necessarily mean turning the print."],
  ["Chair tie blanks",5,26,"Check how the strip folds around the tie. Add the end turnings to the cut length before counting repeats."],
  ["Placemat fronts",19,14,"Check the direction of the long edge against the print. Backing, batting and binding are separate from this front-panel count."],
  ["Pouch linings",11,8,"Lay the opened lining against the zipper tape. End tabs and folded edges may need more room than the finished pouch length."],
  ["Basket panels",14,12,"Measure the basket around its widest rim. If the sides taper, use the full bounding rectangle for each shaped panel."],
  ["Bunting blanks",7,9,"Confirm which edge will meet the hanging tape. These are rectangular blanks before shaping and do not assume interlocking triangles."],
  ["Table mat backs",21,16,"Check the backing against the padded top. A thicker edge finish can need more width than the top alone."],
  ["Patchwork blocks",10,10,"Square the first test block before counting a full batch. Plan for seams on both sides of every block."],
  ["Apron pockets",12,11,"Trace the finished pocket and add the hem at the opening. Count one rectangle for each separate pocket."],
  ["Gift bag panels",9,15,"Check the drawstring channel on paper. Allow for the folded channel before fixing the height of each panel."],
  ["Tool roll panels",23,12,"Lay the tools on a paper mock-up while it is flat. The overlapping flap and any separate pockets add their own pieces."]
];
function fabric(i,j,k) {
  const [name,W,H,tip]=sewing[i],w=W+(k%7-3)*.5,h=H+((k*3+j)%9-4)*.5;
  const roll=choose([44,54,60,45,58],i+2*k+j),margin=1,gap=choose([.25,.5,0],j+k);
  const across=floor((roll-2+gap)/(w+gap)),qty=across*choose([2,3,4],i+k)-1;
  if(across<2||qty>36)return null;
  function ex(r,q,z=w,v=h) {
    const c=floor((r-2+gap)/(z+gap)),rows=ceil(q/c),len=2+v*rows+gap*(rows-1);
    return {roll:r,width:z,height:v,qty:q,gap,margin,rotate:0,expected:[c,rows,len,ceil(len/9)/4]};
  }
  const a=ex(roll,qty),[cap,rows,len,buy]=a.expected,used=w*cap+(cap-1)*gap;
  const wide=ex(roll+10,qty), [c2,r2,l2,b2]=wide.expected;
  const cut=ex(roll,qty,w+1,h+1),[c3,r3,l3,b3]=cut.expected;
  const twice=ex(roll,qty*2), [,,l4,b4]=twice.expected;
  const end=buy*36-len,over=roll-2-used,maxWidth=roll-2+gap;
  const budget=buy*36-9,limit=floor((budget-2+gap)/(h+gap))*cap;
  const pattern=choose([4,6,8,10,12],k+i),pitch=ceil((h+gap)/pattern)*pattern;
  const aligned=(rows-1)*pitch+2+h;
  const rawlen=len/36, percent=n(qty*w*h/(roll*buy*36)*100,1);
  const lesson=[
    diagram("bolt","Do ten extra inches of cloth width change the order?","Compare widths",
      [roll+" in bolt",buy+" yd"],[roll+10+" in bolt",b2+" yd"],
      `For ${qty} pieces at ${w} × ${h} in, the ${roll} in bolt fits ${cap} per row and the ${roll+10} in bolt fits ${c2}. The wider option removes ${times(rows-r2,"row")} from the layout.`,
      `${len} in versus ${l2} in`,
      `Use the same margins and gaps for both bolts. The wider layout needs ${times(r2,"row")}. Round each layout up to a multiple of 9 in for a quarter-yard order.`,
      "Compare the total prices at the two widths. Fewer yards can still cost more."),
    diagram("remnant","How many blanks fit in a shorter remnant?","Remnant limit",
      [budget+" in remnant",times(limit,"piece")],["Still needed",times(qty-limit,"piece")],
      `A ${budget} in remnant at ${roll} in wide fits ${limit} of the ${qty} planned blanks. Count only complete rows of ${cap} pieces before assigning the rest to new fabric.`,
      `(${budget} − 2 + ${gap}) ÷ ${h+gap}`,
      `Round down to ${times(limit/cap,"row")}. Add one gap back before dividing because the last row has no trailing gap. A partial row still uses its full height.`,
      "Check both remnants for differences in shade, shrinkage and grain before combining them."),
    diagram("selvedge","How much usable width can the row lose?","Width buffer",
      ["Row span",used+" in"],["Width to spare",over+" in"],
      `A full row of ${cap} blanks occupies ${used} in. After the two side margins, there are ${over} in to spare across the roll. A larger loss of usable width removes a column.`,
      `${cap} × ${w} + ${cap-1} × ${gap} = ${used} in`,
      `Allow at least ${used+2} in of total width for this row if each side still needs its original 1 in margin. The spare width is shared between the sides.`,
      "Use the narrowest measurement from the usable section of cloth."),
    diagram("matching","Aligning rows with a repeating print","Print repeat",
      ["Plain layout",len+" in"],["Print aligned",aligned+" in"],
      `For a ${pattern} in vertical print repeat, start rows ${pitch} in apart to match their top edges. This adds ${aligned-len} in over the plain layout of ${rows} rows.`,
      `2 + ${rows-1} × ${pitch} + ${h} = ${aligned} in`,
      `Round the ${h+gap} in minimum row spacing up to the next print multiple. The last row needs only the cut height. This assumes the first row already starts on the chosen motif.`,
      "The calculator shows the plain baseline. The matched overlay assumes no horizontal matching and no extra lead-in."),
    diagram("halves","Is one continuous length better than two batches?","Batch order",
      ["Two purchases",2*buy+" yd"],["Together",b4+" yd"],
      `Buying for two batches of ${qty} blanks separately takes ${2*buy} yd. A continuous layout for ${2*qty} takes ${b4} yd in quarter-yard steps.`,
      `${2*len} in in two runs, ${l4} in together`,
      `Each separate run pays for two end margins and rounds up independently. One run needs ${twice.expected[1]} rows and a single pair of end margins.`,
      "Combine batches only when the grain, color and cut dimensions match."),
    diagram("hem","What if the pattern still needs a half inch on each edge?","Add turnings",
      [`${w} × ${h} in`,buy+" yd"],[`${w+1} × ${h+1} in`,b3+" yd"],
      `Adding half an inch on each edge increases both cut dimensions by 1 in. The revised plan fits ${c3} per row and uses ${l3} in over ${r3} rows.`,
      `${w} + 2 × 0.5 = ${w+1} in`,
      `Start with the smaller rectangle as the unadjusted plan. Recheck both directions, since ${w+1} in across the roll can change the row capacity as well as the length.`,
      "Do not add the same turning twice if the pattern already includes it."),
    diagram("shrink","What length loss fits inside the buying allowance?","Length buffer",
      ["Required",len+" in"],["Bought",buy*36+" in"],
      `The rounded order leaves ${end} in above the layout length. That is about ${n(100*end/(buy*36),1)}% of the purchased length before washing.`,
      `${buy} × 36 − ${len} = ${end} in`,
      "Divide the surplus by the purchased length to find the break-even percentage. It is a length budget only, assuming the usable width stays unchanged.",
      "Measure a washed test piece in both directions. Extra width loss may also change how many pieces fit across."),
    diagram("area","How much of the ordered cloth is in the rectangles?","Area share",
      ["Rectangles",qty*w*h+" in²"],["Purchased area",roll*buy*36+" in²"],
      `The ${qty} cut rectangles use about ${percent}% of the area of a ${buy} yd order. This counts the nominal width, including the side margins, in the purchase.`,
      `${qty} × ${w} × ${h} = ${qty*w*h} in²`,
      `Divide the rectangle area by ${roll} × ${buy*36} square inches. The remainder includes the partly filled last row, reserved edges, gaps and buying surplus.`,
      "Treat the remainder as separate shapes. It may not form one usable offcut."),
    diagram("deadline","How wide could a blank be and still fit this row?","Maximum width",
      ["Current cut",w+" in"],["At 1/8 in steps",floor((maxWidth/cap-gap)*8)/8+" in"],
      `To keep ${cap} across a ${roll} in roll, split ${roll-2-(cap-1)*gap} in between the blanks. Rounding down to eighths gives a maximum of ${floor((maxWidth/cap-gap)*8)/8} in per blank.`,
      `(${roll-2} − ${cap-1} × ${gap}) ÷ ${cap}`,
      "Reserve the side margins and internal gaps first. Rounding down keeps the last blank inside the usable width even when the division is uneven.",
      "Leave practical clearance for irregular edges and cutting accuracy before choosing a pattern size."),
    diagram("fold","How many blanks fit across two separate half widths?","Fold check",
      ["Across flat",cap],["Across two halves",2*floor((roll/2-2+gap)/(w+gap))],
      `Planning the ${roll} in cloth as two independent half-width strips allows ${2*floor((roll/2-2+gap)/(w+gap))} blanks across both strips instead of ${cap} on a single layer. Each strip has its own margins.`,
      `2 × floor((${roll/2} − 2 + ${gap}) ÷ ${w+gap})`,
      "Reserve one inch on each edge of each half, including the center edges. Count full blanks in one half, then double. No piece crosses the center.",
      "This is a planning comparison for two strips. A fold-through pattern or a mirrored cutting layout needs different allowances.")
  ][j];
  if((!j&&(rows<=r2||buy<=b2))||(j===1&&(!limit||limit>=qty))||(j===3&&aligned<=len)||
    (j===4&&2*buy<=b4)||(j===5&&buy===b3)||(j===6&&end<1)||(j===8&&over<1)||
    (j===9&&(!floor((roll/2-2+gap)/(w+gap))||2*floor((roll/2-2+gap)/(w+gap))===cap)))return null;
  return {name,tip,lesson,caption:`${qty} cuts  /  ${w} × ${h} in  /  ${roll} in cloth`,
    setup:`Place ${qty} rectangles of ${w} × ${h} in on ${roll} in cloth. Keep ${h} in along the roll, 1 in at each edge and ${gap} in between cuts. The base layout has ${cap} across and ${rows} rows, using ${len} in (${n(rawlen,3)} yd).`,
    examples:[a,...(!j?[wide]:j===4?[twice]:j===5?[cut]:j===1?[ex(roll,limit)]:[])]};
}

const covers=[
  ["Window seat",52,17,3,"Measure between the window returns at both front and back. If the recess tapers, make a paper pattern instead of relying on a single rectangle."],
  ["Dining chair",17,16,2,"Check where the back posts meet the seat. Ties, corner clips and a contoured back need their own pattern changes."],
  ["Porch swing",45,18,4,"Check the clear span between the arms and the depth when the back pad is in place. Consider a removable cover for cleaning."],
  ["Piano bench",31,14,2,"Check that the cover will clear the hinged lid and any handles. Mark the front edge on the template."],
  ["Ottoman top",25,23,5,"Use a paper outline to see whether the corners are square. Rounded corners change the side run and are outside this model."],
  ["Reading nook",35,24,4,"Decide where the back pillows sit before fixing the exposed depth. Check the fit along the longest wall."],
  ["Garden bench",48,16,3,"Measure the flat part of the seat. Fabric direction, attachment tabs and outdoor drainage details need separate allowances."],
  ["Porch daybed",42,20,4,"Measure the section between the arms with the end pillows in place. This example describes a loose rectangular cover without attached ties."],
  ["Floor cushion",24,24,5,"Check whether you want a removable inner pad. The opening and handles need their own reinforcement and pattern pieces."],
  ["Entry bench",38,15,3,"Check clearance under hanging coats and along the wall trim. Label the room-facing strip before laying out the print."],
  ["Daybed bolster",33,10,7,"This is a rectangular bolster with flat ends. Curved end panels or a continuous wrap use a different cutting plan."],
  ["Footstool pad",19,13,3,"Decide which pair of opposite faces follows the long side of the stool. A skewed frame should be templated first."],
  ["Breakfast nook",41,18,4,"Measure the return at the inside corner with the neighboring cushion in place. Leave any chosen clearance out of the finished dimensions."],
  ["Sofa seat",26,22,5,"Check the seam lines against the existing insert. A crown or tapered front will change the pattern beyond this flat model."]
];
function cover(i,j,k) {
  const [name,W,D,T,tip]=covers[i];
  const w=W+(k%9-4)*.5,d=D+((j*2+k)%7-3)*.5,t=T+((j+k)%3)*.5;
  const s=choose([.5,.375,.625,.25],i+k+j),qty=1;
  const a=w+2*s,b=d+2*s,c=t+2*s,loop=2*(w+d), combined=2*(a+b);
  const top=a*b,belt=2*(a+b)*c,area=2*top+belt, ratio=n(100*belt/area,1);
  const usable=choose([42,52,56,58],k+i),stack=floor(usable/b), stack2=floor(usable/a);
  const diff=n(w-d), half=w/2+2*s;
  const lesson=[
    diagram("loop","Why the four cut strips exceed the finished loop","Corner joins",
      ["Before joining",combined+" in"],["At the seam",loop+" in"],
      `The four boxing strips total ${combined} in before joining. At ${s} in per edge the four corners take up ${8*s} in, leaving a ${loop} in loop at the seam line.`,
      `${combined} − 4 × 2 × ${s} = ${loop} in`,
      `Two strips are ${a} in and two are ${b} in. Each join uses an allowance from both neighbors. Check the result against twice the finished width plus twice the finished depth.`,
      "Match the four seam intersections to the face corners before closing the loop."),
    diagram("contrast","How much cut area goes into contrasting sides?","Contrast sides",
      ["Both faces",2*top+" in²"],["All four strips",belt+" in²"],
      `Using a second fabric for the ${c} in side strips assigns ${belt} square inches to contrast, about ${ratio}% of the total cut area. The two main faces take ${2*top} square inches.`,
      `2 × (${a} + ${b}) × ${c} = ${belt} in²`,
      "Separate the two fabric types before calculating yardage. Each has its own usable width and may have a different print direction.",
      "Cut area is a comparison only. Plan actual fabric rows for each color."),
    diagram("cord","Estimating two runs of piping at the seam","Piping path",
      ["One perimeter",loop+" in"],["Both seams",2*loop+" in"],
      `Tracing the top and bottom seam lines gives ${2*loop} in of piping path before joins. Using the raw face edges instead would overstate that path by ${16*s} in.`,
      `2 × (2 × ${w} + 2 × ${d}) = ${2*loop} in`,
      "The cord follows the finished perimeter. Measure each face along the seam line, then double for a second run. The cut lines sit outside that path.",
      "Add joining tails and a practical allowance separately. The cord length does not determine the bias-strip width."),
    diagram("centers","Where do the center marks go on the raw edges?","Match points",
      ["Long midpoint",a/2+" in"],["Short midpoint",b/2+" in"],
      `Measure ${a/2} in from a raw corner on the ${a} in face edge and ${b/2} in on the ${b} in edge. The matching strip centers sit at the same distances.`,
      `${s} + ${w} ÷ 2 = ${a/2} in`,
      "Allowances at both ends are equal. Half the raw length equals one seam allowance plus half the finished side. Repeat from the opposite end as a check.",
      "Mark the face and its matching strip together and keep the print orientation visible."),
    diagram("pairing","Can both faces sit across the same cloth width?","Face layout",
      ["Usable cloth",usable+" in"],["Two depths",2*b+" in"],
      `With ${b} in across the cloth, ${stack} face blanks fit across ${usable} usable inches. Turning them would fit ${stack2} across. The cover needs two faces.`,
      `${usable} ÷ ${b} → ${stack} across`,
      `Place the ${a} in side along the cloth first. This leaves ${n(usable-Math.min(2,stack)*b)} in beside ${Math.min(2,stack)} of the faces. These figures assume no gaps between rectangles.`,
      "Usable width already excludes the selvages. Check nap and pattern matching before considering a turn."),
    diagram("splitface","Dividing a face into two equal fabric panels","Center join",
      ["Unsplit width",a+" in"],["Each new half",half+" in"],
      `For a center seam across the width, two halves each cut ${half} × ${b} in replace one ${a} × ${b} in face. Together they need ${2*s} in of additional width.`,
      `${w} ÷ 2 + 2 × ${s} = ${half} in`,
      "First split the finished width in half. Each half needs the outside allowance and a new center allowance. Keep the opposite face and the four sides on the original list.",
      "The calculator supplies the unsplit baseline. Add the center seam only to the face you actually divide."),
    diagram("lining","Adding a lining under one face","Lining piece",
      ["Face blank",`${a} × ${b} in`],["Extra cut area",top+" in²"],
      `An extra layer cut to match one face adds a ${a} × ${b} in rectangle. That is ${top} square inches of lining before any trimming.`,
      `${a} × ${b} = ${top} in²`,
      `The basic cover contains six rectangles. Copy the face pattern once for a seventh piece, keeping the grain and corner marks aligned.`,
      "This assumes flat lining in the same seams. A removable inner cover needs a complete pattern of its own."),
    diagram("bands","Could the four sides share a single fabric row?","Strip layout",
      ["Stacked heights",4*c+" in"],["Longest strip",a+" in"],
      `Place the four ${c} in strip heights side by side. A ${4*c} × ${a} in fabric rectangle can hold both ${a} in strips and both ${b} in strips with shared edges.`,
      `4 × ${c} = ${4*c} in`,
      `Run the longer measurement down the fabric. Each shorter piece leaves a ${diff} × ${c} in rectangle beside its end. This plan excludes the two faces.`,
      "Confirm print direction first. Add clearances before testing the same arrangement on an actual remnant."),
    diagram("reverse","Recovering finished dimensions from a face blank","Work backward",
      ["Raw face",`${a} × ${b} in`],["Seam line",`${w} × ${d} in`],
      `A loose ${a} × ${b} in face cut with ${s} in allowances finishes at ${w} × ${d} in along the seams. The same subtraction turns a ${c} in strip into ${t} in of height.`,
      `${b} − 2 × ${s} = ${d} in`,
      "Measure the unsewn piece before folding or attaching the strips. Subtract an allowance on both sides of each dimension. Verify by entering those finished measurements in the calculator.",
      "This reverse check assumes a rectangular piece with equal allowances and no darts."),
    diagram("corners","How far apart are the four corner seams?","Corner map",
      ["First two sides",w+d+" in"],["After three",2*w+d+" in"],
      `Start at the front left corner and follow the finished edges. The next corners are at ${w}, ${w+d} and ${2*w+d} in. The last ${d} in brings the band back to its start.`,
      `${w} + ${d} + ${w} + ${d} = ${loop} in`,
      `Each ${a} in strip contributes ${w} in along the finished loop, and each ${b} in strip contributes ${d} in. Check these cumulative distances after joining the corners.`,
      "Start the tape at the seam intersection and follow the seam line instead of the raw edge.")
  ][j];
  if (a<b || (j===4&&stack===stack2) || (j===7&&!diff))return null;
  return {name,tip,lesson,caption:`${w} × ${d} × ${t} in  /  ${s} in seams`,
    setup:`For one ${w} × ${d} × ${t} in cover, add ${s} in on every edge. The base cut list has two ${a} × ${b} in faces, two ${a} × ${c} in strips and two ${b} × ${c} in strips. Plan closures and ease separately.`,
    examples:[{width:w,depth:d,thickness:t,seam:s,qty,expected:[a,b,c,2,area]}]};
}

const rooms=[
  ["Utility room","Mark the appliance recess from the finished walls. Check whether the tile field continues under each appliance before drawing the missing corner."],
  ["Turning hallway","Draw a continuous line through the bend. Check where the grid meets both door thresholds before choosing the starting row."],
  ["Garden studio","Mark the built-in cupboard outline as the recess. Verify its finished footprint before committing to the net tile field."],
  ["Laundry nook","Mark the service cabinet on paper first. Treat any separate pipe openings as additional cuts outside this rectangle."],
  ["Pantry floor","Confirm the full-height storage footprint. If the floor continues under the storage, change the recess to match the actual field."],
  ["Entryway","Use the edge of the recessed mat as the missing rectangle. Verify which trim pieces sit inside the tiled area."],
  ["Office alcove","Check both legs against the actual walls. A diagonal wall requires a separate template beyond this right-angle model."],
  ["Breakfast area","Trace the fixed bench footprint. Aligning with an adjacent tiled floor may change the first row and column."],
  ["Boot room","Measure the base of the planned locker bank. A projecting toe recess can change where the field ends."],
  ["Craft room","Lay out the built-in storage corner separately from the worktable. Movable furniture does not reduce the tile field."],
  ["Gallery lobby","Test the main sightline through both arms. Check exposed edges beside the display base before deciding where to center the grid."],
  ["Dressing room","Trace the wardrobe plinth on the floor plan. Confirm the inside corner on a template if the sides are out of square."],
  ["Sunroom","Measure between the finished perimeter details. Record thresholds and movement joints separately from the continuous-grid calculation."],
  ["Workshop entry","Use a paper plan of the fixed cabinet run. Check for an uneven wall before using the same end width across every row."]
];
function flooring(i,j,k) {
  const [name,tip]=rooms[i];
  const pitch=choose([600,400,500,450],k+j+i),step=choose([pitch,pitch/2,pitch],i+k),joint=choose([3,2,4],i+j+k);
  const tw=pitch-joint,th=step-joint,c=6+(i+k*3+j)%6,r=5+(3*i+k+j)%6;
  const a=2+(i+2*k+j)%(c-3),b=2+(i*3+k+j)%(r-3);
  const edge=choose([.65,.35,.8,.45,.25,.6],i+k+j);
  const last=round(tw*edge),top=round(th*(j===4?.35:.7));
  const width=(c-1)*pitch+last,depth=(r-1)*step+top;
  // End both arms at tile edges, leaving all partial tiles on the two far walls.
  const iw=a*pitch-joint,ih=b*step-joint,rx=width-iw,ry=depth-ih;
  const full=(c-1)*b+a*(r-1-b),cut=a+b,count=full+cut;
  const narrow=(last<tw/2?b:0)+(top<th/2?a:0);
  const reserve=choose([5,8,10,12],i+k),spare=ceil(count*reserve/100),pack=choose([4,6,8],j+k+i);
  const boxes=ceil((count+spare)/pack),left=boxes*pack-count;
  const area=width*depth-rx*ry,covered=full*tw*th+a*tw*top+b*last*th;
  const byArea=ceil(area/(tw*th)),gaps=area-covered;
  const lesson=[
    diagram("area","Why floor area misses the tile count","Area or grid?",
      ["Area estimate",times(byArea,"tile")],["Grid positions",count],
      `Dividing this L-shaped floor by the face area of one tile rounds up to ${byArea}. A row count needs ${count} blanks if every edge piece uses a fresh tile.`,
      `${c} × ${b} + ${a} × ${r-b} = ${count}`,
      `The net field covers about ${n(area/1e6,3)} m². An area-only division cannot place the partial tiles along the two outer walls. This count includes no spare stock.`,
      "Test offcut reuse separately. End dimensions and pattern direction determine which pieces can share a blank."),
    diagram("labels","Which two edge sizes repeat?","Edge labels",
      ["Right edge",`${b} × ${last} mm`],["Top edge",`${a} × ${top} mm`],
      `The right-hand row ends have ${last} mm of width left on ${b} rows. Along the top wall, ${a} tile positions finish at ${top} mm of depth.`,
      `${width} − ${c-1} × ${pitch} = ${last} mm`,
      `Use the tile plus joint as the pitch. Subtract ${r-1} vertical pitches of ${step} mm from ${depth} mm to check the other group. Keep the widths and depths on separate labels.`,
      "Confirm every repeat on site before treating the pieces as interchangeable."),
    diagram("joint","How much plan area sits between the tiles?","Joint area",
      ["Net floor",n(area/1e6,3)+" m²"],["Tile faces",n(covered/1e6,3)+" m²"],
      `The grid leaves about ${n(gaps/1e4,1)} cm² between tile faces on this net L-shaped floor. That is ${n(100*gaps/area,2)}% of the planned field.`,
      `${area} − ${covered} = ${gaps} mm²`,
      `Sum ${full} whole faces, ${b} right-hand pieces of ${last} × ${th} mm and ${a} upper pieces of ${tw} × ${top} mm. Subtract from the net floor area before rounding.`,
      "This is a two-dimensional area check only. It cannot determine grout volume, depth or material requirements."),
    diagram("cartons","How many spare tiles arrive in full cartons?","Spare stock",
      ["Target spares",spare],["Actual spares",left],
      `The grid uses ${count} blanks. An illustrative ${reserve}% reserve rounds up to ${spare} tiles, but ${boxes} cartons of ${pack} leave ${left} tiles beyond the layout.`,
      `${boxes} × ${pack} − ${count} = ${left}`,
      `Add ${spare} to the grid count before rounding to cartons. Of the ${left} additional tiles, ${left-spare} come from buying full packs rather than the requested percentage.`,
      "Confirm the actual pack size, batch and desired reserve. No reuse of cut remnants is assumed."),
    diagram("narrow","Which wall has the smaller edge pieces?","Edge fractions",
      ["Right edge",n(last*100/tw,1)+"% wide"],["Top edge",n(top*100/th,1)+"% deep"],
      `The final column is ${last} mm wide and the top row is ${top} mm deep. In this grid ${narrow} pieces have a dimension below half of the original tile side.`,
      `${top} ÷ ${th} ≈ ${n(100*top/th,1)}%`,
      `Compare each end to its own full dimension. The right edge contributes ${last<tw/2?b:0} pieces below half width. The upper edge contributes ${a} below half depth.`,
      "The half-size flag is a layout comparison. Check a dry layout at both walls."),
    diagram("boundary","Measuring the inside return separately","Inside walls",
      ["Horizontal return",rx+" mm"],["Vertical return",ry+" mm"],
      `The two walls of the missing corner add up to ${rx+ry} mm. For this rectangular recess the inner return exactly replaces the two missing outer segments.`,
      `2 × (${width} + ${depth}) = ${2*(width+depth)} mm`,
      `Trace the six boundary lengths in order from the bottom left. They measure ${width}, ${ih}, ${rx}, ${ry}, ${iw} and ${depth} mm. Their sum equals the outer rectangle perimeter.`,
      "This traces the net tile field. Subtract actual door openings and verify trim details before estimating a wall finish."),
    diagram("tiprow","Where does the floor change to a shorter row?","Row change",
      ["Last long row",`Row ${b}`],["First short row",`Row ${b+1}`],
      `Number rows from the bottom. The first ${b} rows hold ${c} pieces each. Row ${b+1} starts at ${b*step} mm and has only ${a} tile positions.`,
      `${b} × ${step} = ${b*step} mm`,
      `The inside corner sits ${ih} mm above the base. The next pitch starts one ${joint} mm joint beyond that line. No tile has to wrap the corner in this example.`,
      "Check that the actual recess lands at the joint. A small offset can introduce a notched tile."),
    diagram("shape","Checking the L shape two ways","Area check",
      ["Bottom arm",n(width*ih/1e6,3)+" m²"],["Upper arm",n(iw*ry/1e6,3)+" m²"],
      `The two non-overlapping arms give a field of about ${n(area/1e6,3)} m². Check it by subtracting the missing ${rx} × ${ry} mm corner from the outer rectangle.`,
      `${width} × ${ih} + ${iw} × ${ry} mm²`,
      `Draw the split horizontally at ${ih} mm from the bottom. The lower arm spans the full width. Only the left ${iw} mm continues into the upper arm. Use unrounded dimensions for the sum.`,
      "Use area to check the outline. Count the grid positions separately for a tile order."),
    diagram("saw","How much of a fresh edge blank stays in the floor?","Edge yield",
      ["Edge blanks",cut],["Face area used",n(100*(covered-full*tw*th)/(cut*tw*th),1)+"%"],
      `The ${cut} edge positions keep about ${n(100*(covered-full*tw*th)/(cut*tw*th),1)}% of their combined blank area in the floor. The ${full} whole tiles are left out of this comparison.`,
      `${b} × ${last} × ${th} + ${a} × ${tw} × ${top} mm²`,
      `Add the areas of both edge groups and compare with ${cut} original faces of ${tw} × ${th} mm. This isolates the effect of the two outer walls.`,
      "The remainder is spread over several blanks. Check real dimensions and kerf before assuming any reuse."),
    diagram("pitch","Why the last column is narrower than it looks","Joint budget",
      ["Ignoring joints",width-(c-1)*tw+" mm"],["With joints",last+" mm"],
      `On the long wall, ${c-1} joints take ${(c-1)*joint} mm before the last tile. A width-only subtraction predicts ${width-(c-1)*tw} mm at the end, while the actual grid leaves ${last} mm.`,
      `${width} − ${c-1} × (${tw} + ${joint}) = ${last} mm`,
      "Each earlier tile contributes its width and one following joint. The last tile finishes at the net boundary, so there is no final joint to subtract from its face width.",
      "Use the actual tile size from the intended batch. Nominal sizes may already include a joint.")
  ][j];
  if((!j&&byArea>=count)||(j===3&&left===spare)||(j===4&&last<tw/2))return null;
  return {name,tip,lesson,caption:`${width} × ${depth} mm  /  ${tw} × ${th} mm tiles`,
    setup:`Start at the bottom left of a ${width} × ${depth} mm net field and remove ${rx} × ${ry} mm at the upper right. Use ${tw} × ${th} mm tiles with ${joint} mm joints and zero starting trim. The grid uses ${full} whole tiles and ${cut} edge pieces.`,
    examples:[{width,depth,recessWidth:rx,recessDepth:ry,tileWidth:tw,tileDepth:th,joint,trimX:0,trimY:0,reserve,pack,price:0,expected:[full,cut,0,narrow,spare,boxes]}]};
}

const builders=[wood,knit,fabric,cover,flooring];
const names=["CutList","YarnFit","FabricNest","CushionCut","TileFit"];
export function buildCase(product,scene,lesson,variant) {
  const p=ROTATION.indexOf(product);
  if(p<0||![scene,lesson,variant].every(Number.isSafeInteger)||scene<0||lesson<0||variant<0||
      scene>=SCENES||lesson>=LESSONS||variant>=VARIATIONS)return null;
  const raw=builders[p](scene,lesson,variant);
  if(!raw)return null;
  const {name,tip,caption,setup,examples}=raw;
  const {topic,question,line,choices,summary,math,reason,action}=raw.lesson;
  const title=name+" · "+question;
  const alt=summary+" "+tip.split(". ")[0].replace(/\.$/,"")+".";
  const description=`#ad · We make ${names[p]}. ${alt} Try the free web calculator. The iOS app requires a subscription. AI-assisted text and diagram.`;
  const key=`ws-${p}-${topic}-${name.toLowerCase().replaceAll(" ","-")}`;
  const path=`/field-notes/${product}-${key}/`;
  if(key.length>50||title.length>100||description.length>500)return null;
  return {key,product,scene,lesson,variant,topic,title,headline:[name,line],caption,choices,alt,description,
    note:[math,setup+" "+reason,action+(tip.includes(". ")?" "+tip.split(". ").slice(1).join(". "):"")],examples,path,
    url:`https://woodcuttool.com${path}?utm_source=pinterest&utm_medium=organic&utm_campaign=${product}_pilot&utm_content=${key}`};
}
