window.stories = [
  {
    "key": "loop",
    "brand": "Elektroniker",
    "id": "EE101-M1-L1",
    "title": "Where did half the current go?",
    "theme": "Electricity",
    "accent": "#68e0d4",
    "credit": "Ideal DC model · conventional current",
    "source": "Ohm’s law for an ideal source and an ohmic resistor.",
    "url": "https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law",
    "goal": "Predict which meter changes when resistance doubles at a fixed voltage.",
    "prompt": "At 6 V, which resistor draws 2 mA?",
    "choices": [
      "1 kΩ",
      "3 kΩ",
      "12 kΩ"
    ],
    "correct": 1,
    "reason": "Divide 6 V by 0.002 A to get 3,000 Ω, or 3 kΩ.",
    "scenes": [
      [
        "A meter mystery",
        "The display read 3 mA. Now it reads 1.5 mA. The source still says 6 V. What changed inside this virtual circuit?"
      ],
      [
        "Rewind the experiment",
        "Start with an ideal 6 V source and a 2 kΩ resistor. Follow the gold markers around the single closed path."
      ],
      [
        "Which way around?",
        "The markers show conventional current. Outside the source, it goes from the positive terminal through the resistor to the negative terminal."
      ],
      [
        "Two different questions",
        "Voltage tells us the energy difference per unit charge. Current tells us how much charge passes a point each second."
      ],
      [
        "Meet the meter",
        "The ammeter sits in the loop. It reads the same current on either side of the resistor in steady state."
      ],
      [
        "Count the zeros",
        "The k in kΩ means a thousand. Two kilohms equals 2,000 ohms. Keep the units when you divide."
      ],
      [
        "Find the current",
        "Use Ohm’s law. Divide 6 volts by 2,000 ohms. The meter should read 0.003 amperes."
      ],
      [
        "A tiny letter matters",
        "One ampere equals 1,000 milliamperes. So 0.003 A and 3 mA describe exactly the same current."
      ],
      [
        "Catch the wrong unit",
        "A claim of 3 A would require 6,000 V across this resistor. Our source supplies just 6 V. The missing m matters."
      ],
      [
        "Your prediction",
        "Keep the source at 6 V. Replace the 2 kΩ resistor with 4 kΩ. Will the current double, halve or stay the same?"
      ],
      [
        "Watch the meter",
        "Six volts divided by 4,000 ohms gives 0.0015 A. That is 1.5 mA. The current has halved."
      ],
      [
        "No charge vanished",
        "Fewer coulombs pass each point per second. The resistor transfers energy to heat. It does not use up charge."
      ],
      [
        "Check the voltage",
        "Multiply 0.0015 A by 4,000 Ω. The result is 6 V. The voltage across this single resistor stayed constant."
      ],
      [
        "A second surprise",
        "Power equals voltage times current. At 6 V, the change from 3 mA to 1.5 mA cuts the power from 18 mW to 9 mW."
      ],
      [
        "Reverse the puzzle",
        "Keep the 4 kΩ resistor. What source voltage would restore 3 mA? Multiply the target current by the resistance."
      ],
      [
        "Back to 3 mA",
        "The answer is 12 V. Doubling both voltage and resistance restores the original current. Try another pair in the virtual lab."
      ]
    ]
  },
  {
    "key": "divider",
    "brand": "Elektroniker",
    "id": "EE101-M2-L1",
    "title": "Why not 2.5 volts?",
    "theme": "Electricity",
    "accent": "#68e0d4",
    "goal": "Predict and explain the voltage across the lower resistor in an ideal, unloaded divider.",
    "source": "Ohm’s law and Kirchhoff’s voltage law. Calculations use the ideal DC model shown in the lesson.",
    "credit": "Original circuit simulation",
    "prompt": "What happens when R₂ doubles from 2 kΩ to 4 kΩ?",
    "choices": [
      "Vout doubles",
      "Vout becomes 4 V",
      "Vout falls to 2 V"
    ],
    "correct": 1,
    "reason": "The lower resistor now has four fifths of the total resistance. Four fifths of 5 V is 4 V.",
    "scenes": [
      [
        "Five volts in",
        "Two resistors share five volts. Do they always get half each? Make a prediction before the meter wakes up."
      ],
      [
        "Choose your reference",
        "The bottom wire is our zero. We want the voltage at the middle junction relative to that wire."
      ],
      [
        "Follow the current",
        "Trace conventional current from the positive terminal through both resistors and back. The moving dots show direction, not speed."
      ],
      [
        "No side trip",
        "Our output draws no current. With only one path, exactly the same current passes through R₁ and R₂."
      ],
      [
        "Add the resistance",
        "The upper resistor is 1 kΩ. The lower one is 2 kΩ. Together they give 3 kΩ, or 3,000 Ω."
      ],
      [
        "Find the current",
        "Ohm’s law gives I = V / R. Divide 5 V by 3,000 Ω to get about 1.667 mA. Keep the unrounded value."
      ],
      [
        "Watch the lower drop",
        "Multiply that current by 2,000 Ω. The meter across R₂ reads about 3.33 V."
      ],
      [
        "Find the missing volts",
        "The upper resistor drops about 1.67 V. Together the drops account for all five volts from the source."
      ],
      [
        "A useful shortcut",
        "Vout = Vin × R₂ / (R₁ + R₂). The lower resistor gets two thirds of the voltage because it holds two thirds of the resistance."
      ],
      [
        "Count the power",
        "The source delivers voltage times current. Five volts times 1.667 mA gives about 8.33 mW, using the unrounded current."
      ],
      [
        "When is it half?",
        "Replace the lower resistor with 1 kΩ. Now the two resistances match. Predict what the meter shows."
      ],
      [
        "A perfect split",
        "Each resistor drops 2.50 V. The equal split came from equal resistance, not from counting two parts."
      ],
      [
        "Double the original R₂",
        "Keep 1 kΩ above and put 4 kΩ below. Will the output double from 3.33 V? Check the fraction first."
      ],
      [
        "Four shares out of five",
        "R₂ now gets four fifths of 5 V. That is 4 V. The total current has fallen to 1 mA."
      ],
      [
        "What if we add a load?",
        "Return to 2 kΩ below. A second 2 kΩ in parallel would give 1 kΩ below, changing the output to 2.50 V."
      ],
      [
        "Your turn",
        "Try the 2 kΩ and 4 kΩ cases in the EE101 simulation. Save your predictions and explain why the current changes."
      ]
    ]
  },
  {
    "key": "paths",
    "brand": "Elektroniker",
    "id": "EE101-M3-L1",
    "title": "Same parts, four and a half times the current?",
    "theme": "Networks",
    "accent": "#68e0d4",
    "credit": "Ideal DC model · conventional current",
    "source": "Series and parallel combinations of two ideal resistors.",
    "url": "https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel",
    "goal": "Explain how the same two resistors can draw 2 mA or 9 mA from 6 V.",
    "prompt": "Two 2 kΩ branches share a 6 V source. What current leaves the source?",
    "choices": [
      "1.5 mA",
      "3 mA",
      "6 mA"
    ],
    "correct": 2,
    "reason": "Each branch draws 3 mA. The currents add to 6 mA.",
    "scenes": [
      [
        "Two mystery boxes",
        "Both boxes contain a 1 kΩ resistor and a 2 kΩ resistor. Both use 6 V. Box A draws 2 mA. Box B draws 9 mA. How?"
      ],
      [
        "Open box A",
        "Trace the gold markers from the positive terminal. They show conventional current. There is only one path back to the source."
      ],
      [
        "The same current",
        "Both resistors carry the full loop current. The first resistor transfers energy to heat. It does not take a bite out of the charge."
      ],
      [
        "Add the resistances",
        "The resistors are in series. Their resistances add to 3 kΩ. Divide the source voltage by the total resistance."
      ],
      [
        "Check the first meter",
        "Six volts divided by 3 kΩ gives 2 mA. Now use that current to find the voltage across each resistor."
      ],
      [
        "Split the voltage",
        "The first drop is 2 mA times 1 kΩ, or 2 V. The second is 4 V. Together they account for the full 6 V."
      ],
      [
        "Open box B",
        "Each resistor now connects between the same two nodes. Look for two paths from the top rail to the return."
      ],
      [
        "What stays equal?",
        "Both branches have the full 6 V across them. Different resistances can draw different currents at the same voltage."
      ],
      [
        "Follow the first branch",
        "Divide 6 V by 1 kΩ. The first branch carries 6 mA. Predict the current through the second branch."
      ],
      [
        "Twice the resistance",
        "The second branch has 2 kΩ. It carries 3 mA, half the current in the first branch. The two paths meet again."
      ],
      [
        "Count at the junction",
        "Add the branch currents. The source supplies 6 mA plus 3 mA, or 9 mA. Both mystery meters were right."
      ],
      [
        "One equivalent resistor",
        "Divide the source voltage by the total current. Six volts divided by 9 mA gives about 0.667 kΩ. That is less than either branch."
      ],
      [
        "A quick sanity check",
        "Putting a second path in parallel lowers the equivalent resistance. Here the source current rises from 2 mA to 9 mA when we rewire the pair."
      ],
      [
        "Your turn",
        "Imagine the 2 kΩ branch opens. The source stays at 6 V. Does all current stop? Predict what the source meter will read."
      ],
      [
        "A path survives",
        "The open branch carries no current. The 1 kΩ branch still has 6 V across it, so the source now supplies 6 mA."
      ],
      [
        "Back to the lab",
        "Reconnect the second branch and the total returns to 9 mA. Try the same parts in series and parallel in the lab. Explain both readings."
      ]
    ]
  },
  {
    "key": "meter",
    "brand": "Elektroniker",
    "id": "EE101-M4-L1",
    "title": "Is 3.32 V close enough?",
    "theme": "Measurement",
    "accent": "#68e0d4",
    "credit": "Virtual meter · illustrative specification",
    "source": "The manufacturer-style limits in this example are fictional. The reference is treated as exact. For background, see NIST on Type B evaluation.",
    "url": "https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-4-type-b-evaluation-standard-uncertainty",
    "goal": "Use a meter specification to check whether a reading agrees with a reference.",
    "prompt": "At 4.00 V, with a 0.01 V display step and a limit of ±(0.5% of the reading + 2 counts), what is the error magnitude?",
    "choices": [
      "0.02 V",
      "0.04 V",
      "0.20 V"
    ],
    "correct": 1,
    "reason": "Half a percent of 4.00 V gives 0.02 V. Two counts add another 0.02 V.",
    "scenes": [
      [
        "A suspicious reading",
        "Your calculation predicts 10/3 volts. The meter shows 3.32 V. Is the difference enough to reject this result?"
      ],
      [
        "Set the reference",
        "We will treat 10/3 V as exact in this virtual experiment. It is just over 3.33 V. Keep the fraction for the final comparison."
      ],
      [
        "Watch the last digit",
        "One step on this display is 0.01 V. That is its resolution. A small display step alone cannot tell you the largest possible error."
      ],
      [
        "Read the fine print",
        "Our fictional meter gives a limit of plus or minus 0.5 percent of the displayed reading plus two counts. We need both terms."
      ],
      [
        "First, the percentage",
        "Convert 0.5 percent to 0.005. Multiply by the displayed 3.32 V, not by the reference. The first contribution is 0.0166 V."
      ],
      [
        "Now count two steps",
        "Each count is one step in the last displayed digit. Two counts on this meter add 0.02 V to the error limit."
      ],
      [
        "Combine the terms",
        "Add 0.0166 V and 0.02 V. The error magnitude is 0.0366 V. We use that distance on both sides of 3.32 V."
      ],
      [
        "Find the lower end",
        "Start at 3.32 V. Move left by 0.0366 V. The lower end is 3.2834 V. Keep all four decimal places for the comparison."
      ],
      [
        "Find the upper end",
        "From the displayed value, move right by the same amount. The upper end is 3.3566 V."
      ],
      [
        "Where is the reference?",
        "The exact reference falls inside the interval. This reading agrees with the model under the stated assumptions."
      ],
      [
        "What did we prove?",
        "Agreement is not a guarantee of accuracy. A meter could repeat the same reading and still have a systematic bias."
      ],
      [
        "A second reading",
        "Now the display reads 3.20 V. The resolution stays the same. Which part of the limit do we need to calculate again?"
      ],
      [
        "Update the percentage",
        "The percentage term now gives 0.016 V. Add the same 0.02 V for two counts. The new distance is 0.036 V."
      ],
      [
        "Try the comparison",
        "Subtract and add 0.036 V. The interval runs from 3.164 V to 3.236 V. Is 10/3 V inside it?"
      ],
      [
        "Outside the interval",
        "The reference exceeds 3.236 V. The second reading disagrees with our model. Check the assumptions before blaming the meter."
      ],
      [
        "Your next measurement",
        "Try a 4.00 V reading using the same display step and specification. Find both contributions, then check your answer in the lesson."
      ]
    ]
  },
  {
    "key": "ribbons",
    "brand": "Elektroniker",
    "id": "EE101-M4-L2",
    "title": "Can both meters be right?",
    "theme": "Measurement limits",
    "accent": "#63f6da",
    "goal": "Use two error limits to test whether readings could describe one steady voltage.",
    "source": "Original worked case using fictional DC meters with 0.01 V display steps. The stated limits are assumptions for this exercise.",
    "url": "",
    "credit": "Two meters · one steady voltage?",
    "prompt": "One interval ends at 4.040 V and another begins at 4.0595 V. How much separates them?",
    "choices": [
      "0.0195 V",
      "0.1000 V",
      "0.0405 V"
    ],
    "correct": 0,
    "reason": "Subtract the nearest endpoints. The gap is 4.0595 V minus 4.0400 V, or 0.0195 V.",
    "scenes": [
      [
        "One wire, two answers",
        "Pip reads 4.00 V. Zuri reads 4.10 V. Both are looking at the same steady voltage. Can both readings fit?"
      ],
      [
        "Give them some room",
        "A display rounds to steps. Our fictional meters allow a total error of half a percent of the reading plus two counts."
      ],
      [
        "Count the clicks",
        "Each count is one step of 0.01 V. Watch Pip take two steps. The count term alone adds 0.02 V to the limit."
      ],
      [
        "Pip does the maths",
        "Half a percent is 0.005. Multiply by 4.00 V to get 0.020 V. Add the count term. Pip gets 0.040 V."
      ],
      [
        "Roll out the ribbon",
        "Pip stretches a ribbon 0.040 V in each direction. Every point from 3.960 V to 4.040 V fits this first reading."
      ],
      [
        "Now Zuri’s turn",
        "Zuri reads 4.10 V. Same display step, different percentage term. Half a percent of 4.10 V is 0.0205 V."
      ],
      [
        "A little more reach",
        "Add 0.020 V for two counts. Zuri gets 0.0405 V on each side. Keep that last digit for the comparison."
      ],
      [
        "Will the ends meet?",
        "Predict before Zuri unrolls the ribbon. Can both meters point to a single voltage that fits both limits?"
      ],
      [
        "Look at the left edge",
        "Subtract 0.0405 V from 4.10 V. Zuri reaches down to 4.0595 V. Pip can only reach up to 4.0400 V."
      ],
      [
        "Mind the gap!",
        "There is a gap of 0.0195 V. No single steady voltage fits both readings under these assumptions."
      ],
      [
        "Who made a mistake?",
        "We cannot tell. Check whether the voltage stayed steady and whether the assumed limits apply. The gap alone cannot identify a faulty meter."
      ],
      [
        "Move one flag",
        "In a new trial Pip still reads 4.00 V. Zuri now reads 4.05 V. What happens to the gap?"
      ],
      [
        "Recalculate the reach",
        "Multiply 4.05 V by 0.005. Add 0.020 V. Zuri’s new limit is 0.04025 V. Will the ribbons overlap?"
      ],
      [
        "Together at last",
        "Zuri reaches down to 4.00975 V. Pip reaches up to 4.040 V. The glowing strip marks the values they share."
      ],
      [
        "Choose a meeting point",
        "Try 4.02 V. It is 0.02 V from Pip and 0.03 V from Zuri. Both distances fit, so this value is possible."
      ],
      [
        "Possible or proven?",
        "An overlap gives possible values. It cannot prove the true voltage. Your turn. How wide is the gap in the first trial?"
      ]
    ],
    "narration": [
      "Pip reads four volts. Zuri reads four point one volts. Can both be right? Let's find out!",
      "Imagine each meter gets a little wiggle room. Half a percent of its reading, plus two counts.",
      "Watch Pip! One step, then another. Each count is a hundredth of a volt. That's two hundredths altogether.",
      "Half a percent of four volts is two hundredths. Add another two hundredths. Pip gets four hundredths of a volt.",
      "Pip rolls out a ribbon, from three point nine six to four point zero four volts. Anywhere here fits.",
      "Your turn, Zuri! Half a percent of four point one comes to zero point zero two zero five volts.",
      "Add two counts, and Zuri can reach zero point zero four zero five volts each way.",
      "Make a prediction. Will those ribbons meet? If they do, both readings could fit one steady voltage.",
      "Look closely. Zuri reaches four point zero five nine five. Pip stops at four point zero four.",
      "There's a gap! Nineteen and a half millivolts. No single voltage fits both readings.",
      "Does that mean Zuri's broken? We can't tell. Was the voltage steady? Did we use the right limits?",
      "Let's try again. Pip still reads four volts. Zuri now reads four point zero five. Will that close the gap?",
      "Multiply by half a percent, then add two counts. That's forty point two five millivolts each way.",
      "They meet! From four point zero zero nine seven five up to four point zero four volts, both readings fit.",
      "Try four point zero two volts. That's two hundredths from Pip and three hundredths from Zuri. It fits!",
      "Possible, yes. Proven? No. Now go back to the first trial. Can you calculate the gap in volts?"
    ]
  },
  {
    "key": "fees",
    "brand": "Trading",
    "id": "TR102-M3-L1",
    "title": "The fee you forgot",
    "theme": "Decisions",
    "accent": "#82e6a3",
    "goal": "Compare a flat fee with a percentage using the same payment size.",
    "source": "Fictional payment choices and arithmetic for practice. No real service, forecast or investment recommendation.",
    "credit": "Fictional family budget",
    "prompt": "For a €60 payment, which hypothetical fee is smaller?",
    "choices": [
      "€2 flat",
      "2% of the payment",
      "They are equal"
    ],
    "correct": 1,
    "reason": "Two percent of €60 equals €1.20. The flat fee is €0.80 higher.",
    "scenes": [
      [
        "The family challenge",
        "Mia and her brother have €1,000 for a school project. They must pay suppliers. Each payment has a fee."
      ],
      [
        "Two fictional offers",
        "Blue charges €2 for each payment. Green charges 2% of each payment. Which one costs less?"
      ],
      [
        "Same starting point",
        "Compare both offers on the same payment. Fees come out of the family budget in addition to the purchase."
      ],
      [
        "Start small",
        "Mia orders €20 of paper. Blue takes the same €2 it charges every time."
      ],
      [
        "What is two percent?",
        "Two percent means two parts per hundred. Multiply €20 by 0.02 to get €0.40."
      ],
      [
        "First result",
        "Green costs €0.40. Blue costs €2. The difference is €1.60 for this one payment."
      ],
      [
        "Keep a receipt",
        "A €20 order with the Green fee uses €20.40. From €1,000, that would leave €979.60."
      ],
      [
        "Now try €100",
        "Blue still charges €2. Green takes two percent of €100. Can you spot the tie?"
      ],
      [
        "The crossover",
        "Both cost €2 at €100. Solve 0.02 × payment = 2 to find that amount."
      ],
      [
        "A bigger order",
        "Now compare a separate €200 payment. How many two-euro pieces will Green collect?"
      ],
      [
        "A reversal",
        "Two percent of €200 is €4. Blue costs €2. The fee that was cheaper for paper is now more expensive."
      ],
      [
        "One or many?",
        "Compare one €200 payment with ten €20 payments. Both purchase the same total amount."
      ],
      [
        "Count the flat fees",
        "One Blue payment costs €2 in fees. Ten Blue payments cost €20 in fees."
      ],
      [
        "Count the percentages",
        "With Green, ten lots of €0.40 still total €4. This assumes no rounding adjustments or minimum fees."
      ],
      [
        "What did we leave out?",
        "Real services can have minimums, limits and other terms. This fictional model includes only the two stated fees."
      ],
      [
        "Your turn",
        "Try a €60 payment. Calculate both fees, write down the difference and explain which assumption could change the decision."
      ]
    ]
  },
  {
    "key": "leakage",
    "brand": "AI",
    "id": "AI103-M4-L1",
    "title": "The model saw the answer",
    "theme": "Machine learning",
    "accent": "#94caff",
    "goal": "Recognize a feature that is available only after the outcome.",
    "source": "Synthetic library loans. The illustrated rule uses deliberately leaked information. No real-world performance is claimed.",
    "credit": "Synthetic data · 4 examples",
    "prompt": "Which field is unavailable when a book is checked out?",
    "choices": [
      "Loan period",
      "Book category",
      "Actual return date"
    ],
    "correct": 2,
    "reason": "The actual return date belongs to the future at checkout. Keep it out of the model inputs.",
    "scenes": [
      [
        "A suspicious score",
        "A school library wants to predict late returns when books leave the desk. A tiny demo gets four answers right."
      ],
      [
        "Meet the books",
        "Four fictional loans have the same due day, day 10. Our target is whether each returns after that day."
      ],
      [
        "Freeze the clock",
        "At checkout we know the loan period and book category. The actual return day is still in the future."
      ],
      [
        "Someone left a clue",
        "Our spreadsheet accidentally includes the actual return day in the input columns. Can you see the problem?"
      ],
      [
        "Loan A",
        "A came back on day 8. A rule using the return day says it was on time."
      ],
      [
        "Loan B",
        "B came back on day 12. The same rule says late. It has already seen what happened."
      ],
      [
        "Loans C and D",
        "C came back on day 10. D came back on day 13. The rule labels both correctly."
      ],
      [
        "Four out of four",
        "The rule reads the outcome from the future. A perfect result on these four rows tells us nothing about forecasting."
      ],
      [
        "Name the mistake",
        "This is target leakage. An input reveals information that would not be available at prediction time."
      ],
      [
        "Move the clock back",
        "Return to the checkout desk. Remove the actual return day from every feature row."
      ],
      [
        "Keep the outcome",
        "We still need the later return to check past predictions. Store it separately as a label for evaluation."
      ],
      [
        "Try a baseline",
        "A simple baseline guesses on time for every book. It uses no future information."
      ],
      [
        "Count again",
        "A and C were on time. B and D were late. That is two correct out of four for the baseline."
      ],
      [
        "Test the timeline",
        "Train only on earlier loans whose outcomes are known. Reserve a later group to evaluate the finished approach."
      ],
      [
        "Ask before you trust",
        "For every input, ask when it was recorded and whether it exists at the instant a prediction is made."
      ],
      [
        "Your turn",
        "Pick a library field and draw its place on the timeline. Would the checkout desk actually know it yet?"
      ]
    ]
  },
  {
    "key": "neighbour",
    "brand": "Evangelist",
    "id": "EV101-M3-L1",
    "title": "Who acted as a neighbour?",
    "theme": "Bible story",
    "accent": "#ffcf94",
    "goal": "Compare the opening question and the closing question in Luke 10:29–37.",
    "source": "World English Bible Classic, Luke 10:29–37. Original paraphrase and reading prompt. The route is illustrative.",
    "url": "https://ebible.org/eng-web/LUK10.htm",
    "credit": "Luke 10:29–37 · WEB Classic",
    "prompt": "What action does the answer in verse 37 emphasize?",
    "choices": [
      "Knowing the route",
      "Showing mercy",
      "Passing by quickly"
    ],
    "correct": 1,
    "reason": "The answer identifies the person who showed mercy. Read the exchange in verses 36 and 37.",
    "scenes": [
      [
        "A question for Jesus",
        "In Luke 10, a lawyer asks whom he should regard as his neighbour. Listen for how the question changes."
      ],
      [
        "On the road",
        "Jesus tells a story about a man travelling down from Jerusalem to Jericho. Follow the road on the map."
      ],
      [
        "A traveller in need",
        "Robbers attack the man, take his belongings and leave him badly hurt. The story now turns to those passing by."
      ],
      [
        "The first passerby",
        "A priest comes down the road, sees the man and goes past on the other side."
      ],
      [
        "The next passerby",
        "A Levite also comes to the place. He sees the man and passes by on the other side."
      ],
      [
        "A different choice",
        "A Samaritan travelling along the road sees the man and feels compassion. Watch where his path goes."
      ],
      [
        "He comes closer",
        "The Samaritan approaches the injured traveller. The two paths meet where the others had separated."
      ],
      [
        "Care on the road",
        "He tends the man’s wounds with oil and wine and binds them up. These details belong to the story."
      ],
      [
        "A journey together",
        "He puts the man on his own animal and takes him to an inn."
      ],
      [
        "Care continues",
        "At the inn, the Samaritan cares for him. The account follows them beyond the roadside encounter."
      ],
      [
        "The next day",
        "The Samaritan gives the innkeeper two denarii to continue the care and promises to cover additional costs."
      ],
      [
        "The closing question",
        "Jesus asks which of the three acted as a neighbour to the injured man. Compare that with the opening question."
      ],
      [
        "The answer",
        "The lawyer identifies the one who showed mercy. Jesus tells him to act in the same way."
      ],
      [
        "Read the verbs",
        "Study prompt. Notice who saw, who passed by and who approached. Which actions help you understand the answer?"
      ],
      [
        "Look at the shift",
        "One way to read this exchange is to move from identifying a neighbour to asking how to become one."
      ],
      [
        "Your turn",
        "Read Luke 10, verses 29 to 37. Mark one detail in the text and one interpretation you would like to discuss."
      ]
    ]
  },
  {
    "key": "square",
    "brand": "Politics",
    "id": "PO101-M2-L1",
    "title": "Who decides on a federal bill?",
    "theme": "Civic education",
    "accent": "#c9b8ff",
    "goal": "Trace the usual path of a German federal bill and distinguish parliamentary roles.",
    "source": "German Bundestag, “Passage of legislation”. Simplified educational overview for Germany. Individual procedures can vary.",
    "url": "https://www.bundestag.de/en/parliament/function/legislation/passage-245704",
    "credit": "Germany · Bundestag procedure",
    "prompt": "Who normally examines the details between readings?",
    "choices": [
      "The relevant committees",
      "Only the Federal President",
      "The press gallery"
    ],
    "correct": 0,
    "reason": "The designated committees examine the proposal and prepare recommendations for the plenary.",
    "scenes": [
      [
        "One bill, many desks",
        "A headline says a proposal has been introduced in Germany. Is it already a federal law? Follow our fictional bill."
      ],
      [
        "Meet the institutions",
        "The Bundestag is the elected federal parliament. The Bundesrat represents the federal states in legislation."
      ],
      [
        "Start with a proposal",
        "Bills can originate with the Federal Government, the Bundesrat or members of the Bundestag under the relevant rules."
      ],
      [
        "A simplified journey",
        "We will follow the usual parliamentary stages after the draft reaches the Bundestag. Some procedures differ."
      ],
      [
        "First reading",
        "The first reading generally determines which committees will examine the proposal."
      ],
      [
        "Open the file",
        "Committees look closely at details. They may hear experts and discuss amendments."
      ],
      [
        "A recommendation",
        "A committee can recommend changes. Its recommendation does not by itself turn the draft into a law."
      ],
      [
        "Second reading",
        "The Bundestag considers the proposal and possible amendments. Members can debate the suggested changes."
      ],
      [
        "Third reading",
        "A third reading usually follows. The Bundestag then takes its final vote on the bill."
      ],
      [
        "After the vote",
        "If adopted, the bill goes to the Bundesrat. The next steps depend on the kind of legislation."
      ],
      [
        "Two routes",
        "Some bills need the Bundesrat’s consent. For others, the Bundesrat may lodge an objection under the applicable procedure."
      ],
      [
        "When views differ",
        "A Mediation Committee can help resolve differences. The process is not identical for every bill."
      ],
      [
        "A further step",
        "Once the required legislative steps are complete, the act still needs the required signatures and promulgation."
      ],
      [
        "When does it apply?",
        "The publication date and the effective date can differ. Check the actual text for its commencement provision."
      ],
      [
        "Read the headline again",
        "Introduced, adopted and in force describe different stages. Which one did our original headline actually claim?"
      ],
      [
        "Your turn",
        "Find the Bundestag guide linked below. Which group examines the details between the first and second readings?"
      ]
    ]
  },
  {
    "key": "family",
    "brand": "Evangelist",
    "id": "EV104-M1-L1",
    "title": "The eight-minute family meeting",
    "theme": "Family and communication",
    "accent": "#ffb49a",
    "goal": "Distinguish paraphrasing, asking and agreeing in a fictional family conversation.",
    "source": "Original fictional classroom scenario. The sequence is a practice exercise, not counselling or a universal family rule.",
    "credit": "Fictional family scenario",
    "prompt": "Which reply checks what you heard before solving?",
    "choices": [
      "I already know.",
      "Here is the timetable.",
      "Do you mean you need quiet first?"
    ],
    "correct": 2,
    "reason": "A question gives the speaker a chance to confirm or correct your understanding.",
    "scenes": [
      [
        "One table, two plans",
        "Ayo needs the kitchen table for homework. Tola wants to finish a model bridge. They have one table and two deadlines."
      ],
      [
        "Meet the clock",
        "They give themselves eight minutes to decide what to do. Follow their conversation in this fictional story."
      ],
      [
        "A quick fix",
        "Ayo suggests splitting the table down the middle. It sounds fair. Will both projects fit?"
      ],
      [
        "The bridge problem",
        "Tola lays out the bridge. It stretches across the whole table. A line down the middle will not solve the problem."
      ],
      [
        "Ask first",
        "Ayo puts the pencil down and asks which part of the task needs the most space."
      ],
      [
        "Listen for the need",
        "Tola explains that the bridge only needs the entire table for the final test. Assembly can happen on a tray."
      ],
      [
        "Check the meaning",
        "Ayo asks if Tola needs the full table only at the end. Tola confirms. A small question changed the plan."
      ],
      [
        "Swap roles",
        "Now Tola asks what Ayo needs. Ayo has an oral presentation to rehearse and needs quiet."
      ],
      [
        "Check again",
        "Tola asks whether a quiet room matters more than having the whole table. Ayo agrees."
      ],
      [
        "Name both needs",
        "One person needs quiet. The other needs space later. Can they make those conditions happen at different times?"
      ],
      [
        "Option one",
        "They could take turns. Ayo rehearses first while Tola works quietly on the tray."
      ],
      [
        "Option two",
        "They could use different rooms until the bridge is ready. Tola asks which choice Ayo prefers."
      ],
      [
        "Make an agreement",
        "They choose turns and agree on a time to switch. Both repeat the plan in their own words."
      ],
      [
        "Leave room to revise",
        "If the bridge takes longer, they will ask before changing the plan. Neither person has to guess."
      ],
      [
        "Look back",
        "The breakthrough came when they checked what each person needed. Their first guess had been too simple."
      ],
      [
        "Your turn",
        "In a fictional classroom disagreement, write a reply that checks what you heard before proposing a solution."
      ]
    ]
  }
];
