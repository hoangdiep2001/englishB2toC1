window.LEVELS = [
  { id: "L1", name: "Cấp 1 · Nền tảng B2", desc: "Giao tiếp hằng ngày trong team: standup, hỏi lại, họp cơ bản." },
  { id: "L2", name: "Cấp 2 · B2 vững", desc: "Tham gia thảo luận, viết email/chat chuyên nghiệp." },
  { id: "L3", name: "Cấp 3 · B2+", desc: "QA, báo lỗi, viết tài liệu kỹ thuật." },
  { id: "L4", name: "Cấp 4 · Tiệm cận C1", desc: "Làm việc trực tiếp với khách hàng, demo dự án." },
  { id: "L5", name: "Cấp 5 · C1", desc: "Đàm phán, sự cố, trình bày kiến trúc, giao tiếp tinh tế." }
];

window.UNITS = [
/* ============ 1 ============ */
{
 id: "u1", level: "L1", icon: "☀️", title: "Daily Standup", vi: "Họp standup hằng ngày",
 goal: "Báo cáo ngắn gọn: hôm qua – hôm nay – vướng mắc, dùng đúng thì và cấu trúc rõ ràng trong 60 giây.",
 phrases: [
  { h: "Báo cáo tiến độ", items: [
   ["Yesterday I wrapped up the login API and opened a pull request.", "Hôm qua tôi hoàn tất API đăng nhập và mở PR."],
   ["I'm currently working on the payment integration.", "Hiện tôi đang làm phần tích hợp thanh toán."],
   ["I'm about 70% done with the migration script.", "Tôi xong khoảng 70% script migrate."],
   ["Today I'm planning to pick up the next ticket in the sprint.", "Hôm nay tôi dự định nhận ticket kế tiếp trong sprint."],
   ["No updates from my side, I'm still on the same task.", "Bên tôi chưa có gì mới, vẫn đang làm task cũ."]
  ]},
  { h: "Nêu vướng mắc (blockers)", items: [
   ["I'm blocked on the API key from the client.", "Tôi bị chặn vì chưa có API key từ khách."],
   ["I'm waiting on a code review from Linh before I can merge.", "Tôi đang chờ Linh review code rồi mới merge được."],
   ["I ran into an issue with the staging environment.", "Tôi gặp vấn đề với môi trường staging."],
   ["Could someone pair with me for 15 minutes after standup?", "Ai đó pair với tôi 15 phút sau standup được không?"]
  ]},
  { h: "Phản hồi đồng nghiệp", items: [
   ["Thanks for the heads-up.", "Cảm ơn đã báo trước."],
   ["Let's take that offline.", "Mình bàn riêng chuyện đó sau nhé."],
   ["I can help with that. Ping me after the meeting.", "Tôi giúp được. Nhắn tôi sau họp."]
  ]}
 ],
 dialogue: { ctx: "Standup 10 phút của team 5 người.", lines: [
  ["Lead", "Morning, everyone. Let's go around. Minh, you first."],
  ["Minh", "Morning. Yesterday I finished the user profile endpoint and got it reviewed. Today I'll start on the avatar upload. One blocker: I don't have access to the S3 bucket on staging."],
  ["Lead", "Okay, I'll raise a ticket with DevOps right after this. Hoa?"],
  ["Hoa", "Yesterday I was fixing flaky tests in the checkout module. I'm about halfway through. Today I'll finish that and, if time allows, look at the performance issue Minh mentioned. No blockers."],
  ["Lead", "Great. Let's keep it short. Anything that needs a longer discussion, let's take it offline."]
 ]},
 vocab: [
  ["wrap up", "hoàn tất", "I'll wrap up the refactor by noon."],
  ["pick up (a ticket)", "nhận (một ticket)", "Who can pick up the bug in the backlog?"],
  ["blocker", "vướng mắc chặn tiến độ", "The missing credentials are a blocker."],
  ["heads-up", "thông báo trước", "Just a heads-up: the deploy is at 5 PM."],
  ["flaky test", "test lúc pass lúc fail", "This flaky test fails once in ten runs."],
  ["on track", "đúng tiến độ", "We're on track for Friday's release."]
 ],
 mistakes: [
  ["I am doing the login feature yesterday.", "I worked on the login feature yesterday.", "Quá khứ dùng thì quá khứ đơn; 'yesterday' không đi với hiện tại tiếp diễn."],
  ["I have blocker.", "I have a blocker. / I'm blocked.", "Danh từ đếm được cần mạo từ a/the."],
  ["Today I will to fix the bug.", "Today I'm going to fix the bug.", "will + động từ nguyên mẫu, không có 'to'."]
 ],
 quiz: [
  { q: "Chọn câu tự nhiên nhất để nói bạn đang bị chặn:", opts: ["I'm blocked on the API key.", "I block the API key.", "I am blocking by API key."], a: 0, why: "'Be blocked on + something' là cách nói chuẩn." },
  { q: "Yesterday I ___ the bug in the cart module.", opts: ["fix", "fixed", "am fixing"], a: 1, why: "'Yesterday' → quá khứ đơn." },
  { q: "Cụm nào nghĩa 'bàn riêng sau'?", opts: ["Let's take it offline.", "Let's take it down.", "Let's make it offline."], a: 0, why: "'Take it offline' = bàn ngoài cuộc họp." }
 ],
 task: "Ghi âm 60 giây standup của bạn theo mẫu Yesterday / Today / Blockers. Nghe lại, đếm số lần ngập ngừng 'um', 'uh' và giảm dần mỗi ngày."
},

/* ============ 2 ============ */
{
 id: "u2", level: "L1", icon: "🙋", title: "Clarifying & Small Talk", vi: "Hỏi lại, xác nhận & trò chuyện xã giao",
 goal: "Không bao giờ 'đứng hình' khi không nghe kịp. Biết xin nhắc lại, xác nhận hiểu đúng và mở đầu/kết thúc cuộc họp lịch sự.",
 phrases: [
  { h: "Xin nhắc lại / làm rõ", items: [
   ["Sorry, could you say that again? The connection cut out.", "Xin lỗi, bạn nhắc lại được không? Mạng bị ngắt."],
   ["Could you clarify what you mean by 'real-time'?", "Bạn làm rõ 'real-time' nghĩa là gì giúp tôi?"],
   ["Just to make sure I understand: you want X by Friday, right?", "Để chắc là tôi hiểu: bạn cần X trước thứ Sáu, đúng không?"],
   ["Could you walk me through that part?", "Bạn giải thích từng bước phần đó giúp tôi được không?"]
  ]},
  { h: "Xác nhận hiểu", items: [
   ["So, if I understand correctly, ...", "Vậy nếu tôi hiểu đúng thì..."],
   ["Let me repeat that back to you.", "Để tôi nhắc lại cho chắc."],
   ["That makes sense. Thanks for explaining.", "Hợp lý rồi, cảm ơn bạn đã giải thích."]
  ]},
  { h: "Mở đầu & kết thúc họp", items: [
   ["Hi everyone, thanks for joining. Can everyone hear me okay?", "Chào mọi người, cảm ơn đã tham gia. Mọi người nghe rõ chứ?"],
   ["Shall we get started?", "Chúng ta bắt đầu nhé?"],
   ["Let me share my screen. Can you see it?", "Tôi chia sẻ màn hình nhé. Bạn thấy chưa?"],
   ["That's all from me. Any questions before we wrap up?", "Bên tôi hết rồi. Còn câu hỏi nào trước khi kết thúc không?"],
   ["I'll send over the meeting notes by end of day.", "Tôi sẽ gửi biên bản họp trước cuối ngày."]
  ]}
 ],
 dialogue: { ctx: "Họp online với khách, mạng chập chờn.", lines: [
  ["Client", "We need the export to be near real-time and support bulk operations."],
  ["You", "Sorry, you broke up a little. Could you repeat the last part?"],
  ["Client", "Near real-time, and bulk operations."],
  ["You", "Thanks. Just to make sure I understand: by 'near real-time' you mean updates within a few seconds, not instant?"],
  ["Client", "Exactly. Within five seconds is fine."],
  ["You", "That makes sense. I'll check feasibility with the team and get back to you by tomorrow."]
 ]},
 vocab: [
  ["clarify", "làm rõ", "Can you clarify the requirement?"],
  ["walk someone through", "hướng dẫn từng bước", "Let me walk you through the flow."],
  ["break up (audio)", "đứt tiếng", "You're breaking up."],
  ["get back to you", "phản hồi lại bạn", "I'll get back to you tomorrow."],
  ["bear with me", "vui lòng chờ chút", "Bear with me while I find the file."]
 ],
 mistakes: [
  ["Repeat again please.", "Could you say that again, please?", "'Repeat again' thừa; dùng câu hỏi lịch sự."],
  ["I don't understand what do you mean.", "I don't understand what you mean.", "Câu hỏi gián tiếp không đảo trợ động từ."],
  ["I will back to you.", "I'll get back to you.", "Cụm động từ đúng là 'get back to'."]
 ],
 quiz: [
  { q: "Cách lịch sự để xin nhắc lại:", opts: ["What?", "Sorry, could you say that again?", "Say again."], a: 1, why: "Dùng 'Sorry, could you...' để lịch sự." },
  { q: "'I'll ___ to you tomorrow.'", opts: ["back", "get back", "return back"], a: 1, why: "get back to someone." },
  { q: "Để kiểm tra mình hiểu đúng, nói:", opts: ["Just to make sure I understand,", "Just for making sure I understanding,", "To make sure I am understand,"], a: 0, why: "Cấu trúc cố định." }
 ],
 task: "Chọn 3 câu xác nhận ở trên. Mỗi ngày dùng ít nhất một câu trong họp thật (hoặc nói với gương) trong 1 tuần."
},

/* ============ 3 ============ */
{
 id: "u3", level: "L2", icon: "💬", title: "Giving Opinions in Meetings", vi: "Nêu ý kiến, đồng ý, phản đối, ngắt lời",
 goal: "Tham gia thảo luận kỹ thuật tự tin: nêu quan điểm, phản biện lịch sự, ngắt lời và giữ lượt nói.",
 phrases: [
  { h: "Nêu ý kiến", items: [
   ["In my opinion, we should go with PostgreSQL.", "Theo tôi, ta nên dùng PostgreSQL."],
   ["From my experience, microservices add overhead for small teams.", "Theo kinh nghiệm của tôi, microservice làm tăng chi phí cho team nhỏ."],
   ["My concern is that this approach won't scale.", "Điều tôi lo là cách này không scale được."],
   ["I'd suggest we start with a prototype.", "Tôi đề xuất làm prototype trước."]
  ]},
  { h: "Đồng ý / phản đối lịch sự", items: [
   ["I couldn't agree more.", "Tôi hoàn toàn đồng ý."],
   ["That's a fair point, but have we considered the cost?", "Ý đó hợp lý, nhưng ta đã tính đến chi phí chưa?"],
   ["I see where you're coming from, however...", "Tôi hiểu quan điểm của bạn, tuy nhiên..."],
   ["I'm not sure I agree. Could we look at the data first?", "Tôi không chắc là đồng ý. Ta xem dữ liệu trước được không?"],
   ["I'd push back on that a little.", "Tôi xin phản biện một chút."]
  ]},
  { h: "Ngắt lời & giữ lượt nói", items: [
   ["Sorry to interrupt, but can I add something?", "Xin lỗi ngắt lời, tôi bổ sung chút được không?"],
   ["If I could just finish my point...", "Cho tôi nói hết ý này..."],
   ["Let me build on what Nam said.", "Tôi bổ sung thêm cho ý của Nam."],
   ["Can we circle back to this later?", "Ta quay lại vấn đề này sau nhé?"]
  ]},
  { h: "Chốt quyết định", items: [
   ["So, to summarize, we agreed to use Redis for caching.", "Tóm lại, ta thống nhất dùng Redis để cache."],
   ["Who's taking the action item?", "Ai nhận việc này?"],
   ["Let's timebox this discussion to ten minutes.", "Ta giới hạn thảo luận này 10 phút."]
  ]}
 ],
 dialogue: { ctx: "Họp chọn công nghệ cho module thông báo.", lines: [
  ["Tuan", "I'd suggest we use Kafka for the notification service."],
  ["You", "That's a fair point, Tuan, and Kafka is powerful. My concern is the operational overhead. We're a team of four, and nobody has run it in production."],
  ["Tuan", "True, but we expect high volume next year."],
  ["You", "I see where you're coming from. What if we start with a managed queue like SQS and revisit Kafka when we hit the limits?"],
  ["Lead", "Sounds reasonable. Tuan, are you okay with that?"],
  ["Tuan", "Yes, as long as we design it so migration is easy."],
  ["Lead", "Great. To summarize: SQS now, abstract the interface, revisit in Q3. Tuan, you'll own the abstraction layer."]
 ]},
 vocab: [
  ["overhead", "chi phí vận hành/phụ trội", "Too many layers create overhead."],
  ["scale", "mở rộng quy mô", "Will this design scale to 1M users?"],
  ["trade-off", "sự đánh đổi", "There's a trade-off between speed and safety."],
  ["push back", "phản biện, phản đối", "I'd push back on that deadline."],
  ["action item", "đầu việc cần làm", "Let's assign an owner to each action item."],
  ["circle back", "quay lại bàn sau", "Let's circle back after the demo."]
 ],
 mistakes: [
  ["I am not agree with you.", "I don't agree with you. / I disagree.", "'agree' là động từ, không dùng 'be'."],
  ["You are wrong.", "I see it a bit differently.", "Phản đối trực tiếp nghe thô; dùng cách nói mềm."],
  ["I think so that is better.", "I think that's a better option.", "Cấu trúc 'I think (that) + mệnh đề'."]
 ],
 quiz: [
  { q: "Cách phản đối lịch sự nhất:", opts: ["You're wrong.", "That's a fair point, but have we considered the cost?", "No, bad idea."], a: 1, why: "Ghi nhận trước rồi mới nêu băn khoăn." },
  { q: "'I ___ with you.' (không đồng ý)", opts: ["am not agree", "don't agree", "not agree"], a: 1, why: "agree là động từ thường." },
  { q: "'Let's ___ back to this after the demo.'", opts: ["circle", "go circle", "round"], a: 0, why: "circle back to = quay lại." }
 ],
 task: "Chọn một chủ đề tranh luận (tabs vs spaces, monolith vs microservices). Nói 2 phút: nêu ý kiến, thừa nhận một ý đối lập, rồi đề xuất thỏa hiệp."
},

/* ============ 4 ============ */
{
 id: "u4", level: "L2", icon: "✉️", title: "Professional Email & Chat", vi: "Viết email và tin nhắn Slack chuyên nghiệp",
 goal: "Viết email/chat rõ ràng, đúng giọng điệu: mở đầu, nội dung, yêu cầu hành động, theo dõi và từ chối khéo.",
 phrases: [
  { h: "Mở đầu & lý do viết", items: [
   ["I'm writing to follow up on our call yesterday.", "Tôi viết để tiếp nối cuộc gọi hôm qua."],
   ["Thanks for getting back to me so quickly.", "Cảm ơn bạn đã phản hồi nhanh."],
   ["I wanted to give you a quick update on the release.", "Tôi muốn cập nhật nhanh về bản release."]
  ]},
  { h: "Yêu cầu & nhắc nhở", items: [
   ["Could you please confirm the deadline by Thursday?", "Bạn vui lòng xác nhận hạn chót trước thứ Năm nhé?"],
   ["Would it be possible to get access to the staging server?", "Có thể cấp quyền truy cập staging server không ạ?"],
   ["Just a gentle reminder that we're still waiting on the specs.", "Xin nhắc nhẹ là chúng tôi vẫn đang chờ tài liệu spec."],
   ["I'd appreciate your feedback by end of day Friday.", "Tôi rất mong nhận phản hồi trước cuối ngày thứ Sáu."]
  ]},
  { h: "Báo tin xấu / từ chối", items: [
   ["Unfortunately, we won't be able to deliver by the original date.", "Rất tiếc, chúng tôi không thể giao đúng hạn ban đầu."],
   ["I'm afraid that's outside the current scope.", "Tôi e là việc đó nằm ngoài phạm vi hiện tại."],
   ["We'd be happy to look into it as a separate request.", "Chúng tôi sẵn lòng xem xét như một yêu cầu riêng."]
  ]},
  { h: "Kết thư", items: [
   ["Please let me know if you have any questions.", "Nếu có câu hỏi, xin hãy cho tôi biết."],
   ["Looking forward to your reply.", "Mong nhận phản hồi của bạn."],
   ["Best regards, / Kind regards,", "Trân trọng,"]
  ]}
 ],
 dialogue: { ctx: "Email mẫu gửi khách báo trễ hạn.", lines: [
  ["Subject", "Update on release schedule: new date proposed"],
  ["Body", "Hi Sarah,\n\nThanks for your patience. I'm writing to give you an update on the v2.1 release.\n\nDuring final testing, we found a data-sync issue that could affect existing orders. Fixing it properly will take about three more days, so we'd like to move the release from Oct 10 to Oct 14.\n\nWhat we're doing: (1) the fix is already in progress, (2) we'll run a full regression test, (3) I'll send a daily progress update.\n\nCould you please confirm whether Oct 14 works for your team by Thursday?\n\nI apologize for the inconvenience and appreciate your understanding.\n\nKind regards,\nDiep"]
 ]},
 vocab: [
  ["follow up", "theo dõi/tiếp nối", "I'll follow up next week."],
  ["in the loop", "được cập nhật thông tin", "Please keep me in the loop."],
  ["scope", "phạm vi", "That's out of scope."],
  ["ETA", "thời gian dự kiến", "What's the ETA for the fix?"],
  ["FYI / ASAP / EOD", "để bạn biết / sớm nhất / cuối ngày", "I'll send it by EOD."],
  ["loop in", "kéo thêm người vào", "I've looped in our QA lead."]
 ],
 mistakes: [
  ["I want you to send me the file immediately.", "Could you please send me the file when you get a chance?", "Giọng ra lệnh nghe thô trong email công việc."],
  ["Please kindly do the needful.", "Please let me know once it's done.", "'do the needful' nghe cổ và gượng."],
  ["Sorry for my bad English.", "(bỏ câu này)", "Không cần xin lỗi; viết rõ ràng là đủ."]
 ],
 quiz: [
  { q: "Cách mềm nhất để nhờ việc:", opts: ["Send me the file.", "Could you please send me the file?", "You must send the file."], a: 1, why: "Could you please... lịch sự." },
  { q: "'Please keep me in the ___.'", opts: ["loop", "circle", "round"], a: 0, why: "in the loop = được thông tin." },
  { q: "Từ chối yêu cầu ngoài phạm vi:", opts: ["No, we won't do it.", "I'm afraid that's outside the current scope.", "That is not our job."], a: 1, why: "Giữ lịch sự + nêu lý do phạm vi." }
 ],
 task: "Viết email 120 từ cho khách: báo lỗi môi trường làm trễ 2 ngày, đề xuất ngày mới, yêu cầu xác nhận. Dùng ít nhất 3 cụm ở trên."
},

/* ============ 5 ============ */
{
 id: "u5", level: "L3", icon: "🐞", title: "QA & Bug Reporting", vi: "QA tính năng và báo cáo lỗi",
 goal: "Mô tả lỗi chính xác, tái hiện được, phân loại độ nghiêm trọng, và thảo luận kết quả test với QA/khách.",
 phrases: [
  { h: "Cấu trúc báo lỗi", items: [
   ["Steps to reproduce: 1. Log in as admin. 2. Open the Orders page. 3. Click 'Export'.", "Các bước tái hiện: 1. Đăng nhập admin. 2. Mở trang Orders. 3. Bấm 'Export'."],
   ["Expected result: a CSV file is downloaded.", "Kết quả mong đợi: file CSV được tải xuống."],
   ["Actual result: the page freezes and a 500 error appears.", "Kết quả thực tế: trang đơ và hiện lỗi 500."],
   ["Environment: Chrome 120, Windows 11, staging.", "Môi trường: Chrome 120, Windows 11, staging."]
  ]},
  { h: "Mô tả tần suất & phạm vi", items: [
   ["I can reproduce it consistently.", "Tôi tái hiện được liên tục."],
   ["It happens intermittently, about one in five attempts.", "Lỗi xảy ra chập chờn, khoảng 1/5 lần."],
   ["It only occurs with files larger than 10 MB.", "Chỉ xảy ra với file lớn hơn 10 MB."],
   ["I wasn't able to reproduce it on my machine.", "Tôi không tái hiện được trên máy tôi."]
  ]},
  { h: "Thảo luận lỗi", items: [
   ["This looks like a regression from the last release.", "Có vẻ là lỗi hồi quy từ bản release trước."],
   ["Could you attach the logs and a screenshot?", "Bạn đính kèm log và ảnh chụp màn hình được không?"],
   ["I'll investigate the root cause and update the ticket.", "Tôi sẽ điều tra nguyên nhân gốc và cập nhật ticket."],
   ["It's a minor UI glitch, not a blocker for the release.", "Đây là lỗi giao diện nhỏ, không chặn release."],
   ["This is a critical defect. It causes data loss.", "Đây là lỗi nghiêm trọng, gây mất dữ liệu."]
  ]},
  { h: "Kết quả kiểm thử", items: [
   ["All test cases passed except two edge cases.", "Mọi test case đều pass, trừ hai trường hợp biên."],
   ["The fix has been verified on staging.", "Bản sửa đã được xác nhận trên staging."],
   ["Let's retest after the hotfix is deployed.", "Ta test lại sau khi hotfix được triển khai."]
  ]}
 ],
 dialogue: { ctx: "Dev và QA trao đổi về một bug.", lines: [
  ["QA", "I've logged a bug: the invoice total is wrong when a discount code is applied twice."],
  ["Dev", "Thanks. Can you reproduce it consistently, or is it intermittent?"],
  ["QA", "Consistently. Steps are in the ticket. Expected total is 90, but actual shows 81."],
  ["Dev", "Looks like the discount is applied on the already discounted price. Which environment?"],
  ["QA", "Staging, build 2.4.1. I've attached the network log."],
  ["Dev", "Got it. I think it's a regression from the pricing refactor. I'll investigate the root cause and push a fix today."],
  ["QA", "Great. I'll retest once it's on staging and also cover edge cases like 100% discount."]
 ]},
 vocab: [
  ["reproduce", "tái hiện", "I can't reproduce the bug."],
  ["regression", "lỗi hồi quy", "This is a regression from v2.3."],
  ["edge case", "trường hợp biên", "Test edge cases like empty input."],
  ["severity / priority", "mức nghiêm trọng / ưu tiên", "High severity, low priority."],
  ["root cause", "nguyên nhân gốc", "We found the root cause."],
  ["workaround", "giải pháp tạm", "Use this workaround until the fix ships."],
  ["hotfix", "bản vá nóng", "We shipped a hotfix last night."]
 ],
 mistakes: [
  ["The system is crash.", "The system crashes. / The system crashed.", "Động từ chia đúng thì, không dùng 'is' + động từ nguyên."],
  ["It doesn't work.", "Clicking 'Save' returns a 500 error.", "Mô tả cụ thể hành động và kết quả, tránh chung chung."],
  ["I fixed the bug already.", "I've already fixed the bug.", "Dùng hiện tại hoàn thành với 'already' trong ngữ cảnh kết quả hiện tại."]
 ],
 quiz: [
  { q: "Phần nào mô tả điều ĐÚNG phải xảy ra?", opts: ["Actual result", "Expected result", "Workaround"], a: 1, why: "Expected = mong đợi." },
  { q: "Lỗi xảy ra lúc có lúc không gọi là:", opts: ["intermittent", "consistent", "critical"], a: 0, why: "intermittent = chập chờn." },
  { q: "Lỗi mới xuất hiện sau khi cập nhật code, trước đó chạy tốt:", opts: ["a regression", "a feature", "a workaround"], a: 0, why: "Regression = hồi quy." }
 ],
 task: "Viết một bug report hoàn chỉnh (Title, Environment, Steps, Expected, Actual, Severity) cho lỗi bạn gặp gần đây. Sau đó đọc to lên như đang báo cáo trong họp."
},

/* ============ 6 ============ */
{
 id: "u6", level: "L3", icon: "📄", title: "Technical Documentation", vi: "Viết tài liệu mô tả: README, API, user story, release notes",
 goal: "Viết tài liệu kỹ thuật ngắn gọn, nhất quán, dễ quét: dùng câu mệnh lệnh, thể bị động đúng chỗ, và cấu trúc chuẩn.",
 phrases: [
  { h: "Mô tả mục đích & tổng quan", items: [
   ["This service is responsible for processing payments.", "Dịch vụ này chịu trách nhiệm xử lý thanh toán."],
   ["The module exposes a REST API for managing users.", "Module cung cấp REST API để quản lý người dùng."],
   ["This guide explains how to set up the project locally.", "Hướng dẫn này giải thích cách cài đặt dự án trên máy."]
  ]},
  { h: "Hướng dẫn (câu mệnh lệnh)", items: [
   ["Clone the repository and install the dependencies.", "Clone repo và cài các dependency."],
   ["Set the environment variable DATABASE_URL before starting the app.", "Đặt biến môi trường DATABASE_URL trước khi chạy app."],
   ["Run the migration script, then restart the server.", "Chạy script migrate, rồi khởi động lại server."],
   ["Note: this step is required only on the first run.", "Lưu ý: bước này chỉ cần ở lần chạy đầu."]
  ]},
  { h: "Mô tả API", items: [
   ["Returns a list of orders for the authenticated user.", "Trả về danh sách đơn hàng của người dùng đã xác thực."],
   ["The request body must be valid JSON.", "Body của request phải là JSON hợp lệ."],
   ["If the token is missing or expired, the API responds with 401 Unauthorized.", "Nếu thiếu hoặc hết hạn token, API trả 401 Unauthorized."],
   ["This endpoint is deprecated and will be removed in v3.", "Endpoint này đã lỗi thời và sẽ bị gỡ ở v3."]
  ]},
  { h: "User story & Acceptance criteria", items: [
   ["As a customer, I want to reset my password so that I can regain access.", "Là khách hàng, tôi muốn đặt lại mật khẩu để lấy lại quyền truy cập."],
   ["Given a registered email, when the user submits the form, then a reset link is sent.", "Cho email đã đăng ký, khi người dùng gửi form, thì link đặt lại được gửi."],
   ["The link expires after 30 minutes.", "Link hết hạn sau 30 phút."]
  ]},
  { h: "Release notes", items: [
   ["Added: support for exporting reports as PDF.", "Thêm: hỗ trợ xuất báo cáo PDF."],
   ["Fixed: an issue where the cart total was calculated incorrectly.", "Sửa: lỗi tính sai tổng giỏ hàng."],
   ["Changed: the default page size is now 50.", "Thay đổi: kích thước trang mặc định hiện là 50."]
  ]}
 ],
 dialogue: { ctx: "Mẫu README ngắn.", lines: [
  ["README", "# Order Service\n\nA REST service that manages customer orders.\n\n## Prerequisites\n- Node.js 20+\n- PostgreSQL 15\n\n## Getting started\n1. Clone the repository.\n2. Copy .env.example to .env and fill in the values.\n3. Run `npm install`, then `npm run migrate`.\n4. Start the server with `npm start`. It listens on port 3000.\n\n## Troubleshooting\nIf the app fails to connect to the database, check that DATABASE_URL is set correctly."]
 ]},
 vocab: [
  ["prerequisite", "điều kiện tiên quyết", "List all prerequisites at the top."],
  ["deprecated", "đã lỗi thời", "This method is deprecated."],
  ["endpoint", "điểm cuối API", "Call the /users endpoint."],
  ["payload", "dữ liệu gửi kèm", "The payload must include an id."],
  ["acceptance criteria", "tiêu chí chấp nhận", "Define acceptance criteria before coding."],
  ["backward compatible", "tương thích ngược", "The change is backward compatible."]
 ],
 mistakes: [
  ["You should to run the script.", "Run the script.", "Tài liệu dùng câu mệnh lệnh, ngắn gọn."],
  ["This function is used for get the user.", "This function is used to get the user.", "used to + động từ nguyên mẫu để nói mục đích."],
  ["The API will be returned a list.", "The API returns a list.", "Mô tả hành vi dùng hiện tại đơn, không bị động sai."]
 ],
 quiz: [
  { q: "Câu nào phù hợp nhất trong hướng dẫn cài đặt?", opts: ["You should maybe install dependencies.", "Install the dependencies.", "Dependencies are to be installed by you."], a: 1, why: "Câu mệnh lệnh ngắn gọn." },
  { q: "'This method is ___ and will be removed.'", opts: ["deprecated", "depreciated", "deleted"], a: 0, why: "deprecated là thuật ngữ kỹ thuật." },
  { q: "Mẫu user story chuẩn:", opts: ["As a user, I want X so that Y.", "User wants X because Y.", "I need to do X for Y."], a: 0, why: "As a / I want / so that." }
 ],
 task: "Viết README 10 dòng cho dự án nhỏ của bạn gồm: mô tả, prerequisites, getting started, troubleshooting. Nhờ đồng nghiệp đọc và thử làm theo."
},

/* ============ 7 ============ */
{
 id: "u7", level: "L4", icon: "🤝", title: "Answering Client Questions", vi: "Trả lời thắc mắc của khách hàng",
 goal: "Trả lời tự tin cả khi chưa biết chắc: tạo thời gian suy nghĩ, trả lời thẳng, từ chối khéo, quản lý kỳ vọng.",
 phrases: [
  { h: "Câu giờ khi cần suy nghĩ", items: [
   ["That's a great question. Let me think about that for a moment.", "Câu hỏi hay. Để tôi suy nghĩ chút."],
   ["Let me double-check and get back to you with an accurate answer.", "Để tôi kiểm tra lại rồi phản hồi chính xác."],
   ["I don't have the exact figure on hand, but I'll confirm by end of day.", "Tôi chưa có số liệu chính xác, nhưng sẽ xác nhận trước cuối ngày."]
  ]},
  { h: "Trả lời thẳng", items: [
   ["Yes, that's supported out of the box.", "Có, tính năng đó hỗ trợ sẵn."],
   ["Short answer: yes, but it requires an additional configuration.", "Trả lời ngắn: có, nhưng cần cấu hình thêm."],
   ["Technically it's possible, but it would take about two weeks.", "Về mặt kỹ thuật là được, nhưng mất khoảng hai tuần."],
   ["To be honest, I wouldn't recommend that approach, because...", "Thật lòng, tôi không khuyến nghị cách đó vì..."]
  ]},
  { h: "Quản lý kỳ vọng", items: [
   ["Based on our current velocity, we can deliver this in two sprints.", "Dựa trên tốc độ hiện tại, ta giao được trong hai sprint."],
   ["That would impact the timeline. Here are the options.", "Điều đó ảnh hưởng tiến độ. Đây là các phương án."],
   ["We can prioritize this if we move another feature to the next release.", "Ta ưu tiên việc này được nếu dời tính năng khác sang bản sau."],
   ["I'd like to set the right expectations here.", "Tôi muốn thống nhất kỳ vọng cho đúng ở đây."]
  ]},
  { h: "Từ chối / ngoài phạm vi", items: [
   ["That's currently out of scope, but I can raise a change request.", "Hiện việc đó ngoài phạm vi, nhưng tôi có thể tạo change request."],
   ["Unfortunately we can't commit to that without further analysis.", "Rất tiếc, ta chưa thể cam kết nếu chưa phân tích thêm."],
   ["What I can offer is a simplified version for this release.", "Điều tôi có thể đề nghị là bản đơn giản cho đợt này."]
  ]},
  { h: "Xin lỗi & lấy lại niềm tin", items: [
   ["I apologize for the confusion. Let me clarify.", "Xin lỗi vì sự nhầm lẫn. Để tôi làm rõ."],
   ["You're right, we should have communicated that earlier.", "Bạn nói đúng, lẽ ra ta nên báo sớm hơn."],
   ["Here's what we're doing to prevent this from happening again.", "Đây là việc chúng tôi làm để tránh tái diễn."]
  ]}
 ],
 dialogue: { ctx: "Khách hỏi thêm tính năng sát ngày release.", lines: [
  ["Client", "Can we add a dark mode before the launch next month?"],
  ["You", "That's a great question. Technically it's possible, but let me be transparent about the impact."],
  ["Client", "How big is it?"],
  ["You", "Roughly 8 to 10 days including testing across all screens. Right now our sprint is full with the payment feature."],
  ["Client", "So can't you do both?"],
  ["You", "Not without risking quality. We have two options: one, add dark mode and move the reports module to the next release; two, keep the current scope and deliver dark mode in the first update after launch. Which would you prefer?"],
  ["Client", "Let me discuss with my team."],
  ["You", "Of course. I'll send a short summary of both options so you can share it internally."]
 ]},
 vocab: [
  ["out of the box", "có sẵn, không cần tùy chỉnh", "SSO is supported out of the box."],
  ["change request (CR)", "yêu cầu thay đổi", "We'll log it as a change request."],
  ["velocity", "tốc độ làm việc của team", "Our velocity is 30 points per sprint."],
  ["commit to", "cam kết", "We can't commit to that date."],
  ["transparent", "minh bạch", "I want to be transparent about the risks."],
  ["feasible", "khả thi", "Is it feasible within two weeks?"]
 ],
 mistakes: [
  ["No, we can't.", "We can't do that in this release, but we can offer an alternative.", "Luôn kèm phương án thay thế."],
  ["I don't know.", "I don't have that information right now. I'll find out and get back to you.", "Thừa nhận chưa biết nhưng cam kết hành động."],
  ["It's impossible.", "That would be challenging within the current timeline.", "Tránh từ tuyệt đối."]
 ],
 quiz: [
  { q: "Khi chưa chắc câu trả lời, bạn nên nói:", opts: ["I don't know.", "Let me double-check and get back to you.", "Maybe, maybe not."], a: 1, why: "Câu giờ + cam kết phản hồi." },
  { q: "'Yêu cầu thay đổi' trong dự án là:", opts: ["change request", "request change", "changing ask"], a: 0, why: "Thuật ngữ chuẩn." },
  { q: "Từ chối lịch sự khi ngoài phạm vi:", opts: ["That's out of scope, but I can raise a change request.", "That's not our problem.", "We never do that."], a: 0, why: "Từ chối kèm lối đi tiếp." }
 ],
 task: "Chuẩn bị 5 câu hỏi khó khách hay hỏi (deadline, thêm tính năng, chi phí, bảo mật, lỗi). Viết câu trả lời 2-3 câu theo công thức: ghi nhận → sự thật → lựa chọn."
},

/* ============ 8 ============ */
{
 id: "u8", level: "L4", icon: "🎬", title: "Project Demo", vi: "Demo dự án cho khách hàng",
 goal: "Dẫn dắt một buổi demo mạch lạc: mở đầu, lộ trình, thao tác kèm lời nói, xử lý sự cố trực tiếp và kết thúc kêu gọi hành động.",
 phrases: [
  { h: "Mở đầu & lộ trình (signposting)", items: [
   ["Today I'd like to walk you through the new reporting dashboard.", "Hôm nay tôi muốn dẫn bạn qua dashboard báo cáo mới."],
   ["The demo will take about 20 minutes, followed by Q&A.", "Buổi demo khoảng 20 phút, sau đó là hỏi đáp."],
   ["I'll cover three areas: user management, reporting, and notifications.", "Tôi sẽ trình bày ba phần: quản lý người dùng, báo cáo, thông báo."],
   ["Feel free to interrupt me at any point.", "Cứ ngắt lời tôi bất cứ lúc nào."]
  ]},
  { h: "Dẫn dắt khi thao tác", items: [
   ["As you can see, the data updates in real time.", "Như bạn thấy, dữ liệu cập nhật theo thời gian thực."],
   ["Let me show you how this works.", "Để tôi cho bạn xem cách hoạt động."],
   ["Notice how the filters apply instantly.", "Hãy để ý các bộ lọc áp dụng ngay."],
   ["I'm going to click on 'Create order' and fill in the form.", "Tôi sẽ bấm 'Create order' và điền form."],
   ["Moving on to the next feature...", "Chuyển sang tính năng kế tiếp..."]
  ]},
  { h: "Nhấn mạnh giá trị", items: [
   ["This saves your team roughly two hours per week.", "Việc này giúp team tiết kiệm khoảng hai giờ mỗi tuần."],
   ["The key benefit here is consistency across all branches.", "Lợi ích chính là tính nhất quán giữa các chi nhánh."],
   ["This addresses the pain point you mentioned last time.", "Điều này giải quyết khó khăn bạn nêu lần trước."]
  ]},
  { h: "Khi demo gặp sự cố", items: [
   ["Apologies, it seems the connection is slow. Let me refresh.", "Xin lỗi, kết nối có vẻ chậm. Để tôi tải lại."],
   ["That's not the expected behavior. Let me note it down and we'll look into it.", "Đó không phải hành vi mong đợi. Tôi ghi lại để kiểm tra."],
   ["While that loads, let me show you the screenshot of the result.", "Trong lúc tải, để tôi cho xem ảnh kết quả."],
   ["We're running this on a test environment, so performance will be better in production.", "Ta đang chạy trên môi trường test nên bản thật sẽ nhanh hơn."]
  ]},
  { h: "Kết thúc & bước tiếp theo", items: [
   ["To wrap up, we covered A, B and C.", "Tóm lại, ta đã đi qua A, B và C."],
   ["Any questions or feedback so far?", "Bạn có câu hỏi hay góp ý nào chưa?"],
   ["The next step is for your team to try it on staging and send feedback by Friday.", "Bước tiếp theo là team bạn dùng thử trên staging và gửi phản hồi trước thứ Sáu."]
  ]}
 ],
 dialogue: { ctx: "Đoạn demo màn hình báo cáo.", lines: [
  ["You", "Good morning everyone. Today I'd like to walk you through the new reporting module. It should take about 15 minutes, and please feel free to interrupt me with questions."],
  ["You", "Let's start with the main dashboard. As you can see, the key metrics are on top: revenue, orders and returns. Notice how the filters apply instantly when I select 'Last 30 days'."],
  ["Client", "Can we export this as Excel?"],
  ["You", "Good question. Let me show you. I'll click 'Export' and choose Excel... and there it is. This addresses the pain point you mentioned about manual reporting."],
  ["You", "Hmm, the chart is taking longer than usual. Apologies, we're on a test environment. While it loads, let me move on to scheduled reports."],
  ["You", "To wrap up, we covered the dashboard, export and scheduled reports. The next step is for your team to test it on staging and send feedback by Friday. Any questions?"]
 ]},
 vocab: [
  ["walk through", "dẫn qua từng bước", "I'll walk you through the flow."],
  ["pain point", "điểm khó khăn của khách", "It solves a real pain point."],
  ["real time", "thời gian thực", "Updates are shown in real time."],
  ["wrap up", "kết thúc", "Let's wrap up with next steps."],
  ["staging", "môi trường thử nghiệm", "Please test on staging first."],
  ["feedback", "phản hồi", "We'd love your feedback."]
 ],
 mistakes: [
  ["I will demo you the system.", "I will show you the system. / I'll demo the system for you.", "'demo' thường không nhận người làm tân ngữ trực tiếp."],
  ["Now I click here.", "Now I'm going to click here.", "Báo trước thao tác để người xem theo kịp."],
  ["(Im lặng khi trang tải)", "While that loads, let me explain...", "Lấp khoảng trống bằng giải thích."]
 ],
 quiz: [
  { q: "Cụm nào dùng để mở đầu và dẫn lộ trình?", opts: ["Today I'd like to walk you through...", "Today I demo you...", "Today I am showing to you..."], a: 0, why: "walk someone through." },
  { q: "Demo bị chậm, bạn nên:", opts: ["Im lặng chờ.", "Xin lỗi ngắn gọn và giải thích trong lúc tải.", "Tắt chia sẻ màn hình."], a: 1, why: "Giữ nhịp và sự tự tin." },
  { q: "'This ___ the pain point you mentioned.'", opts: ["addresses", "answers to", "responses"], a: 0, why: "address a pain point." }
 ],
 task: "Soạn kịch bản demo 5 phút cho tính năng bạn vừa làm: Mở đầu (30s) → 3 thao tác kèm lời dẫn → Giá trị → Kết thúc. Quay video màn hình và tự đánh giá."
},

/* ============ 9 ============ */
{
 id: "u9", level: "L5", icon: "📊", title: "Sprint Review, Estimation & Negotiation", vi: "Sprint review, ước lượng và đàm phán",
 goal: "Trình bày kết quả sprint, ước lượng có căn cứ, thương lượng deadline/phạm vi mà vẫn giữ quan hệ.",
 phrases: [
  { h: "Báo cáo sprint", items: [
   ["We completed 28 out of 32 story points this sprint.", "Sprint này ta hoàn thành 28/32 story point."],
   ["Two items spilled over due to unexpected dependencies.", "Hai mục bị trượt sang sprint sau do phụ thuộc phát sinh."],
   ["The main highlight was shipping the SSO integration ahead of schedule.", "Điểm nổi bật là tích hợp SSO xong sớm hơn kế hoạch."]
  ]},
  { h: "Ước lượng có căn cứ", items: [
   ["My rough estimate is three to five days, depending on the API's complexity.", "Ước lượng sơ bộ của tôi là 3–5 ngày, tùy độ phức tạp của API."],
   ["That estimate assumes the requirements don't change.", "Ước lượng đó giả định yêu cầu không đổi."],
   ["There's a risk that third-party approval will delay us.", "Có rủi ro bên thứ ba duyệt chậm làm ta trễ."],
   ["We should add a buffer of about 20% for unknowns.", "Nên cộng khoảng 20% dự phòng cho ẩn số."]
  ]},
  { h: "Đàm phán deadline & phạm vi", items: [
   ["If the deadline is fixed, we'll need to reduce the scope.", "Nếu hạn chót cố định, ta phải thu hẹp phạm vi."],
   ["Would you be open to phasing the release?", "Bạn có chấp nhận chia nhỏ đợt release không?"],
   ["I understand the urgency. Here's what I can commit to.", "Tôi hiểu độ gấp. Đây là điều tôi cam kết được."],
   ["Let's find a middle ground.", "Hãy tìm điểm giữa."],
   ["I'd rather under-promise and over-deliver than the other way around.", "Tôi muốn hứa ít, giao nhiều hơn là ngược lại."]
  ]},
  { h: "Retrospective", items: [
   ["What went well, what didn't, and what can we improve?", "Điều gì tốt, chưa tốt, và ta cải thiện gì?"],
   ["I'd like to suggest we agree on a clear definition of done.", "Tôi đề xuất thống nhất 'definition of done' rõ ràng."],
   ["Let's focus on the process, not on individuals.", "Hãy tập trung vào quy trình, không vào cá nhân."]
  ]}
 ],
 dialogue: { ctx: "Khách muốn dời hạn lên sớm hơn 2 tuần.", lines: [
  ["Client", "We've just learned that the exhibition is two weeks earlier. Can you deliver by the 15th instead of the 30th?"],
  ["You", "I understand the urgency, and I want to help. Let me be straightforward: delivering everything by the 15th isn't realistic without compromising quality."],
  ["Client", "But we have a fixed date."],
  ["You", "Understood. If the date is fixed, then the scope needs to flex. What I can commit to is the core booking flow and payment by the 15th. The admin reports and the email templates would follow by the 30th."],
  ["Client", "Would the core flow be fully tested?"],
  ["You", "Yes, fully tested. And to protect that, I'd suggest we freeze the requirements for the core flow today. Would that work?"],
  ["Client", "That's acceptable. Send me the revised plan."]
 ]},
 vocab: [
  ["spill over", "trượt sang kỳ sau", "Two tickets spilled over."],
  ["buffer", "thời gian dự phòng", "We included a buffer."],
  ["phased release", "release theo giai đoạn", "A phased release reduces risk."],
  ["definition of done", "tiêu chí hoàn thành", "Agree on the definition of done."],
  ["middle ground", "điểm giữa", "Let's find a middle ground."],
  ["compromise (quality)", "đánh đổi/ảnh hưởng chất lượng", "We won't compromise on security."]
 ],
 mistakes: [
  ["It's impossible by that date.", "Delivering everything by that date isn't realistic, but here's what we can do.", "Tránh tuyệt đối, đưa phương án."],
  ["We will try our best.", "We can commit to X by Y; Z depends on A.", "Cam kết cụ thể thay vì lời hứa mơ hồ."],
  ["The reason is because...", "The reason is that... / It's because...", "Không dùng 'reason is because'."]
 ],
 quiz: [
  { q: "Thương lượng khi hạn cố định:", opts: ["Then the scope needs to flex.", "We will not do it.", "You must change the date."], a: 0, why: "Cân bằng thời gian – phạm vi." },
  { q: "'The reason is ___ we lack test data.'", opts: ["because", "that", "for"], a: 1, why: "The reason is that..." },
  { q: "Tiêu chí hoàn thành của một task:", opts: ["definition of done", "finish rule", "end note"], a: 0, why: "Thuật ngữ Agile." }
 ],
 task: "Đóng vai: khách muốn thêm 3 tính năng nhưng hạn không đổi. Viết/nói phương án 'cắt – chia – dời' trong 90 giây, giữ giọng điệu hợp tác."
},

/* ============ 10 ============ */
{
 id: "u10", level: "L5", icon: "🚨", title: "Incident Communication & Post-mortem", vi: "Báo cáo sự cố và post-mortem",
 goal: "Truyền đạt sự cố rõ ràng, bình tĩnh cho cả kỹ thuật và phi kỹ thuật; viết post-mortem không đổ lỗi.",
 phrases: [
  { h: "Thông báo sự cố ban đầu", items: [
   ["We're currently investigating an issue affecting checkout.", "Chúng tôi đang điều tra sự cố ảnh hưởng thanh toán."],
   ["Some users may experience errors when placing orders.", "Một số người dùng có thể gặp lỗi khi đặt hàng."],
   ["We'll provide an update within 30 minutes.", "Chúng tôi sẽ cập nhật trong 30 phút."]
  ]},
  { h: "Cập nhật tiến độ xử lý", items: [
   ["We've identified the root cause and are working on a fix.", "Đã xác định nguyên nhân gốc và đang sửa."],
   ["As a temporary mitigation, we've rolled back the last deployment.", "Biện pháp giảm thiểu tạm: đã rollback bản deploy gần nhất."],
   ["Service has been restored. We're monitoring closely.", "Dịch vụ đã phục hồi. Chúng tôi đang theo dõi sát."]
  ]},
  { h: "Giải thích cho người phi kỹ thuật", items: [
   ["In simple terms, a database connection limit was reached.", "Nói đơn giản, hệ thống chạm giới hạn kết nối cơ sở dữ liệu."],
   ["No customer data was lost or exposed.", "Không có dữ liệu khách hàng bị mất hay lộ."],
   ["The impact lasted about 40 minutes and affected roughly 3% of requests.", "Ảnh hưởng kéo dài ~40 phút, khoảng 3% request."]
  ]},
  { h: "Post-mortem (không đổ lỗi)", items: [
   ["The incident was triggered by a configuration change that wasn't validated.", "Sự cố do thay đổi cấu hình chưa được kiểm tra."],
   ["There was no alert for this failure mode, which delayed detection.", "Không có cảnh báo cho dạng lỗi này nên phát hiện chậm."],
   ["Action items: add validation, add an alert, update the runbook.", "Việc cần làm: thêm validate, thêm cảnh báo, cập nhật runbook."],
   ["We're treating this as a learning opportunity, not assigning blame.", "Ta coi đây là cơ hội học hỏi, không quy trách nhiệm."]
  ]}
 ],
 dialogue: { ctx: "Tin nhắn cập nhật sự cố gửi khách.", lines: [
  ["10:05", "We're investigating reports of errors during checkout. Some users may be unable to complete payments. Next update at 10:35."],
  ["10:30", "We've identified the cause: a recent configuration change overloaded the payment gateway connection pool. We're rolling back the change."],
  ["10:50", "The rollback is complete and checkout is working normally. We'll continue monitoring for the next hour."],
  ["Next day", "Summary: between 10:00 and 10:40 UTC, about 3% of checkout requests failed. No data was lost. Root cause: unvalidated config change. Actions: (1) add config validation in CI, (2) add alert on connection pool saturation, (3) update the rollback runbook. Owner and dates are attached."]
 ]},
 vocab: [
  ["mitigation", "biện pháp giảm thiểu", "The mitigation was a rollback."],
  ["root cause analysis (RCA)", "phân tích nguyên nhân gốc", "We'll publish an RCA."],
  ["rollback", "quay về bản trước", "We rolled back the release."],
  ["runbook", "tài liệu hướng dẫn xử lý", "Update the runbook."],
  ["blameless", "không đổ lỗi", "We run blameless post-mortems."],
  ["degraded", "suy giảm chất lượng", "Service was degraded."]
 ],
 mistakes: [
  ["John made a mistake and broke production.", "A change was deployed without validation, which caused the outage.", "Mô tả hệ thống/quy trình, không nêu tên người."],
  ["The server is down because something wrong.", "The server went down because the connection pool was exhausted.", "Nêu nguyên nhân cụ thể."],
  ["We are fixing, please wait.", "We're working on a fix and will update you in 30 minutes.", "Kèm mốc thời gian cập nhật."]
 ],
 quiz: [
  { q: "Post-mortem tốt nên:", opts: ["Nêu tên người gây lỗi.", "Tập trung vào quy trình và hành động cải thiện.", "Tránh nói về nguyên nhân."], a: 1, why: "Blameless." },
  { q: "'As a temporary ___, we rolled back.'", opts: ["mitigation", "solving", "medicine"], a: 0, why: "mitigation." },
  { q: "Cập nhật sự cố cần có:", opts: ["Mốc thời gian cập nhật tiếp theo", "Lời hứa 'sẽ không bao giờ lỗi nữa'", "Thuật ngữ càng nhiều càng tốt"], a: 0, why: "Cho người nhận biết khi nào có tin." }
 ],
 task: "Viết 3 tin cập nhật sự cố (ban đầu, giữa chừng, đã khôi phục) cho một sự cố giả định, mỗi tin tối đa 40 từ, dễ hiểu với người không chuyên."
},

/* ============ 11 ============ */
{
 id: "u11", level: "L5", icon: "🏗️", title: "Presenting Architecture & Trade-offs", vi: "Trình bày kiến trúc và đánh đổi kỹ thuật",
 goal: "Giải thích thiết kế phức tạp rõ ràng cho nhiều đối tượng, lập luận bằng trade-off và bảo vệ quyết định bằng dữ liệu.",
 phrases: [
  { h: "Mô tả kiến trúc", items: [
   ["At a high level, the system consists of three layers.", "Ở mức tổng quan, hệ thống gồm ba tầng."],
   ["Requests first hit the API gateway, which routes them to the relevant service.", "Request đi qua API gateway, rồi được định tuyến tới service phù hợp."],
   ["The services communicate asynchronously via a message queue.", "Các service giao tiếp bất đồng bộ qua hàng đợi tin nhắn."],
   ["This decouples the components, so each can scale independently.", "Điều này tách rời các thành phần để mỗi phần scale độc lập."]
  ]},
  { h: "Trình bày đánh đổi", items: [
   ["The trade-off here is between consistency and availability.", "Sự đánh đổi ở đây là giữa nhất quán và sẵn sàng."],
   ["We opted for X over Y because of operational simplicity.", "Chúng tôi chọn X thay vì Y vì vận hành đơn giản."],
   ["The downside is increased latency under heavy load.", "Nhược điểm là độ trễ tăng khi tải nặng."],
   ["On balance, this is the best fit for our constraints.", "Cân nhắc tổng thể, đây là lựa chọn phù hợp nhất."]
  ]},
  { h: "Bảo vệ quyết định bằng dữ liệu", items: [
   ["Our benchmarks show a 40% reduction in response time.", "Benchmark cho thấy giảm 40% thời gian phản hồi."],
   ["The data suggests that the cache hit rate is above 90%.", "Dữ liệu cho thấy tỷ lệ cache hit trên 90%."],
   ["I'm open to revisiting this decision if the assumptions change.", "Tôi sẵn sàng xem lại nếu giả định thay đổi."]
  ]},
  { h: "Điều chỉnh theo đối tượng", items: [
   ["For the business stakeholders, the key takeaway is lower infrastructure cost.", "Với bên kinh doanh, điểm chính là giảm chi phí hạ tầng."],
   ["For the engineers, I'll go deeper into the failure handling.", "Với kỹ sư, tôi sẽ đi sâu phần xử lý lỗi."],
   ["I'll park the implementation details for the Q&A.", "Chi tiết triển khai tôi để dành cho phần hỏi đáp."]
  ]}
 ],
 dialogue: { ctx: "Giải thích vì sao chọn event-driven cho hệ thống đặt hàng.", lines: [
  ["You", "At a high level, orders flow through three stages: validation, payment and fulfilment. Each stage is a separate service communicating through events."],
  ["CTO", "Why not a simple synchronous call chain? It seems easier."],
  ["You", "It would be easier to build, agreed. The trade-off is resilience. With synchronous calls, a slow payment provider blocks the entire checkout. With events, orders queue up and are processed as soon as the provider recovers."],
  ["CTO", "What's the downside?"],
  ["You", "Two things: eventual consistency, so order status can lag by a few seconds, and more complex debugging. We mitigate the second with distributed tracing. On balance, we felt resilience matters more than simplicity for this use case."],
  ["CTO", "And the data to support it?"],
  ["You", "In load tests, the event-driven version sustained 3x the traffic with no failed orders. I'm happy to share the report."]
 ]},
 vocab: [
  ["decouple", "tách rời", "Events decouple the services."],
  ["eventual consistency", "nhất quán sau cùng", "We accept eventual consistency."],
  ["latency", "độ trễ", "Latency increased under load."],
  ["resilience", "khả năng chịu lỗi", "Resilience is key."],
  ["opt for", "chọn", "We opted for a managed database."],
  ["on balance", "xét tổng thể", "On balance, it's worth it."],
  ["takeaway", "ý chính cần nhớ", "The key takeaway is cost."]
 ],
 mistakes: [
  ["This is better.", "This is better in terms of resilience, though it adds complexity.", "Luôn nêu tiêu chí so sánh."],
  ["We choose X because it is popular.", "We chose X because it meets our latency and operational requirements.", "Lý do phải dựa trên yêu cầu."],
  ["There are two advantage.", "There are two advantages.", "Danh từ số nhiều khi có 'two'."]
 ],
 quiz: [
  { q: "Cụm nào mở đầu trình bày tổng quan?", opts: ["At a high level,", "In the deep of the code,", "About the architect,"], a: 0, why: "At a high level." },
  { q: "'We ___ for a queue over direct calls.'", opts: ["opted", "voted", "picked up"], a: 0, why: "opt for." },
  { q: "Cách bảo vệ quyết định tốt nhất:", opts: ["Nêu dữ liệu và giả định, sẵn sàng xem lại.", "Khẳng định đó là cách duy nhất.", "Tránh trả lời."], a: 0, why: "Lý lẽ + khiêm tốn." }
 ],
 task: "Chọn một quyết định kỹ thuật bạn từng đưa ra. Giải thích 3 phút theo trình tự: bối cảnh → lựa chọn → đánh đổi → dữ liệu → rủi ro còn lại."
},

/* ============ 12 ============ */
{
 id: "u12", level: "L5", icon: "🎯", title: "Nuance, Diplomacy & Hard Conversations", vi: "Sắc thái, ngoại giao và cuộc trò chuyện khó",
 goal: "Nâng từ B2 lên C1: dùng hedging, từ nối nâng cao, collocation tự nhiên và xử lý phản hồi tiêu cực, đồng nghiệp khó, khách nóng giận.",
 phrases: [
  { h: "Hedging – nói giảm, tránh tuyệt đối", items: [
   ["It seems that the issue might be related to caching.", "Có vẻ vấn đề có thể liên quan đến cache."],
   ["This would suggest that the query is the bottleneck.", "Điều này gợi ý truy vấn là nút thắt."],
   ["To the best of my knowledge, this has no impact on security.", "Theo hiểu biết của tôi, việc này không ảnh hưởng bảo mật."],
   ["As far as I can tell, the fix works.", "Theo tôi thấy, bản sửa hoạt động."]
  ]},
  { h: "Phản hồi mang tính xây dựng", items: [
   ["One thing that could make this even stronger is...", "Điều có thể làm nó mạnh hơn nữa là..."],
   ["I'd like to flag a potential concern with this approach.", "Tôi muốn nêu một mối lo với cách này."],
   ["Would you mind if I offered a different perspective?", "Bạn có phiền nếu tôi nêu góc nhìn khác?"],
   ["This is good overall. A few suggestions before we merge:", "Nhìn chung tốt. Vài gợi ý trước khi merge:"]
  ]},
  { h: "Xử lý khách/đồng nghiệp bức xúc", items: [
   ["I completely understand your frustration.", "Tôi hoàn toàn hiểu sự bực bội của bạn."],
   ["Let me make sure I've got the full picture before proposing a solution.", "Để tôi nắm toàn cảnh trước khi đề xuất giải pháp."],
   ["I take full responsibility for the delay. Here's the plan to fix it.", "Tôi nhận trách nhiệm về sự chậm trễ. Đây là kế hoạch khắc phục."],
   ["Can we pause for a moment and refocus on what we can control?", "Ta dừng chút và tập trung vào điều ta kiểm soát được nhé?"]
  ]},
  { h: "Từ nối & cấu trúc nâng cao (C1)", items: [
   ["That said, we should still monitor it.", "Dẫu vậy, ta vẫn nên theo dõi."],
   ["Having said that, the risk is manageable.", "Nói vậy nhưng rủi ro vẫn kiểm soát được."],
   ["Not only does this reduce cost, but it also improves reliability.", "Không chỉ giảm chi phí, nó còn tăng độ tin cậy."],
   ["Were we to delay the release, we'd miss the market window.", "Nếu trì hoãn release, ta sẽ lỡ thời điểm thị trường."],
   ["What matters most is that users can complete the task.", "Điều quan trọng nhất là người dùng hoàn thành được tác vụ."]
  ]},
  { h: "Thành ngữ công sở hữu ích", items: [
   ["Let's not reinvent the wheel.", "Đừng phát minh lại bánh xe."],
   ["We're on the same page.", "Chúng ta cùng quan điểm."],
   ["That's a double-edged sword.", "Đó là con dao hai lưỡi."],
   ["We need to cut our losses and move on.", "Ta cần chấp nhận thiệt hại và tiến lên."],
   ["It's a bit of a stretch given the timeline.", "Hơi quá sức so với tiến độ."]
  ]}
 ],
 dialogue: { ctx: "Khách đang tức giận vì bug lặp lại.", lines: [
  ["Client", "This is the third time this bug has come back! I'm losing confidence in your team."],
  ["You", "I completely understand your frustration, and you're right to raise it. Before I suggest anything, let me make sure I have the full picture: the issue is the duplicate invoices, correct?"],
  ["Client", "Yes, and it's costing us money."],
  ["You", "Thank you. I take full responsibility for this. As far as I can tell, our earlier fixes addressed the symptoms rather than the root cause. That said, we now know exactly where it originates."],
  ["Client", "And how can I trust it won't happen again?"],
  ["You", "Fair question. Three things: a permanent fix by Thursday, automated tests that specifically cover this scenario, and a daily check on invoice data for the next two weeks, which I'll report to you personally."],
  ["Client", "Okay. Send me the plan in writing."]
 ]},
 vocab: [
  ["bottleneck", "nút thắt", "The database is the bottleneck."],
  ["flag (a concern)", "nêu/đánh dấu mối lo", "I'd like to flag a risk."],
  ["symptom vs root cause", "triệu chứng vs nguyên nhân gốc", "We fixed the symptom, not the cause."],
  ["manageable", "kiểm soát được", "The risk is manageable."],
  ["double-edged sword", "con dao hai lưỡi", "Automation is a double-edged sword."],
  ["on the same page", "cùng quan điểm", "Let's make sure we're on the same page."]
 ],
 mistakes: [
  ["This will definitely fix everything.", "This should resolve the issue. We'll verify after deployment.", "C1: dùng hedging đúng mức."],
  ["I'm sorry but you are wrong.", "I see it a little differently. Could I explain why?", "Mềm, hợp tác thay vì đối đầu."],
  ["Besides, ... Besides, ... (lặp từ nối)", "Moreover / In addition / What's more / Beyond that", "Đa dạng từ nối để nâng band."]
 ],
 quiz: [
  { q: "Câu nào có hedging phù hợp?", opts: ["It's 100% a cache bug.", "It seems the issue might be related to caching.", "Cache is wrong."], a: 1, why: "seems / might = nói giảm." },
  { q: "'___ having said that, we still need a backup plan.'", opts: ["That said / Having said that", "But so", "Because"], a: 0, why: "Từ nối nhượng bộ C1." },
  { q: "Khách đang bực, câu đầu nên là:", opts: ["Calm down.", "I completely understand your frustration.", "It's not our fault."], a: 1, why: "Ghi nhận cảm xúc trước." }
 ],
 task: "Lấy 5 câu bạn hay nói ở mức B2 (vd: 'I think this is a problem') và viết lại ở mức C1 với hedging + từ nối (vd: 'This could potentially become a bottleneck, so it may be worth addressing early'). Dùng chúng trong tuần này."
}
];

/* ============ Upgrade table & misc ============ */
window.UPGRADES = [
 ["I think it's a problem.", "It could potentially become an issue down the line."],
 ["We can't do it.", "That isn't feasible within the current constraints, but here's an alternative."],
 ["I don't understand.", "Could you elaborate on that? I want to make sure I've got it right."],
 ["The bug is very serious.", "This is a critical defect with significant impact on users."],
 ["We will try to finish.", "We're confident we can deliver the core scope by Friday."],
 ["It's a good idea.", "That's a compelling approach, and it addresses the main bottleneck."],
 ["I agree with you.", "I couldn't agree more. That aligns with what we're seeing in the data."],
 ["Sorry, my mistake.", "Apologies, that's on me. Here's how I'll make sure it doesn't recur."],
 ["Please do it fast.", "Would it be possible to prioritize this? It's blocking the release."],
 ["It is very expensive.", "The cost is a significant consideration, so let's weigh it against the benefit."]
];

window.PRON = [
 ["-ed ending", "worked /wɜːrkt/, deployed /dɪˈplɔɪd/, needed /ˈniːdɪd/", "Phát âm âm cuối -ed (t, d, id). Người Việt hay bỏ."],
 ["-s / -es ending", "requests, bugs, fixes /ˈfɪksɪz/", "Đừng bỏ âm cuối số nhiều và ngôi thứ ba số ít."],
 ["Word stress", "DAta (n) vs daTA; deVElop; priORity; aNAlysis", "Nhấn sai âm tiết làm khó hiểu hơn sai âm."],
 ["th sounds", "think /θ/, the /ð/, through, threshold", "Đặt đầu lưỡi giữa hai hàm răng."],
 ["Final consonants", "code /koʊd/, build, test, fix", "Giữ âm cuối: 'test' không phải 'tes'."],
 ["Tech words", "cache /kæʃ/, queue /kjuː/, SQL /ˈsiːkwəl/ hoặc /ˌes kjuː ˈel/, nginx /ˈendʒɪnˌeks/, Kubernetes /ˌkuːbərˈnetiːz/", "Nghe cách đồng nghiệp bản xứ đọc."]
];

window.PLAN = [
 ["Tuần 1", "Cấp 1", "Học Unit 1–2. Mỗi ngày: 1 standup 60 giây + 3 câu xác nhận trong họp thật."],
 ["Tuần 2", "Cấp 2", "Học Unit 3–4. Viết 2 email thật/ngày bằng cụm trong bài, tự sửa bằng bảng Mistakes."],
 ["Tuần 3", "Cấp 3", "Học Unit 5–6. Viết lại 3 bug report cũ và 1 README bằng tiếng Anh."],
 ["Tuần 4", "Cấp 4", "Học Unit 7–8. Quay video demo 5 phút, nhờ đồng nghiệp góp ý."],
 ["Tuần 5", "Cấp 5", "Học Unit 9–10. Role-play đàm phán deadline và viết 1 post-mortem."],
 ["Tuần 6", "Cấp 5", "Học Unit 11–12. Trình bày một quyết định kiến trúc 3 phút và dùng bảng nâng cấp B2→C1 hằng ngày."]
];
