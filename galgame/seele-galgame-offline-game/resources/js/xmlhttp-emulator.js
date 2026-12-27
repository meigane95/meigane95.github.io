xmlData = {
	"./resources/episode/2.xml":`<data>
    <config>
        <ratio>1.7777777</ratio>
    </config>
    <bgms>
    	<bgm name="blackseele" />
		<bgm name="bronyaandseele" />
		<bgm name="inthelab" />
		<bgm name="outthelab" />
		<bgm name="peace"/>
		<bgm name="seelegodie"/>
		<bgm name="seelehahaha"/>
		<bgm name="seelesister"/>
		<bgm name="soundeffectpa"/>
		<bgm name="soundeffectzizi"/>
    </bgms>
    <charactors>
        <charactor name="Raiden Mei" color="white" id="0" src="0.png"/>       
        <charactor name="Raiden Mei" color="white" id="1" src="1.png"/>
        <charactor name="Kiana" color="white" id="2" src="2.png"/>
        <charactor name="Kiana" color="white" id="3" src="3.png"/>
		<charactor name="Kiana" color="white" id="4" src="4.png"/>
		<charactor name="Bronya" color="white" id="5" src="5.png"/>
		<charactor name="Seele" color="white" id="6" src="6.png"/>
		<charactor name="Seele" color="white" id="7" src="7.png"/>
        <charactor name="Raiden Mei" color="white" id="8" src="8.png"/>
        <charactor name="Raiden Mei" color="white" id="9" src="9.png"/>
		<charactor name="Kiana" color="white" id="10" src="10.png"/>
		<charactor name="Kiana" color="white" id="11" src="11.png"/>
		<charactor name="Kiana" color="white" id="12" src="12.png"/>
		<charactor name="Bronya" color="white" id="13" src="13.png"/>
		<charactor name="Seele" color="white" id="14" src="14.png"/>
		<charactor name="Seele" color="white" id="15" src="15.png"/>
        <charactor name="？？？" color="white" id="16" src="16.png"/>
        <charactor name="？？？" color="white" id="17" src="17.png"/>	
        <charactor name="？？？" color="white" id="18" src="18.png"/>
	</charactors>
    <story title="Mật Thất Biển Ảo">
        <scene id="0" background="Ch%C6%B0%C6%A1ng%200.png" bgm="no">
			<cg src="Ch%C6%B0%C6%A1ng%200.png" />
		    <goto goto="1" />
	    </scene>
        <scene id="1" background="inlab02.jpg" bgm="blackseele">
			<text>Thiếu nữ lơ lửng giữa phòng thí nghiệm dần dần tan biến.</text>
			<text>Thứ đầu tiên mất đi cảm giác là đôi bàn tay.</text>
			<text>Tựa như chúng chưa từng tồn tại, tựa như đã bị xóa sạch khỏi không trung.</text>
            <show chara="16" position="center"/>
			<speak chara="16">KHÔNGGGG!</speak>
			<alpha position="center" value="0.8"/>
			<text>Thiếu nữ đã nhận ra... thí nghiệm thất bại rồi.</text>	
            <alpha position="center" value="1"/>		
			<speak chara="16">Không thể… dừng lại ở đây…</speak>
			<alpha position="center" value="0.8"/>
			<text>Nhưng mọi nỗ lực của cô, chẳng qua chỉ là hành động giãy giụa tuyệt vọng trước cái chết.</text>
			<text>Nếu thí nghiệm không thành công, vậy lý do tồn tại của cô ở nơi này cũng chẳng còn ý nghĩa gì nữa.</text>
			<text>Hy sinh bản thân vì người mình yêu... ý nghĩa của hành động ấy, thiếu nữ đã phải đánh đổi biết bao nhiêu mới có được…</text>
			<text>Vậy mà... tất cả chỉ là công cốc ư?</text>
			<text>Cô chẳng thể thay đổi được ai, cũng không thể thay đổi hiện thực.</text>
			<alpha position="center" value="1"/>
			<speak chara="16">C-Chị Bronya… Bro…nya…</speak>
			<alpha position="center" value="0.8"/>
			<text>Thậm chí đến thời khắc cuối, cô còn không đủ sức để gọi tên người mình yêu.</text>
			<text>Tiếng gọi cuối cùng của thiếu nữ tựa như giọt nước mắt rơi xuống chiếc giếng cổ tĩnh lặng, không gợn chút sóng.</text>
			<text>Cùng với bản thân đang bị hư vô nuốt chửng, tiếng gọi ấy hóa thành những gợn sóng mờ nhạt, lặng lẽ lan ra khắp không gian.</text>
			<text>Cho tới khi—</text>
			<text>Cô hoàn toàn biến mất, tựa như chưa từng tồn tại trên cõi đời này.</text>
			<text>Rồi từ nơi sâu thẳm nhất trong bóng tối, giọng nói của thiếu nữ lại vang lên, như thể đang tìm kiếm một điều gì đó—</text>
		<goto goto="2"/>
		</scene>
	    <scene id="2" background="inlab02.jpg" bgm="seelesister">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<show chara="17" position="center"/>
			<alpha position="center" value="1"/>
			<speak chara="17">Chị Bronya, chị đâu rồi?</speak>
			<goto goto="3"/>
		 </scene>
		 <scene id="3" background="Ch%C6%B0%C6%A1ng%201.png" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="Ch%C6%B0%C6%A1ng%201.png"/>
			<goto goto="4"/>
		</scene>
		 <scene id="4" background="outlab01.jpg" bgm="outthelab"> 
			<show chara="3" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">ÓEEEE! Cái chốn quái quỷ nào thế nà… y… khụ… khụ…</speak>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Chỗ này—</speak>
			<alpha position="right" value="0.8"/>
			<text>Thứ đầu tiên đập vào mắt là những bức tường thép. Có lẽ vì đã lâu không được bảo trì, trên bề mặt tường phủ đầy những mảng gỉ sét loang lổ.</text>
			<text>Đèn báo khẩn cấp gắn trên tường tỏa ra thứ ánh sáng lạnh lẽo, liên tục chớp tắt… dường như hệ thống điện hoạt động không ổn định.</text>
			<alpha position="right" value="1"/>
			<speak chara="0">A…</speak>
			<alpha position="right" value="0.8"/>
			<text>Vách ngoài hành lang được làm bằng kính cường lực, nhờ đó các cô gái có thể quan sát gần như toàn bộ cảnh vật bên ngoài.</text>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Theo kết quả điều tra của Bronya, chúng ta quả thực đang ở trong phòng thí nghiệm thuộc một cơ sở nghiên cứu nào đó…</speak>
            <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">Phòng thí nghiệm á? Nhưng... nơi này... chẳng phải là dưới đáy biển sao!?</speak>
			<alpha position="left" value="0.8"/>
			<text>Bên ngoài hành lang là biển cả.</text>
			<alpha position="left" value="1"/>
			<speak chara="3">…Ugh, cảm giác kỳ quái thật đấy. Mà khoan, rốt cuộc chúng ta đã đến cái xó quỷ quái này bằng cách nào vậy?</speak>
			<alpha position="left" value="0.8"/>
			<hide position="right"/>
			<show chara="1" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="1">Đến đây bằng cách nào à… chị nhớ trước đó bọn mình vẫn còn ở bãi biển mà?</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<speak chara="5">Vâng, nếu trí nhớ của Bronya không có sai sót, trước đó chúng ta đã lần theo dấu vết năng lượng Honkai cực kỳ hỗn loạn xuất hiện ở bờ biển.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="3">Rồi sau đó thì sao? Rốt cuộc đã xảy ra chuyện gì—</speak>
			<alpha position="left" value="0.8"/>
			<text>Một vùng bóng tối vô tận chợt lóe lên trong tâm trí. Ý thức của mọi người như bị kéo chìm xuống đáy sâu.</text>
			<text>Không gian không ngừng bị bóp méo, biến dạng.</text>
			<text>Xoắn vặn, xoắn vặn, xoắn vặn, xoắn vặn, xoắn vặn—</text>
			<alpha position="left" value="1"/>
			<speak chara="3">Ư…</speak>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Bronya suy đoán, bởi năng lượng Honkai quá hỗn loạn nên đã tạo ra hiện tượng biến dạng không gian, khiến chúng ta bị dịch chuyển đến đây…</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="1" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="1">Năng lượng Honkai, không gian biến dạng, phòng thí nghiệm... chỗ này đang xảy ra chuyện gì vậy…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Hiện tại vẫn chưa rõ, nhưng Bronya cho rằng ưu tiên hàng đầu là tìm ra nguồn phát năng lượng Honkai.</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="2" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Chuẩn luôn! Cứ xử lý xong nguồn phát năng lượng Honkai là mọi chuyện khác chẳng cần bận tâm nữa~</speak>
			<alpha position="left" value="0.8"/>
			<hide position="right"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Chị linh cảm mọi thứ sẽ không đơn giản thế… nhưng giờ không còn cách nào khác. Đi thôi!</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="5" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="5">……</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Bronya, có chuyện gì không ổn à?</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Không… Không có gì, chắc hệ thống của Bronya bị năng lượng Honkai làm nhiễu…</speak>
			<goto goto="5"/>
		</scene>
		<scene id="5" background="Ch%C6%B0%C6%A1ng%202.png" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <cg src="Ch%C6%B0%C6%A1ng%202.png"/>
			<goto goto="6"/>
		</scene>
		<scene id="6" background="outlab02.jpg" bgm="outthelab">
            <show chara="1" position="left"/>
			<show chara="2" position="right"/>
			<alpha position="left" value="1"/>
			<alpha position="right" value="0.8"/>
			<speak chara="1">Đây là… dấu chân?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
		    <speak chara="2">Chốn này từng là phòng thí nghiệm, có dấu chân thì có gì lạ chứ?</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>			
			<speak chara="1">…Nhưng hiện tại, đáng lẽ nơi này không có người mới phải.</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Dấu chân này… còn rất mới, hơn nữa còn kéo dài về phía cuối hành lang bên kia.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">Thật khó tưởng tượng... còn có người sống được ở nơi thế này à?</speak>
			<hide position="right"/>
			<show chara="2" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="2">Haa! Sức sống của con người mạnh mẽ lắm đấy nhé!</speak>
            <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">Đây là khu vực tập trung năng lượng Honkai, người bình thường căn bản không thể sống sót ở đây lâu đến vậy.</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">…Rất quen.</speak>
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="1">Bronya?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Kết cấu nơi này rất giống với phòng thí nghiệm từng cải tạo Bronya, nhưng mà…</speak>
			<hide position="left"/>
			<show chara="2" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Khoan, ý của nhóc… đây chính là cái phòng thí nghiệm đó sao?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">…Không, không thể nào. Phòng thí nghiệm đó không nằm trong vùng biển này.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Biết đâu khắp thế giới, có cả đống phòng thí nghiệm y hệt nhau thì sao!</speak>
			<speak chara="2">Dù sao thì cứ lần theo dấu chân này trước đã. Là người hay ma, lát nữa chẳng phải sẽ biết ngay thôi.</speak>
			<hide position="right"/>			
			<show chara="0" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Kiana, nếu cứ hành động như em trong phim kinh dị thì e rằng... chưa đầy năm phút đã mất mạng rồi…</speak>
			<alpha position="right" value="0.8"/>
			<text>Toàn bộ phía bên kia hành lang chìm trong bóng tối.</text>
			<text>Dường như đây là hành lang duy nhất trong phòng thí nghiệm có thể nhìn thấy cảnh biển bên ngoài.</text>
			<text>Đứng dưới vùng sáng le lói của đèn khẩn cấp, căn phòng hoen gỉ và mục nát ở cuối hành lang càng hiện lên vẻ tăm tối, đáng sợ.</text>
			<text>Trong lúc cả ba còn đang do dự rằng có nên bước vào hành lang phòng thí nghiệm chỉ được thắp sáng bằng những ngọn đèn lạnh lẽo ấy hay không—</text>
			<text>"Hihihi…."</text>
			<text>Từ phía cuối hành lang, một tràng cười quái dị mơ hồ vọng lại.</text>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">AI ĐÓ ! ! AI Ở ĐÓ VẬY ! ! Chẳng lẽ là ma?! OAAAAA ! Mei ơi, mau đến cứu em!!</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Kiana! Không phải ma đâu, hình như… là một bé gái.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Một… cái bóng đen… vừa vụt qua! Véo một cái, suýt nữa em rớt tim ra ngoài rồi…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Được rồi, được rồi. Bọn chị vẫn ở ngay bên cạnh em, không sao đâu.</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="5" position="left"/>	
			<alpha position="left" value="1"/>
			<speak chara="5">——! Chị Mei, Kiana… người đó… hình như là người Bronya quen biết!</speak>
			<speak chara="5">Bronya, nhất định phải tìm được em ấy!</speak>
			<hide position="left"/>
            <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">BRONYAAA!</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<show chara="4" position="left"/>
			<speak chara="4">Cái con nhóc này, sao lại tự tiện chạy lung tung nữa rồi… Mau đuổi theo thôi, chị Mei!</speak>
			<goto goto="7" />
		</scene>
		<scene id="7" background="allblack.jpg" bgm="soundeffectzizi">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <text>Tiếng dòng điện rít lên【ZZZZzzz——zzzzzzz——】</text>
			<goto goto="8"/>
		</scene>
		<scene id="8" background="allblack.jpg" bgm="soundeffectpa">
		    <text>Tiếng nổ lách tách【Tách——】</text>
			<goto goto="9"/>
		</scene>
		<scene id="9" background="inlab01.jpg" bgm="inthelab">
		    <show chara="4" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Chuyện quái gì đây…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Hệ thống cung cấp điện gặp sự cố sao?!</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Rồi rồi, mau chóng tìm con nhóc Bronya kia thôi. Lạc nhau ở cái xó này chẳng phải chuyện đùa đâu!</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Không đúng…</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Ơ, chuyện gì thế này? Nơi này…</speak>
			<alpha position="left" value="0.8"/>
			<text>Những ngọn đèn lạnh lẽo chớp tắt giữa bóng tối. Các khoang thí nghiệm vỡ nát ngổn ngang, tựa như nơi đây từng hứng chịu một vụ bóp méo không gian dữ dội, hoặc một vụ nổ kinh hoàng.</text>
			<text>Cảnh tượng trước mắt chẳng khác gì tàn tích của một「Phòng Thí Nghiệm」.</text>
			<text>Với mức độ hủy hoại này, dù dưới đất có xuất hiện la liệt thi thể cũng chẳng có gì lạ.</text>
			<text>Nhưng so với hành lang vừa đi qua, nơi này lại sạch sẽ đến bất ngờ.</text>
			<alpha position="right" value="1"/>
			<speak chara="0">Nơi này… không phải chỗ bọn mình vừa đứng lúc nãy.</speak>
			<goto goto="10"/>
		</scene>
		<scene id="10" background="Ch%C6%B0%C6%A1ng%203.png" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="Ch%C6%B0%C6%A1ng%203.png"/>
			<goto goto="11"/>
		</scene>
		<scene id="11" background="inlab02.jpg" bgm="bronyaandseele">
		    <text>Bàn tay cô không thể chạm tới bóng lưng ấy.</text>
			<text>Cô không thể thay đổi bất kỳ ai, cũng không thể thay đổi hiện thực.</text>
			<text>Trừ khi một trong hai bên chịu dừng bước, nếu không thì e rằng... cuộc truy đuổi này sẽ tiếp diễn mãi mãi.</text>
			<show chara="5" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="5">SEELE——!</speak>
			<alpha position="left" value="0.8"/>
			<text>Như thể nghe thấy tiếng gọi của cô, chủ nhân của bóng lưng phía trước khựng lại, rồi dừng bước và chậm rãi quay đầu.</text>
			<text>Thiếu nữ xoay người lại ấy—</text>
			<show chara="6" position="right"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Chị… là chị Bronya… phải không ạ?</speak>
			<alpha position="right" value="0.8"/>
			<text>Thiếu nữ cất tiếng hỏi.</text>
			<alpha position="left" value="1"/>
			<speak chara="5">Seele... thật sự là em sao…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Đúng là chị Bronya rồi! Seele, Seele nhớ chị lắm!</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Bronya cũng vậy... kể từ khi em biến mất khỏi cô nhi viện nửa năm trước… chị ngỡ mình sẽ không bao giờ được gặp lại Seele nữa.</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Nửa năm… em không biết nữa... trong ký ức của em, chuyện cuối cùng xảy ra từ một tuần trước…</speak>
			<speak chara="6">Lúc đó em đang tham gia thí nghiệm, thí nghiệm đã sắp thành công rồi... nhưng sau đó… ưmm... em không tài nào nhớ nổi chuyện gì đã xảy ra.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Một tuần trước… chẳng lẽ năng lượng Honkai ở đây đã làm méo mó dòng thời gian?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Em không rõ… cứ như thể đã xảy ra chuyện gì đó rất tệ… mỗi lần cố nhớ lại… đầu Seele lại đau nhức không thôi.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Không sao, chỉ cần rời khỏi đây, mọi chuyện rồi sẽ ổn.</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Chị Bronya…?</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Đừng lo lắng, bên cạnh Seele… vẫn luôn có Bronya mà.</speak>
			<goto goto="12"/>
		</scene>
		<scene id="12" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="6">Bronya vẫn luôn ở bên cạnh em sao…? Heh… heh… chị vẫn ngây thơ như ngày nào nhỉ, chị yêu dấu~</speak>
		    <goto goto="13"/>
		</scene>
		<scene id="13" background="inlab02.jpg" bgm="seelehahaha">
		    <hide position="right"/>
			<show chara="7" position="right"/>
			<speak chara="7">…… Heheheeeeee……</speak>
		<goto goto="14"/>
		</scene>
		<scene id="14" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Seele?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="7">Đúng là nực cười hết sức.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">Em…</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="7">Ôi chao~&lt;br&gt;『Dù có chuyện gì xảy ra, Bronya sẽ luôn ở bên cạnh em』nghe mới ngọt ngào làm sao.</speak>
			<speak chara="7">Nhưng mà, thưa chị kính yêu~ tại sao vào thời khắc Seele cần chị nhất——</speak>
			<speak chara="7">Vì muốn giải thoát cho chị, cô ấy đã tình nguyện tham gia thí nghiệm cải tạo X-10, tiêm vào cơ thể liều lượng Honkai năng quá mức cho phép, cắn răng chịu đựng nỗi đau vượt xa giới hạn con người.</speak>
			<speak chara="7">Để tăng khả năng thành công cho thí nghiệm, Seele còn ép bản thân sử dụng sức mạnh Vết Thánh — thứ vốn không nên được đánh thức vào thời điểm đó — đến mức suýt tan biến khỏi thế giới này.</speak>
			<speak chara="7">Dù đã phải trải qua tất cả những điều ấy, cô ấy vẫn không ngừng gọi tên chị.</speak>
			<speak chara="7">Ngay cả khi bản thân tan rã thành trạng thái lượng tử, không thể duy trì sự tồn tại nếu không có người quan sát,</speak>
			<speak chara="7">Seele vẫn luôn nâng niu nỗi nhớ dành cho chị, như thể đang ôm chặt một chiếc rương báu.</speak>
			<speak chara="7">Vậy thì, thưa chị kính yêu, vào lúc Seele cần chị nhất——</speak>
			<goto goto="15"/>
		</scene>
		<scene id="15" background="inlab02.jpg" bgm="seelesister">
		    <speak chara="7">Chị đã ở đâu?</speak>
			<goto goto="16"/>
		</scene>
		<scene id="16" background="Ch%C6%B0%C6%A1ng%204.png" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="Ch%C6%B0%C6%A1ng%204.png"/>
			<goto goto="17"/>
		</scene>
		<scene id="17" background="inlab01.jpg" bgm="inthelab">
		    <show chara="2" position="left"/>
			<show chara="0" position="right"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Nơi này… trước đây từng là phòng thí nghiệm nhỉ…?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Ừ… Nhưng trông như thể đã bị thứ gì đó phá hủy tan nát.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Chẳng nhẽ đây là cơ sở nghiên cứu chế tạo vũ khí hình người, nhưng thí nghiệm thất bại, rồi vũ khí mất kiểm soát rồi phá tanh bành cả nơi này sao?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Trò đùa này chẳng buồn cười chút nào đâu, Kiana.</speak>
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Mà này, Mei, chị đang tìm cái gì vậy?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Nếu đây là cơ sở nghiên cứu thì hồ sơ và dữ liệu thí nghiệm hẳn phải được lưu trữ tại khu vực trọng yếu.</speak>
			<speak chara="0">Vụ nổ với mức độ này hẳn chưa đủ để phá hủy chúng... A, tìm thấy rồi!</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Hồ sơ thí nghiệm á?</speak>
		    <alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">"…Mã thí nghiệm: X-10&lt;br&gt;…Mục tiêu thí nghiệm: cải tạo cơ thể người làm vật chứa năng lượng Honkai, đồng thời nâng cao khả năng điều khiển chiến giáp."</speak>			
			<speak chara="0">5 lần thí nghiệm thất bại, các đối tượng thí nghiệm… đều tử vong. Lần thí nghiệm cuối cùng, đối tượng thử nghiệm là Seele Vollerei...</speak>
			<speak chara="0">Cô bé tên Seele Vollerei đã kiểm soát được năng lượng Honkai một cách hoàn hảo... nhưng thí nghiệm vẫn thất bại. Năng lượng Honkai bùng nổ dữ dội, vật thí nghiệm mất kiểm soát… và rồi chuyển hóa thành trạng thái lượng tử.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="2">Trạng thái lượng tử? Mei, cái trạng thái lượng tử đó là gì vậy…?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Nếu rơi vào trạng thái lượng tử… có nghĩa là Seele Vollerei đã biến thành một đám mây xác suất.</speak>
			<speak chara="0">Cô bé chỉ có thể tồn tại khi có một “người quan sát” đặc biệt.</speak>
			<speak chara="0">Chỉ cần khiến Seele tin rằng mình đang được quan sát, tin rằng bản thân vẫn còn tồn tại… cô bé mới không biến mất.</speak>
			<alpha position="right" value="0.8"/>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Mei! Không ổn! Dòng năng lượng Honkai hỗn loạn đang bắt đầu mất kiểm soát rồi…</speak>
			<speak chara="4">NƠI NÀY SẮP SẬP ĐẾN NƠI RỒI ! !</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Chị hiểu rồi, chúng ta phải mau tìm đến nguồn phát sinh năng lượng Honkai ngay!</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Nguồn phát năng lượng á? Không phải việc cấp bách nhất bây giờ là chuồn khỏi đây sao!?</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="0">Nếu dòng năng lượng hỗn loạn này có liên quan đến Bronya, thì chúng ta phải đến đó.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Được rồi… để em xem nào… tâm điểm của vòng xoáy năng lượng Honkai… nằm ở hướng kia!</speak>
			<goto goto="18"/>
		</scene>
		<scene id="18" background="Ch%C6%B0%C6%A1ng%20cu%E1%BB%91i.png" bgm="no">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<cg src="Ch%C6%B0%C6%A1ng%20cu%E1%BB%91i.png"/>
			<goto goto="19"/>
		</scene>
		<scene id="19" background="inlab02.jpg" bgm="blackseele">
		    <show chara="7" position="right"/>
			<show chara="5" position="left"/>
			<alpha position="right" value="1"/>
			<alpha position="left" value="0.8"/>
			<speak chara="7">Chỉ cần chị ở đây, Seele sẽ có lý do để tồn tại. Bởi vì chị dấu yêu là người đặc biệt…</speak>
			<speak chara="7">Chỉ cần chị ở lại, Seele sẽ tin rằng bản thân vẫn còn sống, và sẽ không biến mất nữa…</speak>
			<goto goto="20"/>
		</scene>
		<scene id="20" background="inlab02.jpg" bgm="seelegodie">
		    <speak chara="7">Xin chị hãy vì Seele mà mãi mãi ở lại nơi này nhé~ Chị kính yêu.</speak>
			<goto goto="21"/>
		</scene>
		<scene id="21" background="inlab02.jpg" bgm="blackseele">
		    <alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="5">……</speak>
			<alpha position="left" value="0.8"/>
			<text>Thiếu nữ trôi lơ lửng giữa bóng tối, lưỡi hái trong tay giơ qua đầu—</text>
			<text>Rồi bất chợt vung xuống——</text>
			<hide position="left"/>
			<show chara="4" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="4">NGỪNG LẠI!!</speak>
			<goto goto="22"/>
		</scene>
		<scene id="22" background="kianavsseele.jpg" bgm="blackseele">
		    <hide position="left"/>
			<hide position="right"/>
			<text>Khẩu súng trong tay va chạm với mặt ngoài lưỡi hái.</text>
			<text>Tiếng kim loại ma sát vang lên chói tai.</text>
			<text>Trong tích tắc giằng co, cái bóng phía sau Seele khẽ chuyển động.</text>
			<text>Lưỡi hái đang bổ tới đột ngột đổi hướng, quét ngang sang bên hông.</text>
			<text>Rõ ràng đó là một nhát chém không thể né tránh, nhưng kết quả lại không như dự tính.</text>
			<text>Những viên đạn được bắn ra ở cự ly gần găm thẳng vào lưỡi hái, dùng lực va chạm cực mạnh để đánh bật nó sang một bên ngay vào giây cuối cùng.</text>
			<text>Thứ bị chém đứt… chỉ là vài sợi tóc bay lả tả trong không trung.</text>
		    <goto goto="23"/>
		</scene>
		<scene id="23" background="inlab02.jpg" bgm="blackseele">
			<show chara="4" position="left"/>
			<show chara="7" position="right"/>
			<alpha position="right" value="1"/>
			<alpha position="left" value="0.8"/>
			<speak chara="7">Hừ... hóa ra còn có cả đồng bọn sao…</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Bronya, nhóc bị ngu à!? Lưỡi hái của kẻ thù sắp kề đến cổ rồi mà còn đứng đực ra đó!?</speak>
			<hide position="right"/>
			<show chara="5" position="right"/>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Đó không phải kẻ địch, đó là Seele. Là… em gái của Bronya.</speak>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="4">Oa, em gái thời nay đều có sở thích động một tí là đòi giết người sao? Đáng sợ thật đấy.</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Không… Tất cả… đều là lỗi của Bronya. Chính Bronya… đã khiến Seele biến thành bộ dạng này.</speak>
			<speak chara="5">Nếu Bronya ở lại đây… có thể giúp Seele tiếp tục tồn tại…</speak>
			<hide position="left"/>
			<show chara="0" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="0">KHÔNG ĐƯỢC NÓI NHỮNG LỜI NHƯ VẬY, BRONYA!</speak>
			<speak chara="0">Em không sống sót đến tận hôm nay là để rồi chết ở nơi này!</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Chị Mei…</speak>
			<hide position="left"/>
			<show chara="7" position="left"/>
			<alpha position="right" value="0.8"/>
			<alpha position="left" value="1"/>
			<speak chara="7">Chỉ cần giữ Bronya ở lại đây là được… như vậy… Seele sẽ có được hạnh phúc.</speak>
			<speak chara="7">Như vậy, em cũng có thể hoàn toàn có được chị…</speak>
			<alpha position="left" value="0.8"/>
			<text>Bóng đen quanh Seele đột ngột lan rộng.</text>
			<text>Năng lượng Honkai trong đôi bàn tay đen kịt của cô bé xoáy tròn, cuộn thành những vòng xoáy như dòng nước. Không gian xung quanh dường như hoàn toàn nằm trong lòng bàn tay Seele, mặc cho cô tùy ý nhào nặn.</text>
			<text>Thế nhưng, xoáy nước ấy đột nhiên rung chuyển dữ dội.</text>
			<text>Bóng đen bỗng vặn vẹo trong đau đớn.</text>
			<hide position="left"/>
			<show chara="6" position="left"/>
			<alpha position="left" value="1"/>
			<speak chara="6">Không…</speak>
			<speak chara="6">Không được… Không thể làm tổn thương… chị Bronya…</speak>
			<hide position="left"/>
			<show chara="7" position="left"/>
			<speak chara="7">Khốn kiếp, lại chọn đúng vào lúc này. Ngươi thật sự muốn ngăn cản ta sao?</speak>
			<alpha position="left" value="0.8"/>
			<text>Không có lời đáp. Có điều bóng đen ấy lại co rúm thêm một chút.</text>
			<text>Chỉ một cử động nhỏ bé như vậy thôi, có lẽ ý chí nào đó đã được truyền đạt.</text>
			<alpha position="left" value="1"/>
			<speak chara="7">Được thôi… bỏ đi… Bronya, hôm nay tạm tha cho chị. Nhưng mà——</speak>
			<speak chara="7">Sẽ có một ngày, em sẽ giữ chị mãi mãi ở bên Seele—</speak>
			<alpha position="left" value="0.8"/>
			<alpha position="right" value="1"/>
			<speak chara="5">Seele…</speak>
			<goto goto="24"/>
		</scene>
		<scene id="24" background="allblack.jpg" bgm="peace">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
			<text>Bóng dáng thiếu nữ dần chìm sâu vào bóng tối.</text>
			<text>Năng lượng Honkai cuộn trào xung quanh khiến toàn bộ tàn tích phòng thí nghiệm rung chuyển dữ dội.</text>
			<text>Trong không gian méo mó, cơ thể như bị kéo giật về nhiều hướng bởi một sức mạnh khủng khiếp.</text>
			<text>Nhưng so với nỗi đau thể xác ấy, nỗi thống khổ thực sự lại bắt nguồn từ sự bất an sâu thẳm trong linh hồn.</text>
			<text>Tựa như tất cả chỉ là một giấc mộng.</text>
			<text>Một cơn ác mộng tồi tệ đến cùng cực.</text>
			<text>Ngay cả khi tỉnh giấc, dư âm của nó vẫn chẳng thể tan đi.</text>
		    <goto goto="25"/>
		</scene>
		<scene id="25" background="end.jpg" bgm="peace">
		    <hide position="left" />
            <hide position="center" />
            <hide position="right" />
		    <cg src="end.jpg"/>
		    <end id="2" type="good" good="2">Trò chơi kết thúc, cảm ơn bạn đã theo dõi!</end>
		</scene>
	</story>
</data>`
}

function LoadXmlFile(xmlFile)//xmlFile 是xml文件的地址
{   
	console.log("xmlhttp-emulator: Loading "+xmlFile);
    let xmlDom = null;
	let parser = new DOMParser();
	xmlDom = parser.parseFromString(xmlData[xmlFile],"text/xml");
	return xmlDom;
}
