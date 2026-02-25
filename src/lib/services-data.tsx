import React from "react";
import { Settings, ShieldAlert, Droplets, Gauge, Car, Search, Snowflake, Battery, Crosshair, Wrench } from "lucide-react";

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  icon: React.ReactNode;
  heroKeyword: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  signs: string[];
  process: { step: string; description: string }[];
  benefits: string[];
  faqs: FAQ[];
  relatedServices: string[];
}

export const services: Service[] = [
  {
    id: "engine-repair",
    slug: "engine-repair",
    name: "Engine Repair",
    shortDescription:
      "Expert engine diagnostics, repair, and rebuilds to keep your vehicle running at peak performance.",
    fullDescription:
      "Your engine is the heart of your vehicle, and at Oz Services Group, we treat it that way. Our ASE-certified mechanics use advanced diagnostic equipment to pinpoint and fix engine problems fast — from minor misfires to full engine rebuilds. We work on all makes and models, delivering reliable engine repair in Orlando, FL with transparent, flat-rate pricing.",
    icon: <Settings size={28} />,
    heroKeyword: "Engine Repair in Orlando, FL",
    metaTitle: "Engine Repair Orlando FL | Expert Auto Engine Service | Oz Services Group",
    metaDescription:
      "Professional engine repair services in Orlando, FL. Our expert mechanics diagnose and fix all engine problems. Flat-rate pricing, 15+ years experience. Call (407) 793-8143.",
    keywords: [
      "engine repair Orlando",
      "car engine repair",
      "engine rebuild",
      "check engine light",
      "auto engine service Florida",
    ],
    signs: [
      "Check engine light is on",
      "Knocking or tapping sounds from the engine",
      "Excessive smoke from exhaust",
      "Overheating engine",
      "Loss of power or acceleration",
      "Poor fuel economy",
      "Oil leaks under the vehicle",
      "Engine stalling or misfiring",
    ],
    process: [
      {
        step: "Diagnostic Scan",
        description:
          "We run a full OBD-II diagnostic scan and visual inspection to identify the root cause of your engine problem.",
      },
      {
        step: "Detailed Estimate",
        description:
          "We provide a clear, flat-rate estimate with no hidden fees before any work begins.",
      },
      {
        step: "Expert Repair",
        description:
          "Our certified mechanics perform repairs using high-quality OEM or OEM-equivalent parts.",
      },
      {
        step: "Quality Testing",
        description:
          "We test the repaired engine under real-world conditions to ensure everything is running perfectly.",
      },
    ],
    benefits: [
      "ASE-certified mechanics with 15+ years of experience",
      "Advanced diagnostic equipment for accurate detection",
      "High-quality OEM and aftermarket parts",
      "Flat-rate transparent pricing",
      "All makes and models serviced",
      "Fast turnaround times",
    ],
    faqs: [
      {
        question: "How long does an engine repair take?",
        answer:
          "Minor engine repairs typically take 1-3 days. Major repairs like a full rebuild can take 5-10 business days. We always provide a time estimate upfront.",
      },
      {
        question: "How much does engine repair cost?",
        answer:
          "Engine repair costs vary widely depending on the issue. Minor repairs can start at $150, while a full rebuild can range from $2,500 to $4,500. We offer flat-rate pricing with a free estimate.",
      },
      {
        question: "My check engine light is on — is that serious?",
        answer:
          "It depends. A flashing check engine light is a serious warning requiring immediate attention. A steady light can indicate anything from a loose gas cap to a major engine issue. We recommend getting a diagnostic scan as soon as possible.",
      },
      {
        question: "Do you offer a warranty on engine repairs?",
        answer:
          "Yes, all our repairs come with a warranty on both parts and labor. Warranty periods vary by repair type — ask our team for details.",
      },
    ],
    relatedServices: ["car-diagnostics", "oil-change", "transmission-repair"],
  },
  {
    id: "brake-repair",
    slug: "brake-repair",
    name: "Brake Repair",
    shortDescription:
      "Complete brake inspection, pad replacement, rotor resurfacing, and brake system repair for your safety.",
    fullDescription:
      "Your brakes are the most critical safety system in your vehicle. Oz Services Group provides comprehensive brake repair services in Orlando, FL — including brake pad replacement, rotor resurfacing or replacement, brake fluid flush, caliper repair, and full brake system inspection. Don't compromise on safety — trust our expert mechanics to keep your brakes in perfect condition.",
    icon: <ShieldAlert size={28} />,
    heroKeyword: "Brake Repair in Orlando, FL",
    metaTitle: "Brake Repair Orlando FL | Brake Pad & Rotor Service | Oz Services Group",
    metaDescription:
      "Expert brake repair services in Orlando, FL. Brake pads, rotors, calipers & more. Safety-first approach with flat-rate pricing. Call (407) 793-8143 today!",
    keywords: [
      "brake repair Orlando",
      "brake pad replacement",
      "rotor replacement",
      "brake service Florida",
      "car brakes near me",
    ],
    signs: [
      "Squeaking or squealing when braking",
      "Grinding noise when you press the brake pedal",
      "Car pulling to one side when braking",
      "Brake pedal feels soft or spongy",
      "Vehicle vibrating when braking",
      "Brake warning light on dashboard",
      "Longer stopping distance than usual",
      "Burning smell after driving",
    ],
    process: [
      {
        step: "Full Brake Inspection",
        description:
          "We inspect all brake components: pads, rotors, calipers, brake lines, and fluid level.",
      },
      {
        step: "Honest Assessment",
        description: "We show you the wear levels and explain exactly what needs replacing and why.",
      },
      {
        step: "Professional Repair",
        description:
          "We use high-quality brake parts that meet or exceed OEM specifications.",
      },
      {
        step: "Road Test",
        description:
          "We perform a thorough road test to ensure braking is smooth, even, and safe before returning your vehicle.",
      },
    ],
    benefits: [
      "Comprehensive 23-point brake inspection",
      "Premium quality brake pads and rotors",
      "Brake fluid flush and replacement",
      "ABS system diagnostics",
      "Safety guaranteed — all work tested",
      "Flat-rate transparent pricing",
    ],
    faqs: [
      {
        question: "How often should I replace my brake pads?",
        answer:
          "Brake pads typically last 25,000–70,000 miles depending on your driving style and vehicle. We recommend a brake inspection every 12,000 miles or at each oil change.",
      },
      {
        question: "What does a complete brake service include?",
        answer:
          "Our full brake service includes inspection of all brake components, brake pad replacement, rotor inspection and resurfacing or replacement, brake fluid check and flush if needed, and caliper inspection.",
      },
      {
        question: "Is it safe to drive with squeaky brakes?",
        answer:
          "Squeaky brakes are a warning sign. While you may be able to drive short distances, we strongly recommend getting them inspected immediately as delaying can lead to rotor damage and higher repair costs.",
      },
      {
        question: "How long does brake repair take?",
        answer:
          "A standard brake pad and rotor replacement typically takes 1-2 hours. We offer same-day service in most cases.",
      },
    ],
    relatedServices: ["wheel-alignment", "car-diagnostics", "general-maintenance"],
  },
  {
    id: "oil-change",
    slug: "oil-change",
    name: "Oil Change",
    shortDescription:
      "Quick and professional oil change service to keep your engine lubricated and running smoothly.",
    fullDescription:
      "Regular oil changes are the foundation of good vehicle maintenance. At Oz Services Group, we offer fast, professional oil change services in Orlando, FL using conventional, synthetic blend, or full synthetic oil. Every oil change includes a complimentary multi-point inspection so we can catch any developing issues early. Protect your engine investment with regular oil changes from our expert team.",
    icon: <Droplets size={28} />,
    heroKeyword: "Oil Change Service in Orlando, FL",
    metaTitle: "Oil Change Orlando FL | Fast & Professional | Oz Services Group",
    metaDescription:
      "Fast, affordable oil change services in Orlando, FL. Conventional & synthetic oil. Free multi-point inspection with every oil change. Call (407) 793-8143.",
    keywords: [
      "oil change Orlando",
      "synthetic oil change",
      "quick lube Orlando",
      "car oil service Florida",
      "oil change near me",
    ],
    signs: [
      "Oil change reminder light is on",
      "Dark or dirty oil on dipstick",
      "Engine running louder than usual",
      "Metallic smell inside the car",
      "Decreased fuel efficiency",
      "Over 3,000–5,000 miles since last change",
      "Oil level below minimum on dipstick",
      "Ticking noise from engine",
    ],
    process: [
      {
        step: "Drain & Filter",
        description: "We drain the old oil and replace the oil filter with a quality new one.",
      },
      {
        step: "Refill with Correct Oil",
        description:
          "We refill with the oil grade specified by your manufacturer — conventional, synthetic blend, or full synthetic.",
      },
      {
        step: "Complimentary Inspection",
        description:
          "We perform a free 15-point visual inspection covering fluid levels, belts, hoses, lights, and tire condition.",
      },
      {
        step: "Reset & Report",
        description:
          "We reset your oil life monitor and provide a written inspection report before you leave.",
      },
    ],
    benefits: [
      "Same-day quick service",
      "All oil types: conventional, synthetic blend, full synthetic",
      "Free multi-point inspection included",
      "Compliant with all manufacturer specs",
      "Genuine OEM-equivalent filters",
      "Flat, transparent pricing",
    ],
    faqs: [
      {
        question: "How often should I change my oil?",
        answer:
          "Most modern vehicles with synthetic oil can go 5,000–10,000 miles between changes. Older vehicles or those using conventional oil typically need changes every 3,000–5,000 miles. Always follow your manufacturer's recommendation.",
      },
      {
        question: "What type of oil does my car need?",
        answer:
          "The correct oil type is specified in your owner's manual. Our technicians will always use the exact oil grade recommended for your vehicle's make, model, and year.",
      },
      {
        question: "How long does an oil change take?",
        answer:
          "Our oil change service typically takes 20-30 minutes, including the complimentary inspection.",
      },
      {
        question: "What happens if I don't change my oil?",
        answer:
          "Old, dirty oil loses its ability to lubricate engine parts, leading to increased friction, overheating, and eventually serious engine damage that can cost thousands to repair.",
      },
    ],
    relatedServices: ["engine-repair", "general-maintenance", "car-diagnostics"],
  },
  {
    id: "transmission-repair",
    slug: "transmission-repair",
    name: "Transmission Repair",
    shortDescription:
      "Expert automatic and manual transmission repair, service, and rebuilding for all vehicle makes.",
    fullDescription:
      "Transmission problems are among the most complex and costly issues a vehicle can face. At Oz Services Group, our transmission specialists have the expertise to diagnose and repair both automatic and manual transmissions on all vehicle makes and models. We offer transmission fluid changes, seal replacements, clutch repairs, and complete transmission rebuilds — all at flat-rate, transparent pricing with no surprises.",
    icon: <Gauge size={28} />,
    heroKeyword: "Transmission Repair in Orlando, FL",
    metaTitle: "Transmission Repair Orlando FL | Auto & Manual | Oz Services Group",
    metaDescription:
      "Expert transmission repair in Orlando, FL. Automatic & manual transmissions. Fluid service, rebuilds & more. Flat-rate pricing. Call (407) 793-8143.",
    keywords: [
      "transmission repair Orlando",
      "automatic transmission",
      "manual transmission repair",
      "transmission rebuild Florida",
      "transmission service near me",
    ],
    signs: [
      "Slipping gears while driving",
      "Delayed or rough gear shifts",
      "Transmission warning light on",
      "Burning smell from drivetrain",
      "Clunking or humming noises",
      "Leaking transmission fluid",
      "Vehicle won't move in drive",
      "Shaking or shuddering at highway speeds",
    ],
    process: [
      {
        step: "Transmission Diagnosis",
        description:
          "Full electronic scan plus test drive to pinpoint the exact transmission fault.",
      },
      {
        step: "Inspection Report",
        description:
          "We provide a full written report of findings and a flat-rate repair estimate.",
      },
      {
        step: "Repair or Rebuild",
        description:
          "Whether it's a seal, solenoid, clutch pack, or full rebuild — we fix it right the first time.",
      },
      {
        step: "Test & Verify",
        description:
          "Extended road test and fluid check before returning your vehicle.",
      },
    ],
    benefits: [
      "15+ years of transmission expertise",
      "Automatic and manual transmissions",
      "All makes and models serviced",
      "Rebuilt with quality parts",
      "Transmission fluid flush service",
      "Warranty on all transmission work",
    ],
    faqs: [
      {
        question: "What does transmission repair cost?",
        answer:
          "Costs range from $150 for a fluid change to $3,500+ for a full rebuild. We provide a free estimate after diagnosis so there are no surprises.",
      },
      {
        question: "How long does a transmission repair take?",
        answer:
          "Simple repairs like fluid changes take a few hours. Full rebuilds can take 3-5 days. We'll give you a timeline upfront.",
      },
      {
        question: "Is it worth repairing a transmission?",
        answer:
          "In most cases, yes. Repairs cost significantly less than buying a replacement vehicle. Our team will give you an honest assessment of whether repair or replacement is the better value.",
      },
      {
        question: "How often should transmission fluid be changed?",
        answer:
          "Most manufacturers recommend every 30,000–60,000 miles for automatic transmissions. Check your owner's manual or ask our team during your next oil change.",
      },
    ],
    relatedServices: ["engine-repair", "car-diagnostics", "general-maintenance"],
  },
  {
    id: "suspension-repair",
    slug: "suspension-repair",
    name: "Suspension Repair",
    shortDescription:
      "Complete suspension and steering system repair for a smooth, safe, and controlled ride.",
    fullDescription:
      "A properly functioning suspension system is essential for vehicle control, tire life, and ride comfort. Oz Services Group provides complete suspension repair services in Orlando, FL including shock and strut replacement, ball joint replacement, tie rod repair, control arm service, and sway bar link replacement. Our expert mechanics restore your vehicle's handling and safety to factory specifications.",
    icon: <Car size={28} />,
    heroKeyword: "Suspension Repair in Orlando, FL",
    metaTitle: "Suspension Repair Orlando FL | Shocks & Struts Service | Oz Services Group",
    metaDescription:
      "Professional suspension repair in Orlando, FL. Shocks, struts, ball joints & more. Restore ride comfort and safety. Call (407) 793-8143 for a free estimate.",
    keywords: [
      "suspension repair Orlando",
      "shock absorber replacement",
      "strut replacement Florida",
      "ball joint repair",
      "steering repair Orlando",
    ],
    signs: [
      "Bumpy or rough ride",
      "Car drifting or pulling to one side",
      "Nose dipping forward when braking",
      "Uneven tire wear",
      "Steering wheel vibrating",
      "Clunking noise over bumps",
      "Oily or damaged shock absorbers",
      "Excessive body roll in corners",
    ],
    process: [
      {
        step: "Visual Inspection",
        description:
          "We lift the vehicle and inspect all suspension components for wear, damage, and leaks.",
      },
      {
        step: "Estimation",
        description:
          "We provide a detailed, flat-rate estimate covering parts and labor with no hidden costs.",
      },
      {
        step: "Component Replacement",
        description: "We replace worn components with quality OEM-equivalent parts.",
      },
      {
        step: "Wheel Alignment",
        description:
          "We perform a wheel alignment check after suspension work to ensure proper handling.",
      },
    ],
    benefits: [
      "Full suspension system expertise",
      "Improved ride comfort and handling",
      "Enhanced vehicle safety",
      "Reduces tire wear",
      "All suspension components serviced",
      "Paired with wheel alignment for best results",
    ],
    faqs: [
      {
        question: "How do I know if I need new shocks or struts?",
        answer:
          "Signs include a rough or bouncy ride, nose dive when braking, vehicle swaying on curves, or oily residue on the shock body. We offer a free suspension inspection.",
      },
      {
        question: "Should I replace shocks in pairs?",
        answer:
          "Yes, we recommend replacing shocks or struts in pairs (both fronts or both rears) to maintain balanced handling and safety.",
      },
      {
        question: "How long do shocks and struts last?",
        answer:
          "Typically 50,000–100,000 miles, but this varies based on road conditions and driving habits. Florida's roads can accelerate wear.",
      },
      {
        question: "Does suspension repair include wheel alignment?",
        answer:
          "We strongly recommend and include a wheel alignment check with most suspension repairs to ensure your tires wear evenly and your vehicle tracks straight.",
      },
    ],
    relatedServices: ["wheel-alignment", "brake-repair", "car-diagnostics"],
  },
  {
    id: "car-diagnostics",
    slug: "car-diagnostics",
    name: "Car Diagnostics",
    shortDescription:
      "Advanced electronic diagnostics to accurately identify any issues with your vehicle's systems.",
    fullDescription:
      "Modern vehicles are complex computers on wheels. At Oz Services Group, we use state-of-the-art OBD-II diagnostic scanners and advanced electrical testing equipment to quickly and accurately identify problems with your engine, transmission, ABS, airbags, emissions system, and more. Stop guessing — get a precise diagnosis from our expert mechanics in Orlando, FL.",
    icon: <Search size={28} />,
    heroKeyword: "Car Diagnostic Service in Orlando, FL",
    metaTitle: "Car Diagnostics Orlando FL | Check Engine Light | Oz Services Group",
    metaDescription:
      "Professional car diagnostic services in Orlando, FL. Check engine light, ABS, transmission & more. Fast accurate results. Call (407) 793-8143.",
    keywords: [
      "car diagnostics Orlando",
      "check engine light scan",
      "OBD scan Florida",
      "auto electrical diagnostics",
      "vehicle diagnostic near me",
    ],
    signs: [
      "Check engine light is on or flashing",
      "ABS or traction control warning lights",
      "Airbag or SRS warning light",
      "Unusual engine performance issues",
      "Failed emissions test",
      "Transmission warning light",
      "Battery or charging system warning",
      "Mysterious electrical gremlins",
    ],
    process: [
      {
        step: "Connect & Scan",
        description:
          "We connect our professional OBD-II scanner to read all fault codes from every module in your vehicle.",
      },
      {
        step: "Interpret Results",
        description:
          "Unlike generic code readers, our technicians understand what the codes mean in context and perform further testing as needed.",
      },
      {
        step: "Report & Recommendations",
        description:
          "We give you a clear report of the findings and honest recommendations — no upselling, just facts.",
      },
      {
        step: "Repair Authorization",
        description:
          "You decide what to fix and when. We'll provide a flat-rate estimate for any needed repairs.",
      },
    ],
    benefits: [
      "Professional-grade scanners — not cheap code readers",
      "All vehicle systems covered",
      "Experienced technicians who understand codes",
      "Honest, no-upsell reporting",
      "Fast turnaround — same day results",
      "Applies to repair credit if work is done with us",
    ],
    faqs: [
      {
        question: "How much does a car diagnostic cost?",
        answer:
          "Our professional diagnostic service starts at $89.95. If you choose to have the repairs done with us, the diagnostic fee is often credited toward your repair bill.",
      },
      {
        question: "Can I just use a free OBD scanner from a parts store?",
        answer:
          "Free scanners only read basic engine codes. They miss codes from the transmission, ABS, airbag, and other modules. Our professional equipment reads all systems and our technicians can properly interpret the results.",
      },
      {
        question: "How long does a diagnostic take?",
        answer:
          "A basic diagnostic scan takes 30-60 minutes. Complex electrical issues may require additional time for in-depth testing.",
      },
      {
        question: "Will you tell me what's wrong without fixing it?",
        answer:
          "Absolutely. We believe in transparency. We'll give you the full report and let you decide what to do next — no pressure.",
      },
    ],
    relatedServices: ["engine-repair", "brake-repair", "transmission-repair"],
  },
  {
    id: "ac-repair",
    slug: "ac-repair",
    name: "AC Repair",
    shortDescription:
      "Professional automotive air conditioning repair and recharge to keep you cool in Florida heat.",
    fullDescription:
      "Living in Florida, a working AC isn't a luxury — it's a necessity. Oz Services Group provides complete automotive air conditioning repair services in Orlando, FL including AC recharges, compressor replacement, condenser and evaporator repair, and refrigerant leak detection. Our certified technicians use EPA-certified equipment to handle refrigerants safely and get your car's AC blowing ice cold again.",
    icon: <Snowflake size={28} />,
    heroKeyword: "Auto AC Repair in Orlando, FL",
    metaTitle: "Auto AC Repair Orlando FL | Car Air Conditioning Service | Oz Services Group",
    metaDescription:
      "Professional auto AC repair in Orlando, FL. Recharge, compressor, leak detection & more. Stay cool in Florida heat. Call (407) 793-8143.",
    keywords: [
      "auto AC repair Orlando",
      "car air conditioning service",
      "AC recharge Florida",
      "car AC compressor",
      "automotive AC near me",
    ],
    signs: [
      "AC blowing warm or hot air",
      "Weak airflow from vents",
      "AC clutch not engaging",
      "Unusual noises when AC is on",
      "Water leaking inside the cabin",
      "Musty smell from vents",
      "AC cooling intermittently",
      "Refrigerant leak visible (oily residue)",
    ],
    process: [
      {
        step: "AC System Evaluation",
        description:
          "We inspect the entire AC system — compressor, condenser, evaporator, lines, and refrigerant level.",
      },
      {
        step: "Leak Detection",
        description:
          "Using UV dye and electronic detectors, we find even the smallest refrigerant leaks.",
      },
      {
        step: "Repair & Recharge",
        description:
          "We repair the identified issues and recharge the system with the correct refrigerant type and amount.",
      },
      {
        step: "Performance Test",
        description:
          "We measure vent temperatures and system pressures to confirm your AC is performing optimally.",
      },
    ],
    benefits: [
      "EPA-certified refrigerant handling",
      "Full system inspection included",
      "Electronic and UV leak detection",
      "All refrigerant types: R-134a, R-1234yf",
      "Fast turnaround — often same day",
      "Critical for Florida's year-round heat",
    ],
    faqs: [
      {
        question: "How much does AC recharge cost?",
        answer:
          "An AC recharge typically costs $100-$200. If there are leaks or other component failures, additional repair costs will apply. We provide a full estimate before starting.",
      },
      {
        question: "How often does car AC need to be recharged?",
        answer:
          "AC systems shouldn't need regular recharging — if your AC is low on refrigerant, there's a leak. We find it and fix it so you don't have to keep recharging.",
      },
      {
        question: "My AC worked last summer but not now — why?",
        answer:
          "AC systems can lose refrigerant slowly over winter or components can fail when not in regular use. Florida's heat and humidity also stress AC systems. We'll identify the exact cause.",
      },
      {
        question: "What's the difference between R-134a and R-1234yf?",
        answer:
          "These are different refrigerant types. R-1234yf is used in newer vehicles (2017+). Our equipment handles both types, and we always use the correct refrigerant for your vehicle.",
      },
    ],
    relatedServices: ["car-diagnostics", "general-maintenance", "engine-repair"],
  },
  {
    id: "battery-replacement",
    slug: "battery-replacement",
    name: "Battery Replacement",
    shortDescription:
      "Fast battery testing, replacement, and charging system inspection to keep you on the road.",
    fullDescription:
      "A dead battery is one of the most common causes of vehicle breakdowns. Oz Services Group offers fast, professional battery testing and replacement services in Orlando, FL. We test your battery, alternator, and starter to pinpoint the true problem. We stock batteries for all vehicle makes and models, and our installation is fast — usually completed in under 30 minutes so you can get back on the road quickly.",
    icon: <Battery size={28} />,
    heroKeyword: "Car Battery Replacement in Orlando, FL",
    metaTitle: "Car Battery Replacement Orlando FL | Fast Battery Service | Oz Services Group",
    metaDescription:
      "Fast car battery testing and replacement in Orlando, FL. We stock all battery types. Alternator & starter testing included. Call (407) 793-8143.",
    keywords: [
      "car battery replacement Orlando",
      "auto battery service",
      "battery installation Florida",
      "dead battery repair",
      "automotive battery near me",
    ],
    signs: [
      "Car won't start",
      "Slow or sluggish engine cranking",
      "Battery warning light on dashboard",
      "Dim headlights or interior lights",
      "Frequent need for jump starts",
      "Swollen battery case",
      "Battery older than 3-4 years",
      "Electrical accessories acting erratically",
    ],
    process: [
      {
        step: "Battery Test",
        description:
          "We perform a professional battery load test to accurately measure battery health — not just voltage.",
      },
      {
        step: "Charging System Check",
        description:
          "We also test the alternator and starter to ensure replacing the battery solves the actual problem.",
      },
      {
        step: "Battery Installation",
        description:
          "We install the correct battery for your vehicle and clean the terminals to prevent corrosion.",
      },
      {
        step: "System Verification",
        description:
          "We verify the charging system is working properly after installation before you leave.",
      },
    ],
    benefits: [
      "Professional load testing — not just a voltmeter",
      "Full charging system diagnosis",
      "Large inventory of batteries for all makes and models",
      "Fast service — often under 30 minutes",
      "Battery terminal cleaning included",
      "Dispose of your old battery responsibly",
    ],
    faqs: [
      {
        question: "How long do car batteries last?",
        answer:
          "Most batteries last 3-5 years. Florida's heat significantly shortens battery life due to the high temperatures accelerating chemical degradation. We recommend testing your battery annually if it's over 3 years old.",
      },
      {
        question: "How do I know if it's the battery or alternator?",
        answer:
          "If your car starts fine after a jump but dies again quickly, it could be the alternator not recharging the battery. If the engine cranks slowly or not at all, the battery is likely the culprit. Our testing distinguishes these accurately.",
      },
      {
        question: "What size battery do I need?",
        answer:
          "Battery size (group size) is specific to your vehicle's make, model, and engine. Our technicians will identify the correct battery for your car from our inventory.",
      },
      {
        question: "Can I replace my own car battery?",
        answer:
          "Technically yes, but modern vehicles have complex electronics that can lose memory settings during battery replacement. Our technicians use battery memory savers during replacement to preserve your settings.",
      },
    ],
    relatedServices: ["car-diagnostics", "general-maintenance", "engine-repair"],
  },
  {
    id: "wheel-alignment",
    slug: "wheel-alignment",
    name: "Wheel Alignment",
    shortDescription:
      "Precision wheel alignment to extend tire life, improve fuel economy, and ensure straight tracking.",
    fullDescription:
      "Proper wheel alignment is critical for tire longevity, fuel efficiency, and safe vehicle handling. Oz Services Group provides precision computerized wheel alignment services in Orlando, FL. Our advanced alignment equipment measures and corrects camber, caster, and toe angles to match your vehicle's factory specifications. We use our alignment service to not only fix your alignment but also identify worn suspension components that may be affecting your vehicle's handling.",
    icon: <Crosshair size={28} />,
    heroKeyword: "Wheel Alignment in Orlando, FL",
    metaTitle: "Wheel Alignment Orlando FL | Computerized Alignment Service | Oz Services Group",
    metaDescription:
      "Professional computerized wheel alignment in Orlando, FL. Extend tire life & improve fuel economy. Fast same-day service. Call (407) 793-8143.",
    keywords: [
      "wheel alignment Orlando",
      "car alignment service",
      "four wheel alignment Florida",
      "tire alignment near me",
      "alignment and balancing Orlando",
    ],
    signs: [
      "Car pulling to the left or right",
      "Steering wheel off-center when driving straight",
      "Uneven or rapid tire wear",
      "Steering wheel vibrating at highway speeds",
      "Poor handling in corners",
      "Crooked steering wheel",
      "After hitting a pothole or curb",
      "After suspension or tire work",
    ],
    process: [
      {
        step: "Pre-Alignment Inspection",
        description:
          "We inspect tires and suspension components before alignment to identify any worn parts that could affect results.",
      },
      {
        step: "Computerized Measurement",
        description:
          "Advanced alignment equipment measures all four wheels' angles with precise accuracy.",
      },
      {
        step: "Adjustment",
        description:
          "We adjust camber, caster, and toe angles to match your vehicle's factory specifications.",
      },
      {
        step: "Verification Printout",
        description:
          "You receive a printed before-and-after alignment report showing what was corrected.",
      },
    ],
    benefits: [
      "Computerized precision alignment equipment",
      "Extends tire life by up to 25%",
      "Improves fuel economy",
      "Better vehicle handling and safety",
      "Before-and-after alignment printout",
      "Includes suspension inspection",
    ],
    faqs: [
      {
        question: "How often do I need a wheel alignment?",
        answer:
          "We recommend an alignment check every 12,000 miles or once a year, and immediately after hitting a significant pothole, curb, or after any suspension or steering work.",
      },
      {
        question: "What's the difference between alignment and balancing?",
        answer:
          "Alignment adjusts the angles of your tires relative to each other and the road. Balancing distributes the weight of the tire/wheel evenly around the axle. Both are important for smooth driving.",
      },
      {
        question: "How long does a wheel alignment take?",
        answer:
          "A standard four-wheel alignment takes about 1 hour. If suspension components need replacement first, it will take longer.",
      },
      {
        question: "Will alignment fix my vibration?",
        answer:
          "Alignment can help if vibration is caused by uneven tire wear or pull. However, vibration at specific speeds is often caused by tire imbalance. We'll diagnose the root cause.",
      },
    ],
    relatedServices: ["suspension-repair", "brake-repair", "general-maintenance"],
  },
  {
    id: "general-maintenance",
    slug: "general-maintenance",
    name: "General Maintenance",
    shortDescription:
      "Comprehensive vehicle maintenance services to keep your car reliable and running its best.",
    fullDescription:
      "Preventive maintenance is the key to vehicle longevity and reliability. Oz Services Group provides complete general automotive maintenance services in Orlando, FL — from oil changes and fluid checks to spark plug replacement, belt and hose inspection, filter replacement, and full multi-point inspections. Our goal is simple: catch small problems before they become expensive repairs, keeping your vehicle reliable and your wallet happy.",
    icon: <Wrench size={28} />,
    heroKeyword: "Auto Maintenance Service in Orlando, FL",
    metaTitle: "General Car Maintenance Orlando FL | Preventive Auto Service | Oz Services Group",
    metaDescription:
      "Complete general auto maintenance in Orlando, FL. Oil changes, tune-ups, fluid services & more. Keep your car reliable. Call (407) 793-8143.",
    keywords: [
      "general auto maintenance Orlando",
      "car tune up Orlando",
      "preventive maintenance Florida",
      "vehicle maintenance service",
      "auto service near me",
    ],
    signs: [
      "Maintenance reminder light on",
      "Over manufacturer's recommended service interval",
      "Vehicle performance has declined",
      "Noticeable changes in fuel economy",
      "Pre-purchase inspection needed",
      "Pre-trip inspection needed",
      "No recent service history",
      "Multiple warning lights on",
    ],
    process: [
      {
        step: "Inspection",
        description:
          "We perform a comprehensive multi-point vehicle inspection covering all major systems.",
      },
      {
        step: "Identify Due Services",
        description:
          "We check your service history and mileage to identify what's due based on your manufacturer's schedule.",
      },
      {
        step: "Prioritized Estimate",
        description:
          "We provide a prioritized list of recommended services with a flat-rate estimate for each.",
      },
      {
        step: "Service & Document",
        description:
          "We perform authorized services and document everything in your vehicle's service history.",
      },
    ],
    benefits: [
      "Complete multi-point inspection",
      "Manufacturer-scheduled maintenance compliance",
      "All fluids checked and topped",
      "Belt, hose, and filter inspection",
      "Prevents costly breakdowns",
      "Maintains vehicle warranty compliance",
    ],
    faqs: [
      {
        question: "What is included in a vehicle maintenance service?",
        answer:
          "Our general maintenance includes oil and filter change, fluid levels check and top-off, tire pressure and rotation inspection, brake inspection, belt and hose check, battery test, air filter inspection, and a comprehensive 25-point vehicle inspection.",
      },
      {
        question: "How often should I service my car?",
        answer:
          "Most manufacturers recommend service every 5,000-7,500 miles for modern vehicles with synthetic oil. Always follow your vehicle's specific maintenance schedule in your owner's manual.",
      },
      {
        question: "What's included in a tune-up?",
        answer:
          "A modern tune-up typically includes spark plug replacement, air filter replacement, fuel filter replacement (if applicable), PCV valve replacement, ignition system inspection, and throttle body cleaning.",
      },
      {
        question: "Can you help me create a maintenance schedule?",
        answer:
          "Absolutely! Based on your vehicle's make, model, mileage, and service history, we'll create a personalized maintenance schedule to keep your car in top condition.",
      },
    ],
    relatedServices: ["oil-change", "car-diagnostics", "brake-repair"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): Service[] {
  return services.filter((s) => slugs.includes(s.slug));
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
