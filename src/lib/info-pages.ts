/** Original text pages. Plain data so the build can write the same text into each page's static HTML. */
export type Section = { h: string; p: string[] };
export type InfoPage = { links?: { to: string; label: string; note: string }[]; label: string; heading: string; title: string; description: string; intro: string; sections: Section[] };

const note = 'This is general guidance. Every car is different, so follow your owner’s manual first, and ask a qualified mechanic to look at anything you are unsure about.';

export const guides: Record<string, InfoPage> = {
  '/guides/how-often-to-service-your-car': {
    label: 'How often to service your car',
    heading: 'How often should you service your car?',
    title: 'How Often Should You Service Your Car? | Toli Motors Guides',
    description: 'A plain-language guide to car service intervals in Indian conditions: what the manual says, what dust, heat and stop-go traffic change, and what a service usually covers.',
    intro: 'Most owners ask the same question: how long can I go before the next service? The honest answer depends on your car, how you drive and where you drive.',
    sections: [
      { h: 'Start with the owner’s manual', p: [
        'Every manufacturer publishes a service schedule, usually as a distance (for example, every 10,000 km) and a time limit (for example, every 12 months), whichever comes first. The time limit matters even if you drive very little, because engine oil and brake fluid age even when the car is parked.',
        'The schedule is written for a typical mix of driving. It is the best starting point, and it is also what your warranty paperwork refers to.'] },
      { h: 'When to service earlier than the schedule', p: [
        'Manuals describe “severe use”, and much everyday driving in India fits it: dusty roads, frequent short trips, long idling in traffic, heavy loads, towing and very hot weather. These conditions wear oil, filters and brakes faster.',
        'If most of your driving is stop-go city traffic or dusty roads, ask for the severe-use schedule, or check the air filter and oil sooner than the book says.'] },
      { h: 'What a regular service usually covers', p: [
        'A routine service normally includes changing the engine oil and oil filter, checking and topping up fluids (coolant, brake fluid, power steering where fitted, washer fluid), inspecting the air filter, and looking over brakes, tyres, belts, lights and the battery.',
        'Some items come on a longer cycle, such as the cabin filter, spark plugs, gearbox oil and coolant. A good workshop explains which are due now and which can wait, and shows you the old parts if you ask.'] },
      { h: 'Signs you should not wait for the next service', p: [
        'Book a visit sooner if you notice a warning light, a new noise, a pull to one side under braking, a longer stopping distance, white or blue smoke, a burning smell, or oil or coolant marks where you park. Small problems are cheaper to fix early.'] },
      { h: 'Keep a simple record', p: [
        'Write down the date, the odometer reading and the work done after each visit. A clear service history helps you plan the next visit and makes the car easier to sell later. ' + note] },
    ],
  },
  '/guides/dashboard-warning-lights': {
    label: 'Dashboard warning lights',
    heading: 'What your dashboard warning lights mean',
    title: 'Dashboard Warning Lights Explained | Toli Motors Guides',
    description: 'Learn how to read the colours of dashboard warning lights and what common symbols such as oil pressure, battery, engine and brake lights are telling you.',
    intro: 'Warning lights are your car’s way of asking for attention. Knowing the colour code helps you decide whether to stop now or book a visit.',
    sections: [
      { h: 'Read the colour first', p: [
        'Most cars follow a simple pattern. Red means a serious problem or a safety issue: stop in a safe place as soon as you can. Amber or yellow means something needs attention soon. Green or blue usually just tells you a feature is on, such as the headlights or cruise control.',
        'Check the symbols in your owner’s manual, because the shapes vary slightly between brands.'] },
      { h: 'Lights that mean stop safely', p: [
        'The oil pressure light (an oil can) means the engine may not be getting enough lubrication; running the engine like this can cause serious damage. The engine temperature light (a thermometer in waves) means the engine is overheating. The brake warning light can mean low brake fluid or a fault in the system.',
        'If one of these comes on while driving, pull over safely, switch off the engine and do not keep driving. Do not open a hot radiator cap.'] },
      { h: 'Lights that mean book a check soon', p: [
        'The check-engine light (an engine outline) can have many causes, from a loose fuel cap to a sensor or ignition fault. If it stays steady and the car drives normally, arrange a diagnostic scan soon. If it flashes, reduce speed and have the car checked promptly.',
        'The ABS light means the anti-lock function may be off while normal braking still works. The tyre pressure light means one or more tyres are low. The battery or charging light means the car may not be charging properly and could stop once the battery runs down.'] },
      { h: 'What a diagnostic scan does', p: [
        'Modern cars store fault codes. A scan reads these codes and points the mechanic to the area to inspect. The code is a clue, not a final answer, so a proper check still follows.'] },
      { h: 'Do not ignore a light that comes and goes', p: [
        'An intermittent light is still a message. Note when it appears (cold start, bumps, rain, long drives) and tell your mechanic, as this helps find the cause. ' + note] },
    ],
  },
  '/guides/car-battery-care': {
    label: 'Car battery care',
    heading: 'Car battery care and warning signs',
    title: 'Car Battery Care and Warning Signs | Toli Motors Guides',
    description: 'How a car battery works, what shortens its life in hot weather, the early warning signs of a weak battery and simple habits that help it last.',
    intro: 'A weak battery is one of the most common reasons a car will not start. A few habits and early checks can save you a breakdown.',
    sections: [
      { h: 'What the battery actually does', p: [
        'The battery supplies the burst of power that turns the starter motor, and it steadies the electrical system while the engine runs. Once the engine is running, the alternator recharges the battery and powers the car.'] },
      { h: 'Early warning signs', p: [
        'Slow or laboured cranking, dim headlights at idle, a clicking sound instead of a start, a battery or charging warning light, electrical features resetting, and a battery that is swollen or has corroded terminals are all signs to get it tested.',
        'Batteries often last several years, but heat, short trips and heavy electrical loads can shorten that. A battery that is a few years old and struggling is better tested than guessed about.'] },
      { h: 'What shortens battery life', p: [
        'Heat speeds up internal wear. Short trips never let the alternator fully recharge the battery. Leaving lights or the audio system on with the engine off drains it, and a car that sits unused for weeks can lose charge. Loose battery clamps and heavy vibration also cause damage.'] },
      { h: 'Simple care at home', p: [
        'Keep the top of the battery clean and dry, and make sure the terminals are tight and free from white or green crust. Turn off lights and accessories before switching the engine off. If the car sits for a long time, start it and drive it for a reasonable distance now and then.'] },
      { h: 'Test before you replace', p: [
        'A weak battery and a faulty alternator can look alike. A workshop can check battery health and the charging system before you buy anything. If replacement is needed, ask for the correct size and rating for your car and check the warranty terms. ' + note] },
    ],
  },
  '/guides/summer-heat-car-care': {
    label: 'Summer heat car care',
    heading: 'Caring for your car in summer heat',
    title: 'Summer Heat Car Care Tips | Toli Motors Guides',
    description: 'Practical checks for hot weather: coolant, tyre pressure, battery, air conditioning, engine oil and how to park and drive to reduce heat stress on your car.',
    intro: 'Long hot spells are hard on cars. A short set of checks before the hottest months can prevent the most common heat-related breakdowns.',
    sections: [
      { h: 'Coolant and the cooling system', p: [
        'The cooling system keeps the engine at a safe temperature. Check the coolant level in the reservoir when the engine is cold, and look for leaks, cracked hoses and a radiator blocked by dust or insects. Use the coolant type your manual specifies, and never open the radiator cap on a hot engine.'] },
      { h: 'Tyre pressure', p: [
        'Heat raises the air pressure inside tyres. Check pressures when the tyres are cold, using the values on the label in the door frame or in the manual. Look for cracks, bulges and uneven wear. Under-inflated tyres run hotter and are more likely to fail on a long hot drive.'] },
      { h: 'The battery', p: [
        'Heat shortens battery life and can reveal a weakness that cold mornings would not. If your battery is several years old, have it tested before the hottest period.'] },
      { h: 'Air conditioning', p: [
        'If the AC is cooling poorly, the cause can be as simple as a clogged cabin filter or as involved as low refrigerant or a failing compressor. Weak airflow, odd smells or noises are worth having checked. Running the AC regularly keeps the system lubricated.'] },
      { h: 'Habits that help', p: [
        'Park in shade or use a windscreen sunshade. On a very hot day, open the doors briefly to let hot air out before turning on the AC. Keep the engine oil on schedule, since hot engines stress old oil. Watch the temperature gauge in slow traffic, and if it climbs, switch off the AC and pull over safely. ' + note] },
    ],
  },
  '/guides/tyre-care-basics': {
    label: 'Tyre care basics',
    heading: 'Tyre care basics: pressure, wear and rotation',
    title: 'Tyre Care Basics | Toli Motors Guides',
    description: 'How to check tyre pressure and tread, what uneven wear tells you, when to rotate or balance tyres and when it is time to replace them.',
    intro: 'Tyres are the only part of the car that touches the road. Looking after them improves safety, comfort and fuel use.',
    sections: [
      { h: 'Check the pressure monthly', p: [
        'Correct pressure is printed on a label in the door frame or in the manual, and it can differ for a lightly loaded and a fully loaded car. Check when the tyres are cold, and include the spare. Both low and high pressure wear tyres faster and affect grip.'] },
      { h: 'Look at the tread and sidewalls', p: [
        'Tyres have small wear indicators in the grooves. When the tread is level with them, the tyre is due for replacement. Also look for cuts, bulges, cracks and objects stuck in the rubber. Tyres also age with time, so an old tyre with plenty of tread can still be unsafe.'] },
      { h: 'What uneven wear tells you', p: [
        'Wear on both edges usually points to low pressure, and wear in the centre to over-inflation. Wear on one edge suggests an alignment problem. Patchy or scalloped wear can mean worn suspension parts or unbalanced wheels.'] },
      { h: 'Rotation, balancing and alignment', p: [
        'Rotating tyres at the intervals in your manual helps them wear evenly. Wheel balancing fixes vibration at speed. Alignment corrects a car that pulls to one side or a steering wheel that sits crooked. Hitting a deep pothole or a kerb is a good reason to have alignment checked.'] },
      { h: 'Buying new tyres', p: [
        'Choose the size shown in your manual and a speed and load rating that match it. Replace tyres in pairs at least, and have them fitted and balanced properly. ' + note] },
    ],
  },
  '/guides/brake-care-and-warning-signs': {
    label: 'Brake care and warning signs',
    heading: 'Brake care and warning signs',
    title: 'Brake Care and Warning Signs | Toli Motors Guides',
    description: 'How brakes wear, the sounds and sensations that say they need attention, what brake fluid does and why a brake check should not be postponed.',
    intro: 'Brakes are a wear item, and they usually give warnings before they fail. Learning those warnings keeps you and others safe.',
    sections: [
      { h: 'How brakes wear', p: [
        'Most cars use disc brakes at the front and discs or drums at the rear. Pads or shoes press against the disc or drum and wear down over time. Heavy city traffic, hills and loaded driving wear them faster.'] },
      { h: 'Warning signs', p: [
        'A high-pitched squeal when braking can be a wear indicator. A deep grinding noise means the friction material may be gone and metal is rubbing, which damages discs quickly. A soft or sinking pedal, a longer stopping distance, a pull to one side, a vibrating pedal or steering wheel, and a brake warning light all need attention.'] },
      { h: 'Brake fluid', p: [
        'Brake fluid absorbs moisture over time, which lowers its boiling point and can corrode parts. Manufacturers give a replacement interval in the manual. A low fluid level can mean worn pads or a leak, so it should be looked at rather than just topped up.'] },
      { h: 'Driving habits that help', p: [
        'Keep a safe following distance, brake smoothly and early, and on long downhill stretches use a lower gear so the engine helps slow the car. Avoid carrying unnecessary weight.'] },
      { h: 'The handbrake and parking brake', p: [
        'The parking brake works separately from the main brakes and is easy to forget. Use it regularly, and if the lever travels much further than it used to, or the car rolls on a slope even when it is applied, ask for it to be adjusted. A seized cable can also leave a brake dragging, which causes heat and a burning smell.'] },
      { h: 'Do not postpone a brake check', p: [
        'Brake problems rarely fix themselves, and delay can turn a pad change into a disc and caliper repair. If something feels or sounds wrong, have the brakes inspected soon. ' + note] },
    ],
  },
};


export const infoPages: Record<string, InfoPage> = {
  '/services': {
    label: 'Workshop Services',
    heading: 'Workshop services at Toli Motors',
    title: 'Car Workshop Services in Anantapur | Toli Motors',
    description: 'What Toli Motors can help with in Anantapur: servicing and repairs, spare parts, Amaron battery work, detailing, inspection, installation, pickup and drop, and maintenance plans.',
    intro: 'Toli Motors is a multi-brand car workshop at Ram Nagar, Kovur Nagar, opposite DMart, Anantapur. Below is what you can ask us about, and how to prepare so the conversation is quick. Availability, scope and price are always confirmed with the workshop before work starts.',
    sections: [
      { h: 'Servicing, diagnostics and repairs', p: [
        'Bring or describe your car, the distance it has run, and anything unusual you have noticed, such as a noise, a warning light or a change in how it drives. Our team can discuss what a routine service or a repair would involve. For a better idea of intervals, see our guide on how often to service your car.'] },
      { h: 'Spare parts and installation', p: [
        'If a part needs replacing, ask about options and fitment for your model. If you have a part or accessory you would like fitted, share the item details first so scope and availability can be confirmed.'] },
      { h: 'Battery services', p: [
        'We offer Amaron battery services: health check, repair, replacement and maintenance. Tell us the car model and describe the problem, such as slow starting or a warning light. Warranty terms depend on the manufacturer and are confirmed when you book.'] },
      { h: 'Detailing and inspection', p: [
        'Ask about exterior polishing and interior detailing, and describe the areas you want treated. If you want a view of your car’s condition, ask about an inspection and which checks are relevant to your concern.'] },
      { h: 'Pickup, drop and maintenance plans', p: [
        'If getting the car to the workshop is difficult, ask about doorstep pickup and drop, including coverage and any charges. If you prefer planned, ongoing care, ask about annual maintenance plans and what they include.'] },
      { h: 'Brands we work on', p: [
        'We are a multi-brand workshop. Brands include Maruti Suzuki, Hyundai, Tata, Toyota, Mahindra, Kia, Honda, MG, Renault, Nissan, Volkswagen, Skoda, Ford, Jeep, Isuzu, Volvo, Audi, BMW and Mercedes-Benz. If your make is not listed, ask us. We are an independent workshop and not affiliated with any manufacturer.'] },
      { h: 'How to reach us', p: [
        'The workshop is open Monday to Saturday, 9:00 AM to 8:00 PM, and closed on Sunday. Call +91-8074946335, write on WhatsApp at +91-9908303888, email tolimotorsatp@gmail.com, or use the service request form on this website.'] },
    ],
  },
  '/faq': {
    label: 'FAQ',
    heading: 'Frequently asked questions',
    title: 'Car Service FAQ | Toli Motors Anantapur',
    description: 'Answers to common questions about booking a car service in Anantapur, estimates, brands, hours, battery work, pickup and what to prepare before a visit.',
    intro: 'Quick answers to questions we expect from car owners. If yours is not here, call or message us.',
    sections: [
      { h: 'How do I book a service?', p: [
        'Use the service request form on this website, call +91-8074946335 or message us on WhatsApp at +91-9908303888. The form prepares a WhatsApp message that you review and send yourself. Sending it is a request, and the appointment is confirmed by the workshop.'] },
      { h: 'Will I get an estimate before work begins?', p: [
        'Quotes given by phone, WhatsApp or the website are estimates and can change once the car is inspected. Final charges are confirmed with you before work begins wherever reasonably possible. See our Terms and Conditions for details.'] },
      { h: 'Which car brands do you work on?', p: [
        'We are a multi-brand workshop, including Maruti Suzuki, Hyundai, Tata, Toyota, Mahindra, Kia, Honda and many others. Ask us about your specific model.'] },
      { h: 'What are your opening hours and where are you?', p: [
        'Monday to Saturday, 9:00 AM to 8:00 PM, closed on Sunday. The workshop is at 6-2-806, Ram Nagar, Kovur Nagar, opposite DMart, Anantapur, Andhra Pradesh 515004.'] },
      { h: 'Do you offer pickup and drop?', p: [
        'You can ask about doorstep pickup and drop. Coverage, availability and any charges are confirmed with the team before arrangements are made.'] },
      { h: 'What should I tell you when I enquire?', p: [
        'Your car make, model and year, the distance it has run, what you want done or what problem you notice, and when it started. Photos of a warning light or a leak can help.'] },
      { h: 'Can you help with battery problems?', p: [
        'Yes, we provide Amaron battery services, including health checks, repair, replacement and maintenance. Tell us the car model and symptoms. Our guide on car battery care explains the common warning signs.'] },
      { h: 'Is my information kept private?', p: [
        'We only use the details you give to respond to your enquiry. See our Privacy Policy and Cookie Policy for details, including your advertising choices.'] },
    ],
  },
  '/guides': {
    label: 'Car Care Guides',
    heading: 'Car care guides',
    links: Object.entries(guides).map(([to, g]) => ({ to, label: g.heading, note: g.description })),
    title: 'Car Care Guides and Maintenance Tips | Toli Motors',
    description: 'Plain-language car care guides from Toli Motors: service intervals, warning lights, batteries, summer heat, tyres and brakes.',
    intro: 'Short, practical guides to help you understand your car and decide when to book a visit. They are written as general guidance and do not replace your owner’s manual or a proper inspection.',
    sections: [
      { h: 'About these guides', p: ['Each guide explains the basics in everyday language, lists the warning signs worth acting on, and points you back to the owner’s manual. For advice about your own car, contact the workshop.'] },
    ],
  },
  ...guides,
};
