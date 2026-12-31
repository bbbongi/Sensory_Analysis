/* =====================================================================
   SENSORY ANALYSIS CONTENT - this is the file to edit.

   Each location is keyed by the ID field from QGIS (S01-S06) and has four
   senses: visual, olfactory, auditory, tactile. Each sense can have:

     notes:   [['Heading', 'What you wrote on the worksheet'], ...]
              For dot points, use a list: ['Heading', ['point one', 'point two']]
     media:   [['file name in the media folder', 'Caption'], ...]
     species: ['galah', ...]              (names from the species list below)
     speciesTitle: 'Heading above the species photos'   (optional)
     temp:    { time, air, surface }      (degrees C; draws the small chart)

   To add a photo: put it in the media folder, then add a line to media.
   A line starting with '#' is a sub-heading, e.g. ['#', 'Closed signs'].
   ===================================================================== */

// Reference photos (not taken in Moora), from Wikimedia Commons.
// Saved as media/species-NAME.jpg, e.g. media/species-galah.jpg.
// 'file' is the Commons file name, used for the credit link.
// Each licence needs the credit to stay visible under the photo.
var species = {
    salmonGum:    { name: 'Salmon Gum', latin: 'Eucalyptus salmonophloia', file: 'Salmon gum at Woodanilling.jpg', by: 'Hughesdarren', licence: 'CC BY-SA 4.0' },
    wandoo:       { name: 'Wandoo', latin: 'Eucalyptus wandoo', file: 'Eucalyptus wandoo gnangarra.JPG', by: 'Gnangarra', licence: 'CC BY 3.0 AU' },
    yorkGum:      { name: 'York Gum', latin: 'Eucalyptus loxophleba', file: 'Eucalyptus loxophleba mallee roadside orig.jpg', by: 'Casliber', licence: 'CC BY-SA 3.0' },
    floodedGum:   { name: 'Flooded Gum', latin: 'Eucalyptus rudis', file: 'Eucalyptus rudis.jpg', by: 'HelloMojo', licence: 'Public domain' },
    lemonGum:     { name: 'Lemon-scented Gum', latin: 'Corymbia citriodora', file: 'Under a lemon-scented gum tree at UCSB.jpg', by: 'PinchyCC', licence: 'CC BY 4.0' },
    riverRedGum:  { name: 'River Red Gum', latin: 'Eucalyptus camaldulensis', file: "Eucalyptus camaldulensis - Queen's Tree - Kings Park.jpg", by: 'Geekstreet', licence: 'CC BY-SA 4.0' },
    leucoxylon:   { name: 'Red-flowering Gum', latin: "Eucalyptus leucoxylon 'Rosea'", file: 'Eucalyptus leucoxylon rosea, Maggie Beers Farm, Barossa Valley, South Australia (6177516052).jpg', by: 'Rexness', licence: 'CC BY-SA 2.0' },

    balga:        { name: 'Balga (grass tree)', latin: 'Xanthorrhoea preissii', file: 'Xanthorrhoea preissii.jpg', by: 'Hesperian', licence: 'CC BY-SA 3.0' },
    starflower:   { name: 'Blue Starflower', latin: 'Calytrix leschenaultii', file: 'Calytrix leschenaultii in Lesueur National Park, September 2021.jpg', by: 'Calistemon', licence: 'CC BY-SA 4.0' },
    dryandra:     { name: 'Many-headed Dryandra', latin: 'Banksia polycephala', file: 'Banksia polycephala.jpg', by: 'Melburnian', licence: 'CC BY 3.0' },
    smokebush:    { name: 'Smokebush', latin: 'Conospermum sp.', file: 'Smokebush in bloom.jpg', by: 'Leon Brooks', licence: 'Public domain' },
    emuBush:      { name: 'Emu Bush', latin: 'Eremophila glabra', file: 'Eremophila glabra foligae and flowers.jpg', by: 'Ethel Aardvark', licence: 'CC BY 3.0' },
    sunOrchid:    { name: 'Lemon-scented Sun Orchid', latin: 'Thelymitra antennifera', file: 'Thelymitra antennifera.JPG', by: 'Geoffrey Derrin', licence: 'CC BY-SA 4.0' },

    galah:        { name: 'Galah', latin: 'Eolophus roseicapilla', file: "Cacatua roseicapilla - Austin's Ferry.jpg", by: 'JJ Harrison', licence: 'CC BY-SA 3.0' },
    weebill:      { name: 'Weebill', latin: 'Smicrornis brevirostris', file: 'Weebill (Smicrornis brevirostris) (30599512138).jpg', by: 'patrickkavanagh', licence: 'CC BY 2.0' },
    raven:        { name: 'Australian Raven', latin: 'Corvus coronoides', file: 'Corvus coronoides - Doughboy Head.jpg', by: 'JJ Harrison', licence: 'CC BY-SA 4.0' },
    pardalote:    { name: 'Striated Pardalote', latin: 'Pardalotus striatus', file: 'Striated Pardalote 0012.jpg', by: 'JJ Harrison', licence: 'CC BY-SA 3.0' },
    wattlebird:   { name: 'Red Wattlebird', latin: 'Anthochaera carunculata', file: 'Anthochaera carunculata - Australian National Botanic Gardens.jpg', by: 'JJ Harrison', licence: 'CC BY-SA 3.0' },
    redTailed:    { name: 'Red-tailed Black-Cockatoo', latin: 'Calyptorhynchus banksii', file: 'Red-tailed black cockatoo (Calyptorhynchus banksii macrorhynchus) Kakadu 2.jpg', by: 'Charles J. Sharp', licence: 'CC BY-SA 4.0' }
};

var atlas = {

    S01: {
        place: 'Industrial area',
        visual: {
            notes: [['Built form', 'Not distinctly different from any other light industrial area. However the target of these businesses is more catered towards agricultural machinery and repairs.']],
            media: [
                ['S01-visual-0640.jpg', 'Tree-lined road'],
                ['S01-visual-0646.jpg', 'Road edge and yard fencing'],
                ['S01-visual-0639.jpg', 'Moora Truck & Auto Parts sign'],
                ['S01-visual-0641.jpg', 'Outback Auto Electrics & Mechanical sign'],
                ['S01-visual-0642.jpg', 'Rubbish removal sign'],
                ['S01-visual-0644.jpg', 'Fair Dinkum Builds sign']
            ]
        },
        olfactory: { notes: [['Smells', 'Guard dogs, diesel cars passing, rusted metal, rubber.']] },
        auditory: {
            notes: [['Soundscape', 'Trees rustling in the breeze and birds chirping, with the occasional sound of a car passing.']],
            media: [['S01-auditory-recording.m4a', 'Field recording, industrial area']],
            species: ['galah', 'weebill']
        },
        tactile: {
            temp: { time: '8:00 am', air: 21, surface: 35 },
            notes: [['Dominant Materials', 'Metal, rubber, red dirt, bitumen.']],
            media: [
                ['S01-tactile-rubbing.jpg', 'Charcoal rubbing'],
                ['S01-tactile-0654.jpg', 'Corrugated metal'],
                ['S01-tactile-0652.jpg', 'Tangled wires'],
                ['S01-tactile-0648.jpg', 'Kerb between road and sidewalk'],
                ['S01-tactile-0650.jpg', 'Infrared thermometer reading 34.4 °C']
            ]
        }
    },

    S02: {
        place: 'Youth centre and Sports field',
        visual: {
            notes: [['Built form', 'Neighbourhood park not dissimilar from any other in a rural or urban setting. Facilities provided include: youth centre, skate park, club rooms, public bathrooms, fitness centre .']],
            media: [
                ['S02-visual-0656.jpg', 'Moora Youth Centre'],
                ['S02-visual-0657.jpg', 'Skate park among the trees'],
                ['S02-visual-0662.jpg', 'The oval'],
                ['S02-visual-0671.jpg', 'Looking towards the oval from club rooms'],
                ['S02-visual-0666.jpg', 'Shelter and bench'],
                ['S02-visual-0661.jpg', 'Moora Health & Fitness sign'],
                ['S02-visual-0660.jpg', 'School holiday program poster'],
                ['S02-visual-0667.jpg', 'Hot surfaces warning sign']
            ]
        },
        olfactory: {
            notes: [['Smells', 'Red dirt, grass.'], ['Plants', 'Salmon Gum, York Gum, Wandoo.']],
            media: [['S02-olfactory-0659.jpg', 'Gum trees and red dirt mounds']],
            species: ['salmonGum', 'yorkGum', 'wandoo']
        },
        auditory: {
            notes: [['Soundscape', 'Silence only broken by bird sounds and wind.']],
            media: [['S02-auditory-recording.m4a', 'Field recording, Moora sports ground']],
            species: ['galah', 'raven', 'pardalote', 'wattlebird']
        },
        tactile: {
            temp: { time: '9:00 am', air: 22, surface: 38.8 },
            notes: [['Materials', 'Red bricks and green grass.']],
            media: [
                ['S02-tactile-rubbing.jpg', 'Charcoal rubbing of brickwork'],
                ['S02-tactile-0670.jpg', 'Brick wall'],
                ['S02-tactile-0663.jpg', 'Grass']
            ]
        }
    },

    S03: {
        place: 'Apex Park',
        visual: {
            notes: [['Built form', 'Primarily a public open space, with tourist and hospital infrastructure as well as a public pool. Pieces of public art and informational signs are scattered throughout.']],
            media: [
                ['S03-visual-0689.mp4', 'Video: street view'],
                ['S03-visual-0686.jpg', 'Park with black-cockatoo sculpture'],
                ['S03-visual-0674.jpg', 'Moora pool mural'],
                ['S03-visual-0676.jpg', "Carnaby's Black-Cockatoo information board"],
                ['S03-visual-0682.jpg', 'Moore River'],
                ['S03-visual-0684.jpg', 'Moora Health Service']
            ]
        },
        olfactory: {
            notes: [['Smells', 'Emissions from traffic Dandaragan and Midlands Rds, a family having a BBQ, red dirt, the smell of the dried up Moore River.']],
            species: ['salmonGum', 'wandoo', 'yorkGum', 'floodedGum', 'lemonGum', 'riverRedGum', 'leucoxylon']
        },
        auditory: {
            notes: [['Soundscape', 'People talking and walking about, sounds of cockatoos.']],
            media: [['S03-auditory-recording.m4a', 'Field recording, Apex Park']],
            species: ['redTailed', 'raven']
        },
        tactile: {
            temp: { time: '9:30 am', air: 24, surface: 44 },
            notes: [['Materials', 'Grass has dried up for the summer, public park benches are scorching hot, what is left of the Moore river has dried up, walking across car parks feels like walking across a frying pan.']],
            media: [
                ['S03-tactile-0679.jpg', 'Red dirt'],
                ['S03-tactile-0678.jpg', 'Metal slats'],
                ['S03-tactile-0675.jpg', 'Open bitumen']
            ]
        }
    },

    S04: {
        place: 'Town Centre',
        visual: {
            notes: [
                ['Dominant architectural styles', [
                    'Post office: Federation style. Residence 1896, post office 1912',
                    'Uniting Church (former Methodist): Federation Gothic, 1909',
                    'Town Hall: Federation Free Classical, 1913'
                ]],
            ],
            media: [
                ['S04-visual-0693.jpg', 'Auspost office'],
                ['S04-visual-0711.jpg', 'Uniting Church'],
                ['S04-visual-0694.jpg', 'Shopfronts'],
                ['S04-visual-0707.jpg', 'Steel sculpture'],
                ['S04-visual-0692.jpg', 'Pioneer memorial plaque'],
                ['S04-visual-0705.jpg', 'Wind farm information posters'],
                ['S04-visual-0698.jpg', 'Business registration notice in a window'],
                ['#', 'Closed signs'],
                ['S04-visual-0696.jpg', 'Christmas closure sign'],
                ['S04-visual-0702.jpg', 'Drovers Inn holiday closure'],
                ['S04-visual-0704.jpg', 'Holiday trading hours notices'],
                ['S04-visual-0706.jpg', '“Sorry, we are now closed”']
            ]
        },
        olfactory: { notes: [['Smells', 'Emissions from passing cars and the smell of red dirt.']] },
        auditory: {
            notes: [['Soundscape', 'Light traffic.'], ['Birds', 'The Merlin app didn’t register any in this area, however birds were present.']],
            media: [['S04-auditory-recording.m4a', 'Field recording, Padbury Street']]
        },
        tactile: {
            temp: { time: '10:00 am', air: 26, surface: 49.5 },
            notes: [['Materials', [
                'Local stone walls: post',
                'Brick walls, some rendered',
                'Corrugated iron roofs',
                'Wide bitumen on centre roads to facilitate trucks and agricultural machinery '
            ]]],
            media: [
                ['S04-tactile-rubbing.jpg', 'Charcoal rubbing of a raised letter P'],
                ['S04-tactile-0700.jpg', 'Rough-faced stone wall'],
                ['S04-tactile-0712.jpg', 'Red wood chips'],
                ['S04-tactile-0695.jpg', 'Red road and brick paving'],
                ['S04-tactile-0709.jpg', 'Peace Grove sign'],
                ['S04-tactile-0708.jpg', 'Road verge and corner building'],
                ['S04-tactile-0710.jpg', 'Bitumen intersection']
            ]
        }
    },

    S05: {
        place: 'Speedway',
        visual: {
            notes: 
                ['Built form', [
                'Wheatbin Rd Reserve sits on a small plot with native bushland and a small dirt track.',
                'Indigenous reserve with no sign of this history on site. Known as Old Reserve, it was an Aboriginal settlement until the 1970s according to the shire website.',
                'Modern farm in the next paddock',
            ]],
            media: [
                ['S05-visual-0714.jpg', 'Moora Speedway entry signs'],
                ['S05-visual-0717.jpg', 'Speedway fencing and lights'],
                ['S05-visual-0719.jpg', 'Red dirt and paddock'],
                ['S05-visual-0720.jpg', 'Paddock across the road']
            ]
        },
        olfactory: {
            notes: [
                ['Smells', 'Dusty, earthy scent and native vegetation.'],
                ['Plants in the shire walks guide', [
                    'Prickly thickets of hakea, dryandra (banksia) and allocasuarina',
                    'Acacia and York Gum woodland to the south',
                ]]
            ],
            speciesTitle: 'Plants listed for this reserve',
            species: ['yorkGum', 'balga', 'dryandra', 'starflower']
        },
        auditory: { notes: [['Soundscape', 'Silence.']] },
        tactile: {
            temp: { time: '10:30 am', air: 26, surface: 51 },
            media: [
                ['S05-tactile-rubbing.jpg', 'Charcoal rubbing of the numbers on the sign'],
                ['S05-tactile-0722.jpg', 'Carved timber sign, 103.104.CCS'],
                ['S05-tactile-0729.jpg', 'Red dirt meeting bitumen']
            ]
        }
    },

    S06: {
        place: 'Cemetery',
        visual: {
            notes: [['Built form', 'The cemetery is a small, fenced area with a few graves, separated by religion. Minor additions such as bathrooms and additional fencing have been added over time. The cemetery is borderd by a nature reserve, golf course and a 4WD track, all of which are in use.']],
            media: [
                ['S06-visual-0743.jpg', 'Gravel road and cemetery fencing'],
                ['S06-visual-0735.jpg', 'Golf turf square among the trees'],
                ['S06-visual-0734.jpg', 'Cemetery map']
            ]
        },
        olfactory: {
            notes: [
                ['Smells', 'Red dirt and native vegetation.'],
                ['Plants in the walks guide', [
                    'Smokebush, emu bush, wattles and honey-myrtles',
                    'Lemon-scented sun orchids, flowering July to September',
                ]]
            ],
            speciesTitle: 'Plants listed for this reserve',
            species: ['smokebush', 'emuBush', 'sunOrchid']
        },
        auditory: {
            notes: [['Soundscape', 'Silence and few distant bird calls.']],
            media: [['S06-auditory-recording.m4a', 'Field recording, cemetery']],
            species: ['raven']
        },
        tactile: {
            temp: { time: '11:15 am', air: 28, surface: 48.5 },
            notes: [['Materials', 'Red bricks of cemetery walls, limestone graves, golfing greens and native vegetation.']],
            media: [
                ['S06-tactile-0742.jpg', 'Gravel road'],
                ['S06-tactile-0740.jpg', 'Golf turf']
            ]
        }
    }
};
