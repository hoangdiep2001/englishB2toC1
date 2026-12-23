/* Bản dịch tiếng Việt, khớp theo thứ tự câu (đọc) và thứ tự lượt thoại (hội thoại) */
window.READ_VI = {
 r1: [
  "Mỗi sáng lúc 9:30, team sáu người của chúng tôi tụ họp cho buổi standup mười lăm phút.",
  "Mỗi người chia sẻ hôm qua đã làm xong gì, hôm nay dự định làm gì, và có vướng mắc nào không.",
  "Mục đích không phải để báo cáo với quản lý, mà để giúp nhau luôn đồng bộ.",
  "Nếu một cuộc thảo luận kéo dài hơn một phút, chúng tôi thống nhất bàn tiếp riêng với những người liên quan.",
  "Sau standup, các lập trình viên nhận ticket từ bảng sprint, còn product owner trả lời các câu hỏi về yêu cầu.",
  "Buổi chiều, chúng tôi thường có một buổi refinement ngắn, chia các story lớn thành các task nhỏ hơn có thể xong trong một hai ngày.",
  "Thói quen này nghe có vẻ đơn giản nhưng nó tránh được bất ngờ: vấn đề lộ ra sớm và không ai làm một mình quá lâu."
 ],
 r2: [
  "Một pull request tốt kể được một câu chuyện.",
  "Hãy bắt đầu bằng tiêu đề rõ ràng nói thay đổi này làm gì, chứ không phải làm như thế nào.",
  "Trong phần mô tả, hãy nêu bối cảnh: vì sao cần thay đổi này, và bạn đã cân nhắc những phương án nào?",
  "Hãy giữ pull request nhỏ.",
  "Người review khó tập trung khi có hơn 300 dòng code, nên các thay đổi lớn thường chỉ nhận được comment qua loa như 'looks good to me'.",
  "Hãy thêm ảnh chụp màn hình hoặc kết quả test khi thay đổi ảnh hưởng đến giao diện.",
  "Cuối cùng, hãy phản hồi góp ý một cách lịch sự và kịp thời.",
  "Hãy nhớ rằng review là cuộc trao đổi về code, không phải đánh giá con người bạn.",
  "Nếu không đồng ý với một gợi ý, hãy giải thích lý do bình tĩnh và sẵn sàng thỏa hiệp."
 ],
 r3: [
  "Tiêu đề: Re: Bàn giao phiên bản 2.0",
  "Chào ông Carter,",
  "Cảm ơn ông đã nhắn.",
  "Tôi hoàn toàn hiểu mối lo của ông về tiến độ, và tôi muốn minh bạch về tình hình hiện tại.",
  "Trong lần kiểm thử cuối, chúng tôi phát hiện một lỗi có thể làm sai tổng tiền trên một số hóa đơn.",
  "Phát hành phần mềm trong tình trạng này sẽ khiến bộ phận tài chính của ông gặp rủi ro, nên chúng tôi quyết định lùi việc bàn giao ba ngày làm việc.",
  "Ngày mới là thứ Năm, 14 tháng 3.",
  "Để bù cho sự chậm trễ, chúng tôi sẽ cung cấp báo cáo kiểm thử đầy đủ và thêm một buổi đào tạo cho nhân viên của ông, miễn phí.",
  "Ngoài ra, tôi sẽ gửi ông bản cập nhật tiến độ ngắn mỗi sáng cho đến khi phát hành.",
  "Tôi xin lỗi vì sự bất tiện này.",
  "Xin ông cho biết ngày mới có phù hợp không, hoặc ông muốn bàn các phương án khác.",
  "Trân trọng,",
  "Anna Nguyen",
  "Quản lý dự án"
 ],
 r4: [
  "Bạn đã bao giờ sửa xong một lỗi rồi một tháng sau nó lại quay lại chưa?",
  "Điều này thường xảy ra vì team xử lý triệu chứng thay vì nguyên nhân gốc.",
  "Ví dụ, nếu báo cáo hiện hóa đơn trùng, người ta dễ muốn thêm một đoạn kiểm tra để loại bỏ bản trùng.",
  "Màn hình trông đúng trở lại, nhưng vấn đề thật là một race condition tạo ra bản trùng ngay từ đầu vẫn còn đó.",
  "Để tìm nguyên nhân gốc, hãy hỏi 'tại sao' nhiều lần cho đến khi bạn chạm tới thứ thực sự thay đổi được.",
  "Sau đó hãy viết một test tự động fail trước khi sửa và pass sau khi sửa, để lỗi đó không thể âm thầm quay lại.",
  "Cuối cùng, hãy ghi lại những gì bạn học được.",
  "Một ghi chú ngắn trong ticket có thể giúp lập trình viên sau tiết kiệm hàng giờ bối rối."
 ],
 r5: [
  "Nợ kỹ thuật thường được ví như một khoản vay: giao một giải pháp nhanh nhưng chưa hoàn hảo giúp bạn giao hàng sớm hơn, nhưng sau đó bạn trả lãi dưới dạng phát triển chậm hơn và nhiều lỗi hơn.",
  "Giống nợ tài chính, bản thân nó không xấu.",
  "Một startup đang chạy đua với cửa sổ thị trường có thể chấp nhận đường tắt một cách hợp lý, miễn là quyết định đó có chủ ý và việc trả nợ được lên kế hoạch.",
  "Mối nguy nằm ở khoản nợ không được thừa nhận, nó tích tụ âm thầm cho đến khi mọi thay đổi đều rủi ro và tốn kém.",
  "Các team quản lý tốt thì làm cho nó hiển thị: họ ghi các đường tắt đã biết vào backlog, dành một phần cố định mỗi sprint cho refactor, và giải thích các đánh đổi cho các bên liên quan bằng ngôn ngữ kinh doanh, như tốc độ giao hàng và rủi ro, thay vì biệt ngữ kỹ thuật.",
  "Rốt cuộc, câu hỏi không phải là có nên vay nợ hay không, mà là bạn có đủ sức trả lãi hay không."
 ],
 r6: [
  "4.1 Bên Cung cấp phải đảm bảo Dịch vụ sẵn sàng cho Khách hàng ít nhất 99,5% thời gian trong bất kỳ tháng dương lịch nào, không tính bảo trì theo kế hoạch.",
  "4.2 Việc bảo trì theo kế hoạch phải được thông báo cho Khách hàng không ít hơn bảy mươi hai (72) giờ trước và, khi có thể một cách hợp lý, phải diễn ra ngoài giờ làm việc.",
  "4.3 Trong trường hợp độ sẵn sàng thấp hơn mức nêu ở điều 4.1, Khách hàng có quyền nhận tín dụng dịch vụ, tính theo Phụ lục B, với điều kiện gửi yêu cầu bằng văn bản trong vòng ba mươi (30) ngày.",
  "4.4 Bên Cung cấp không chịu trách nhiệm đối với bất kỳ sự cố hay chậm trễ nào do các nguyên nhân ngoài tầm kiểm soát hợp lý của mình, bao gồm nhưng không giới hạn mất điện và sự cố mạng của bên thứ ba."
 ],
 r7: [
  "Các trợ lý lập trình AI đã chuyển từ sự tò mò thành công cụ hằng ngày trong một thời gian ngắn đáng kinh ngạc.",
  "Người ủng hộ cho rằng chúng loại bỏ việc tẻ nhạt, như code lặp và khung test, giúp kỹ sư tập trung vào thiết kế và giải quyết vấn đề.",
  "Người hoài nghi phản bác rằng code sinh ra có thể trông thuyết phục nhưng che giấu lỗi tinh vi, và các lập trình viên junior dựa vào nó quá nhiều có thể không bao giờ xây được trực giác để phát hiện chúng.",
  "Cả hai phe đều có lý.",
  "Bằng chứng cho đến nay cho thấy lợi ích lớn nhất khi lập trình viên đã hiểu vấn đề và coi kết quả là bản nháp để xem xét kỹ, chứ không phải đáp án để tin tưởng.",
  "Các team làm tốt với những công cụ này thường áp dụng quy ước rõ ràng: mọi thay đổi do AI sinh ra đều được review kỹ như của đồng nghiệp, và không ai giao code mà mình không giải thích được."
 ],
 r8: [
  "Dự án nào rồi cũng gặp một stakeholder khắt khe, không rõ ràng hoặc đơn giản là không hài lòng.",
  "Phản xạ theo bản năng là phòng thủ: giải thích vì sao team không có lỗi.",
  "Điều này hiếm khi có ích.",
  "Cách hiệu quả hơn bắt đầu bằng việc lắng nghe.",
  "Hãy để người đó mô tả vấn đề đầy đủ không bị ngắt lời, rồi tóm tắt lại bằng lời của bạn để cho thấy bạn đã hiểu.",
  "Sự bực bội thường dịu đi khi người ta cảm thấy được lắng nghe.",
  "Tiếp theo, hãy tách cảm xúc khỏi vấn đề: ghi nhận cảm xúc nhưng tập trung cuộc thảo luận vào sự thật và các phương án.",
  "Thay vì hứa mọi thứ, hãy đưa ra kế hoạch thực tế với ngày và người phụ trách rõ ràng, và thẳng thắn về những điều không thể làm.",
  "Cuối cùng, hãy theo dõi bằng văn bản.",
  "Một tin nhắn ngắn xác nhận các việc đã thống nhất giúp tránh hiểu lầm và xây dựng uy tín mà các mối quan hệ khó cần có."
 ]
};

window.SCENE_VI = {
 s1: [
  "Chào buổi sáng! Phần upload avatar tới đâu rồi?",
  "Chào. Tôi xong khoảng 70%, nhưng đang bị chặn vì chưa có quyền vào S3 bucket trên staging.",
  "Ồ, bạn đã tạo ticket cho DevOps chưa?",
  "Chưa. Tôi không chắc nên hỏi ai. Bạn biết ai quản lý phân quyền không?",
  "Có, là Hùng. Tôi sẽ nhắn anh ấy trong kênh và thêm bạn vào thread.",
  "Tuyệt quá, cảm ơn. Trong lúc chờ tôi sẽ viết unit test để không bị rảnh.",
  "Kế hoạch hay. Nếu đến trưa vẫn chưa xong thì báo tôi, mình sẽ đẩy lên lead.",
  "Ok. Cảm ơn bạn đã báo trước về Hùng."
 ],
 s2: [
  "Spec ghi là người dùng có thể xuất báo cáo và nó phải nhanh.",
  "Bạn làm rõ 'nhanh' nghĩa là gì giúp tôi? Vài giây hay một phút cũng chấp nhận được?",
  "Câu hỏi hay. Tôi nghĩ dưới mười giây cho tối đa mười nghìn dòng.",
  "Hiểu rồi. Còn các lần xuất lớn hơn thì sao? Giới hạn hay chạy nền rồi gửi email?",
  "Hmm, tôi chưa nghĩ tới. Khách có nhắc một số chi nhánh có tới một trăm nghìn dòng.",
  "Vậy tôi đề xuất chạy job nền kèm thông báo qua email. Để chắc là tôi hiểu: đồng bộ cho xuất nhỏ, bất đồng bộ cho xuất lớn, đúng không?",
  "Chính xác. Bạn ghi vào ticket để khách xác nhận được không?",
  "Được. Chiều nay tôi sẽ cập nhật tiêu chí chấp nhận và tag bạn review."
 ],
 s3: [
  "Tôi vừa tạo một bug: tổng hóa đơn sai khi áp mã giảm giá hai lần.",
  "Cảm ơn. Bạn tái hiện được liên tục hay chỉ thỉnh thoảng?",
  "Liên tục. Tổng đúng phải là chín mươi nhưng hiện tám mươi mốt. Các bước nằm trong ticket, build 2.4.1 trên staging.",
  "Có vẻ lần giảm thứ hai áp lên giá đã giảm. Tôi nghi là lỗi hồi quy từ đợt refactor phần giá.",
  "Nghe hợp lý, vì bản trước vẫn chạy đúng. Bạn thấy mức độ nghiêm trọng thế nào?",
  "Nghiêm trọng cao vì liên quan đến tiền, nhưng chỉ khi kết hợp hai mã nên có thể ưu tiên trung bình.",
  "Tôi xin phản biện chút. Bên marketing của khách định chạy chiến dịch giảm giá kép vào tuần sau.",
  "Vậy thì khác rồi. Nó là blocker cho chiến dịch. Tôi sẽ điều tra nguyên nhân gốc và đẩy bản sửa hôm nay.",
  "Tuyệt. Tôi sẽ test lại ngay khi nó lên staging và thêm các trường hợp biên như giảm một trăm phần trăm."
 ],
 s4: [
  "Cảm ơn về pull request. Nhìn chung tốt, nhưng tôi muốn nêu một mối lo về lớp cache mới.",
  "Chắc chắn rồi, bạn cứ nói. Điều gì làm bạn băn khoăn?",
  "Bạn đang cache quyền người dùng tới hai mươi bốn giờ. Nếu admin gỡ vai trò của ai đó thì họ vẫn giữ quyền truy cập cả ngày.",
  "Ý đó hợp lý. Lý do của tôi là quyền hiếm khi đổi và database đang bị truy vấn dồn dập.",
  "Tôi hiểu quan điểm của bạn. Nhưng về mặt bảo mật, tôi không thoải mái với khoảng thời gian đó.",
  "Nếu giữ cache nhưng hủy cache mỗi khi vai trò thay đổi thì sao? Như vậy vừa được hiệu năng vừa không bị dữ liệu cũ.",
  "Được với tôi, miễn là việc hủy cache có test bao phủ.",
  "Đồng ý. Tôi sẽ thêm hủy cache và test, rồi yêu cầu bạn review lại.",
  "Hoàn hảo. Cảm ơn bạn đã cởi mở với góp ý."
 ],
 s5: [
  "Bắt đầu nhé. Sprint này ta có sức chứa ba mươi hai story point. Ưu tiên hàng đầu của khách là tính năng thanh toán.",
  "Thanh toán khá lớn. Riêng nó tôi ước lượng mười ba point, vì có tích hợp bên thứ ba.",
  "Tôi đồng ý, và tôi bổ sung một rủi ro: sandbox của cổng thanh toán đang không ổn định, có thể làm chậm việc test.",
  "Đã ghi nhận. Bạn cần gì để giảm rủi ro đó?",
  "Một tài khoản test được xác nhận trước thứ Tư, và khoảng hai mươi phần trăm dự phòng trong ước lượng.",
  "Ok, hôm nay tôi sẽ đòi khách tài khoản đó. Nam, còn gì khác nhét vừa cùng thanh toán?",
  "Trang profile tám point và cài đặt thông báo năm point. Như vậy là hai mươi sáu, còn chút chỗ cho bug.",
  "Tốt. Vậy ta cam kết thanh toán, profile và thông báo, còn module báo cáo là mục mở rộng nếu còn thời gian.",
  "Nghe hợp lý. Ta cũng thống nhất định nghĩa hoàn thành, gồm review code và test tự động được không?",
  "Chắc chắn. Tôi sẽ thêm nó vào bảng sprint để mọi người cùng quan điểm."
 ],
 s6: [
  "Khách muốn có đăng nhập một lần (SSO) trước cuối sprint này. Các bạn làm được không?",
  "Tôi muốn giúp, nhưng nói thẳng: SSO đụng tới xác thực toàn ứng dụng. Ước lượng sơ bộ của tôi là tám đến mười ngày, tùy nhà cung cấp danh tính của họ.",
  "Ta chỉ còn năm ngày làm việc. Có cách nào nén lại không?",
  "Ta có thể bỏ qua việc migrate người dùng hiện có, nhưng khách hàng hiện tại sẽ không có SSO.",
  "Với bản phát hành đầu thì có lẽ chấp nhận được. Còn gì nữa?",
  "Thu hẹp phạm vi: chỉ hỗ trợ một nhà cung cấp và dời trang cài đặt admin. Rủi ro là nếu yêu cầu của họ đổi thì ta sẽ trễ.",
  "Tôi hiểu, nhưng khách có hạn chót cố định. Nếu tôi đóng băng yêu cầu của họ, các bạn có cam kết được không?",
  "Nếu yêu cầu được đóng băng hôm nay và thông tin nhà cung cấp tới trước ngày mai, tôi cam kết luồng đăng nhập cốt lõi trong năm ngày. Phần còn lại tôi không hứa được.",
  "Tôi cũng đề nghị nói rõ những gì không bao gồm, để không có bất ngờ khi giao.",
  "Hợp lý. Hãy ghi lại phạm vi rút gọn và các giả định, chiều nay tôi sẽ trình bày với khách."
 ],
 s7: [
  "Chào buổi sáng ông Carter. Cảm ơn ông đã tham gia. Hôm nay đồng nghiệp của tôi sẽ dẫn ông đi qua module báo cáo mới, và chúng ta sẽ để thời gian cho câu hỏi.",
  "Chào buổi sáng. Tôi rất mong chờ. Chúng tôi đã đợi cái này lâu rồi.",
  "Cảm ơn. Để tôi chia sẻ màn hình. Ông thấy dashboard chưa? Như ông thấy, các chỉ số chính ở trên cùng: doanh thu, đơn hàng và hàng trả.",
  "Vâng, tôi thấy. Có lọc theo chi nhánh được không? Các quản lý khu vực chỉ quan tâm số liệu của họ.",
  "Câu hỏi hay. Hãy để ý các bộ lọc áp dụng ngay khi tôi chọn chi nhánh. Tôi chọn chi nhánh Hà Nội.",
  "Hmm, số liệu trông giống như trước. Nó chạy chưa vậy?",
  "Xin lỗi, đó không phải hành vi mong đợi. Để tôi tải lại trang.",
  "Nếu tôi được xen vào: ta đang ở môi trường test và cache thỉnh thoảng bị cũ. Tôi sẽ ghi nhận và kiểm tra sau buổi demo.",
  "Cảm ơn. Giờ đã cập nhật. Ông thấy số liệu Hà Nội khác rồi. Nhân tiện, tôi sẽ cho xem cách xuất ra Excel.",
  "Rất hữu ích. Có thể lên lịch xuất không, ví dụ mỗi thứ Hai lúc 8 giờ sáng?",
  "Đó là một trường hợp sử dụng tuyệt vời. Chúng tôi hỗ trợ được. Về kỹ thuật khoảng hai ngày công, nên có thể đưa vào sprint tới.",
  "Tuyệt. Xin gửi tôi bản tóm tắt bằng văn bản những gì đã xem hôm nay và cả sự cố, để nhóm tôi xem lại.",
  "Tất nhiên. Cuối ngày tôi sẽ gửi bản tóm tắt kèm ảnh chụp màn hình."
 ],
 s8: [
  "Tôi vào thẳng vấn đề. Triển lãm đã dời sớm hơn hai tuần, nên tôi cần hệ thống đặt chỗ chạy vào ngày mười lăm, không phải ba mươi.",
  "Cảm ơn bà Ellis đã báo sớm. Tôi muốn hiểu các ràng buộc trước khi phản hồi. Ngày mười lăm có hoàn toàn cố định không?",
  "Hoàn toàn cố định. Chúng tôi đã in tài liệu có địa chỉ website.",
  "Tôi hiểu độ gấp và tôi muốn giúp. Xin nói minh bạch: giao mọi thứ vào ngày mười lăm là không thực tế nếu không ảnh hưởng chất lượng.",
  "Thật đáng thất vọng. Chúng tôi ký hợp đồng dựa trên kế hoạch ban đầu.",
  "Điều đó hợp lý và chúng tôi rất coi trọng. Chúng tôi có thể đề xuất giao theo giai đoạn. Tech Lead, anh phác thảo điều khả thi được không?",
  "Vâng. Đến ngày mười lăm ta giao được luồng đặt chỗ cốt lõi và thanh toán, đã kiểm thử đầy đủ. Báo cáo admin và mẫu email sẽ theo sau vào ngày ba mươi.",
  "Luồng cốt lõi có thật sự được kiểm thử đầy đủ không? Tôi không thể để lỗi xảy ra trong sự kiện.",
  "Tôi xác nhận được. Chúng tôi sẽ chạy hồi quy đầy đủ và load test với lưu lượng gấp năm lần dự kiến trước khi go-live.",
  "Được rồi. Vậy điều kiện đi kèm là gì? Có tốn thêm tiền không?",
  "Không phát sinh chi phí cho việc chia giai đoạn. Điều kiện là yêu cầu của luồng cốt lõi được đóng băng từ hôm nay, vì mọi thay đổi sẽ đe dọa ngày mười lăm.",
  "Tôi chấp nhận, miễn là các bạn gửi tôi kế hoạch sửa đổi bằng văn bản, có ngày cụ thể.",
  "Rõ. Chúng tôi sẽ gửi trong hai giờ, kèm các giả định và phần ngoài phạm vi."
 ],
 s9: [
  "Khách hàng của chúng tôi không thanh toán được. Mỗi phút đều tốn tiền. Chuyện gì đang xảy ra?",
  "Ông Reyes, tôi hiểu mức độ nghiêm trọng. Chúng tôi xử lý từ mười giờ. Tech lead sẽ báo tình hình mới nhất.",
  "Cảm ơn. Nói đơn giản: từ mười giờ mười, khoảng ba phần trăm request thanh toán bị lỗi. Chúng tôi tin một thay đổi cấu hình gần đây làm quá tải kết nối tới cổng thanh toán.",
  "Các anh 'tin'? Chẳng lẽ không biết?",
  "Theo hiểu biết tốt nhất của chúng tôi thì đúng đó là nguyên nhân, và bằng chứng nhất quán. Chúng tôi sẽ xác nhận sau khi rollback. Kỹ sư DevOps đang làm ngay.",
  "Rollback đang chạy. Tôi dự kiến xong trong khoảng mười phút, sau đó tôi sẽ theo dõi sát tỷ lệ lỗi.",
  "Hy vọng không mất dữ liệu nào chứ? Thông tin thẻ khách, đơn hàng?",
  "Không có dữ liệu khách hàng nào bị mất hay lộ. Các thanh toán lỗi không bị trừ tiền và đơn hàng có thể thử lại.",
  "Đây là sự cố thứ hai trong quý. Tôi đang mất niềm tin vào đội ngũ của các anh.",
  "Ông nói đúng khi nêu điều đó và tôi nhận toàn bộ trách nhiệm. Sau hôm nay, chúng tôi sẽ gửi ông phân tích nguyên nhân gốc đầy đủ trong bốn mươi tám giờ, kèm hành động cụ thể để không lặp lại.",
  "Rollback đã xong và thanh toán hoạt động bình thường. Chúng tôi sẽ tiếp tục theo dõi một giờ tới.",
  "Tôi sẽ chờ báo cáo đó. Và tôi muốn giám đốc của các anh ký duyệt.",
  "Rõ. Ông sẽ có nó, và sáng mai tôi sẽ gọi trực tiếp cho ông để cùng xem."
 ],
 s10: [
  "Được rồi, còn một tuần nữa là ra mắt. Tôi có vài câu hỏi và mong nhận câu trả lời thẳng thắn. Đầu tiên: ta thực sự sẽ sẵn sàng, hay đang tự lừa mình?",
  "Đó là một thách thức hợp lý. Dựa trên hiện trạng, ta đúng tiến độ cho ngày ra mắt, với hai rủi ro đã biết mà chúng tôi sẽ trình bày.",
  "Đó là gì?",
  "Thứ nhất, hiệu năng khi tải cao nhất. Ta đã test tới mười nghìn người dùng đồng thời, nhưng chiến dịch của bà có thể mang tới mười lăm nghìn. Thứ hai, API địa chỉ bên thứ ba có giới hạn tần suất mà ta không kiểm soát được.",
  "Và các anh làm gì với rủi ro thứ nhất?",
  "Chúng tôi chạy thêm load test vào thứ Ba với hai mươi nghìn người dùng và bổ sung auto-scaling. Nếu chịu được, rủi ro cơ bản đã đóng.",
  "Về phía QA, chín mươi sáu phần trăm test case pass. Bốn phần trăm còn lại là lỗi giao diện mức nhẹ. Không còn lỗi nghiêm trọng nào đang mở.",
  "Thế nào là mức nhẹ? Cho tôi một ví dụ.",
  "Ví dụ một nút lệch ba pixel trên điện thoại nhỏ. Nó không ảnh hưởng chức năng nào.",
  "Được. Rủi ro thứ hai: nếu API địa chỉ sập vào ngày ra mắt thì sao?",
  "Chúng tôi đã xây phương án dự phòng: người dùng gõ địa chỉ thủ công và ta xác thực sau. Hơi kém tiện hơn nhưng không ai bị chặn.",
  "Tốt. Câu cuối: nếu mọi thứ hỏng, ta rollback được không?",
  "Được. Chúng tôi có kế hoạch rollback đã thử, mất dưới mười lăm phút, và team sẽ trực trong bốn mươi tám giờ đầu.",
  "Vậy tôi có xu hướng duyệt go-live, với điều kiện tôi nhận kết quả load test thứ Ba trước khi ký.",
  "Đồng ý. Chúng tôi sẽ gửi cho bà vào tối thứ Ba."
 ]
};
