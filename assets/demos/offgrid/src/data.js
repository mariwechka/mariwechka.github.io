export const collections = [
 ['Alpine Series','alpine','Ice, altitude and exposed ridgelines.','46°51′ N · 09°31′ E'],
 ['Terrain Series','terrain','Long miles under a living canopy.','47°29′ N · 121°48′ W'],
 ['Arid Series','arid','Dry air, shifting sand and open horizons.','25°19′ N · 14°22′ E'],
 ['Basecamp Series','basecamp','A place to stop when the light goes.','51°17′ N · 115°40′ W']
];
export const zones = [
 ['The Forest',1,'Follow the valley as the canopy closes overhead.','leaves'],
 ['The Desert',2,'Cross the dunes while the shadows still mark the ridges.','sand'],
 ['The Highlands',1,'Trace the open ridgeline as clouds skim the rock.','dust'],
 ['The Glacier',0,'Enter a basin of blue ice and drifting snow.','snow'],
 ['The Summit',0,'Rise above the clouds into the first light.','snow']
];
const rows = [
 ['RIDGELINE','Hardshell Jacket','Apparel',0,420,480,'Ripstop shell and technical membrane','Exposed ridges and wet approaches'],
 ['SUMMIT','Insulated Jacket','Apparel',0,360,610,'Synthetic insulation and woven liner','Cold starts and stationary breaks'],
 ['STRATUS','Rain Jacket','Apparel',1,240,345,'Coated nylon and breathable mesh','Wet forest trails'],
 ['NOMAD','Technical Trousers','Apparel',2,175,380,'Reinforced stretch nylon','Dry and rocky approaches'],
 ['VECTOR','Base Layer','Apparel',0,95,210,'Synthetic jersey with mesh panels','Layering in variable conditions'],
 ['TERRA','Hiking Boots','Footwear',1,260,1050,'Reinforced textile and rubber outsole','Rocky trails and long approaches'],
 ['ASCENT 45','Backpack','Packs',0,290,1320,'Ripstop nylon with reinforced base','Overnight alpine routes'],
 ['EXPEDITION 65','Backpack','Packs',0,390,1780,'Reinforced nylon and foam back panel','Multi-day trips with bulky gear'],
 ['TRACE 20','Daypack','Packs',1,145,640,'Lightweight ripstop and mesh','Day hikes and short approaches'],
 ['SHELTER X2','Tent','Camp',3,550,2180,'Coated ripstop fly and alloy poles','Two-person camps'],
 ['HORIZON','Sleeping Bag','Camp',3,315,990,'Synthetic insulation and ripstop','Overnight camping'],
 ['EMBER','Camping Lantern','Camp',3,80,215,'Aluminium and translucent polymer','Shared camp lighting'],
 ['GLACIER','Technical Gloves','Apparel',0,120,160,'Synthetic insulation and reinforced palms','Cold-weather handling'],
 ['ORBIT','Water Bottle','Equipment',2,45,195,'Stainless steel and silicone gasket','Trail hydration'],
 ['COMPASS','Trekking Poles','Equipment',1,150,420,'Aluminium shafts and cork grips','Long ascents and descents'],
 ['BASE','Modular Equipment Bag','Packs',3,180,780,'Coated nylon and reinforced webbing','Camp organisation and transport']
];
export const products = rows.map(([name,type,category,collection,price,weight,material,use],id)=>({
 id, name, type, category, collection, price, weight, material, use, image:'/assets/demos/offgrid/media/p'+id+'.webp', slug:name.toLowerCase().replaceAll(' ','-'),
 colors:['Expedition Orange','Basalt Black','Forest Green','Ice Blue'], colorIds:[[0,1,2],[1,3],[1,2],[1,2],[1,3],[0,1],[0,1,3],[1,2],[1,2],[0,3],[1,2],[0,1],[1,3],[1,3],[0,1],[1,2]][id], sizes:category==='Apparel'?['XS','S','M','L','XL']:category==='Footwear'?['39','40','41','42','43','44','45','46']:['One size']
}));
export const colors=['#ff591f','#272b28','#4f604f','#a6c2cf'];
export const materials=[
 ['Ripstop Fabric','A grid of reinforcement yarns interrupts the path of a tear. The spacing of the grid changes the feel and drape of the textile.'],
 ['Technical Membranes','A thin barrier sits between the face textile and the lining. The laminate structure balances several competing demands, including flexibility and vapour transport.'],
 ['Synthetic Insulation','Loft creates small pockets of still air. Compression changes the size of those spaces and how the insulation feels under a shell.'],
 ['Reinforced Nylon','Dense woven panels distribute abrasion in areas that touch the ground, rock and pack straps.'],
 ['Breathable Mesh','An open knit lets air move through spaces between yarns. Geometry matters as much as the fibre used.'],
 ['Protective Coatings','A surface treatment changes the way water spreads. Repeated abrasion can alter that surface over time.']
];
export const stories=[
 ['Beyond the Last Road',1,'The first turn away from the road is usually unremarkable. A logging track narrows into a path and eventually the sound of tyres gives way to water. On the map those changes occupy millimetres. On foot, they mark the beginning of a different day.','We stopped at every fork to match the ground to our notes. By the time the valley opened, the few minutes we spent looking back proved as valuable as the kilometres ahead.'],
 ['The Architecture of a Backpack',0,'A pack begins with the load, long before anyone considers fabric or colour. The objects you reach for often belong near openings. Dense items sit close to the spine so the load moves with your stride.','A frame has to transfer that weight while making room for the shoulder blades to move. A loaded fitting tells you more about the geometry than any photograph of an empty pack.'],
 ['Understanding Technical Fabrics',2,'Rub a plain weave between your fingers and you can feel the geometry of its yarns. Now fold a laminate. Each layer contributes a different property, and those layers together control how the material bends.','In the workshop we compare swatches under side light. The sheen reveals creases and wear patterns that can be hard to see under flat lighting.'],
 ['A Night Above the Clouds',3,'The last light reached the tent long after the valley slipped into shadow. The cloud ceiling moved out across the basin below us, obscuring the switchbacks we had walked that afternoon.','At dawn, the same deck of cloud made the landscape look unfamiliar. We packed slowly and checked the first landmarks before heading back down.'],
 ['Designing for Unpredictable Weather',0,'On an exposed plateau, the weather can change faster than anyone can repack. That is a design constraint. Gloves, hoods and zipper pulls have to make sense when your attention is elsewhere.','We begin with simple sequences like putting on a layer while wearing gloves. The small frictions are easy to miss indoors and obvious when the wind picks up.'],
 ['The Art of Packing Light',3,'Lay everything on the floor and group it by the job it does. You may find three things that solve the same problem and one essential item hidden under the rest.','Keep a list after the trip. What you reached for, what stayed buried and what you borrowed each tell a different story about the next pack.']
];
export const money = n => '$'+n.toLocaleString('en-US');
