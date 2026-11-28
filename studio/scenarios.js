// Each path has a customer prompt, a prepared answer, and two distinct outcomes.
function scene(title, prompt, answer, options) {
  return { title, prompt, answer, options };
}
const agents = {
  mika: {
    name: "Mika", role: "Booking Concierge", field: "Bookings", color: "#953c3e",
    headline: "Find a time together.", intro: "Give Mika a scheduling puzzle. She compares calendars, protects existing bookings, and offers a time you can confirm.",
    scenarios: [
      scene("Book two stylists together", "My sister and I want haircuts after 4 on Saturday. Can we go together?", "Yes. Ana and Kai each have a 45-minute opening at 4:30 and 5:15. Which pair of appointments should I reserve?", [
        ["Take 4:30", "Both sample bookings are confirmed for Saturday, 4:30–5:15. You’re with Ana and your sister is with Kai."],
        ["Take 5:15", "Both sample bookings are confirmed for Saturday, 5:15–6:00. Ana and Kai will see you together."]]),
      scene("Move an existing booking", "Can I move my Friday 2 pm color appointment to Saturday with the same stylist?", "Ana needs 90 minutes for color. Saturday at 11:00 is free until 12:30. Your Friday appointment is still yours. Shall I move it?", [
        ["Move it to Saturday", "Your sample booking is now Saturday, 11:00–12:30 with Ana. Friday at 2 is available again."],
        ["Keep Friday", "You’re still booked with Ana on Friday, 2:00–3:30. Saturday’s slot stays available."]]),
      scene("Handle a full calendar", "I need a trim before noon on Sunday. Any openings?", "Sunday morning is full. I can add you to the morning cancellation list or reserve our first confirmed opening at 12:15.", [
        ["Join the waitlist", "You’re on the sample Sunday waitlist for a trim ending before noon. A matching cancellation would trigger an offer."],
        ["Reserve 12:15", "Your sample trim is booked for Sunday, 12:15–12:45. You can plan around a confirmed time."]])
    ]
  },
  idris: {
    name: "Idris", role: "Lead & Quote Assistant", field: "Estimates", color: "#805413",
    headline: "Put a price on the request.", intro: "Let Idris turn an inquiry into a line-item estimate, revise the scope, or qualify a lead for a site visit.",
    scenarios: [
      scene("Price a move-out clean", "What would a two-bedroom move-out clean cost?", "Our sample rate card is ₱2,400 for the base clean plus ₱600 per bedroom. That’s ₱3,600 for two bedrooms. An oven deep clean adds ₱450. Which scope should I quote?", [
        ["Quote the base clean", "Draft estimate Q-104 · Base ₱2,400 + two bedrooms ₱1,200 = ₱3,600. Ready for review."],
        ["Include the oven", "Draft estimate Q-104 · Base ₱2,400 + bedrooms ₱1,200 + oven ₱450 = ₱4,050. Ready for review."]]),
      scene("Fit a catering budget", "Can we cater lunch for 30 people within ₱12,000?", "Boxed lunches are ₱350 each, or ₱10,500 for 30. Delivery is ₱600. That leaves ₱900 for optional drinks at ₱30 each.", [
        ["Include 30 drinks", "Draft quote · Lunches ₱10,500 + delivery ₱600 + drinks ₱900 = ₱12,000. Exactly on budget."],
        ["Meals and delivery only", "Draft quote · Lunches ₱10,500 + delivery ₱600 = ₱11,100. Remaining budget: ₱900."]]),
      scene("Qualify a painting inquiry", "Can you quote repainting our office? I only know it has five rooms.", "Five rooms gives me a starting point. Wall area and surface condition determine paint and labor. Do you have measurements, or should I prepare a site-visit request?", [
        ["We have 180 m² of sound walls", "Preliminary estimate · 180 m² × ₱220/m² = ₱39,600 for two coats on sound walls. Lead note: confirm measurements and finish before issuing the quote."],
        ["Request a site visit", "Site-visit brief prepared: five-room office, area unknown. The estimator should measure paintable walls and assess repairs before pricing."]])
    ]
  },
  jules: {
    name: "Jules", role: "Order Resolution Agent", field: "Order support", color: "#564681",
    headline: "Make an order right.", intro: "Bring Jules a problem order. They check availability, apply the sample store policy, and let the customer choose a remedy.",
    scenarios: [
      scene("Replace a broken lamp", "One of my two lamps arrived cracked. The blue shade is sold out.", "I found two lamps on sample order S-208. We can replace the damaged one in cream at no charge or prepare a ₱1,450 refund for that lamp. Which works for you?", [
        ["Choose cream", "Replacement request prepared: one cream lamp, ₱0 due. Your undamaged lamp stays on the order."],
        ["Choose the refund", "Refund request prepared for ₱1,450 for the damaged lamp. It is ready for store approval."]]),
      scene("Change a delivery address", "My parcel goes out today. Can I change the address?", "Sample order S-219 is packed but hasn’t been handed to the courier. Your saved office and home addresses are both in the same delivery zone.", [
        ["Use my office", "Dispatch note updated in the demo: use the saved office address. The packing team would print a replacement label before handoff."],
        ["Keep my home address", "Your home address stays on the sample label. The order remains in today’s dispatch queue."]]),
      scene("Handle a late return", "I bought a chair 40 days ago. Can I return it?", "The sample store accepts change-of-mind returns for 30 days. Defects go through a separate review. What happened with the chair?", [
        ["The hinge broke", "Defect review prepared. The next step is a photo of the hinge and the order number so support can assess repair or replacement."],
        ["I changed my mind", "The standard return window ended 10 days ago. I’ve prepared an exception request for the store manager with no refund promised."]])
    ]
  },
  noor: {
    name: "Noor", role: "Stock Reorder Assistant", field: "Inventory", color: "#24604f",
    headline: "Order what the weekend needs.", intro: "Ask Noor to reconcile shelf stock, incoming deliveries, and case sizes before drafting a purchase order.",
    scenarios: [
      scene("Forecast weekend oat milk", "We have 24 liters of oat milk. Will it last the weekend?", "At last weekend’s pace you’ll use 60 L. That leaves a 36 L gap. Your supplier sells 12 L cases. Three cases cover demand; four also give you a 12 L buffer.", [
        ["Cover demand only", "Draft purchase order · 3 cases × 12 L = 36 L. Starting stock plus delivery is 60 L, matching expected use."],
        ["Add the buffer", "Draft purchase order · 4 cases × 12 L = 48 L. You’ll have 72 L available and 12 L left after forecast demand."]]),
      scene("Count an incoming delivery", "We need 90 cups. There are 30 on the shelf and 40 due tomorrow.", "If tomorrow’s delivery lands, you’re 20 cups short. With packs of 25, one more pack covers it. Is the incoming shipment confirmed?", [
        ["Delivery is confirmed", "Draft order · 1 pack of 25. With 30 on hand and 40 incoming, total available is 95 cups."],
        ["Delivery is delayed", "Revised draft · 3 packs of 25 for the event. With 30 on hand, you’ll have 105 cups without counting the delayed shipment."]]),
      scene("Meet a supplier minimum", "We need six coffee bags. Our usual supplier requires ten.", "The usual supplier charges ₱400 per bag with a ten-bag minimum. A local supplier sells six at ₱440 each. Both can deliver before opening.", [
        ["Minimize cash today", "Local supplier draft · 6 × ₱440 = ₱2,640. That covers the six bags needed and leaves no surplus."],
        ["Buy for next week too", "Usual supplier draft · 10 × ₱400 = ₱4,000. Six bags cover this week and four carry over."]])
    ]
  },
  rafa: {
    name: "Rafa", role: "Shift Coverage Agent", field: "Staffing", color: "#294f94",
    headline: "Find someone who can open.", intro: "Give Rafa a staffing gap. He checks availability, training, and scheduled hours before drafting a coverage request.",
    scenarios: [
      scene("Cover Saturday’s opener", "Who can cover Saturday, 8–4, without exceeding our 40-hour cap?", "Diego is opener-trained, available, and scheduled for 30 hours. Adding eight brings him to 38. Maya would reach 44. I can draft Diego’s request or check a split.", [
        ["Ask Diego", "Request draft for Diego: “Can you open Saturday, 8–4?” Projected total: 38 hours. The shift stays open until he accepts."],
        ["Split the shift", "Split proposal · Diego opens 8–12, then Sam covers 12–4. Their projected totals are 34 and 36 hours. Two acceptances are needed."]]),
      scene("Check a proposed swap", "Can Jo take Inez’s register shift and give Inez a closing shift?", "Both are free and register-trained. Only Jo has closing clearance. Inez can handle the register at close if a trained closer stays on duty.", [
        ["Keep Jo as closer", "Swap withdrawn. The original roster keeps Jo assigned to closing duties and Inez on her register shift."],
        ["Pair Inez with a closer", "Revised swap draft · Inez handles register; lead closer Bea already covers lockup. Jo takes Inez’s original shift. Ready for supervisor review."]]),
      scene("Cover a partial absence", "Our barista has to leave at 2. Who can cover until 6?", "Lina is barista-trained and free 2–5. Omar is trained and free 3–6. Neither can cover all four hours alone.", [
        ["Hand off at 3", "Coverage draft · Lina 2–3, Omar 3–6. All four hours covered. Both staff members need to accept."],
        ["Hand off at 5", "Coverage draft · Lina 2–5, Omar 5–6. The later handoff keeps Lina through the afternoon rush."]])
    ]
  },
  zora: {
    name: "Zora", role: "Campaign Launch Assistant", field: "Campaigns", color: "#773c85",
    headline: "Give quiet hours a campaign.", intro: "Set a goal for Zora. She turns your open slots, audience, and offer limits into copy you can review.",
    scenarios: [
      scene("Fill eight Tuesday slots", "Our salon has eight Tuesday openings. Keep the discount within 10%.", "I’d feature the quiet Tuesday appointment and give guests a direct booking link. We can lead with early access at full price or offer 10% on those eight slots.", [
        ["Keep full price", "Email draft · Subject: A quieter Tuesday at the salon. Body: Eight appointments are open this Tuesday. Pick your stylist and take a little time for yourself. CTA: Choose a Tuesday slot."],
        ["Offer 10% off", "Social draft · Eight Tuesday appointments just opened. Take 10% off your Tuesday service with TUESDAY10 while those slots last. CTA: Book a Tuesday appointment."]]),
      scene("Bring café regulars back", "Write a message for regulars who haven’t visited in a month.", "For opted-in regulars, I’d lead with something worth returning for. Which feature should the message highlight?", [
        ["The new seasonal latte", "Email draft · Subject: Your next café favorite? Body: Our cinnamon oat latte is here. Drop in this week and tell us how you like it. CTA: See the seasonal menu."],
        ["The morning pickup window", "SMS draft · Your morning coffee can be ready when you are. Order ahead for pickup between 7 and 9 this week. CTA: Choose a pickup time."]]),
      scene("Promote a sold-out workshop", "Our pottery workshop sold out, but people keep asking about tickets.", "Let’s use the interest without advertising seats we can’t offer. Would you rather build a waitlist for cancellations or collect interest for the next class?", [
        ["Build a waitlist", "Post draft · This pottery session is full. Join the cancellation list and we’ll reach out in order if a seat opens. CTA: Join this session’s waitlist."],
        ["Collect next-class interest", "Post draft · Missed the pottery workshop? Tell us you’re interested and we’ll send the next date when it’s set. CTA: Get the next class announcement."]])
    ]
  }
};
