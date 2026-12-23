/* Vai: A = Developer (bạn thường đóng), B = đồng nghiệp/QA/BA, C = Project Manager, D = Khách hàng */
window.ROLE_NAMES = { A: "Developer", B: "Teammate / QA", C: "Project Manager", D: "Client" };

window.SCENES = [
/* ---------- 2 người (A/B) ---------- */
{
 id: "s1", people: 2, diff: 1, rate: 0.95, title: "Standup: blocked on access", vi: "Standup – bị chặn do chưa có quyền truy cập",
 roles: { A: "Developer (bạn)", B: "Teammate (Linh)" },
 lines: [
  ["B", "Morning! How's the avatar upload going?"],
  ["A", "Morning. I'm about 70% done, but I'm blocked on access to the S3 bucket on staging."],
  ["B", "Oh, did you raise a ticket with DevOps?"],
  ["A", "Not yet. I wasn't sure who to ask. Do you know who handles permissions?"],
  ["B", "Yes, it's Hung. I'll ping him in the channel and add you in the thread."],
  ["A", "That would be great, thanks. In the meantime, I'll write the unit tests so I'm not idle."],
  ["B", "Good plan. If it's still not sorted by noon, let me know and we'll escalate it to the lead."],
  ["A", "Will do. Thanks for the heads-up about Hung."]
 ]
},
{
 id: "s2", people: 2, diff: 2, rate: 1.0, title: "Clarifying a requirement with the BA", vi: "Làm rõ yêu cầu với BA",
 roles: { A: "Developer (bạn)", B: "Business Analyst" },
 lines: [
  ["B", "So the spec says the user can export the report, and it should be fast."],
  ["A", "Could you clarify what 'fast' means here? Are we talking about a few seconds, or is a minute acceptable?"],
  ["B", "Good question. I'd say under ten seconds for up to ten thousand rows."],
  ["A", "Understood. And what about larger exports? Should we limit them, or run them in the background and send an email?"],
  ["B", "Hmm, I hadn't thought about that. The client mentioned some branches have a hundred thousand rows."],
  ["A", "In that case I'd suggest a background job with an email notification. Just to make sure I understand: sync for small exports, async for large ones, correct?"],
  ["B", "Exactly. Can you write that down in the ticket so the client can confirm?"],
  ["A", "Sure. I'll update the acceptance criteria this afternoon and tag you for review."]
 ]
},
{
 id: "s3", people: 2, diff: 3, rate: 1.05, title: "Bug triage with QA", vi: "Phân loại lỗi với QA",
 roles: { A: "Developer (bạn)", B: "QA Engineer" },
 lines: [
  ["B", "I've logged a bug: the invoice total is wrong when a discount code is applied twice."],
  ["A", "Thanks. Can you reproduce it consistently, or is it intermittent?"],
  ["B", "Consistently. Expected total is ninety, but it shows eighty-one. Steps are in the ticket, build two point four point one on staging."],
  ["A", "Looks like the second discount is applied to the already discounted price. I suspect it's a regression from the pricing refactor."],
  ["B", "That would make sense, since it worked in the previous release. How severe do you think it is?"],
  ["A", "High severity, because it affects money, but only when two codes are combined, so maybe medium priority."],
  ["B", "I'd push back a little on that. The client's marketing team plans to run a double-discount campaign next week."],
  ["A", "That changes things. Then it's a blocker for the campaign. I'll investigate the root cause and push a fix today."],
  ["B", "Great. I'll retest on staging as soon as it's deployed and add edge cases like a hundred percent discount."]
 ]
},
{
 id: "s4", people: 2, diff: 3, rate: 1.05, title: "Code review disagreement", vi: "Bất đồng trong code review",
 roles: { A: "Developer (bạn)", B: "Reviewer (Minh)" },
 lines: [
  ["B", "Thanks for the pull request. Overall it's good, but I'd like to flag a concern about the new caching layer."],
  ["A", "Sure, go ahead. What's bothering you?"],
  ["B", "You're caching the user permissions for twenty-four hours. If an admin removes someone's role, they keep access for a whole day."],
  ["A", "That's a fair point. My reasoning was that permissions rarely change, and the database was getting hit hard."],
  ["B", "I see where you're coming from. But from a security perspective, I'd be uncomfortable with that window."],
  ["A", "What if we keep the cache but invalidate it whenever a role changes? That way we get the performance benefit without the stale data."],
  ["B", "That works for me, as long as the invalidation is covered by a test."],
  ["A", "Agreed. I'll add the invalidation and a test, then re-request your review."],
  ["B", "Perfect. Thanks for being open to the feedback."]
 ]
},
/* ---------- 3 người (A/B/C) ---------- */
{
 id: "s5", people: 3, diff: 3, rate: 1.05, title: "Sprint planning with the PM", vi: "Họp lên kế hoạch sprint với PM",
 roles: { A: "Developer (bạn)", B: "Developer (Nam)", C: "Project Manager" },
 lines: [
  ["C", "Let's get started. We have thirty-two story points of capacity this sprint. The client's top priority is the payment feature."],
  ["B", "Payment is big. I'd estimate it at thirteen points on its own, given the third-party integration."],
  ["A", "I agree, and I'd add a risk: the gateway's sandbox has been unstable, which could delay testing."],
  ["C", "Noted. What would you need to de-risk it?"],
  ["A", "A confirmed test account by Wednesday, and a buffer of about twenty percent in the estimate."],
  ["C", "Okay, I'll chase the client for the account today. Nam, what else can fit alongside payment?"],
  ["B", "The profile page is eight points and the notification settings are five. That leaves us at twenty-six, with some room for bugs."],
  ["C", "Good. Then let's commit to payment, profile and notifications, and keep the reports module as a stretch goal."],
  ["A", "Sounds reasonable. Can we also agree on a definition of done, including code review and automated tests?"],
  ["C", "Absolutely. I'll add it to the sprint board so we're all on the same page."]
 ]
},
{
 id: "s6", people: 3, diff: 4, rate: 1.1, title: "Estimation and pushback from the PM", vi: "Ước lượng và bị PM gây áp lực",
 roles: { A: "Developer (bạn)", B: "Developer (Nam)", C: "Project Manager" },
 lines: [
  ["C", "The client wants single sign-on by the end of this sprint. Can you make that happen?"],
  ["A", "I'd like to help, but let me be straightforward: SSO touches authentication across the whole application. My rough estimate is eight to ten days, depending on their identity provider."],
  ["C", "We only have five working days left. Is there any way to compress it?"],
  ["B", "We could skip the migration of existing users, but that would leave current customers without SSO."],
  ["C", "That's probably acceptable for a first release. What else?"],
  ["A", "Reduce the scope: support one provider only, and postpone the admin settings page. The risk is that any change in their requirements would delay us."],
  ["C", "I understand, but the client has a fixed date. If I freeze their requirements, can you commit?"],
  ["A", "If requirements are frozen today and the provider details arrive by tomorrow, I can commit to the core login flow in five days. I can't promise the rest."],
  ["B", "I'd also suggest we say clearly what is not included, so there are no surprises on delivery."],
  ["C", "Fair enough. Please write down the reduced scope and the assumptions, and I'll present it to the client this afternoon."]
 ]
},
/* ---------- 4 người (A/B/C/D) ---------- */
{
 id: "s7", people: 4, diff: 4, rate: 1.1, title: "Client demo with a live glitch", vi: "Demo cho khách và gặp sự cố trực tiếp",
 roles: { A: "Developer (người demo)", B: "QA Engineer", C: "Project Manager", D: "Client (Mr. Carter)" },
 lines: [
  ["C", "Good morning, Mr. Carter. Thanks for joining. Today my colleague will walk you through the new reporting module, and we'll leave time for questions."],
  ["D", "Good morning. I'm looking forward to it. We've been waiting for this one."],
  ["A", "Thank you. Let me share my screen. Can you see the dashboard? As you can see, the key metrics are at the top: revenue, orders and returns."],
  ["D", "Yes, I can see it. Can you filter by branch? Our regional managers only care about their own numbers."],
  ["A", "Good question. Notice how the filters apply instantly when I select a branch. Let me choose the Hanoi branch."],
  ["D", "Hmm, the numbers look the same as before. Is it working?"],
  ["A", "Apologies, that's not the expected behaviour. Let me refresh the page."],
  ["B", "If I may jump in: we're on the test environment, and the cache is occasionally stale. I'll flag it and we'll check it after the demo."],
  ["A", "Thanks. Now it's updated. You can see the Hanoi figures are different. While we're here, I'll show how to export this to Excel."],
  ["D", "That's very useful. Can the export be scheduled, say every Monday at 8 a.m.?"],
  ["C", "That's a great use case. We can support it. Technically it's about two days of work, so we could include it in the next sprint."],
  ["D", "Excellent. Please send me a written summary of what we saw today and the glitch, so my team can review it."],
  ["A", "Of course. I'll send the summary with screenshots by end of day."]
 ]
},
{
 id: "s8", people: 4, diff: 5, rate: 1.15, title: "Scope change and deadline negotiation", vi: "Thay đổi phạm vi và đàm phán hạn chót",
 roles: { A: "Tech Lead (bạn)", B: "Developer", C: "Project Manager", D: "Client (Ms. Ellis)" },
 lines: [
  ["D", "I'll get straight to the point. The exhibition has moved two weeks earlier, so I need the booking system live on the fifteenth, not the thirtieth."],
  ["C", "Thank you for letting us know early, Ms. Ellis. I'd like to understand the constraints before we respond. Is the fifteenth completely fixed?"],
  ["D", "It's completely fixed. We have printed materials with the website address."],
  ["A", "I understand the urgency, and I want to help. Let me be transparent: delivering everything by the fifteenth isn't realistic without compromising quality."],
  ["D", "That's disappointing. We signed the contract on the basis of the original plan."],
  ["C", "That's fair, and we take that seriously. What we can do is propose a phased delivery. Tech Lead, could you outline what's feasible?"],
  ["A", "Yes. By the fifteenth we can deliver the core booking flow and payment, fully tested. The admin reports and email templates would follow by the thirtieth."],
  ["D", "Would the core flow really be fully tested? I can't afford a failure during the event."],
  ["B", "I can confirm that. We'll run the full regression and a load test with five times the expected traffic before go-live."],
  ["D", "All right. And what's the catch? Does this cost more?"],
  ["C", "No additional cost for the phasing itself. The condition is that the requirements for the core flow are frozen as of today, because any change would put the fifteenth at risk."],
  ["D", "I can accept that, provided you send me the revised plan in writing, with dates."],
  ["A", "Understood. We'll send it within two hours, including the assumptions and what is out of scope."]
 ]
},
{
 id: "s9", people: 4, diff: 5, rate: 1.15, title: "Production incident call with an upset client", vi: "Cuộc gọi sự cố production với khách đang bực",
 roles: { A: "Tech Lead (bạn)", B: "DevOps Engineer", C: "Project Manager", D: "Client (Mr. Reyes)" },
 lines: [
  ["D", "Our customers can't pay. Every minute costs us money. What is going on?"],
  ["C", "Mr. Reyes, I understand how serious this is. We've been working on it since ten o'clock. Our tech lead will give you the latest status."],
  ["A", "Thank you. In simple terms: since ten past ten, about three percent of checkout requests have been failing. We believe a recent configuration change overloaded the connection to the payment gateway."],
  ["D", "You believe? Don't you know?"],
  ["A", "To the best of our knowledge, yes, that's the cause, and the evidence is consistent. We'll confirm it once we've rolled back. Our DevOps engineer is doing that now."],
  ["B", "The rollback is in progress. I expect it to finish in about ten minutes, and I'll monitor the error rate closely afterwards."],
  ["D", "And no data has been lost, I hope? Customers' card details, orders?"],
  ["A", "No customer data has been lost or exposed. Failed payments were not charged, and the orders can be retried."],
  ["D", "This is the second incident this quarter. I'm losing confidence in your team."],
  ["C", "You're right to raise that, and I take full responsibility. After today, we will send you a full root cause analysis within forty-eight hours, with concrete actions to prevent a repeat."],
  ["B", "The rollback is complete and checkout is working again. We'll keep monitoring for the next hour."],
  ["D", "I'll expect that report. And I want it signed off by your director."],
  ["C", "Understood. You'll have it, and I'll call you personally tomorrow morning to go through it."]
 ]
},
{
 id: "s10", people: 4, diff: 5, rate: 1.25, title: "Go-live decision: rapid-fire questions", vi: "Quyết định go-live: khách hỏi dồn dập, nói nhanh",
 roles: { A: "Tech Lead (bạn)", B: "QA Lead", C: "Project Manager", D: "Client (Ms. Park, fast speaker)" },
 lines: [
  ["D", "Right, so we're a week from launch. I've got a few questions, and I'd appreciate straight answers. First: are we actually going to be ready, or are we kidding ourselves?"],
  ["C", "That's a fair challenge. Based on where we are, we're on track for the launch date, with two known risks that we'll walk you through."],
  ["D", "Which are?"],
  ["A", "First, performance under peak load. We've tested up to ten thousand concurrent users, but your campaign could bring fifteen. Second, the third-party address API, which has a rate limit we can't control."],
  ["D", "And what are you doing about the first one?"],
  ["A", "We're running a further load test on Tuesday at twenty thousand users and adding auto-scaling. If it holds, the risk is largely closed."],
  ["B", "From the QA side, ninety-six percent of test cases pass. The remaining four percent are low-severity UI issues. There are no open critical defects."],
  ["D", "What counts as low-severity? Give me an example."],
  ["B", "For instance, a button that's three pixels out of alignment on small phones. It doesn't affect any functionality."],
  ["D", "Fine. Second risk: what if the address API goes down on launch day?"],
  ["A", "We've built a fallback: users can type their address manually, and we validate it afterwards. It's slightly less convenient, but nobody is blocked."],
  ["D", "Good. Last thing: if it all goes wrong, can we roll back?"],
  ["C", "Yes. We have a tested rollback plan that takes under fifteen minutes, and the team will be on call during the first forty-eight hours."],
  ["D", "Then I'm inclined to approve go-live, on the condition that I get the Tuesday load-test results before I sign."],
  ["C", "Agreed. We'll send them to you on Tuesday evening."]
 ]
}
];
