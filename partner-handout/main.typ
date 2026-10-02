// One-page event handout using the prepared Ability Village native report theme.
#import "report-theme.typ": report-theme

#show: report-theme.with(
  title: "Ability Village Partner Overview",
  author: "Ability Village",
  rhythm: "longform",
  body-size: 9pt,
  running-header: false,
)

#set text(font: ("DejaVu Sans", "Noto Serif CJK SC"), lang: "en", region: "us")
#set page(margin: (top: 1.25cm, bottom: 1.2cm, x: 1.35cm), numbering: none)
#show link: set text(fill: white)

#let navy = rgb("#082f49")
#let teal = rgb("#0f766e")
#let teal-light = rgb("#eaf5f4")
#let gold = rgb("#f3c646")
#let slate = rgb("#334155")
#let border = rgb("#dbe5e5")
#let label(content) = text(size: 7.6pt, weight: "bold", fill: teal)[#content]
#let step(number, heading, body) = block(fill: rgb("#ffffff"), stroke: 0.6pt + border, radius: 10pt, inset: 10pt, width: 100%)[
  #text(size: 16pt, weight: "bold", fill: teal-light)[#number]
  #v(-0.4em)
  #text(size: 10.3pt, weight: "bold", fill: navy)[#heading]
  #v(0.45em)
  #text(size: 8.2pt, fill: slate)[#body]
]

#block(fill: navy, radius: 14pt, inset: (x: 19pt, y: 17pt), width: 100%)[
  #align(center)[
    #text(size: 7.5pt, weight: "bold", fill: gold, tracking: 1.1pt)[ONE COMMUNITY · MANY NEEDS · A CLEARER PATH FORWARD]
    #v(0.5em)
    #text(size: 28pt, weight: "bold", fill: white)[Ability Village]
    #v(0.28em)
    #text(size: 13pt, fill: rgb("#dff7f3"))[Practical disability and special-needs support—organized so people can find, understand, and use their next step.]
  ]
]

#v(0.8em)
#align(center)[#text(size: 10.2pt, fill: slate)[Ability Village connects people with disabilities, neurodivergent individuals, veterans, families, caregivers, educators, and communities with accessible guides, Resource Hubs, local discovery tools, and practical pathways.]]

#v(0.9em)
#grid(columns: (1fr, 1fr, 1fr), gutter: 9pt,
  step("01", "Start with the situation", [Choose a practical starting path when the right category is not clear yet.]),
  step("02", "Use a focused Resource Hub", [Explore information organized around a community, life role, or support need—not a wall of links.]),
  step("03", "Move toward the next action", [Prepare questions, find published resources, and connect support needs across daily life.]),
)

#v(1em)
#block(fill: teal-light, radius: 12pt, inset: 13pt, width: 100%)[
  #label("16 connected Resource Hubs")
  #v(0.45em)
  #grid(columns: (1fr, 1fr, 1fr, 1fr), gutter: 6pt,
    [*Parents* \ Caregivers \ Self-Advocates \ Foster Care],
    [*Education* \ Funding & Grants \ Housing \ Advocates & Legal],
    [*Dentistry* \ Assistive Technology \ Medical Tourism \ Men’s Health],
    [*Women’s Health* \ Veterans \ Volunteers \ History],
  )
]

#v(1em)
#grid(columns: (1.1fr, 0.9fr), gutter: 13pt,
  block(fill: rgb("#ffffff"), stroke: 0.6pt + border, radius: 10pt, inset: 12pt, width: 100%)[
    #label("Built for real-world support")
    #v(0.45em)
    #text(size: 10.5pt, weight: "bold", fill: navy)[A useful companion to care, education, advocacy, and community work.]
    #v(0.5em)
    #text(size: 8.3pt, fill: slate)[Share Ability Village with families looking for a first step, veterans navigating connected needs, or professionals who want a clearer bridge from referral to action.]
  ],
  block(fill: teal, radius: 10pt, inset: 12pt, width: 100%)[
    #text(size: 8pt, weight: "bold", fill: gold)[FOR EVENTS & PARTNERS]
    #v(0.35em)
    #text(size: 11pt, weight: "bold", fill: white)[Explore. Share. Partner.]
    #v(0.55em)
    #text(size: 8.4pt, fill: rgb("#effffb"))[abilityvillage.com] \
    #link("https://abilityvillage.com/about/one-pager")[View the overview online] \
    #link("https://abilityvillage.com/contact?type=partner")[Connect about partnership]
  ],
)

#v(0.9em)
#align(center)[#text(size: 7.5pt, fill: rgb("#64748b"))[Ability Village provides educational, discovery, and support-navigation information. It does not replace emergency services, professional care, or legal advice.]]
