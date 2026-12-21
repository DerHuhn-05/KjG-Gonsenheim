"""Redaktionelle Texte (Entwurf) für Eltern – Deutsch + Englisch an einer Stelle.
Zela-2027-Texte stehen NICHT hier (final, bleiben unverändert).
w(de, en, breite) gibt den deutschen Text zurück (Zeilenumbrüche setzt der Browser) und merkt sich die Übersetzung."""
import os, re, sys, textwrap
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "i18n"))
from i18n_tok import key, normalize

PAIRS = {}

def reg(de, en):
    if "{{" in de: return   # Text mit Links im Satz wird stückweise über vl() registriert
    PAIRS[key(normalize(de))] = en

def t(de, en):
    """einfacher Text ohne Umbruch"""
    reg(de, en)
    return de

def w(de, en, breite=48):
    """Fließtext; die Zeilenumbrüche setzt der Browser selbst (kein <br> im Quelltext)"""
    reg(de, en)
    return " ".join(de.split())

def absaetze(paare, breite=48):
    return [[w(d, e, breite)] for d, e in paare]

# ============================ Startseite: Karten ============================
LINK_MEHR = t("Weitere Informationen", "More information")

CARD = {
 "Gruppenstunde": [
  ("Regelmäßig treffen sich die Kinder in ihrer Altersgruppe zum Spielen, Basteln, Singen und Quatschen.",
   "Children meet regularly in their age group to play, craft, sing and chat."),
  ("Betreut werden sie von geschulten Gruppenleiterinnen und Gruppenleitern – in einem geschützten Rahmen, in dem euer Kind neue Freunde findet.",
   "They are looked after by trained group leaders, in a safe setting where your child can make new friends.")],
 "Monster Wochenende": [
  ("Jedes Jahr im Herbst fahren wir mit den Kindern für ein Wochenende in ein Jugendhaus – mit Spielen, Geschichten und ein bisschen Gruselspaß.",
   "Every autumn we take the children to a youth hostel for a weekend of games, stories and a little spooky fun."),
  ("Über das ganze Wochenende sind die Kinder rund um die Uhr gut betreut.",
   "The children are well looked after around the clock throughout the weekend.")],
 "Trainee Wochenende": [
  ("Unsere ältesten Kinder und Jugendlichen lernen hier, wie man eine Gruppe leitet, Spiele plant und Verantwortung übernimmt.",
   "Our oldest children and teenagers learn here how to lead a group, plan games and take on responsibility."),
  ("So wachsen sie Schritt für Schritt zu Gruppenleiterinnen und Gruppenleitern heran – begleitet von erfahrenen Teamern.",
   "Step by step they grow into group leaders, supported by experienced team members.")],
 "72 Stunden Aktion": [
  ("Bei der 72-Stunden-Aktion setzen wir uns drei Tage lang gemeinsam mit anderen Jugendgruppen für ein Projekt in unserem Stadtteil ein.",
   "In the 72-Hour Project we spend three days working with other youth groups on a project in our neighbourhood."),
  ("Eure Kinder erleben, wie viel man gemeinsam bewegen kann – von der Planung bis zum fertigen Ergebnis.",
   "Your children experience how much can be achieved together, from planning to the finished result.")],
 "Hilfe im Stadtteil": [
  ("Ob Nachbarschaftshilfe, Aufräumaktion oder Unterstützung bei Gemeindefesten: Wir packen dort an, wo Hilfe gebraucht wird.",
   "Whether it is helping neighbours, tidying up or lending a hand at parish festivals, we pitch in where help is needed."),
  ("Die Kinder lernen spielerisch, dass kleine Taten viel bewirken – immer in der Gruppe und gut begleitet.",
   "The children learn through play that small deeds can make a big difference, always in a group and well supervised.")],
 "Klamottenspende": [
  ("Wir sammeln gut erhaltene Kleidung und geben sie an Menschen weiter, die sie dringend brauchen.",
   "We collect clothes in good condition and pass them on to people who urgently need them."),
  ("Eure Kinder sortieren und verpacken mit und lernen dabei, was Teilen bedeutet. Spenden sind herzlich willkommen!",
   "Your children help sort and pack, learning what sharing means. Donations are very welcome!")],
}
def card_text(titel):
    return "".join(f"<p>{w(d, e, 42)}</p>" for d, e in CARD[titel])

# Namen der Karten / Aktionen
T_HILFE = t("Hilfe im Stadtteil", "Help in the Neighbourhood")
T_KLAMOTTEN = t("Klamottenspende", "Clothing Donation")
T_ERDBEER = t("Hilfe für Tansania", "Help for Tanzania")
T_72 = t("72-Stunden-Aktion", "72-Hour Project")
T_72_CARD = t("72 Stunden Aktion", "72-Hour Project")
reg("Monster Wochenende", "Monster Weekend")
reg("Trainee Wochenende", "Trainee Weekend")
reg("Hilfe im Stadtteil", "Help in the Neighbourhood")
reg("Klamottenspende", "Clothing Donation")
reg("Hilfe im Stadtteil", "Help in the Neighbourhood")
reg("Klamottenspende", "Clothing Donation")

# ============================ FAQ ============================
FAQS = [
 ("Ab welchem Alter können Kinder mitmachen?", "From what age can children take part?",
  "Bei der Gruppenstunde und bei unseren Wochenenden sind Kinder ab dem Grundschulalter willkommen. Die Teilnahme am Zeltlager ist für Kinder ab dem 9. Lebensjahr bis einschließlich 14 Jahre möglich; anschließend besteht die Möglichkeit, als junge Gruppenleiter mitzufahren.",
  "Children are welcome at group meetings and our weekends from primary-school age. The summer camp is open to children from age 9 up to and including age 14; after that there is the option of coming along as a young group leader."),
 ("Muss mein Kind katholisch oder getauft sein?", "Does my child have to be Catholic or baptised?",
  "Nein. Wir sind zwar ein katholischer Verband, aber bei uns ist jedes Kind willkommen – unabhängig von Konfession, Religion oder Herkunft.",
  "No. We are indeed a Catholic association, but every child is welcome, regardless of denomination, religion or background."),
 ("Wer betreut die Kinder?", "Who looks after the children?",
  "Unsere Gruppenleiterinnen und Gruppenleiter sind Jugendliche und junge Erwachsene, die sich ehrenamtlich engagieren und für ihre Aufgabe geschult sind. Bei Fahrten ist zusätzlich immer eine Lagerleitung vor Ort.",
  "Our group leaders are teenagers and young adults who volunteer their time and are trained for the role. On trips there is always a camp management team on site as well."),
 ("Wie sorgt ihr für die Sicherheit der Kinder?", "How do you keep the children safe?",
  "Alle Verantwortlichen haben ein erweitertes Führungszeugnis vorgelegt und eine Präventionsschulung besucht. Außerdem muss jeder Gruppenleiter einen einwöchigen G-Kupa machen, um Gruppenleiter zu sein. Bei jeder Fahrt gibt es feste Regeln und klare Ansprechpersonen.",
  "Everyone in charge has presented an extended police clearance certificate and attended safeguarding training. In addition, every group leader has to complete a one-week G-Kupa (group leader course) to be a group leader. On every trip there are clear rules and named contact persons."),
 ("Was kostet die Teilnahme?", "How much does it cost to take part?",
  "Die Kosten hängen vom Angebot ab und stehen bei der jeweiligen Anmeldung. Kein Kind soll aus finanziellen Gründen zu Hause bleiben müssen – ihr erreicht uns über das Kontaktformular (empfohlen), per email oder instagram.",
  "The cost depends on the activity and is shown on the registration page. No child should have to stay at home for financial reasons – you can reach us via the contact form (recommended), by email or on Instagram."),
 ("Wie melde ich mein Kind an?", "How do I register my child?",
  "Über die Anmelde-Buttons auf den Seiten der Angebote. Für das Zela 2027 geht das direkt über das Formular auf der Zela-Seite. Danach melden wir uns bei euch.",
  "Use the registration buttons on the activity pages. For Zela 2027 you can register directly via the form on the Zela page. We will get back to you afterwards."),
 ("Was ist, wenn mein Kind Allergien hat oder Medikamente braucht?", "What if my child has allergies or needs medication?",
  "Bei jeder Anmeldung gibt es die Möglichkeit, Allergien, Unverträglichkeiten und Medikamente anzugeben. In Einzelfällen stimmen wir alles vorab mit euch ab, damit euer Kind gut versorgt ist.",
  "Every registration has the option to state allergies, intolerances and medication. In individual cases we agree everything with you beforehand so your child is well looked after."),
 ("Können Geschwister zusammen mitkommen?", "Can siblings come together?",
  "Ja, sehr gerne! Geschwisterkinder können natürlich zusammen mitkommen. Details findet ihr bei den jeweiligen Angeboten.",
  "Yes, gladly! Siblings can of course come together. You will find details on the pages of the individual activities."),
 ("Wie erreiche ich euch bei weiteren Fragen?", "How can I reach you if I have more questions?",
  "Schreibt uns über das Kontaktformular (empfohlen), eine E-Mail an kjg.mainzgonsenheim@gmail.com oder meldet euch über Instagram. Wir antworten so schnell wir können.",
  "Write to us via the contact form (recommended), send an email to kjg.mainzgonsenheim@gmail.com or get in touch via Instagram. We will reply as quickly as we can."),
]
for q, qe, a, ae in FAQS:
    reg(q, qe); reg(a, ae)

def faq_html(n):
    return "\n".join(f"      <kjg-frage><span>{q}</span><p>{a}</p></kjg-frage>" for q, qe, a, ae in FAQS[:n])

# ============================ Übersichtskacheln ============================
EV_TXT = {
 "gruppenstunde": ("Spielen, basteln und neue Freunde finden – regelmäßig und betreut von geschulten Gruppenleitern.",
                   "Playing, crafting and making new friends, regularly and supervised by trained group leaders."),
 "mowo": ("Jedes Jahr im Herbst fahren wir mit den Kindern für ein Wochenende in ein Jugendhaus.",
          "Every autumn we take the children to a youth hostel for a weekend."),
 "trainee": ("Unsere ältesten Kinder lernen, wie man eine Gruppe leitet, und werden zu Gruppenleitern.",
             "Our oldest children learn how to lead a group and become group leaders."),
 "72h": ("Drei Tage, ein Projekt: Gemeinsam mit anderen Jugendgruppen helfen wir in unserem Stadtteil.",
         "Three days, one project: together with other youth groups we help in our neighbourhood."),
 "hilfe": ("Nachbarschaftshilfe, Aufräumaktionen und Unterstützung bei Festen – wir packen an.",
           "Helping neighbours, tidying up and supporting festivals: we roll up our sleeves."),
 "erdbeer": ("Mit unserem Getränkestand auf dem Erdbeerfest kamen rund 3.000 Euro für ein Krankenhaus in Tansania zusammen.",
             "With our drinks stand at the Strawberry Festival we raised around 3,000 euros for a hospital in Tanzania."),
 "klamotten": ("Wir sammeln gut erhaltene Kleidung und geben sie an Menschen in Not weiter.",
               "We collect clothes in good condition and pass them on to people in need."),
}
def ev(k):
    d, e = EV_TXT[k]
    return w(d, e, 46)

# Sprungmarken
JUMP_EVENTS = [("teaser", t("Gruppenstunde", "Group Meetings")), ("vorbereitungen", t("MoWo", "MoWo")), ("finanzen", t("Trainee-Wochenende", "Trainee Weekend"))]
JUMP_WER = [("teaser", t("Die KjG Gonsenheim", "The KjG Gonsenheim")), ("karte", t("Wo Sie uns finden können", "Where you can find us")), ("finanzen", t("KjG-Dachverband", "KjG Federation")), ("vorbereitungen", t("Zela 2027", "Zela 2027"))]
JUMP_SOZ = [("aktion-72h", T_72), ("aktion-2", T_ERDBEER), ("aktion-3", T_HILFE), ("aktion-4", T_KLAMOTTEN)]
JUMP_TEAM = [("lagerleitung", t("Lagerleitung", "Camp management")), ("planungsleitung", t("Planungsleitung", "Planning team")), ("pfarrleitung", t("Pfarrleitung", "Parish liaison"))]

# ============================ Detailseiten ============================
# je Seite: Hero-Text + 2 Abschnitte (Überschrift, [Absätze])
H_WORUM = t("Worum geht’s?", "What is it about?")
H_WISSEN = t("Gut zu wissen", "Good to know")
DETAIL = {
 "mowo": dict(
  hero=("Ein Wochenende voller Spiel, Spaß und ein bisschen Gruselspaß: das Monsterwochenende ist unser Herbst-Highlight für Kinder.",
        "A weekend full of games, fun and a little spooky thrill: the Monster Weekend is our autumn highlight for children."),
  a=(H_WORUM, [
   ("Jedes Jahr im Herbst fahren wir mit den Kindern in ein Jugendhaus. Zwei Tage lang stehen Spiele, Geschichten, Basteln und eine Nachtwanderung auf dem Programm – alles rund um das Motto „Monster“.",
    "Every autumn we take the children to a youth hostel. For two days the programme is full of games, stories, crafts and a night walk, all around the theme of “monsters”."),
   ("Dabei muss sich niemand fürchten: Es geht um Spaß, nicht ums Gruseln. Die Gruppen werden von unseren Gruppenleiterinnen und Gruppenleitern begleitet.",
    "Nobody needs to be afraid: it is about fun, not fear. The groups are accompanied by our group leaders.")]),
  b=(H_WISSEN, [
   ("Die Kinder schlafen im Jugendhaus und sind rund um die Uhr betreut. Die Verpflegung ist organisiert; Allergien und Unverträglichkeiten tragt ihr bitte bei der Anmeldung ein.",
    "The children sleep at the youth hostel and are looked after around the clock. Meals are taken care of; please note any allergies or intolerances when you register."),
   ("Die Anmeldung läuft digital. Alle Informationen zu Termin, Kosten und Packliste bekommt ihr rechtzeitig vorab.",
    "Registration is online. You will receive all information about the date, cost and packing list in good time.")])),
 "72h-aktion": dict(
  hero=("Drei Tage, ein Ziel: Gemeinsam mit vielen Jugendgruppen packen wir ein soziales Projekt in unserem Stadtteil an.",
        "Three days, one goal: together with many youth groups we take on a social project in our neighbourhood."),
  a=(H_WORUM, [
   ("Die 72-Stunden-Aktion ist eine bundesweite Sozialaktion katholischer Jugendverbände. Innerhalb von 72 Stunden setzen Kinder und Jugendliche ein Projekt um, das ihrem Stadtteil guttut.",
    "The 72-Hour Project is a nationwide social action run by Catholic youth associations. Within 72 hours children and young people carry out a project that benefits their neighbourhood."),
   ("Eure Kinder erleben dabei, wie viel man gemeinsam erreichen kann – und dass Helfen richtig Spaß macht.",
    "Your children experience how much can be achieved together, and that helping is great fun.")]),
  b=(H_WISSEN, [
   ("Die Kinder arbeiten in ihrer vertrauten Gruppe, mit ihren Gruppenleiterinnen und Gruppenleitern, und werden verpflegt. Die Einsatzzeiten richten sich nach dem Alter.",
    "The children work in their familiar group with their group leaders and are provided with meals. Working hours depend on age."),
   ("Wenn euer Kind mitmachen möchte, meldet es einfach an. Vorab informieren wir euch über Ablauf, Treffpunkt und Abholzeiten.",
    "If your child would like to join in, simply register them. Beforehand we will tell you about the schedule, meeting point and pick-up times.")])),
 "aktion": dict(
  hero=("Kleine Taten, große Wirkung: Wir helfen dort, wo es im Stadtteil gebraucht wird.",
        "Small deeds, big impact: we help where we are needed in the neighbourhood."),
  a=(H_WORUM, [
   ("Ob Nachbarschaftshilfe, eine Aufräumaktion im Park oder Unterstützung bei Gemeindefesten: Wir suchen uns gemeinsam mit den Kindern Aufgaben, bei denen Hilfe gebraucht wird.",
    "Whether it is helping neighbours, tidying up the park or supporting parish festivals, we choose tasks together with the children where help is needed."),
   ("So erleben die Kinder, dass sie selbst etwas bewirken können – und dass Zusammenhalt im Viertel etwas Schönes ist.",
    "This way the children experience that they can make a difference themselves, and that community spirit in the neighbourhood is something wonderful.")]),
  b=(H_WISSEN, [
   ("Die Einsätze finden in der Gruppe statt und sind altersgerecht. Gruppenleiterinnen und Gruppenleiter begleiten die Kinder von Anfang bis Ende.",
    "The activities take place in a group and are suitable for the children’s age. Group leaders accompany the children from start to finish."),
   ("Termine und Treffpunkte teilen wir euch rechtzeitig mit. Bei Fragen schreibt uns einfach eine E-Mail.",
    "We will let you know dates and meeting points in good time. If you have questions, just send us an email.")])),
 "klamottenspende": dict(
  hero=("Aus Kleidung, die bei euch zu klein geworden ist, wird Hilfe für Menschen, die sie brauchen.",
        "Clothes that are too small for your children become help for people who need them."),
  a=(H_WORUM, [
   ("Wir sammeln saubere, gut erhaltene Kleidung und geben sie an soziale Einrichtungen weiter. Die Kinder sortieren die Spenden mit, packen sie ein und erfahren, wo sie am Ende ankommen.",
    "We collect clean clothes in good condition and pass them on to social organisations. The children help sort the donations, pack them and find out where they end up."),
   ("Ganz nebenbei lernen sie, was Teilen bedeutet und wie viel eine Gemeinschaft bewegen kann.",
    "Along the way they learn what sharing means and how much a community can achieve.")]),
  b=(H_WISSEN, [
   ("Gesammelt wird saubere Kleidung für Kinder und Erwachsene, bitte keine beschädigten Stücke und keine Schuhe mit Löchern. Wann und wo ihr die Spenden abgeben könnt, geben wir rechtzeitig bekannt.",
    "We collect clean clothing for children and adults; please no damaged items or shoes with holes. We will announce in good time when and where you can drop off your donations."),
   ("Kinder, die beim Sortieren helfen möchten, melden sich einfach bei uns an. Natürlich sind sie dabei immer in Begleitung.",
    "Children who would like to help with sorting simply register with us. Of course they are always accompanied.")])),
 "tansania": dict(
  hero=("Aus einem Getränkestand auf dem Gonsenheimer Erdbeerfest wurde Hilfe für ein Krankenhaus in Tansania.",
        "A drinks stand at the Gonsenheim Strawberry Festival turned into help for a hospital in Tanzania."),
  a=(H_WORUM, [
   ("Beim Gonsenheimer Erdbeerfest war die KjG Mainz-Gonsenheim mit einem eigenen Cocktail- und Getränkestand dabei. Den Erlös aus dem Verkauf haben wir gespendet.",
    "At the Gonsenheim Strawberry Festival the KjG Mainz-Gonsenheim ran its own cocktail and drinks stand. We donated the proceeds from the sales."),
   ("Dazu kamen Spenden über Social Media, über betterplace.org und direkt an die Schwestern. Insgesamt kamen so rund 3.000 Euro zusammen – allein online waren es bis Ende Juli 2025 schon 2.168,27 Euro.",
    "On top of that came donations via social media, via betterplace.org and directly to the sisters. Altogether around 3,000 euros were raised – by the end of July 2025 the online donations alone came to 2,168.27 euros.")]),
  b=(t("Wohin geht das Geld?", "Where does the money go?"), [
   ("Die Spenden gehen an die Heilig-Geist-Schwestern. Sie setzen das Geld für die medizinische Behandlung bedürftiger Patientinnen und Patienten im Charlotte Hospital in Sanya Juu in Tansania ein.",
    "The donations go to the Sisters of the Holy Spirit. They use the money for the medical treatment of patients in need at Charlotte Hospital in Sanya Juu, Tanzania."),
   ("Über die Aktion hat die Mainzer Allgemeine Zeitung berichtet. Alle Infos zum Spendenprojekt findet ihr außerdem auf betterplace.org.",
    "The Mainzer Allgemeine Zeitung reported on the campaign. You can also find all the details of the donation project on betterplace.org.")])),
 "gruppenstunde": dict(
  hero=("Spielen, basteln, lachen und neue Freunde finden: In der Gruppenstunde ist für jedes Kind etwas dabei.",
        "Playing, crafting, laughing and making new friends: there is something for every child at group meetings."),
  a=(t("Was wird gemacht", "What happens"), [
   ("In der Gruppenstunde treffen sich die Kinder regelmäßig in ihrer Altersgruppe. Wir spielen, basteln, singen, backen oder gehen raus in die Natur – je nachdem, worauf die Gruppe Lust hat.",
    "At group meetings the children meet regularly in their age group. We play, craft, sing, bake or head out into nature, depending on what the group feels like."),
   ("Die Kinder dürfen mitbestimmen, was passiert. So lernen sie, eigene Ideen einzubringen und Rücksicht aufeinander zu nehmen.",
    "The children have a say in what happens. This way they learn to contribute their own ideas and to be considerate of one another.")]),
  b=(H_WISSEN, [
   ("Jede Gruppe wird von mehreren geschulten Gruppenleiterinnen und Gruppenleitern begleitet. Eure Kinder sind in einem geschützten Rahmen unterwegs und haben feste Ansprechpersonen.",
    "Each group is accompanied by several trained group leaders. Your children are in a protected setting and have fixed contact persons."),
   ("Ihr könnt jederzeit unverbindlich vorbeischauen. Schreibt uns einfach eine E-Mail, dann sagen wir euch, wann sich welche Gruppe trifft.",
    "You are welcome to drop by at any time without obligation. Just send us an email and we will tell you when each group meets.")])),
 "trainee-wochenende": dict(
  hero=("Vom Gruppenkind zur Gruppenleiterin: Beim Trainee-Wochenende wachsen Jugendliche in ihre Verantwortung hinein.",
        "From group member to group leader: at the Trainee Weekend young people grow into their responsibility."),
  a=(t("Das Wochenende", "The weekend"), [
   ("Das Trainee-Wochenende richtet sich an unsere ältesten Kinder und Jugendlichen. Sie lernen, wie man eine Gruppenstunde plant, Spiele anleitet und in schwierigen Situationen ruhig bleibt.",
    "The Trainee Weekend is aimed at our oldest children and teenagers. They learn how to plan a group meeting, lead games and stay calm in difficult situations."),
   ("Erfahrene Gruppenleiterinnen und Gruppenleiter begleiten sie dabei und geben Tipps aus der Praxis.",
    "Experienced group leaders accompany them and share practical tips.")]),
  b=(H_WISSEN, [
   ("Wer das Wochenende besucht hat, kann danach als Gruppenleiterin oder Gruppenleiter in der KjG mitwirken – muss es aber nicht. Niemand wird zu etwas gedrängt.",
    "Anyone who has attended the weekend can afterwards help out as a group leader in the KjG, but does not have to. Nobody is pushed into anything."),
   ("Ein Gewinn für alle Jugendlichen: Selbstvertrauen, Teamfähigkeit und Verantwortungsgefühl helfen auch in Schule und Alltag.",
    "A gain for every young person: self-confidence, teamwork and a sense of responsibility also help at school and in everyday life.")])),
}

# ============================ Wer sind wir ============================
WER_A = ("Die KjG Gonsenheim", [
 ("Die KjG – Katholische junge Gemeinde – ist ein Kinder- und Jugendverband. In Mainz-Gonsenheim organisieren wir Gruppenstunden, Wochenenden und unser Sommerzeltlager.",
  "The KjG (Katholische junge Gemeinde) is a children’s and youth association. In Mainz-Gonsenheim we organise group meetings, weekends and our summer camp."),
 ("Bei uns engagieren sich junge Menschen ehrenamtlich für Kinder. Uns ist wichtig, dass sich jedes Kind willkommen fühlt – egal, woher es kommt.",
  "Here young people volunteer for children. It matters to us that every child feels welcome, no matter where they come from.")])
WER_B = ("KjG-Dachverband", [
 ("Wir sind Teil der KjG Deutschland, einem der großen katholischen Kinder- und Jugendverbände mit Gruppen in ganz Deutschland. Gemeinsame Werte sind Mitbestimmung, Solidarität und Verantwortung.",
  "We are part of KjG Germany, one of the large Catholic children’s and youth associations with groups across the country. Shared values are participation, solidarity and responsibility."),
 ("Als Teil des Verbands profitieren unsere Gruppenleiterinnen und Gruppenleiter von Schulungen, Materialien und einem Netzwerk, das bei Fragen unterstützt.",
  "As part of the association our group leaders benefit from training, materials and a network that helps with questions.")])
WER_C = (t("Was uns wichtig ist", "What matters to us"), [
 ("Bei uns zählt das Miteinander. Kinder und Jugendliche gestalten ihre Gruppenstunden und Aktionen mit, bringen eigene Ideen ein und übernehmen Schritt für Schritt Verantwortung.",
  "Togetherness is what counts with us. Children and young people help shape their group meetings and activities, bring in their own ideas and take on responsibility step by step."),
 ("Unsere Gruppenleiterinnen und Gruppenleiter sind geschult, ehrenamtlich aktiv und immer ansprechbar – für die Kinder genauso wie für euch Eltern.",
  "Our group leaders are trained, volunteer their time and are always available, for the children as well as for you parents.")])
reg("Die KjG Gonsenheim", "The KjG Gonsenheim")
reg("KjG-Dachverband", "KjG Federation")

# ============================ Team ============================
# (Name, Rolle DE, Rolle EN, Absatz 1 DE, EN, Absatz 2 DE, EN)
TEAM = {
 "lagerleitung": [
  ("Lena", "Leitung Zeltlager", "Camp director",
   "Lena trägt die Gesamtverantwortung für das Zeltlager. Sie plant den Ablauf gemeinsam mit dem Team, leitet die Lagerbesprechungen und ist die erste Ansprechpartnerin für alle Fragen rund ums Lager – vor, während und nach der Fahrt.",
   "Lena has overall responsibility for the summer camp. She plans the schedule together with the team, leads the camp meetings and is the first contact for all questions about the camp, before, during and after the trip.",
   "Seit ihrer Kindheit ist Lena bei der KjG dabei und kennt jeden Winkel des Zeltplatzes. Ihr Lieblingsmoment: der Abend am Lagerfeuer, wenn alle gemeinsam singen und auch die Jüngsten stolz von ihrem Tag erzählen.",
   "Lena has been with the KjG since childhood and knows every corner of the campsite. Her favourite moment: the evening around the campfire when everyone sings together and even the youngest proudly tell the story of their day."),
  ("Jonas", "Organisation vor Ort", "On-site organisation",
   "Jonas kümmert sich um alles, was vor Ort funktionieren muss: Zeltaufbau, Einkauf, Küche und Zeitplan. Er koordiniert die Helferinnen und Helfer und sorgt dafür, dass alles reibungslos läuft.",
   "Jonas takes care of everything that has to work on site: pitching tents, shopping, the kitchen and the schedule. He coordinates the helpers and makes sure everything runs smoothly.",
   "Eltern erreichen ihn bei Fragen zu Anreise, Gepäck und Abholung. Seine Spezialität: Nudeln für 60 Personen in unter einer Stunde – und das immer mit einem Lächeln.",
   "Parents can reach him with questions about arrival, luggage and pick-up. His speciality: pasta for 60 people in under an hour, always with a smile."),
  ("Sophie", "Programm und Aktionen", "Programme and activities",
   "Sophie denkt sich Spiele, Wettbewerbe, Workshops und Abendaktionen aus und achtet darauf, dass für jedes Alter etwas dabei ist. Sie stimmt das Programm mit den Gruppenleiterinnen und Gruppenleitern ab.",
   "Sophie thinks up games, competitions, workshops and evening activities and makes sure there is something for every age. She coordinates the programme with the group leaders.",
   "Wenn ihr wissen möchtet, wie ein typischer Tag im Lager aussieht, ist Sophie die Richtige. Am liebsten erfindet sie Geländespiele, bei denen am Ende alle gewonnen haben.",
   "If you would like to know what a typical day at camp looks like, Sophie is the right person. She loves inventing outdoor games where in the end everybody has won."),
 ],
 "planungsleitung": [
  ("Max", "Planung und Termine", "Planning and dates",
   "Max plant das KjG-Jahr: Termine, Räume und Absprachen mit der Gemeinde und der Stadt. Er verschickt die Einladungen und hält die Kommunikation mit den Eltern in Gang.",
   "Max plans the KjG year: dates, rooms and arrangements with the parish and the city. He sends out the invitations and keeps communication with the parents going.",
   "Er ist die Anlaufstelle, wenn ihr wissen möchtet, wann welches Angebot stattfindet. Im Team ist er der Mann mit dem Kalender – und mit einer Vorliebe für To-do-Listen.",
   "He is the person to ask when you want to know when an activity takes place. In the team he is the one with the calendar, and with a soft spot for to-do lists."),
  ("Hanna", "Betreuung der Gruppenleiter und Kinderschutz", "Support for group leaders and child protection",
   "Hanna begleitet die Gruppenleiterinnen und Gruppenleiter und organisiert Schulungen, zum Beispiel zu Erster Hilfe, Aufsichtspflicht und Kinderschutz. Sie ist Ansprechperson, wenn jemand ein ungutes Gefühl hat.",
   "Hanna supports the group leaders and organises training, for example in first aid, duty of care and child protection. She is the contact person if anyone has an uneasy feeling.",
   "Ihr ist wichtig, dass jedes Kind sicher und gut aufgehoben ist und dass sich auch die Eltern gut informiert fühlen. Sie freut sich über jede Rückmeldung.",
   "It matters to her that every child is safe and well looked after and that parents feel well informed too. She is glad of any feedback."),
  ("Felix", "Material, Technik und Fotos", "Equipment, technology and photos",
   "Felix verwaltet unser Material: Zelte, Spiele, Beamer und Musikanlage. Er repariert, packt und fährt den Anhänger – und fotografiert das Lagerleben für unsere Erinnerungen.",
   "Felix looks after our equipment: tents, games, projector and sound system. He repairs, packs and drives the trailer, and photographs camp life for our memories.",
   "Fotos veröffentlichen wir nur, wenn die Eltern zugestimmt haben. Wer Bilder seines Kindes sehen oder entfernen lassen möchte, wendet sich an Felix.",
   "We only publish photos if the parents have agreed. Anyone who would like to see or remove pictures of their child can contact Felix."),
 ],
 "pfarrleitung": [
  ("Anna", "Verbindung zur Pfarrei", "Link to the parish",
   "Anna begleitet die KjG von Seiten der Pfarrei. Sie unterstützt uns bei Räumen, Genehmigungen und Finanzfragen und sorgt dafür, dass unsere Angebote im Gemeindeleben sichtbar sind.",
   "Anna supports the KjG on behalf of the parish. She helps us with rooms, permits and financial questions and makes sure our activities are visible in parish life.",
   "So können wir uns ganz auf die Kinder konzentrieren. Wenn ihr Fragen zur Zusammenarbeit von KjG und Pfarrei habt, wendet euch gern an sie.",
   "That way we can concentrate fully on the children. If you have questions about how the KjG and the parish work together, feel free to contact her."),
  ("Thomas", "Seelsorge und Ansprechperson", "Pastoral care and contact person",
   "Thomas ist als Seelsorger Ansprechperson für alle Anliegen, die über das Organisatorische hinausgehen. Er gestaltet Impulse und Gottesdienste im Lager mit – kindgerecht und ohne Zwang.",
   "As a pastor, Thomas is the contact person for all concerns beyond organisation. He helps shape reflections and services at camp, child-friendly and without pressure.",
   "Er hört zu, wenn es Sorgen gibt, und steht Eltern und Kindern bei persönlichen Fragen zur Seite. Niemand muss religiös sein, um bei uns dabei zu sein.",
   "He listens when there are worries and supports parents and children with personal questions. Nobody has to be religious to be part of what we do."),
 ],
}
for k, lst in TEAM.items():
    for n, r, re_, d1, e1, d2, e2 in lst:
        reg(r, re_); reg(d1, e1); reg(d2, e2)
reg("Lena", "Lena"); reg("Jonas", "Jonas"); reg("Sophie", "Sophie"); reg("Max", "Max"); reg("Hanna", "Hanna"); reg("Felix", "Felix"); reg("Anna", "Anna"); reg("Thomas", "Thomas")

# ============================ Zitate ============================
QUOTE_ZELA = [
 ("Wenn abends das Lagerfeuer brennt und alle gemeinsam singen, weiß ich, warum ich jedes Jahr wieder dabei bin.", "Felix,", "Gruppenleiter",
  "When the campfire is burning in the evening and everyone sings together, I know why I come back every year.", "Group leader"),
 ("Eltern dürfen sicher sein: Wir passen auf eure Kinder auf, als wären es unsere eigenen Geschwister.", "November,", "Gruppenleiterin",
  "Parents can rest assured: we look after your children as if they were our own siblings.", "Group leader"),
]
def quote_p(d):
    return "„" + " ".join(d.split()) + "”"
for d, n, r, e, re_ in QUOTE_ZELA:
    reg("„" + d + "”", "“" + e + "”")
    reg(n, n); reg(r, re_)
reg("Gruppenleiterin", "Group leader"); reg("Gruppenleiter", "Group leader")

# Zitate ohne Bild auf den Angebots- und Soziale-Aktionen-Seiten: Seite → (Text, Name, Rolle, Text EN, Rolle EN)
QUOTE_SEITE = {
 "events": ("Egal ob Gruppenstunde, Wochenende oder Zeltlager: Bei uns findet jedes Kind seinen Platz.", "Mia,", "Gruppenleiterin",
            "Whether group meeting, weekend or summer camp: every child finds their place with us.", "Group leader"),
 "gruppenstunde": ("Das Beste an der Gruppenstunde ist, dass die Kinder sich jede Woche darauf freuen.", "Tom,", "Gruppenleiter",
                   "The best thing about our group meetings is that the children look forward to them every week.", "Group leader"),
 "mowo": ("Am Monsterwochenende wird gebastelt, gespielt und gelacht – und am Sonntag wollen alle noch bleiben.", "Anna,", "Gruppenleiterin",
          "At the monster weekend we craft, play and laugh – and on Sunday everyone wants to stay longer.", "Group leader"),
 "trainee-wochenende": ("Auf dem Trainee-Wochenende habe ich gelernt, Verantwortung zu übernehmen – und dabei viele Freunde gefunden.", "Felix,", "Gruppenleiter",
                        "At the trainee weekend I learned to take responsibility – and made many friends along the way.", "Group leader"),
 "soziale-aktionen": ("Gemeinsam können wir im Kleinen viel bewegen. Das fängt bei uns im Stadtteil an.", "Laura,", "Gruppenleiterin",
                      "Together we can achieve a lot, even on a small scale. It starts right here in our neighbourhood.", "Group leader"),
 "72h-aktion": ("In 72 Stunden haben wir gemeinsam etwas geschafft, wofür sonst Wochen nötig wären. Darauf sind wir stolz.", "Jan,", "Gruppenleiter",
                "In 72 hours we achieved together what would normally take weeks. We are proud of that.", "Group leader"),
 "aktion": ("Manchmal reicht eine helfende Hand, damit sich im Stadtteil etwas zum Guten ändert.", "Nina,", "Gruppenleiterin",
            "Sometimes one helping hand is enough to change something for the better in the neighbourhood.", "Group leader"),
 "klamottenspende": ("Was bei euch zu klein geworden ist, kann bei anderen noch lange Freude machen.", "Paul,", "Gruppenleiter",
                     "What your children have outgrown can bring joy to others for a long time.", "Group leader"),
}
for _d, _n, _r, _e, _re in QUOTE_SEITE.values():
    reg("„" + _d + "”", "“" + _e + "”"); reg(_n, _n)

def zitat_tag(seite):
    d, n, r = QUOTE_SEITE[seite][:3]
    return f"<kjg-zitat>\n<p>{quote_p(d)}</p>\n<strong>{n}</strong><span>{r}</span>\n</kjg-zitat>"

# Alt-Texte, Titel, Fragmente
reg("Klamotten-", "Clothing"); reg("spende", "Donation")
reg("Hilfe für", "Help for"); reg("Tansania", "Tanzania")
MEHR_DAZU = t("Mehr dazu", "Find out more")
# ARTIKEL-LINK: die Startseite der Allgemeinen Zeitung durch die Adresse des Artikels ersetzen
ERDBEER_LINKS = [("https://www.betterplace.org/de/projects/154623-behandlung-von-beduerftigen-im-charlotte-hospital-in-sanya-juu-tanzania", t("Spendenprojekt auf betterplace.org", "Donation project on betterplace.org")),
                 ("https://www.allgemeine-zeitung.de/", t("Bericht in der Mainzer Allgemeinen Zeitung", "Report in the Mainzer Allgemeine Zeitung"))]
reg("(öffnet in neuem Tab)", "(opens in a new tab)")
for de, en in [("Das Wochenende", "The weekend"), ("Gut zu wissen", "Good to know"), ("Die KjG Gonsenheim", "The KjG Gonsenheim"), ("Worum geht’s?", "What is it about?")]:
    reg("Bild " + de, "Image: " + en)
for de, en in [("Hilfe im Stadtteil", "Help in the Neighbourhood"), ("Klamottenspende", "Clothing Donation")]:
    reg("Header-Bild " + de, "Header image: " + en)
    reg("Kachel-Bild " + de, "Tile image: " + en)
    reg(de + " – KjG Mainz-Gonsenheim", en + " – KjG Mainz-Gonsenheim")

# ---- Übersetzungen über alle Generator-Läufe sammeln ----
import atexit, json, os
_PFAD = os.path.join(os.path.dirname(os.path.abspath(__file__)), "pairs.json")
def _speichern():
    alt = json.load(open(_PFAD)) if os.path.exists(_PFAD) else {}
    alt.update(PAIRS)
    json.dump(alt, open(_PFAD, "w"), ensure_ascii=False, indent=0)
atexit.register(_speichern)

# Sprungmarken
reg("Alle Infos", "All the info"); reg("Unser Angebot für euch", "What we offer you"); reg("Zusammen lohnt’s sich", "Better together")

# Seite „Über uns“ (früher „Wer sind wir?“) und Standort-Karte
reg("Über uns", "About us")
reg("Über uns – KjG Mainz-Gonsenheim", "About us – KjG Mainz-Gonsenheim")
reg("Header-Bild Über uns", "Header image: About us")
KARTE_TITEL = t("Wo Sie uns finden können", "Where you can find us")
KARTE_LABEL = t("KjG Gonsenheim:", "KjG Gonsenheim:")
KARTE_ADRESSE = ("Pfarrer-Grimm-Strasse 1", "55124 Mainz-Gonsenheim")
reg(" ".join(KARTE_ADRESSE), "Pfarrer-Grimm-Strasse 1, 55124 Mainz-Gonsenheim")
KARTE_ALT = t("Karte von Mainz: Straßen in Weiß, der Rhein in Koralle, mit dem Standort der KjG in Gonsenheim", "Map of Mainz: roads in white, the Rhine in coral, with the KjG location in Gonsenheim")
KARTE_QUELLE = t("Kartendaten © OpenStreetMap-Mitwirkende", "Map data © OpenStreetMap contributors")

# Google Maps: genau diese Adresse (Footer, Karte)
MAPS_URL = "https://www.google.com/maps/search/?api=1&amp;query=Pfarrer-Grimm-Strasse+1%2C+55124+Mainz"
MAPS_BTN = t("In Google Maps öffnen", "Open in Google Maps")
MAPS_NEU = t("(öffnet in neuem Tab)", "(opens in a new tab)")

reg(KARTE_ADRESSE[0], KARTE_ADRESSE[0]); reg(KARTE_ADRESSE[1], KARTE_ADRESSE[1])   # Adresse bricht in beiden Sprachen nach der Straße um


# ============================ Kennzahlen je Unterseite (ausgedachte Entwurfswerte – bitte prüfen!) ============================
# (Icon, Zahl, deutsche Beschriftung, englische Beschriftung); je Seite drei Stück. Icons: siehe ZAHLEN_ICON in assets/js/module.js
ZAHLEN = {
    "gruppenstunde": [("gruppenleiter", 12, "Gruppenleiter", "Group leaders"), ("gruppe", 6, "Altersgruppen", "Age groups"), ("uhr", 90, "Minuten pro Treffen", "Minutes per meeting")],
    "mowo": [("haus", 2, "Tage im Jugendhaus", "Days at the youth hostel"), ("gruppe", 40, "Kinder", "Children"), ("gruppenleiter", 12, "Gruppenleiter", "Group leaders")],
    "trainee-wochenende": [("uhr", 8, "Stunden Training", "Hours of training"), ("stern", 12, "Trainees", "Trainees"), ("gruppenleiter", 4, "erfahrene Begleiter", "Experienced mentors")],
    "72h-aktion": [("uhr", 72, "Stunden", "Hours"), ("gruppe", 25, "Helferinnen und Helfer", "Volunteers"), ("herz", 1, "Projekt für den Stadtteil", "Project for the neighbourhood")],
    "aktion": [("herz", 6, "Einsätze im Jahr", "Activities per year"), ("gruppe", 30, "Kinder im Einsatz", "Children helping"), ("uhr", 100, "Stunden Hilfe", "Hours of help")],
    "tansania": [("herz", 3000, "Euro Spenden", "Euros donated"), ("kalender", 2025, "Erdbeerfest", "Strawberry Festival"), ("haus", 1, "Krankenhaus in Tansania", "Hospital in Tanzania")],
    "klamottenspende": [("shirt", 500, "Kleidungsstücke", "Items of clothing"), ("kalender", 4, "Sammelaktionen", "Collections"), ("herz", 3, "Einrichtungen", "Organisations")],
    "events": [("kalender", 4, "Angebote", "Activities"), ("zelt", 10, "Tage Zeltlager", "Days of summer camp"), ("uhr", 40, "Wochen Gruppenstunde", "Weeks of group meetings")],
    "soziale-aktionen": [("herz", 4, "Aktionen", "Projects"), ("uhr", 72, "Stunden am Stück", "Hours non-stop"), ("shirt", 500, "gespendete Kleidungsstücke", "Donated clothes")],
    "ueber-uns": [("gruppenleiter", 35, "Gruppenleiter", "Group leaders"), ("zelt", 21, "Zelte", "Tents"), ("kjg", 1977, "KjG seit", "KjG since")],
}
for _seite in ZAHLEN.values():
    for _icon, _zahl, _de, _en in _seite:
        reg(_de, _en)
reg("Zahlen", "Figures")

def zahlen_tag(seite):
    inner = "\n".join(f'  <span icon="{i}" zahl="{z}">{d}</span>' for i, z, d, e in ZAHLEN[seite])
    return f"<kjg-zahlen>\n{inner}\n</kjg-zahlen>"

reg("Überspringen", "Skip")

# ============================ Ratespiele (Schätzfrage / Mini-Quiz) auf den Angebots- und Aktionsseiten ============================
# Die richtigen Antworten stammen aus den Texten der jeweiligen Seite (bewusst NICHT aus dem Zahlenband, damit die Frage dort nicht beantwortet wird).
RATESPIEL = {
    "gruppenstunde": dict(art="quiz", richtig=2, frage=("Ab welchem Alter kann ein Kind bei der Gruppenstunde mitmachen?", "From what age can a child join the group meetings?"),
                          antworten=[("Ab 5 Jahren", "From 5 years"), ("Ab 7 Jahren", "From 7 years"), ("Ab 10 Jahren", "From 10 years")]),
    "mowo": dict(art="quiz", richtig=2, frage=("Wann im Jahr fahren wir zum Monsterwochenende?", "When in the year do we go on the Monster Weekend?"),
                 antworten=[("Im Frühling", "In spring"), ("Im Herbst", "In autumn"), ("Im Winter", "In winter")]),
    "trainee-wochenende": dict(art="schaetzen", min=8, max=20, schritt=1, loesung=15, start=12, einheit=("Jahre", "years"),
                               frage=("Ab welchem Alter kann man am Trainee-Wochenende teilnehmen?", "From what age can you take part in the Trainee Weekend?")),
    "72h-aktion": dict(art="quiz", richtig=1, frage=("Wer veranstaltet die 72-Stunden-Aktion bundesweit?", "Who organises the 72-Hour Project nationwide?"),
                       antworten=[("Katholische Jugendverbände", "Catholic youth associations"), ("Sportvereine", "Sports clubs"), ("Feuerwehren", "Fire brigades")]),
    "aktion": dict(art="quiz", richtig=1, frage=("Wer entscheidet mit, welche Aufgabe wir im Stadtteil anpacken?", "Who helps decide which task we take on in the neighbourhood?"),
                   antworten=[("Die Kinder", "The children"), ("Nur die Gruppenleiter", "Only the group leaders"), ("Das Los", "The luck of the draw")]),
    "klamottenspende": dict(art="quiz", richtig=3, frage=("Wonach sortieren wir die gespendete Kleidung?", "What do we sort the donated clothes by?"),
                            antworten=[("Nach Farben und Marken", "By colour and brand"), ("Nach Preis", "By price"), ("Nach Größen und Jahreszeiten", "By size and season")]),
    "tansania": dict(art="schaetzen", min=0, max=5000, schritt=50, loesung=2168.27, start=2500, einheit=("Euro", "euros"),
                     frage=("Wie viel Geld kam bis Ende Juli 2025 allein online für das Krankenhaus zusammen?", "How much money had been raised online alone for the hospital by the end of July 2025?")),
}
reg("Schätz mal!", "Have a guess!")

def ratespiel_tag(seite):
    r = RATESPIEL[seite]
    f = t(*r["frage"])
    if r["art"] == "quiz":
        inner = "".join(f"<span>{t(d, e)}</span>" for d, e in r["antworten"])
        return f'<kjg-ratespiel art="quiz" richtig="{r["richtig"]}"><p>{f}</p>{inner}</kjg-ratespiel>'
    return (f'<kjg-ratespiel art="schaetzen" start="{r["start"]}" min="{r["min"]}" max="{r["max"]}" schritt="{r["schritt"]}" loesung="{r["loesung"]}" '
            f'><p>{f}</p><span>{t(*r["einheit"])}</span></kjg-ratespiel>')   # Einheit als Textknoten (wird so auch ins Englische übersetzt)

# ============================ Team: Lagerfeuer-Scrollytelling ============================
# je Person in TEAM-Reihenfolge: (Stichworte DE, Stichworte EN, Lieblingslied)
FEUER_PERSON = [
 (["Gesamtleitung", "Lagerbesprechung", "Ansprechpartnerin"], ["Overall lead", "Camp meetings", "Contact person"], "Hejo, spann den Wagen an"),
 (["Zeltaufbau", "Küche", "Einkauf"], ["Pitching tents", "Kitchen", "Shopping"], "Country Roads"),
 (["Geländespiele", "Workshops", "Abendprogramm"], ["Outdoor games", "Workshops", "Evening programme"], "Wonderwall"),
 (["Termine", "Einladungen", "Kalender"], ["Dates", "Invitations", "Calendar"], "Hey Jude"),
 (["Schulungen", "Kinderschutz", "Erste Hilfe"], ["Training", "Child protection", "First aid"], "Hallelujah"),
 (["Material", "Technik", "Fotos"], ["Equipment", "Technology", "Photos"], "Über den Wolken"),
 (["Räume", "Genehmigungen", "Finanzen"], ["Rooms", "Permits", "Finances"], "Kumbaya"),
 (["Impulse", "Gottesdienste", "Zuhören"], ["Reflections", "Services", "Listening"], "Die Gedanken sind frei"),
]
for _de, _en, _lied in FEUER_PERSON:
    for a, b in zip(_de, _en): reg(a, b)
    reg(_lied, _lied)
FEUER_INTRO = (t("Komm ans Feuer", "Come to the fire"),
               t("Setzt euch zu uns. Am Lagerfeuer erzählt jede und jeder kurz, was sie oder er bei der KjG macht und was dabei am meisten Freude macht. Scrollt einfach weiter und lernt unser Team kennen.",
                 "Sit down with us. Around the campfire everyone briefly tells what they do at the KjG and what they enjoy most about it. Just keep scrolling to get to know our team."))
FEUER_ERZAEHLT = t("Erzählt am Feuer", "Told around the fire")
FEUER_LIED = t("Lieblingslied am Feuer", "Favourite campfire song")
reg("Überspringen", "Skip")
reg("Lagerfeuer", "Campfire")

# Hilfe für Tansania: Alt-Texte und Seitentitel
reg("Bild Wohin geht das Geld?", "Image: Where does the money go?")
reg("Hilfe für Tansania – KjG Mainz-Gonsenheim", "Help for Tanzania – KjG Mainz-Gonsenheim")
reg("Header-Bild Hilfe für Tansania", "Header image: Help for Tanzania")
reg("Kachel-Bild Hilfe für Tansania", "Tile image: Help for Tanzania")

# ============================ Soziale Aktionen: Scrollytelling (Schritte mit eigenem Bild, Stichpunkte im Kopfbild) ============================
# je Seite: chips = Stichpunkte im Kopfbild; a/b = Schritte der beiden Abschnitte: ((Titel DE, Titel EN), (Text DE, Text EN))
def _d(seite, teil, i):
    return DETAIL[seite][teil][1][i]

STORY_SOZIAL = {
 "72h-aktion": dict(
  a=[(("Eine Aktion für ganz Deutschland", "An action across Germany"), _d("72h-aktion", "a", 0)),
     (("Drei Tage, ein Projekt", "Three days, one project"),
      ("Gemeinsam planen wir ein Projekt in Gonsenheim und setzen es in drei Tagen um – zum Beispiel einen Spielplatz verschönern, einen Garten anlegen oder etwas für unsere Nachbarinnen und Nachbarn auf die Beine stellen.",
       "Together we plan a project in Gonsenheim and carry it out in three days – for example brightening up a playground, planting a garden or organising something for our neighbours.")),
     (("Mit anpacken", "Lending a hand"), _d("72h-aktion", "a", 1))],
  b=[(("In vertrauten Gruppen", "In familiar groups"), _d("72h-aktion", "b", 0)),
     (("Anmeldung und Ablauf", "Registration and schedule"), _d("72h-aktion", "b", 1)),
     (("Fragen?", "Questions?"),
      ("Schreibt uns einfach eine E-Mail oder meldet euch über Instagram – wir erzählen euch gern mehr über die Aktion.",
       "Just send us an email or get in touch on Instagram – we are happy to tell you more about the project."))]),
 "aktion": dict(
  a=[(("Helfen, wo es gebraucht wird", "Helping where help is needed"), _d("aktion", "a", 0)),
     (("Gemeinsam ausgesucht", "Chosen together"),
      ("Welche Aufgabe wir anpacken, entscheiden die Kinder mit: Sie sammeln Ideen, wir schauen gemeinsam, was machbar ist, und planen den Einsatz Schritt für Schritt.",
       "The children help decide which task we take on: they collect ideas, together we look at what is feasible and plan the activity step by step.")),
     (("Etwas bewirken", "Making a difference"), _d("aktion", "a", 1))],
  b=[(("Sicher begleitet", "Safely accompanied"), _d("aktion", "b", 0)),
     (("Termine", "Dates"), _d("aktion", "b", 1))]),
 "klamottenspende": dict(
  a=[(("Sammeln und weitergeben", "Collecting and passing on"), _d("klamottenspende", "a", 0)),
     (("Sortieren und packen", "Sorting and packing"),
      ("Gemeinsam sortieren wir die Spenden nach Größen und Jahreszeiten, packen sie in Kisten und beschriften sie – so kommt jedes Stück dort an, wo es gebraucht wird.",
       "Together we sort the donations by size and season, pack them into boxes and label them – so every item ends up where it is needed.")),
     (("Teilen lernen", "Learning to share"), _d("klamottenspende", "a", 1))],
  b=[(("Was wir sammeln", "What we collect"), _d("klamottenspende", "b", 0)),
     (("Mithelfen", "Helping out"), _d("klamottenspende", "b", 1))]),
 "tansania": dict(
  a=[(("Unser Stand", "Our stand"), _d("tansania", "a", 0)),
     (("Die Spenden", "The donations"), _d("tansania", "a", 1)),
     (("Danke!", "Thank you!"),
      ("Danke an alle, die an unserem Stand vorbeigekommen sind und gespendet haben – ihr habt diese Hilfe möglich gemacht.",
       "Thank you to everyone who came by our stand and donated – you made this help possible."))],
  b=[(("Für die Heilig-Geist-Schwestern", "For the Sisters of the Holy Spirit"), _d("tansania", "b", 0)),
     (("Nachzulesen", "Read more"), _d("tansania", "b", 1))]),
}
for _s in STORY_SOZIAL.values():
    for (_tde, _ten), (_de, _en) in _s["a"] + _s["b"]:
        reg(_tde, _ten); reg(_de, _en); reg("Bild " + _tde, "Image: " + _ten)

# Stichpunkte im Kopfbild der Angebote: Alter · Termin · Ort
CHIPS_ANGEBOTE = {
 "gruppenstunde": [("Ab 7 Jahren", "From age 7"), ("Einmal pro Woche", "Once a week"), ("Mainz-Gonsenheim", "Mainz-Gonsenheim")],
 "mowo": [("Ab 8 Jahren", "From age 8"), ("Im Herbst", "In autumn"), ("Jugendhaus", "Youth hostel")],
 "trainee-wochenende": [("Ab 15 Jahren", "From age 15"), ("Einmal im Jahr", "Once a year"), ("Jugendhaus", "Youth hostel")],
 "zela-2027": [("9 bis 14 Jahre", "Ages 9 to 14"), ("24.07.– 04.08.2027", "24 July – 4 August 2027"), ("Faulbach-Breitenbrunn", "Faulbach-Breitenbrunn")],
}
for _l in CHIPS_ANGEBOTE.values():
    for _de, _en in _l:
        reg(_de, _en)
def chips_html(seite):
    return '<ul class="hero-chips">' + "".join(f"<li>{de}</li>" for de, _en in CHIPS_ANGEBOTE[seite]) + "</ul>"


# ============================ Besucherzähler (GoatCounter, ohne Cookies) ============================
# Zählcode von goatcounter.com (Konto anlegen, Namen wählen, z. B. "kjg-gonsenheim"). Leer lassen = kein Zähler, Datenschutztext unverändert.
ZAEHLER_NAME = "matte"

# Änderungen am Datenschutztext, die nur bei aktivem Zähler gelten: (Alt, Neu, [(DE-Teil, EN), …] für neue Textstücke)
DS_ZAEHLER = [
 (". Wir selbst werten diese Daten nicht aus und führen keine Statistiken oder Nutzungsanalysen durch.",
  ". Diese Server-Logfiles werten wir selbst nicht aus; eine Reichweitenmessung findet nur wie in Abschnitt 5 beschrieben statt."),
 ("5. Cookies &amp; Schriftarten", "5. Cookies, Schriftarten &amp; Reichweitenmessung"),
 ("<p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Tracking-Werkzeuge. Die verwendeten Schriftarten sind lokal auf unserem Server gespeichert; beim Aufruf der Website wird keine Verbindung zu Servern Dritter (z.&nbsp;B. Google Fonts) aufgebaut.</p>",
  "<p>Diese Website setzt keine Cookies. Die verwendeten Schriftarten sind lokal auf unserem Server gespeichert; beim Aufruf der Website wird keine Verbindung zu Servern Dritter (z.&nbsp;B. Google Fonts) aufgebaut.</p>\n"
  "  <p>Um zu erfahren, wie viele Menschen unsere Website besuchen, nutzen wir den Statistikdienst GoatCounter. Dabei werden keine Cookies gesetzt und keine Nutzerprofile gebildet. Erfasst werden nur Angaben wie die aufgerufene Seite, die Herkunft des Besuchs (Referrer), Browser, Bildschirmgröße und Land; vollständige IP-Adressen werden nicht gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse, die Nutzung unserer Angebote zu verstehen und die Website zu verbessern. Weitere Informationen: <a href=\"https://www.goatcounter.com/help/gdpr\" target=\"_blank\" rel=\"noopener\">Hinweise von GoatCounter zum Datenschutz</a>.</p>"),
]
for _de, _en in [
    (". Diese Server-Logfiles werten wir selbst nicht aus; eine Reichweitenmessung findet nur wie in Abschnitt 5 beschrieben statt.",
     ". We do not evaluate these server log files ourselves; reach measurement only takes place as described in section 5."),
    ("5. Cookies, Schriftarten &amp; Reichweitenmessung", "5. Cookies, fonts &amp; reach measurement"),
    ("Diese Website setzt keine Cookies. Die verwendeten Schriftarten sind lokal auf unserem Server gespeichert; beim Aufruf der Website wird keine Verbindung zu Servern Dritter (z.&nbsp;B. Google Fonts) aufgebaut.",
     "This website does not set any cookies. The fonts used are stored locally on our server; no connection to third-party servers (e.g. Google Fonts) is made when the website is called up."),
    ("Um zu erfahren, wie viele Menschen unsere Website besuchen, nutzen wir den Statistikdienst GoatCounter. Dabei werden keine Cookies gesetzt und keine Nutzerprofile gebildet. Erfasst werden nur Angaben wie die aufgerufene Seite, die Herkunft des Besuchs (Referrer), Browser, Bildschirmgröße und Land; vollständige IP-Adressen werden nicht gespeichert. Rechtsgrundlage ist unser berechtigtes Interesse, die Nutzung unserer Angebote zu verstehen und die Website zu verbessern. Weitere Informationen:",
     "To find out how many people visit our website we use the statistics service GoatCounter. No cookies are set and no user profiles are created. Only details such as the page visited, where the visit came from (referrer), browser, screen size and country are recorded; full IP addresses are not stored. The legal basis is our legitimate interest in understanding how our services are used and improving the website. Further information:"),
    ("Hinweise von GoatCounter zum Datenschutz", "GoatCounter’s notes on data protection"),
]:
    reg(_de, _en)


# ============================ Material ausleihen: Bubble Ball und Zelte (ausgedachte Entwurfstexte – bitte prüfen!) ============================
T_AUSLEIHEN = t("Material ausleihen", "Borrow equipment")
T_BUBBLE = t("Bubble Ball", "Bubble Ball")
T_ZELTE = t("Zelte ausleihen", "Borrow tents")
H_LEIHEN = t("So leiht ihr aus", "How to borrow")
JUMP_AUSLEIHEN = [("bubble-ball", T_BUBBLE), ("zelte", T_ZELTE)]
SEITENLINK_AUSLEIHEN = {"bubble-ball.html": T_BUBBLE, "zeltverleih.html": T_ZELTE}

CARD[T_BUBBLE] = [
  ("Fußball in der Blase: Bubble Balls für Gruppenstunden, Feste und Vereinsfeiern zum Ausleihen bei der KjG.",
   "Football in a bubble: bubble balls for group meetings, parties and club events, available to borrow from the KjG."),
  ("Schreibt uns, wann ihr sie braucht, und wir klären den Rest per E-Mail.",
   "Tell us when you need them and we will sort out the rest by email.")]
CARD[T_ZELTE] = [
  ("Unsere Zelte für Zeltlager, Wochenendfreizeiten und Feste im Garten – ausleihbar für Gruppen und Vereine.",
   "Our tents for summer camps, weekend trips and garden parties, available to borrow for groups and clubs."),
  ("Anfragen einfach per E-Mail, Preis und Abholung besprechen wir mit euch.",
   "Just ask by email; we will discuss price and pick-up with you.")]
EV_TXT["bubble"] = ("Bubble Balls zum Ausleihen: riesiger Spaß für Gruppen, Feste und Vereinsfeiern.",
                    "Bubble balls to borrow: great fun for groups, parties and club events.")
EV_TXT["zelte"] = ("Unsere Zelte zum Ausleihen: für Zeltlager, Freizeiten und Feste.",
                   "Our tents to borrow: for summer camps, trips and parties.")
reg("Kachel-Bild Bubble Ball", "Tile image: Bubble Ball"); reg("Kachel-Bild Zelte ausleihen", "Tile image: Borrow tents")
reg("Header-Bild Material ausleihen", "Header image: Borrow equipment")
reg("Header-Bild Bubble Ball", "Header image: Bubble Ball"); reg("Header-Bild Zelte ausleihen", "Header image: Borrow tents")
reg("Bild Bubble Ball", "Image: Bubble Ball"); reg("Bild Zelte ausleihen", "Image: Borrow tents")
reg("Material ausleihen – KjG Mainz-Gonsenheim", "Borrow equipment – KjG Mainz-Gonsenheim")
reg("Bubble Ball – KjG Mainz-Gonsenheim", "Bubble Ball – KjG Mainz-Gonsenheim")
reg("Zelte ausleihen – KjG Mainz-Gonsenheim", "Borrow tents – KjG Mainz-Gonsenheim")
reg("Alles zum Ausleihen", "Everything to borrow")

# Ablauf auf der Übersichtsseite
AUSLEIHEN_ABLAUF = (t("So funktioniert das Ausleihen", "How borrowing works"), [
  ("Erstens: Ihr schreibt uns eine E-Mail mit dem Material, das ihr ausleihen möchtet, eurem Wunschtermin und der Zahl der Personen.",
   "First: you send us an email saying what you would like to borrow, your preferred date and the number of people."),
  ("Zweitens: Wir prüfen, ob alles frei ist, und besprechen Preis, Kaution und Abholung mit euch.",
   "Second: we check that everything is available and discuss price, deposit and pick-up with you."),
  ("Drittens: Ihr holt das Material ab und gebt es nach der Nutzung sauber und vollständig wieder zurück.",
   "Third: you pick up the equipment and return it clean and complete after use.")])
KONTAKT_VERLEIH = ("Anfrage zum Ausleihen?", "Want to borrow something?",
                   "Wählt im Kontaktformular Zelte oder Bubble Balls und nennt uns Wunschtermin und Anzahl – wir melden uns bei euch. Preis und Kaution besprechen wir persönlich.",
                   "Choose tents or bubble balls in the contact form and tell us your preferred date and quantity – we will get back to you. We will discuss price and deposit in person.")
reg(KONTAKT_VERLEIH[0], KONTAKT_VERLEIH[1]); reg(KONTAKT_VERLEIH[2], KONTAKT_VERLEIH[3])

DETAIL["bubble-ball"] = dict(
  hero=("Fußball in der Blase: Wir verleihen unsere Bubble Balls für Gruppenstunden, Feste und Vereinsfeiern.",
        "Football in a bubble: we lend out our bubble balls for group meetings, parties and club events."),
  a=(H_WORUM, [
   ("Beim Bubble Ball steckt man mit dem Oberkörper in einer großen, aufblasbaren Kugel und spielt Fußball oder rempelt und purzelt einfach durcheinander. Das sorgt für Lachen bei Kindern, Jugendlichen und Erwachsenen.",
    "With bubble ball you stand inside a large inflatable bubble and play football or simply bump and tumble around. It makes children, teenagers and adults laugh."),
   ("Wir verleihen unsere Bubble Balls an Gruppen, Vereine und Familien, zum Beispiel für Gruppenstunden, Geburtstage und Sommerfeste.",
    "We lend our bubble balls to groups, clubs and families, for example for group meetings, birthdays and summer parties.")]),
  b=(H_LEIHEN, [
   ("Schreibt uns eine E-Mail mit Wunschtermin und der Zahl der Spielerinnen und Spieler. Wir sagen euch, ob die Bubble Balls frei sind, und besprechen Abholung, Preis und Kaution.",
    "Send us an email with your preferred date and the number of players. We will tell you whether the bubble balls are available and discuss pick-up, price and deposit."),
   ("Gespielt wird nur auf ebenem, weichem Untergrund und unter Aufsicht einer erwachsenen Person. Bitte bringt die Bubble Balls sauber und vollständig zurück.",
    "Play only on level, soft ground and under adult supervision. Please return the bubble balls clean and complete.")]))
DETAIL["zeltverleih"] = dict(
  hero=("Für Zeltlager, Freizeit oder Fest: Wir verleihen unsere Zelte an Gruppen und Vereine.",
        "For summer camp, trip or party: we lend our tents to groups and clubs."),
  a=(t("Unsere Zelte", "Our tents"), [
   ("Seit vielen Jahren fahren wir mit unseren Zelten ins Sommerzeltlager. Wenn sie gerade nicht bei uns im Einsatz sind, verleihen wir sie gern an andere Gruppen, Vereine und Jugendfreizeiten.",
    "For many years we have taken our tents to summer camp. When we are not using them ourselves, we are happy to lend them to other groups, clubs and youth trips."),
   ("Die Zelte eignen sich für Wochenendfreizeiten, Zeltlager und Feste im Garten. Genaue Größen und die Zahl der freien Zelte erfahrt ihr bei der Anfrage.",
    "The tents are suitable for weekend trips, summer camps and garden parties. You will find out exact sizes and how many tents are free when you ask.")]),
  b=(H_LEIHEN, [
   ("Schreibt uns eine E-Mail mit Wunschtermin sowie der Zahl der Zelte und Personen. Wir prüfen, ob die Zelte frei sind, und besprechen Abholung, Preis und Kaution.",
    "Send us an email with your preferred date and the number of tents and people. We will check whether the tents are free and discuss pick-up, price and deposit."),
   ("Beim Abholen schauen wir die Zelte gemeinsam an. Bitte gebt sie trocken, sauber und vollständig zurück, damit sie beim nächsten Mal wieder startklar sind.",
    "When you pick them up we look at the tents together. Please return them dry, clean and complete so they are ready for next time.")]))

STORY_SOZIAL["bubble-ball"] = dict(
  a=[(("Spielspaß in der Kugel", "Fun inside the bubble"), _d("bubble-ball", "a", 0)),
     (("Für jede Gelegenheit", "For every occasion"),
      ("Ob Gruppenstunde, Geburtstag, Sommerfest oder Vereinsfeier: Mit Bubble Balls kommt im Handumdrehen gute Stimmung auf.",
       "Whether group meeting, birthday, summer party or club event: bubble balls bring good spirits in no time.")),
     (("Von der KjG für euch", "From the KjG for you"), _d("bubble-ball", "a", 1))],
  b=[(("Anfragen", "Ask"),
      ("Schreibt uns eine E-Mail mit Wunschtermin und der Zahl der Spielerinnen und Spieler.",
       "Send us an email with your preferred date and the number of players.")),
     (("Absprechen", "Agree"),
      ("Wir klären, ob die Bubble Balls frei sind, und besprechen Abholung, Preis und Kaution mit euch.",
       "We check whether the bubble balls are available and discuss pick-up, price and deposit with you.")),
     (("Spielen und zurückgeben", "Play and return"), _d("bubble-ball", "b", 1))])
STORY_SOZIAL["zeltverleih"] = dict(
  a=[(("Zelte für jede Gruppe", "Tents for every group"), _d("zeltverleih", "a", 0)),
     (("Zeltlager, Freizeit, Fest", "Camp, trip, party"),
      ("Ob Zeltlager, Wochenendfreizeit oder Gartenfest: Unsere Zelte haben schon viele Zeltlager erlebt und bieten Platz für ganze Gruppen.",
       "Whether summer camp, weekend trip or garden party: our tents have seen many summer camps and have room for whole groups.")),
     (("Erst bei uns, dann bei euch", "First with us, then with you"), _d("zeltverleih", "a", 1))],
  b=[(("Anfragen", "Ask"),
      ("Schreibt uns eine E-Mail mit Wunschtermin sowie der Zahl der Zelte und Personen.",
       "Send us an email with your preferred date and the number of tents and people.")),
     (("Absprechen", "Agree"),
      ("Wir prüfen, ob die Zelte frei sind, und besprechen Abholung, Preis und Kaution mit euch.",
       "We check whether the tents are free and discuss pick-up, price and deposit with you.")),
     (("Zurückgeben", "Return"), _d("zeltverleih", "b", 1))])
for _k in ("bubble-ball", "zeltverleih"):
    for (_tde, _ten), (_de, _en) in STORY_SOZIAL[_k]["a"] + STORY_SOZIAL[_k]["b"]:
        reg(_tde, _ten); reg(_de, _en); reg("Bild " + _tde, "Image: " + _ten)

CHIPS_ANGEBOTE["bubble-ball"] = [("Für Gruppen und Vereine", "For groups and clubs"), ("Abholung in Gonsenheim", "Pick-up in Gonsenheim"), ("Preis auf Anfrage", "Price on request")]
CHIPS_ANGEBOTE["zeltverleih"] = [("Für Gruppen und Vereine", "For groups and clubs"), ("Abholung in Gonsenheim", "Pick-up in Gonsenheim"), ("Preis auf Anfrage", "Price on request")]
for _k in ("bubble-ball", "zeltverleih"):
    for _de, _en in CHIPS_ANGEBOTE[_k]:
        reg(_de, _en)

ZAHLEN["ausleihen"] = [("herz", 2, "Dinge zum Ausleihen", "Things to borrow"), ("zelt", 21, "Zelte", "Tents"), ("stern", 6, "Bubble Balls", "Bubble balls")]
ZAHLEN["bubble-ball"] = [("stern", 6, "Bubble Balls", "Bubble balls"), ("gruppe", 12, "Spielerinnen und Spieler", "Players"), ("uhr", 2, "Stunden Spielspaß", "Hours of fun")]
ZAHLEN["zeltverleih"] = [("zelt", 21, "Zelte", "Tents"), ("gruppe", 8, "Personen pro Zelt", "People per tent"), ("kalender", 7, "Tage maximale Leihdauer", "Days maximum loan")]
for _k in ("ausleihen", "bubble-ball", "zeltverleih"):
    for _icon, _zahl, _de, _en in ZAHLEN[_k]:
        reg(_de, _en)

# Seitenbeschreibungen für Suchmaschinen (jede Seite eine eigene, statt überall dieselbe)
BESCHREIBUNG = {
    "events": t("Alle Angebote der KjG Mainz-Gonsenheim: Zeltlager, Gruppenstunden, Monsterwochenende und Trainee-Wochenende für Kinder und Jugendliche.",
                "All activities of the KjG Mainz-Gonsenheim: summer camp, group meetings, monster weekend and trainee weekend for children and young people."),
    "soziale-aktionen": t("Soziale Aktionen der KjG Mainz-Gonsenheim: 72-Stunden-Aktion, Hilfe für Tansania, Hilfe im Stadtteil und Klamottenspende.",
                          "Social projects of the KjG Mainz-Gonsenheim: 72-hour project, help for Tanzania, help in the neighbourhood and clothing donation."),
    "ausleihen": t("Material ausleihen bei der KjG Mainz-Gonsenheim: Bubble Balls und Zelte für Gruppen, Vereine und Feste.",
                   "Borrow equipment from the KjG Mainz-Gonsenheim: bubble balls and tents for groups, clubs and parties."),
    "ueber-uns": t("Über die KjG Mainz-Gonsenheim: Wer wir sind, wo ihr uns findet und wofür wir uns in Gonsenheim einsetzen.",
                   "About the KjG Mainz-Gonsenheim: who we are, where to find us and what we do in Gonsenheim."),
    "team": t("Das Team der KjG Mainz-Gonsenheim: Lagerleitung, Planungsleitung und Pfarrleitung stellen sich vor.",
              "The team of the KjG Mainz-Gonsenheim: the camp management, planning team and parish liaison introduce themselves."),
    "faq": t("Häufige Fragen zur KjG Mainz-Gonsenheim: Kosten, Anmeldung, Zeltlager und mehr.",
             "Frequently asked questions about the KjG Mainz-Gonsenheim: costs, registration, summer camp and more."),
}


# ============================ Suchmaschinen ============================
# Adresse, unter der die Website erreichbar ist (mit abschließendem /). Für die Sitemap (sitemap.xml) und robots.txt.
# Bei eigener Domain hier eintragen, z. B. "https://www.kjg-gonsenheim.de/".
SEITE_URL = "https://derhuhn-05.github.io/KjG-Gonsenheim/"


# ============================ Verlinkungen nach außen (Kontext für Leser*innen und Suchmaschinen/KI) ============================
# Nur Hauptadressen der Organisationen; bei Bedarf auf genauere Unterseiten ändern. (Gleiche Adressen stehen für die Fußzeile in assets/js/module.js.)
URL_KJG_DE = "https://www.kjg.de/"
URL_BISTUM = "https://bistummainz.de/"
URL_72H = "https://www.72stunden.de/"
URL_ERDBEERFEST = "https://www.gewerbeverein-gonsenheim.de/"
URL_ZELTPLATZ = "https://www.zeltplatz-breitenbrunn.de/"
URL_OSM = "https://www.openstreetmap.org/copyright"
URL_INSTAGRAM = "https://www.instagram.com/kjg_gonsenheim"

LINKS_72H = [(URL_72H, t("Die 72-Stunden-Aktion bundesweit", "The 72-Hour Project nationwide")),
             (URL_KJG_DE, t("KjG Deutschland, unser Bundesverband", "KjG Germany, our national association"))]
ERDBEER_LINKS.append((URL_ERDBEERFEST, t("Gewerbeverein Gonsenheim, Veranstalter des Erdbeerfests", "Gewerbeverein Gonsenheim, organiser of the Strawberry Festival")))

reg("Quicklinks", "Quick links")


# ============================ Kontaktformular (Cloudflare Worker, siehe tools/cloudflare/README.md) ============================
# Adresse des Workers, z. B. "https://kjg-kontakt.DEIN-NAME.workers.dev". Leer = das Formular öffnet beim Absenden das E-Mail-Programm
# (gleicher Text, geht auch ohne Cloudflare).
FORMULAR_URL = ""
TURNSTILE_SITEKEY = ""   # optional: Website-Schlüssel von Cloudflare Turnstile (Spam-Schutz); leer = kein Turnstile

def _opt(wert, de, en):
    reg(de, en)
    return (wert, de)

KF_SEITE_TITEL = t("Kontakt", "Contact")
KF_EINLEITUNG = t("Schreibt uns: Wählt zuerst, worum es geht. Dann fragen wir nur das, was wir für eine schnelle Antwort wirklich brauchen.",
                  "Write to us: first choose what it is about. Then we only ask for what we really need to give you a quick answer.")
KF_THEMEN = [_opt("allgemein", "Allgemeines", "General"), _opt("zelte", "Zelte", "Tents"),
             _opt("bubbleball", "Bubble Balls", "Bubble balls"), _opt("soziales", "Soziale Aktionen", "Social projects")]
# Wechselnde Platzhalter im Feld „Weitere Wünsche oder Fragen“ (Ausleihen), je Thema – kontaktformular.js blendet sie nacheinander ein
KF_TIPPS = {
    "zelte": [t("z. B. Wir benötigen Hilfe beim Aufbau.", "e.g. We need help setting up."),
              t("z. B. Könnt ihr die Zelte auch bringen und wieder abholen?", "e.g. Could you deliver the tents and pick them up again?"),
              t("z. B. Wir möchten die Zelte schon am Vortag abholen.", "e.g. We would like to pick up the tents the day before."),
              t("z. B. Wie viele Personen passen in ein Zelt?", "e.g. How many people fit in one tent?"),
              t("z. B. Wir zelten auf einer Wiese mit hartem Boden.", "e.g. We are camping on a meadow with hard ground."),
              t("z. B. Wir brauchen eine kurze Einweisung beim Abholen.", "e.g. We need a short introduction when picking up.")],
    "bubbleball": [t("z. B. Wir benötigen Hilfe beim Aufbau und Aufpumpen.", "e.g. We need help setting up and inflating."),
                   t("z. B. Ist eine Pumpe dabei?", "e.g. Is a pump included?"),
                   t("z. B. Könnt ihr jemanden zur Betreuung mitschicken?", "e.g. Could you send someone to supervise?"),
                   t("z. B. Habt ihr Spielideen für Kinder von 8 bis 12 Jahren?", "e.g. Do you have game ideas for children aged 8 to 12?"),
                   t("z. B. Wir spielen in einer Halle, nicht draußen.", "e.g. We are playing in a hall, not outdoors."),
                   t("z. B. Wir brauchen die Bälle für ein Sommerfest mit ca. 30 Leuten.", "e.g. We need the balls for a summer party with about 30 people.")],
}
KF_TEXTE = {
    "thema": t("Worum geht es?", "What is it about?"), "bitte": t("Bitte wählen", "Please choose"),
    "name": t("Name", "Name"), "email": t("E-Mail-Adresse", "Email address"), "telefon": t("Telefon (für Rückfragen, freiwillig)", "Phone (for questions, optional)"),
    "nachricht": t("Eure Nachricht", "Your message"),
    "hinweis": t("Bitte schreibt hier keine Gesundheitsdaten und keine Namen von Kindern. Das besprechen wir persönlich oder am Telefon.",
                 "Please do not write any health data or children’s names here. We will discuss that in person or by phone."),
    "ein1": t("Ich habe die", "I have read the"), "ein2": t("Datenschutzerklärung", "privacy policy"),
    "ein3": t("gelesen und bin damit einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verarbeitet werden.",
              "and agree that my details are processed to answer my request."),
    "senden": t("Nachricht senden", "Send message"),
    "thema_leihen": t("Was möchtet ihr ausleihen?", "What would you like to borrow?"),
    "leih_von": t("Gewünscht ab", "From"), "leih_bis": t("Gewünscht bis", "Until"),
    "leih_anzahl": t("Anzahl", "Number"), "leih_zelt": t("Welche Zelte?", "Which tents?"),
    "leih_getrennt": t("Bubble Balls und Zelte fragt ihr bitte in getrennten Anfragen an.", "Please request bubble balls and tents in separate requests."),
    "nachricht_leihen": t("Weitere Wünsche oder Fragen (freiwillig)", "Further requests or questions (optional)"),
    "ausleihen_titel": t("Eure Anfrage", "Your request"),
    "anfrage_titel": t("Jetzt anfragen", "Make a request"),
    "anfrage_text": t("Sagt uns, was ihr braucht und wann. Wir melden uns mit Preis, Kaution und Abholung.", "Tell us what you need and when. We will get back to you with price, deposit and pick-up."),
    "datum_hinweis": t("Der Zeitraum ist ein Wunsch. Wir bestätigen ihn euch per E-Mail.", "The period is a request. We will confirm it by email."),
    "mail1": t("Lieber per E-Mail? Schreibt uns direkt an", "Prefer email? Write to us directly at"),
    "anfrage_sprung": t("Anfrage stellen", "Make a request"),
    "leih_gruppe": t("Verein oder Gruppe (freiwillig)", "Club or group (optional)"),
    "soziales": t("Soziale Aktionen", "Social projects"), "soz_thema": t("Um welche Aktion geht es?", "Which project is it about?"),
}
KF_AUSWAHL = {
    "leih_zelt": [_opt("hauszelte", "Hauszelte", "House tents"), _opt("schlafzelte", "Schlafzelte", "Sleeping tents")],
    "soz_thema": [_opt("72h", "72-Stunden-Aktion", "72-hour project"), _opt("tansania", "Hilfe für Tansania / Spenden", "Help for Tanzania / donations"),
                  _opt("stadtteil", "Hilfe im Stadtteil", "Help in the neighbourhood"), _opt("klamotten", "Klamottenspende", "Clothing donation"), _opt("sonstiges", "Sonstiges", "Other")],
}
reg("Kontakt – KjG Mainz-Gonsenheim", "Contact – KjG Mainz-Gonsenheim"); reg("Header-Bild Kontakt", "Header image: Contact")
reg("Kontaktformular", "Contact form"); reg("Zum Kontaktformular", "To the contact form")
BESCHREIBUNG["kontakt"] = t("Kontakt zur KjG Mainz-Gonsenheim: Fragen zu Zela, den Angeboten, dem Ausleihen von Material oder zu den sozialen Aktionen.",
                            "Contact the KjG Mainz-Gonsenheim: questions about Zela, our activities, borrowing equipment or our social projects.")

# Datenschutz: Absatz zum Kontaktformular (nur, wenn FORMULAR_URL gesetzt ist)
_DS_F = [("Wenn du unser Kontaktformular nutzt, verarbeiten wir die Angaben aus dem Formular (Name, E-Mail-Adresse, ggf. Telefonnummer, Thema, die dazu abgefragten Angaben und deine Nachricht), um deine Anfrage zu beantworten. Das Formular wird über einen Dienst von ",
          "If you use our contact form we process the details from the form (name, email address, phone number if given, topic, the details requested for it and your message) to answer your request. The form is handled by a service of "),
         ("[Cloudflare, Inc. (Cloudflare Workers) – Anschrift bitte prüfen]", "[Cloudflare, Inc. (Cloudflare Workers) – please check address]"),
         (" verarbeitet, der deine Angaben per E-Mail an uns weiterleitet; dabei kann eine Übermittlung in die USA stattfinden. Die Angaben werden dort nicht gespeichert ",
          " which forwards your details to us by email; a transfer to the USA may take place. The details are not stored there "),
         (". Rechtsgrundlage ist deine Einwilligung, die du mit dem Häkchen im Formular erteilst. Bitte gib im Formular keine Gesundheitsdaten an.",
          ". The legal basis is your consent, which you give by ticking the box in the form. Please do not enter any health data in the form.")]
for _de, _en in _DS_F:
    reg(_de, _en)
DS_FORMULAR_ALT = '<h2 id="anmeldung">7. Anmeldung zu Veranstaltungen</h2>'
DS_FORMULAR_NEU = ('  <p>' + _DS_F[0][0] + '<span class="ph">' + _DS_F[1][0] + '</span>' + _DS_F[2][0] + '<span class="ph">[bitte prüfen]</span>' + _DS_F[3][0] + '</p>\n\n  ' + DS_FORMULAR_ALT)
reg("*", "*"); reg("Website", "Website")   # Pflichtfeld-Stern und beschriftung des versteckten Spam-Feldes


# ============================ Externe Links in den Modulen (im Satz + als Pfeil-Link darunter) ============================
_LINK = re.compile(r"\{\{([^|{}]+)\|([^{}]+)\}\}")

def mit_link(text, phrase, url):
    """macht die erste Stelle `phrase` im Text zum Link: {{phrase|url}} (Schreibweise für vl())"""
    assert phrase in text, (phrase, text[:70])
    return text.replace(phrase, "{{" + phrase + "|" + url + "}}", 1)

def vl(de, en, breite=None):
    """Fließtext mit Links im Satz. Links schreibt man {{Linktext|Adresse}} – in Deutsch und Englisch gleich oft und in gleicher Reihenfolge.
    Gibt den deutschen HTML-Text zurück (mit Design-Zeilenumbrüchen, wenn breite gesetzt ist) und merkt sich die englischen Textstücke."""
    ld, le = list(_LINK.finditer(de)), list(_LINK.finditer(en))
    if not ld and not le:   # Absatz ohne Link
        return w(de, en, breite) if breite else t(de, en)
    assert ld and len(ld) == len(le), ("Links in Deutsch und Englisch stimmen nicht überein", de[:60])
    def teile(s, m):
        pos, aus = 0, []
        for x in m:
            aus.append(s[pos:x.start()]); pos = x.end()
        aus.append(s[pos:]); return aus
    sd, se = teile(de, ld), teile(en, le)
    for a, b in zip(sd, se):
        if a.strip():
            assert b.strip(), ("englisches Textstück fehlt", a)
            PAIRS[key(normalize(a.strip()))] = b.strip()
    for x, y in zip(ld, le):
        PAIRS[key(normalize(x.group(1)))] = y.group(1)
    plain = ""
    for i, a in enumerate(sd):
        plain += a + (ld[i].group(1).replace(" ", "\u00a0") if i < len(ld) else "")   # Linktext bricht nie um
    text = plain
    pos = 0
    for x in ld:
        nb = x.group(1).replace(" ", "\u00a0")
        i = text.index(nb, pos)
        anker = f'<a class="ext" href="{x.group(2)}" target="_blank" rel="noopener">{nb}<span class="sr-only"> (öffnet in neuem Tab)</span></a>'
        text = text[:i] + anker + text[i + len(nb):]; pos = i + len(anker)
    return text

URL_BP_PROJEKT, URL_AZ = ERDBEER_LINKS[0][0], ERDBEER_LINKS[1][0]
URL_BP_ORG = "https://www.betterplace.org/de/organisations/65013-heilig-geist-schwestern-intern-leitung-e-v"

# Dachverband (Über uns): KjG Deutschland und Bistum im Satz, darunter je ein Pfeil-Link
WER_B_LINKS = [
    (mit_link(WER_B[1][0][0], "KjG Deutschland", URL_KJG_DE), mit_link(WER_B[1][0][1], "KjG Germany", URL_KJG_DE)),
    WER_B[1][1],
    ("Vor Ort gehören wir zur katholischen Kirche im {{Bistum Mainz|" + URL_BISTUM + "}}.", "Locally we belong to the Catholic Church in the {{Diocese of Mainz|" + URL_BISTUM + "}}."),
]
WER_B_PFEILE = [(URL_KJG_DE, t("KjG Deutschland, unser Bundesverband", "KjG Germany, our national association")),
                (URL_BISTUM, t("Bistum Mainz, unsere Kirche vor Ort", "Diocese of Mainz, our church locally"))]

def _schritt(seite, teil, i, *phrasen):
    """Text eines Schritts der sozialen Aktionen: genannte Stellen werden zu Links (Deutsch, Englisch, Adresse)"""
    (tde, ten), (de, en) = STORY_SOZIAL[seite][teil][i]
    for pd, pe, url in phrasen:
        de, en = mit_link(de, pd, url), mit_link(en, pe, url)
    STORY_SOZIAL[seite][teil][i] = ((tde, ten), (de, en))

_schritt("72h-aktion", "a", 0, ("72-Stunden-Aktion", "72-Hour Project", URL_72H))
_schritt("tansania", "a", 0, ("Gonsenheimer Erdbeerfest", "Gonsenheim Strawberry Festival", URL_ERDBEERFEST))
_schritt("tansania", "a", 1, ("betterplace.org", "betterplace.org", URL_BP_PROJEKT))
_schritt("tansania", "b", 0, ("Heilig-Geist-Schwestern", "Sisters of the Holy Spirit", URL_BP_ORG))
_schritt("tansania", "b", 1, ("Mainzer Allgemeine Zeitung", "Mainzer Allgemeine Zeitung", URL_AZ), ("betterplace.org", "betterplace.org", URL_BP_PROJEKT))

# Pfeil-Links unter dem Text eines Schritts: (Seite, Abschnitt, Nummer des Schritts) → [(Adresse, Text)]
EXT_LINKS = {
    ("72h-aktion", "teaser", 0): [(URL_72H, t("Die 72-Stunden-Aktion bundesweit", "The 72-hour project nationwide"))],
    ("tansania", "teaser", 0): [(URL_ERDBEERFEST, t("Das Gonsenheimer Erdbeerfest", "The Gonsenheim Strawberry Festival"))],
    ("tansania", "teaser", 1): [(URL_BP_PROJEKT, t("Das Spendenprojekt auf betterplace.org", "The donation project on betterplace.org"))],
    ("tansania", "vorbereitungen", 0): [(URL_BP_ORG, t("Die Heilig-Geist-Schwestern auf betterplace.org", "The Sisters of the Holy Spirit on betterplace.org"))],
    ("tansania", "vorbereitungen", 1): [(URL_AZ, t("Bericht in der Mainzer Allgemeinen Zeitung", "Report in the Mainzer Allgemeine Zeitung"))],
}


# ============================ Kleines FAQ auf den Seiten der Angebote ============================
# Je fünf Fragen: Preis, Alter, Aufsichtspflicht/Gruppenleiter und zwei weitere. Beträge stehen als ??? da, bis sie bekannt sind.
_GL = "Sie sind geschult und haben ein erweitertes Führungszeugnis vorgelegt."
_GL_EN = "They are trained and have presented an extended police clearance certificate."
# Zela 2027: Teilnahmebeiträge (Preis pro Kind sinkt mit jedem weiteren Geschwisterkind) – PREISE hier bearbeiten
ZELA_PREISE = ('<p>Der Teilnahmebeitrag hängt davon ab, wie viele Kinder ihr anmeldet:</p>'
  '<table class="preise"><thead><tr><th>1. Kind</th><th>2. Kind</th><th>3. Kind</th><th>Gesamt</th></tr></thead><tbody>'
  '<tr><td>260 €</td><td></td><td></td><td>260 €</td></tr>'
  '<tr><td>260 €</td><td>250 €</td><td></td><td>510 €</td></tr>'
  '<tr><td>260 €</td><td>250 €</td><td>240 €</td><td>750 €</td></tr>'
  '</tbody></table>'
  '<p>KjG-Mitglieder zahlen pro Kind 25 € weniger. Wer ein Kind mitbringt, das noch nie bei einem unserer Zeltlager dabei war, spart 20 €. Die Anmeldung läuft über das digitale Formular.</p>'
  '<p class="preise-hinweis">Wir möchten alle mitnehmen – am Geld soll es nicht scheitern. Wenn der Beitrag für eure Familie zu hoch ist, könnt ihr nach Rücksprache mit uns auch weniger zahlen. Schreibt uns einfach an <a href="mailto:kjg.mainzgonsenheim@gmail.com">kjg.mainzgonsenheim@gmail.com</a>, das bleibt selbstverständlich vertraulich.</p>')
reg("Was kostet das Zela?", "How much does Zela cost?")
reg("Wir möchten alle mitnehmen – am Geld soll es nicht scheitern. Wenn der Beitrag für eure Familie zu hoch ist, könnt ihr nach Rücksprache mit uns auch weniger zahlen. Schreibt uns einfach an",
    "We want to take everyone along – money should never be the reason a child stays at home. If the fee is too high for your family, you can pay less after talking to us. Just write to us at")
reg(", das bleibt selbstverständlich vertraulich.", " – of course this stays confidential.")
for _de, _en in [("Der Teilnahmebeitrag hängt davon ab, wie viele Kinder ihr anmeldet:", "The participation fee depends on how many children you register:"),
                 ("1. Kind", "1st child"), ("2. Kind", "2nd child"), ("3. Kind", "3rd child"), ("Gesamt", "Total"),
                 ("KjG-Mitglieder zahlen pro Kind 25 € weniger. Wer ein Kind mitbringt, das noch nie bei einem unserer Zeltlager dabei war, spart 20 €. Die Anmeldung läuft über das digitale Formular.",
                  "KjG members pay 25 € less per child. If you bring a child who has never been to one of our camps, you save 20 €. Registration is done via the online form.")]:
    reg(_de, _en)
for _b in ("260 €", "250 €", "240 €", "510 €", "750 €"):
    reg(_b, _b)
ANGEBOT_FAQ = {
 "gruppenstunde": (("Häufige Fragen zur Gruppenstunde", "Frequently asked questions about group meetings"), [
  ("Was kostet die Gruppenstunde?", "How much do group meetings cost?",
   "Der Beitrag beträgt ??? €. Kein Kind soll aus finanziellen Gründen fehlen – sprecht uns einfach an.",
   "The fee is ??? €. No child should miss out for financial reasons, so please just talk to us."),
  ("Ab welchem Alter kann mein Kind mitmachen?", "From what age can my child take part?",
   "Ab 7 Jahren. Die Kinder sind in sechs Altersgruppen eingeteilt.",
   "From age 7. The children are divided into six age groups."),
  ("Wer hat die Aufsichtspflicht?", "Who is responsible for supervision?",
   "Während der Gruppenstunde liegt die Aufsichtspflicht bei den Gruppenleiterinnen und Gruppenleitern. " + _GL + " Auf dem Weg hin und zurück sind die Eltern verantwortlich.",
   "During the meeting the group leaders are responsible for supervision. " + _GL_EN + " On the way there and back the parents are responsible."),
  ("Wann und wo trifft sich die Gruppe?", "When and where does the group meet?",
   "Einmal pro Woche für etwa 90 Minuten in Mainz-Gonsenheim. Schreibt uns, dann sagen wir euch, wann sich welche Gruppe trifft.",
   "Once a week for about 90 minutes in Mainz-Gonsenheim. Write to us and we will tell you when each group meets."),
  ("Kann mein Kind erst einmal unverbindlich vorbeischauen?", "Can my child just drop by first without obligation?",
   "Ja, jederzeit. Schreibt uns einfach eine E-Mail, dann finden wir die passende Gruppe.",
   "Yes, at any time. Just send us an email and we will find the right group."),
 ]),
 "mowo": (("Häufige Fragen zum MoWo", "Frequently asked questions about MoWo"), [
  ("Was kostet das Monsterwochenende?", "How much does the monster weekend cost?",
   "Der Teilnahmebeitrag beträgt ??? €. Die Details stehen im Anmeldeformular. Kein Kind soll aus finanziellen Gründen zu Hause bleiben – sprecht uns einfach an.",
   "The participation fee is ??? €. Details are in the registration form. No child should have to stay at home for financial reasons, so please just talk to us."),
  ("Ab welchem Alter kann mein Kind mitfahren?", "From what age can my child come along?",
   "Ab 8 Jahren.", "From age 8."),
  ("Wer hat die Aufsichtspflicht und wer begleitet die Kinder?", "Who is responsible for supervision and who accompanies the children?",
   "Die Kinder sind rund um die Uhr betreut. Die Aufsichtspflicht liegt bei den Gruppenleiterinnen und Gruppenleitern. " + _GL,
   "The children are looked after around the clock. The group leaders are responsible for supervision. " + _GL_EN),
  ("Wo schlafen die Kinder und wie ist es mit dem Essen?", "Where do the children sleep and what about food?",
   "Die Kinder schlafen im Jugendhaus. Die Verpflegung ist organisiert. Termin, Kosten und Packliste bekommt ihr rechtzeitig vorab.",
   "The children sleep in the youth hostel. Meals are organised. You will receive the date, costs and packing list in good time."),
  ("Was ist bei Allergien oder Medikamenten?", "What about allergies or medication?",
   "Bitte tragt Allergien und Unverträglichkeiten bei der Anmeldung ein. Wir stimmen alles vorab mit euch ab.",
   "Please enter allergies and intolerances when you register. We will agree everything with you beforehand."),
 ]),
 "trainee-wochenende": (("Häufige Fragen zum Trainee-Wochenende", "Frequently asked questions about the trainee weekend"), [
  ("Was kostet das Trainee-Wochenende?", "How much does the trainee weekend cost?",
   "Der Teilnahmebeitrag beträgt ??? €. Die Details stehen im Anmeldeformular. Sprecht uns an, wenn der Beitrag ein Problem ist.",
   "The participation fee is ??? €. Details are in the registration form. Talk to us if the fee is a problem."),
  ("Ab welchem Alter kann ich teilnehmen?", "From what age can I take part?",
   "Ab 15 Jahren.", "From age 15."),
  ("Wer begleitet das Wochenende und wer hat die Aufsichtspflicht?", "Who accompanies the weekend and who is responsible for supervision?",
   "Erfahrene Gruppenleiterinnen und Gruppenleiter begleiten das Wochenende und tragen die Aufsichtspflicht. " + _GL,
   "Experienced group leaders accompany the weekend and are responsible for supervision. " + _GL_EN),
  ("Muss ich danach Gruppenleiterin oder Gruppenleiter werden?", "Do I have to become a group leader afterwards?",
   "Nein. Wer das Wochenende besucht hat, kann in der KjG mitwirken, muss es aber nicht. Niemand wird zu etwas gedrängt.",
   "No. Anyone who has been to the weekend can get involved in the KjG, but does not have to. Nobody is pushed into anything."),
  ("Was lerne ich beim Trainee-Wochenende?", "What will I learn at the trainee weekend?",
   "Wie man eine Gruppenstunde plant, Spiele anleitet und in schwierigen Situationen ruhig bleibt – mit Tipps aus der Praxis.",
   "How to plan a group meeting, lead games and stay calm in difficult situations, with tips from experience."),
 ]),
 "zela-2027": (("Häufige Fragen zum Zela", "Frequently asked questions about Zela"), [
  ("Wie alt müssen die Kinder sein?", "How old do the children have to be?",
   "Das Zeltlager ist für Kinder von 9 bis 14 Jahren. Kinder ab 8 Jahren können mit älteren Geschwistern mitkommen.",
   "The camp is for children aged 9 to 14. Children from age 8 can come along with older siblings."),
  ("Wer betreut die Kinder und wer hat die Aufsichtspflicht?", "Who looks after the children and who is responsible for supervision?",
   "Die Gruppenleiterinnen und Gruppenleiter betreuen die Kinder rund um die Uhr und tragen die Aufsichtspflicht. " + _GL,
   "The group leaders look after the children around the clock and are responsible for supervision. " + _GL_EN),
  ("Bis wann kann ich mein Kind anmelden?", "Until when can I register my child?",
   "Anmeldeschluss ist der 01.05.2027.", "The registration deadline is 1 May 2027."),
  ("Was ist bei Allergien oder Medikamenten?", "What about allergies or medication?",
   "Bitte tragt Allergien und Unverträglichkeiten bei der Anmeldung ein. Wir stimmen alles vorher mit euch ab, damit euer Kind gut versorgt ist.",
   "Please enter allergies and intolerances when you register. We will agree everything with you beforehand so your child is well looked after."),
  ("Wo finde ich die Datenschutzerklärung?", "Where can I find the privacy policy?",
   'Welche Daten wir beim Zela 2027 verarbeiten, wer sie bekommt und wie lange wir sie speichern, steht in der <a href="datenschutz-zela-2027.html">Datenschutzerklärung Zela 2027</a>.',
   'Which data we process for Zela 2027, who receives it and how long we keep it is set out in the <a href="datenschutz-zela-2027.html">Zela 2027 privacy policy</a>.'),
 ]),
}
reg("Welche Daten wir beim Zela 2027 verarbeiten, wer sie bekommt und wie lange wir sie speichern, steht in der",
    "Which data we process for Zela 2027, who receives it and how long we keep it is set out in the")
FAQ_ALLE = t("Alle Fragen im FAQ", "All questions in the FAQ")
for _titel, _liste in ANGEBOT_FAQ.values():
    reg(*_titel)
    for _q, _qe, _a, _ae in _liste: reg(_q, _qe); reg(_a, _ae)

def angebot_faq(pg):
    """kleines FAQ am Ende einer Angebotsseite: 5 Fragen und Link zum ganzen FAQ"""
    titel, liste = ANGEBOT_FAQ[pg]
    fragen = "\n".join(f"      <kjg-frage><span>{q}</span>{a if a.startswith('<') else f'<p>{a}</p>'}</kjg-frage>" for q, qe, a, ae in liste)   # Antwort mit eigenem HTML (z. B. Preistabelle) wird nicht in <p> gepackt
    return f'''<section class="faq faq-klein" id="faq-angebot" aria-label="{titel[0]}">
  <div class="faq-wrap">
    <h2>{titel[0]}</h2>
    <div class="faq-list">
{fragen}
    </div>
    <a class="faq-more" href="faq.html"><img class="right" src="icons/pfeil-rechts.svg" width="22" height="12" alt=""><span>{FAQ_ALLE}</span></a>
  </div>
</section>'''
