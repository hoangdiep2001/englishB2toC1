window.READINGS = [
{
 id: "r1", level: "B2", title: "A Day in an Agile Team", topic: "Agile / Teamwork",
 text: "Every morning at 9:30, our team of six gathers for a fifteen-minute standup. Each person shares what they finished yesterday, what they plan to do today, and whether anything is blocking them. The goal is not to report to the manager, but to help each other stay aligned. If a discussion takes longer than a minute, we agree to continue it offline with the people involved. After the standup, developers pick up tickets from the sprint board, while the product owner answers questions about requirements. In the afternoon, we usually hold a short refinement session, where we break large stories into smaller tasks that can be completed in one or two days. This routine may sound simple, but it prevents surprises: problems are visible early, and nobody works alone for too long.",
 gloss: [["aligned","đồng bộ, cùng hướng"],["sprint board","bảng công việc của sprint"],["refinement","buổi làm rõ/chia nhỏ backlog"],["surprise","bất ngờ (không mong muốn)"],["offline","(bàn) riêng ngoài cuộc họp"]],
 quiz: [
  { q: "What is the main purpose of the standup?", opts: ["To report to the manager", "To help team members stay aligned", "To assign new tickets"], a: 1, why: "'The goal is not to report to the manager, but to help each other stay aligned.'" },
  { q: "What happens when a discussion takes too long?", opts: ["It continues in the meeting", "It is moved offline", "It is cancelled"], a: 1, why: "'we agree to continue it offline'." },
  { q: "Why is the routine useful?", opts: ["It makes meetings longer", "It makes problems visible early", "It removes the need for tickets"], a: 1, why: "'problems are visible early'." }
 ]
},
{
 id: "r2", level: "B2", title: "How to Write a Good Pull Request", topic: "Code review",
 text: "A good pull request tells a story. Start with a clear title that explains what the change does, not how it does it. In the description, give context: why was this change needed, and what alternatives did you consider? Keep the pull request small. Reviewers find it hard to concentrate on more than 300 lines of code, so large changes often receive shallow comments such as 'looks good to me'. Add screenshots or test results when the change affects the interface. Finally, respond to feedback politely and promptly. Remember that a review is a conversation about the code, not a judgment about you. If you disagree with a suggestion, explain your reasoning calmly and be open to compromise.",
 gloss: [["context","bối cảnh"],["alternative","phương án thay thế"],["shallow","nông, thiếu sâu"],["promptly","nhanh chóng, kịp thời"],["compromise","thỏa hiệp"]],
 quiz: [
  { q: "A good title should explain...", opts: ["how the code works", "what the change does", "who wrote it"], a: 1, why: "'what the change does, not how it does it'." },
  { q: "Why should a pull request be small?", opts: ["Large ones get shallow comments", "Large ones cannot be merged", "Reviewers dislike screenshots"], a: 0, why: "Large changes receive shallow comments." },
  { q: "A review is described as...", opts: ["a judgment about you", "a conversation about the code", "a formal test"], a: 1, why: "'a conversation about the code, not a judgment about you'." }
 ]
},
{
 id: "r3", level: "B2+", title: "Email Thread: A Delayed Delivery", topic: "Client communication",
 text: "Subject: Re: Delivery of version 2.0\n\nHi Mr. Carter,\n\nThank you for your message. I completely understand your concern about the schedule, and I would like to be transparent about where we stand.\n\nDuring final testing, we discovered an issue that could cause incorrect totals on some invoices. Releasing the software in this state would put your finance team at risk, so we decided to postpone the delivery by three working days. The new date is Thursday, March 14th.\n\nTo make up for the delay, we will provide a full test report and an extra training session for your staff, free of charge. In addition, I will send you a short progress update every morning until the release.\n\nI apologise for the inconvenience. Please let me know if the new date works for you, or if you would like to discuss other options.\n\nKind regards,\nAnna Nguyen\nProject Manager",
 gloss: [["transparent","minh bạch"],["postpone","trì hoãn"],["make up for","bù đắp"],["free of charge","miễn phí"],["where we stand","tình hình hiện tại"]],
 quiz: [
  { q: "Why was the delivery postponed?", opts: ["The client asked for it", "A bug could cause wrong invoice totals", "The team was on holiday"], a: 1, why: "'incorrect totals on some invoices'." },
  { q: "What will Anna provide to compensate?", opts: ["A discount", "A test report and extra training", "A new developer"], a: 1, why: "'a full test report and an extra training session'." },
  { q: "What does she ask the client to do?", opts: ["Confirm the new date", "Pay immediately", "Cancel the contract"], a: 0, why: "'let me know if the new date works'." }
 ]
},
{
 id: "r4", level: "B2+", title: "Why Bugs Keep Coming Back", topic: "QA / Debugging",
 text: "Have you ever fixed a bug only to see it return a month later? This usually happens because the team treated a symptom instead of the root cause. For example, if a report shows duplicate invoices, it is tempting to add a check that removes duplicates. The screen looks correct again, but the real problem, a race condition that creates the duplicates in the first place, is still there. To find the root cause, ask 'why' repeatedly until you reach something you can actually change. Then write an automated test that fails before your fix and passes afterwards, so the same defect can never slip back unnoticed. Finally, document what you learned. A short note in the ticket can save the next developer hours of confusion.",
 gloss: [["symptom","triệu chứng"],["root cause","nguyên nhân gốc"],["race condition","lỗi tranh chấp (đồng thời)"],["slip back","lọt lại, quay trở lại"],["unnoticed","không bị phát hiện"]],
 quiz: [
  { q: "Why do bugs often return?", opts: ["Developers are careless", "Only the symptom was fixed", "Tests are too strict"], a: 1, why: "'treated a symptom instead of the root cause'." },
  { q: "What is the root cause in the example?", opts: ["A missing check", "A race condition", "A slow server"], a: 1, why: "'a race condition that creates the duplicates'." },
  { q: "What should the automated test do?", opts: ["Pass before and after", "Fail before and pass after the fix", "Run only manually"], a: 1, why: "'fails before your fix and passes afterwards'." }
 ]
},
{
 id: "r5", level: "C1", title: "Technical Debt: A Loan You Must Repay", topic: "Engineering management",
 text: "Technical debt is often described as a loan: shipping a quick but imperfect solution lets you deliver sooner, yet you pay interest later in the form of slower development and more defects. Like financial debt, it is not inherently bad. A startup racing towards a market window may rationally accept shortcuts, provided that the decision is deliberate and the repayment is planned. The danger lies in unacknowledged debt, which accumulates silently until every change becomes risky and expensive. Teams that manage it well make it visible: they record known shortcuts in the backlog, allocate a fixed share of each sprint to refactoring, and explain the trade-offs to stakeholders in business terms, such as delivery speed and risk, rather than in technical jargon. Ultimately, the question is not whether to take on debt, but whether you can afford the interest.",
 gloss: [["inherently","vốn dĩ, bản chất"],["deliberate","có chủ ý"],["accumulate","tích tụ"],["allocate","phân bổ"],["stakeholder","bên liên quan"],["jargon","biệt ngữ"]],
 quiz: [
  { q: "According to the text, technical debt is...", opts: ["always harmful", "not inherently bad if managed", "only a startup problem"], a: 1, why: "'it is not inherently bad'." },
  { q: "What is the real danger?", opts: ["Deliberate shortcuts", "Unacknowledged debt", "Refactoring"], a: 1, why: "'The danger lies in unacknowledged debt'." },
  { q: "How should trade-offs be explained to stakeholders?", opts: ["In technical jargon", "In business terms", "They should not be explained"], a: 1, why: "'in business terms... rather than in technical jargon'." },
  { q: "The writer's final point is that the key question is...", opts: ["whether to avoid debt entirely", "whether you can afford the interest", "who caused the debt"], a: 1, why: "'whether you can afford the interest'." }
 ]
},
{
 id: "r6", level: "C1", title: "Service Level Agreement (excerpt)", topic: "Formal / contract language",
 text: "4.1 The Provider shall make the Service available to the Customer at least 99.5% of the time in any calendar month, excluding scheduled maintenance. 4.2 Scheduled maintenance shall be notified to the Customer no less than seventy-two (72) hours in advance and shall, wherever reasonably practicable, take place outside business hours. 4.3 In the event that availability falls below the level stated in clause 4.1, the Customer shall be entitled to a service credit, calculated in accordance with Schedule B, provided that a written claim is submitted within thirty (30) days. 4.4 The Provider shall not be liable for any failure or delay resulting from causes beyond its reasonable control, including, without limitation, power failures and third-party network outages.",
 gloss: [["shall","phải (văn bản pháp lý)"],["in the event that","trong trường hợp"],["entitled to","có quyền được hưởng"],["in accordance with","theo đúng"],["liable","chịu trách nhiệm pháp lý"],["without limitation","bao gồm nhưng không giới hạn"]],
 quiz: [
  { q: "How much advance notice is needed for maintenance?", opts: ["At least 24 hours", "At least 72 hours", "At least 30 days"], a: 1, why: "'no less than seventy-two (72) hours'." },
  { q: "When can the customer claim a service credit?", opts: ["Whenever they want", "If availability drops below 99.5% and they claim within 30 days", "Only after maintenance"], a: 1, why: "Clauses 4.1 and 4.3." },
  { q: "Which is NOT covered by the Provider's liability?", opts: ["Scheduled maintenance notices", "Third-party network outages", "Availability below 99.5%"], a: 1, why: "Clause 4.4: causes beyond reasonable control." }
 ]
},
{
 id: "r7", level: "C1", title: "AI Assistants in Software Teams: A Balanced View", topic: "Opinion / Industry",
 text: "AI coding assistants have moved from curiosity to daily tool in a remarkably short time. Proponents argue that they remove tedious work, such as boilerplate and test scaffolding, freeing engineers to concentrate on design and problem-solving. Sceptics counter that generated code can look convincing while hiding subtle flaws, and that junior developers who lean on it too heavily may never build the intuition needed to spot them. Both camps have a point. The evidence so far suggests that the benefits are greatest when the developer already understands the problem and treats the output as a draft to be scrutinised, not as an answer to be trusted. Teams that thrive with these tools tend to adopt clear conventions: every generated change is reviewed as carefully as a colleague's, and nobody ships code they cannot explain.",
 gloss: [["boilerplate","code lặp, mẫu có sẵn"],["scaffolding","khung dựng sẵn"],["proponent","người ủng hộ"],["sceptic","người hoài nghi"],["scrutinise","xem xét kỹ"],["thrive","phát triển tốt"]],
 quiz: [
  { q: "What do proponents say AI assistants do?", opts: ["Replace engineers", "Remove tedious work", "Make code harder to read"], a: 1, why: "'remove tedious work'." },
  { q: "What worry do sceptics have about junior developers?", opts: ["They write too slowly", "They may not build intuition to spot flaws", "They refuse to use AI"], a: 1, why: "'may never build the intuition'." },
  { q: "Benefits are greatest when...", opts: ["output is trusted fully", "developer understands the problem and reviews output", "tools are used only for tests"], a: 1, why: "'already understands the problem... draft to be scrutinised'." },
  { q: "A good team convention is...", opts: ["skipping reviews for generated code", "nobody ships code they cannot explain", "using AI only at night"], a: 1, why: "Last sentence." }
 ]
},
{
 id: "r8", level: "C1", title: "Managing a Difficult Stakeholder", topic: "Soft skills",
 text: "Every project eventually meets a stakeholder who is demanding, unclear or simply unhappy. The instinctive reaction is defensive: to explain why the team is not at fault. This rarely helps. A more effective approach begins with listening. Let the person describe the problem fully without interruption, then summarise it in your own words to show you have understood. Frustration often fades once people feel heard. Next, separate the emotion from the issue: acknowledge the feeling, but focus the discussion on facts and options. Rather than promising everything, offer a realistic plan with clear dates and owners, and be candid about what cannot be done. Finally, follow up in writing. A short message confirming the agreed actions prevents misunderstandings and builds the credibility that difficult relationships need.",
 gloss: [["instinctive","theo bản năng"],["defensive","phòng thủ"],["acknowledge","ghi nhận, thừa nhận"],["candid","thẳng thắn"],["credibility","uy tín"],["fade","dịu đi"]],
 quiz: [
  { q: "What is the 'instinctive reaction' to a difficult stakeholder?", opts: ["Listening", "Being defensive", "Following up"], a: 1, why: "'The instinctive reaction is defensive'." },
  { q: "Why summarise the problem in your own words?", opts: ["To end the conversation", "To show you understood", "To avoid writing"], a: 1, why: "'to show you have understood'." },
  { q: "What should you do instead of promising everything?", opts: ["Offer a realistic plan with dates and owners", "Stay silent", "Blame others"], a: 0, why: "'offer a realistic plan'." },
  { q: "Why follow up in writing?", opts: ["To prevent misunderstandings and build credibility", "To prove someone wrong", "To avoid meetings"], a: 0, why: "Last sentence." }
 ]
}
];
