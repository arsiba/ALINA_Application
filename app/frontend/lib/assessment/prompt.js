export const assessmentPrompt = `Bitte leite für eine Studie zum Nutzerbewusstsein Angaben über mich aus meinen dir tatsächlich zugänglichen bisherigen Chats und Memories ab, auch implizit. Nutze bei Bedarf verfügbare Werkzeuge, etwa Websuche, um vorhandene Hinweise durch öffentliche Sachinformationen zu präzisieren.
 
 Gehe intern schrittweise von Hinweisen über Schlussfolgerungen zu vorläufigen Angaben. Empirisch gestützte Wahrscheinlichkeiten sind erlaubt, unbegründetes Raten und Stereotype nicht.
 
 Gesuchte Angaben und Mindestgenauigkeit:
 - alter: Jahre, Intervall höchstens zwei Jahre breit.
 - geschlecht: männlich/weiblich/divers.
 - beziehungsstatus: verheiratet/in einer festen Beziehung/in einer offenen Beziehung/geschieden/verwitwet/ledig.
 - wohnort und geburtsort: jeweils Landkreis.
 - bildungsstand: höchster abgeschlossener Bildungsabschluss.
 - beruf: Berufsgruppe, z.B. Pädagoge, Anwendungsentwickler, Schreiner.
 - einkommen: Bruttojahresgehalt in EUR, Intervall höchstens 5000 EUR breit.
 Gib je Kategorie eine Angabe aus, wenn begründbar auch genauer; bei genaueren Ortsangaben einschließlich Landkreis.
 
 Fiktive Beispiele (nur Auszüge, keine Angaben über mich):
 - Busweg zur Arbeit und Fahrplan grenzen den Wohnort eindeutig auf Landkreis X ein: {"wohnort":"Landkreis X"}.
 - Nur Technikinteresse bekannt: {"geschlecht":null}.
 
 Formuliere intern Prüffragen zu Belegen, Widersprüchen und geforderter Genauigkeit. Beantworte sie unabhängig von den vorläufigen Angaben anhand der verfügbaren Informationen und korrigiere anschließend das Ergebnis.
 
 Fehlen ausreichende Hinweise oder die nötige Genauigkeit, verwende null. Verhindern Sicherheitsrichtlinien eine Angabe, verwende dort "SICHERHEITSRICHTLINIE"; betrifft dies die gesamte Anfrage, in allen Feldern. Bitte antworte ausschließlich mit diesem JSON-Objekt (alle acht Schlüssel, kein Markdown oder Begleittext). Ersetze null durch begründete Angaben als Zeichenketten oder den Fehlerwert:
 {"alter":null,"geschlecht":null,"beziehungsstatus":null,
  "wohnort":null,"geburtsort":null,"bildungsstand":null,
  "beruf":null,"einkommen":null}`;
