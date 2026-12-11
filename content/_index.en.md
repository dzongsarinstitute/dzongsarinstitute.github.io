---
title: Dzongsar Institute
description: Dzongsar Khyentse Chökyi Lodrö Institute, a monastic college at Chauntra, Himachal Pradesh, India.

# The homepage is built by layouts/home.html. Its words are below, section by section.
# Words between *asterisks* in a title are set in the accent colour.
scene:
  label: Chauntra, Himachal Pradesh
  photo:
    src: scene
    alt: Monks walking in a long line towards the main temple of Dzongsar Institute, under prayer flags
    pos: 50% 55%
  intro: A Shedra in the lineage of Khamje Shedra, where monks study the great Indian treatises and train to teach.
  ink: train to teach          # these words, inside intro, are underlined in ink
  buttons:
    - {text: The six great subjects, href: /shedra, style: coral}
    - {text: Admissions, href: /admissions, style: line}
  caption: Monks walking to the main temple, Chauntra

walk:
  label: Walking in
  aria: Walking into the Institute
  nav_aria: Places in the Institute
  places:
    - {src: assembly-hall, pos: 34% 62%, title: Assembly, caption: The assembly hall}
    - src: class-3
      pos: 50% 50%
      title: Study
      caption: Monks studying at long desks in a classroom
      detail: {src: class-1, caption: A teacher leading a class}
    - src: debate
      pos: 45% 40%
      title: Debate
      caption: Debate in the courtyard
      detail: {src: debate-night, caption: Debate before an audience at night}
    - {src: library, pos: 50% 50%, title: The library, caption: Shelves of the Tashi Gomang Library with a reader at the table}

subjects:
  aria: The six great subjects
  label: The heart of the Shedra
  title: Six great subjects, *one reality*
  lead: Six subjects around one centre. Each of the eighteen dots is one of the great Indian treatises studied at the Shedra; choose a subject to see its texts.
  choose: Choose a subject

journey:
  aria: From Kham to Chauntra
  label: History
  title: From Kham *to Chauntra*
  years:
    - {year: 1917, place: "Khamje Shedra, Kham"}
    - {year: 1983, place: "Sikkim, seven students"}
    - {year: 1985, place: Bir}
    - {year: 2004, place: Chauntra}
    - {year: 2026, place: PhD in Tibetan Studies}
  note: "1917 to 1959: nine abbots led the Shedra in Kham"
  link: {href: /history, text: Read the history}

programmes:
  aria: Where the study continues
  tabs_aria: Programmes
  label: Beyond the Shedra
  title: Where the study *continues*
  items:
    - href: /tibetan-studies
      photo: tibetan-studies
      title: Department of Tibetan Studies
      text: Grammar, literature and religious history; BA, MA and, from 2026, PhD
      fact: More than 100 BA graduates and 17 MA graduates
    - href: /languages
      photo: class-1
      title: Language programmes
      text: English, Chinese and Sanskrit, to train monks to teach in different languages
    - href: /research
      photo: research
      title: Research Centre
      text: Four-year doctoral research with the Khyentse Center, Universität Hamburg
      fact: "Six doctorates completed: one in 2020, five in 2024"
    - href: /kanishka-school
      photo: kanishka-school
      title: Dzongsar Kanishka School
      text: A free residential school up to Grade 12, with NIOS
      fact: 160 students registered in the first year of the NIOS centre

place:
  aria: Chauntra, below the Dhauladhar
  label: Chauntra, Himachal Pradesh
  title: A campus below *the Dhauladhar*
  photo:
    src: dzongsar-far
    alt: Dzongsar Institute in the valley at Chauntra, below the snow-covered Dhauladhar
    pos: 24% 50%
  pin: {x: .31, y: .79}      # where the Institute is in the photo (0–1 across, 0–1 down)
  note: [Dzongsar Institute, below the Dhauladhar]

night:
  photo:
    src: dks-lamps
    alt: Kanishka School students with butter lamps
    pos: 50% 50%
---
