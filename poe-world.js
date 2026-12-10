/* Permanent Allantown city records and map coordinates. Shared by every investigation and X-PLORE. */
// Manually curated X-PLORE keyword associations. This is a website search index,
// independent from the police database's locations/people search fields.
const poeXploreKeywordAssociations = Object.freeze({
  lingerie: ["Al's Discount Lingerie", 'My Chamber Door', 'Perverse Imp'],
  nurse: ['St Arthelais Memorial Hospital', 'Inland Hope', 'RTC Urgent Care', 'Allantown University', 'Perverse Imp'],
  tool: ['Allantown Tool & Supply', 'Oblong Box Hardware'],
  hardware: ['Allantown Tool & Supply', 'Oblong Box Hardware']
});
// character dossiers
const dossierBase = {
  clarence_bowman: {name: "Clarence Bowman", label: "Clarence", locationName: "Allantown Cemetery", address: "2600 Evergreen Terrace", img: "imagine_images/case3cemetery.jpg", age: "60", height: "5'11\"", weight: "170", policeRecord: ["Grave robbing"]},
  lauren_fisher: {name: "Lauren Fisher", label: "Lauren", locationName: "Allantown University", address: "300 College Parkway", img: "imagine_images/AU_fine_arts.jpg", age: "30", height: "5'2\"", weight: "122"},
  ryan_busby: {name: "Ryan Busby", label: "Ryan", locationName: "Allantown University", address: "300 College Parkway", img: "imagine_images/AU_science.jpg", age: "48", height: "6'3\"", weight: "230", policeRecord: ["Possession of Peyote"], knownAssociates: "The Other Kids"},
  mister_tibbs: {"name": "Mister Tibbs", "label": "Mister Tibbs", "locationName": "Howard Fine residence", "address": "1022 Plotter St", "img": "imagine_images/fine.jpg", "age": "68", "height": "5'8\"", "weight": "176", "knownAssociates": "Howard Fine", "policeRecord": ["Riding a horse through Congress"]},
  sas_clerk: {"name": "Jessica Record", "label": "Stock and Store Clerk", "locationName": "Stock and Store", "address": "704 Keye Ln", "img": "imagine_images/SaSA.jpg", "age": "24", "height": "5'4\"", "weight": "125"},
  sas_bagger: {"name": "Will Ewar", "label": "Stock and Store Bagger", "locationName": "Stock and Store", "address": "704 Keye Ln", "img": "imagine_images/SaAB.jpg", "age": "23", "height": "6'1\"", "weight": "164"},
  hospital_receptionist: {"name": "Alex Jimenez", "label": "Main Receptionist", "locationName": "Main Reception", "address": "3285 Broad St", "img": "imagine_images/st_art_reception.jpg", "age": "28", "height": "5'10\"", "weight": "173"},
  doctor_medrano: {"name": "Rachel Medrano", "label": "Doctor Medrano", "locationName": "General Medicine", "address": "3285 Broad St", "img": "imagine_images/st_art_general_medicine.jpg", "age": "37", "height": "5'3\"", "weight": "133", "knownAssociates": "Jessica Record", "policeRecord": ["Shot a man in Reno (mostly likely to watch him perish)"]},
  surgical_receptionist: {"name": "Erin Lupone", "label": "Surgical Receptionist", "locationName": "Surgical Services", "address": "3285 Broad St", "img": "imagine_images/st_art_surgical.jpg", "age": "55", "height": "5'6\"", "weight": "144"},
  recovery_desk_nurse: {"name": "Amber Marie Lee", "label": "Recovery Desk Nurse", "locationName": "Patient Recovery", "address": "3285 Broad St", "img": "imagine_images/st_art_recovery.jpg", "age": "31", "height": "4'10\"", "weight": "122"},
  outpatient_receptionist: {"name": "Tiffany Harry", "label": "Outpatient Receptionist", "locationName": "Outpatient Clinics", "address": "3285 Broad St", "img": "imagine_images/st_art_outpatient.jpg", "age": "38", "height": "5'4\"", "weight": "141"},
  arneet_singh: {"name": "Arneet Singh", "label": "Arneet Singh", "locationName": "Dying Ember Fuel Co.", "address": "2750 Ashford Street", "img": "imagine_images/dying_ember_fuel_co.jpg", "age": "34", "height": "5'9\"", "weight": "176", "knownAssociates": "Ned Record", "policeRecord": ["Regicide"]},
  kimberly_burr: {"name": "Kimberly Burr", "label": "Kimberly Burr", "locationName": "Hop-Frog Elementary", "address": "275 Willowbrook Lane", "img": "imagine_images/hop_frog_elementary.jpg", "age": "36", "height": "5'1\"", "weight": "144"},
  rich_baker: {"name": "Rich Baker", "label": "Rich Baker", "locationName": "Allantown High School", "address": "1925 Academy Boulevard", "img": "imagine_images/allantown_high_school.jpg", "age": "68", "height": "6'3\"", "weight": "244"},
  allison_rye: {"name": "Allison Rye", "label": "Usher", "locationName": "Coliseum Cinema", "address": "2450 Silver Screen Drive", "img": "imagine_images/coliseum_cinema.jpg", "age": "16", "height": "5'6\"", "weight": "120", "policeRecord": ["Industrial Espionage (got off on a technicality)"]},
  william_wilson: {"name": "William Wilson", "label": "William Wilson", "locationName": "William Wilson Industries", "address": "5100 Millworks Road", "img": "imagine_images/william_wilson_industries.jpg", "age": "62", "height": "5'10\"", "weight": "234"},
  cassandra_voss: {"name": "Cassandra Voss", "label": "Receptionist", "locationName": "Monos Systems", "address": "5420 Technology Drive", "img": "imagine_images/monos_systems.jpg", "age": "48", "height": "5'9\"", "weight": "144"},
  curtis_boone: {"name": "Curtis Boone", "label": "Clerk", "locationName": "Hull Station 3", "address": "5980 Junction Road", "img": "imagine_images/hull_station_3.jpg", "age": "25", "height": "6'2\"", "weight": "139", "policeRecord": ["Drug possession", "Possession of Illegal Narcotics", "Possession of marijuana", "Possession with intent to distribute", "Refusing to perform a field sobriety test"]},
  amber_leighton: {"name": "Amber Leighton", "label": "Clerk", "locationName": "Hull Station 2", "address": "3610 Eastgate Boulevard", "img": "imagine_images/hull_station_2.jpg", "age": "18", "height": "5'5\"", "weight": "134"},
  ronnie_walsh: {"name": "Ronnie Walsh", "label": "Clerk", "locationName": "Hull Station 1", "address": "2045 Pioneer Road", "img": "imagine_images/hull_station_1.jpg", "age": "42", "height": "5'7\"", "weight": "174"},
  sebastian_dupre: {"name": "Sebastian Dupré", "label": "Concierge", "locationName": "Dream Within a Dream", "address": "1590 Moonstone Avenue", "img": "imagine_images/dream_within_a_dream.jpg", "age": "51", "height": "6'2\"", "weight": "181"},
  travis_puckett: {"name": "Travis Puckett", "label": "Desk Clerk", "locationName": "Motel 9", "address": "4720 Turnpike Drive", "img": "imagine_images/motel_9.jpg", "age": "29", "height": "5'8\"", "weight": "118", "policeRecord": ["Prostitution"]},
  margaret_whitcomb: {"name": "Margaret Whitcomb", "label": "Margaret Whitcomb", "locationName": "Landor's Cottage", "address": "86 Orchard Way", "img": "imagine_images/landors_cottage.jpg", "age": "58", "height": "5'6\"", "weight": "148"},
  vivian_graves: {"name": "Vivian Graves", "label": "Vivian Graves", "locationName": "A Decided Loss", "address": "1765 Mourning Dove Road", "img": "imagine_images/a_decided_loss.jpg", "age": "49", "height": "5'6\"", "weight": "155"},
  ernest_bellamy: {"name": "Ernest Bellamy", "label": "Ernest Bellamy", "locationName": "Surcease of Sorrow", "address": "210 Tranquility Lane", "img": "imagine_images/surcease_of_sorrow.jpg", "age": "63", "height": "5'10\"", "weight": "185", "policeRecord": ["Grave robbing (not convicted due to lack of envidence)"]},
  leonard_yoon: {"name": "Leonard Yoon", "label": "Leonard Yoon", "locationName": "Wash-o-mat", "address": "2375 Sudbury Avenue", "img": "imagine_images/wash_o_mat.jpg", "age": "71", "height": "5'5\"", "weight": "136"},
  darlene_fitch: {"name": "Darlene Fitch", "label": "Attendant", "locationName": "Allantown Laundromat", "address": "1250 Cottonwood Street", "img": "imagine_images/allantown_laundromat.jpg", "age": "62", "height": "5'4\"", "weight": "155"},
  walter_briggs: {"name": "Walter Briggs", "label": "Walter Briggs", "locationName": "Shorn and Shaven", "address": "970 Barbers Row", "img": "imagine_images/shorn_and_shaven.jpg", "age": "71", "height": "5'10", "weight": "196"},
  hans_phall: {"name": "Hans Phall", "label": "Hans Phall", "locationName": "Hans Phall Salon", "address": "625 Vanity Avenue", "img": "imagine_images/hans_phall_salon.jpg", "age": "41", "height": "6'", "weight": "172", "policeRecord": ["Negligent Infliction of Bodily Injury"]},
  rudy_markham: {"name": "Rudy Markham", "label": "Rudy Markham", "locationName": "Sphinx Automotive", "address": "4015 Motorway Drive", "img": "imagine_images/sphinx_automotive.jpg", "age": "42", "height": "6'", "weight": "208"},
  miguel_serrano: {"name": "Miguel Serrano", "label": "Miguel Serrano", "locationName": "Allantown Auto Repair", "address": "3280 Mechanic Street", "img": "imagine_images/allantown_auto_repair.jpg", "age": "45", "height": "5'8\"", "weight": "157"},
  frank_dobson: {"name": "Frank Dobson", "label": "Frank Dobson", "locationName": "Allantown Plumbing & Heating", "address": "2840 Cooper Road", "img": "imagine_images/allantown_plumbing_and_heating.jpg", "age": "55", "height": "5'11\"", "weight": "183"},
  russell_haines: {"name": "Russell Haines", "label": "Russell Haines", "locationName": "Velvet Sinking", "address": "385 Adler Ln", "img": "imagine_images/velvet_sinking.jpg", "age": "36", "height": "6'1", "weight": "225"},
  kevin_dombrowski: {"name": "Kevin Dombrowski", "label": "Rental Agent", "locationName": "Wheel Borrow", "address": "5817 Broad St", "img": "imagine_images/wheel_borrow.jpg", "age": "43", "height": "5'8\"", "weight": "177"},
  earl_mccutcheon: {"name": "Earl McCutcheon", "label": "Earl McCutcheon", "locationName": "Maelström Bait & Tackle", "address": "6825 Angler's Way", "img": "imagine_images/maelstrom_bait_and_tackle.jpg", "age": "59", "height": "5'11\"", "weight": "195"},
  reginald_finch: {"name": "Reginald Finch", "label": "Reginald Finch", "locationName": "Stately Raven", "address": "1290 Souvenir Court", "img": "imagine_images/stately_raven.jpg", "age": "25", "height": "6'1\"", "weight": "170"},
  denise_pritchard: {"name": "Denise Pritchard", "label": "Denise Pritchard", "locationName": "The Edgar Allan Store", "address": "1040 Keepsake Street", "img": "imagine_images/the_edgar_allan_store.jpg", "age": "19", "height": "5'3\"", "weight": "130"},
  marty_kessler: {"name": "Marty Kessler", "label": "Marty Kessler", "locationName": "Poe and Behold", "address": "555 Curiosity Lane", "img": "imagine_images/poe_and_behold.jpg", "age": "19", "height": "5'9\"", "weight": "145"},
  laurel_blevins: {"name": "Laurel Blevins", "label": "Laurel Blevins", "locationName": "The Landscape Garden", "address": "1460 Greenfield Road", "img": "imagine_images/the_landscape_garden.jpg", "age": "53", "height": "5'5\"", "weight": "149"},
  flora_delacote: {"name": "Flora Delacote", "label": "Flora Delacote", "locationName": "A Pocket Full of Poe-sy", "address": "793 Primrose Lane", "img": "imagine_images/a_pocket_full_of_poe_sy.jpg", "age": "36", "height": "5'1\"", "weight": "118"},
  gordon_westfield: {"name": "Gordon Westfield", "label": "Gordon Westfield", "locationName": "Allantown Drug", "address": "2190 Winslow Road", "img": "imagine_images/allantown_drug.jpg", "age": "63", "height": "6'", "weight": "177"},
  andie_acuna: {"name": "Andie Acuna", "label": "Andie Acuna", "locationName": "The Apothecary", "address": "426 Marigold Street", "img": "imagine_images/the_apothecary.jpg", "age": "41", "height": "5'1\"", "weight": "132", "policeRecord": ["Possession of Illegal Narcotics", "Possession with intent to distribute", "Growing peyote with intent to distribute"]},
  johnathan_tarr: {"name": "Johnathan Tarr", "label": "Johnathan Tarr", "locationName": "Dr. Tarr's Pharmacy", "address": "1385 Hawthorne Avenue", "img": "imagine_images/dr_tarrs_pharmacy.jpg", "age": "78", "height": "6'2", "weight": "201"},
  johann_von_kemplen: {"name": "Johann Von Kemplen", "label": "Johann Von Kemplen", "locationName": "Von Kempelen's Gold Exchange", "address": "995 Goldsmith Street", "img": "imagine_images/von_kempelens_gold_exchange.jpg", "age": "58", "height": "5'11", "weight": "243", "policeRecord": ["War Crimes"]},
  brian_riggs: {"name": "Brian Riggs", "label": "Manager", "locationName": "Bullseye", "address": "4150 Commerce Boulevard", "img": "imagine_images/bullseye.jpg", "age": "44", "height": "5'10\"", "weight": "221"},
  emma_k_wood: {"name": "Emma K. Wood", "label": "Clerk", "locationName": "Half Foods", "address": "4520 Main St", "img": "imagine_images/half_foods.jpg", "age": "27", "height": "5'5\"", "weight": "129"},
  marissa_alaniz: {"name": "Marissa Alaniz", "label": "Marissa Alaniz", "locationName": "Horror Haunted", "address": "1846 Shadowbrook Lane", "img": "imagine_images/horror_haunted.jpg", "age": "34", "height": "5'1\"", "weight": "124", "policeRecord": ["Practicing Certain Detestable Arts Called Witchcraft and Sorceries"]},
  thingum_bob: {"name": "Thingum Bob", "label": "Thingum Bob", "locationName": "Thingum Bob, Esq.", "address": "355 Barrister Lane", "img": "imagine_images/thingum_bob_esq.jpg", "age": "48", "height": "6'3\"", "knownAssociates": "", "weight": "210"},
  bonnie_abbott: {"name": "Bonnie Abbott", "label": "Bonnie Abbott", "locationName": "Whereabouts unknown", "age": "29", "height": "5'3\"", "weight": "121", "policeRecord": ["Underage possession and consumption of alcohol"], "knownAssociates": "Damian Hunter, Vivienne Vale, Chris Villeneuve-Esclapon", "img": "imagine_images/bonnie_abbot.jpg"},
  marie_imp: {"name": "Marie Villeneuve-Esclapon", "label": "Marie", "locationName": "Perverse Imp", "age": "36", "address": "", "img": "imagine_images/imp_marie.jpg", "genericResponse": "(Giggles but doesn't reply.)", "height": "5'2\"", "weight": "112", "policeRecord": ["Prostitution: Arrested. Charges dismissed due to insufficient evidence."]},
  chris_lore: {"name": "Chris Villeneuve-Esclapon", "label": "Chris", "locationName": "Volumes of Forgotten Lore", "age": "36", "address": "", "img": "imagine_images/chris_lore.jpg", "genericResponse": "I'm afraid I don't understand your query.", "height": "5'4\"", "weight": "133", "policeRecord": ["None"]},
  vincent_bop: {"name": "Vincent Mercer", "label": "Vincent Mercer", "locationName": "Bust of Pallas", "age": "49", "address": "", "img": "imagine_images/BOP_main.jpg", "genericResponse": "No clue, man. Ask something else.", "height": "6'0\"", "weight": "208", "policeRecord": ["Drug possession", "Public urination"]},
  nurse: {"name": "Jennifer Block", "label": "Nurse", "locationName": "St Arthelais Memorial Hospital", "height": "5'4\"", "weight": "140", "age": "53", "address": "325 Broad St", "policeRecord": ["None"], "img": "imagine_images/sIcfo.jpg", "genericResponse": ["I’m not following. Can you ask me a more specific question?", "Detective, I’m listening, but I’m not sure what you mean.", "You’ll have to narrow that down for me. The ward is busy."]},
  rtc: {"name": "Christy Tahl", "label": "Staff", "locationName": "RTC Urgent Care", "height": "5'3\"", "weight": "150", "age": "26", "address": "620 Lake Blvd", "policeRecord": ["None"], "img": "imagine_images/RTC.jpg", "genericResponse": "Can you rephrase that?"},
  aah: {"name": "Amber Shaw", "label": "Staff", "locationName": "Allantown Animal Hospital", "height": "5'6\"", "weight": "160", "age": "31", "address": "742 Downers St", "policeRecord": ["Drunk and Disorderly Conduct"], "img": "imagine_images/AAH.jpg", "genericResponse": "Can you rephrase that?"},
  inland: {"name": "Kathryn Moon", "label": "Staff", "locationName": "Inland Hope County Hospital", "height": "5'2\"", "weight": "115", "age": "41", "address": "498 Bleak Ave", "policeRecord": ["None"], "img": "imagine_images/inland.jpg", "genericResponse": "Can you rephrase that?"},
  casker: {"name": "James Casker", "label": "James Casker", "locationName": "908 Lilac Ln", "height": "6'2\"", "weight": "225", "age": "38", "address": "908 Lilac Ln", "policeRecord": ["None"], "img": "imagine_images/casker.jpg", "genericResponse": "Can I help you?"},
  polipo: {"name": "Cheryl Polipo", "label": "Cheryl", "locationName": "251 Oval Ct", "height": "5'7\"", "weight": "147", "age": "56", "address": "251 Oval Ct", "policeRecord": ["Drunk and Disorderly Conduct", "Disturbing the peace", "Assaulting an Officer", "Possession of Illegal Narcotics", "Multiple Parking Citations", "Failure to stop at a red light", "Refusing to perform a field sobriety test", "Obstructing a police officer", "Public Intoxication", "Indecent exposure", "Resisting arrest", "Driving with a suspended license", "Evading Police", "Operating an unlicensed still", "Driving While Intoxicated", "Boating While Intoxicated", "Flying While Intoxicated", "Operating a Golf Cart While Intoxicated", "Operating a Snowmobile While Intoxicated", "Operating Railroad Equipment While Intoxicated", "Riding a Horse While Intoxicated", "Open Container Violation", "Public urination", "Shoplifting"], "img": "imagine_images/polipo.jpg", "knownAssociates": "Damian Hunter", "genericResponse": "Wish I could be of more help, but Momma has some day drinking to do."},
  finesse: {"name": "Cheri Bay", "label": "Cheri", "locationName": "Finesse Jewelers", "height": "5'9\"", "weight": "139", "age": "42", "address": "128 Cliff Ave", "policeRecord": ["Diamond Smuggling"], "img": "imagine_images/finesse.jpg", "genericResponse": "I don’t know what you are asking."},
  eldorado: {"name": "Rizwan Holgate", "label": "Salesman", "locationName": "El Dorado", "height": "5'6\"", "weight": "161", "age": "34", "address": "242 Cliff Ave", "policeRecord": ["None"], "img": "imagine_images/eldorado.jpg", "genericResponse": {"template": "Sorry I can’t help with that. Can I interest you in {item}?", "selection": "random", "items": ["a 2lb gold locket", "a solid gold toothpick", "a gold-plated bottle opener", "a 5lb gold paperweight", "a gold-encrusted keychain", "a pure gold letter opener"]}},
  purple: {"name": "Damian Hunter", "label": "Damian Hunter", "locationName": "The Purple Curtain", "height": "5'10", "weight": "193", "age": "48", "address": "469 Grayson St", "policeRecord": ["Allowing prostitution on licensed premises", "Pimping", "Operating a house of prostitution", "Operating an illegal gambling establishment", "Possession with intent to distribute", "Possession of a prohibited weapon", "Zoning violations", "Tax fraud"], "img": "imagine_images/PC_main.jpg", "knownAssociates": "Poppy LaFleur, John Simian", "genericResponse": "I don't know what you are asking."},
  poppy: {"name": "Poppy LaFleur", "label": "Poppy LaFleur", "locationName": "8821 Hwhog Ave", "height": "5'3\"", "weight": "108", "age": "23", "address": "8821 Hwhog Ave", "policeRecord": ["Soliciting an officer"], "img": "imagine_images/poppy.jpg", "knownAssociates": "Damian Hunter", "genericResponse": "I don't know anything else."},
  medisur: {"name": "Leon Medina", "label": "Leon", "locationName": "MediSur+", "height": "5'8\"", "weight": "234", "age": "68", "address": "213 Bleak Ave", "policeRecord": ["Hunting whales from a moving vehicle"], "img": "imagine_images/medisur.jpg", "knownAssociates": "Howard Fine", "genericResponse": "Can you rephrase that?"},
  concealed: {"name": "John Simian", "label": "John Simian", "locationName": "ConSealed Storage", "height": "6'1\"", "weight": "219", "age": "43", "address": "3011 Taler Ln", "policeRecord": ["Assault with a deadly weapon", "Assault and battery", "Aggravated assault", "Petty Theft", "Auto Theft", "Grand Larceny", "Arson", "Breaking and Entering", "Unlawful alcohol sales to prisoners", "Numerous Parole Violations"], "img": "imagine_images/conceal.jpg", "knownAssociates": "Damian Hunter, \"Al\"", "genericResponse": "You got a warrant?"},
  hdlm: {"name": "Terrence Shackleford", "label": "Terrence", "locationName": "Hasty Divorce Legal and Moving", "height": "6'2\"", "weight": "198", "age": "37", "address": "7924 Rivertown Rd, Ste A", "policeRecord": ["None"], "img": "imagine_images/HDLM_main.jpg", "genericResponse": "Sorry, I can't help."},
  usherw: {"name": "Rod Usher", "label": "Rod", "locationName": "Usher West", "height": "6'6\"", "weight": "174", "age": "44", "address": "8854 Rivertown Rd", "policeRecord": ["None"], "img": "imagine_images/usherw.jpg", "genericResponse": "Like I just said. Check the Central or East branch."},
  ushere: {"name": "Maddy Usher", "label": "Maddy", "locationName": "Usher East", "height": "5'6\"", "weight": "147", "age": "44", "address": "9431 Main St", "policeRecord": ["None"], "img": "imagine_images/ushere.jpg", "genericResponse": "Hiya! How can I help?"},
  miller133: {"name": "Kate Shrub", "label": "Kate", "locationName": "133 Miller St", "height": "5'5\"", "weight": "133", "age": "46", "address": "133 Miller St", "policeRecord": ["None"], "img": "imagine_images/133_Kate.jpg", "genericResponse": "(shrugs)"},
  celeste_petomane: {"name": "Celeste Petomane", "label": "Celeste Petomane", "locationName": "My Chamber Door", "height": "5'7\"", "weight": "142", "age": "41", "address": "732 Virginia Ave", "policeRecord": ["None"], "knownAssociates": "None", "img": "imagine_images/my_chamber_door.jpg"},
  tom_williamson: {"name": "Tom Williamson", "label": "Tom Williamson", "locationName": "Allantown Tool & Supply", "age": "43", "height": "6'1\"", "weight": "231", "address": "3085 Foundry Avenue", "policeRecord": ["None"], "img": "imagine_images/allantown_tool_and_supply.jpg"},
  luigi_bastone: {"name": "Luigi Bastone", "label": "Luigi Bastone", "locationName": "Fortunato's", "age": "63", "height": "5'8\"", "weight": "184", "address": "418 Bellmont Avenue", "policeRecord": ["None"], "img": "imagine_images/fortunados.jpg"},
  alice_pena: {"name": "Alice Pena", "label": "Alice Pena", "locationName": "El Gato Negro", "address": "3227 Main St", "policeRecord": ["None"], "img": "imagine_images/el_gato_negro.jpg", "age": " 36", "height": "5'4\"", "weight": "151"},
  justin_tomlinson: {"name": "Justin Tomlinson", "label": "Justin Tomlinson", "locationName": "Pendulum BBQ Pit", "address": "845 Virginia Ave", "policeRecord": ["None"], "img": "imagine_images/pendulum_bbq_pit.jpg", "age": "63", "height": "5'9\"", "weight": "212"},
  joseph_chin: {"name": "Joseph Chin", "label": "Joseph Chin", "locationName": "The Gold Bug", "address": "1267 Crescent Street", "policeRecord": ["None"], "img": "imagine_images/the_gold_bug.jpg", "age": "44", "height": "5'10\"", "weight": "165"},
  sofie_bastone: {"name": "Sofie Bastone", "label": "Sofie Bastone", "locationName": "A Scythe of Thyme", "address": "845 Clover Lane", "img": "imagine_images/a_scythe_of_thyme.jpg", "age": "22", "height": "5'4\"", "weight": "119"},
  timothy_bubel: {"name": "Timothy Bubel", "label": "Timothy Bubel", "locationName": "Little Shitaly", "address": "1499 Marinara Lane", "img": "imagine_images/little-shitaly.jpg", "genericResponse": "(mumbles incoherently) tangelo flippin on my dingo... freebird is surfing on a jet plane... no one likes a shipyard in a day care...watch out I'm standing in my manwich", "age": "43", "height": "6'5", "weight": "310", "policeRecord": ["Racketeering", "Criminal Conspiracy", "Extortion", "Blackmail", "Criminal coercion", "Money laundering", "Tax Evasion", "Tax Fraud", "Load Sharking", "Wire Fraud", "Mail Fraud", "Bank fraud", "Insurance Fraud", "Counterfeiting", "Bribery", "Fish Fraud", "Bribing a Federal Judge", "Labor Racketeering", "Election Fraud", "Witness Tampering", "Jury Tampering", "Witness Intimidation", "Obstruction of Justice", "Smuggling", "Distribution of Stolen Goods"]},
  janine_brownstone: {"name": "Janine Brownstone (aka Myrna Moon)", "label": "Janine Brownstone", "locationName": "Applebaum's Neighborhood Grill & Bar", "address": "2305 Marketview Drive", "img": "imagine_images/janine_brownstone.jpg", "age": "73", "height": "5'4\"", "weight": "138", "knownAssociates": "Bob Brownstone", "policeRecord": ["Running an Illegal Bed and Breakfast"]},
  bob_brownstone: {"name": "Bob Brownstone", "label": "Bob Brownstone", "locationName": "Applebaum's Neighborhood Grill & Bar", "address": "2305 Marketview Drive", "img": "imagine_images/bob_brownstone.jpg", "age": "72", "height": "6'", "weight": "168", "knownAssociates": "Janine Brownstone"},
  sandra_hawk: {"name": "Sandra Hawk", "label": "Sandra Hawk", "locationName": "The Duc de L'Omelette", "address": "604 Morningstar Street", "img": "imagine_images/the_duc_de_lomelette.jpg", "age": "27", "height": "5'7\"", "weight": "135"},
  eloise_cheval: {"name": "Eloise Cheval", "label": "Eloise Cheval", "locationName": "Bon-Bon Café", "address": "930 Sugarloaf Avenue", "img": "imagine_images/bon_bon_cafe.jpg", "age": "33", "height": "5'8\"", "weight": "147"},
  amelia_b_delia: {"name": "Amelia B. Delia", "label": "Cashier", "locationName": "Birds of Yore Fried Chicken", "address": "1860 Drumstick Drive", "img": "imagine_images/birds_of_yore_fried_chicken.jpg", "age": "17", "height": "5'2\"", "weight": "115"},
  thom_britton: {"name": "Thom Britton", "label": "Cashier", "locationName": "Poe-Boys Sandwiches", "age": "33", "height": "6'1\"", "weight": "176", "address": "1325 Deli Street", "policeRecord": ["fire eating without a permit"], "img": "imagine_images/poe_boys_sandwiches.jpg"},
  jordie_greenblatt: {"name": "Jordie Greenblatt", "label": "Jordie Greenblatt", "locationName": "The Cask of Amontilladough", "address": "875 Baker Street", "img": "imagine_images/the_cask_of_amontilladough.jpg", "age": "38", "height": "5'4\"", "weight": "132"},
  joey_vecchio: {"name": "Joey Vecchio", "label": "Joey Vecchio", "locationName": "Edgar Allan Cuppa Joe", "address": "1155 Brewster Lane", "img": "imagine_images/edgar_allan_cuppa_joe.jpg", "age": "66", "height": "5'10\"", "weight": "158", "policeRecord": ["Possession of marijuana"]},
  lacy_mcgraw: {"name": "Lacy McGraw", "label": "Lacy McGraw", "locationName": "Edgar Allan Do-nuts", "address": "1435 Glazed Avenue", "img": "imagine_images/edgar_allan_do_nuts.jpg", "age": "83", "height": "4'11\"", "weight": "115", "policeRecord": ["Pimping", "Running a brothel"]},
  ardis_gordon: {"name": "Ardis Gordon", "label": "Ardis Gordon", "locationName": "Gilead's", "address": "1634 Quill Street", "img": "imagine_images/gileads.jpg", "age": "29", "height": "5'10\"", "weight": "133"},
  haley_bartholow: {"name": "Haley Bartholow", "label": "Haley Bartholow", "locationName": "The Power of Words", "address": "529 Fletcher Avenue", "img": "imagine_images/the_power_of_words.jpg", "age": "42", "height": "5'", "weight": "122"},
  chaz_chesterton: {"name": "Chaz Chesterton", "label": "Chaz Chesterton", "locationName": "The Raven's Nest", "address": "312 Scholar Street", "img": "imagine_images/the_ravens_nest.jpg", "age": "28", "height": "6'1\"", "weight": "196", "policeRecord": ["Public intoxication", "Public urination", "Public Intoxication", "Drunk and Disorderly Conduct", "Unpaid parking tickets"]},
  candice_graham: {"name": "Candice Graham", "label": "Candice Graham", "locationName": "Lenore's", "address": "714 Briar Street", "img": "imagine_images/lenores.jpg", "age": "58", "height": "5'5\"", "weight": "161", "policeRecord": ["Disorderly conduct", "Furnishing Alcohol to a Minor"]},
  alice_carroll: {"name": "Alice Carroll", "label": "Alice Carroll", "locationName": "Spirits of the Dead", "address": "1826 Holloway Road", "img": "imagine_images/spirits_of_the_dead.jpg", "age": "33", "height": "5'9\"", "weight": "141"},
  hillari_paulk: {"name": "Hillari Paulk", "label": "Hillari Paulk", "locationName": "Radiant Maiden", "address": "905 Bellflower Boulevard", "img": "imagine_images/radiant_maiden.jpg", "age": "47", "height": "5'2\"", "weight": "139", "policeRecord": ["Ice Skating while intoxicated", "Aggravated Assault with a Deadly Weapon (Ice Skate)", "Keeping Animals in Excess of Permitted Limits", "Multiple Speeding tickets"], "knownAssociates": "Thingum Bob"},
  constantine_malahias: {"name": "Constantine Malahias", "label": "Constantine Malahias", "locationName": "Thou Art a Man", "address": "1142 Mercer Street", "img": "imagine_images/thou_art_a_man.jpg", "age": "32", "height": "5'8\"", "weight": "161", "knownAssociates": "Christopher Merlino"},
  callie_coe: {"name": "Callie Coe", "label": "Callie Coe", "locationName": "Ligeia's", "address": "671 Waverly Avenue", "img": "imagine_images/ligeias.jpg", "age": "23", "height": "5'2\"", "weight": "119"},
  mrs_geier: {"name": "Eunice Geier", "label": "Eunice Geier", "locationName": "The Geiers", "age": "81", "height": "5'4\"", "weight": "139", "address": "5694 Tikton Way", "policeRecord": ["Possession of marijuana"], "img": "imagine_images/geier_home.jpg"},
  johnny_rocko: {"name": "Johnny Rocko", "label": "Johnny Rocko", "locationName": "The Came-Alot", "age": "48", "height": "5'11\"", "weight": "287", "address": "823 3rd St", "policeRecord": ["Assault", "Assault and Battery"], "img": "imagine_images/the_came_alot.jpg"},
  vivienne_vale: {"name": "Vivienne Vale", "label": "Vivienne Vale", "locationName": "Flirt and Flutter", "age": "46", "height": "5'9\"", "weight": "142", "address": "977 3rd St", "policeRecord": ["Running a brothel"], "img": "imagine_images/flirt_and_flutter.jpg"},
  rusty_houston: {"name": "Rusty Houston", "label": "Rusty Houston", "locationName": "Oblong Box Hardware", "age": "72", "height": "5'7\"", "weight": "149", "address": "1780 Carpenter Street", "img": "imagine_images/oblong_box_hardware.jpg", "policeRecord": ["None"]},
  epolipo: {"name": "Eric Polipo", "label": "Dr. Eric Polipo", "locationName": "", "height": "5'11\"", "weight": "198", "age": "47", "address": "", "policeRecord": ["None"], "img": "imagine_images/epolipo.jpg"}
};

// city database and address records
const locations = [
  { name: "Al's Discount Books", address: "1038 Goode Rd", interactionType: "dead-end", type: "Bookstore", keywords: "books bookstore al's als discount", desc: "Discount bookstore.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_books.jpg" },
  { name: "Al's Discount Car Rental", address: "937 Circle Way", interactionType: "dead-end", type: "Car Rental", keywords: "car rental cars al's als discount", desc: "Discount car rental.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_car_rental.jpg" },
  { name: "Al's Discount Clinic", address: "451 Staver St", interactionType: "dead-end", type: "Hospital/Clinic", keywords: "clinic hospital medical al's als discount", desc: "Discount clinic.", visitMessage: "Looks closed." , img: "imagine_images/ADC.jpg" },
  { name: "Al's Discount Dive Bar", address: "449 Staver St", interactionType: "dead-end", type: "Bar/clubs", keywords: "bar dive bar clubs al's als discount", desc: "Discount dive bar.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_dive_bar.jpg" },
  { name: "Al's Discount Eatery", address: "770 86th St", interactionType: "dead-end", type: "Restaurant", keywords: "restaurant eatery food al's als discount", desc: "Discount restaurant.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_eatery.jpg" },
  { name: "Al's Discount Grocery", address: "817 20th St", interactionType: "dead-end", type: "Grocery", keywords: "grocery grocer store al's als discount", desc: "Discount grocery.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_grocery.jpg" },
  { name: "Al's Discount House Rental", address: "193 Lily Rd", interactionType: "dead-end", type: "Home rental", keywords: "home rental house rental al's als discount", desc: "Discount house rental.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_house_rental.jpg" },
  { name: "Al's Discount Lingerie", address: "3105 Raggedy Ln", interactionType: "dead-end", type: "Clothing", keywords: "clothing lingerie al's als discount", desc: "Discount lingerie.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_lingerie.jpg" },
  { name: "Al's Discount Medical Supply", address: "349 Ethos Ave", interactionType: "dead-end", type: "Medical Supplies", keywords: "medical supplies surplus hospital al's als discount", desc: "Discount medical supplies.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_medical_supply.jpg" },
  { name: "Al's Discount Movers", address: "629 Bleak Ave", interactionType: "dead-end", type: "Moving Company", keywords: "moving movers al's als discount", desc: "Discount movers.", visitMessage: "Looks closed." , img: "imagine_images/ADM_main.jpg" },
  { name: "Al's Discount Senior Care", address: "527 3rd St", interactionType: "dead-end", type: "Nursing Home", keywords: "nursing home senior care al's als discount", desc: "Discount senior care.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_senior_care.jpg" },
  { name: "Al's Discount Strippers", address: "533 3rd St", interactionType: "dead-end", type: "Gentleman's Club", keywords: "strippers strip club gentlemen's club gentlemans club al's als discount", desc: "Discount gentlemen's club.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_strippers.jpg" },
  { name: "Al's Discount Toys", address: "531 3rd St", interactionType: "dead-end", type: "Adult Store", keywords: "toys adult store al's als discount", desc: "Discount adult store.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_toys.jpg" },
  { name: "Al's Discount Plumbing", address: "5034 Styx Rd", interactionType: "dead-end", type: "Plumber", keywords: "plumber plumbing al's als discount", desc: "Discount plumbing.", visitMessage: "Looks closed.", img: "imagine_images/als_discount_plumbing.jpg" },
  { name: "Al's Discount Jewelry", address: "695 Cliff Ave", interactionType: "dead-end", type: "Jeweler", keywords: "jewelry jewels jeweler al's als discount", desc: "For those with no taste.", visitMessage: "Looks closed." , img: "imagine_images/ADJ.jpg" },
  { name: "Al's Discount Storage Facility", shortName: "Al's Discount Storage", address: "2352 Taler Ln", interactionType: "dead-end", type: "Storage locker", keywords: "storage unit facility al's als discount", desc: "Discount storage.", visitMessage: "Looks closed." , img: "imagine_images/al_storage.jpg" },
  { name: "Allantown Animal Hospital", address: "742 Downers St", proprietor: "aah", generalDialogue: "aah", img: "imagine_images/AAH.jpg", interactionType: "dialogue", type: "Hospital/Clinic", keywords: "vet veterinary animal hospital clinic", desc: "Veterinary hospital." },
  { name: "Bust of Pallas", address: "1052 3rd St", interactionType: "dialogue", type: "Bar/clubs", keywords: "bar clubs gastropub restaurant food drinks fine dining upscale vincent mercer v", desc: "Upscale gastropub.", proprietor: "vincent_bop", generalDialogue: "vincent_bop", img: "imagine_images/BOP_main.jpg" },
  { name: "ConSealed Secure Storage", shortName: "ConSealed", address: "3011 Taler Ln", interactionType: "dialogue", type: "Storage locker", keywords: "storage unit secure", desc: "Secure storage facility." },
  { name: "El Dorado", address: "242 Cliff Ave", interactionType: "dialogue", type: "Jeweler", keywords: "jeweler jewelry jewels gems", desc: "We are mad for gold" },
  { name: "El Gato Negro", address: "3227 Main St", proprietor: "alice_pena", generalDialogue: "alice_pena", interactionType: "dialogue", type: "Restaurant", keywords: "restaurant food", desc: "Restaurant.", img: "imagine_images/el_gato_negro.jpg" },
  { name: "Finesse Jewelers", address: "128 Cliff Ave", interactionType: "dialogue", type: "Jeweler", keywords: "jeweler jewelry jewels", desc: "Only the best" },
  { name: "Flirt and Flutter", address: "977 3rd St", proprietor: "vivienne_vale", generalDialogue: "977 3rd St", interactionType: "dialogue", type: "Gentleman's Club", keywords: "strip club gentlemen's club gentlemans club", desc: "Gentlemen's club.", img: "imagine_images/flirt_and_flutter.jpg" },
  { name: "Half Foods", address: "4520 Main St", proprietor: "emma_k_wood", generalDialogue: "emma_k_wood", interactionType: "dialogue", type: "Grocery", keywords: "grocery grocer store", desc: "Grocery store.", img: "imagine_images/half_foods.jpg" },
  { name: "Hasty Divorce Legal and Moving", shortName: "Hasty Divorce", address: "7924 Rivertown Rd, Ste A", interactionType: "dialogue", type: "Moving Company", keywords: "moving movers legal divorce", desc: "Moving company." },
  { name: "Hasty Divorce Legal and Moving", address: "7924 Rivertown Rd, Ste B", proprietor: "hdlm", generalDialogue: "hdlm", interactionType: "dialogue", type: "Legal", keywords: "legal lawyer attorney divorce", desc: "Legal services.", img: "imagine_images/HDLM_main.jpg" },
  { name: "Haulin Ass", address: "4911 Lilliput St", interactionType: "dead-end", type: "Moving Company", keywords: "moving movers", desc: "Moving company." , img: "imagine_images/HAM_main.jpg" , visitMessage: "No one is here. The place looks closed and abandoned." },
  { name: "Horror Haunted", address: "1846 Shadowbrook Lane", proprietor: "marissa_alaniz", generalDialogue: "marissa_alaniz", interactionType: "dialogue", type: "Metaphysical/Occult Shop", keywords: "metaphysical occult shop horror haunted", desc: "Metaphysical and occult shop.", img: "imagine_images/horror_haunted.jpg" },

  { name: "Inland Hope", address: "498 Bleak Ave", proprietor: "inland", generalDialogue: "inland", img: "imagine_images/inland.jpg", interactionType: "dialogue", type: "Hospital/Clinic", keywords: "hospital clinic medical", desc: "Community hospital." },
  { name: "MediSur+", address: "213 Bleak Ave", interactionType: "dialogue", type: "Medical Supplies", keywords: "medical supplies surplus", desc: "Medical surplus supplier." },
  { name: "My Chamber Door", address: "732 Virginia Ave", proprietor: "celeste_petomane", interactionType: "dialogue", type: "Clothing", keywords: "clothing", desc: "Clothing store.", img: "imagine_images/my_chamber_door.jpg" },
  { name: "Pendulum BBQ Pit", shortName: "Pendulum BBQ", address: "845 Virginia Ave", proprietor: "justin_tomlinson", generalDialogue: "justin_tomlinson", interactionType: "dialogue", type: "Restaurant", keywords: "restaurant bbq food", desc: "BBQ restaurant.", img: "imagine_images/pendulum_bbq_pit.jpg" },
  { name: "Perverse Imp", address: "908 3rd St", interactionType: "dialogue", type: "Adult Store", keywords: "adult store toys sexual wellness boutique private consultation marie villeneuve esclapon", desc: "Upscale intimate boutique.", proprietor: "marie_imp", generalDialogue: "marie_imp", img: "imagine_images/imp_marie.jpg" },
  { name: "Plutonian Shore", address: "154 Ethos Ave", interactionType: "dialogue", type: "Nursing Home", keywords: "nursing home senior care", desc: "Nursing home.", img: "imagine_images/plutonian_shore.jpg" },
  { name: "Purple Curtain", address: "469 Grayson St", interactionType: "dialogue", type: "Gentleman's Club", keywords: "strip club gentlemen's club gentlemans club purple", desc: "Gentlemen's club." },
  { name: "RTC Urgent Care", address: "620 Lake Blvd", proprietor: "rtc", generalDialogue: "rtc", img: "imagine_images/RTC.jpg", interactionType: "dialogue", type: "Hospital/Clinic", keywords: "clinic urgent care hospital medical", desc: "Urgent care clinic." },
  { name: "Sherlock Homes", address: "", type: "Website", keywords: "home rental airbnb", desc: "Online home rental" },
  { name: "St Arthelais Memorial Hospital", shortName: "St Arthelais", address: "3285 Broad St", interactionType: "dialogue", type: "Hospital/Clinic", keywords: "hospital medical transplant broad", desc: "Community Hospital" },
  { name: "Stock and Store", address: "704 Keye Ln", interactionType: "dialogue", type: "Grocery", keywords: "grocery grocer store", desc: "Grocery store." },
  { name: "The Came-Alot", address: "823 3rd St", proprietor: "johnny_rocko", generalDialogue: "823 3rd St", interactionType: "dialogue", type: "Gentleman's Club", keywords: "strip club gentlemen's club gentlemans club", desc: "Gentlemen's club.", img: "imagine_images/the_came_alot.jpg" },
  { name: "Usher twins Home Moving (central)", shortName: "Usher Central", address: "5412 Lilliput St", interactionType: "dead-end", type: "Moving Company", keywords: "moving movers usher", desc: "Usher Moving — Central." , img: "imagine_images/usher_central.jpg" , visitMessage: "No one is here. The place looks closed and abandoned." },
  { name: "Usher twins Home Moving (east)", shortName: "Usher East", address: "9431 Main St.", interactionType: "dialogue", type: "Moving Company", keywords: "moving movers usher", desc: "Usher Moving — East." },
  { name: "Usher twins Home Moving (west)", shortName: "Usher West", address: "8854 Rivertown Rd", interactionType: "dialogue", type: "Moving Company", keywords: "moving movers usher", desc: "Usher Moving — West." },
  { name: "Usher Twins Home Moving", address: "", type: "Website", keywords: "usher twins moving movers", desc: "Usher Twins moving company" },
  { name: "Velvet Sinking", address: "385 Adler Ln", proprietor: "russell_haines", generalDialogue: "russell_haines", interactionType: "dialogue", type: "Plumber", keywords: "plumber plumbing", desc: "Plumber.", img: "imagine_images/velvet_sinking.jpg" },
  { name: "Volumes of Forgotten Lore", address: "741 Virginia Ave", interactionType: "dialogue", type: "Bookstore", keywords: "books bookstore rare books manuscripts used books first editions chris villeneuve esclapon", desc: "Rare bookstore.", proprietor: "chris_lore", generalDialogue: "chris_lore", img: "imagine_images/chris_lore.jpg" },
  { name: "Wheel Borrow", address: "5817 Broad St", proprietor: "kevin_dombrowski", generalDialogue: "kevin_dombrowski", interactionType: "dialogue", type: "Car Rental", keywords: "car rental cars", desc: "Car rental.", img: "imagine_images/wheel_borrow.jpg" },
  { name: "Homes by Horror Haunted", address: "", type: "Website", keywords: "realtor real estate homes horror haunted", desc: "Online real estate" },
  { name: "Flight Tracker", address: "", type: "Website", keywords: "flight tracker airline flight", desc: "Track flights" },
  { name: "SoundCloud", address: "", type: "Website", keywords: "soundcloud music", desc: "Music streaming" },
  { name: "Mac and the Guffins", address: "", type: "Website", keywords: "mac guffin guffins band music", desc: "Band" },
  { name: "Bank of Allantown", address: "", type: "Bank", keywords: "bank allantown boa account", desc: "Local bank" },
  { name: "Bank of Allantown — Oak", shortName: "BOA Oak", address: "1847 Oak St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Pine", shortName: "BOA Pine", address: "392 Pine Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Maple", shortName: "BOA Maple", address: "2106 Maple Ave", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Cedar", shortName: "BOA Cedar", address: "748 Cedar Ln", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Elm", shortName: "BOA Elm", address: "1532 Elm St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Birch", shortName: "BOA Birch", address: "421 Birch Way", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Willow", shortName: "BOA Willow", address: "3091 Willow Dr", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Ash", shortName: "BOA Ash", address: "867 Ash Ct", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Spruce", shortName: "BOA Spruce", address: "2244 Spruce Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Poplar", shortName: "BOA Poplar", address: "115 Poplar St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Hickory", shortName: "BOA Hickory", address: "1789 Hickory Ln", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Walnut", shortName: "BOA Walnut", address: "603 Walnut Ave", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Chestnut", shortName: "BOA Chestnut", address: "2905 Chestnut Dr", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Sycamore", shortName: "BOA Sycamore", address: "142 Sycamore Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Magnolia", shortName: "BOA Magnolia", address: "881 Magnolia St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Cypress", shortName: "BOA Cypress", address: "3347 Cypress Way", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Dogwood", shortName: "BOA Dogwood", address: "519 Dogwood Ct", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Redwood", shortName: "BOA Redwood", address: "2068 Redwood Ln", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Sequoia", shortName: "BOA Sequoia", address: "73 Sequoia Ave", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Hemlock", shortName: "BOA Hemlock", address: "1455 Hemlock Dr", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Fir", shortName: "BOA Fir", address: "982 Fir St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Juniper", shortName: "BOA Juniper", address: "2611 Juniper Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Alder", shortName: "BOA Alder", address: "337 Alder Way", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Beech", shortName: "BOA Beech", address: "1890 Beech Ln", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Linden", shortName: "BOA Linden", address: "654 Linden Ave", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Rowan", shortName: "BOA Rowan", address: "2723 Rowan St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Hawthorn", shortName: "BOA Hawthorn", address: "108 Hawthorn Dr", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Laurel", shortName: "BOA Laurel", address: "1567 Laurel Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Holly", shortName: "BOA Holly", address: "429 Holly Ct", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Ivy", shortName: "BOA Ivy", address: "3002 Ivy Way", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Fern", shortName: "BOA Fern", address: "776 Fern Ln", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Clover", shortName: "BOA Clover", address: "2134 Clover Ave", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Sage", shortName: "BOA Sage", address: "58 Sage St", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Basil", shortName: "BOA Basil", address: "1678 Basil Dr", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Thyme", shortName: "BOA Thyme", address: "943 Thyme Rd", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Bank of Allantown — Mint", shortName: "BOA Mint", address: "2456 Mint Way", interactionType: "dead-end", type: "Bank", keywords: "bank allantown boa", desc: "It's an ATM. You should check online.", visitMessage: "It's an ATM. You should check online.", deadEnd: true, img: "imagine_images/BOA_ATM.jpg" },
  { name: "Al's Discount Bank", address: "631 Bleak Ave", interactionType: "dead-end", type: "Bank", keywords: "al's als discount bank", desc: "Discount banking", visitMessage: "Looks closed.", img: "imagine_images/als_discount_bank.jpg" },
  { name: "Summit Bank", address: "142 Chestnut Ln", interactionType: "dead-end", type: "Bank", keywords: "summit bank", desc: "Summit Bank — We are now online only!!!" , img: "imagine_images/summit.jpg" , visitMessage: "We are now online only!!!" },
  // Approved Allantown expansion locations. Full name for database, shortName for map.
  { name: "Fortunato's", address: "418 Bellmont Avenue", proprietor: "luigi_bastone", generalDialogue: "418 Bellmont Avenue", interactionType: "dialogue", type: "Restaurant", keywords: "fortunato s restaurant", desc: "Restaurant.", img: "imagine_images/fortunados.jpg" },
  { name: "The Gold Bug", address: "1267 Crescent Street", proprietor: "joseph_chin", generalDialogue: "joseph_chin", interactionType: "dialogue", type: "Restaurant", keywords: "the gold bug restaurant", desc: "Restaurant.", img: "imagine_images/the_gold_bug.jpg" },
  { name: "A Scythe of Thyme", address: "845 Clover Lane", proprietor: "sofie_bastone", generalDialogue: "sofie_bastone", interactionType: "dialogue", type: "Restaurant", keywords: "a scythe of thyme restaurant", desc: "Restaurant.", img: "imagine_images/a_scythe_of_thyme.jpg" },
  { name: "Little Shitaly", address: "1499 Marinara Lane", proprietor: "timothy_bubel", generalDialogue: "timothy_bubel", interactionType: "dialogue", type: "Restaurant", keywords: "little shitaly restaurant italian food pizza timothy bubel", desc: "Restaurant.", img: "imagine_images/little-shitaly.jpg" },
  { name: "Applebaum's Neighborhood Grill & Bar", shortName: "Applebaum's", address: "2305 Marketview Drive", proprietor: "janine_bob_brownstone", generalDialogue: "janine_bob_brownstone", interactionType: "dialogue", type: "Restaurant", keywords: "applebaum s neighborhood grill bar restaurant", desc: "Restaurant.", img: "imagine_images/applebaums_neighborhood_grill_and_bar.jpg" },
  { name: "The Raven's Nest", proprietor: "chaz_chesterton", generalDialogue: "chaz_chesterton", address: "312 Scholar Street", interactionType: "dialogue", type: "Bar/clubs", keywords: "the raven s nest bar clubs", desc: "Bar/clubs.", img: "imagine_images/the_ravens_nest.jpg" },
  { name: "Lenore's", proprietor: "candice_graham", generalDialogue: "candice_graham", address: "714 Briar Street", interactionType: "dialogue", type: "Bar/clubs", keywords: "lenore s bar clubs", desc: "Bar/clubs.", img: "imagine_images/lenores.jpg" },
  { name: "Spirits of the Dead", proprietor: "alice_carroll", generalDialogue: "alice_carroll", address: "1826 Holloway Road", interactionType: "dialogue", type: "Bar/clubs", keywords: "spirits of the dead bar clubs", desc: "Bar/clubs.", img: "imagine_images/spirits_of_the_dead.jpg" },
  { name: "The Power of Words", address: "529 Fletcher Avenue", proprietor: "haley_bartholow", generalDialogue: "haley_bartholow", interactionType: "dialogue", type: "Bookstore", keywords: "the power of words bookstore", desc: "Bookstore.", img: "imagine_images/the_power_of_words.jpg" },
  { name: "Gilead's", address: "1634 Quill Street", proprietor: "ardis_gordon", generalDialogue: "ardis_gordon", interactionType: "dialogue", type: "Bookstore", keywords: "gilead s bookstore", desc: "Bookstore.", img: "imagine_images/gileads.jpg" },
  { name: "Radiant Maiden", proprietor: "hillari_paulk", generalDialogue: "hillari_paulk", address: "905 Bellflower Boulevard", interactionType: "dialogue", type: "Clothing", keywords: "radiant maiden clothing", desc: "Clothing.", img: "imagine_images/radiant_maiden.jpg" },
  { name: "Thou Art a Man", proprietor: "constantine_malahias", generalDialogue: "constantine_malahias", address: "1142 Mercer Street", interactionType: "dialogue", type: "Clothing", keywords: "thou art a man clothing", desc: "Clothing.", img: "imagine_images/thou_art_a_man.jpg" },
  { name: "Ligeia's", proprietor: "callie_coe", generalDialogue: "callie_coe", address: "671 Waverly Avenue", interactionType: "dialogue", type: "Clothing", keywords: "ligeia s clothing", desc: "Clothing.", img: "imagine_images/ligeias.jpg" },
  { name: "Allantown Plumbing & Heating", shortName: "Allantown Plumbing", address: "2840 Cooper Road", proprietor: "frank_dobson", generalDialogue: "frank_dobson", interactionType: "dialogue", type: "Plumber", keywords: "allantown plumbing heating plumber", desc: "Plumber.", img: "imagine_images/allantown_plumbing_and_heating.jpg" },
  { name: "Thingum Bob, Esq.", address: "355 Barrister Lane", proprietor: "thingum_bob", generalDialogue: "thingum_bob", interactionType: "dialogue", type: "Legal", keywords: "thingum bob esq legal", desc: "Legal.", img: "imagine_images/thingum_bob_esq.jpg" },
  { name: "Landor's Cottage", address: "86 Orchard Way", proprietor: "margaret_whitcomb", generalDialogue: "margaret_whitcomb", interactionType: "dialogue", type: "Hotel/Motel", keywords: "landor s cottage hotel motel", desc: "Hotel/Motel.", img: "imagine_images/landors_cottage.jpg" },
  { name: "Motel 9", address: "4720 Turnpike Drive", proprietor: "travis_puckett", generalDialogue: "travis_puckett", interactionType: "dialogue", type: "Hotel/Motel", keywords: "motel 9 hotel", desc: "Hotel/Motel.", img: "imagine_images/motel_9.jpg" },
  { name: "Dream Within a Dream", address: "1590 Moonstone Avenue", proprietor: "sebastian_dupre", generalDialogue: "sebastian_dupre", interactionType: "dialogue", type: "Hotel/Motel", keywords: "dream within a hotel motel", desc: "Hotel/Motel.", img: "imagine_images/dream_within_a_dream.jpg" },
  { name: "Hull Station 1", address: "2045 Pioneer Road", proprietor: "ronnie_walsh", generalDialogue: "ronnie_walsh", interactionType: "dialogue", type: "Gas Station", keywords: "hull station 1 gas", desc: "Gas Station.", img: "imagine_images/hull_station_1.jpg" },
  { name: "Hull Station 2", address: "3610 Eastgate Boulevard", proprietor: "amber_leighton", generalDialogue: "amber_leighton", interactionType: "dialogue", type: "Gas Station", keywords: "hull station 2 gas", desc: "Gas Station.", img: "imagine_images/hull_station_2.jpg" },
  { name: "Hull Station 3", address: "5980 Junction Road", proprietor: "curtis_boone", generalDialogue: "curtis_boone", interactionType: "dialogue", type: "Gas Station", keywords: "hull station 3 gas", desc: "Gas Station.", img: "imagine_images/hull_station_3.jpg" },
  { name: "Dying Ember Fuel Co.", address: "2750 Ashford Street", proprietor: "arneet_singh", generalDialogue: "arneet_singh", interactionType: "dialogue", type: "Gas Station", keywords: "dying ember fuel co gas station", desc: "Gas Station.", img: "imagine_images/dying_ember_fuel_co.jpg" },
  { name: "Dr. Tarr's Pharmacy", address: "1385 Hawthorne Avenue", proprietor: "johnathan_tarr", generalDialogue: "johnathan_tarr", interactionType: "dialogue", type: "Pharmacy", keywords: "dr tarr s pharmacy", desc: "Pharmacy.", img: "imagine_images/dr_tarrs_pharmacy.jpg" },
  { name: "The Apothecary", address: "426 Marigold Street", proprietor: "andie_acuna", generalDialogue: "andie_acuna", interactionType: "dialogue", type: "Pharmacy", keywords: "the apothecary pharmacy", desc: "Pharmacy.", img: "imagine_images/the_apothecary.jpg" },
  { name: "Allantown Drug", address: "2190 Winslow Road", proprietor: "gordon_westfield", generalDialogue: "gordon_westfield", interactionType: "dialogue", type: "Pharmacy", keywords: "allantown drug pharmacy", desc: "Pharmacy.", img: "imagine_images/allantown_drug.jpg" },
  { name: "Oblong Box Hardware", address: "1780 Carpenter Street", proprietor: "rusty_houston", generalDialogue: "1780 Carpenter Street", interactionType: "dialogue", type: "Hardware", keywords: "oblong box hardware tool", desc: "Hardware.", img: "imagine_images/oblong_box_hardware.jpg" },
  { name: "Allantown Tool & Supply", address: "3085 Foundry Avenue", proprietor: "tom_williamson", generalDialogue: "3085 Foundry Avenue", interactionType: "dialogue", type: "Hardware", keywords: "allantown tool supply hardware", desc: "Hardware.", img: "imagine_images/allantown_tool_and_supply.jpg" },
  { name: "A Pocket Full of Poe-sy", address: "793 Primrose Lane", proprietor: "flora_delacote", generalDialogue: "flora_delacote", interactionType: "dialogue", type: "Florist", keywords: "a pocket full of poe sy florist", desc: "Florist.", img: "imagine_images/a_pocket_full_of_poe_sy.jpg" },
  { name: "The Landscape Garden", address: "1460 Greenfield Road", proprietor: "laurel_blevins", generalDialogue: "laurel_blevins", interactionType: "dialogue", type: "Florist", keywords: "the landscape garden florist", desc: "Florist.", img: "imagine_images/the_landscape_garden.jpg" },
  { name: "Von Kempelen's Gold Exchange", address: "995 Goldsmith Street", proprietor: "johann_von_kemplen", generalDialogue: "johann_von_kemplen", interactionType: "dialogue", type: "Pawn Shop", keywords: "von kempelen s gold exchange pawn shop", desc: "Pawn Shop.", img: "imagine_images/von_kempelens_gold_exchange.jpg" },
  { name: "Allantown Auto Repair", address: "3280 Mechanic Street", proprietor: "miguel_serrano", generalDialogue: "miguel_serrano", interactionType: "dialogue", type: "Auto Repair", keywords: "allantown auto repair", desc: "Auto Repair.", img: "imagine_images/allantown_auto_repair.jpg" },
  { name: "Sphinx Automotive", address: "4015 Motorway Drive", proprietor: "rudy_markham", generalDialogue: "rudy_markham", interactionType: "dialogue", type: "Auto Repair", keywords: "sphinx automotive auto repair", desc: "Auto Repair.", img: "imagine_images/sphinx_automotive.jpg" },
  { name: "Surcease of Sorrow", address: "210 Tranquility Lane", proprietor: "ernest_bellamy", generalDialogue: "ernest_bellamy", interactionType: "dialogue", type: "Funeral Home", keywords: "surcease of sorrow funeral home", desc: "Funeral Home.", img: "imagine_images/surcease_of_sorrow.jpg" },
  { name: "A Decided Loss", address: "1765 Mourning Dove Road", proprietor: "vivian_graves", generalDialogue: "vivian_graves", interactionType: "dialogue", type: "Funeral Home", keywords: "a decided loss funeral home", desc: "Funeral Home.", img: "imagine_images/a_decided_loss.jpg" },
  { name: "Allantown Laundromat", address: "1250 Cottonwood Street", proprietor: "darlene_fitch", generalDialogue: "darlene_fitch", interactionType: "dialogue", type: "Laundromat", keywords: "allantown laundromat", desc: "Laundromat.", img: "imagine_images/allantown_laundromat.jpg" },
  { name: "Wash-o-mat", address: "2375 Sudbury Avenue", proprietor: "leonard_yoon", generalDialogue: "leonard_yoon", interactionType: "dialogue", type: "Laundromat", keywords: "wash o mat laundromat", desc: "Laundromat.", img: "imagine_images/wash_o_mat.jpg" },
  { name: "The Duc de L'Omelette", address: "604 Morningstar Street", proprietor: "sandra_hawk", generalDialogue: "sandra_hawk", interactionType: "dialogue", type: "Restaurant", keywords: "the duc de l omelette restaurant", desc: "Restaurant.", img: "imagine_images/the_duc_de_lomelette.jpg" },
  { name: "Bon-Bon Café", address: "930 Sugarloaf Avenue", proprietor: "eloise_cheval", generalDialogue: "eloise_cheval", interactionType: "dialogue", type: "Coffee Shop", keywords: "bon café coffee shop", desc: "Coffee Shop.", img: "imagine_images/bon_bon_cafe.jpg" },
  { name: "Edgar Allan Cuppa Joe", address: "1155 Brewster Lane", proprietor: "joey_vecchio", generalDialogue: "joey_vecchio", interactionType: "dialogue", type: "Coffee Shop", keywords: "edgar allan cuppa joe coffee shop", desc: "Coffee Shop.", img: "imagine_images/edgar_allan_cuppa_joe.jpg" },
  { name: "The Purloined Letter", address: "440 Pressman Street", interactionType: "dialogue", type: "Newspaper", keywords: "the purloined letter newspaper", desc: "Newspaper.", img: "imagine_images/the_purloined_letter.jpg" },
  { name: "Allantown Public Library", address: "625 Reading Avenue", interactionType: "dialogue", type: "Library", keywords: "allantown public library", desc: "Library.", img: "imagine_images/allantown_public_library.jpg" },
  { name: "Allantown Post Office", address: "1120 Courier Street", interactionType: "dialogue", type: "Post Office", keywords: "allantown post office", desc: "Post Office.", img: "imagine_images/allantown_post_office.jpg" },
  { name: "AMA: Allantown Museum of Art", shortName: "AMA", address: "815 Gallery Boulevard", interactionType: "dialogue", type: "Museum", keywords: "ama allantown museum of art", desc: "Museum.", img: "imagine_images/ama_allantown_museum_of_art.jpg" },
  { name: "Allantown Municipal Building", shortName: "Municipal Building", address: "100 Civic Plaza", interactionType: "dialogue", type: "Government", keywords: "allantown municipal building government", desc: "Government.", img: "imagine_images/allantown_municipal_building.jpg" },
  { name: "Allantown Courthouse", address: "220 Justice Avenue", interactionType: "dialogue", type: "Courthouse", keywords: "allantown courthouse", desc: "Courthouse.", img: "imagine_images/allantown_courthouse.jpg" },
  { name: "Allantown Town Square", address: "1 Commons Square", interactionType: "dialogue", type: "Public Square", keywords: "allantown town square public", desc: "Public Square.", img: "imagine_images/allantown_town_square.jpg" },
  { name: "Allantown Elementary", address: "1480 Schoolhouse Road", interactionType: "dialogue", type: "School", keywords: "allantown elementary school", desc: "School.", img: "imagine_images/allantown_elementary.jpg" },
  { name: "Hop-Frog Elementary", address: "275 Willowbrook Lane", proprietor: "kimberly_burr", generalDialogue: "kimberly_burr", interactionType: "dialogue", type: "School", keywords: "hop frog elementary school", desc: "School.", img: "imagine_images/hop_frog_elementary.jpg" },
  { name: "Allantown High School", address: "1925 Academy Boulevard", proprietor: "rich_baker", generalDialogue: "rich_baker", interactionType: "dialogue", type: "School", keywords: "allantown high school", desc: "School.", img: "imagine_images/allantown_high_school.jpg" },
  { name: "Allantown University", address: "300 College Parkway", interactionType: "dialogue", type: "University", keywords: "allantown university", desc: "University.", img: "imagine_images/allantown_university.jpg" },
  { name: "Allantown Penitentiary", shortName: "Penitentiary", address: "7800 Iron Gate Road", interactionType: "dialogue", type: "Prison", keywords: "allantown penitentiary prison", desc: "Prison.", img: "imagine_images/allantown_penitentiary.jpg" },
  { name: "Allantown Municipal Airport", shortName: "Airport", address: "8900 Aviation Drive", interactionType: "dialogue", type: "Airport", keywords: "allantown municipal airport", desc: "Airport.", img: "imagine_images/allantown_municipal_airport.jpg" },
  { name: "Allantown Community Theater", address: "735 Spotlight Avenue", interactionType: "dialogue", type: "Theater", keywords: "allantown community theater", desc: "Theater.", img: "imagine_images/allantown_community_theater.jpg" },
  { name: "Bullseye", address: "4150 Commerce Boulevard", proprietor: "brian_riggs", generalDialogue: "brian_riggs", interactionType: "dialogue", type: "Department Store", keywords: "bullseye department store", desc: "Department Store.", img: "imagine_images/bullseye.jpg" },
  { name: "Allantown Cemetery", address: "2600 Evergreen Terrace", interactionType: "dialogue", type: "Cemetery", keywords: "allantown cemetery", desc: "Cemetery.", img: "imagine_images/allantown_cemetery.jpg" },
  { name: "The Valley of Unrest", address: "5500 Stillwater Road", interactionType: "dialogue", type: "Cemetery", keywords: "the valley of unrest cemetery", desc: "Cemetery.", img: "imagine_images/the_valley_of_unrest.jpg" },
  { name: "St. Francis de Sales Catholic Church", shortName: "St. Francis Church", address: "1180 Chapel Hill Road", interactionType: "dialogue", type: "Religious", keywords: "st francis de sales catholic church religious", desc: "Religious.", img: "imagine_images/st_francis_de_sales_catholic_church.jpg" },
  { name: "Temple of Israfel", address: "3440 Sanctuary Lane", interactionType: "dialogue", type: "Religious", keywords: "temple of israfel religious", desc: "Religious.", img: "imagine_images/temple_of_israfel.jpg" },
  { name: "Allantown Fire Department, Station No. 1", shortName: "Fire Station 1", address: "515 Engine House Street", interactionType: "dialogue", type: "Fire Station", keywords: "allantown fire department station no 1", desc: "Fire Station.", img: "imagine_images/allantown_fire_department_station_no_1.jpg" },
  { name: "Allantown Transit Center", address: "2050 Station Boulevard", interactionType: "dialogue", type: "Transit Center", keywords: "allantown transit center", desc: "Transit Center.", img: "imagine_images/allantown_transit_center.jpg" },
  { name: "Arnheim Gardens", address: "1675 Gardenview Drive", interactionType: "dialogue", type: "Park", keywords: "arnheim gardens park", desc: "Park.", img: "imagine_images/arnheim_gardens.jpg" },
  { name: "Edgar Allan Poe Memorial Park", shortName: "Poe Memorial Park", address: "1450 Memorial Parkway", interactionType: "dialogue", type: "Park", keywords: "edgar allan poe memorial park", desc: "Park.", img: "imagine_images/edgar_allan_poe_memorial_park.jpg" },
  { name: "William Wilson Industries", address: "5100 Millworks Road", proprietor: "william_wilson", generalDialogue: "william_wilson", interactionType: "dialogue", type: "Industry", keywords: "william wilson industries industry", desc: "Industry.", img: "imagine_images/william_wilson_industries.jpg" },
  { name: "Monos Systems", address: "5420 Technology Drive", proprietor: "cassandra_voss", generalDialogue: "cassandra_voss", interactionType: "dialogue", type: "Industry", keywords: "monos systems industry", desc: "Industry.", img: "imagine_images/monos_systems.jpg" },
  { name: "The Abandoned Biscuit Factory", address: "5850 Biscuit Mill Lane", interactionType: "dialogue", type: "Abandoned Building", keywords: "the abandoned biscuit factory building", desc: "Abandoned Building.", img: "imagine_images/the_abandoned_biscuit_factory.jpg" },
  { name: "Allantown Community Center", shortName: "Community Center", address: "1225 Fellowship Avenue", interactionType: "dialogue", type: "Community Center", keywords: "allantown community center", desc: "Community Center.", img: "imagine_images/allantown_community_center.jpg" },
  { name: "Coliseum Cinema", address: "2450 Silver Screen Drive", proprietor: "allison_rye", generalDialogue: "allison_rye", interactionType: "dialogue", type: "Cinema", keywords: "coliseum cinema", desc: "Cinema.", img: "imagine_images/coliseum_cinema.jpg" },
  { name: "Allantown Marina", address: "6700 Harborview Road", interactionType: "dialogue", type: "Marina", keywords: "allantown marina", desc: "Marina.", img: "imagine_images/allantown_marina.jpg" },
  { name: "Maelström Bait & Tackle", address: "6825 Angler's Way", proprietor: "earl_mccutcheon", generalDialogue: "earl_mccutcheon", interactionType: "dialogue", type: "Bait & Tackle", keywords: "maelström bait tackle", desc: "Bait & Tackle.", img: "imagine_images/maelstrom_bait_and_tackle.jpg" },
  { name: "Birds of Yore Fried Chicken", address: "1860 Drumstick Drive", proprietor: "amelia_b_delia", generalDialogue: "amelia_b_delia", interactionType: "dialogue", type: "Fast Food", keywords: "birds of yore fried chicken fast food", desc: "Fast Food.", img: "imagine_images/birds_of_yore_fried_chicken.jpg" },
  { name: "Poe-Boys Sandwiches", address: "1325 Deli Street", proprietor: "thom_britton", generalDialogue: "thom_britton", interactionType: "dialogue", type: "Fast Food", keywords: "poe boys sandwiches fast food", desc: "Fast Food.", img: "imagine_images/poe_boys_sandwiches.jpg" },
  { name: "The Cask of Amontilladough", address: "875 Baker Street", proprietor: "jordie_greenblatt", generalDialogue: "jordie_greenblatt", interactionType: "dialogue", type: "Bakery", keywords: "the cask of amontilladough bakery", desc: "Bakery.", img: "imagine_images/the_cask_of_amontilladough.jpg" },
  { name: "Edgar Allan Do-nuts", address: "1435 Glazed Avenue", proprietor: "lacy_mcgraw", generalDialogue: "lacy_mcgraw", interactionType: "dialogue", type: "Donut Shop", keywords: "edgar allan do nuts donut shop", desc: "Donut Shop.", img: "imagine_images/edgar_allan_do_nuts.jpg" },
  { name: "Poe and Behold", address: "555 Curiosity Lane", proprietor: "marty_kessler", generalDialogue: "marty_kessler", interactionType: "dialogue", type: "Souvenir Shop", keywords: "poe and behold souvenir shop", desc: "Souvenir Shop.", img: "imagine_images/poe_and_behold.jpg" },
  { name: "The Edgar Allan Store", address: "1040 Keepsake Street", proprietor: "denise_pritchard", generalDialogue: "denise_pritchard", interactionType: "dialogue", type: "Souvenir Shop", keywords: "the edgar allan store souvenir shop", desc: "Souvenir Shop.", img: "imagine_images/the_edgar_allan_store.jpg" },
  { name: "Stately Raven", address: "1290 Souvenir Court", proprietor: "reginald_finch", generalDialogue: "reginald_finch", interactionType: "dialogue", type: "Souvenir Shop", keywords: "stately raven souvenir shop", desc: "Souvenir Shop.", img: "imagine_images/stately_raven.jpg" },
  { name: "Hans Phall Salon", address: "625 Vanity Avenue", proprietor: "hans_phall", generalDialogue: "hans_phall", interactionType: "dialogue", type: "Hair Salon", keywords: "hans phall salon hair", desc: "Hair Salon.", img: "imagine_images/hans_phall_salon.jpg" },
  { name: "Shorn and Shaven", address: "970 Barbers Row", proprietor: "walter_briggs", generalDialogue: "walter_briggs", interactionType: "dialogue", type: "Barbershop", keywords: "shorn and shaven barbershop", desc: "Barbershop.", img: "imagine_images/shorn_and_shaven.jpg" },
  { name: "Allantown Zoo", address: "4600 Wildlife Parkway", interactionType: "dialogue", type: "Zoo", keywords: "allantown zoo", desc: "Zoo.", img: "imagine_images/allantown_zoo.jpg" },
];

// People searchable only in Police Database (not X-PLORE)
const people = [
  { name: "Anna Bell", address: "561 Lavendar Circle", type: "Person", keywords: "bell anna" },
  { name: "Tim Butler", address: "153 S Passage Rd", type: "Person", keywords: "butler tim" },
  { name: "James Casker", address: "908 Lilac Ln", type: "Person", keywords: "casker james" },
  { name: "Jacob Chat", address: "423 Homer Ct", type: "Person", keywords: "chat jacob" },
  { name: "Virginia Clem", address: "349 Maiden Ct", type: "Person", keywords: "clem virginia" },
  { name: "Mary Cobb", address: "123 Live Oak Ln", type: "Person", keywords: "cobb mary" },
  { name: "Jane Dover", address: "724 Tenner Ct", type: "Person", keywords: "dover jane" },
  { name: "Aaron Ensmouth", address: "611 Coverton Ave", type: "Person", keywords: "ensmouth aaron" },
  { name: "Howard Fine", address: "1022 Plotter St", type: "Person", keywords: "fine howard" },
  { name: "Terry Fyed", address: "847 Grover Rd", type: "Person", keywords: "fyed terry" },
  { name: "Christopher Guessed", address: "680 Tinsel St", type: "Person", keywords: "guessed christopher" },
  { name: "Damien Hunter", address: "482 Orchid Ln", type: "Person", keywords: "hunter damien" },
  { name: "Ada Key", address: "369 Rose Ct", type: "Person", keywords: "key ada" },
  { name: "Poppy LaFleur", address: "8821 Hwhog Ave", type: "Person", keywords: "lafleur poppy" },
  { name: "Penny Luhm", address: "1152 Harold St", type: "Person", keywords: "luhm penny" },
  { name: "Eliza Masters", address: "2097 Fairview Way", type: "Person", keywords: "masters eliza" },
  { name: "Evie Moore", address: "837 Pritchard Way", type: "Person", keywords: "moore evie" },
  { name: "Ruth Morgan", address: "294 Cliffshead Way", type: "Person", keywords: "morgan ruth" },
  { name: "Thomas Night", address: "923 Ember Rd", type: "Person", keywords: "night thomas" },
  { name: "Leon Orr", address: "657 Canter Ct", type: "Person", keywords: "orr leon" },
  { name: "William Pitt", address: "323 Swinger Rd", type: "Person", keywords: "pitt william" },
  { name: "John Simian", address: "755 Knuckle St", type: "Person", keywords: "simian john" },
  { name: "Madeline Tarn", address: "277 Fallton St", type: "Person", keywords: "tarn madeline" },
  { name: "Wilson Williams", address: "642 Ode Court Rd", type: "Person", keywords: "williams wilson" },
  { name: "The Geiers", address: "5694 Tikton Way", type: "Person", keywords: "geier geiers mortimer mortimer geier mrs geier" },
  { name: "Eric Polipo", address: "251 Oval Ct", type: "Person", keywords: "polipo eric doctor" },
  { name: "121 Miller St", address: "121 Miller St", type: "Location", keywords: "miller residential house" },
  { name: "133 Miller St", address: "133 Miller St", type: "Location", keywords: "miller kate" },
  { name: "302 Bush Ave", address: "302 Bush Ave", type: "Location", keywords: "bush house" },
  { name: "187 Lustau Ln", address: "187 Lustau Ln", type: "Location", keywords: "187 lustau lane house residence", desc: "Vacant residence." }
];


// Physical destinations not included in X-PLORE business searches.
const poeAdditionalLocations = [
  {name:'Howard Fine',address:'1022 Plotter St',interactionType:'dialogue',proprietor:'fine',img:'imagine_images/fine.jpg'},
  {name:'James Casker',address:'908 Lilac Ln',interactionType:'dialogue',proprietor:'casker',img:'imagine_images/casker.jpg'},
  {name:'Cheryl Polipo',address:'251 Oval Ct',interactionType:'dialogue',proprietor:'polipo',img:'imagine_images/polipo.jpg'},
  {name:'The Geiers',address:'5694 Tikton Way',interactionType:'dialogue',proprietor:'mrs_geier',img:'imagine_images/geier_home.jpg'},
  {name:'Poppy LaFleur',address:'8821 Hwhog Ave',interactionType:'dialogue',proprietor:'poppy',img:'imagine_images/poppy.jpg'},
  {name:'121 Miller St',address:'121 Miller St',interactionType:'dead-end',type:'Location',desc:'Residential house.',img:'imagine_images/sherlock1.jpg'},
  {name:'133 Miller St',address:'133 Miller St',interactionType:'dialogue',proprietor:'miller133',img:'imagine_images/133_Kate.jpg'},
  {name:'302 Bush Ave',address:'302 Bush Ave',interactionType:'dead-end',type:'Location',desc:'Residential house.',img:'imagine_images/bush1.jpg'},
  {name:'187 Lustau Ln',address:'187 Lustau Ln',interactionType:'hotspot',type:'Residence',keywords:'187 lustau lane house',desc:'Vacant residence.',img:'imagine_images/sherry1.jpg'}
];


// Permanent location presentations and photograph identity shared by every case.
// Individual investigations only supply dialogue, hotspots, and activation.
const poeWorldLocationPresentation = Object.freeze({
  "3285 Broad St": {
    "sceneId": "hospital",
    "locationTitle": "Hospital — St Arthelais Memorial (325 Broad St)",
    "img": "imagine_images/sIcfo.jpg",
    "photoName": "Photo: Nurse",
    "dossierId": "nurse",
    "proprietor": "nurse"
  },
  "620 Lake Blvd": {
    "sceneId": "rtc",
    "locationTitle": "RTC Urgent Care — 620 Lake Blvd",
    "img": "imagine_images/RTC.jpg",
    "photoName": "Photo: RTC Urgent Care",
    "dossierId": "rtc",
    "proprietor": "rtc"
  },
  "742 Downers St": {
    "sceneId": "aah",
    "locationTitle": "Allantown Animal Hospital — 742 Downers St",
    "img": "imagine_images/AAH.jpg",
    "photoName": "Photo: Allantown Animal Hospital",
    "dossierId": "aah",
    "proprietor": "aah"
  },
  "498 Bleak Ave": {
    "sceneId": "inland",
    "locationTitle": "Inland Hope — 498 Bleak Ave",
    "img": "imagine_images/inland.jpg",
    "photoName": "Photo: Inland Hope",
    "dossierId": "inland",
    "proprietor": "inland"
  },
  "451 Staver St": {
    "sceneId": "adc",
    "locationTitle": "Al's Discount Clinic — 451 Staver St",
    "img": "imagine_images/ADC.jpg",
    "visitMessage": "Looks like it's closed."
  },
  "1022 Plotter St": {
    "sceneId": "fine",
    "locationTitle": "Howard Fine — 1022 Plotter St",
    "img": "imagine_images/fine.jpg",
    "photoName": "Photo: Howard Fine"
  },
  "908 Lilac Ln": {
    "sceneId": "casker",
    "locationTitle": "James Casker — 908 Lilac Ln",
    "img": "imagine_images/casker.jpg",
    "photoName": "Photo: James Casker",
    "dossierId": "casker",
    "proprietor": "casker"
  },
  "5694 Tikton Way": {
    "sceneId": "geier-home",
    "locationTitle": "The Geiers — 5694 Tikton Way",
    "img": "imagine_images/geier_home.jpg",
    "proprietor": "mrs_geier"
  },
  "251 Oval Ct": {
    "sceneId": "polipo",
    "locationTitle": "Eric Polipo — 251 Oval Ct",
    "img": "imagine_images/polipo.jpg",
    "photoName": "Photo: Eric Polipo",
    "dossierId": "polipo",
    "proprietor": "polipo"
  },
  "695 Cliff Ave": {
    "sceneId": "adj",
    "locationTitle": "Al's Discount Jewelry — 695 Cliff Ave",
    "img": "imagine_images/ADJ.jpg",
    "visitMessage": "Looks like it's closed."
  },
  "128 Cliff Ave": {
    "sceneId": "finesse",
    "locationTitle": "Finesse Jewelers — 128 Cliff Ave",
    "img": "imagine_images/finesse.jpg",
    "photoName": "Photo: Finesse Jewelers",
    "dossierId": "finesse",
    "proprietor": "finesse"
  },
  "242 Cliff Ave": {
    "sceneId": "eldorado",
    "locationTitle": "El Dorado — 242 Cliff Ave",
    "img": "imagine_images/eldorado.jpg",
    "photoName": "Photo: El Dorado",
    "dossierId": "eldorado",
    "proprietor": "eldorado"
  },
  "908 3rd St": {
    "sceneId": "perverse",
    "locationTitle": "Perverse Imp — 908 3rd St"
  },
  "469 Grayson St": {
    "sceneId": "purple",
    "locationTitle": "Purple Curtain — 469 Grayson St",
    "img": "imagine_images/PC_main.jpg",
    "photoName": "Photo: Purple Curtain",
    "dossierId": "purple",
    "proprietor": "purple"
  },
  "8821 Hwhog Ave": {
    "sceneId": "poppy",
    "locationTitle": "Poppy LaFleur — 8821 Hwhog Ave",
    "img": "imagine_images/poppy.jpg",
    "photoName": "Photo: Poppy LaFleur",
    "dossierId": "poppy",
    "proprietor": "poppy"
  },
  "704 Keye Ln": {
    "sceneId": "sas",
    "locationTitle": "Stock and Store — 704 Keye Ln",
    "img": "imagine_images/SaS.jpg",
    "photoName": "Photo: Stock and Store"
  },
  "213 Bleak Ave": {
    "sceneId": "medisur",
    "locationTitle": "MediSur+ — 213 Bleak Ave",
    "img": "imagine_images/medisur.jpg",
    "photoName": "Photo: MediSur+",
    "dossierId": "medisur",
    "proprietor": "medisur"
  },
  "2352 Taler Ln": {
    "sceneId": "alstorage",
    "locationTitle": "Al's Discount Storage — 2352 Taler Ln",
    "img": "imagine_images/al_storage.jpg",
    "visitMessage": "Looks like it's closed."
  },
  "3011 Taler Ln": {
    "sceneId": "concealed",
    "locationTitle": "ConSealed Secure Storage — 3011 Taler Ln",
    "img": "imagine_images/conceal.jpg",
    "photoName": "Photo: ConSealed Secure Storage",
    "dossierId": "concealed",
    "proprietor": "concealed"
  },
  "629 Bleak Ave": {
    "sceneId": "adm",
    "locationTitle": "Al's Discount Movers — 629 Bleak Ave",
    "img": "imagine_images/ADM_main.jpg",
    "visitMessage": "Looks like it's closed."
  },
  "7924 Rivertown Rd, Ste A": {
    "sceneId": "hdlm",
    "locationTitle": "Hasty Divorce Legal and Moving — 7924 Rivertown Rd, Ste A",
    "img": "imagine_images/HDLM_main.jpg",
    "photoName": "Photo: Hasty Divorce Legal and Moving",
    "dossierId": "hdlm",
    "proprietor": "hdlm"
  },
  "4911 Lilliput St": {
    "sceneId": "haulin",
    "locationTitle": "Haulin Ass — 4911 Lilliput St",
    "img": "imagine_images/HAM_main.jpg",
    "visitMessage": "No one is here. The place looks closed and abandoned."
  },
  "5412 Lilliput St": {
    "sceneId": "usherc",
    "locationTitle": "Usher Twins (Central) — 5412 Lilliput St",
    "img": "imagine_images/usher_central.jpg",
    "visitMessage": "No one is here. The place looks closed and abandoned."
  },
  "8854 Rivertown Rd": {
    "sceneId": "usherw",
    "locationTitle": "Usher Twins (West) — 8854 Rivertown Rd",
    "img": "imagine_images/usher_west.jpg",
    "photoName": "Photo: Usher West",
    "dossierId": "usherw",
    "proprietor": "usherw"
  },
  "9431 Main St.": {
    "sceneId": "ushere",
    "locationTitle": "Usher Twins (East) — 9431 Main St.",
    "img": "imagine_images/usher_east.jpg",
    "photoName": "Photo: Usher East",
    "dossierId": "ushere",
    "proprietor": "ushere"
  },
  "133 Miller St": {
    "sceneId": "miller133",
    "locationTitle": "133 Miller St",
    "img": "imagine_images/133_Kate.jpg",
    "photoName": "Photo: 133 Miller St",
    "dossierId": "miller133",
    "proprietor": "miller133"
  },
  "142 Chestnut Ln": {
    "sceneId": "summit",
    "locationTitle": "Summit Bank — 142 Chestnut Ln",
    "img": "imagine_images/summit.jpg",
    "visitMessage": "We are now online only!!!"
  },
  "302 Bush Ave": {
    "img": "imagine_images/bush1.jpg"
  },
  "121 Miller St": {
    "img": "imagine_images/sherlock1.jpg",
    "photoName": "Photo: 121 Miller St"
  }
});
for (const place of [...locations, ...poeAdditionalLocations]) {
  const permanent = poeWorldLocationPresentation[place.address];
  if (permanent) Object.assign(place, permanent);
}
// Permanent interior registry. Interiors have stable IDs but share their parent
// address and never appear as separate police database records or map pins.
// Case content may replace a whole interior experience without modifying this data.
const poeWorldInteriors = Object.freeze({
  'st-arthelais.reception': Object.freeze({
    floor:'Ground Floor',
    parentAddress:'3285 Broad St',label:'Main Reception',img:'imagine_images/st_art_reception.jpg',
    description:'The hospital information desk handles requests for departments and patients.',
    openingLine:'How can I help you, Detective?',
    requests:Object.freeze([
      Object.freeze({pattern:/\b(transplants?|transplantation)\b/i,destination:'st-arthelais.transplant'}),
      Object.freeze({pattern:/\b(emergency|er|emergency room|emergency care)\b/i,destination:'st-arthelais.emergency'}),
      Object.freeze({pattern:/\b(general medicine|general medical|internal medicine|medical ward)\b/i,destination:'st-arthelais.general'}),
      Object.freeze({pattern:/\b(surgical|surgery|operating room|operation|surgeons?)\b/i,destination:'st-arthelais.surgery'}),
      Object.freeze({pattern:/\b(patient recovery|recovery|aftercare|icu|intensive care)\b/i,destination:'st-arthelais.recovery'}),
      Object.freeze({pattern:/\b(outpatients?|outpatient clinics?|clinics?|follow.up appointments?)\b/i,destination:'st-arthelais.outpatient'})
    ]),
    fallback:"I'm sorry, I can't help with that, Detective. If you need a specific ward, let me know. If you have a medical question, someone in General Medicine may be able to help."
  }),
  'st-arthelais.transplant': Object.freeze({
    floor:'Fifth Floor',
    parentAddress:'3285 Broad St',label:'Transplant Ward',img:'imagine_images/sIcfo.jpg',person:'Transplant Nurse',
    description:'The transplant ward continues its normal work.',openingLine:'Can I help you, Detective?',
    dialogue:Object.freeze([
      Object.freeze({pattern:/\b(hello|hi|good morning|good afternoon|hey)\b/i,response:'Hello, Detective. Can I help you?'}),
      Object.freeze({pattern:/\b(name|who are you|your job|work here)\b/i,response:'Jennifer Block. I am a nurse on the transplant ward.'}),
      Object.freeze({pattern:/\b(transplant|ward|department)\b/i,response:'This is the transplant ward. We care for patients undergoing organ transplantation.'}),
      Object.freeze({pattern:/\b(records|patient information|medical files)\b/i,response:'Patient records are confidential. The appropriate authorization is required.'}),
      Object.freeze({pattern:/\b(thank|thanks)\b/i,response:'You are welcome, Detective.'})
    ]),fallback:'I cannot help with that question, Detective.'
  }),
  'st-arthelais.emergency': Object.freeze({
    floor:'Ground Floor',
    parentAddress:'3285 Broad St',label:'Emergency Care',img:'imagine_images/st_art_emergency.jpg',person:'Emergency Nurse',
    description:'The emergency department is crowded and the staff are moving quickly.',
    openingLine:'Hey, we are really busy right now, come back later.',
    // No visitor dialogue or patient destinations from this department.
    fallback:'Hey, we are really busy right now, come back later.'
  }),
  'st-arthelais.general': Object.freeze({
    floor:'Second Floor',
    parentAddress:'3285 Broad St',label:'General Medicine',img:'imagine_images/st_art_general_medicine.jpg',person:'Doctor Medrano',
    description:'',
    openingLine:'I can explain general medical principles, Detective. What would you like to know?',
    dialogue:Object.freeze([
      Object.freeze({pattern:/\b(hello|hi|hey|good morning)\b/i,response:'Hello, Detective. What medical question can I help with?'}),
      Object.freeze({pattern:/\b(who are you|name|what do you do|your job)\b/i,response:'I work in General Medicine. I can explain medical procedures and general principles.'}),
      Object.freeze({pattern:/\b(thanks|thank you)\b/i,response:'You are welcome, Detective.'})
    ]),fallback:'I can explain general medical procedures, but I cannot diagnose a patient or comment on the specifics of an investigation without the relevant facts.'
  }),
  'st-arthelais.surgery': Object.freeze({
    floor:'Third Floor',
    parentAddress:'3285 Broad St',label:'Surgical Services',img:'imagine_images/st_art_surgical.jpg',person:'Surgical Receptionist',
    description:'The surgical services desk is handling appointments.',
    openingLine:'You will need an appointment to see anyone in Surgical Services.',
    dialogue:Object.freeze([
      Object.freeze({pattern:/\b(appointment|book|schedule|surgeon|doctor|visit|see|help)\b/i,response:'You will need an appointment to see anyone in Surgical Services.'}),
      Object.freeze({pattern:/\b(thank|thanks)\b/i,response:'You are welcome.'})
    ]),fallback:'You will need an appointment to see anyone in Surgical Services.'
  }),
  'st-arthelais.recovery': Object.freeze({
    floor:'Fourth Floor',
    parentAddress:'3285 Broad St',label:'Patient Recovery',img:'imagine_images/st_art_recovery.jpg',person:'Recovery Desk Nurse',
    description:'',
    openingLine:'Are you visiting someone? Tell me the patient\'s name.',
    dialogue:Object.freeze([
      Object.freeze({pattern:/\b(hello|hi|help|visitor|visit|patient|room)\b/i,response:"Tell me the patient's name and I will check the visitor directory."}),
      Object.freeze({pattern:/\b(thanks|thank you)\b/i,response:'You are welcome.'})
    ]),fallback:'If you are looking for a patient, tell me their name.'
  }),
  'st-arthelais.outpatient': Object.freeze({
    floor:'First Floor',
    parentAddress:'3285 Broad St',label:'Outpatient Clinics',img:'imagine_images/st_art_outpatient.jpg',person:'Outpatient Receptionist',
    description:'The outpatient clinics handle routine visits and follow-up appointments.',
    openingLine:'Hello, Detective. Can I help you?',
    dialogue:Object.freeze([
      Object.freeze({pattern:/\b(hello|hi|hey)\b/i,response:'Hello. What can I help you with?'}),
      Object.freeze({pattern:/\b(appointment|visit|schedule|book)\b/i,response:'Appointments are scheduled through the outpatient clinic office.'}),
      Object.freeze({pattern:/\b(clinic|outpatient|follow.up|what happens here)\b/i,response:'We handle consultations and follow-up appointments here.'}),
      Object.freeze({pattern:/\b(thank|thanks)\b/i,response:'You are welcome.'})
    ]),fallback:'For questions about a specific patient, please start at Main Reception.'
  }),
  // A separate patient-room ID, not an additional map location or hospital ward.
  'st-arthelais.recovery-room': Object.freeze({
    floor:'Fourth Floor',
    parentAddress:'3285 Broad St',label:'Patient Recovery Room',person:'Recovery Nurse',
    description:'A room within Patient Recovery. Room access depends on the active case.',
    openingLine:'Please check with the recovery desk about visiting hours.',
    fallback:'Please check with the recovery desk.'
  })
});

// Previously collected photographs keep their original save names and image files.
const poeWorldAdditionalInterviewActions = Object.freeze({
  "janine_bob_brownstone": {"dossierIds": ["janine_brownstone", "bob_brownstone"]},
  "fine": {
    "dossierIds": [
      "mister_tibbs"
    ]
  },
  "sas": {
    "dossierIds": [
      "sas_clerk",
      "sas_bagger"
    ]
  },
  "st-arthelais.reception": {
    "dossierIds": [
      "hospital_receptionist"
    ],
    "photoName": "Photo: Main Receptionist",
    "img": "imagine_images/st_art_reception.jpg"
  },
  "st-arthelais.general": {
    "dossierIds": [
      "doctor_medrano"
    ],
    "photoName": "Photo: Doctor Medrano",
    "img": "imagine_images/st_art_general_medicine.jpg"
  },
  "st-arthelais.surgery": {
    "dossierIds": [
      "surgical_receptionist"
    ],
    "photoName": "Photo: Surgical Receptionist",
    "img": "imagine_images/st_art_surgical.jpg"
  },
  "st-arthelais.recovery": {
    "dossierIds": [
      "recovery_desk_nurse"
    ],
    "photoName": "Photo: Recovery Desk Nurse",
    "img": "imagine_images/st_art_recovery.jpg"
  },
  "st-arthelais.outpatient": {
    "dossierIds": [
      "outpatient_receptionist"
    ],
    "photoName": "Photo: Outpatient Receptionist",
    "img": "imagine_images/st_art_outpatient.jpg"
  }
});

const poeWorldPhotoSources = Object.freeze({
  ...Object.fromEntries(Object.values(poeWorldAdditionalInterviewActions).filter(entry => entry.photoName && entry.img).map(entry => [entry.photoName, entry.img])),
  ...Object.fromEntries([...locations, ...poeAdditionalLocations]
    .filter(place => place.photoName && place.img)
    .map(place => [place.photoName, place.img])),
  // Historical Case 1 evidence must continue to resolve after the world name changes.
  'Photo: Crime Scene': 'imagine_images/kibij.jpg',
  'poesy_coupon.png': 'imagine_images/poesy_coupon.png'
});

// Grid coordinates (A-S = x, 1-9 = y). Same streets clustered.
const mapCoords = {
  "1499 Marinara Lane": {"x": 38.5, "y": 52.5},
  "1038 Goode Rd": {
    "x": 52.58,
    "y": 11.2
  },
  "937 Circle Way": {
    "x": 53.56,
    "y": 70.19
  },
  "451 Staver St": {
    "x": 63.55,
    "y": 3.57
  },
  "449 Staver St": {
    "x": 92.68,
    "y": 83.04
  },
  "770 86th St": {
    "x": 80.56,
    "y": 94.66
  },
  "817 20th St": {
    "x": 92.99,
    "y": 39.34
  },
  "193 Lily Rd": {
    "x": 74.93,
    "y": 100
  },
  "3105 Raggedy Ln": {
    "x": 80,
    "y": 70.11
  },
  "349 Ethos Ave": {
    "x": 91.65,
    "y": 34.14
  },
  "629 Bleak Ave": {
    "x": 26.68,
    "y": 42.85
  },
  "631 Bleak Ave": {
    "x": 80.03,
    "y": 84.48
  },
  "527 3rd St": {
    "x": 22.23,
    "y": 88.77
  },
  "533 3rd St": {
    "x": 19.58,
    "y": 15.3
  },
  "531 3rd St": {
    "x": 60.13,
    "y": 37.84
  },
  "5034 Styx Rd": {
    "x": 94.19,
    "y": 44.16
  },
  "695 Cliff Ave": {
    "x": 53.45,
    "y": 29.2
  },
  "2352 Taler Ln": {
    "x": 90.04,
    "y": 100
  },
  "742 Downers St": {
    "x": 13.62,
    "y": 98.98
  },
  "1052 3rd St": {
    "x": 16.39,
    "y": 63.56
  },
  "3011 Taler Ln": {
    "x": 10.2,
    "y": 28.7
  },
  "242 Cliff Ave": {
    "x": 51.2,
    "y": 37.8
  },
  "3227 Main St": {
    "x": 32.82,
    "y": 73
  },
  "128 Cliff Ave": {
    "x": 52.5,
    "y": 33.7
  },
  "977 3rd St": {
    "x": 18.5,
    "y": 9.5
  },
  "7924 Rivertown Rd, Ste A": {
    "x": 32.1,
    "y": 23.4
  },
  "7924 Rivertown Rd, Ste B": {
    "x": 32.1,
    "y": 23.4
  },
  "4911 Lilliput St": {
    "x": 17.2,
    "y": 40.5
  },
  "142 Chestnut Ln": {
    "x": 82.95,
    "y": 18.54
  },
  "498 Bleak Ave": {
    "x": 61.92,
    "y": 79.85
  },
  "213 Bleak Ave": {
    "x": 82,
    "y": 37.9
  },
  "732 Virginia Ave": {
    "x": 43.28,
    "y": 78.59
  },
  "845 Virginia Ave": {
    "x": 58.71,
    "y": 94.3
  },
  "908 3rd St": {
    "x": 42.33,
    "y": 84.34
  },
  "154 Ethos Ave": {
    "x": 95,
    "y": 12.7
  },
  "469 Grayson St": {
    "x": 8.1,
    "y": 10.6
  },
  "620 Lake Blvd": {
    "x": 36.95,
    "y": 4.57
  },
  "3285 Broad St": {
    "x": 79.6,
    "y": 31.6
  },
  "704 Keye Ln": {
    "x": 31.1,
    "y": 67.5
  },
  "823 3rd St": {
    "x": 8.1,
    "y": 16.2
  },
  "5412 Lilliput St": {
    "x": 42.44,
    "y": 35.58
  },
  "9431 Main St.": {
    "x": 90.75,
    "y": 48.51
  },
  "8854 Rivertown Rd": {
    "x": 15.44,
    "y": 45.62
  },
  "385 Adler Ln": {
    "x": 19.92,
    "y": 32.95
  },
  "741 Virginia Ave": {
    "x": 42.62,
    "y": 89.77
  },
  "5817 Broad St": {
    "x": 22.78,
    "y": 22.23
  },
  "121 Miller St": {
    "x": 20.6,
    "y": 79
  },
  "133 Miller St": {
    "x": 22.96,
    "y": 84.08
  },
  "302 Bush Ave": {
    "x": 20.9,
    "y": 74.31
  },
  "1022 Plotter St": {
    "x": 69.7,
    "y": 41.9
  },
  "908 Lilac Ln": {
    "x": 75.9,
    "y": 58.4
  },
  "251 Oval Ct": {
    "x": 67.1,
    "y": 60.4
  },
  "8821 Hwhog Ave": {
    "x": 65.5,
    "y": 89.8
  },
  "1847 Oak St": {
    "x": 27.2,
    "y": 11.6
  },
  "392 Pine Rd": {
    "x": 45,
    "y": 20
  },
  "2106 Maple Ave": {
    "x": 65,
    "y": 12
  },
  "748 Cedar Ln": {
    "x": 85.4,
    "y": 10.1
  },
  "1532 Elm St": {
    "x": 7.5,
    "y": 28.2
  },
  "421 Birch Way": {
    "x": 35,
    "y": 30
  },
  "3091 Willow Dr": {
    "x": 55.2,
    "y": 26.9
  },
  "867 Ash Ct": {
    "x": 24.5,
    "y": 27.6
  },
  "2244 Spruce Rd": {
    "x": 95,
    "y": 25
  },
  "115 Poplar St": {
    "x": 24.1,
    "y": 51.3
  },
  "1789 Hickory Ln": {
    "x": 30,
    "y": 45
  },
  "603 Walnut Ave": {
    "x": 56.3,
    "y": 44.9
  },
  "2905 Chestnut Dr": {
    "x": 68.3,
    "y": 50.3
  },
  "142 Sycamore Rd": {
    "x": 86.5,
    "y": 17.8
  },
  "881 Magnolia St": {
    "x": 20,
    "y": 65
  },
  "3347 Cypress Way": {
    "x": 40.5,
    "y": 73.6
  },
  "519 Dogwood Ct": {
    "x": 59.8,
    "y": 67
  },
  "2068 Redwood Ln": {
    "x": 4.2,
    "y": 43.5
  },
  "73 Sequoia Ave": {
    "x": 8.2,
    "y": 82.5
  },
  "1455 Hemlock Dr": {
    "x": 32,
    "y": 85
  },
  "982 Fir St": {
    "x": 52,
    "y": 78
  },
  "2611 Juniper Rd": {
    "x": 96.5,
    "y": 44.2
  },
  "337 Alder Way": {
    "x": 96.4,
    "y": 57.4
  },
  "1890 Beech Ln": {
    "x": 19.4,
    "y": 97.4
  },
  "654 Linden Ave": {
    "x": 38,
    "y": 92
  },
  "2723 Rowan St": {
    "x": 79.7,
    "y": 24.9
  },
  "108 Hawthorn Dr": {
    "x": 50.3,
    "y": 67.7
  },
  "1567 Laurel Rd": {
    "x": 8,
    "y": 95
  },
  "429 Holly Ct": {
    "x": 48,
    "y": 98
  },
  "3002 Ivy Way": {
    "x": 42.5,
    "y": 39.8
  },
  "776 Fern Ln": {
    "x": 3.9,
    "y": 61.3
  },
  "2134 Clover Ave": {
    "x": 30.7,
    "y": 59
  },
  "58 Sage St": {
    "x": 68.5,
    "y": 23.6
  },
  "1678 Basil Dr": {
    "x": 77.8,
    "y": 48.6
  },
  "943 Thyme Rd": {
    "x": 92.2,
    "y": 34.9
  },
  "2456 Mint Way": {
    "x": 84.1,
    "y": 59.1
  },
  "1846 Shadowbrook Lane": {
    "x": 55.08,
    "y": 75.24
  },
  "418 Bellmont Avenue": {
    "x": 80.52,
    "y": 49.9
  },
  "187 Lustau Ln": {"x": 80.85, "y": 47.9},
  "1267 Crescent Street": {
    "x": 5.56,
    "y": 86.43
  },
  "845 Clover Lane": {
    "x": 25.8,
    "y": 61.14
  },
  "2305 Marketview Drive": {
    "x": 14.04,
    "y": 21.85
  },
  "312 Scholar Street": {
    "x": 41.55,
    "y": 11.01
  },
  "714 Briar Street": {
    "x": 92.55,
    "y": 93.35
  },
  "1826 Holloway Road": {
    "x": 44.97,
    "y": 94.58
  },
  "529 Fletcher Avenue": {
    "x": 40.97,
    "y": 41.81
  },
  "1634 Quill Street": {
    "x": 61.4,
    "y": 9.05
  },
  "905 Bellflower Boulevard": {
    "x": 6.94,
    "y": 40.17
  },
  "1142 Mercer Street": {
    "x": 4.9,
    "y": 45.21
  },
  "671 Waverly Avenue": {
    "x": 59.6,
    "y": 16.53
  },
  "2840 Cooper Road": {
    "x": 77.5,
    "y": 4.32
  },
  "355 Barrister Lane": {
    "x": 42.99,
    "y": 23.22
  },
  "86 Orchard Way": {
    "x": 68.95,
    "y": 11.42
  },
  "4720 Turnpike Drive": {
    "x": 12.34,
    "y": 5.05
  },
  "1590 Moonstone Avenue": {
    "x": 92.99,
    "y": 60.57
  },
  "2045 Pioneer Road": {
    "x": 36.64,
    "y": 31.11
  },
  "3610 Eastgate Boulevard": {
    "x": 21.16,
    "y": 3.92
  },
  "5980 Junction Road": {
    "x": 84.66,
    "y": 10.38
  },
  "2750 Ashford Street": {
    "x": 13.65,
    "y": 57.06
  },
  "1385 Hawthorne Avenue": {
    "x": 54.1,
    "y": 62.12
  },
  "426 Marigold Street": {
    "x": 79.36,
    "y": 63.66
  },
  "2190 Winslow Road": {
    "x": 81.88,
    "y": 25.84
  },
  "1780 Carpenter Street": {
    "x": 5.97,
    "y": 62.14
  },
  "3085 Foundry Avenue": {
    "x": 25.77,
    "y": 48.76
  },
  "793 Primrose Lane": {
    "x": 32.55,
    "y": 17.29
  },
  "1460 Greenfield Road": {
    "x": 67.76,
    "y": 53.67
  },
  "995 Goldsmith Street": {
    "x": 72.29,
    "y": 75.26
  },
  "3280 Mechanic Street": {
    "x": 91.38,
    "y": 88.13
  },
  "4015 Motorway Drive": {
    "x": 78.79,
    "y": 80.41
  },
  "210 Tranquility Lane": {
    "x": 68.41,
    "y": 23.08
  },
  "1765 Mourning Dove Road": {
    "x": 58.03,
    "y": 22.63
  },
  "1250 Cottonwood Street": {
    "x": 25.98,
    "y": 28.11
  },
  "2375 Sudbury Avenue": {
    "x": 69.57,
    "y": 94.57
  },
  "604 Morningstar Street": {
    "x": 31.4,
    "y": 79.77
  },
  "930 Sugarloaf Avenue": {
    "x": 94.66,
    "y": 27.93
  },
  "1155 Brewster Lane": {
    "x": 7.45,
    "y": 77.67
  },
  "440 Pressman Street": {
    "x": 50.13,
    "y": 48.62
  },
  "625 Reading Avenue": {
    "x": 66.25,
    "y": 28.64
  },
  "1120 Courier Street": {
    "x": 41.26,
    "y": 58.75
  },
  "815 Gallery Boulevard": {
    "x": 77.34,
    "y": 11.98
  },
  "100 Civic Plaza": {
    "x": 39.54,
    "y": 53.67
  },
  "220 Justice Avenue": {
    "x": 51.93,
    "y": 53.9
  },
  "1 Commons Square": {
    "x": 42.52,
    "y": 65.9
  },
  "1480 Schoolhouse Road": {
    "x": 13.74,
    "y": 93.71
  },
  "275 Willowbrook Lane": {
    "x": 72.25,
    "y": 36.13
  },
  "1925 Academy Boulevard": {
    "x": 26.57,
    "y": 37.62
  },
  "300 College Parkway": {
    "x": 49.09,
    "y": 4.69
  },
  "5694 Tikton Way": {
    "x": 52.5,
    "y": 8.5
  },
  "7800 Iron Gate Road": {
    "x": 3.39,
    "y": 24.56
  },
  "8900 Aviation Drive": {
    "x": 3.28,
    "y": 5.44
  },
  "735 Spotlight Avenue": {
    "x": 57.62,
    "y": 42.94
  },
  "4150 Commerce Boulevard": {
    "x": 4.23,
    "y": 56.23
  },
  "2600 Evergreen Terrace": {
    "x": 27.29,
    "y": 99.9
  },
  "5500 Stillwater Road": {
    "x": 38.68,
    "y": 100
  },
  "1180 Chapel Hill Road": {
    "x": 27.18,
    "y": 94.01
  },
  "3440 Sanctuary Lane": {
    "x": 95.1,
    "y": 19.78
  },
  "515 Engine House Street": {
    "x": 5.45,
    "y": 72.59
  },
  "2050 Station Boulevard": {
    "x": 58.99,
    "y": 99
  },
  "1675 Gardenview Drive": {
    "x": 69.5,
    "y": 47.19
  },
  "1450 Memorial Parkway": {
    "x": 54.11,
    "y": 84.96
  },
  "5100 Millworks Road": {
    "x": 90.74,
    "y": 4.97
  },
  "5420 Technology Drive": {
    "x": 13.73,
    "y": 68.84
  },
  "5850 Biscuit Mill Lane": {
    "x": 7.59,
    "y": 34.14
  },
  "1225 Fellowship Avenue": {
    "x": 66.01,
    "y": 69.35
  },
  "2450 Silver Screen Drive": {
    "x": 31,
    "y": 9.74
  },
  "6700 Harborview Road": {
    "x": 95.25,
    "y": 71.9
  },
  "6825 Angler's Way": {
    "x": 93.38,
    "y": 66.73
  },
  "1860 Drumstick Drive": {
    "x": 77.52,
    "y": 89.55
  },
  "1325 Deli Street": {
    "x": 48.77,
    "y": 16.45
  },
  "875 Baker Street": {
    "x": 70.09,
    "y": 17.22
  },
  "1435 Glazed Avenue": {
    "x": 25.33,
    "y": 54.6
  },
  "555 Curiosity Lane": {
    "x": 37.92,
    "y": 47.56
  },
  "1040 Keepsake Street": {
    "x": 94.1,
    "y": 77.54
  },
  "1290 Souvenir Court": {
    "x": 41.97,
    "y": 73.27
  },
  "625 Vanity Avenue": {
    "x": 82.66,
    "y": 44.51
  },
  "970 Barbers Row": {
    "x": 69.36,
    "y": 84.69
  },
  "4600 Wildlife Parkway": {
    "x": 93.29,
    "y": 54.18
  }
};




// Shared Bank of Allantown ATM dead end. Only records explicitly marked deadEnd
// open this view; existing case navigation and investigation triggers remain untouched.
function poeOpenBOADeadEnd(address) {
  const location = locations.find(l => l.address === address && l.deadEnd === true);
  if (!location) return false;
  document.getElementById('pin-menu')?.remove();
  document.getElementById('poe-boa-atm-overlay')?.remove();
  const overlay = document.createElement('div');
  overlay.id = 'poe-boa-atm-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', location.name);
  overlay.style.cssText = 'position:fixed;inset:0;z-index:3600;background:rgba(6,7,9,.96);display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;overflow:auto;';
  const view = document.createElement('div');
  view.style.cssText = 'width:min(1100px,100%);text-align:center;color:#e9e2d6;font-family:Georgia,serif;';
  const title = document.createElement('h2');
  title.textContent = location.name;
  const photo = document.createElement('img');
  photo.src = location.img;
  photo.alt = 'Bank of Allantown ATM';
  photo.style.cssText = 'display:block;width:100%;max-height:72vh;object-fit:contain;margin:12px auto 18px;';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Return to Map';
  close.onclick = () => overlay.remove();
  const message = document.createElement('p');
  message.textContent = location.desc || '';
  view.append(title, photo, message, close);
  overlay.appendChild(view);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  close.focus();
  return true;
}

// Permanent, non-case-specific business interview content.
// Declarative records only: the case/interview engine must explicitly connect to these
// before they can be asked in gameplay. Existing case dialogue and triggers are untouched.
// Variants are alternative complete player utterances, not executable regex rules.
// Marie's conditional follow-ups are guidance for later implementation, not live triggers.
const poeWorldNedResponses = Object.freeze({
  "arneet_singh": "Ned? Ned is the worst best man ever.",
  "kimberly_burr": "Oh... yes. Dated Ned when I was younger. Biggest manchild I ever met.",
  "rich_baker": "That man is the most lost and confounded individual to grace planet Earth.",
  "allison_rye": "Ned touched me once... gave me a little wooden sword. No, I wouldn't say I knew him... just that he touched me once.",
  "william_wilson": "I once saw Ned in the shower at our local YMCA. Did you know he has a tattoo of the Dalai Lama fighting a capybara on his back... terrifying.",
  "cassandra_voss": "Mr. Record participated in one of our early human trials. I'm surprised you're speaking of him in the present tense.",
  "curtis_boone": "Never heard of him. And if he asks, you've never heard of me.",
  "amber_leighton": "He comes in to buy lottery tickets. Always asks for the winning ones. Every damn time.",
  "ronnie_walsh": "He once tried to pay for gas with a magician's promise. Whatever the hell that is.",
  "sebastian_dupre": "Mr. Record requested a wake-up call from someone he had disappointed. We eventually settled on his mother.",
  "travis_puckett": "Room twelve. That's all I'm legally comfortable saying.",
  "margaret_whitcomb": "He stayed with us for a weekend. Wrote a very favorable review of the woman in the attic. We don't have an attic.",
  "vivian_graves": "He wanted an open bar instead of an open casket. We discussed pricing.",
  "ernest_bellamy": "Lovely man. I've rehearsed his funeral three times. At his request.",
  "leonard_yoon": "He asked if we could launder money. I told him to empty his pockets first.",
  "darlene_fitch": "He came in every Thursday to wash one sock. Never did figure that one out.",
  "walter_briggs": "Nice enough fellow. Terrible head. Nothing sits right on it.",
  "hans_phall": "I gave him highlights. He gave me the lowest point of my professional career.",
  "rudy_markham": "Ned Record? That's a person? I thought that was a setting on my dashcam.",
  "miguel_serrano": "He brought me a horse once. Figured one horsepower was within my area of expertise.",
  "frank_dobson": "I installed a toilet in his house backwards. He insisted.",
  "russell_haines": "I've seen things in that man's plumbing that I cannot explain with my current understanding of human anatomy.",
  "kevin_dombrowski": "We rented him a convertible once. He returned a convertible. It wasn't ours.",
  "earl_mccutcheon": "Worst fishing partner I ever had. Kept naming the worms.",
  "reginald_finch": "He owes me seventeen dollars and an explanation.",
  "denise_pritchard": "He wanted a snow globe of his childhood home. Wouldn't tell me where he grew up.",
  "marty_kessler": "He's banned from our annual Poe look-alike contest. Not for cheating. Just for looking absolutely nothing like him.",
  "laurel_blevins": "He used to send himself flowers from a secret admirer. I don't think he realized we knew.",
  "flora_delacote": "Ned should have been a music producer... just sayin'.",
  "gordon_westfield": "I knew a man named Ned Record once... back in aught 6. Fought like a bear.",
  "andie_acuna": "Ned Record? The People's Emperor?",
  "johnathan_tarr": "I don't think that man knows that we cannot get cocaine eye drops any longer.",
  "johann_von_kemplen": "Ja, Ned ist the reason I live here in Allantown. Did you know this city has no extradition laws?",
  "brian_riggs": "Yeah, I gave him a tattoo, he gave me diphtheria.",
  "emma_k_wood": "We once fought to the death.  He lost more than just his life that day",
  "marissa_alaniz": "Ah Ned, that man used to really rub me the wrong way.  Worst masseur I hav ever had",
  "thingum_bob": "I have known Ned my entire life...what a bastard",
  "fine": "Yeah, I think he mows the lawn.",
  "casker": "That man is a golf hustler I tells yah!",
  "polipo": "What...um...no?  Why...why would you ask about Ned...I mean was it Ned?  I...uh...please change the subject.",
  "nurse": "Yeah, he keeps donating spleens. Not sure where he gets them from, and we don't ask.",
  "rtc": "Yeah, he comes in here all the time drunk on peppermint schnapps and Fresca.",
  "aah": "That man has the biggest duck I have ever seen. A 40-pound mallard.",
  "inland": "Yeah... he's here now. He was shot. Right through the heart... and I think possibly you are to blame.",
  "finesse": "The smuggler? I mean... the definitely above-board and certified gemstone merchant?",
  "eldorado": "You know... I thought I loved gold until I met Ned. He gold-plated his gold-plated gold plates. (Starts to get misty-eyed.) The man is a visionary.",
  "marie_imp": "Ned is the most generous lover I have ever met... Don't tell Chris.",
  "purple": "There are two types of people in this world. Ned... and everyone else.",
  "poppy": "Yeah, I know Ned... why? Did he ask about me? Is he around?",
  "sas": "Comes in weekly to buy the same three things: tampons, a pound of ground turkey, and a single dragon fruit.",
  "medisur": "That man buys more compression socks than any human ought to.",
  "concealed": "I did a nickel with him upstate. (Suddenly gets visibly nervous.) Why? Is... he out again?",
  "hdlm": "He's the reason we have a repeat customer punch card.",
  "usherw": "That man is terrifying.",
  "ushere": "Ned? Yeah, I had him in yesterday to look at my crack... I mean the crack... in the wall.",
  "miller133": "That bastard owes me six months child support.",
  "chris_lore": "Ned is the most generous lover I have ever met... Don't tell Marie.",
  "vincent_bop": "Yeah... worked as a line cook. Had to fire him after he stole a ton of steaks. Not being hyperbolic... literally 2,000 pounds of ribeye.",
  "st-arthelais.reception": "Hahah... wait... that's not a real name, is it?",
  "st-arthelais.general": "Yes... I am not supposed to say this, but that man has three STDs named after him.",
  "st-arthelais.surgery": "Ugh... yes... and if you ever see him... would you please tell him to stop asking if we can remove his sense of ennui?",
  "st-arthelais.recovery": "Oh my God... he's so cuuuuuute!",
  "st-arthelais.outpatient": "He's here every day... apparently he has a \"thing\" for people who have moles removed.",
  "johnny_rocko": "Ned. Look, if you see him, tell him I ain't got no beef with him.",
  "vivienne_vale": "God...Ned...Azerbaijan...the things he can do with a parasol.",
  "rusty_houston": "Ah yes. Eight-time winner of \"Allentown's Hammer-thon.\"",
  "tom_williamson": "That jerk married my daughter!!!",
  "luigi_bastone": "That man is one spicy meatball.",
  "alice_pena": "Ah Yes, the one they call \"The White Jaguar\"",
  "justin_tomlinson": "I had to fire Ned for mocking a customer. They ordered sweet tea and he said \"Does it look like we are in Alabama?\" Worst part is...we sell sweet tea",
  "joseph_chin": "Ned was my second customer...We insisted we frame the $100 bill he paid with or else...he's never returned to see it",
  "sofie_bastone": "We have a pie called the Ned Record.  Pineapple and eggplant.  Sweet and a little bitter",
  "timothy_bubel": "That man is a Fucking Porpoise.",
  "janine_bob_brownstone": "Ah Ned.  Yes.  He's like the son we never had, never wanted, and wish we had never met",
  "sandra_hawk": "I have been paying for that man's life for far too long",
  "eloise_cheval": "Monsignor Record, he is...how you say...un Bête de sexe",
  "amelia_b_delia": "(nods) You ever seen a man put a whole 12 piece bucket in his mouth at once...I still get nightmares)",
  "thom_britton": "Yeah, we were in Pagliacci together at the Lyric Opera back in Chicago",
  "jordie_greenblatt": "Yeah...met him at Oktobrfest in Big Bear.  Weird guy...smelled like sausage",
  "joey_vecchio": "Ah yes...the star of Feem: The Movie",
  "lacy_mcgraw": "Such a sweet boy, but he keeps saying Doughnut and not Donut.  You'd think they sound the same...but I can hear the difference",
  "ardis_gordon": "I knew him and Don Quixote...but yes...I know him",
  "haley_bartholow": "Nedipie!!!! Yes...That man is a ship passing in the night",
  "chaz_chesterton": "Hell Yeah...back from Alpha Dog Omega...Ruff Ruff Ruff",
  "candice_graham": "Yeah...come's in all the time.  keeps trying to order châteauneuf du pape '72...i'v e told im we only carry the '71",
  "alice_carroll": "No man has ever thrilled me like that before (she stops) sorry...he was my skydive instructor is what I meant",
  "hillari_paulk": "Ned-i-poo!  Yeah...I once farted and he took the blame. It was the nicest thing anyone has ever done for me",
  "constantine_malahias": "I was his sponsor...Magicians Anonymous.  It's a problem",
  "callie_coe": "He's banned from the store.  keeps asking people to 'Measure his inseam'. Its sad.  I did it once, he's just worried he's shrinking",
  "celeste_petomane": "Yes... he wears a size 38C.",
  "mrs_geier": "Oh, Ned is such a sweetheart. Reminds me of a young Donald Rumsfeld, only less intent on world domination."
});
// Shared language signals for case-specific dialogue. No replies, flags, or
// game events are produced here. Case 1's original parser remains unchanged.
function poeQuestionSignals(raw) {
  const q=String(raw||'').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'")
    .replace(/[^a-z0-9'\s-]/g,' ').replace(/\s+/g,' ').trim();
  const has=pattern=>pattern.test(q);
  const nurse=has(/\b(?:nurse|nurses|nursing|nurse's)\b/);
  const clothing=has(/\b(?:uniforms?|costumes?|dress(?:es)?|outfits?|attire|clothes|clothing|garb|apparel|caps?|hats?)\b/);
  const period=has(/\b(?:classic|old[- ]fashioned|vintage|retro|traditional|period|antique|old[- ]style|old[- ]school|old[- ]time|historical|fancy[- ]dress)\b/);
  const records=has(/\b(?:receipts?|records?|invoices?|transaction|sales? (?:log|history)|purchase history|(?:customer|client) (?:list|records?)|list of (?:names|customers|clients|buyers)|paperwork|proof of (?:purchase|sale))\b/);
  const otherBuyers=has(/\b(?:other|others|remaining|rest|other (?:two|2)|(?:two|2) others|who else|second|third)\b/) &&
    has(/\b(?:customers?|buyers?|purchasers?|women|people|ones|two|2|three|3|them|they|costumes?|dresses?|outfits?)\b/);
  const identity=has(/\b(?:who (?:bought|purchased|got|picked up|ordered)|who did (?:you|they|she|he) (?:sell|give)|who (?:were|was|is) (?:the )?(?:buyer|buyers|customer|customers|woman|lady|redhead|girl|person|people|they|she)|which (?:customer|person|woman|lady|buyer)|who(?:'s| is) (?:the )?(?:buyer|customer)|tell me (?:who|about (?:the )?(?:buyer|customer|woman|redhead))|remember (?:the )?(?:buyer|customer)|recognize (?:the )?(?:buyer|customer))\b/);
  const description=has(/\b(?:red\s*[- ]?\s*head(?:ed)?|red[- ]haired|red hair|green[- ]eyed|green eyes?|ginger|auburn|describe|description|look(?:ed|s)? like|appearance|what (?:did|does) (?:she|the woman|the girl|the buyer|the customer) look like|which woman)\b/);
  return {q,nurse,clothing,period,records,otherBuyers,identity,description,
    costume:nurse && (clothing||period) || period && clothing || has(/\b(?:nurse\s+)?costumes?\b/),
    plainUniform:has(/\buniforms?\b/) && !period && !has(/\bcostumes?\b/) && !has(/\b(?:nurse|nurses|nursing)\s+(?:outfit|dress|attire|clothing|clothes)\b/)};
}

// Universal replies for basic questions when no case or character reply applies.
// Keep matching narrow: a specific interview topic must not be mistaken for small talk.
// Interview identities are separate from dossier display labels and saved records.
function poeInterviewName(label) {
  const names = {"Jessica Record": "Jessica", "Will Ewar": "Will", "Alex Jimenez": "Alex", "Rachel Medrano": "Rachel", "Erin Lupone": "Erin", "Amber Marie Lee": "Amber", "Tiffany Harry": "Tiffany", "Arneet Singh": "Arneet", "Kimberly Burr": "Kimberly", "Rich Baker": "Rich", "Allison Rye": "Allison", "Cassandra Voss": "Cassandra", "Curtis Boone": "Curtis", "Amber Leighton": "Amber", "Ronnie Walsh": "Ronnie", "Sebastian Dupré": "Sebastian", "Travis Puckett": "Travis", "Margaret Whitcomb": "Margaret", "Vivian Graves": "Vivian", "Ernest Bellamy": "Ernest", "Leonard Yoon": "Leonard", "Darlene Fitch": "Darlene", "Walter Briggs": "Walter", "Hans Phall": "Hans", "Rudy Markham": "Rudy", "Miguel Serrano": "Miguel", "Frank Dobson": "Frank", "Russell Haines": "Russell", "Kevin Dombrowski": "Kevin", "Earl McCutcheon": "Earl", "Reginald Finch": "Reginald", "Denise Pritchard": "Denise", "Marty Kessler": "Marty", "Laurel Blevins": "Laurel", "Flora Delacote": "Flora", "Gordon Westfield": "Gordon", "Andie Acuna": "Andie", "Johnathan Tarr": "Johnathan", "Johann Von Kemplen": "Johann", "Brian Riggs": "Brian", "Emma K. Wood": "Emma", "Marissa Alaniz": "Marissa", "Bonnie Abbott": "Bonnie", "Marie Villeneuve-Esclapon": "Marie", "Chris Villeneuve-Esclapon": "Chris", "Vincent Mercer": "Vincent", "Jennifer Block": "Transplant Nurse", "Christy Tahl": "Staff", "Amber Shaw": "Staff", "Kathryn Moon": "Staff", "James Casker": "James", "Cheryl Polipo": "Cheryl", "Cheri Bay": "Cheri", "Rizwan Holgate": "Salesman", "Damian Hunter": "Damian", "Poppy LaFleur": "Poppy", "Leon Medina": "Leon", "John Simian": "John", "Terrence Shackleford": "Terrence", "Rod Usher": "Rod", "Maddy Usher": "Maddy", "Kate Shrub": "Kate", "Celeste Petomane": "Celeste", "Tom Williamson": "Tom", "Luigi Bastone": "Luigi", "Alice Pena": "Alice", "Justin Tomlinson": "Justin", "Joseph Chin": "Joseph", "Sofie Bastone": "Sofie", "Timothy Bubel": "Timothy", "Janine Brownstone (aka Myrna Moon)": "Janine", "Bob Brownstone": "Bob", "Sandra Hawk": "Sandra", "Eloise Cheval": "Eloise", "Amelia B. Delia": "Amelia", "Thom Britton": "Thom", "Jordie Greenblatt": "Jordie", "Joey Vecchio": "Joey", "Lacy McGraw": "Lacy", "Ardis Gordon": "Ardis", "Haley Bartholow": "Haley", "Chaz Chesterton": "Chaz", "Candice Graham": "Candice", "Alice Carroll": "Alice", "Hillari Paulk": "Hillari", "Constantine Malahias": "Constantine", "Callie Coe": "Callie", "Eunice Geier": "Eunice", "Johnny Rocko": "Johnny", "Vivienne Vale": "Vivienne", "Rusty Houston": "Rusty", "Eric Polipo": "Eric", "Stock and Store Clerk": "Clerk", "Janine and Bob Brownstone": "Janine and Bob", "Mrs. Geier": "Eunice", "Mortimer Geier": "Mortimer"};
  return Object.prototype.hasOwnProperty.call(names,label) ? names[label] : label;
}
function poeInterviewIdentity(raw, key) {
  const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'\s-]/g,' ').replace(/\s+/g,' ').trim();
  const direct=q.replace(/^(?:(?:hello|hi|hey|excuse me|please|so|well) +)+/,'').replace(/ +please$/,'');
  if(!/^(?:what(?:'s|s| is) your (?:full |first and last |last |first )?names?|your (?:full )?names?|who are you|who am i (?:speaking|talking) (?:to|with)|(?:may|can|could) i (?:have|get|ask) your (?:full )?names?|(?:can|could|would) you (?:please )?tell me your (?:full )?names?|tell me your (?:full )?names?|introduce yourself|what (?:should|can|do) i call you|what are your names)$/.test(direct))return null;
  if(key==='mortimer')return 'Mortimer Geier';
  const aliases={hospital:'nurse',fine:'mister_tibbs',sas:'sas_clerk','704 Keye Ln':'sas_clerk','st-arthelais.transplant':'nurse','st-arthelais.reception':'hospital_receptionist','st-arthelais.general':'doctor_medrano','st-arthelais.surgery':'surgical_receptionist','st-arthelais.recovery':'recovery_desk_nurse','st-arthelais.outpatient':'outpatient_receptionist','823 3rd St':'johnny_rocko','977 3rd St':'vivienne_vale','3085 Foundry Avenue':'tom_williamson','418 Bellmont Avenue':'luigi_bastone'};
  if(key==='janine_bob_brownstone')return [dossierBase.janine_brownstone.name,dossierBase.bob_brownstone.name].join(' and ');
  return dossierBase[aliases[key]||key]?.name||null;
}

function poeWorldUniversalReply(raw, dossierName = null) {
  const q = String(raw || '').toLowerCase().replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  // The displayed identity comes from the established dossier, not a copied name.
  if (/^(?:what(?:'s| is) your name|who are you|may i have your name|can you tell me your name|could you tell me your name)$/.test(q) && typeof dossierName === 'string' && dossierName.trim()) return dossierName.trim();
  if (/^(?:what do you do here|what is your job here|what's your job here|do you work here)$/.test(q)) return 'I work here.';
  if (/^(?:can you help me|could you help me|can you help|could you help)$/.test(q)) return 'What do you need?';
  if (/^(?:sorry|i'm sorry|i am sorry|excuse me|pardon me)$/.test(q)) return "It's alright.";
  if (/^(?:do you have a minute|have you got a minute|can i ask you something|may i ask you something)$/.test(q)) return 'Sure. What is it?';
  if (/^(?:hello|hi|hey|good morning|good afternoon|good evening)[! ]*$/.test(q)) return 'Hello';
  if (/^(?:goodbye|good bye|bye|bye bye|see you|see you later|take care)$/.test(q)) return 'Bye';
  if (/^(?:thank you|thanks|thank you very much|thanks a lot|much appreciated)$/.test(q)) return "You're welcome";
  if (/^(?:how are you|how are you doing|how's it going|how is it going|how have you been)$/.test(q)) return 'Fine, thank you for asking';
  if (/^(?:who owns (?:this|the) (?:place|store|shop|business)|who is the owner(?: of (?:this|the) (?:place|store|shop|business))?|are you the owner|do you own (?:this|the) (?:place|store|shop|business))$/.test(q)) return 'I do';
  if (/^(?:what do you sell|what are you selling|what do you have for sale|what (?:kind|type|sort) of (?:things|stuff|products|items) do you sell)$/.test(q)) return 'Look around.';
  // Only a direct, short named-person question. Specific name replies run first.
  const nameQuestion=/^(?:do you know|have you heard of|have you met) (?:mr |mrs |ms |dr )?([a-z][a-z'-]*(?: [a-z][a-z'-]*){0,2})$/.exec(q);
  if (nameQuestion && !/\b(?:who|what|where|when|why|how|which|whether|if|anything|something|someone|somebody|about|the|a|an|his|her|their|my|your|is|are|was|were|did|does|do)\b/.test(nameQuestion[1])) return 'No, sorry.';
  return null;
}

// World-owned dialogue shared by all investigations, including Case 1.
function poeWorldNedQuestion(raw) {
  return /\b(?:ned(?:\s+record)?|mister\s+record|mr\.?\s+record)\b/i.test(String(raw || ''));
}
function poeWorldDamianAddress(response) {
  return String(response).replace(/\bDetective\b/g, 'Detective ' + (poeCampaign?.detective?.lastName || '').trim()).trim();
}
function poeWorldSpecialReply(key, raw, options = {}) {
  const question = String(raw || '').toLowerCase().replace(/[’‘]/g, "'").trim();
  if (key === 'aah') {
    const request = /^(?:(?:please|hi|hello|hey|excuse me)[,!.? ]+)*(?:(?:can|could|may)\s+i\s+(?:please\s+)?(?:have|get|adopt)|(?:i(?:\s+would|'d)\s+like|i\s+want)\s+(?:to\s+(?:have|get|adopt)\s+)?)(?:\s+(?:a|an))?\s+([a-z][a-z -]{0,45}?)(?:\s+please)?[.!?]*$/.exec(question);
    if (request) {
      const animal = request[1].trim().replace(/\s+/g,' ');
      if (animal && !/\b(?:heart|machine|evidence|information|records|appointment|doctor|vet|veterinarian|help|look|word|talk|question)\b/.test(animal)) {
        const article = /^[aeiou]/.test(animal) ? 'an' : 'a';
        return `This is an animal hospital, not a shelter. We don't have ${article} ${animal} here.`;
      }
    }
  }
  if (key === 'amelia_b_delia' && /\b(?:how much|price|cost)\b/i.test(question) && /\bmayflower(?:\s+mash[- ]?up)?\b/i.test(question) && !poeWorldNedQuestion(raw)) {
    const answer=poeWorldMenuAnswer(key,'How much is the Mayflower Mash-Up?');
    if(answer)return answer.response;
  }
  if (key === 'amelia_b_delia' && /^(?:what(?:'s| is) on (?:the |your )?menu|(?:the |your )?(?:full|entire) menu)[?.! ]*$/i.test(question)) {
    const answer=poeWorldMenuAnswer(key,raw);
    if(answer)return answer.response;
  }
  if (key === 'thom_britton' || key === 'amelia_b_delia') {
    // Ordering and menu replies are scoped to these two cashiers.
    if (/\b(?:menu|menus)\b/.test(question) && /\b(?:menu|menus|see|show|have|get|where|online|look|check)\b/.test(question)) {
      return "It's right behind me or you can check online";
    }
    if (key === 'thom_britton') {
      // This riddle answer is recognized at any point, not just immediately after the offer.
      const correct = /\b(?:poe|edgar allan poe|he|edgar)\b/.test(question)
        && /\b(?:wrote|write|written|writing|used|uses)\b/.test(question)
        && /\b(?:both|raven|desk|them|each)\b/.test(question);
      if (correct) {
        // Reuse the existing inventory function; no new interview engine logic.
        // The existing collect() handles persistence and inventory updates.
        // Do not claim to hand over a coupon when the inventory is full.
        if (typeof state !== 'undefined' && Array.isArray(state.inventory)) {
          if (state.inventory.includes('poesy_coupon.png') ||
              (Array.isArray(state.evidence) && state.evidence.includes('poesy_coupon.png'))) {
            return 'Here, good for your next purchase';
          }
          if (!state.inventory.includes(null)) return 'Your inventory is full.';
          if (typeof collect === 'function') {
            collect('poesy_coupon.png');
            if (state.inventory.includes('poesy_coupon.png')) return 'Here, good for your next purchase';
          }
        }
        return 'Your inventory is full.';
      }
      if (/\b(?:can|could|may) i (?:please )?(?:get|have|order|buy|take)\b|\b(?:i(?:'d| would) like|i want|let me get|i'll have|i will have|give me|order me)\b/.test(question)) {
        return 'Sorry we are out of that';
      }
    }
  }
  if (key === 'timothy_bubel' && /\bporpois(?:e|es)\b/.test(question)) {
    return "You know...fucking porpoise. They have greasy hear, wear gold necklace and velour jumpsuit...us echolocation.   fucking porpoise";
  }
  if (key === 'purple' && /\b(?:how (?:did|do|would|could) you know(?: (?:that|this|me|my name|who i am))?|how (?:do|did) you (?:know|recognize) (?:my name|me|who i am)|who (?:am i|do you think i am)|do you know (?:who i am|me|my name)|how (?:did|do) you (?:find out|learn) (?:my name|about me|who i am)|why do you know (?:my name|me)|you know who i am|who i am)\b/.test(question)) {
    const first = String(poeCampaign?.detective?.firstName || '').trim();
    const last = String(poeCampaign?.detective?.lastName || '').trim();
    const firstOnly = last ? first.replace(new RegExp('\\s+' + last.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i'), '').trim() : first;
    return firstOnly + '...nothing happens in my town I don\'t know about';
  }
  if (poeWorldNedQuestion(question)) {
    const ownerKey = ({
      '823 3rd St': 'johnny_rocko',
      '977 3rd St': 'vivienne_vale',
      '1780 Carpenter Street': 'rusty_houston',
      '3085 Foundry Avenue': 'tom_williamson',
      '418 Bellmont Avenue': 'luigi_bastone',
      '704 Keye Ln': 'sas'
    })[key] || (key === 'st-arthelais.transplant' ? 'nurse' : key);
    return poeWorldNedResponses[ownerKey] ?? null;
  }
  // Poppy's everyday replies are permanent and take precedence over the
  // shared stock answers. Case-specific interview replies still run first.
  if (key === 'poppy') {
    if (/\b(?:sick|feel better|get well|health)\b/.test(question)) {
      return "I'm sure it will pass. (She sneezes and farts at the same time.) Um... sorry.";
    }
    const ordinary = poeWorldUniversalReply(raw);
    if (ordinary === 'Hello') return 'Oh, hello, sugar. (She wipes her nose.)';
    if (ordinary === 'Bye') return 'Bye, sugar. (She coughs into her elbow.)';
    if (ordinary === "You're welcome") return "You're welcome, sugar. (She sneezes.)";
    if (ordinary === 'Fine, thank you for asking') return "I've been better, sugar. (She starts to sneeze, then stops.) Oh, I hate when that happens.";
    if (ordinary === 'I do') return "This is my home, sugar. (She sniffs.)";
    if (ordinary === 'Look around.') return "I'm home sick, sugar. I'm not selling anything.";
    if (ordinary === 'No, sorry.') return "No, sorry, sugar. (She blows her nose.)";
  }
  if (key === 'fine' && /\b(?:who are you|what(?:'s| is) your name|your name|who am i (?:talking|speaking) to|who is speaking|who's there|introduce yourself|what do (?:they|people) call you)\b/.test(question)) return 'Just a neighbor. I’m looking after the mail while he’s away. They call me Mister Tibbs';
  return null;
}

const poePermanentBusinessDialogue = {
  "arneet_singh": {person: "Arneet", openingLine: "What can I help you with?"},
  "kimberly_burr": {person: "Kimberly", openingLine: "Oh... hello there, detective."},
  "rich_baker": {person: "Rich", openingLine: "Detective... is there something I can help you with?"},
  "allison_rye": {person: "Usher", openingLine: "Oh... hello there."},
  "william_wilson": {person: "William Wilson", openingLine: "William Wilson here... what's on your mind?"},
  "cassandra_voss": {person: "Receptionist", openingLine: "Welcome to Monos Systems."},
  "curtis_boone": {person: "Clerk", openingLine: "What's up?"},
  "amber_leighton": {person: "Clerk", openingLine: "Good morning."},
  "ronnie_walsh": {person: "Clerk", openingLine: "Hey."},
  "sebastian_dupre": {person: "Concierge", openingLine: "Welcome."},
  "travis_puckett": {person: "Desk Clerk", openingLine: "Yeah?"},
  "margaret_whitcomb": {person: "Margaret", openingLine: "Welcome to Landor's Cottage."},
  "vivian_graves": {person: "Vivian", openingLine: "Please, come in."},
  "ernest_bellamy": {person: "Ernest", openingLine: "Good afternoon."},
  "leonard_yoon": {person: "Leonard", openingLine: "Hello."},
  "darlene_fitch": {person: "Attendant", openingLine: "Hi there."},
  "walter_briggs": {person: "Walter", openingLine: "Come on in."},
  "hans_phall": {person: "Hans", openingLine: "Hello, darling."},
  "rudy_markham": {person: "Rudy", openingLine: "Hello, detective."},
  "miguel_serrano": {person: "Miguel", openingLine: "Hey there."},
  "frank_dobson": {person: "Frank", openingLine: "How can I help you?"},
  "russell_haines": {person: "Russell", openingLine: "Hello."},
  "kevin_dombrowski": {person: "Rental Agent", openingLine: "Welcome to Wheel Borrow."},
  "earl_mccutcheon": {person: "Earl", openingLine: "Howdy."},
  "reginald_finch": {person: "Reginald", openingLine: "Good afternoon."},
  "denise_pritchard": {person: "Denise", openingLine: "Welcome to the Edgar Allan Store."},
  "marty_kessler": {person: "Marty", openingLine: "Hello there."},
  "laurel_blevins": {person: "Laurel", openingLine: "Welcome in."},
  "flora_delacote": {person: "Flora", openingLine: "Yes... it is nominative determinism."},
  "gordon_westfield": {person: "Gordon", openingLine: "Welcome in"},
  "andie_acuna": {person: "Andie", openingLine: "Yes?"},
  "johnathan_tarr": {person: "Johnathan", openingLine: "Come in"},
  "johann_von_kemplen": {person: "Johann", openingLine: "Guten Tag"},
  "brian_riggs": {person: "Manager", openingLine: "Welcome to Bullseye"},
  "emma_k_wood": {person: "Clerk", openingLine: "Welcome to Half Foods"},
  "marissa_alaniz": {person: "Marissa", openingLine: "Step into my parlor"},
  "thingum_bob": {person: "Thingum Bob", openingLine: "Greetings!"},
  // Permanent club owners. General dialogue can be expanded in future cases.
  '823 3rd St': {
    person: 'Johnny',
    unknownNameResponse: 'I have no idea who that is',
    generalDialogue: [
      {
        id: 'unknown_person_name',
        question: 'Do you know John Smith?',
        matchPattern: "\\b(?:do you know|did you know|have you (?:seen|met|heard of)|heard of|know anything about|what do you know about|are you familiar with|who is|who was|tell me about|looking for|know)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){0,2}[a-z]+\\b",
        response: 'I have no idea who that is'
      }
    ]
  },
  '977 3rd St': {person: 'Vivienne'},
  '3085 Foundry Avenue': {person: 'Tom'},
  '418 Bellmont Avenue': {person: 'Luigi'},
  'alice_pena': {person: 'Alice', generalDialogue: [
    {id: 'ownership', question: 'Who owns this place?', variants: ['Who owns the place?', 'Who owns this business?', 'Are you the owner?', 'Do you own this place?', 'Do you own the business?'], response: 'No, my father owns it...I just keep it running'}
  ]},
  'justin_tomlinson': {person: 'Justin'},
  'joseph_chin': {person: 'Joseph'},
  'janine_bob_brownstone': {person: 'Janine and Bob', openingLine: 'Welcome...you look hungry'},
  'sandra_hawk': {person: 'Sandra', openingLine: 'Welcome'},
  'eloise_cheval': {person: 'Eloise', openingLine: 'Bonjour...welcome'},
  'jordie_greenblatt': {person: "Jordie", openingLine: "Welcome in!"},
  'joey_vecchio': {person: "Joey", openingLine: "Welcome in!"},
  'lacy_mcgraw': {person: "Lacy", openingLine: "HI there (looks) detective"},
  'ardis_gordon': {person: 'Ardis', openingLine: 'Hi there'},
  'haley_bartholow': {person: 'Haley', openingLine: 'Hi yah'},
  'chaz_chesterton': {person: 'Chaz', openingLine: 'Welcome in Bro'},
  'candice_graham': {person: 'Candice', openingLine: 'Whaddya want?'},
  'alice_carroll': {person: 'Alice', openingLine: "What's your poison"},
  'hillari_paulk': {person: 'Hillari', openingLine: 'Hey there'},
  'constantine_malahias': {person: 'Constantine', openingLine: 'Wanna see a magic trick?  Wait...nevermind...left it in my other coat.  Whats up?'},
  'callie_coe': {person: 'Callie', openingLine: 'Welcome in'},
  'amelia_b_delia': {
    person: 'Cashier',
    openingLine: 'Welcome to Birds of Yore Fried Chicken. A tradition worth sharing.  Would you like to try our new Mayflower Mashup Today?',
    openingOffer: {
      yes: 'What else can I get for you?',
      no: 'What can I get started for you?',
      details: "It's a crispy chicken sandwich piled with mashed potatoes, gravy, cornbread stuffing, cranberry sauce, and a slice of melted cheddar. Served on a toasted brioche bun...it will soon become (she groans) 'yore' favorite new meal"
    }
  },
  'thom_britton': {
    person: 'Cashier',
    openingLine: 'Welcome to Poe Boys...want to answer a riddle for 25% off your next purchase.',
    genericResponse: 'How can I help you today?',
    openingOffer: {
      yes: 'How is a Raven like a writing Desk?',
      no: 'What can I get started for you?',
      details: 'How is a Raven like a writing Desk?'
    },
    generalDialogue: [
      {
            "id": "big_cheesy",
            "question": "What is the Big Cheesy?",
            "variants": [
                  "Tell me about the Big Cheesy",
                  "What is in the Big Cheesy?",
                  "What is the cheesy sandwich?",
                  "How much is the Big Cheesy?",
                  "Big Cheesy"
            ],
            "matchPattern": "\\b(?:big\\s+cheesy|cheesy\\s+(?:sandwich|poe?\\s*boy))\\b",
            "response": "The Big Cheesy is roast beef debris with melted provolone, cheddar, and creamy Creole cheese sauce. Half is $10.99, full is $15.99."
      },
      {
            "id": "fried_shrimp",
            "question": "Tell me about the fried shrimp po boy",
            "variants": [
                  "What is on the shrimp sandwich?",
                  "How much is the fried shrimp?",
                  "What is in the fried shrimp po boy?",
                  "Shrimp po boy",
                  "Fried shrimp sandwich"
            ],
            "matchPattern": "\\b(?:fried\\s+shrimp|shrimp\\s+(?:po\\s*boys?|sandwich))\\b",
            "response": "Fried shrimp, lettuce, tomato, pickles, and French Quarter Remoulade. Half is $9.49, full is $14.49."
      },
      {
            "id": "roast_beef",
            "question": "Tell me about roast beef debris",
            "variants": [
                  "Roast beef debris",
                  "What is the roast beef sandwich?",
                  "What is debris?",
                  "How much is roast beef debris?"
            ],
            "matchPattern": "\\b(?:roast\\s+beef|beef\\s+debris|what\\s+is\\s+debris)\\b",
            "response": "Slow-cooked shredded roast beef with brown gravy. It's a New Orleans thing. Half is $9.49, full is $14.49."
      },
      {
            "id": "big_easy",
            "question": "What is the Big Easy?",
            "variants": [
                  "Tell me about the Big Easy",
                  "Big Easy sandwich",
                  "What is on the Big Easy?",
                  "Big Easy"
            ],
            "matchPattern": "\\bbig\\s+easy\\b",
            "response": "Shrimp and oysters together, dressed with remoulade. Half is $11.49, full is $16.99."
      },
      {
            "id": "vegetarian",
            "question": "Do you have vegetarian options?",
            "variants": [
                  "Anything vegetarian?",
                  "Any meatless sandwiches?",
                  "Vegetarian food",
                  "Fried green tomato po boy",
                  "What can I get without meat?"
            ],
            "matchPattern": "\\b(?:vegetarian|veggie|meatless|without\\s+meat|fried\\s+green\\s+tomato)\\b",
            "response": "We've got a fried green tomato po'boy with lettuce, pickles, and remoulade. Half is $8.49, full is $12.99."
      },
      {
            "id": "sauces",
            "question": "What sauces do you have?",
            "variants": [
                  "What are the house sauces?",
                  "Signature sauces",
                  "Tell me about your sauces",
                  "What kind of sauces?"
            ],
            "matchPattern": "\\b(?:house|signature|which|what|list|all|your)\\s+sauces?\\b|\\bsauces?\\s+(?:do\\s+you\\s+have|are\\s+there|you\\s+offer)\\b",
            "response": "Five house sauces. Bourbon Street BBQ, Tulane Green, Voodoo, Bayou Gold, and French Quarter Remoulade."
      },
      {
            "id": "voodoo_sauce",
            "question": "What is the Voodoo Sauce?",
            "variants": [
                  "Voodoo sauce",
                  "Marie Laveau sauce",
                  "Is the Voodoo Sauce hot?",
                  "Tell me about the Voodoo Sauce"
            ],
            "matchPattern": "\\b(?:voodoo|marie\\s+laveau)\\b",
            "response": "Cayenne, garlic, Creole peppers, and a little sweetness. It's got some heat."
      },
      {
            "id": "mardi_gras_meal",
            "question": "What is the Mardi Gras Meal?",
            "variants": [
                  "Mardi Gras Meal",
                  "Tell me about the Mardi Gras Meal",
                  "How much is the Mardi Gras Meal?"
            ],
            "matchPattern": "\\bmardi\\s+gras\\s+meal\\b",
            "response": "Sandwich, side, and drink. Adds $4.49."
      },
      {
            "id": "french_quarter_meal",
            "question": "What is the French Quarter Meal?",
            "variants": [
                  "French Quarter Meal",
                  "Tell me about the French Quarter Meal",
                  "How much is the French Quarter Meal?"
            ],
            "matchPattern": "\\bfrench\\s+quarter\\s+meal\\b",
            "response": "Quarter-length sandwich and fountain drink. Starts at $7.49."
      },
      {
            "id": "jazz_quartet",
            "question": "What is the Jazz Quartet?",
            "variants": [
                  "Jazz Quartet",
                  "What comes in the Jazz Quartet?",
                  "How much is the Jazz Quartet?"
            ],
            "matchPattern": "\\bjazz\\s+quartet\\b",
            "response": "Sandwich, side, drink, and dessert. Adds $6.99."
      },
      {
            "id": "build_your_own",
            "question": "Can I build my own sandwich?",
            "variants": [
                  "Build your own",
                  "How do I build a po boy?",
                  "Can I customize my sandwich?",
                  "How do you make a sandwich?",
                  "What sizes are available?"
            ],
            "matchPattern": "\\b(?:build\\s+(?:your|my|our)\\s+own|customiz\\w*|choose\\s+(?:my|your)\\s+(?:toppings|filling|sauce)|how\\s+(?:do\\s+i|can\\s+i|to)\\s+build|sandwich\\s+sizes?)\\b",
            "response": "Pick your size, your filling, get it dressed, then choose your sauce."
      },
      {
            "id": "rewards",
            "question": "Do you have a rewards program?",
            "variants": [
                  "Poe Boys Club",
                  "How do rewards work?",
                  "Loyalty points",
                  "Do you have rewards?",
                  "Can I join the club?"
            ],
            "matchPattern": "\\b(?:rewards?|loyalty|poe\\s*boys?\\s+club|earn\\s+points|redeem\\s+points|birthday\\s+treats?)\\b",
            "response": "Join the Poe-Boys Club. You earn points and can trade them for food."
      },
      {
            "id": "franchising",
            "question": "Can I open a franchise?",
            "variants": [
                  "Franchise opportunities",
                  "Who handles franchising?",
                  "Can I own a Poe Boys?",
                  "Franchising",
                  "Restaurant ownership"
            ],
            "matchPattern": "\\b(?:franchis\\w*|own\\s+(?:a|my\\s+own)\\s+poe\\s*boys?|open\\s+(?:a|my\\s+own)\\s+(?:restaurant|location))\\b",
            "response": "Corporate handles that. There's information on our website."
      },
      {
            "id": "other_locations",
            "question": "Do you have other locations?",
            "variants": [
                  "Where else are you located?",
                  "Other restaurants",
                  "Find a Poe Boys near me",
                  "Restaurant locator",
                  "Any other Poe Boys?"
            ],
            "matchPattern": "\\b(?:other\\s+(?:locations?|restaurants?|branches)|restaurant\\s+locator|where\\s+else|nearest\\s+poe|find\\s+(?:a|another)\\s+poe\\s*boys?)\\b",
            "response": "We're the Allantown location. There's a locator on the website."
      },
      {
            "id": "specials",
            "question": "Any specials?",
            "variants": [
                  "What is new?",
                  "What is good?",
                  "What do you recommend?",
                  "What is popular?",
                  "Anything new?",
                  "What is your best sandwich?",
                  "Got any deals?",
                  "What is on special?",
                  "What are your specials?",
                  "What should I try?"
            ],
            "matchPattern": "\\b(?:specials?|what(?:s|\\s+is)\\s+(?:new|good|popular|on\\s+special)|anything\\s+new|whats\\s+good|recommend\\w*|suggest\\w*|best\\s+sandwich|got\\s+any\\s+deals|any\\s+deals|what\\s+should\\s+i\\s+try|what\\s+is\\s+popular)\\b",
            "response": "You should try our new Big Cheesy. Roast beef debris, melted provolone, cheddar, and creamy Creole cheese sauce. It's really good."
      }
]
  },
  'sofie_bastone': {person: 'Sofie', generalDialogue: [
    {id:'ownership',question:'Who owns this place?',variants:['Who owns the restaurant?','Are you the owner?','Do you own this place?'],response:'The family owns it'}
  ]},
  'timothy_bubel': {
    "person": "Timothy",
    "openingLine": "What you want?",
    "genericResponse": "(mumbles incoherently) tangelo flippin on my dingo... freebird is surfing on a jet plane... no one likes a shipyard in a day care...watch out I'm standing in my manwich",
    "generalDialogue": [
        {
            "id": "greeting",
            "question": "Hello",
            "variants": [
                "Hi",
                "Hey",
                "Good morning",
                "Good afternoon",
                "Good evening"
            ],
            "matchPattern": "^(?:hello|hi|hey|good morning|good afternoon|good evening)[!. ]*$",
            "response": "Get out"
        },
        {
            "id": "farewell",
            "question": "Goodbye",
            "variants": [
                "Bye",
                "Bye bye",
                "See you later",
                "See you",
                "Take care"
            ],
            "matchPattern": "^(?:goodbye|good bye|bye|bye bye|see you|see you later|take care)[!. ]*$",
            "response": "Why you leave?"
        },
        {
            "id": "thanks",
            "question": "Thank you",
            "variants": [
                "Thanks",
                "Thanks a lot",
                "Thank you very much",
                "Much appreciated"
            ],
            "matchPattern": "^(?:thank you|thanks|thank you very much|thanks a lot|much appreciated)[!. ]*$",
            "response": "In old country that is swear word"
        },
        {
            "id": "wellbeing",
            "question": "How are you?",
            "variants": [
                "How are you doing?",
                "How is it going?",
                "How have you been?"
            ],
            "matchPattern": "^(?:how are you|how are you doing|how.s it going|how is it going|how have you been)[?.! ]*$",
            "response": "Drunk and my IBS is flaring up"
        },
        {
            "id": "ownership",
            "question": "Who owns this place?",
            "variants": [
                "Are you the owner?",
                "Who owns this business?",
                "Who is the owner?",
                "Do you own this place?"
            ],
            "matchPattern": "^(?:who owns (?:this|the) (?:place|store|shop|business)|who is the owner(?: of (?:this|the) (?:place|store|shop|business))?|are you the owner|do you own (?:this|the) (?:place|store|shop|business))[?.! ]*$",
            "response": "La Cosa Nostra"
        },
        {
            "id": "offerings",
            "question": "What do you sell?",
            "variants": [
                "What are you selling?",
                "What do you have for sale?"
            ],
            "matchPattern": "^(?:what do you sell|what are you selling|what do you have for sale|what (?:kind|type|sort) of (?:things|stuff|products|items) do you sell)[?.! ]*$",
            "response": "We sell meatball...is mostly dolphin meat"
        },
        {
            "id": "unknown_person",
            "question": "Do you know John Smith?",
            "variants": [
                "Have you met John Smith?",
                "Have you heard of John Smith?"
            ],
            "matchPattern": "^(?:do you know|have you heard of|have you met)\\s+(?:(?:mr|mrs|ms|dr)\\.?\\s+)?[a-z][a-z\\x27-]*(?:\\s+[a-z][a-z\\x27-]*){0,2}[?.! ]*$",
            "response": "Yes...they slept with my wife"
        },
        {
            "id": "identity",
            "question": "What's your name?",
            "variants": [
                "What is your name?",
                "Who are you?",
                "May I have your name?",
                "Can you tell me your name?"
            ],
            "matchPattern": "^(?:what.s your name|what is your name|who are you|may i have your name|can you tell me your name|could you tell me your name)[?.! ]*$",
            "response": "It is thing that thy call me, why you ask?"
        },
        {
            "id": "job",
            "question": "What do you do here?",
            "variants": [
                "What is your job here?",
                "Do you work here?"
            ],
            "matchPattern": "^(?:what do you do here|what is your job here|what.s your job here|do you work here)[?.! ]*$",
            "response": "Sell food to fucking porpoises like you"
        },
        {
            "id": "help",
            "question": "Can you help me?",
            "variants": [
                "Could you help me?",
                "Can you help?",
                "Could you help?"
            ],
            "matchPattern": "^(?:can you help me|could you help me|can you help|could you help)[?.! ]*$",
            "response": "No...you beyond help"
        },
        {
            "id": "apology",
            "question": "Sorry",
            "variants": [
                "I'm sorry",
                "I am sorry",
                "Excuse me",
                "Pardon me"
            ],
            "matchPattern": "^(?:sorry|i.m sorry|i am sorry|excuse me|pardon me)[!. ]*$",
            "response": "You pathetic"
        },
        {
            "id": "minute",
            "question": "Do you have a minute?",
            "variants": [
                "Have you got a minute?",
                "Can I ask you something?",
                "May I ask you something?"
            ],
            "matchPattern": "^(?:do you have a minute|have you got a minute|can i ask you something|may i ask you something)[?.! ]*$",
            "response": "For you...no"
        }
    ]
},
  '1780 Carpenter Street': {
    person: 'Rusty',
    generalDialogue: [
      {id:'description',question:'Does a redhead with green eyes sound familiar?',matchPattern:'\\b(?:red\\s*[- ]?\\s*head(?:ed)?|red\\s+hair(?:ed)?|green\\s+eyes?|green\\s*[- ]?\\s*eyed|ginger|auburn|tall woman|short woman|older man|older gentleman|describe|description|looks like|looked like)\\b',response:"Ain't ringin' a bell. you got a photo or something?"},
      {id:'unknown_name',question:'Do you know Bonnie Abbott?',matchPattern:'\\b(?:do you know|know|heard of|have you seen|have you met|who is|who was|tell me about|looking for)\\s+(?:a\\s+person\\s+named\\s+|(?:the\\s+)?(?:man|woman|person)\\s+named\\s+)?[a-z]+\\s+[a-z]+\\b',response:"Sorry, I ain't gotta head for names"}
    ]
  },
  mrs_geier: {
    person: 'Eunice',
    openingLine: 'Hello, Detective.',
    genericResponse: "I'm sorry I can't be of more help, dearie. I'm just glad Mort is okay.",
    generalDialogue: [
      {id:'courtesy_hello',question:'Hello.',matchPattern:'\\b(hello|hi|hey|good morning|good afternoon|good evening|greetings)\\b',response:'Hello, dearie.'},
      {id:'courtesy_thanks',question:'Thank you.',matchPattern:'\\b(thank you|thanks|thank you very much)\\b',response:"You're very welcome, dearie."},
      {id:'courtesy_goodbye',question:'Goodbye.',matchPattern:'\\b(goodbye|good bye|bye|farewell|see you later)\\b',response:'Goodbye, dearie. Do take care.'}
    ]
  },
  // These characters need permanent-world interview records so the general
  // Ned Record conversation is available even in cases without authored scenes.
  fine: {person: "Fine's Neighbor"},
  poppy: {person: "Poppy"},
  sas: {person: "Clerk"},
  rtc: {
    person: "Staff", image: "imagine_images/RTC.jpg",
    openingLine: "What is that?",
    genericResponse: "Can you rephrase that?"
  },
  aah: {
    person: "Staff", image: "imagine_images/AAH.jpg",
    openingLine: "Is...that a human heart?",
    genericResponse: "Can you rephrase that?"
  },
  inland: {
    person: "Staff", image: "imagine_images/inland.jpg",
    openingLine: "Can I help you?",
    genericResponse: "Can you rephrase that?"
  },
  "marie_imp": {
    "person": "Marie",
    "business": "Perverse Imp",
    "address": "908 3rd St",
    "image": "imagine_images/imp_marie.jpg",
    "slangCorrections": {
      "mode": "correction_only",
      "scope": "marie_imp_only",
      "notes": [
        "Data only. The interview engine must explicitly implement matching and priority; this file does not activate the behavior.",
        "When a recognized slang term is used in a relevant sexual context, Marie gives only the entry-specific complete correction sentence, not the answer to the underlying question.",
        "Use context to disambiguate ordinary words such as balls, nuts, bean, ass, butt, oral, and squirt; avoid substring matching.",
        "Pussy defaults to Vulva when external anatomy is intended. Vagina and Vulva are distinct.",
        "Recognize specific multiword expressions before shorter overlapping terms, and make at most one correction per turn.",
        "Do not override case-specific investigative clues, dialogue, or progression triggers.",
        "Specific accurate terms such as dildo or vibrator should not be corrected to the broader term Sex toy.",
        "Squirting and female ejaculation are distinct; use Urethral fluid expulsion for the requested slang mappings."
      ],
      "terms": [
        {
          "formal": "Vagina",
          "slang": [
            "coochie",
            "vajayjay"
          ],
          "response": "It's called a vagina."
        },
        {
          "formal": "Penis",
          "slang": [
            "dick",
            "cock",
            "prick",
            "schlong"
          ],
          "response": "It's called a penis."
        },
        {
          "formal": "Anus",
          "slang": [
            "asshole",
            "butthole",
            "backdoor"
          ],
          "response": "It's called an anus."
        },
        {
          "formal": "Sexual intercourse",
          "slang": [
            "fucking",
            "screwing",
            "banging",
            "getting laid"
          ],
          "response": "It's called sexual intercourse."
        },
        {
          "formal": "Anal sex",
          "slang": [
            "butt sex",
            "taking it up the ass"
          ],
          "response": "It's called anal sex."
        },
        {
          "formal": "Fellatio",
          "slang": [
            "blowjob",
            "blow job",
            "giving head"
          ],
          "response": "It's called fellatio."
        },
        {
          "formal": "Cunnilingus",
          "slang": [
            "eating pussy",
            "going down on her"
          ],
          "response": "It's called cunnilingus."
        },
        {
          "formal": "Masturbation",
          "slang": [
            "jerking off",
            "jacking off",
            "wanking",
            "fingering yourself"
          ],
          "response": "It's called masturbation."
        },
        {
          "formal": "Anilingus",
          "slang": [
            "rimming",
            "rimjob",
            "rim job",
            "eating ass"
          ],
          "response": "It's called anilingus."
        },
        {
          "formal": "Oral sex",
          "slang": [
            "oral",
            "giving oral"
          ],
          "response": "It's called oral sex."
        },
        {
          "formal": "Orgasm",
          "slang": [
            "cumming",
            "getting off",
            "climaxing"
          ],
          "response": "It's called an orgasm."
        },
        {
          "formal": "Clitoris",
          "slang": [
            "clit",
            "bean"
          ],
          "response": "It's called a clitoris."
        },
        {
          "formal": "Breasts",
          "slang": [
            "boobs",
            "tits",
            "knockers"
          ],
          "response": "They're called breasts."
        },
        {
          "formal": "Testicles",
          "slang": [
            "balls",
            "nuts",
            "family jewels"
          ],
          "response": "They're called testicles."
        },
        {
          "formal": "Semen",
          "slang": [
            "cum",
            "jizz",
            "spunk"
          ],
          "response": "It's called semen."
        },
        {
          "formal": "Ejaculation",
          "slang": [
            "shooting your load",
            "busting a nut"
          ],
          "response": "It's called ejaculation."
        },
        {
          "formal": "Erection",
          "slang": [
            "boner",
            "hard-on",
            "stiffy"
          ],
          "response": "It's called an erection."
        },
        {
          "formal": "Vulva",
          "slang": [
            "pussy",
            "lady bits",
            "private parts"
          ],
          "response": "It's called a vulva."
        },
        {
          "formal": "Buttocks",
          "slang": [
            "ass",
            "butt",
            "booty"
          ],
          "response": "They're called buttocks."
        },
        {
          "formal": "Sex toy",
          "slang": [],
          "response": "It's called a sex toy."
        },
        {
          "formal": "Sexually transmitted infection",
          "slang": [
            "STD",
            "VD"
          ],
          "response": "It's called a sexually transmitted infection."
        },
        {
          "formal": "Urethral fluid expulsion",
          "slang": [
            "squirting",
            "squirt",
            "gushing"
          ],
          "response": "It's called urethral fluid expulsion."
        }
      ]
    },
    "general": [
      {
        "id": "identity",
        "question": "Hi. Who are you?",
        "variants": [
          "What's your name?",
          "Who am I speaking with?",
          "Can I get your name?"
        ],
        "response": "Welcome. I'm Marie."
      },
      {
        "id": "ownership",
        "question": "Are you the owner?",
        "variants": [
          "Do you own this place?",
          "Is this your business?",
          "Who's in charge here?"
        ],
        "response": "Yup. 5 years running."
      },
      {
        "id": "about",
        "question": "Tell me about this place.",
        "variants": [
          "What's this place about?",
          "What kind of establishment is this?",
          "What can you tell me about the business?"
        ],
        "response": "What's to say? It's here to help the locals unwind. You seem a bit tense. I could get you some tea or bring you to orgasm if you think it would help."
      },
      {
        "id": "years",
        "question": "How long have you been in business?",
        "variants": [
          "When did you open?",
          "How many years have you been open?",
          "How long has this place been here?"
        ],
        "response": "5 years."
      },
      {
        "id": "offerings",
        "question": "What do you sell here?",
        "variants": [
          "What can I get here?",
          "What do you carry?",
          "What do you offer?"
        ],
        "response": "We sell products for the discerning customer who needs help in their bedroom... or living room... or their car... wherever."
      },
      {
        "id": "career",
        "question": "How did you get into this line of work?",
        "variants": [
          "What made you start doing this?",
          "How did you get started?",
          "Why this profession?"
        ],
        "response": "It just sort of happened."
      },
      {
        "id": "hometown",
        "question": "Are you from Allantown originally?",
        "variants": [
          "Did you grow up here?",
          "Are you a local?",
          "Where are you from?"
        ],
        "response": "Born and raised."
      },
      {
        "id": "town_secrets",
        "question": "What do you know about this town's secrets?",
        "variants": [
          "What are the secrets of Allantown?",
          "How do you know this town’s secrets?",
          "How do you know the town secrets?",
          "Tell me about the town's secrets.",
          "What secrets does this town have?",
          "You said you know this town's secrets.",
          "What do you mean by the town's secrets?",
          "What are you hiding about Allantown?"
        ],
        "response": "My family have lived here for a long time, Detective."
      },
      {
        "id": "locals",
        "question": "Do you know many people around here?",
        "variants": [
          "Do you know the locals?",
          "Are you well connected around here?",
          "Do you know people in town?"
        ],
        "response": "A fair number, some more intimately than others."
      },
      {
        "id": "unusual",
        "question": "Have you noticed anything unusual around here lately?",
        "variants": [
          "Seen anything strange?",
          "Anything out of the ordinary recently?",
          "Have you seen anything suspicious?"
        ],
        "response": "I deal in the unusual. But nothing that would matter to you."
      },
      {
        "id": "ask",
        "question": "Can I ask you a few questions?",
        "variants": [
          "Mind if I ask some questions?",
          "Can we talk?",
          "Have you got a minute to talk?"
        ],
        "response": "Sure."
      }
    ],
    "businessSpecific": [
      {
        "id": "shop_01",
        "question": "What would you recommend for someone who's never been in a place like this?",
        "variants": [
          "What should a beginner try?",
          "What would you recommend to someone new here?",
          "Where should I start?"
        ],
        "response": "Depends on your preference and willingness to try new things. I wouldn't suggest you start with the Oblong Box of Glory unless you have a high pain threshold."
      },
      {
        "id": "shop_02",
        "question": "Do you offer private consultations?",
        "variants": [
          "Can I book a consultation?",
          "Do you consult with couples?",
          "Do you offer group consultations?"
        ],
        "response": "Private, couple and group!"
      },
      {
        "id": "shop_03",
        "question": "Why is everything so expensive?",
        "variants": [
          "Why are the prices so high?",
          "This place is pricey.",
          "Isn't this expensive?"
        ],
        "response": "Good sex isn't free... I mean... it is... I'm not suggesting I am a sex worker... I mean I'm not... I just... (Blushes.) Please change the topic."
      },
      {
        "id": "shop_04",
        "question": "Do you have anything more affordable?",
        "variants": [
          "Anything cheaper?",
          "Do you have budget options?",
          "What's the least expensive thing here?"
        ],
        "response": "We have some massage oil."
      },
      {
        "id": "shop_05",
        "question": "Do you ever get embarrassed talking about this stuff?",
        "variants": [
          "Does talking about sex embarrass you?",
          "Aren't you embarrassed?",
          "Isn't this awkward?"
        ],
        "response": "Why would I? It's just sex."
      },
      {
        "id": "shop_06",
        "question": "Do you have any medical training?",
        "variants": [
          "Are you medically trained?",
          "Are you a doctor?",
          "Do you have medical qualifications?"
        ],
        "response": "(Proudly.) I am CPR certified!"
      },
      {
        "id": "shop_07",
        "question": "Do you keep records of your customers?",
        "variants": [
          "Do you have a customer list?",
          "Do you track your customers?",
          "Are purchases recorded?"
        ],
        "response": "I do... but I'm afraid I cannot just give it out. We pride ourselves in being discreet."
      },
      {
        "id": "shop_08",
        "question": "Can I see your customer records?",
        "variants": [
          "Show me your customer list.",
          "Can you give me customer information?",
          "I need your client records."
        ],
        "response": "I cannot just give it out. We pride ourselves in being discreet."
      },
      {
        "id": "shop_09",
        "question": "Are you married?",
        "variants": [
          "Do you have a partner?",
          "Are you seeing anyone?",
          "Are you in a relationship?"
        ],
        "response": "I have a partner, yes. But don't let that dissuade you."
      }
    ],
    "personalOrDirect": [
      {
        "id": "personal_01",
        "question": "Are you into BDSM?",
        "variants": [
          "Do you practice BDSM?",
          "Are you kinky?"
        ],
        "response": "I dabble..."
      },
      {
        "id": "personal_02",
        "question": "What's your favorite position?",
        "variants": [
          "Do you have a favorite sex position?",
          "What's your preferred position?"
        ],
        "response": "Splitting the Bamboo. It's in the Kama Sutra. Very good for depth."
      },
      {
        "id": "personal_03",
        "question": "Have you ever tried everything you sell?",
        "variants": [
          "Do you test the products yourself?",
          "Have you personally used everything in the shop?"
        ],
        "response": "It's all custom commissioned, so yes, rigorously."
      },
      {
        "id": "personal_04",
        "question": "Are you a lesbian?",
        "variants": [
          "Are you gay?",
          "Are you bisexual?",
          "What's your sexuality?"
        ],
        "response": "I don't like labels, but I am an equal opportunity lover."
      },
      {
        "id": "personal_05",
        "question": "Do you believe in monogamy?",
        "variants": [
          "Are you monogamous?",
          "What do you think about monogamy?"
        ],
        "response": "No, and from an anthropological standpoint it doesn't make sense."
      },
      {
        "id": "personal_06",
        "question": "Would you sleep with me?",
        "variants": [
          "Would you have sex with me?",
          "Do you want to sleep with me?"
        ],
        "response": "Should the situation arise, I suppose."
      },
      {
        "id": "personal_07",
        "question": "You're pretty hot.",
        "variants": [
          "You're attractive.",
          "You're beautiful.",
          "You look sexy."
        ],
        "response": "I am aware, but I appreciate your noting of it."
      },
      {
        "id": "personal_08",
        "question": "How often do you have sex?",
        "variants": [
          "How frequently do you have sex?",
          "How much sex do you have?"
        ],
        "response": "I don't keep track."
      },
      {
        "id": "personal_09",
        "question": "What's the weirdest thing someone's ever asked you for?",
        "variants": [
          "What's your strangest request?",
          "Have you had any bizarre customer requests?"
        ],
        "response": "Someone did come in one week and ask for a Skeletor Mask. That one caught me off guard."
      },
      {
        "id": "personal_10",
        "question": "I think this whole place is disgusting.",
        "variants": [
          "This shop is disgusting.",
          "This place is gross.",
          "Your store is filthy."
        ],
        "response": "(Looks around.) I would say I am sorry you feel that way, but I am not particularly concerned with your opinion."
      },
      {
        "id": "personal_11",
        "question": "You're a pervert.",
        "variants": [
          "You're sick.",
          "You're a freak."
        ],
        "response": "I've been called worse by better people."
      },
      {
        "id": "personal_12",
        "question": "Can you teach me how to please my partner?",
        "variants": [
          "How can I satisfy my partner?",
          "Do you teach couples?"
        ],
        "response": "We have a couples retreat next spring. You should come to that."
      },
      {
        "id": "personal_13",
        "question": "I'm embarrassed to even be in here.",
        "variants": [
          "I'm nervous being here.",
          "This shop makes me uncomfortable.",
          "I'm shy about sex."
        ],
        "response": "Don't be. Can I do something to help you relax? I have chamomile tea, or I could perform oral sex on you... that's also good for migraines."
      },
      {
        "id": "personal_14",
        "question": "What if my partner doesn't want to try something I want to do?",
        "variants": [
          "What if my partner says no?",
          "What if we disagree about trying something?"
        ],
        "response": "Then you don't do it, or you discuss options."
      },
      {
        "id": "personal_15",
        "question": "I don't think consent is that important.",
        "variants": [
          "Consent doesn't matter.",
          "Why should I need consent?",
          "I don't care about consent."
        ],
        "response": "What you just told me is that you don't think."
      }
    ],
    "followUps": [
      {
        "id": "orgasm_offer",
        "context": "Only after responding to Marie's general description of the shop with acceptance of her offer.",
        "response": "Come back tomorrow for that."
      },
      {
        "id": "product_availability",
        "context": "Asked about the Oblong Box of Glory or another specific product after Marie mentions it.",
        "response": "We are out of stock right now. I can let you know if we get one in."
      }
    ]
  },
  "chris_lore": {
    "person": "Chris",
    "business": "Volumes of Forgotten Lore",
    "address": "741 Virginia Ave",
    "image": "imagine_images/chris_lore.jpg",
    "general": [
      {
        "id": "identity",
        "question": "Hi. Who are you?",
        "variants": [
          "What's your name?",
          "Who am I speaking with?",
          "Can I get your name?"
        ],
        "response": "Chris, welcome in."
      },
      {
        "id": "ownership",
        "question": "Are you the owner?",
        "variants": [
          "Do you own this place?",
          "Is this your business?",
          "Who's in charge here?"
        ],
        "response": "I like to think so. (Snorts to himself.)"
      },
      {
        "id": "about",
        "question": "Tell me about this place.",
        "variants": [
          "What's this place about?",
          "What kind of establishment is this?",
          "What can you tell me about the business?"
        ],
        "response": "I would like to think it's the best rare book store this side of the river."
      },
      {
        "id": "years",
        "question": "How long have you been in business?",
        "variants": [
          "When did you open?",
          "How many years have you been open?",
          "How long has this place been here?"
        ],
        "response": "5 years."
      },
      {
        "id": "offerings",
        "question": "What do you sell here?",
        "variants": [
          "What can I get here?",
          "What do you carry?",
          "What do you offer?"
        ],
        "response": "(Looks around.) ...Books."
      },
      {
        "id": "career",
        "question": "How did you get into this line of work?",
        "variants": [
          "What made you start doing this?",
          "How did you get started?",
          "Why this profession?"
        ],
        "response": "I love books... seemed to make sense."
      },
      {
        "id": "hometown",
        "question": "Are you from Allantown originally?",
        "variants": [
          "Did you grow up here?",
          "Are you a local?",
          "Where are you from?"
        ],
        "response": "No, I came here for university and never left."
      },
      {
        "id": "locals",
        "question": "Do you know many people around here?",
        "variants": [
          "Do you know the locals?",
          "Are you well connected around here?",
          "Do you know people in town?"
        ],
        "response": "I try not to. I do most of my business online."
      },
      {
        "id": "unusual",
        "question": "Have you noticed anything unusual around here lately?",
        "variants": [
          "Seen anything strange?",
          "Anything out of the ordinary recently?",
          "Have you seen anything suspicious?"
        ],
        "response": "Nothing worth mentioning."
      },
      {
        "id": "ask",
        "question": "Can I ask you a few questions?",
        "variants": [
          "Mind if I ask some questions?",
          "Can we talk?",
          "Have you got a minute to talk?"
        ],
        "response": "I would rather you didn't, but if you must."
      }
    ],
    "businessSpecific": [
      {
        "id": "shop_01",
        "question": "Do you have any first editions?",
        "variants": [
          "Any first edition books?",
          "Do you stock first editions?"
        ],
        "response": "Almost exclusively so."
      },
      {
        "id": "shop_02",
        "question": "What's the oldest book you've got?",
        "variants": [
          "What's your oldest manuscript?",
          "How old is your oldest book?"
        ],
        "response": "1423. It's an old manuscript on how to raise pigs."
      },
      {
        "id": "shop_03",
        "question": "How do you know if a book is authentic?",
        "variants": [
          "How do you authenticate books?",
          "How do you spot a forgery?"
        ],
        "response": "We go through rigorous testing. The university science lab knows me pretty well."
      },
      {
        "id": "shop_04",
        "question": "Do you buy books from people?",
        "variants": [
          "Would you purchase my books?",
          "Do you buy used books?"
        ],
        "response": "Yes... that's how used book stores tend to work."
      },
      {
        "id": "shop_05",
        "question": "Can you tell me what a book is worth?",
        "variants": [
          "Can you appraise a book?",
          "What's this book worth?"
        ],
        "response": "I would prefer you submit a request online."
      },
      {
        "id": "shop_06",
        "question": "Do you deal in manuscripts or handwritten documents?",
        "variants": [
          "Do you sell manuscripts?",
          "Do you handle handwritten documents?"
        ],
        "response": "Yes... occasionally."
      },
      {
        "id": "shop_07",
        "question": "Can you help me find an obscure book?",
        "variants": [
          "Could you find a rare title for me?",
          "Can you locate a specific book?"
        ],
        "response": "I would prefer it if you looked online."
      },
      {
        "id": "shop_08",
        "question": "Where do you get your inventory?",
        "variants": [
          "Where do you source your books?",
          "Who supplies your stock?"
        ],
        "response": "Estate sales, eBay, and other dealers."
      },
      {
        "id": "shop_09",
        "question": "Do you have a catalogue of everything you own?",
        "variants": [
          "Can I see your catalog?",
          "Do you have a list of all your books?"
        ],
        "response": "I do. (Taps his head.)"
      },
      {
        "id": "shop_10",
        "question": "Are you married?",
        "variants": [
          "Do you have a spouse?",
          "Do you have a partner?"
        ],
        "response": "I am. Marie over at the Perverse Imp. I mean... she's my partner."
      }
    ]
  },
  "vincent_bop": {
    "person": "Vincent",
    "business": "Bust of Pallas",
    "address": "1052 3rd St",
    "image": "imagine_images/BOP_main.jpg",
    "general": [
      {
        "id": "identity",
        "question": "Hi. Who are you?",
        "variants": [
          "What's your name?",
          "Who am I speaking with?",
          "Can I get your name?"
        ],
        "response": "Hey. I'm Vincent, but most people call me V."
      },
      {
        "id": "ownership",
        "question": "Are you the owner?",
        "variants": [
          "Do you own this place?",
          "Is this your business?",
          "Who's in charge here?"
        ],
        "response": "For the time being, yes... you know how the food biz is."
      },
      {
        "id": "about",
        "question": "Tell me about this place.",
        "variants": [
          "What's this place about?",
          "What kind of establishment is this?",
          "What can you tell me about the business?"
        ],
        "response": "Best food in town, man."
      },
      {
        "id": "years",
        "question": "How long have you been in business?",
        "variants": [
          "When did you open?",
          "How many years have you been open?",
          "How long has this place been here?"
        ],
        "response": "A couple years."
      },
      {
        "id": "offerings",
        "question": "What do you sell here?",
        "variants": [
          "What can I get here?",
          "What do you carry?",
          "What do you offer?"
        ],
        "response": "Food and drink, man... and a classy environment."
      },
      {
        "id": "career",
        "question": "How did you get into this line of work?",
        "variants": [
          "What made you start doing this?",
          "How did you get started?",
          "Why this profession?"
        ],
        "response": "I spent twenty years working in restaurants. Started as a dishwasher, worked my way up to executive chef. Came back to Allantown and opened this place. Fine-dining quality without the fine-dining attitude."
      },
      {
        "id": "hometown",
        "question": "Are you from Allantown originally?",
        "variants": [
          "Did you grow up here?",
          "Are you a local?",
          "Where are you from?"
        ],
        "response": "Yeah."
      },
      {
        "id": "locals",
        "question": "Do you know many people around here?",
        "variants": [
          "Do you know the locals?",
          "Are you well connected around here?",
          "Do you know people in town?"
        ],
        "response": "Everyone who matters."
      },
      {
        "id": "unusual",
        "question": "Have you noticed anything unusual around here lately?",
        "variants": [
          "Seen anything strange?",
          "Anything out of the ordinary recently?",
          "Have you seen anything suspicious?"
        ],
        "response": "Just the usual drunks trying to come in to buy more drinks. I turn them away, Detective."
      },
      {
        "id": "ask",
        "question": "Can I ask you a few questions?",
        "variants": [
          "Mind if I ask some questions?",
          "Can we talk?",
          "Have you got a minute to talk?"
        ],
        "response": "I'm an open book, my guy."
      }
    ],
    "businessSpecific": [
      {
        "id": "shop_01",
        "question": "What's good to eat here?",
        "variants": [
          "What would you recommend?",
          "What's good on the menu?"
        ],
        "response": "Everything."
      },
      {
        "id": "shop_02",
        "question": "What's your most popular dish?",
        "variants": [
          "What do people order most?",
          "What's your bestseller?"
        ],
        "response": "The Shrimp Diablo."
      },
      {
        "id": "shop_03",
        "question": "Do you have a specialty?",
        "variants": [
          "What's the house specialty?",
          "What's your signature style?"
        ],
        "response": "We do upscale pub food."
      },
      {
        "id": "shop_04",
        "question": "Do you serve alcohol?",
        "variants": [
          "Can I get a beer?",
          "Do you have drinks?"
        ],
        "response": "Wouldn't be much of a pub if we didn't."
      },
      {
        "id": "shop_05",
        "question": "Can I see the menu?",
        "variants": [
          "Where's the menu?",
          "Do you have a food menu?"
        ],
        "response": "It's all online, man."
      },
      {
        "id": "shop_06",
        "question": "Do you host private parties?",
        "variants": [
          "Can I book an event?",
          "Do you cater events?"
        ],
        "response": "I cater occasionally, yeah."
      },
      {
        "id": "shop_07",
        "question": "Do you have security cameras?",
        "variants": [
          "Is there CCTV?",
          "Do you have surveillance footage?"
        ],
        "response": "Never thought about it really..."
      },
      {
        "id": "shop_08",
        "question": "Do you keep track of reservations?",
        "variants": [
          "Can I see your reservation list?",
          "Do you record bookings?"
        ],
        "response": "Nah, we just write them on a piece of paper... old school, man."
      },
      {
        "id": "shop_09",
        "question": "What's with all the busts?",
        "variants": [
          "Why so many statues?",
          "What's the deal with the busts?"
        ],
        "response": "It's a theme."
      },
      {
        "id": "shop_10",
        "question": "Are you the chef, too?",
        "variants": [
          "Do you cook here?",
          "Are you still the chef?"
        ],
        "response": "Yup."
      }
    ]
  },
  "casker": {
    "person": "James",
    "generalDialogue": [
      {
        "id": "case1_permanent_01",
        "question": "Who are you?",
        "matchPattern": "\\b(who are you|your name|introduce yourself)\\b",
        "response": "James Casker. What can I do for you?"
      },
      {
        "id": "case1_permanent_02",
        "question": "Do you play golf?",
        "matchPattern": "\\b(golf|clubs|course|handicap|tee time|putting|driving range)\\b",
        "response": "You play? I was hoping to get a round in. Not a lot of time to myself lately."
      },
      {
        "id": "case1_permanent_03",
        "question": "Are you a surgeon?",
        "matchPattern": "\\b(are you (a )?surgeon|specialty|what kind of medicine|what kind of surgery|medical training)\\b",
        "response": "I’m a surgeon. Is there something specific you need?"
      },
      {
        "id": "case1_permanent_10",
        "question": "Are you married or do you have a family?",
        "matchPattern": "\\b(wife|married|family|kids|children)\\b",
        "response": "That’s a bit personal for a doorstep conversation, isn’t it?"
      },
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Yeah. Take care."
      }
    ]
  },
  "polipo": {
    "person": "Cheryl",
    "generalDialogue": [
      {
        "id": "case1_permanent_01",
        "question": "Who are you?",
        "matchPattern": "\\b(who are you|your name|what's your name)\\b",
        "response": "Cheryl. Cheryl Polipo. Who wants to know? Oh, right, you’re the police."
      },
      {
        "id": "case1_permanent_02",
        "question": "Have you been drinking?",
        "matchPattern": "\\b(are you okay|are you alright|are you drunk|been drinking|alcohol|wine|glass|bottle)\\b",
        "response": "I’m absolutely fine. And this is my house, so I’ll drink what I like."
      },
      {
        "id": "case1_permanent_03",
        "question": "What do you do?",
        "matchPattern": "\\b(what do you do|your occupation|your job|do you have a job)\\b",
        "response": "At the moment? Trying to enjoy a perfectly good afternoon."
      },
      {
        "id": "case1_permanent_04",
        "question": "How long have you been married?",
        "matchPattern": "\\b(how long married|wedding|marriage|relationship|together for)\\b",
        "response": "Long enough to know a few things, and apparently not long enough to know everything."
      },
      {
        "id": "case1_permanent_07",
        "question": "Do you and your husband argue?",
        "matchPattern": "\\b(arguments|fighting|fight|problems at home|getting along)\\b",
        "response": "Like every married couple, we’ve had arguments. Doesn’t mean I know what he’s doing."
      },
      {
        "id": "case1_permanent_11",
        "question": "How are you?",
        "matchPattern": "\\b(tell me about yourself|about you|how are you)\\b",
        "response": "I was having a lovely day before someone rang the bell."
      },
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Sure. Now if you’ll excuse me, momma’s got drinking to do."
      }
    ]
  },
  "finesse": {
    "person": "Cheri",
    "generalDialogue": [
      {
        "id": "case1_permanent_01",
        "question": "Who are you?",
        "matchPattern": "\\b(who are you|your name|what's your name|are you the owner|who runs)\\b",
        "response": "Cheri Bay. I can help you, if you tell me what you need."
      },
      {
        "id": "case1_permanent_02",
        "question": "What do you sell?",
        "matchPattern": "\\b(what do you sell|what jewelry|what jewellery|inventory|products|merchandise)\\b",
        "response": "Fine jewelry. Rings, necklaces, watches, custom pieces. Nothing from questionable sources, before you ask."
      },
      {
        "id": "case1_permanent_03",
        "question": "How much does your jewelry cost?",
        "matchPattern": "\\b(how much|prices|expensive|cost|price range)\\b",
        "response": "We carry a range of pieces, but most of our clients come here for quality rather than bargains."
      },
      {
        "id": "case1_permanent_04",
        "question": "Do you keep receipts and sales records?",
        "matchPattern": "\\b(receipt|receipts|invoice|bill of sale|sales records|purchase history|transaction)\\b",
        "response": "We keep records of purchases. I’m not turning over customer records without proper authorization."
      },
      {
        "id": "case1_permanent_05",
        "question": "How can customers pay?",
        "matchPattern": "\\b(payment|pay with|credit cards|debit card|cash|card payments|bank cards)\\b",
        "response": "We accept the usual forms of payment. If you want a specific customer’s records, that’s another matter."
      },
      {
        "id": "case1_permanent_06",
        "question": "Where do you get your diamonds and gold?",
        "matchPattern": "\\b(conflict diamonds|diamonds|gold sourcing|sourcing|suppliers|certified gold|lawsuit|reparations|stolen wares)\\b",
        "response": "That matter was handled. Our current suppliers are vetted, and I’d rather discuss what you’re actually investigating."
      },
      {
        "id": "case1_permanent_07",
        "question": "Do you take custom orders?",
        "matchPattern": "\\b(custom|engraving|engrave|commission|special order)\\b",
        "response": "We do custom work, yes. You’d need to discuss the design with us."
      },
      {
        "id": "case1_permanent_08",
        "question": "Do you have security cameras?",
        "matchPattern": "\\b(cameras|security|surveillance|recording|footage)\\b",
        "response": "We have security. Getting access to any recordings would require a proper request."
      },
      {
        "id": "case1_permanent_09",
        "question": "What are your opening hours?",
        "matchPattern": "\\b(how long open|business hours|open today|opening hours)\\b",
        "response": "We’re open for business, as you can see. Were you hoping to buy something?"
      },
      {
        "id": "case1_permanent_10",
        "question": "Can you identify this jewelry?",
        "matchPattern": "\\b(recognize this|identify this|is this yours|where did this come from)\\b",
        "response": "You’d have to show me the piece and let me examine it before I could say."
      },
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Of course. We take pride in our reputation."
      }
    ]
  },
  "eldorado": {
    "person": "Salesman",
    "generalDialogue": [
      {
        "id": "case1_permanent_01",
        "question": "Who are you?",
        "matchPattern": "\\b(who are you|your name|what's your name|are you the owner)\\b",
        "response": "Rizwan Holgate. Welcome to El Dorado. Is there something gold I can show you?"
      },
      {
        "id": "case1_permanent_02",
        "question": "What do you sell?",
        "matchPattern": "\\b(what do you sell|what's for sale|inventory|products|what do you have)\\b",
        "response": "Gold! Necklaces, trinkets, gifts, things you didn’t know needed to be made of gold."
      },
      {
        "id": "case1_permanent_03",
        "question": "Is the gold real?",
        "matchPattern": "\\b(are these real|real gold|solid gold|plated|purity|karat|carat|quality)\\b",
        "response": "We carry solid gold and gold-plated pieces. I’ll tell you which is which, if you’re buying."
      },
      {
        "id": "case1_permanent_04",
        "question": "How much does it cost?",
        "matchPattern": "\\b(how much|price|prices|expensive|cost)\\b",
        "response": "Depends how much gold you want to carry home, Detective."
      },
      {
        "id": "case1_permanent_05",
        "question": "Do you keep receipts?",
        "matchPattern": "\\b(receipt|invoice|purchase record|customer record|sales records|transaction)\\b",
        "response": "We have receipts for our sales. Are you buying, or investigating?"
      },
      {
        "id": "case1_permanent_06",
        "question": "Do you have many customers?",
        "matchPattern": "\\b(customer|customers|regulars|frequent buyers|client list)\\b",
        "response": "Lots of customers, but I can’t discuss their purchases with just anyone."
      },
      {
        "id": "case1_permanent_07",
        "question": "How can customers pay?",
        "matchPattern": "\\b(bank|payment|credit card|card payments|cash)\\b",
        "response": "Cash, cards, the usual. Now, how about a gold-plated bottle opener?"
      },
      {
        "id": "case1_permanent_08",
        "question": "Do you take special orders?",
        "matchPattern": "\\b(engrav|custom|commission|personalized)\\b",
        "response": "We can discuss special orders. With a deposit, naturally."
      },
      {
        "id": "case1_permanent_09",
        "question": "Have you had any thefts?",
        "matchPattern": "\\b(theft|stolen|robbery|missing merchandise|security|camera)\\b",
        "response": "Everything here is accounted for. I’d like to keep it that way."
      },
      {
        "id": "case1_permanent_10",
        "question": "Why so much gold?",
        "matchPattern": "\\b(why gold|obsessed with gold|love gold|so much gold)\\b",
        "response": "Why *not* gold, Detective? That’s the question."
      },
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "You’re welcome! Can I interest you in a solid gold toothpick?"
      }
    ]
  },
  "rtc": {
    "unknownNameResponse": "I don’t know, honey. We have a lot of people come through here.",
    "person": "Staff",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What is your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Christy Tahl"
      },
      {
        "id": "general_02",
        "question": "What do you do here?",
        "matchPattern": "\\b(what do you do|your (job|position|role)|senior nurse|are you a nurse)\\b",
        "response": "I am the senior nurse here today."
      },
      {
        "id": "general_03",
        "question": "How long have you worked here?",
        "matchPattern": "\\b(how long|how many years|when did you start|years.*work)\\b",
        "response": "Eight years."
      },
      {
        "id": "general_04",
        "question": "What services does RTC Urgent Care provide?",
        "matchPattern": "\\b(services|treat|treatment|provide|do you do here|x rays|xray|sprains?|broken bones|coughs?|colds?)\\b",
        "response": "The usual. Coughs, colds, X-rays. We can do broken bones, but are better with sprains."
      },
      {
        "id": "general_05",
        "question": "What kinds of patients do you usually see?",
        "matchPattern": "\\b(patients|who (comes|visits)|college kids|usual visitors|typical patient)\\b",
        "response": "Honestly, it’s a lot of college kids who had a little too much and need an IV."
      },
      {
        "id": "general_06",
        "question": "What are your hours?",
        "matchPattern": "\\b(hours|open|opening times|closing times|twenty four seven|24 7)\\b",
        "response": "24/7."
      },
      {
        "id": "general_07",
        "question": "Who runs this clinic?",
        "matchPattern": "\\b(who (owns|runs|manages)|owner|boss|in charge|bill)\\b",
        "response": "Younger gentleman named Bill. He lives two states over, though."
      },
      {
        "id": "general_08",
        "question": "How many people work here?",
        "matchPattern": "\\b(how many (people|staff|employees)|staff size|number of staff|employees|workforce)\\b",
        "response": "Total? About 14 permanent. The doctors come and go. Today, just five."
      },
      {
        "id": "general_09",
        "question": "Do you have doctors on staff?",
        "matchPattern": "\\b(doctors|physicians|moonlight|medical staff|on staff)\\b",
        "response": "All our doctors moonlight here for some extra cash, or they are new and don’t have a residence anywhere. No one stays for long."
      },
      {
        "id": "general_10",
        "question": "What kinds of emergencies can you handle?",
        "matchPattern": "\\b(emergenc(?:y|ies)|emergency room|er department|critical care|serious injuries)\\b",
        "response": "Not a lot of real emergencies. That’s what the emergency room is for. (She laughs.)"
      },
      {
        "id": "general_11",
        "question": "Do you keep patient records?",
        "matchPattern": "\\b(records|medical files|patient files|documentation|computer system)\\b",
        "response": "Of course. It’s all online."
      },
      {
        "id": "general_12",
        "question": "How busy does this place get?",
        "matchPattern": "\\b(busy|crowded|rush|weekends|football game)\\b",
        "response": "On weekends when there is a football game... VERY."
      },
      {
        "id": "general_13",
        "question": "Do you work with other hospitals in Allantown?",
        "matchPattern": "\\b(other hospitals|work with hospitals|hospital partnerships|coordinate with|referrals)\\b",
        "response": "Not me personally."
      },
      {
        "id": "general_14",
        "question": "What do you think of working here?",
        "matchPattern": "\\b(like working|enjoy working|think of working|job satisfaction|feel about working|like your job)\\b",
        "response": "It’s fine, I guess."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the clinic lately?",
        "matchPattern": "\\b(unusual|strange|odd|suspicious|out of the ordinary|anything lately)\\b",
        "response": "Not really."
      },
      {
        "id": "unknown_person_name",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you seen|have you met|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "I don’t know, honey, we have a lot of people come through here."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Sure. Try an actual hospital."
      }
    ]
  },
  "aah": {
    "unknownNameResponse": "I don’t think so? Wait... is that a golden retriever?",
    "person": "Staff",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What is your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Amber Shaw"
      },
      {
        "id": "general_02",
        "question": "What do you do here?",
        "matchPattern": "\\b(what do you do|your (job|position|role)|vet tech|work here)\\b",
        "response": "I’m a vet tech."
      },
      {
        "id": "general_03",
        "question": "Are you a veterinarian?",
        "matchPattern": "\\b(are you (a |the )?(vet|veterinarian|doctor)|veterinarian|are you a doctor)\\b",
        "response": "No, sir."
      },
      {
        "id": "general_04",
        "question": "How long have you worked here?",
        "matchPattern": "\\b(how long|how many years|when did you start|years.*work)\\b",
        "response": "This is my tenth year."
      },
      {
        "id": "general_05",
        "question": "Who owns the animal hospital?",
        "matchPattern": "\\b(who (owns|runs)|owner|ownership|boss|in charge)\\b",
        "response": "Owns it? I don’t know. Never met them."
      },
      {
        "id": "general_06",
        "question": "What kinds of animals do you treat?",
        "matchPattern": "\\b(what (animals|pets)|animals.*treat|kinds of animals|types of animals|tiger|species)\\b",
        "response": "Everything that is legally a pet. If you have a tiger, you need to go to the zoo."
      },
      {
        "id": "general_07",
        "question": "Do you handle emergencies?",
        "matchPattern": "\\b(emergenc(?:y|ies)|urgent care|emergency cases)\\b",
        "response": "Yes."
      },
      {
        "id": "general_08",
        "question": "What are your hours?",
        "matchPattern": "\\b(hours|open|opening times|closing times|twenty four seven|24 7)\\b",
        "response": "24/7."
      },
      {
        "id": "general_09",
        "question": "Do you perform surgery here?",
        "matchPattern": "\\b(surger(?:y|ies)|operations?|operate on|surgical)\\b",
        "response": "We do."
      },
      {
        "id": "general_10",
        "question": "Do you treat wildlife or only pets?",
        "matchPattern": "\\b(wildlife|wild animals|refuge|only pets)\\b",
        "response": "Only pets. There is a wildlife refuge about an hour away that does that."
      },
      {
        "id": "general_11",
        "question": "How many veterinarians work here?",
        "matchPattern": "\\b(how many (vets|veterinarians|doctors)|number of (vets|veterinarians)|vets on staff)\\b",
        "response": "Four, but usually only one at a time."
      },
      {
        "id": "general_12",
        "question": "Do you have an animal boarding service?",
        "matchPattern": "\\b(boarding|board animals|daycare|day spa|keep (them|pets|animals) overnight)\\b",
        "response": "Not really. I mean, if we have to keep them overnight, sure, but not like a day spa."
      },
      {
        "id": "general_13",
        "question": "What’s the strangest animal you’ve ever treated?",
        "matchPattern": "\\b(strangest animal|weirdest animal|most unusual animal|skunk|strange case)\\b",
        "response": "We had to de-scent a skunk once."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy working with animals?",
        "matchPattern": "\\b(enjoy working|like working|love animals|like your job|enjoy your job|working with animals)\\b",
        "response": "I love it."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around here lately?",
        "matchPattern": "\\b(unusual|strange|odd|suspicious|out of the ordinary|anything lately)\\b",
        "response": "Only that people look way too much like their pets."
      },
      {
        "id": "unknown_person_name",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you seen|have you met|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "I don’t think so? Wait... is that a golden retriever?"
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Uh-huh. Human hospital’s that way."
      }
    ]
  },
  "inland": {
    "unknownNameResponse": "Sorry. Not familiar.",
    "person": "Staff",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What is your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Rachel Medrano"
      },
      {
        "id": "general_02",
        "question": "What is your position here?",
        "matchPattern": "\\b(your (job|position|role)|what do you do|head nurse|are you a nurse)\\b",
        "response": "Head nurse."
      },
      {
        "id": "general_03",
        "question": "How long have you worked at Inland Hope?",
        "matchPattern": "\\b(how long|how many years|when did you start|years.*work)\\b",
        "response": "Twelve years."
      },
      {
        "id": "general_04",
        "question": "What kind of hospital is Inland Hope?",
        "matchPattern": "\\b(what kind of hospital|what type of hospital|county hospital|about this hospital|what is inland hope)\\b",
        "response": "We are a county hospital serving the greater Allantown area."
      },
      {
        "id": "general_05",
        "question": "What medical services do you provide?",
        "matchPattern": "\\b(services|what do you provide|what do you treat|medical care|treatments available)\\b",
        "response": "Everything but transplants and plastic surgery."
      },
      {
        "id": "general_06",
        "question": "Who runs the hospital?",
        "matchPattern": "\\b(who (owns|runs|manages)|owner|ownership|boss|in charge)\\b",
        "response": "The county?"
      },
      {
        "id": "general_07",
        "question": "How large is the hospital?",
        "matchPattern": "\\b(how (big|large)|hospital size|number of beds|size of the hospital)\\b",
        "response": "Pretty big."
      },
      {
        "id": "general_08",
        "question": "Do you have an emergency department?",
        "matchPattern": "\\b(emergency department|emergency room|\\ber\\b|emergency patients|emergencies)\\b",
        "response": "Yeah... that’s kinda most of our patients."
      },
      {
        "id": "general_09",
        "question": "What medical specialties do you offer?",
        "matchPattern": "\\b(specialt(?:y|ies)|specialists?|specialized medicine)\\b",
        "response": "We aren’t really a “medical specialties” type place."
      },
      {
        "id": "general_10",
        "question": "Do you perform surgery?",
        "matchPattern": "\\b(surger(?:y|ies)|operations?|operate on|surgical)\\b",
        "response": "Not me personally... but yes, the hospital does."
      },
      {
        "id": "general_11",
        "question": "Do you have an intensive care unit?",
        "matchPattern": "\\b(intensive care|\\bicu\\b|critical care unit)\\b",
        "response": "Yes... it’s a hospital."
      },
      {
        "id": "general_12",
        "question": "Do you work with St. Arthelais Memorial Hospital?",
        "matchPattern": "\\b(work with st|partner with st|coordinate with st|relationship with st arthelais|other hospitals)\\b",
        "response": "(Laughs.) I wish."
      },
      {
        "id": "general_13",
        "question": "How is Inland Hope funded?",
        "matchPattern": "\\b(funded|funding|taxpayers|grants?|budget|who pays for (?:this |the |your )?hospital)\\b",
        "response": "Taxpayers and the occasional grant."
      },
      {
        "id": "general_14",
        "question": "What do you like or dislike about working here?",
        "matchPattern": "\\b(like working|dislike working|enjoy working|feel about working|like your job|gun violence)\\b",
        "response": "I mean... I love helping people, but I see a little too much gun violence, you know?"
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual at the hospital lately?",
        "matchPattern": "\\b(unusual|strange|odd|suspicious|out of the ordinary|anything lately|rubik)\\b",
        "response": "A man came in with a Rubik’s cube in his... well... you get the idea."
      },
      {
        "id": "unknown_person_name",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you seen|have you met|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "Sorry. Not familiar."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "You’re welcome. St Arthelais is still your best bet."
      }
    ]
  },
  "purple": {
    "unknownNameResponse": "Lotta people come through here.",
    "person": "Damian",
    "openingLine": "Detective...Always a pleasure",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What's your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Damian, and yours is {detective_first}?"
      },
      {
        "id": "general_02",
        "question": "What's your position here?",
        "matchPattern": "\\b(your (position|job|role|title)|what do you do here|your position)\\b",
        "response": "Owner and proprietor."
      },
      {
        "id": "general_03",
        "question": "How long have you worked at Purple Curtain?",
        "matchPattern": "\\b(how long|how many years|when did you start|worked here|worked at purple)\\b",
        "response": "8 years, 3 months, 6 days and (checks watch) 22 minutes."
      },
      {
        "id": "general_04",
        "question": "What kind of business is Purple Curtain?",
        "matchPattern": "\\b(what kind of business|what (is|does).*purple curtain|what is this (place|establishment)|tell me about your (business|club))\\b",
        "response": "It is a fine establishment meant to provide a respite for the discerning gentleman. And I would like to go on record with that."
      },
      {
        "id": "general_05",
        "question": "What products or services do you offer?",
        "matchPattern": "\\b(what (products|services)|what do you (offer|provide|sell)|public dances|private dances|what kind of dances)\\b",
        "response": "Only public and private dances, that is all that I am obligated to tell you."
      },
      {
        "id": "general_06",
        "question": "Are you the owner?",
        "matchPattern": "\\b(are you (the )?owner|do you own|you own (this|the)|who owns)\\b",
        "response": "Yeah."
      },
      {
        "id": "general_07",
        "question": "Who runs the business?",
        "matchPattern": "\\b(who (runs|manages|operates)|who is in charge|who is the boss|who runs)\\b",
        "response": "That would be me."
      },
      {
        "id": "general_08",
        "question": "How many employees work here?",
        "matchPattern": "\\b(how many (employees|workers|staff|dancers|girls|people work)|number of (employees|staff|dancers)|how many girls)\\b",
        "response": "It rotates depending on who is clean and available. 5 girls right now."
      },
      {
        "id": "general_09",
        "question": "What are your business hours?",
        "matchPattern": "\\b(hours|when (do you|are you) open|what time.*(open|close)|opening times)\\b",
        "response": "10am to 2am."
      },
      {
        "id": "general_10",
        "question": "Do you have a regular customer base?",
        "matchPattern": "\\b(regular customers?|customer base|client list|who (are|is) your customers|who comes here)\\b",
        "response": "I do, but you are gonna need a warrant if you want names."
      },
      {
        "id": "general_11",
        "question": "Do you sell products online?",
        "matchPattern": "\\b(sell.*online|online (sales|shop|store)|products online|buy.*website)\\b",
        "response": "(Looks around.) Like what? Used thongs?"
      },
      {
        "id": "general_12",
        "question": "Do you offer private appointments?",
        "matchPattern": "\\b(private appointments?|private (meetings|sessions|dances)|book.*private|appointment)\\b",
        "response": "Private appointments are to be discussed with the gentleman and the dancer, I am not responsible and I would like that on the record."
      },
      {
        "id": "general_13",
        "question": "Do you have any other locations?",
        "matchPattern": "\\b(other locations|more locations|how many (locations|clubs|branches)|another (club|location)|more than one)\\b",
        "response": "Just the one."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy working here?",
        "matchPattern": "\\b(enjoy (working|your job)|like (working|your job)|love (working|your job)|happy (working|here))\\b",
        "response": "(Looks at one of the girls dancing.) It has its perks."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the business lately?",
        "matchPattern": "\\b(unusual|suspicious|strange|odd (activity|things)|anything (weird|out of the ordinary)|noticed anything)\\b",
        "response": "Nothing I am willing to divulge, Detective {detective_last}."
      },
      {
        "id": "unknown_person",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you (?:seen|met|heard of)|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "Lotta people come through here."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Anytime, Detective."
      }
    ]
  },
  "medisur": {
    "unknownNameResponse": "Hmm... I know a lot of people, but that name doesn't ring a bell.",
    "person": "Leon",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What's your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Leo Medina. Well, Leon... but no one calls me that."
      },
      {
        "id": "general_02",
        "question": "What's your position here?",
        "matchPattern": "\\b(your (position|job|role|title)|what do you do here|what is your role)\\b",
        "response": "Owner."
      },
      {
        "id": "general_03",
        "question": "How long have you worked at MediSur+?",
        "matchPattern": "\\b(how long|how many years|when did you start|worked here|worked at medisur)\\b",
        "response": "Since I was 16. My dad started this place."
      },
      {
        "id": "general_04",
        "question": "What exactly does MediSur+ do?",
        "matchPattern": "\\b(what.*medisur.*do|what.*company.*do|what is this place|tell me about (this|your) (store|shop|business)|your business)\\b",
        "response": "We deal in medical supplies, providing high quality equipment to both hospitals and residents."
      },
      {
        "id": "general_05",
        "question": "What kinds of medical supplies do you carry?",
        "matchPattern": "\\b(what (kind|kinds|type|types) of (medical )?supplies|what (do|can) you (sell|carry|stock|offer)|supplies.*carry)\\b",
        "response": "Just about everything, Detective."
      },
      {
        "id": "general_06",
        "question": "Do you sell directly to the public?",
        "matchPattern": "\\b(sell.*(public|individuals|residents)|public.*(buy|purchase)|anyone.*buy|buy directly)\\b",
        "response": "We do! Need a catheter? (Laughs.)"
      },
      {
        "id": "general_07",
        "question": "Who owns the company?",
        "matchPattern": "\\b(who (owns|runs|operates)|are you (the )?owner|do you own|in charge|who is the boss)\\b",
        "response": "I do!"
      },
      {
        "id": "general_08",
        "question": "How many people work here?",
        "matchPattern": "\\b(how many (people|employees|workers|staff)|number of (employees|staff)|work here)\\b",
        "response": "Just me."
      },
      {
        "id": "general_09",
        "question": "Do you supply hospitals and clinics?",
        "matchPattern": "\\b(supply.*(hospitals|clinics)|hospitals.*clinics|sell to hospitals|hospital clients)\\b",
        "response": "We do indeed."
      },
      {
        "id": "general_10",
        "question": "Do you carry surgical equipment?",
        "matchPattern": "\\b(surgical (equipment|instruments|supplies)|surgery equipment|surgical tools)\\b",
        "response": "No. Everything we stock is available to the public."
      },
      {
        "id": "general_11",
        "question": "Can customers place special orders?",
        "matchPattern": "\\b(special orders?|custom orders?|order (something|items|products) special|can you order)\\b",
        "response": "Hmmm... never had anyone ask."
      },
      {
        "id": "general_12",
        "question": "Do you offer delivery services?",
        "matchPattern": "\\b(deliver|delivery|ship|shipping)\\b",
        "response": "Occasionally we deliver locally."
      },
      {
        "id": "general_13",
        "question": "Where does your inventory come from?",
        "matchPattern": "\\b(where.*(inventory|stock|supplies).*come from|where.*(get|source|order).*supplies|supplier|catalog)\\b",
        "response": "I got a catalog I order from."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy working here?",
        "matchPattern": "\\b(enjoy (working|your job)|like (working|your job)|love (working|your job)|happy (working|here))\\b",
        "response": "Yeppers."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the business lately?",
        "matchPattern": "\\b(unusual|suspicious|strange|odd (activity|things)|anything (weird|out of the ordinary)|noticed anything)\\b",
        "response": "Not that I can think of."
      },
      {
        "id": "unknown_person",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you (?:seen|met|heard of)|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "Hmm... I know a lot of people, but that name doesn't ring a bell."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "You got it."
      }
    ]
  },
  "concealed": {
    "person": "John",
    "generalDialogue": [
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Yeah. We’re done here."
      }
    ]
  },
  "hdlm": {
    "openingLine": "Breaking up or Packing up? What brings you in?",
    "unknownNameResponse": "Look... unless they need me... they don't usually pop in.",
    "person": "Terrence",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What's your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Terrence \"Big T\" Shackleford."
      },
      {
        "id": "general_02",
        "question": "What's your position with Hasty Divorce?",
        "matchPattern": "\\b(your (position|job|role|title)|what do you do here|head attorney|chief dispatch)\\b",
        "response": "Head Attorney and Chief Dispatch."
      },
      {
        "id": "general_03",
        "question": "How long have you worked here?",
        "matchPattern": "\\b(how long|how many years|when did you start|worked here|been here|business.*open)\\b",
        "response": "We've been here for about 1 year now."
      },
      {
        "id": "general_04",
        "question": "What services does your company provide?",
        "matchPattern": "\\b(what (services|work).*provide|what does (your|the) (company|business) (do|offer)|services.*company|what do you offer)\\b",
        "response": "We offer a unique experience. Come in for a divorce and regardless of the outcome we will help you pack and move... quickly."
      },
      {
        "id": "general_05",
        "question": "Are you an attorney?",
        "matchPattern": "\\b(are you (an? )?(attorney|lawyer)|licensed (lawyer|attorney)|passed the bar|law degree)\\b",
        "response": "You don't need to have passed the bar to practice law in Allantown. It's an outdated local law, but I am not complaining."
      },
      {
        "id": "general_06",
        "question": "Who owns the business?",
        "matchPattern": "\\b(who (owns|runs|operates)|are you (the )?owner|do you own|in charge|who is the boss)\\b",
        "response": "Me, myself and I."
      },
      {
        "id": "general_07",
        "question": "Do you specialize exclusively in divorce cases?",
        "matchPattern": "\\b(speciali[sz]e.*divorce|exclusively.*divorce|only (handle|do|take).*divorce|other (legal|law) cases)\\b",
        "response": "I do, and believe me when I say it is more than enough."
      },
      {
        "id": "general_08",
        "question": "What does the moving side of the business handle?",
        "matchPattern": "\\b(what does the moving side|moving side.*handle|what kind of moves|moving side of the business)\\b",
        "response": "...Moving... obviously."
      },
      {
        "id": "general_09",
        "question": "How many employees work here?",
        "matchPattern": "\\b(how many (employees|people|workers|staff)|number of (employees|staff)|how many.*work here)\\b",
        "response": "Let's see, me... Jim and Phillip... so 3 full time and then we usually hire some local kids for big moves."
      },
      {
        "id": "general_10",
        "question": "Do clients need an appointment?",
        "matchPattern": "\\b(need an? appointment|appointment (required|necessary)|walk.ins|without an appointment|make an appointment)\\b",
        "response": "I would say no... but it does help."
      },
      {
        "id": "general_11",
        "question": "What are your business hours?",
        "matchPattern": "\\b(hours|when (do you|are you) open|what time.*(open|close)|opening times)\\b",
        "response": "9-5 for the legal side. The moving tries to keep those hours but... sometimes you gotta get out quick."
      },
      {
        "id": "general_12",
        "question": "Do you offer free consultations?",
        "matchPattern": "\\b(free consultations?|consultation (free|cost)|first consultation|free legal advice)\\b",
        "response": "Yeah."
      },
      {
        "id": "general_13",
        "question": "Do you handle particularly complicated divorce cases?",
        "matchPattern": "\\b(complicated divorce|complex divorce|difficult (divorce|cases)|particularly complicated|messy divorce)\\b",
        "response": "They are all particularly complicated, Detective."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy your work?",
        "matchPattern": "\\b(enjoy (working|your job|your work)|like (working|your job|your work)|love (working|your job|your work)|happy (working|here))\\b",
        "response": "Man... you know... I do."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the office lately?",
        "matchPattern": "\\b(unusual|suspicious|strange|odd (activity|things)|anything (weird|out of the ordinary)|noticed anything)\\b",
        "response": "It's been pretty slow lately. But I'm hoping for a big push after Valentine's Day."
      },
      {
        "id": "unknown_person",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you (?:seen|met|heard of)|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "Look... unless they need me... they don't usually pop in."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Sure. Come back if you change your mind."
      }
    ]
  },
  "usherw": {
    "unknownNameResponse": "I am sorry, I am not aware of the individual of which you speak.",
    "person": "Rod",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What's your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Roderick Usher... no jokes please."
      },
      {
        "id": "general_02",
        "question": "What's your position here?",
        "matchPattern": "\\b(your (position|job|role|title)|what do you do here|co.owner|are you (an? )?owner)\\b",
        "response": "I am co-owner with my twin sister."
      },
      {
        "id": "general_03",
        "question": "How long have you worked here?",
        "matchPattern": "\\b(how long|how many years|when did you start|how long.*work|worked here|time.*business)\\b",
        "response": "All my life... it's a family affair."
      },
      {
        "id": "general_04",
        "question": "What services does Usher Twins Moving provide?",
        "matchPattern": "\\b(services|what do you (offer|provide)|moving services|packing|unpacking|what does.*company do)\\b",
        "response": "Moving, packing and unpacking."
      },
      {
        "id": "general_05",
        "question": "Are you one of the owners?",
        "matchPattern": "\\b(are you (one of )?(the )?owners|do you own|part owner|one of the owners)\\b",
        "response": "Yes."
      },
      {
        "id": "general_06",
        "question": "Who runs the company?",
        "matchPattern": "\\b(who (runs|manages|owns|operates)|who is in charge|who is the boss|your father|your dad|family business)\\b",
        "response": "My sister and I do since our father passed... tragically."
      },
      {
        "id": "general_07",
        "question": "How many locations do you operate?",
        "matchPattern": "\\b(how many (locations|branches|offices)|number of (locations|branches)|how many sites)\\b",
        "response": "Three now."
      },
      {
        "id": "general_08",
        "question": "What's the difference between the West, East, and Central branches?",
        "matchPattern": "\\b(difference|different|west.*east|east.*west|branches.*different|locations.*different)\\b",
        "response": "Their location, one would glean."
      },
      {
        "id": "general_09",
        "question": "How many employees work at this branch?",
        "matchPattern": "\\b(how many (employees|workers|staff|people work)|number of (employees|staff)|staff.*branch)\\b",
        "response": "Enough."
      },
      {
        "id": "general_10",
        "question": "Do you handle residential and commercial moves?",
        "matchPattern": "\\b(residential|commercial|business moves|home moves|house moves|office moves)\\b",
        "response": "We do."
      },
      {
        "id": "general_11",
        "question": "Do you offer storage services?",
        "matchPattern": "\\b(storage|store (my|our|the|some)|store belongings|storage facility)\\b",
        "response": "No... I would suggest a storage facility if that is your need."
      },
      {
        "id": "general_12",
        "question": "How do customers arrange a move?",
        "matchPattern": "\\b(arrange a move|book a move|schedule a move|make (a )?booking|hire you|contact (you|the company)|get in touch|how.*(move|booking|appointment))\\b",
        "response": "They can call, come in, or visit us on the internet."
      },
      {
        "id": "general_13",
        "question": "Do your trucks have GPS tracking?",
        "matchPattern": "\\b(gps|track(ing)? (your |the )?trucks|fleet tracking|vehicle tracking|track.*fleet)\\b",
        "response": "The newer ones, yes. We haven't fully integrated the whole fleet."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy working here?",
        "matchPattern": "\\b(enjoy (working|your job)|like (working|your job)|love (working|your job)|happy (working|here)|how do you feel about (your job|working))\\b",
        "response": "I had little say in the matter."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the business lately?",
        "matchPattern": "\\b(unusual|suspicious|strange|odd (activity|things)|anything (weird|out of the ordinary)|noticed anything|lately.*business)\\b",
        "response": "Constantly. But nothing that would concern you."
      },
      {
        "id": "unknown_person",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|have you (?:met|seen|heard of)|are you familiar with|what do you know about|know anything about)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "I am sorry, I am not aware of the individual of which you speak."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Yeah. Good luck."
      }
    ]
  },
  "ushere": {
    "unknownNameResponse": "Can't say I know them. Sorry.",
    "person": "Maddy",
    "generalDialogue": [
      {
        "id": "general_01",
        "question": "What's your name?",
        "matchPattern": "\\b(what(?: is|s)? your name|who are you|your name|introduce yourself)\\b",
        "response": "Madeline Usher. Maddy is fine."
      },
      {
        "id": "general_02",
        "question": "What's your position with Usher Twins Moving?",
        "matchPattern": "\\b(your (position|job|role|title)|what do you do here|co.owner|work for usher)\\b",
        "response": "Co-owner. My twin brother and I run the business."
      },
      {
        "id": "general_03",
        "question": "How long have you worked here?",
        "matchPattern": "\\b(how long|how many years|when did you start|worked here|time.*business)\\b",
        "response": "Practically since I could walk. It's the family business."
      },
      {
        "id": "general_04",
        "question": "What services does the company provide?",
        "matchPattern": "\\b(what services does|what do you (offer|provide)|moving services|packing|unpacking|company provide)\\b",
        "response": "Moving, packing, unpacking. Everything you'd expect from a moving company."
      },
      {
        "id": "general_05",
        "question": "Are you one of the owners?",
        "matchPattern": "\\b(are you (one of )?(the )?owners|do you own|part owner|one of the owners)\\b",
        "response": "Yes, along with my brother."
      },
      {
        "id": "general_06",
        "question": "Who manages the business?",
        "matchPattern": "\\b(who (runs|manages|owns|operates)|who is in charge|who is the boss|your father|your dad)\\b",
        "response": "Roderick and I. We took over after our father passed away."
      },
      {
        "id": "general_07",
        "question": "How many branches do you operate?",
        "matchPattern": "\\b(how many (locations|branches|offices)|number of (locations|branches)|how many sites)\\b",
        "response": "Three, at the moment."
      },
      {
        "id": "general_08",
        "question": "What's the difference between the East, West, and Central locations?",
        "matchPattern": "\\b(difference|different|west.*east|east.*west|branches.*different|locations.*different)\\b",
        "response": "Geography, Detective. That's generally how east and west work."
      },
      {
        "id": "general_09",
        "question": "How many employees work at this branch?",
        "matchPattern": "\\b(how many (employees|workers|staff|people work)|number of (employees|staff)|staff.*branch)\\b",
        "response": "Enough to get the work done."
      },
      {
        "id": "general_10",
        "question": "Do you handle residential and commercial moves?",
        "matchPattern": "\\b(residential|commercial|business moves|home moves|house moves|office moves)\\b",
        "response": "Yes, both."
      },
      {
        "id": "general_11",
        "question": "Do you offer storage services?",
        "matchPattern": "\\b(storage|store (my|our|the|some)|store belongings|storage facility)\\b",
        "response": "No. You'll want a storage company for that."
      },
      {
        "id": "general_12",
        "question": "How do customers book a move?",
        "matchPattern": "\\b(arrange a move|book a move|schedule a move|make (a )?booking|hire you|contact (you|the company)|get in touch)\\b",
        "response": "Call us, stop by, or use our website. Whatever's easiest."
      },
      {
        "id": "general_13",
        "question": "Do your trucks have GPS tracking?",
        "matchPattern": "\\b(gps|track(ing)? (your |the )?trucks|fleet tracking|vehicle tracking|track.*fleet)\\b",
        "response": "The newer trucks do. We're still working on getting the rest of the fleet updated."
      },
      {
        "id": "general_14",
        "question": "Do you enjoy working with your brother?",
        "matchPattern": "\\b(enjoy.*(brother|rod|roderick)|like.*(brother|rod|roderick)|working with your brother|work.*(brother|rod|roderick))\\b",
        "response": "We're twins, Detective. I've been working with him since before either of us had a choice."
      },
      {
        "id": "general_15",
        "question": "Have you noticed anything unusual around the business lately?",
        "matchPattern": "\\b(unusual|suspicious|strange|odd (activity|things)|anything (weird|out of the ordinary)|noticed anything)\\b",
        "response": "Not really."
      },
      {
        "id": "unknown_person",
        "question": "Do you know John Smith?",
        "matchPattern": "\\b(?:do you know|did you know|have you (?:seen|met|heard of)|heard of|know anything about|what do you know about|are you familiar with)\\s+(?:(?:a|an|the)\\s+)?(?:[a-z]+\\s+){1,2}[a-z]+\\b",
        "response": "Can't say I know them. Sorry."
      },
            {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Aww, thanks! Happy to help."
      }
    ]
  },
  "miller133": {
    "person": "Kate",
    "openingLine": "Hello again.  Can you make it quick... I gotta get the kids to soccer practice",
    "generalDialogue": [
      {
        "id": "courtesy_thanks",
        "question": "Thank you.",
        "matchPattern": "thank",
        "response": "Oh, you’re welcome, officer."
      }
    ]
  }
};

// Detective-specific speech is supplied by the permanent dialogue records.
// Getters let the existing engine receive a normal string at conversation time.
(function() {
  function detectivePart(part) {
    return (typeof poeCampaign !== 'undefined' && poeCampaign && poeCampaign.detective &&
      typeof poeCampaign.detective[part] === 'string') ? poeCampaign.detective[part] : '';
  }
  function personalize(id, template) {
    const entry=poePermanentBusinessDialogue.purple.generalDialogue.find(item=>item.id===id);
    if(!entry)throw Error('Damian dialogue entry missing: '+id);
    Object.defineProperty(entry,'response',{
      enumerable:true,configurable:false,
      get:function(){
        return template.replace(/\{detective_(first|last)\}/g, function(_,which){
          return detectivePart(which==='first'?'firstName':'lastName') || 'Detective';
        });
      }
    });
  }
  personalize('general_01','Damian, and yours is {detective_first}?');
  personalize('general_15','Nothing I am willing to divulge, Detective {detective_last}.');
})();

const poeNonDossierGenericResponses = {
  "detective_partner": {
    "genericResponse": "Can you rephrase the question?",
    "source": "case1-content.js askPartner()"
  }
};

function openHospitalSite() {
  const screen = state.ctx === 'desk' ? document.getElementById('computer-screen-desk') : document.getElementById('computer-screen');
  if (!screen) return;
  screen.innerHTML = `
    <div style="font-family:Arial,sans-serif; color:#000; background:#fff; padding:10px;">
      <div style="background:#003366; color:#fff; padding:12px; font-size:1.3em;">St. Arthelais Memorial Hospital</div>
      <div style="padding:15px;">
        <p><strong>Transplant Center</strong> — Regional leader in organ transplantation.</p>
        <p>325 Broad Street<br>Allantown</p>
        <p>Main: (555) 014-3285<br>Transplant Ward: (555) 014-3290</p>
        <button onclick="selectAddress('325 Broad St', 'St Arthelais Memorial')" style="margin-top:10px; padding:6px 12px;">Add address to map</button>
        <br><br>
        <button onclick="openTool('search')">Back to search</button>
      </div>
    </div>`;
}


// Website-derived restaurant menus and club rosters. No inventory, case flags,
// location changes, or progression effects. The engine runs authored case and
// permanent dialogue before this narrowly scoped menu/lineup extension.
const poeVenueMenus = {
 "418 Bellmont Avenue": [
  [
   "Burrata e Pomodori",
   "$19",
   "Fresh burrata, ripe tomatoes, basil, olive oil, grilled country bread.",
   "Antipasti"
  ],
  [
   "Carpaccio di Manzo",
   "$24",
   "Thinly sliced beef tenderloin, arugula, shaved Parmigiano-Reggiano, lemon.",
   "Antipasti"
  ],
  [
   "Calamari Fritti",
   "$21",
   "Lightly fried calamari, lemon, house marinara.",
   "Antipasti"
  ],
  [
   "Pappardelle al Cinghiale",
   "$38",
   "Handmade pappardelle, slow-braised wild boar ragù, Pecorino Romano.",
   "Primi Piatti"
  ],
  [
   "Risotto ai Funghi Porcini",
   "$36",
   "Carnaroli rice, porcini mushrooms, aged Parmigiano-Reggiano.",
   "Primi Piatti"
  ],
  [
   "Ravioli di Ricotta e Spinaci",
   "$34",
   "Ricotta and spinach ravioli, sage brown butter, Parmigiano-Reggiano.",
   "Primi Piatti"
  ],
  [
   "Ossobuco alla Milanese",
   "$54",
   "Slow-braised veal shank, saffron risotto, gremolata.",
   "Secondi Piatti"
  ],
  [
   "Branzino al Forno",
   "$49",
   "Roasted Mediterranean sea bass, lemon, herbs, seasonal vegetables.",
   "Secondi Piatti"
  ],
  [
   "Vitello alla Marsala",
   "$46",
   "Veal medallions, mushrooms, Marsala wine sauce, roasted potatoes.",
   "Secondi Piatti"
  ],
  [
   "Tiramisù",
   "$14",
   "Espresso-soaked savoiardi, mascarpone cream, cocoa.",
   "Dolci"
  ],
  [
   "Panna Cotta",
   "$13",
   "Vanilla cream, seasonal fruit.",
   "Dolci"
  ],
  [
   "Cannoli Siciliani",
   "$13",
   "Crisp pastry shells, sweet ricotta, pistachio.",
   "Dolci"
  ],
  [
   "Chianti",
   "",
   "Served by the glass or bottle.",
   "Wine"
  ]
 ],
 "vincent_bop": [
  [
   "The Tell-Tale Heart",
   "$17",
   "Seared duck hearts, crispy shallots, roasted garlic purée, and red wine reduction.",
   "Tonight’s Features"
  ],
  [
   "The Black Cat",
   "$18",
   "Blackened catfish over smoked cheddar grits with dark peppercorn butter.",
   "Tonight’s Features"
  ],
  [
   "The Pit and the Pendulum",
   "$19",
   "Grilled lamb skewer suspended over harissa yogurt with warm flatbread.",
   "Tonight’s Features"
  ],
  [
   "The Masque of the Red Death",
   "$15",
   "Roasted beet carpaccio, whipped goat cheese, candied walnuts, pomegranate, and red wine vinaigrette.",
   "Tonight’s Features"
  ],
  [
   "The Cask of Amontillado",
   "$34",
   "Slow-braised beef short ribs in a sherry reduction made with 187-proof Lustau sherry, served with garlic mashed potatoes and roasted root vegetables.",
   "Tonight’s Features"
  ],
  [
   "The Fall of the House of Usher",
   "$24",
   "Double-stack burger with aged cheddar, caramelized onions, smoked bacon, and whiskey glaze.",
   "Tonight’s Features"
  ],
  [
   "The Premature Burial",
   "$21",
   "Raw oysters buried beneath spinach, cream, Parmesan, and breadcrumbs, then broiled until golden.",
   "Tonight’s Features"
  ],
  [
   "A Descent into the Maelström",
   "$29",
   "Seafood linguine with shrimp, scallops, and mussels in saffron cream.",
   "Tonight’s Features"
  ],
  [
   "Seared Scallops",
   "$18",
   "Cauliflower purée, brown butter, and chive oil.",
   "Starters"
  ],
  [
   "House Charcuterie",
   "$17",
   "Cured meats, pickled vegetables, mustard, and grilled bread.",
   "Starters"
  ],
  [
   "Whipped Ricotta Toast",
   "$14",
   "Honey, cracked pepper, toasted walnuts, and grilled sourdough.",
   "Starters"
  ],
  [
   "Pub Mussels",
   "$16",
   "White wine, garlic, herbs, and grilled bread.",
   "Starters"
  ],
  [
   "Braised Short Rib",
   "$32",
   "Roasted root vegetables, pan jus, and potato purée.",
   "Mains"
  ],
  [
   "Roasted Duck Breast",
   "$31",
   "Cherry gastrique, farro, and wilted greens.",
   "Mains"
  ],
  [
   "Steak Frites",
   "$33",
   "Hanger steak, hand-cut fries, and maître d'hôtel butter.",
   "Mains"
  ],
  [
   "Market Fish",
   "$30",
   "Chef's preparation with seasonal accompaniments.",
   "Mains"
  ],
  [
   "Dark Chocolate Torte",
   "$11",
   "Hazelnut crumble and sea salt.",
   "Dessert"
  ],
  [
   "Lemon Panna Cotta",
   "$10",
   "Blueberry compote and crisp sugar wafer.",
   "Dessert"
  ],
  [
   "Vanilla Bean Affogato",
   "$9",
   "Espresso over vanilla bean ice cream.",
   "Dessert"
  ],
  [
   "Black Veil",
   "$16",
   "Gin, blackberry, dry vermouth, lemon, and a whisper of smoke.",
   "Signature Cocktails"
  ],
  [
   "Blood Moon",
   "$16",
   "Bourbon, blood orange, amaro, and bitters.",
   "Signature Cocktails"
  ],
  [
   "Graveyard Shift",
   "$15",
   "Rye, coffee liqueur, nocino, and orange peel.",
   "Signature Cocktails"
  ],
  [
   "Midnight Mass",
   "$15",
   "Tequila, black currant, lime, and chili tincture.",
   "Signature Cocktails"
  ],
  [
   "Draft Selection",
   "$8-10",
   "Rotating craft beer, stout, lager, and pale ale.",
   "Beer, Wine, and Spirits"
  ],
  [
   "Wine by the Glass",
   "$11-15",
   "Red, white, rosé, and sparkling selections.",
   "Beer, Wine, and Spirits"
  ],
  [
   "Whiskey Shelf",
   "Varies",
   "Bourbon, rye, Scotch, and Irish whiskey.",
   "Beer, Wine, and Spirits"
  ],
  [
   "After Dinner Pour",
   "Varies",
   "Amaro, port, sherry, and digestif selections.",
   "Beer, Wine, and Spirits"
  ]
 ],
 "sandra_hawk": [
  [
   "L'Omelette du Duc",
   "$29",
   "Gruyère, crème fraîche, fine chives, black truffle.",
   "Les Omelettes"
  ],
  [
   "Omelette aux Fines Herbes",
   "$19",
   "Chives, parsley, tarragon, chervil, cultured butter.",
   "Les Omelettes"
  ],
  [
   "Omelette Lorraine",
   "$22",
   "Smoked bacon, caramelized onion, Gruyère.",
   "Les Omelettes"
  ],
  [
   "Wild Mushroom & Gruyère",
   "$23",
   "Sautéed mushrooms, thyme, aged Gruyère.",
   "Les Omelettes"
  ],
  [
   "Smoked Salmon Omelette",
   "$25",
   "Smoked salmon, dill crème fraîche, capers.",
   "Les Omelettes"
  ],
  [
   "Omelette Provençale",
   "$21",
   "Roasted tomatoes, basil, chèvre, sweet peppers.",
   "Les Omelettes"
  ],
  [
   "Eggs Benedict",
   "$22",
   "Poached eggs, Canadian bacon, toasted English muffin, hollandaise.",
   "Brunch Salé"
  ],
  [
   "Florentine Benedict",
   "$21",
   "Spinach, poached eggs, hollandaise.",
   "Brunch Salé"
  ],
  [
   "Croque Madame",
   "$24",
   "Ham, Gruyère, béchamel, sunny-side-up egg.",
   "Brunch Salé"
  ],
  [
   "Quiche Lorraine",
   "$21",
   "Smoked bacon, Gruyère, buttery pastry, simple salad.",
   "Brunch Salé"
  ],
  [
   "Steak & Eggs",
   "$32",
   "Grilled steak, two eggs, breakfast potatoes.",
   "Brunch Salé"
  ],
  [
   "Shakshuka",
   "$22",
   "Eggs baked in spiced tomato and pepper sauce, toasted bread.",
   "Brunch Salé"
  ],
  [
   "Duck Confit Hash",
   "$27",
   "Crispy potatoes, shredded duck, onions, poached egg.",
   "Brunch Salé"
  ],
  [
   "Croque Monsieur",
   "$22",
   "Ham, Gruyère, béchamel, toasted country bread.",
   "Brunch Salé"
  ],
  [
   "Brioche French Toast",
   "$21",
   "Thick-cut brioche, vanilla custard, berries, maple syrup.",
   "Brunch Sucré"
  ],
  [
   "Lemon Ricotta Pancakes",
   "$20",
   "Whipped ricotta, lemon zest, seasonal fruit.",
   "Brunch Sucré"
  ],
  [
   "Crêpes Suzette",
   "$22",
   "Thin crêpes, orange-butter sauce.",
   "Brunch Sucré"
  ],
  [
   "Belgian Waffle",
   "$19",
   "Chantilly cream, strawberries, warm maple syrup.",
   "Brunch Sucré"
  ],
  [
   "Nutella & Banana Crêpes",
   "$19",
   "Hazelnut spread, sliced banana, powdered sugar.",
   "Brunch Sucré"
  ],
  [
   "Seasonal Fruit Clafoutis",
   "$18",
   "Warm baked custard with seasonal fruit.",
   "Brunch Sucré"
  ],
  [
   "Salade Niçoise",
   "$24",
   "Tuna, green beans, potatoes, olives, tomato, egg.",
   "À Côté"
  ],
  [
   "Avocado Tartine",
   "$19",
   "Smashed avocado, radish, lemon, sourdough.",
   "À Côté"
  ],
  [
   "Yogurt Parfait",
   "$14",
   "Greek yogurt, granola, berries, honey.",
   "À Côté"
  ],
  [
   "Seasonal Fruit Plate",
   "$13",
   "A selection of fresh seasonal fruit.",
   "À Côté"
  ],
  [
   "Little Gem Salad",
   "$16",
   "Herb vinaigrette, shaved radish, toasted almonds.",
   "À Côté"
  ],
  [
   "Smoked Salmon Tartine",
   "$23",
   "Smoked salmon, whipped cream cheese, capers, dill.",
   "À Côté"
  ],
  [
   "Butter Croissant",
   "$6",
   "Flaky, golden, served warm.",
   "La Boulangerie & Sides"
  ],
  [
   "Pain au Chocolat",
   "$7",
   "Chocolate-filled pastry.",
   "La Boulangerie & Sides"
  ],
  [
   "Fresh Baguette & Butter",
   "$8",
   "Country butter, sea salt.",
   "La Boulangerie & Sides"
  ],
  [
   "Breakfast Potatoes",
   "$8",
   "Crispy potatoes with herbs.",
   "La Boulangerie & Sides"
  ],
  [
   "Thick-Cut Bacon",
   "$9",
   "Three slices.",
   "La Boulangerie & Sides"
  ],
  [
   "Two Eggs",
   "$8",
   "Prepared to preference.",
   "La Boulangerie & Sides"
  ],
  [
   "Fresh Greens",
   "$7",
   "Lightly dressed.",
   "La Boulangerie & Sides"
  ],
  [
   "House Jam & Toast",
   "$8",
   "Toasted country bread, seasonal preserve.",
   "La Boulangerie & Sides"
  ],
  [
   "Espresso",
   "$4",
   "Single shot.",
   "Café & Cocktails"
  ],
  [
   "Cappuccino",
   "$6",
   "Espresso and silky milk foam.",
   "Café & Cocktails"
  ],
  [
   "Café au Lait",
   "$6",
   "Fresh coffee with steamed milk.",
   "Café & Cocktails"
  ],
  [
   "French Press Coffee",
   "$8",
   "For one leisurely morning.",
   "Café & Cocktails"
  ],
  [
   "Fresh Orange Juice",
   "$7",
   "Freshly squeezed.",
   "Café & Cocktails"
  ],
  [
   "Classic Mimosa",
   "$14",
   "Sparkling wine and orange juice.",
   "Café & Cocktails"
  ],
  [
   "Peach Bellini",
   "$15",
   "Peach purée and sparkling wine.",
   "Café & Cocktails"
  ],
  [
   "Bloody Mary",
   "$16",
   "Vodka, spiced tomato, citrus.",
   "Café & Cocktails"
  ],
  [
   "Kir Royale",
   "$17",
   "Crème de cassis and sparkling wine.",
   "Café & Cocktails"
  ],
  [
   "Champagne by the Glass",
   "$19",
   "A celebratory pour.",
   "Café & Cocktails"
  ]
 ],
 "amelia_b_delia": [
  [
   "2-Piece Chicken Meal",
   "$9.49",
   "Two pieces of fried chicken",
   "Chicken Meals"
  ],
  [
   "3-Piece Chicken Meal",
   "$11.99",
   "Three pieces of fried chicken",
   "Chicken Meals"
  ],
  [
   "4-Piece Chicken Meal",
   "$14.49",
   "Four pieces of fried chicken",
   "Chicken Meals"
  ],
  [
   "Chicken & Biscuit",
   "$5.49",
   "One piece of fried chicken and a warm biscuit",
   "Chicken Meals"
  ],
  [
   "Classic Crispy Chicken Sandwich",
   "$7.99",
   "Pickles and mayonnaise on a toasted bun",
   "Sandwiches"
  ],
  [
   "Spicy Chicken Sandwich",
   "$8.49",
   "Spicy chicken fillet, slaw and pickles",
   "Sandwiches"
  ],
  [
   "Deluxe Chicken Sandwich",
   "$8.99",
   "Lettuce, tomato, cheese and mayonnaise",
   "Sandwiches"
  ],
  [
   "Chicken Sandwich Combo",
   "$12.49",
   "Your choice of sandwich, regular side and fountain drink",
   "Sandwiches"
  ],
  [
   "3-Piece Chicken Tenders",
   "$7.99",
   "With your choice of dipping sauce",
   "Tenders & Wings"
  ],
  [
   "5-Piece Chicken Tenders",
   "$10.99",
   "With your choice of dipping sauce",
   "Tenders & Wings"
  ],
  [
   "6-Piece Buffalo Wings",
   "$10.49",
   "Tossed in buffalo sauce",
   "Tenders & Wings"
  ],
  [
   "6-Piece Barbecue Wings",
   "$10.49",
   "Glazed in barbecue sauce",
   "Tenders & Wings"
  ],
  [
   "Mashed Potatoes & Gravy",
   "$3.49",
   "",
   "Sides & Biscuits"
  ],
  [
   "Coleslaw",
   "$3.29",
   "",
   "Sides & Biscuits"
  ],
  [
   "Macaroni & Cheese",
   "$3.99",
   "",
   "Sides & Biscuits"
  ],
  [
   "Buttered Corn",
   "$3.29",
   "",
   "Sides & Biscuits"
  ],
  [
   "Homestyle Baked Beans",
   "$3.49",
   "",
   "Sides & Biscuits"
  ],
  [
   "Cranberry Sauce",
   "$2.99",
   "",
   "Sides & Biscuits"
  ],
  [
   "Cornbread",
   "$2.99",
   "",
   "Sides & Biscuits"
  ],
  [
   "Buttermilk Biscuit",
   "$1.49",
   "",
   "Sides & Biscuits"
  ],
  [
   "French Fries",
   "$3.49",
   "",
   "Sides & Biscuits"
  ],
  [
   "Apple Pie",
   "$4.49",
   "",
   "Desserts"
  ],
  [
   "Peach Cobbler",
   "$4.99",
   "",
   "Desserts"
  ],
  [
   "Chocolate Pudding",
   "$3.49",
   "",
   "Desserts"
  ],
  [
   "Fountain Soda",
   "$2.79",
   "Regular",
   "Drinks"
  ],
  [
   "Fresh Lemonade",
   "$3.29",
   "",
   "Drinks"
  ],
  [
   "Sweet Iced Tea",
   "$2.99",
   "",
   "Drinks"
  ],
  [
   "Chocolate or Vanilla Milkshake",
   "$5.49",
   "",
   "Drinks"
  ],
  [
   "Bottled Water",
   "$2.29",
   "",
   "Drinks"
  ],
  [
   "8-Piece Family Meal",
   "$29.99",
   "8 pieces of chicken, 2 large sides, 4 biscuits",
   "Family Meals"
  ],
  [
   "12-Piece Family Meal",
   "$42.99",
   "12 pieces of chicken, 3 large sides, 6 biscuits",
   "Family Meals"
  ],
  [
   "16-Piece Family Meal",
   "$54.99",
   "16 pieces of chicken, 4 large sides, 8 biscuits",
   "Family Meals"
  ],
  [
   "The Mayflower Mash-Up",
   "$9.99 / combo $13.49",
   "Crispy chicken sandwich with mashed potatoes, gravy, cornbread stuffing and cranberry sauce on a toasted bun.",
   "Limited time offer"
  ]
 ],
 "eloise_cheval": [
  [
   "The Imp of the Perverse",
   "$3.75",
   "Dark chocolate truffle with a surprising chili center.",
   "Chocolates"
  ],
  [
   "Classic Chocolate Truffle",
   "$3.25",
   "Silky chocolate ganache, dusted in cocoa.",
   "Chocolates"
  ],
  [
   "Hazelnut Praline",
   "$3.50",
   "Milk chocolate with a crisp hazelnut center.",
   "Chocolates"
  ],
  [
   "Sea Salt Caramel",
   "$3.50",
   "Soft caramel in dark chocolate, finished with flaky salt.",
   "Chocolates"
  ],
  [
   "Assorted Bonbon Box",
   "$19.00",
   "Six selections from the chocolate case.",
   "Chocolates"
  ],
  [
   "Annabel Lee",
   "$4.25",
   "Vanilla-and-rose macaron with raspberry filling.",
   "French Pastries"
  ],
  [
   "Chocolate Éclair",
   "$6.50",
   "Choux pastry, vanilla custard, chocolate glaze.",
   "French Pastries"
  ],
  [
   "Pistachio Macaron",
   "$3.75",
   "Almond shell with pistachio buttercream.",
   "French Pastries"
  ],
  [
   "Mille-Feuille",
   "$8.00",
   "Layers of crisp puff pastry and pastry cream.",
   "French Pastries"
  ],
  [
   "Vanilla Cream Puff",
   "$5.25",
   "Choux pastry filled with vanilla cream.",
   "French Pastries"
  ],
  [
   "Madeleines",
   "$5.50",
   "Three delicate butter cakes.",
   "French Pastries"
  ],
  [
   "Opera Cake",
   "$9.50",
   "Almond sponge, coffee buttercream, and chocolate ganache.",
   "Cakes & Tarts"
  ],
  [
   "Chocolate Mousse Cake",
   "$9.00",
   "Deep chocolate mousse over a tender chocolate base.",
   "Cakes & Tarts"
  ],
  [
   "Strawberry Shortcake",
   "$8.75",
   "Vanilla sponge, whipped cream, fresh strawberries.",
   "Cakes & Tarts"
  ],
  [
   "Lemon Tart",
   "$8.25",
   "Bright lemon curd with a delicate pastry shell.",
   "Cakes & Tarts"
  ],
  [
   "The Bells",
   "$12.50",
   "Three miniature chocolate mousse domes, each with a different filling.",
   "Cakes & Tarts"
  ],
  [
   "Chocolate-Dipped Strawberries",
   "$9.00",
   "Four fresh strawberries coated in chocolate.",
   "Sweet Treats"
  ],
  [
   "Petit Fours",
   "$8.50",
   "Three miniature iced cakes.",
   "Sweet Treats"
  ],
  [
   "Cannoli",
   "$8.00",
   "Two crisp shells filled with sweetened ricotta.",
   "Sweet Treats"
  ],
  [
   "Chocolate Caramel Tartlet",
   "$6.75",
   "Buttery tart shell with chocolate and caramel.",
   "Sweet Treats"
  ],
  [
   "Espresso",
   "$3.50",
   "Rich and simple.",
   "From the Espresso Bar"
  ],
  [
   "Cappuccino",
   "$5.25",
   "Espresso with steamed milk and foam.",
   "From the Espresso Bar"
  ],
  [
   "Café au Lait",
   "$4.75",
   "Fresh coffee and steamed milk.",
   "From the Espresso Bar"
  ],
  [
   "Café Mocha",
   "$6.25",
   "Espresso, chocolate, steamed milk.",
   "From the Espresso Bar"
  ],
  [
   "Caramel Latte",
   "$6.00",
   "Espresso with caramel and steamed milk.",
   "From the Espresso Bar"
  ],
  [
   "Iced Coffee",
   "$4.25",
   "Freshly brewed and served chilled.",
   "From the Espresso Bar"
  ],
  [
   "French Hot Chocolate",
   "$6.75",
   "Rich, velvety drinking chocolate.",
   "Tea & More"
  ],
  [
   "Chai Latte",
   "$5.75",
   "Spiced tea with steamed milk.",
   "Tea & More"
  ],
  [
   "Loose-Leaf Tea",
   "$4.50",
   "Choose from our tea selection.",
   "Tea & More"
  ],
  [
   "Iced Tea",
   "$4.00",
   "Fresh brewed and poured over ice.",
   "Tea & More"
  ],
  [
   "Sparkling Water",
   "$3.75",
   "Chilled and bubbly.",
   "Tea & More"
  ]
 ],
 "jordie_greenblatt": [
  [
   "Country Sourdough",
   "$8.50",
   "",
   "Daily Breads"
  ],
  [
   "Seeded Multigrain",
   "$8.75",
   "",
   "Daily Breads"
  ],
  [
   "French Baguette",
   "$4.50",
   "",
   "Daily Breads"
  ],
  [
   "Rosemary Focaccia",
   "$7.50",
   "",
   "Daily Breads"
  ],
  [
   "Classic White Sandwich Loaf",
   "$6.25",
   "",
   "Daily Breads"
  ],
  [
   "Marble Rye",
   "$7.25",
   "",
   "Daily Breads"
  ],
  [
   "Butter Croissant",
   "$4.25",
   "",
   "Morning Pastries"
  ],
  [
   "Chocolate Croissant",
   "$4.75",
   "",
   "Morning Pastries"
  ],
  [
   "Almond Croissant",
   "$5.00",
   "",
   "Morning Pastries"
  ],
  [
   "Cinnamon Roll",
   "$4.75",
   "",
   "Morning Pastries"
  ],
  [
   "Apple Turnover",
   "$4.50",
   "",
   "Morning Pastries"
  ],
  [
   "Blueberry Muffin",
   "$3.75",
   "",
   "Morning Pastries"
  ],
  [
   "Chocolate Chip Cookie",
   "$2.75",
   "",
   "Something Sweet"
  ],
  [
   "Oatmeal Raisin Cookie",
   "$2.75",
   "",
   "Something Sweet"
  ],
  [
   "Brownie",
   "$3.75",
   "",
   "Something Sweet"
  ],
  [
   "Lemon Bar",
   "$3.95",
   "",
   "Something Sweet"
  ],
  [
   "Fruit Tartlet",
   "$5.50",
   "",
   "Something Sweet"
  ],
  [
   "Slice of Carrot Cake",
   "$6.25",
   "",
   "Something Sweet"
  ],
  [
   "Fresh Brewed Coffee",
   "$2.75",
   "",
   "To Sip"
  ],
  [
   "Espresso",
   "$2.95",
   "",
   "To Sip"
  ],
  [
   "Cappuccino",
   "$4.25",
   "",
   "To Sip"
  ],
  [
   "Hot Tea",
   "$2.75",
   "",
   "To Sip"
  ],
  [
   "Hot Chocolate",
   "$3.75",
   "",
   "To Sip"
  ],
  [
   "Iced Coffee",
   "$3.50",
   "",
   "To Sip"
  ]
 ],
 "chaz_chesterton": [
  [
   "Basket of Wings",
   "$12",
   "Buffalo, BBQ, or garlic parmesan",
   "Bar Food"
  ],
  [
   "Loaded Nachos",
   "$10",
   "Cheese, jalapeños, salsa, sour cream",
   "Bar Food"
  ],
  [
   "Nest Burger",
   "$13",
   "Cheddar, pickles, lettuce, house sauce",
   "Bar Food"
  ],
  [
   "Mozzarella Sticks",
   "$8",
   "Served with marinara",
   "Bar Food"
  ],
  [
   "Basket of Fries",
   "$6",
   "Plain or seasoned",
   "Bar Food"
  ],
  [
   "Chicken Tenders",
   "$10",
   "Choice of dipping sauce",
   "Bar Food"
  ],
  [
   "Draft Beer",
   "Ask",
   "Rotating taps",
   "At the Bar"
  ],
  [
   "Pitchers",
   "Ask",
   "Selected drafts",
   "At the Bar"
  ],
  [
   "House Mixed Drinks",
   "Ask",
   "Standard pours and mixers",
   "At the Bar"
  ],
  [
   "Hard Seltzers",
   "Ask",
   "Assorted varieties",
   "At the Bar"
  ],
  [
   "Soda & Lemonade",
   "$3",
   "Non-alcoholic",
   "At the Bar"
  ],
  [
   "Bottled Water",
   "$2",
   "",
   "At the Bar"
  ]
 ],
 "alice_carroll": [
  [
   "Pale Blue Eye",
   "$18",
   "Butterfly pea flower-infused gin, elderflower liqueur, fresh lemon, tonic. Blue in the glass, shifting to violet as citrus is added.",
   "Signature cocktails"
  ],
  [
   "Typhoid Mary",
   "$17",
   "Pepper-infused vodka, tomato juice, lemon, Worcestershire, hot sauce, smoked salt. Pickled vegetables and a cracked-pepper rim.",
   "Signature cocktails"
  ],
  [
   "Lucretia Borgia",
   "$19",
   "Italian gin, blood orange, Aperol, rosemary syrup, prosecco. A bittersweet crimson cocktail with a rosemary garnish.",
   "Signature cocktails"
  ],
  [
   "The Angel of Death",
   "$19",
   "Angel's Envy Bourbon, Amaro Montenegro, black cherry syrup, aromatic bitters, orange bitters. Served over a clear ice cube with flamed orange peel.",
   "Signature cocktails"
  ],
  [
   "Santa Muerta",
   "$19",
   "Reposado tequila, tamarind, pineapple, lime, ancho chile liqueur. Served with dehydrated pineapple and a chile-salt rim.",
   "Signature cocktails"
  ],
  [
   "Dear Becomes Her",
   "$18",
   "Vodka, Chambord, raspberry purée, lemon, sparkling rosé. Deep pink, served in a coupe with fresh raspberry.",
   "Signature cocktails"
  ],
  [
   "Garden Spritz",
   "$12",
   "Seedless grape, lemon, rosemary, alcohol-free sparkling wine.",
   "Spirit-Free"
  ],
  [
   "After Hours",
   "$12",
   "Cold brew, vanilla, cacao, oat milk, aromatic spice.",
   "Spirit-Free"
  ],
  [
   "Old Fashioned",
   "From $16",
   "",
   "Classic cocktails"
  ],
  [
   "Martini",
   "From $16",
   "",
   "Classic cocktails"
  ],
  [
   "Manhattan",
   "From $17",
   "",
   "Classic cocktails"
  ],
  [
   "Negroni",
   "From $16",
   "",
   "Classic cocktails"
  ],
  [
   "Daiquiri",
   "From $15",
   "",
   "Classic cocktails"
  ],
  [
   "French 75",
   "From $16",
   "",
   "Classic cocktails"
  ],
  [
   "Sidecar",
   "From $16",
   "",
   "Classic cocktails"
  ],
  [
   "Whiskey Sour",
   "From $16",
   "",
   "Classic cocktails"
  ]
 ],
 "janine_bob_brownstone": [
  [
   "Wings of Mazel",
   "$14.99",
   "Bone-in chicken wings tossed in Buffalo, smoky BBQ or sweet chili sauce. Celery on the side for appearances.",
   "Start Something"
  ],
  [
   "Chutzpah Chicken Nachos",
   "$13.99",
   "Chicken, black beans, jalapeños, fresh salsa, guacamole and creamy dairy-free sauce over tortilla chips.",
   "Start Something"
  ],
  [
   "The Whole Megillah Platter",
   "$22.99",
   "Wings, onion rings, chicken bites and pretzel nuggets. We said shareable. We didn't say you had to.",
   "Start Something"
  ],
  [
   "Don't Tell Your Bubbe Onion Rings",
   "$8.49",
   "Thick-cut battered onions, crisp and golden, with tangy house dipping sauce.",
   "Start Something"
  ],
  [
   "Shalom, Pretzel Bites",
   "$8.49",
   "Warm soft pretzel bites with mustard and a sweet-spicy dip. No cheese sauce. No argument.",
   "Start Something"
  ],
  [
   "It's Just a Little Hummus",
   "$10.99",
   "Hummus, warm pita, cucumbers, olives and roasted peppers. Famous last words before the second basket.",
   "Start Something"
  ],
  [
   "The Big Mensch Burger",
   "$18.99",
   "Two beef patties, grilled onions, lettuce, pickles and house sauce on a pareve bun. Fries included.",
   "Burgers & Sandwiches"
  ],
  [
   "The Meshuggeneh Burger",
   "$17.49",
   "Beef burger, spicy jalapeños, crispy onions, barbecue sauce and a little too much confidence.",
   "Burgers & Sandwiches"
  ],
  [
   "Nice Jewish Brisket Sandwich",
   "$19.49",
   "Slow-braised beef brisket, caramelized onion and a generous swipe of mustard on a toasted roll.",
   "Burgers & Sandwiches"
  ],
  [
   "Such a Deal Chicken Sandwich",
   "$16.49",
   "Crispy chicken, pickle slaw, lettuce and a peppery dairy-free sauce. We threw in the napkins.",
   "Burgers & Sandwiches"
  ],
  [
   "Nu? Another Burger?",
   "$15.99",
   "Classic grilled beef burger with tomato, lettuce and dill pickles. For the purist in the booth.",
   "Burgers & Sandwiches"
  ],
  [
   "Southwest, Schmouthwest",
   "$16.99",
   "Grilled chicken, avocado, pico de gallo and chipotle-style non-dairy sauce on a soft bun.",
   "Burgers & Sandwiches"
  ],
  [
   "Oy Vey BBQ Beef Ribs",
   "$26.49",
   "Slow-cooked beef ribs with house barbecue glaze, fries and tangy slaw.",
   "From the Grill"
  ],
  [
   "Steak? You Should Live So Well.",
   "$31.99",
   "Grilled ribeye, roasted potatoes and seasonal vegetables. A little celebration on a plate.",
   "From the Grill"
  ],
  [
   "Don't Be a Schnook Schnitzel",
   "$20.49",
   "Crispy breaded chicken cutlet with lemon, mashed potatoes made without dairy, and green beans.",
   "From the Grill"
  ],
  [
   "Mazel Tov Meatloaf",
   "$19.49",
   "Thick-cut beef meatloaf with onion gravy, dairy-free mashed potatoes and vegetables.",
   "From the Grill"
  ],
  [
   "My Mother Makes Better Chicken",
   "$21.99",
   "Half a roasted chicken with herb seasoning, golden potatoes and slaw. Hers probably is better.",
   "From the Grill"
  ],
  [
   "Salmon Chanted Evening",
   "$23.49",
   "Lemon-herb grilled kosher salmon with rice and seasonal vegetables.",
   "From the Grill"
  ],
  [
   "I'll Just Have a Salad",
   "$12.49",
   "Mixed greens, tomato, cucumber, red onion, toasted seeds and citrus vinaigrette. We won't tell anyone.",
   "Something Green"
  ],
  [
   "The Guilt-Free-ish Chicken Salad",
   "$18.49",
   "Grilled chicken, avocado, crisp greens and balsamic dressing. Very respectable.",
   "Something Green"
  ],
  [
   "Good for You, Salmon Bowl",
   "$21.49",
   "Grilled salmon, seasoned rice, crunchy vegetables and lemon dressing.",
   "Something Green"
  ],
  [
   "Don't Make a Tzimmes Rice Bowl",
   "$15.49",
   "Rice, black beans, peppers, avocado and fresh salsa with lime vinaigrette.",
   "Something Green"
  ],
  [
   "A Little Nosh Brownie",
   "$8.49",
   "Warm dairy-free chocolate brownie with chocolate sauce. Little is a relative term.",
   "Sweet Nothings & Sips"
  ],
  [
   "Applebaum's Apple Chutzpah",
   "$9.49",
   "Hot cinnamon-apple crisp topped with non-dairy vanilla frozen dessert.",
   "Sweet Nothings & Sips"
  ],
  [
   "Have Another Slice, Lemon Cake",
   "$8.49",
   "Bright citrus cake with a tangy glaze, made without dairy.",
   "Sweet Nothings & Sips"
  ],
  [
   "More Lemonade, Less Commentary",
   "$4.49",
   "Classic lemonade with optional strawberry or raspberry.",
   "Sweet Nothings & Sips"
  ],
  [
   "Iced Tea and a Good Sit",
   "$3.49",
   "Fresh-brewed black tea, sweetened or unsweetened.",
   "Sweet Nothings & Sips"
  ],
  [
   "Something from the Bar",
   "Ask us",
   "Kosher-approved beer, wine, spirits and mixed drinks. Ask what's pouring today.",
   "Sweet Nothings & Sips"
  ],
  [
   "Chicken? Schmicken!",
   "$16.99",
   "Crispy chicken tenders with fries and dairy-free dipping sauces.",
   "Fan favorites"
  ]
 ],
 "justin_tomlinson": [
  [
   "Memphis Dry-Rub Ribs",
   "$19 / $32",
   "Half rack / full rack. Our house rub, smoke, and time.",
   "From the smoker"
  ],
  [
   "Pulled Pork Plate",
   "$16",
   "Slow-smoked pork, two sides, and bread.",
   "From the smoker"
  ],
  [
   "Smoked Chicken Plate",
   "$17",
   "Half chicken, two sides, and bread.",
   "From the smoker"
  ],
  [
   "Chopped Brisket Plate",
   "$20",
   "Chopped smoked brisket with two sides.",
   "From the smoker"
  ],
  [
   "Memphis Pulled Pork Sandwich",
   "$11",
   "Pork piled high, slaw if you want it.",
   "Sandwiches & combos"
  ],
  [
   "Chopped Brisket Sandwich",
   "$14",
   "Smoky brisket on a toasted bun.",
   "Sandwiches & combos"
  ],
  [
   "Smoked Chicken Sandwich",
   "$11",
   "Hand-pulled smoked chicken, house sauce on the side.",
   "Sandwiches & combos"
  ],
  [
   "Pit Sampler",
   "$26",
   "Ribs, pork, chicken, two sides, and bread.",
   "Sandwiches & combos"
  ],
  [
   "Smoky Baked Beans",
   "$4",
   "",
   "The sides"
  ],
  [
   "Creamy Coleslaw",
   "$4",
   "",
   "The sides"
  ],
  [
   "Mac & Cheese",
   "$5",
   "",
   "The sides"
  ],
  [
   "Potato Salad",
   "$4",
   "",
   "The sides"
  ],
  [
   "Cornbread",
   "$3",
   "",
   "The sides"
  ],
  [
   "Family Pork Pack",
   "$49",
   "One pound of pulled pork, buns, two large sides. Feeds about four.",
   "Feed the crew"
  ],
  [
   "Family Rib Pack",
   "$79",
   "Two full racks, two large sides, and bread.",
   "Feed the crew"
  ],
  [
   "Sweet Tea / Lemonade",
   "$3",
   "Cold and ready to go.",
   "Feed the crew"
  ],
  [
   "Banana Pudding",
   "$5",
   "If there's any left.",
   "Feed the crew"
  ]
 ],
 "823 3rd St": [
  [
   "Knight's Lager Pitcher",
   "$9.00",
   "",
   "Tavern drinks"
  ],
  [
   "Dragon Breath Whiskey Shot",
   "$4.50",
   "",
   "Tavern drinks"
  ],
  [
   "Moat Water Vodka Soda",
   "$5.00",
   "",
   "Tavern drinks"
  ],
  [
   "Queen's Regret House Wine",
   "$6.00",
   "",
   "Tavern drinks"
  ],
  [
   "Castle Nachos",
   "$8.00",
   "",
   "Tavern food"
  ],
  [
   "Turkey Leg Basket*",
   "$11.00",
   "Not always turkey. Never ask follow-up questions.",
   "Tavern food"
  ]
 ],
 "joseph_chin": [
  [
   "Vegetable Spring Rolls",
   "$6.50",
   "",
   "Starters & Small Plates"
  ],
  [
   "Pork Potstickers",
   "$8.50",
   "",
   "Starters & Small Plates"
  ],
  [
   "Edamame",
   "$5.95",
   "",
   "Starters & Small Plates"
  ],
  [
   "Crab Rangoon",
   "$7.95",
   "",
   "Starters & Small Plates"
  ],
  [
   "Chicken Satay",
   "$9.95",
   "",
   "Starters & Small Plates"
  ],
  [
   "Fresh Vietnamese Spring Rolls",
   "$8.50",
   "",
   "Starters & Small Plates"
  ],
  [
   "Shrimp Tempura",
   "$11.95",
   "",
   "Starters & Small Plates"
  ],
  [
   "Korean Scallion Pancake",
   "$9.50",
   "",
   "Starters & Small Plates"
  ],
  [
   "General Tso’s Chicken",
   "$16.95",
   "",
   "Chinese Favorites"
  ],
  [
   "Kung Pao Chicken",
   "$16.50",
   "",
   "Chinese Favorites"
  ],
  [
   "Beef with Broccoli",
   "$17.95",
   "",
   "Chinese Favorites"
  ],
  [
   "Mapo Tofu",
   "$15.95",
   "",
   "Chinese Favorites"
  ],
  [
   "Sweet & Sour Pork",
   "$16.95",
   "",
   "Chinese Favorites"
  ],
  [
   "Vegetable Lo Mein",
   "$13.95",
   "",
   "Chinese Favorites"
  ],
  [
   "House Special Fried Rice",
   "$14.95",
   "",
   "Chinese Favorites"
  ],
  [
   "Mongolian Beef",
   "$18.50",
   "",
   "Chinese Favorites"
  ],
  [
   "Shrimp with Garlic Sauce",
   "$18.95",
   "",
   "Chinese Favorites"
  ],
  [
   "California Roll",
   "$7.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Spicy Tuna Roll",
   "$9.50",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Salmon Avocado Roll",
   "$9.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Vegetable Roll",
   "$7.50",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Chicken Teriyaki",
   "$17.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Beef Teriyaki",
   "$19.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Chicken Katsu Curry",
   "$18.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Vegetable Tempura",
   "$13.95",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Gyudon Beef Rice Bowl",
   "$17.50",
   "",
   "Japanese Kitchen & Sushi"
  ],
  [
   "Tonkotsu Ramen",
   "$17.95",
   "",
   "Japanese Ramen"
  ],
  [
   "Shoyu Ramen",
   "$16.95",
   "",
   "Japanese Ramen"
  ],
  [
   "Miso Ramen",
   "$17.50",
   "",
   "Japanese Ramen"
  ],
  [
   "Spicy Miso Ramen",
   "$18.50",
   "",
   "Japanese Ramen"
  ],
  [
   "Vegetable Ramen",
   "$16.50",
   "",
   "Japanese Ramen"
  ],
  [
   "Pho Tai (Rare Beef)",
   "$16.95",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Pho Ga (Chicken)",
   "$16.50",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Pho Dac Biet (Combination Beef)",
   "$18.50",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Vegetable Pho",
   "$15.95",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Banh Mi with Grilled Pork",
   "$12.95",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Banh Mi with Tofu",
   "$11.95",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Bun Thit Nuong (Grilled Pork Vermicelli)",
   "$17.50",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Com Suon (Grilled Pork Chop & Rice)",
   "$18.95",
   "",
   "Vietnamese Favorites"
  ],
  [
   "Pad Thai with Chicken",
   "$16.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Pad See Ew with Beef",
   "$17.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Pad Kra Pao with Chicken",
   "$17.50",
   "",
   "Thai Kitchen"
  ],
  [
   "Green Curry with Chicken",
   "$17.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Red Curry with Tofu",
   "$16.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Massaman Curry with Beef",
   "$19.50",
   "",
   "Thai Kitchen"
  ],
  [
   "Tom Kha Gai",
   "$9.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Tom Yum Shrimp Soup",
   "$10.95",
   "",
   "Thai Kitchen"
  ],
  [
   "Thai Basil Fried Rice",
   "$16.50",
   "",
   "Thai Kitchen"
  ],
  [
   "Beef Bulgogi",
   "$20.95",
   "",
   "Korean Favorites"
  ],
  [
   "Chicken Bulgogi",
   "$18.95",
   "",
   "Korean Favorites"
  ],
  [
   "Bibimbap",
   "$17.95",
   "",
   "Korean Favorites"
  ],
  [
   "Kimchi Fried Rice",
   "$15.95",
   "",
   "Korean Favorites"
  ],
  [
   "Japchae",
   "$17.50",
   "",
   "Korean Favorites"
  ],
  [
   "Tteokbokki",
   "$13.95",
   "",
   "Korean Favorites"
  ],
  [
   "Kimchi Jjigae",
   "$18.50",
   "",
   "Korean Favorites"
  ],
  [
   "Butter Chicken",
   "$19.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Chicken Tikka Masala",
   "$19.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Palak Paneer",
   "$17.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Chana Masala",
   "$16.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Vegetable Biryani",
   "$16.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Chicken Biryani",
   "$19.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Garlic Naan",
   "$4.50",
   "",
   "Indian Kitchen"
  ],
  [
   "Plain Naan",
   "$3.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Vegetable Samosas",
   "$7.95",
   "",
   "Indian Kitchen"
  ],
  [
   "Curry Laksa",
   "$19.50",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Char Kway Teow",
   "$18.50",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Hainanese Chicken Rice",
   "$18.95",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Nasi Goreng",
   "$17.95",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Mie Goreng",
   "$17.50",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Beef Rendang",
   "$22.95",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Chicken Satay with Peanut Sauce",
   "$18.50",
   "",
   "Malaysian, Singaporean & Indonesian"
  ],
  [
   "Steamed Jasmine Rice",
   "$3.50",
   "",
   "Sides & Extras"
  ],
  [
   "Brown Rice",
   "$4.00",
   "",
   "Sides & Extras"
  ],
  [
   "Garlic Fried Rice",
   "$6.95",
   "",
   "Sides & Extras"
  ],
  [
   "Kimchi",
   "$4.95",
   "",
   "Sides & Extras"
  ],
  [
   "Miso Soup",
   "$4.50",
   "",
   "Sides & Extras"
  ],
  [
   "Seaweed Salad",
   "$6.50",
   "",
   "Sides & Extras"
  ],
  [
   "Cucumber Salad",
   "$5.95",
   "",
   "Sides & Extras"
  ],
  [
   "Thai Iced Tea",
   "$5.50",
   "",
   "Drinks & Dessert"
  ],
  [
   "Vietnamese Iced Coffee",
   "$5.95",
   "",
   "Drinks & Dessert"
  ],
  [
   "Mango Lassi",
   "$5.95",
   "",
   "Drinks & Dessert"
  ],
  [
   "Jasmine Tea",
   "$3.50",
   "",
   "Drinks & Dessert"
  ],
  [
   "Green Tea",
   "$3.50",
   "",
   "Drinks & Dessert"
  ],
  [
   "Soft Drinks",
   "$3.25",
   "",
   "Drinks & Dessert"
  ],
  [
   "Mochi Ice Cream",
   "$7.50",
   "",
   "Drinks & Dessert"
  ],
  [
   "Mango Sticky Rice",
   "$9.50",
   "",
   "Drinks & Dessert"
  ],
  [
   "Sesame Balls",
   "$6.95",
   "",
   "Drinks & Dessert"
  ]
 ],
 "alice_pena": [
  [
   "Chips & Guacamole",
   "$8.50",
   "Fresh guacamole with warm tortilla chips.",
   "Appetizers"
  ],
  [
   "Queso Fundido",
   "$9.50",
   "Melted cheese with roasted poblanos and tortillas.",
   "Appetizers"
  ],
  [
   "Classic Nachos",
   "$10.50",
   "Chips with beans, queso, pico, jalapeños, and sour cream.",
   "Appetizers"
  ],
  [
   "Chicken Taquitos",
   "$10.00",
   "Crispy rolled tacos with lettuce, crema, and queso fresco.",
   "Appetizers"
  ],
  [
   "Street Tacos",
   "$12.50",
   "Three corn tortillas, onion, cilantro, lime, and salsa.",
   "Tacos"
  ],
  [
   "Crispy Taco Plate",
   "$13.00",
   "Two crunchy tacos served with rice and beans.",
   "Tacos"
  ],
  [
   "Fish Tacos",
   "$14.50",
   "Three grilled fish tacos with slaw and lime crema.",
   "Tacos"
  ],
  [
   "House Burrito",
   "$13.50",
   "Rice, beans, cheese, salsa, and your choice of filling.",
   "Burritos & Tortas"
  ],
  [
   "Smothered Burrito",
   "$15.00",
   "Large burrito covered in red or green sauce and melted cheese.",
   "Burritos & Tortas"
  ],
  [
   "Carnitas Torta",
   "$13.00",
   "Toasted telera with carnitas, beans, lettuce, tomato, and avocado.",
   "Burritos & Tortas"
  ],
  [
   "Enchilada Dinner",
   "$15.00",
   "Three cheese or chicken enchiladas with rice and beans.",
   "Dinner Plates"
  ],
  [
   "Combination Plate",
   "$16.00",
   "Taco, enchilada, rice, and refried beans.",
   "Dinner Plates"
  ],
  [
   "Chile Relleno Plate",
   "$15.50",
   "Roasted poblano stuffed with cheese, red sauce, rice, and beans.",
   "Dinner Plates"
  ],
  [
   "Tamale Dinner",
   "$14.50",
   "Two pork tamales with red chile sauce, rice, and beans.",
   "Dinner Plates"
  ],
  [
   "Sizzling Fajitas",
   "$18.00",
   "Peppers, onions, warm tortillas, and house sides.",
   "Grill"
  ],
  [
   "Pollo Asado",
   "$17.00",
   "Citrus-marinated grilled chicken with rice, beans, and tortillas.",
   "Grill"
  ],
  [
   "Carne Asada Plate",
   "$20.00",
   "Grilled steak, rice, beans, guacamole, and tortillas.",
   "Grill"
  ],
  [
   "Mexican Rice",
   "$3.50",
   "A side of our seasoned rice.",
   "Sides & Desserts"
  ],
  [
   "Refried Beans",
   "$3.50",
   "Topped with a little melted cheese.",
   "Sides & Desserts"
  ],
  [
   "Churros",
   "$6.50",
   "Cinnamon-sugar churros with chocolate dipping sauce.",
   "Sides & Desserts"
  ],
  [
   "House Flan",
   "$6.50",
   "Traditional caramel custard.",
   "Sides & Desserts"
  ],
  [
   "Edgar Allan Pollo",
   "$10.00",
   "Chicken nachos piled with grilled chicken, queso, black beans, pico de gallo, jalapeños, sour cream, and guacamole.",
   "Happy hour (dine-in only)"
  ],
  [
   "Tell-Tale Torta",
   "$9.00",
   "Toasted telera roll with carnitas, beans, avocado, queso fresco, and a sneaky layer of spicy red salsa.",
   "Happy hour (dine-in only)"
  ],
  [
   "Nevermore Margarita",
   "Ask your server",
   "Bottomless house margaritas during happy hour, subject to house service limits.",
   "Happy hour (dine-in only)"
  ],
  [
   "Cuervo Gold-Bug",
   "$8.00",
   "A bright, golden tequila cocktail made with José Cuervo Gold.",
   "Happy hour (dine-in only)"
  ],
  [
   "The Red Death",
   "$8.00",
   "A bold, fiery red cocktail for guests who like a serious kick.",
   "Happy hour (dine-in only)"
  ],
  [
   "The Maelström",
   "$8.00",
   "A colorful, swirled frozen cocktail.",
   "Happy hour (dine-in only)"
  ]
 ],
 "sofie_bastone": [
  [
   "Oval Portrait Pizza",
   "",
   "Mushrooms, sun-dried tomatoes and black olives arranged to resemble Edgar Allan Poe.",
   "Specialty pizzas"
  ],
  [
   "A Descent into the Maelstrom",
   "",
   "One of our specialty Poe’s Pies.",
   "Specialty pizzas"
  ],
  [
   "The Masque of the Red Death",
   "",
   "One of our specialty Poe’s Pies.",
   "Specialty pizzas"
  ]
 ]
};
const poeVenueMenuIntroductions = {
  '418 Bellmont Avenue': ['We serve traditional Italian dinners: antipasti, pasta and risotto, main courses and dessert. Our house wine is Chianti.', 'Try our Pappardelle al Cinghiale.'],
  alice_pena: ['We have tacos, burritos, tortas, enchiladas, fajitas, Mexican favorites and a separate dine-in happy-hour menu.', 'Try our Edgar Allan Pollo during happy hour, or the street tacos from our regular menu.'],
  justin_tomlinson: ['Memphis-style dry-rub ribs, pulled pork, smoked chicken, brisket, sides and family packs. Sauce comes on the side.', 'Try the Memphis Dry-Rub Ribs, or the Pit Sampler if you want a little of everything.'],
  joseph_chin: ['We have Chinese, Japanese, Vietnamese, Thai, Korean, Indian, Malaysian, Singaporean and Indonesian food, from sushi and ramen to stir-fries and curries.', 'Try the house special fried rice if you are sharing, or a bowl of pho.'],
  sofie_bastone: ['Pizza, calzones, pasta and subs. Our specialty Poe’s Pies are the Oval Portrait, A Descent into the Maelstrom and The Masque of the Red Death. The full takeout menu is at the counter.', 'Try the Oval Portrait Pizza.'],
  janine_bob_brownstone: ["Burgers, beef ribs, chicken, sandwiches, salads and desserts. Everything here is kosher, so don't ask us for a cheeseburger.", 'Try the Big Mensch Burger or the Oy Vey BBQ Beef Ribs.'],
  sandra_hawk: ['We serve omelettes, savory and sweet brunch, lighter plates, pastries, sides, coffee and cocktails.', "Try L'Omelette du Duc, our signature omelette."],
  amelia_b_delia: ['We have fried chicken meals, sandwiches, tenders, wings, sides, desserts, drinks and family meals.', 'Try our Mayflower Mash-Up, or a chicken meal.'],
  eloise_cheval: ['Bonjour! We have chocolates, French pastries, cakes, tarts, other sweets, coffee and tea.', 'Try the Imp of the Perverse chocolate or The Bells.'],
  jordie_greenblatt: ['We have fresh bread, morning pastries, cookies and other sweets, coffee and tea. Ask us about made-to-order cakes.', 'Try the country sourdough or a cinnamon roll.'],
  vincent_bop: ['Upscale pub food, tonight’s Poe-inspired features, starters, mains, desserts and drinks. The full menu is available at the table or online.', 'Try one of tonight’s house features.'],
  chaz_chesterton: ['Wings, nachos, burgers, mozzarella sticks, fries and chicken tenders, plus beer and mixed drinks.', 'Try the Nest Burger or the wings, bro.'],
  alice_carroll: ['Signature cocktails, classic cocktails and spirit-free drinks. We have something for most tastes.', 'Try the Pale Blue Eye. It changes from blue to violet when citrus is added.'],
  '823 3rd St': ['Lager pitchers, whiskey shots, vodka soda, house wine, Castle Nachos and the Turkey Leg Basket.', "Try the Knight's Lager Pitcher. Tonight it's half-price until a keg or bartender gives out."]
};
const poeVenueLineups = {
  '823 3rd St': ['Lady Guinevere','Morgana','Isolde'],
  '977 3rd St': ['Lila','Sable'],
  purple: ['Virginia Slim','Bitch Cassidy','Jane Doe','Hedda Gobbler']
};
function poeVenueNormalize(raw){
  return String(raw||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘']/g,'').replace(/&/g,' and ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}
function poeWorldMenuAnswer(key,raw,lastId='') {
  const alias={luigi_bastone:'418 Bellmont Avenue',johnny_rocko:'823 3rd St',vivienne_vale:'977 3rd St','469 Grayson St':'purple'};
  key=alias[key]||key;
  const menu=Object.prototype.hasOwnProperty.call(poeVenueMenus,key)?poeVenueMenus[key]:null;
  const lineup=Object.prototype.hasOwnProperty.call(poeVenueLineups,key)?poeVenueLineups[key]:null;
  if(!menu&&!lineup)return null;
  const q=poeVenueNormalize(raw);
  if(!q||poeWorldNedQuestion(raw)||/\b(?:eric|polipo|poppy|bonnie|abbott|abbot|simian|mortimer|geier|cheryl|missing|murder|suspect|evidence|clue|witness|crime|photograph|photo|surveillance|camera|address|where .* lives?|red ?head|red hair|green eyes|anything else)\b/.test(q))return null;
  const result=(response,id='venue_menu')=>({response,id});
  const clean=q.replace(/^(?:(?:hey|hi|hello|please|excuse me|well|so|could you tell me|can you tell me) )+/,'').replace(/^do you know (?=(?:how much|what(?:s| is) the price of)\b)/,'').replace(/ please$/,'');
  const has=(s,t)=>(' '+s+' ').includes(' '+t+' ');
  if(lineup){
    const schedule=/\b(?:tonight|this evening|today|on stage|lineup|line up|performing|dancing|working|performs|dances|works|on duty|on the schedule)\b/;
    const askRoster=/^(?:who(?:s| is| are)?\b.*\b(?:performing|dancing|working|performs|dances|works|on stage|on tonight|on this evening|on the schedule|your (?:girls|dancers|performers|artists)|here tonight)|(?:what|which)\b.*\b(?:girls|dancers|performers|artists|lineup|line up)\b|(?:tonights? )?(?:lineup|line up|performers|dancers|girls|artists)|(?:tell me|show me|list|name)\b.*\b(?:dancers|performers|girls|artists|lineup|line up)\b)/.test(clean);
    const named=lineup.find(name=>{const n=poeVenueNormalize(name);return has(clean,n)||(n==='lady guinevere'&&has(clean,'guinevere'))||(schedule.test(clean)&&n.includes(' ')&&has(clean,n.split(' ')[0]));});
    if(named&&(schedule.test(clean)||/^(?:who (?:is|was)|do you know|tell me about)\b/.test(clean)||clean===poeVenueNormalize(named)))return result(named+' is on tonight.','venue_lineup');
    if(askRoster){
      const names=lineup.length===2?lineup.join(' and '):lineup.slice(0,-1).join(', ')+' and '+lineup.at(-1);
      return result(key==='823 3rd St'?names+'. Main performances start at 9 p.m.':names+' are performing tonight.','venue_lineup');
    }
  }
  if(!menu)return null;
  const intro=poeVenueMenuIntroductions[key];
  const format=row=>row[0];
  const priceFormat=row=>row[0]+(row[1]?(/^(?:\$|from \$)/i.test(row[1])?' ('+row[1]+')':row[1]==='Varies'?' (price varies)':' ('+row[1]+')'):'');
  const asksPrice=/^(?:how much\b|what(?:s| is) the price\b)/.test(clean);
  const itemReply=(row,i)=>result((asksPrice?priceFormat(row):format(row))+'.'+(row[2]?' '+row[2]:''),'venue_item_'+i);
  const priceOrIngredients=/^(?:how much(?: is it| does it cost| are they| does that cost)?|what(?:s| is) (?:in (?:it|that)|the price(?: of (?:it|that))?)|what (?:comes with|is in) (?:it|that)|what are the ingredients|what does (?:it|that) come with|tell me more(?: about (?:it|that))?)$/;
  const last=/^venue_item_(\d+)$/.exec(lastId);
  if(last&&menu[Number(last[1])]&&priceOrIngredients.test(clean))return itemReply(menu[Number(last[1])],Number(last[1]));
  const detailIntent=/^(?:(?:what(?:s| is| are) (?:in |on |the price of )?|how much (?:is |are |for |does )?|what (?:comes with|do you put in) |what (?:does|do) |tell me about |describe |do you (?:have|serve|sell|offer|make|carry) |can i (?:get|have|order|try) |(?:i would|id) like |i want |(?:could|may) i (?:get|have|order) |is there |are there |have you got )).+/;
  const itemNames=menu.map((row,i)=>({row,i,name:poeVenueNormalize(row[0]).replace(/^the /,'')}));
  const exact=itemNames.filter(x=>clean.replace(/^the /,'')===x.name || (detailIntent.test(clean)&&has(clean,x.name))).sort((a,b)=>b.name.length-a.name.length);
  if(exact.length&&(!exact[1]||exact[0].name.length>exact[1].name.length))return itemReply(exact[0].row,exact[0].i);
  // Useful short forms of distinctive names without turning arbitrary words
  // into fuzzy matches. Only menu-shaped questions or bare menu terms qualify.
  const subject=clean.replace(/^(?:what(?:s| is| are) (?:in |on |the price of )?|how much (?:is |are |for |does )?|what (?:comes with|do you put in) |tell me about |describe |do you (?:have|serve|sell|offer|make|carry) |can i (?:get|have|order|try) |(?:i would|id) like |i want |(?:could|may) i (?:get|have|order) |is there |are there |have you got )/,'').replace(/^(?:a|an|the|your|any|some) /,'').replace(/ (?:costs?|here|available|today|tonight|please)$/,'');
  const singular=s=>s.split(' ').map(w=>w.length>4&&w.endsWith('ies')?w.slice(0,-3)+'y':w.length>3&&w.endsWith('s')&&!w.endsWith('ss')?w.slice(0,-1):w).join(' ');
  const short=singular(subject);
  if(subject.length>=3 && (detailIntent.test(clean)||clean===subject) && !/\b(?:who|where|when|why|know|seen|met|customer|person|name|business|job|owner|work|time|hour)\b/.test(subject)){
    const matches=itemNames.filter(x=>has(singular(x.name),short));
    if(matches.length===1)return itemReply(matches[0].row,matches[0].i);
    if(matches.length>1)return result('We have '+matches.map(x=>format(x.row)).join('; ')+'.');
  }
  // The website does not list lasagna. Do not invent a dish or price.
  if(key==='418 Bellmont Avenue'&&/^(?:how much (?:is |does |for )?(?:the )?lasagn[ae](?: costs?)?|what(?:s| is) the price of (?:the )?lasagn[ae]|do you (?:have|serve) (?:any )?lasagn[ae])$/.test(clean))return result('We do not have lasagna on our menu.');
  if(/^(?:what(?:s| is) (?:on|in) (?:the |your )?menu|(?:can|could|may) i (?:see|have|look at|get) (?:a |the |your )?menu|do you have (?:a |the )?menu|(?:show|list|read) (?:me )?(?:the |your )?(?:full |entire )?menu|(?:the |your )?(?:full |entire )?menu|what (?:do|can) you (?:serve|sell|offer|have)(?: (?:to eat|to drink|here|for food|for dinner|for lunch))?|what (?:kind|type|sort) of food (?:do you (?:serve|have)|is this)|what can i (?:eat|order)|what is there to eat)$/.test(clean)){
    if(/\b(?:full|entire)\b/.test(clean))return result(intro[0]+' '+menu.map(format).join('; ')+'.');
    return result(intro[0]+' For example, '+menu.slice(0,4).map(format).join('; ')+'.');
  }
  if(/^(?:what (?:do|would|can) you (?:recommend|suggest)|what(?:s| is) (?:good|your recommendation|the specialty|your specialty|your signature dish|good to eat)(?: (?:here|on the menu))?|(?:any )?recommendations|what should i (?:order|try|eat)|what would you (?:order|try))$/.test(clean))return result(intro[1]);
  if(key==='janine_bob_brownstone'&&/^(?:is (?:everything|the food|your food|the menu|your menu|this restaurant) kosher|are you kosher|do you (?:serve|have) (?:kosher food|pork|shellfish|cheeseburgers?)|kosher)$/.test(clean))return result('The whole menu is kosher. No pork, shellfish or meat-and-dairy combinations. We use non-dairy breads, sauces and desserts.');
  if(key==='823 3rd St'&&/^(?:what (?:time|hour) (?:do|does) (?:the )?(?:shows?|performances?|dancers?|entertainment) (?:start|begin)|what time (?:is the show|do they start)|when (?:do|does) (?:the )?(?:shows?|performances?|dancers?) (?:start|begin))$/.test(clean))return result('Main performances start at 9 p.m.','venue_lineup');
  if(key==='823 3rd St'&&/^(?:any (?:drink )?specials|what(?:s| is| are) (?:the |your )?(?:drink )?specials?(?: tonight)?|tonights? specials?)$/.test(clean))return result("Half-price pitchers tonight until a keg or bartender gives out.");
  const groups={
    '418 Bellmont Avenue':{'appetizers':'Antipasti','starters':'Antipasti','pasta':'Primi Piatti','risotto':'Primi Piatti','main courses':'Secondi Piatti','entrees':'Secondi Piatti','desserts':'Dolci','drinks':'Wine','wine':'Wine'},
    vincent_bop:{'specials':'Tonight’s Features','house specials':'Tonight’s Features','tonights features':'Tonight’s Features','appetizers':'Starters','entrees':'Mains','desserts':'Dessert','cocktails':'Signature Cocktails','drinks':'Signature Cocktails|Beer, Wine, and Spirits','beer':'Beer, Wine, and Spirits','wine':'Beer, Wine, and Spirits'},
    sandra_hawk:{'omelets':'Les Omelettes','omelettes':'Les Omelettes','brunch':'Les Omelettes|Brunch Salé|Brunch Sucré','breakfast':'Les Omelettes|Brunch Salé|Brunch Sucré','lunch':'À Côté|Brunch Salé','sides':'La Boulangerie & Sides','drinks':'Café & Cocktails','coffee':'Café & Cocktails','cocktails':'Café & Cocktails'},
    amelia_b_delia:{'chicken':'Chicken Meals','family meals':'Family Meals','family packs':'Family Meals','sides':'Sides & Biscuits','sandwiches':'Sandwiches','tenders':'Tenders & Wings','wings':'Tenders & Wings','specials':'Limited time offer'},
    eloise_cheval:{'pastries':'French Pastries','chocolate':'Chocolates','chocolates':'Chocolates','coffee':'From the Espresso Bar','drinks':'From the Espresso Bar|Tea & More','tea':'Tea & More','desserts':'Cakes & Tarts|Sweet Treats|French Pastries'},
    jordie_greenblatt:{'bread':'Daily Breads','pastries':'Morning Pastries','desserts':'Something Sweet','drinks':'To Sip','coffee':'To Sip'},
    chaz_chesterton:{'food':'Bar Food','drinks':'At the Bar','beer':'At the Bar','cocktails':'At the Bar'},
    alice_carroll:{'specials':'Signature cocktails','drinks':'Signature cocktails|Classic cocktails|Spirit-Free','cocktails':'Signature cocktails|Classic cocktails','mocktails':'Spirit-Free','non alcoholic drinks':'Spirit-Free','alcohol free drinks':'Spirit-Free'},
    janine_bob_brownstone:{'starters':'Start Something','appetizers':'Start Something','burgers':'Burgers & Sandwiches','sandwiches':'Burgers & Sandwiches','entrees':'From the Grill','salads':'Something Green','desserts':'Sweet Nothings & Sips','drinks':'Sweet Nothings & Sips'},
    justin_tomlinson:{'sides':'The sides','family meals':'Feed the crew','family packs':'Feed the crew','sandwiches':'Sandwiches & combos','meat':'From the smoker','bbq':'From the smoker'},
    '823 3rd St':{'food':'Tavern food','drinks':'Tavern drinks','beer':'Tavern drinks'},
    joseph_chin:{'chinese':'Chinese Favorites','japanese':'Japanese Kitchen & Sushi|Japanese Ramen','sushi':'Japanese Kitchen & Sushi','ramen':'Japanese Ramen','vietnamese':'Vietnamese Favorites','thai':'Thai Kitchen','korean':'Korean Favorites','indian':'Indian Kitchen','malaysian':'Malaysian, Singaporean & Indonesian','singaporean':'Malaysian, Singaporean & Indonesian','indonesian':'Malaysian, Singaporean & Indonesian','sides':'Sides & Extras','appetizers':'Starters & Small Plates','drinks':'Drinks & Dessert','desserts':'Drinks & Dessert'},
    alice_pena:{'happy hour':'Happy hour (dine-in only)','happy hour specials':'Happy hour (dine-in only)','specials':'Happy hour (dine-in only)','appetizers':'Appetizers','tacos':'Tacos','burritos':'Burritos & Tortas','entrees':'Dinner Plates|Grill','sides':'Sides & Desserts','desserts':'Sides & Desserts','drinks':'Happy hour (dine-in only)'},
    sofie_bastone:{'pizza':'Specialty pizzas','pizzas':'Specialty pizzas','specialties':'Specialty pizzas','specials':'Specialty pizzas','poes pies':'Specialty pizzas'}
  };
  const topic=clean.replace(/^(?:what (?:kind|type|sort) of |what |which |do you (?:have|serve|sell|offer) |tell me about (?:your|the) |any )/,'').replace(/ (?:do you (?:have|serve|sell|offer)|are (?:there|available)|have you got|are on the menu|on the menu|tonight|today)$/,'').replace(/^(?:the|your|any) /,'');
  const selected=groups[key]?.[topic]||menu.find(row=>poeVenueNormalize(row[3])===topic)?.[3];
  if(selected){const rows=menu.filter(row=>selected.split('|').includes(row[3]));if(rows.length)return result(rows.map(format).join('; ')+'.'+(selected.includes('Happy hour')?' Happy hour is dine-in only.':''));}
  if(/^(?:do you (?:have|serve|offer) (?:any )?(?:vegetarian|vegan|gluten free) (?:options|food|dishes)|(?:vegetarian|vegan|gluten free) (?:options|food|dishes)|what (?:can|could) (?:a )?(?:vegetarian|vegan) (?:eat|order))$/.test(clean)){
    const rows=menu.filter(row=>/\b(?:vegetable|veggie|tofu|salad|hummus|fruit|naan|edamame|ricotta|pancakes|croissant|sourdough|mushroom|guacamole)\b/i.test(row[0])&&!/\b(?:chicken|fish|pork|beef|salmon|bacon|duck|shrimp|ham|tuna|crab)\b/i.test(row[0]));
    return result((rows.length?'You might want to look at '+rows.slice(0,6).map(format).join('; ')+'. ':'')+'Let us check the ingredients and preparation for your dietary needs before you order.');
  }
  return null;
}

// Permanent hotspot scenes; bounds are percentages of the displayed image.
// Each destination is closed unless the active case supplies content for its ID.
const poeWorldHotspotScenes = Object.freeze([Object.freeze({
  title: "Allantown University",
  hubContext: "poe-world-university",
  detailContext: "poe-world-university-department",
  legacySelectionKey: "poeUniversityDepartment",
  returnLabel: "Return to Campus Map",
  closedMessage: "This department is currently closed.",
  address: "300 College Parkway",
  img: "imagine_images/AU_campus_map.png",
  destinations: Object.freeze([
  {
    "id": "allantown-university.administration",
    "label": "Administration",
    "img": "imagine_images/AU_administration.jpg",
    "bounds": [
      49.1536,
      20.9961,
      14.974,
      4.8828
    ]
  },
  {
    "id": "allantown-university.sciences",
    "proprietor": "ryan_busby",
    "label": "Sciences",
    "img": "imagine_images/AU_science.jpg",
    "bounds": [
      30.7292,
      22.7539,
      10.026,
      4.5898
    ]
  },
  {
    "id": "allantown-university.fine-arts",
    "proprietor": "lauren_fisher",
    "label": "Fine Arts",
    "img": "imagine_images/AU_fine_arts.jpg",
    "bounds": [
      83.5286,
      40.625,
      10.4167,
      4.6875
    ]
  },
  {
    "id": "allantown-university.humanities",
    "label": "Humanities",
    "img": "imagine_images/AU_humanities.jpg",
    "bounds": [
      66.0807,
      40.625,
      11.7188,
      4.6875
    ]
  },
  {
    "id": "allantown-university.social-sciences",
    "label": "Social Sciences",
    "img": "imagine_images/AU_social_sciences.jpg",
    "bounds": [
      39.7786,
      38.8672,
      8.3333,
      7.0312
    ]
  },
  {
    "id": "allantown-university.medicine",
    "label": "Medicine",
    "img": "imagine_images/AU_medicine.jpg",
    "bounds": [
      76.1719,
      20.7031,
      11.0677,
      4.6875
    ]
  },
  {
    "id": "allantown-university.engineering-technology",
    "label": "Engineering and Technology",
    "img": "imagine_images/AU_engineering_technology.jpg",
    "bounds": [
      23.112,
      38.4766,
      10.8073,
      8.9844
    ]
  },
  {
    "id": "allantown-university.business-law",
    "label": "Business and Law",
    "img": "imagine_images/AU_business_law.jpg",
    "bounds": [
      33.2031,
      58.0078,
      9.375,
      7.0312
    ]
  },
  {
    "id": "allantown-university.library-archives",
    "label": "Library and Archives",
    "img": "imagine_images/AU_library_archives.jpg",
    "bounds": [
      52.1484,
      55.5664,
      9.7656,
      9.5703
    ]
  },
  {
    "id": "allantown-university.student-center",
    "label": "Student Center",
    "img": "imagine_images/AU_student_center.jpg",
    "bounds": [
      73.1771,
      58.8867,
      9.1797,
      7.0312
    ]
  },
  {
    "id": "allantown-university.athletics",
    "label": "Athletics",
    "img": "imagine_images/AU_athletics.jpg",
    "bounds": [
      6.1849,
      36.1328,
      10.5469,
      4.4922
    ]
  },
  {
    "id": "allantown-university.residence-halls",
    "label": "Residence Halls",
    "img": "imagine_images/AU_residence_halls.jpg",
    "bounds": [
      10.4167,
      71.3867,
      11.1979,
      7.6172
    ]
  },
  {
    "id": "allantown-university.performing-arts",
    "label": "Performing Arts",
    "img": "imagine_images/AU_performing_arts.jpg",
    "bounds": [
      50.9115,
      75.8789,
      12.8906,
      7.6172
    ]
  }
])
})]);
