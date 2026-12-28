const LESSONS = {"body": [["Ngồi xếp bằng đi.", "Sit cross-legged."], ["Ngồi thẳng lưng lên.", "Sit up straight."], ["Ngả người ra sau một chút.", "Lean back a little."], ["Cúi người về phía trước.", "Lean forward."], ["Nằm xuống đi.", "Lie down."], ["Úp người xuống.", "Lie face down."], ["Nằm ngửa lên.", "Lie face up."], ["Lăn sang bên kia đi.", "Roll over."], ["Nghiêng người sang một bên.", "Turn onto your side."], ["Đứng yên nhé.", "Stand still."], ["Đứng bằng một chân thử xem.", "Try standing on one leg."], ["Quỳ xuống đi.", "Kneel down."], ["Ngồi xổm xuống.", "Squat down."], ["Cúi xuống nhặt nó lên.", "Bend over and pick it up."], ["Vươn tay lên cao.", "Stretch your arms up."], ["Duỗi chân ra đi.", "Stretch your legs."], ["Với lấy cái trên kia.", "Reach up and grab it."], ["Giơ tay lên nếu em biết.", "Raise your hand if you know."], ["Khoanh tay lại.", "Cross your arms."], ["Để tay ra sau lưng.", "Put your hands behind your back."], ["Nhún vai đi.", "Shrug your shoulders."], ["Nghiêng đầu sang trái.", "Tilt your head to the left."], ["Gật đầu nếu đồng ý.", "Nod your head if you agree."], ["Lắc đầu nếu không đồng ý.", "Shake your head if you don't agree."], ["Đi nhón chân vào nhé.", "Walk in on your tiptoes."], ["Ngồi thấp xuống một chút.", "Crouch down a little."], ["Cuộn tròn người lại.", "Curl up."], ["Đứng thẳng lên.", "Straighten up."], ["Đừng cử động.", "Don't move."], ["Thư giãn người đi.", "Relax your body."], ["Lật nó qua đi.", "Turn it over."], ["Lật mặt kia đi.", "Flip it over."], ["Úp ngược nó xuống.", "Turn it upside down."], ["Lật lại đúng chiều đi.", "Turn it right side up."], ["Xoay nó một vòng.", "Rotate it."], ["Xoay nhanh lên.", "Spin it."], ["Vặn nó sang trái.", "Twist it to the left."], ["Lắc nó đều lên.", "Shake it well."], ["Khuấy đều lên.", "Stir it well."], ["Trộn tất cả lại với nhau.", "Mix everything together."], ["Xoay nó về phía tôi.", "Turn it around toward me."], ["Lật từng trang đi.", "Flip through the pages."], ["Lăn nó sang bên này.", "Roll it over this way."], ["Gấp đôi tờ giấy lại.", "Fold the paper in half."], ["Gấp nó lại đi.", "Fold it up."], ["Mở nó ra.", "Unfold it."], ["Gói nó lại.", "Wrap it up."], ["Mở gói ra đi.", "Unwrap it."], ["Gọt vỏ quả táo đi.", "Peel the apple."], ["Xé gói ra.", "Tear the package open."], ["Xé nó làm đôi.", "Rip it apart."], ["Bẻ nó ra thành từng mảnh.", "Break it apart."], ["Để lại chỗ cũ nhé.", "Put it back where it was."], ["Đặt nó úp xuống.", "Put it face down."], ["Để nó nằm ngang.", "Turn it sideways."], ["Dời nó sang bên kia.", "Move it over."], ["Sắp xếp lại đi.", "Rearrange them."], ["Xào bài đi.", "Shuffle the cards."], ["Chuyền nó qua đây.", "Pass it over here."], ["Đưa nó cho tôi.", "Hand it to me."], ["Đi tắm đi.", "Go take a shower."], ["Tôi vừa tắm xong.", "I just took a shower."], ["Rửa mặt đi.", "Wash your face."], ["Đánh răng chưa?", "Have you brushed your teeth yet?"], ["Dùng chỉ nha khoa đi.", "Floss your teeth."], ["Súc miệng đi.", "Rinse your mouth."], ["Rửa tay trước khi ăn.", "Wash your hands before eating."], ["Gội đầu đi.", "Wash your hair."], ["Dùng dầu gội đi.", "Shampoo your hair."], ["Xả tóc đi.", "Condition your hair."], ["Lau khô tóc đi.", "Dry your hair."], ["Sấy tóc đi.", "Blow-dry your hair."], ["Chải tóc đi.", "Comb your hair."], ["Cột tóc lên đi.", "Tie your hair up."], ["Thả tóc xuống đi.", "Let your hair down."], ["Cạo râu đi.", "Shave your beard."], ["Cắt móng tay đi.", "Trim your nails."], ["Kỳ lưng giúp tôi nhé.", "Scrub my back for me."], ["Xả sạch xà phòng đi.", "Rinse off the soap."], ["Lau khô người đi.", "Dry yourself off."], ["Mặc áo vào đi.", "Put your shirt on."], ["Cởi giày ra đi.", "Take your shoes off."], ["Kéo khóa lên.", "Zip it up."], ["Mở khóa xuống.", "Zip it down."], ["Cài cúc áo lại.", "Button your shirt up."], ["Mở cúc áo ra.", "Unbutton your shirt."], ["Xắn tay áo lên.", "Roll up your sleeves."], ["Bỏ áo vào trong quần.", "Tuck your shirt in."], ["Kéo quần lên.", "Pull up your pants."], ["Xỏ giày vào đi.", "Slip on your shoes."], ["Buộc dây giày lại.", "Tie your shoelaces."], ["Tháo dây giày ra.", "Untie your shoelaces."], ["Thắt dây nịt đi.", "Buckle your belt."], ["Thay quần áo đi.", "Change your clothes."], ["Mặc đồ đi.", "Get dressed."], ["Thay đồ ngủ đi.", "Change into your pajamas."], ["Mặc áo khoác vào.", "Put on your jacket."], ["Cởi áo khoác ra.", "Take off your jacket."], ["Gấp quần áo lại.", "Fold your clothes."], ["Treo áo khoác lên.", "Hang up your coat."], ["Cắn một miếng đi.", "Take a bite."], ["Uống một ngụm đi.", "Take a sip."], ["Nhai kỹ nhé.", "Chew slowly."], ["Nuốt đi.", "Swallow it."], ["Nhổ ra đi.", "Spit it out."], ["Rót cho tôi ít nước.", "Pour me some water."], ["Đổ đầy ly đi.", "Fill up the glass."], ["Cắt nhỏ nó ra.", "Cut it into small pieces."], ["Thái lát mỏng đi.", "Slice it thinly."], ["Băm nhỏ đi.", "Chop it up."], ["Đập một quả trứng.", "Crack an egg."], ["Chiên trứng đi.", "Fry the eggs."], ["Đun sôi nước.", "Boil the water."], ["Hâm nóng lại đi.", "Heat it up."], ["Để nguội một chút.", "Let it cool down."], ["Nếm thử xem.", "Taste it."], ["Cho thêm muối.", "Add some salt."], ["Đưa tôi cái muỗng nhé.", "Pass me the spoon."], ["Ăn thêm đi.", "Have some more."], ["Ăn hết đi nhé.", "Finish your food."], ["Mở cửa sổ ra.", "Open the window."], ["Đóng cửa sổ lại.", "Close the window."], ["Khóa cửa đi.", "Lock the door."], ["Mở khóa cửa đi.", "Unlock the door."], ["Bật đèn lên.", "Turn on the light."], ["Tắt đèn đi.", "Turn off the light."], ["Cắm điện vào.", "Plug it in."], ["Rút điện ra.", "Unplug it."], ["Quét nhà đi.", "Sweep the floor."], ["Lau nhà đi.", "Mop the floor."], ["Hút bụi đi.", "Vacuum the carpet."], ["Lau bàn đi.", "Wipe the table."], ["Dọn dẹp đi.", "Clean up."], ["Sắp xếp gọn gàng đi.", "Tidy up."], ["Vứt nó đi.", "Throw it away."], ["Đổ rác đi.", "Take out the trash."], ["Dọn giường đi.", "Make the bed."], ["Thay ga giường đi.", "Change the sheets."], ["Tưới cây đi.", "Water the plants."], ["Mở rèm ra.", "Open the curtains."], ["Gãi lưng giúp tôi với.", "Scratch my back, please."], ["Tôi cần một cây bút để gãi lưng.", "I need a pen to scratch my back."], ["Dụi mắt làm gì thế?", "Why are you rubbing your eyes?"], ["Xoa hai tay vào nhau đi.", "Rub your hands together."], ["Ngáp rồi à?", "Are you yawning?"], ["Hắt hơi rồi.", "I just sneezed."], ["Ho nhiều quá.", "You're coughing a lot."], ["Xì mũi đi.", "Blow your nose."], ["Nhặt nó lên đi.", "Pick it up."], ["Đặt xuống đây.", "Put it down here."], ["Giữ chặt nhé.", "Hold it tight."], ["Buông ra đi.", "Let go."], ["Chộp lấy nó.", "Grab it."], ["Làm rơi rồi kìa.", "You dropped it."], ["Đẩy nó sang bên kia.", "Push it over."], ["Kéo nó lại đây.", "Pull it over here."], ["Nhấc nó lên.", "Lift it up."], ["Mang nó giúp tôi nhé.", "Carry it for me."], ["Kéo lê nó đi.", "Drag it."], ["Trượt nó sang bên trái.", "Slide it to the left."], ["Xích qua một chút nhé.", "Scoot over a little."], ["Tránh sang một bên.", "Move aside."], ["Lùi lại một chút.", "Step back a little."], ["Lùi xe đi.", "Back up."], ["Lại gần đây.", "Come closer."], ["Đi tiếp đi.", "Keep going."], ["Đi chậm thôi.", "Slow down."], ["Nhanh lên nào.", "Hurry up."], ["Đợi một chút nhé.", "Hold on a second."], ["Cứ từ từ thôi.", "Take your time."]], "situ": [["Ngồi xếp bằng đi.", "Go sit cross-legged."], ["Ngồi thẳng lên.", "Sit up straight."], ["Xích qua một chút.", "Scoot over a little."], ["Lại gần đây.", "Come over here."], ["Đứng yên nhé.", "Stay still."], ["Đừng nhúc nhích.", "Don't move."], ["Nằm xuống đi.", "Lie down."], ["Nằm sấp đi.", "Lie on your stomach."], ["Nằm ngửa đi.", "Lie on your back."], ["Lăn qua bên kia.", "Roll over."], ["Nghiêng sang một bên.", "Turn onto your side."], ["Cúi xuống.", "Bend down."], ["Quỳ xuống đi.", "Get down on your knees."], ["Ngồi xổm xuống.", "Squat down."], ["Đứng dậy đi.", "Stand up."], ["Ngồi xuống đi.", "Have a seat."], ["Giơ tay lên.", "Raise your hand."], ["Với lấy nó.", "Reach for it."], ["Khoanh tay lại.", "Cross your arms."], ["Thả lỏng đi.", "Relax."], ["Lật nó qua đi.", "Flip it over."], ["Úp nó xuống.", "Flip it face down."], ["Lật ngửa lên.", "Flip it face up."], ["Xoay nó lại.", "Turn it around."], ["Đảo đều lên.", "Give it a quick stir."], ["Lắc đều lên.", "Give it a good shake."], ["Di chuyển nó sang đây.", "Move it over here."], ["Đẩy sang bên kia.", "Push it over there."], ["Kéo lại đây.", "Pull it this way."], ["Trượt nó qua đây.", "Slide it over here."], ["Đưa nó cho tôi.", "Hand it to me."], ["Đưa tôi xem nào.", "Let me see it."], ["Để xuống đây.", "Put it down here."], ["Nhặt nó lên.", "Pick it up."], ["Cầm chắc nhé.", "Hold on to it."], ["Buông ra đi.", "Let go."], ["Đừng làm rơi.", "Don't drop it."], ["Mở ra đi.", "Open it up."], ["Đóng lại đi.", "Close it up."], ["Gấp lại đi.", "Fold it up."], ["Mở ra xem.", "Open it up and take a look."], ["Đi tắm đi.", "Go hop in the shower."], ["Đi rửa mặt đi.", "Go wash your face."], ["Gội đầu luôn nhé.", "Wash your hair while you're in there."], ["Lau khô tóc đi.", "Dry your hair off."], ["Đánh răng chưa?", "Did you brush your teeth?"], ["Rửa tay đi.", "Go wash your hands."], ["Lau khô tay đi.", "Dry your hands."], ["Đi thay đồ đi.", "Go get changed."], ["Mặc áo vào đi.", "Put your shirt on."], ["Cởi giày ra.", "Take your shoes off."], ["Mang giày vào.", "Put your shoes on."], ["Xắn tay áo lên.", "Roll up your sleeves."], ["Kéo khóa lên.", "Zip it up."], ["Cài nút áo lại.", "Button it up."], ["Buộc dây giày đi.", "Tie your shoes."], ["Đi ăn thôi.", "Let's grab something to eat."], ["Uống một ngụm đi.", "Take a sip."], ["Cắn một miếng đi.", "Take a bite."], ["Nếm thử xem.", "Give it a try."], ["Cho thêm muối.", "Add a little more salt."], ["Khuấy đều lên.", "Stir it up."], ["Đổ thêm nước vào.", "Add some more water."], ["Đun nóng lại đi.", "Heat it up."], ["Để nguội chút đã.", "Let it cool down."], ["Ăn hết đi nhé.", "Finish it up."], ["Mở cửa ra.", "Open the door."], ["Đóng cửa lại.", "Close the door."], ["Bật đèn lên.", "Turn the lights on."], ["Tắt đèn đi.", "Turn the lights off."], ["Kéo rèm ra.", "Open the curtains."], ["Đóng rèm lại.", "Close the curtains."], ["Dọn dẹp đi.", "Clean up."], ["Cất đồ đi.", "Put it away."], ["Vứt nó đi.", "Throw it away."], ["Đổ rác đi.", "Take the trash out."], ["Dọn giường đi.", "Make your bed."], ["Lau cái bàn đi.", "Wipe the table down."], ["Quét nhà đi.", "Sweep the floor."], ["Lau nhà đi.", "Mop the floor."], ["Gãi lưng giúp tôi với.", "Can you scratch my back?"], ["Tôi cần cái gì đó để gãi lưng.", "I need something to scratch my back with."], ["Đưa tôi cây bút.", "Can you hand me a pen?"], ["Đợi chút nhé.", "Hang on a sec."], ["Từ từ thôi.", "Take your time."], ["Nhanh lên nào.", "Come on, hurry up!"], ["Cố lên!", "You got this!"], ["Bình tĩnh nào.", "Calm down."], ["Đừng lo.", "Don't worry about it."], ["Không sao đâu.", "It's all good."], ["Để tôi làm.", "Let me handle it."], ["Để tôi giúp nhé.", "Let me help you."], ["Đưa đây tôi xem.", "Let me take a look."], ["Đợi tôi một chút.", "Give me a second."], ["Đi tiếp đi.", "Keep going."], ["Lùi lại một chút.", "Step back a little."], ["Nhích lên chút.", "Move up a little."], ["Dịch sang trái.", "Move a little to the left."], ["Dịch sang phải.", "Move a little to the right."], ["Xong rồi đấy.", "There you go."]], "pv": [["act out", "diễn, thể hiện", "He acted out the story."], ["add up", "tính tổng", "Add up the numbers."], ["agree with", "đồng ý với", "I agree with you."], ["ask around", "hỏi nhiều người", "I'll ask around."], ["ask for", "yêu cầu", "She asked for help."], ["back down", "nhượng bộ", "He backed down."], ["back off", "lùi lại", "Back off a little, please."], ["back out", "rút lui", "They backed out."], ["sort out", "giải quyết, sắp xếp", "We sorted it out."], ["go on about", "nói mãi về", "He keeps going on about football."], ["bash out", "soạn nhanh", "We bashed out a plan."], ["check on", "xem có ổn không", "Can you check on the baby?"], ["be after", "đang tìm kiếm", "What are you after?"], ["be into", "thích, đam mê", "She's into music."], ["be up to", "đang làm gì", "What are you up to?"], ["bear with", "kiên nhẫn chờ", "Bear with me."], ["team up", "hợp sức", "Let's team up."], ["beef up", "tăng cường", "Beef up security."], ["belt out", "hét to bài hát", "She belted out a song."], ["blow up", "thổi phồng", "Blow up the balloon."], ["break down", "hỏng / suy sụp", "The car broke down."], ["break in", "làm cho quen (giày mới)", "I'm breaking in my new shoes."], ["burst into", "bật ra (tiếng cười)", "They burst into laughter."], ["break out", "rộ lên", "Laughter broke out."], ["break up", "chia tay", "They broke up."], ["bring about", "gây ra", "The policy brought about change."], ["bring back", "gợi nhớ", "This song brings back memories."], ["bring up", "nuôi dạy / đề cập", "She brought up the topic."], ["slow down", "chậm lại", "Please slow down."], ["burn out", "kiệt sức", "He's burned out."], ["call back", "gọi lại", "I'll call you back."], ["call off", "hủy bỏ", "The match was called off."], ["call on", "thăm / yêu cầu", "I called on my friend."], ["calm down", "bình tĩnh", "Calm down."], ["carry on", "tiếp tục", "Carry on working."], ["carry out", "thực hiện", "Carry out the task."], ["catch up", "bắt kịp", "I need to catch up."], ["catch on", "trở nên phổ biến", "The trend caught on."], ["check in", "làm thủ tục", "Check in online."], ["check out", "kiểm tra / trả phòng", "Check out this book."], ["cheer up", "vui lên", "Cheer up!"], ["chip in", "góp tiền", "Everyone chipped in."], ["clear up", "dọn dẹp / làm rõ", "Clear up your room."], ["come across", "tình cờ gặp", "I came across an old photo."], ["come back", "quay lại", "Come back soon."], ["come down", "đi xuống", "Prices came down."], ["come from", "đến từ", "Where do you come from?"], ["come in", "vào", "Come in."], ["come out", "xuất hiện / phát hành", "The book came out."], ["come up", "xảy ra", "A problem came up."], ["count on", "tin cậy", "I count on you."], ["cut back", "cắt giảm", "Cut back expenses."], ["cut down on", "giảm bớt", "Cut down on sugar."], ["cut off", "cắt đứt", "The power was cut off."], ["deal with", "giải quyết", "Deal with it."], ["die down", "lắng xuống", "The noise died down."], ["die out", "tuyệt chủng", "Many species died out."], ["do away with", "loại bỏ", "They did away with the rule."], ["do over", "làm lại", "Do it over."], ["do without", "sống thiếu", "I can do without coffee."], ["dress up", "ăn diện", "Dress up for the party."], ["drop by", "ghé qua", "Drop by anytime."], ["drop off", "thả xuống / ngủ gật", "Drop me off here."], ["eat out", "ăn ngoài", "We eat out often."], ["end up", "kết cục", "We ended up laughing."], ["fall apart", "vỡ vụn", "The chair fell apart."], ["fall behind", "tụt lại", "He fell behind."], ["fall for", "yêu / mắc lừa", "She fell for him."], ["figure out", "tìm ra", "I figured it out."], ["fill in", "điền vào", "Fill in the form."], ["fill out", "điền đầy đủ", "Fill out this application."], ["fill up", "đổ đầy", "Fill up the tank."], ["find out", "phát hiện", "I found out the truth."], ["fit in", "hòa nhập", "She fits in well."], ["fix up", "sửa chữa", "Fix up the house."], ["focus on", "tập trung vào", "Focus on your work."], ["freak out", "hoảng sợ", "Don't freak out."], ["get across", "truyền đạt", "He got his point across."], ["get along", "hòa thuận", "We get along well."], ["get around", "đi lại / lách luật", "He gets around by bike."], ["get away", "đi nghỉ, đi xa", "We got away for the weekend."], ["get on with", "hòa hợp với", "He gets on with everyone."], ["get back", "trở về", "I got back late."], ["get by", "xoay xở", "We get by."], ["get in", "vào", "Get in the car."], ["get off", "xuống xe", "Get off the bus."], ["get on", "lên xe", "Get on the train."], ["get out", "ra ngoài", "Get out of the car."], ["get over", "vượt qua", "Get over your fear."], ["get through", "hoàn thành / gọi được", "I got through."], ["get together", "tụ họp", "Let's get together."], ["get up", "thức dậy", "Get up early."], ["give away", "tặng / tiết lộ", "Give away old clothes."], ["give back", "trả lại", "Give it back."], ["give in", "đầu hàng", "He gave in."], ["give up", "từ bỏ", "Don't give up."], ["go after", "đuổi theo", "The dog went after the cat."], ["go ahead", "tiến hành", "Go ahead."], ["go away", "rời đi", "Go away."], ["go back", "quay lại", "Go back home."], ["go by", "trôi qua", "Time goes by."], ["go down", "đi xuống", "Temperatures went down."], ["go for", "chọn", "I'll go for the blue one."], ["go off", "nổ / chuông reo", "The alarm went off."], ["go on", "tiếp tục", "Go on."], ["go out", "ra ngoài", "Let's go out."], ["go over", "xem lại", "Go over your notes."], ["go through", "trải qua", "She went through a lot."], ["grow up", "lớn lên", "I grew up here."], ["hand in", "nộp bài", "Hand in your homework."], ["hand out", "phát", "Hand out the papers."], ["hang around", "lảng vảng", "Don't hang around."], ["hang on", "chờ máy", "Hang on a second."], ["hang out", "đi chơi", "We hang out together."], ["head back", "quay về", "Head back now."], ["head out", "đi ra ngoài", "We're heading out."], ["hold back", "kìm nén", "Hold back your tears."], ["hold on", "chờ", "Hold on."], ["keep away", "tránh xa", "Keep away from fire."], ["keep on", "tiếp tục", "Keep on trying."], ["keep up", "theo kịp", "Keep up the good work."], ["keep up with", "theo kịp", "I can't keep up with him."], ["take apart", "tháo rời", "We took the toy apart."], ["help out", "giúp một tay", "She helped out at school."], ["lay off", "sa thải", "The company laid off workers."], ["leave behind", "bỏ lại", "Don't leave me behind."], ["let down", "làm thất vọng", "Don't let me down."], ["let in", "cho vào", "Let him in."], ["let out", "thả ra", "Let the dog out."], ["look after", "chăm sóc", "Look after the baby."], ["look around", "ngó quanh", "Look around."], ["look at", "nhìn", "Look at me."], ["look for", "tìm kiếm", "I'm looking for my keys."], ["look forward to", "mong chờ", "I look forward to seeing you."], ["look into", "tìm hiểu kỹ", "We looked into the problem."], ["look out", "cẩn thận", "Look out!"], ["look over", "xem qua", "Look over the report."], ["look up", "tra cứu", "Look up the word."], ["make out", "nhận ra", "I couldn't make it out."], ["make up", "bịa / làm hòa", "They made up."], ["move in", "chuyển vào", "They moved in."], ["move on", "tiếp tục", "Move on."], ["move out", "chuyển ra", "We moved out."], ["pass on", "truyền lại", "Pass on the message."], ["pass by", "đi ngang qua", "I passed by."], ["pass out", "phát ra", "Pass out the worksheets."], ["pay back", "trả tiền", "Pay me back."], ["pay for", "trả tiền cho", "Pay for the tickets."], ["pick out", "chọn", "Pick out a dress."], ["pick up", "nhặt / đón / học được", "Pick me up."], ["point out", "chỉ ra", "She pointed out the mistake."], ["pull off", "thành công", "Pull off a miracle."], ["pull over", "tấp xe vào", "Pull over."], ["put away", "cất đi", "Put away your toys."], ["put down", "đặt xuống", "Put it down."], ["put off", "trì hoãn", "Put off the meeting."], ["put on", "mặc vào", "Put on your coat."], ["put out", "dập tắt", "Put out the fire."], ["put up with", "chịu đựng", "I can't put up with it."], ["rule out", "loại trừ", "Rule out that option."], ["run away", "bỏ chạy", "Don't run away from your problems."], ["run into", "tình cờ gặp", "I ran into Tom."], ["run out", "hết", "We ran out of milk."], ["run out of", "hết cái gì", "We ran out of paper."], ["run through", "diễn tập", "Run through the speech."], ["set off", "khởi hành", "We set off early."], ["set up", "thành lập", "Set up a company."], ["show off", "khoe khoang", "Stop showing off."], ["show up", "xuất hiện", "He didn't show up."], ["shut down", "đóng cửa", "The factory shut down."], ["sit down", "ngồi xuống", "Sit down."], ["speak up", "nói to hơn", "Speak up."], ["speed up", "tăng tốc", "Speed up."], ["stand by", "sẵn sàng", "Stand by."], ["stand for", "là viết tắt của", "What does UN stand for?"], ["stand out", "nổi bật", "She stands out."], ["start over", "bắt đầu lại", "Start over."], ["stay up", "thức khuya", "I stayed up late."], ["step down", "từ chức", "The CEO stepped down."], ["step in", "vào giúp", "The teacher stepped in to help."], ["stick to", "bám sát", "Stick to the plan."], ["take after", "giống ai", "She takes after her mother."], ["take away", "lấy đi", "Take it away."], ["take back", "rút lại", "Take back your words."], ["take off", "cất cánh / cởi ra", "The plane took off."], ["take on", "đảm nhận", "Take on new challenges."], ["take out", "lấy ra", "Take out your phone."], ["take over", "tiếp quản", "Take over the business."], ["take down", "gỡ xuống", "Take down the old poster."], ["think over", "suy nghĩ kỹ", "Think it over."], ["try on", "thử đồ", "Try on this shirt."], ["try out", "thử nghiệm", "Try out a new idea."], ["turn down", "từ chối / vặn nhỏ", "Turn down the offer."], ["turn off", "tắt", "Turn off the light."], ["turn on", "bật", "Turn on the TV."], ["turn up", "xuất hiện / vặn to", "Turn up the music."], ["use up", "dùng hết", "Use up the paper."], ["wake up", "thức dậy", "Wake up!"], ["work out", "tập luyện / giải quyết", "Everything worked out."]]};
{
/* ============================== ICONS ==============================
   One system for the whole game: Phosphor duotone, plus extra glyphs on the same 256 grid.
   ico(name) makes an SVG for the interface. drawGlyph() paints the same shapes in the game world. */
const TINT = { g: '#ead7ad', r: '#e6bfb2', t: '#aedbd6', s: '#d3dbe4', n: '#bccbe2', e: '#c2d5b6', y: '#ecd9a0', b: '#d2b795', w: '#f6f2e9', h: '#ead7ad', p: '#d3dbe4' }, INK2 = '#1b2d49';
const SVGNS = 'http://www.w3.org/2000/svg';
function svgEl(paths, size) { const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', '0 0 256 256'); s.setAttribute('aria-hidden', 'true'); s.classList.add('ico'); if (size) { s.style.width = size + 'px'; s.style.height = size + 'px'; } for (const a of paths) { const p = document.createElementNS(SVGNS, 'path'); for (const k in a) p.setAttribute(k, a[k]); s.append(p); } return s; }
// an interface icon: ink takes the text colour, the second tone is the same colour, softer
function ico(name, size) { const P_ = ICONS.P[name] || ICONS.P.circle; return svgEl([{ d: P_[0] || 'M0,0', fill: 'currentColor', opacity: '.22' }, { d: P_[1], fill: 'currentColor' }], size); }
const entry = e => ICONS.E[e] || ICONS.E[e.replace(/\uFE0F/g, '')] || ICONS.E[e + '\uFE0F'];
function glyphOf(e) { const m = entry(e); if (!m) return ICONS.H[e] ? ['user-circle', 's'] : ['sparkle', 'g']; return m.split('|'); }
const strokeOf = (d, w) => ({ d, fill: 'none', stroke: INK2, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
// an object icon for lists: same drawing as in the world
function propIcon(e, size) {
  const [n, t] = glyphOf(e); if (!n.startsWith('c.')) { const P_ = ICONS.P[n]; return svgEl([{ d: P_[0] || 'M0,0', fill: TINT[t] }, { d: P_[1], fill: INK2 }], size); }
  const c = ICONS.C[n.slice(2)]; return svgEl([c[0] && { ...strokeOf(c[0], 28), fill: INK2 }, c[0] && { d: c[0], fill: TINT[t] }, c[3] && { d: c[3], fill: '#fffdf8' }, c[1] && strokeOf(c[1], 14), c[2] && { d: c[2], fill: INK2 }].filter(Boolean), size);
}
const GC = new Map();
// facing: most glyphs look to the left, like the scenery code expects; these look to the right
const RIGHTWARD = new Set(["fire-truck", "ambulance", "truck", "moped", "motorcycle", "scooter", "bicycle", "tractor", "car-profile", "rocket-launch", "airplane-tilt", "paper-plane-tilt", "airplane-takeoff", "shopping-cart", "wheelchair", "c.rickshaw"]);
function glyphBitmap(e, size, soft) {
  const q = Math.min(320, Math.ceil(size * (Math.min(2, devicePixelRatio || 1) * 1.5) / 16) * 16), key = e + q + (soft ? 's' : ''); let c = GC.get(key); if (c) return c;
  const [n, t] = glyphOf(e); c = document.createElement('canvas'); c.width = c.height = q; const x = c.getContext('2d'); x.scale(q / 280, q / 280); x.translate(12, 12); x.lineCap = x.lineJoin = 'round'; if (RIGHTWARD.has(n)) { x.translate(256, 0); x.scale(-1, 1); }
  const ink = soft ? '#51647f' : INK2, P2 = d => new Path2D(d || 'M0,0');
  if (n.startsWith('c.')) { const g = ICONS.C[n.slice(2)], u = P2(g[0]), k = P2(g[1]), w = soft ? 20 : 26; if (!soft) { x.strokeStyle = '#fffdf8'; x.lineWidth = w + 14; x.stroke(u); x.lineWidth = 26; x.stroke(k); } x.strokeStyle = x.fillStyle = ink; x.lineWidth = w; if (g[0]) { x.stroke(u); x.fillStyle = TINT[t]; x.fill(u); } if (g[3]) { x.fillStyle = '#fffdf8'; x.fill(P2(g[3])); } x.lineWidth = soft ? 10 : 14; x.stroke(k); x.fillStyle = ink; x.fill(P2(g[2])); }
  else { const g = ICONS.P[n], a = P2(g[0]), k = P2(g[1]); if (!soft) { x.strokeStyle = x.fillStyle = '#fffdf8'; x.lineWidth = 14; x.stroke(k); x.fill(k); } x.fillStyle = '#fffdf8'; x.fill(a); x.fillStyle = TINT[t]; x.fill(a); x.fillStyle = ink; x.fill(k); }
  if (GC.size > 700) GC.clear(); GC.set(key, c); return c;
}
// x is the middle, y the ground line
function drawGlyph(e, x, y, size, soft) { if (ICONS.H[e] && size >= 24) { figure(ICONS.H[e], x, y, size); return; } const s = size * 1.12; ctx.drawImage(glyphBitmap(e, size, soft), x - s / 2, y - s * .93, s, s); }
/* ============================== WORLD ============================== */
const W = 1000, H = 560, WORLD = 3600, FLOOR = 452, Z = 1.24, TOP = 64, VW = W / 1.24;
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const fit = () => { const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(cv.clientWidth * d); cv.height = Math.round(cv.clientWidth * H / W * d); };
const roCv = new ResizeObserver(fit); roCv.observe(cv);
const FONT = 'Nunito,ui-rounded,"SF Pro Rounded","Segoe UI",system-ui,sans-serif';
const ROOMS = [
  { id: 'porch', name: 'Porch', x0: 0, x1: 430, wall: '#a9d8ef' },
  { id: 'living', name: 'Living room', x0: 430, x1: 1400, wall: '#ffeccc' },
  { id: 'kitchen', name: 'Kitchen', x0: 1400, x1: 2300, wall: '#d9f3e2' },
  { id: 'bedroom', name: 'Bedroom', x0: 2300, x1: 3000, wall: '#e6dcfa' },
  { id: 'bathroom', name: 'Bathroom', x0: 3000, x1: 3600, wall: '#cdeefa' },
  { id: 'busstop', name: 'Bus stop', x0: -700, x1: 0, wall: '#a9d8ef', town: 1 }, { id: 'shop', name: 'Clothes shop', x0: -1600, x1: -700, wall: '#fbe3ec', town: 1 },
  { id: 'market', name: 'Supermarket', x0: -2600, x1: -1600, wall: '#e8f4e0', town: 1 }, { id: 'school', name: 'School', x0: -3500, x1: -2600, wall: '#fff1c9', town: 1 }, { id: 'zoo', name: 'Zoo', x0: -4800, x1: -3500, wall: '#bfe6f5', town: 1 }
];
const roomAt = x => ROOMS.find(r => x >= r.x0 && x < r.x1) || ROOMS[1];
// fixtures: things built into the house
const F = {
  door: { x: 430, name: 'front door' }, binOut: { x: 150, name: 'outdoor bin' }, hook: { x: 490, name: 'coat hook' }, rack: { x: 560, name: 'shoe rack' },
  sofa: { x: 730, w: 230, seat: 40, name: 'sofa' }, ctable: { x: 930, w: 150, top: 42, name: 'coffee table' }, carpet: { x0: 780, x1: 1090, name: 'carpet' },
  tv: { x: 1180, w: 130, top: 56, name: 'TV' }, plant: { x: 1320, name: 'plant' }, winL: { x: 1000, room: 'living', name: 'window' },
  counter: { x0: 1450, x1: 1800, top: 92, name: 'counter' }, ksink: { x: 1640, name: 'kitchen sink' }, stove: { x0: 1810, x1: 1920, top: 92, name: 'stove' },
  fridge: { x: 2010, name: 'fridge' }, binK: { x: 2130, name: 'kitchen bin' }, winK: { x: 1610, room: 'kitchen', name: 'window' },
  stand: { x: 2380, w: 60, top: 56, name: 'bedside table' }, plug: { x: 2335, name: 'plug socket' }, bed: { x: 2580, w: 250, top: 52, name: 'bed' }, winB: { x: 2580, room: 'bedroom', name: 'window' },
  wardrobe: { x: 2890, name: 'wardrobe' }, rail: { x: 3070, name: 'towel rail' }, bsink: { x0: 3140, x1: 3290, top: 86, name: 'bathroom sink' }, shower: { x0: 3390, x1: 3550, name: 'shower' }
};
const SURF = [
  { id: 'rack', x0: 530, x1: 590, top: 30 }, { id: 'ctable', x0: 855, x1: 1005, top: 42 }, { id: 'tv', x0: 1115, x1: 1245, top: 56 }, { id: 'counter', x0: 1450, x1: 1800, top: 92 },
  { id: 'stove', x0: 1810, x1: 1920, top: 92 }, { id: 'stand', x0: 2350, x1: 2410, top: 56 }, { id: 'bed', x0: 2455, x1: 2705, top: 52 }, { id: 'bsink', x0: 3140, x1: 3290, top: 86 }, { id: 'sofa', x0: 615, x1: 845, top: 40 }
];
const surfAt = x => SURF.find(s => x >= s.x0 && x <= s.x1);
const surfTop = id => id === 'floor' ? 0 : (SURF.find(s => s.id === id) || { top: 0 }).top;
const ITEM_TYPES = {
  book: ['book', ['book'], 30], cards: ['cards', ['cards', 'deck of cards', 'deck', 'card'], 24], paper: ['paper', ['paper', 'sheet of paper', 'sheet'], 30], pen: ['pen', ['pen', 'pencil'], 26],
  choc: ['chocolate bar', ['chocolate bar', 'chocolate', 'bar'], 28], present: ['present', ['present', 'gift'], 34], pkg: ['package', ['package', 'parcel', 'box'], 40], ball: ['ball', ['ball'], 22],
  wcan: ['watering can', ['watering can', 'can'], 34], vac: ['vacuum cleaner', ['vacuum cleaner', 'vacuum', 'hoover'], 36], apple: ['apple', ['apple'], 18], knife: ['knife', ['knife'], 28],
  glass: ['glass', ['glass', 'cup of water', 'water glass'], 16], egg: ['egg', ['egg', 'eggs'], 12], salt: ['salt', ['salt', 'salt shaker'], 12], spoon: ['spoon', ['spoon'], 22],
  kettle: ['kettle', ['kettle'], 34], pan: ['pan', ['pan', 'frying pan'], 46], pot: ['pot of soup', ['soup', 'pot', 'food'], 40], broom: ['broom', ['broom'], 20], mop: ['mop', ['mop'], 20],
  clothes: ['clothes', ['clothes', 'laundry'], 50], tbrush: ['toothbrush', ['toothbrush', 'toothpaste'], 20], cup: ['cup', ['cup', 'mug'], 16], comb: ['comb', ['comb', 'brush'], 20], soap: ['soap', ['soap'], 16],
  dryer: ['hair dryer', ['hair dryer', 'hairdryer', 'dryer'], 26], clipper: ['nail clippers', ['nail clippers', 'clippers'], 14], towel: ['towel', ['towel'], 30], coat: ['coat', ['coat'], 34],
  tissue: ['tissues', ['tissue', 'tissues', 'tissue box'], 24], remote: ['remote', ['remote', 'remote control'], 20], trash: ['trash bag', ['trash bag', 'rubbish bag', 'bin bag', 'trash', 'garbage', 'rubbish'], 30],
  lamp: ['lamp', ['lamp'], 26]
};
let items, S, ben, here = null, selected = null, lastItem = null, cam = { x: 380 };
function mkItem(id, type, x, on, extra = {}) { const t = ITEM_TYPES[type]; return { id, type, name: t[0], w: t[2], x, on, home: { x, on }, ...extra }; }
function makeItems() { return [
    mkItem('book', 'book', 872, 'ctable', { open: false, page: 0 }), mkItem('cards', 'cards', 902, 'ctable', { shuffled: false }), mkItem('paper', 'paper', 936, 'ctable', { form: 'flat' }), mkItem('pen', 'pen', 962, 'ctable'),
    mkItem('choc', 'choc', 988, 'ctable', { pieces: false, bites: 0 }), mkItem('remote', 'remote', 1150, 'tv'), mkItem('present', 'present', 600, 'floor', { wrapped: true }), mkItem('pkg', 'pkg', 505, 'floor', { open: false }),
    mkItem('ball', 'ball', 1080, 'floor'), mkItem('wcan', 'wcan', 1265, 'floor', { water: true }), mkItem('vac', 'vac', 1370, 'floor'),
    mkItem('apple', 'apple', 1475, 'counter', { st: 'whole', bites: 0 }), mkItem('glass', 'glass', 1585, 'counter', { water: 0 }),
    mkItem('egg1', 'egg', 1690, 'counter'), mkItem('egg2', 'egg', 1706, 'counter'), mkItem('salt', 'salt', 1730, 'counter'), mkItem('spoon', 'spoon', 1752, 'counter'), mkItem('kettle', 'kettle', 1782, 'counter', { water: true, hot: false }),
    mkItem('pan', 'pan', 1840, 'stove', { egg: 0, fried: false }), mkItem('pot', 'pot', 1892, 'stove', { temp: 'cold', salt: 0, left: 3 }), mkItem('broom', 'broom', 2235, 'floor'), mkItem('mop', 'mop', 2262, 'floor'), mkItem('trash', 'trash', 2130, 'bin'),
    mkItem('lamp', 'lamp', 2380, 'stand', { fixed: true }), mkItem('tissue', 'tissue', 2398, 'stand'), mkItem('clothes', 'clothes', 2640, 'bed', { folded: false }),
    mkItem('tbrush', 'tbrush', 3160, 'bsink'), mkItem('cup', 'cup', 3182, 'bsink', { water: 0 }), mkItem('comb', 'comb', 3205, 'bsink'), mkItem('soap', 'soap', 3228, 'bsink'), mkItem('dryer', 'dryer', 3254, 'bsink'), mkItem('clipper', 'clipper', 3276, 'bsink'),
    mkItem('towel', 'towel', 3070, 'rail'), mkItem('coat', 'coat', 490, 'hook'), ...TOWN_ITEMS()
  ]; }
function fresh() {
  items = makeItems();
  items.find(i => i.id === 'egg2').name = 'egg';
  S = {
    lights: { porch: true, living: true, kitchen: true, bedroom: false, bathroom: true, busstop: true, shop: true, market: true, school: true, zoo: true }, bus: { x: -9000, ben: false, open: false, tok: 0, dir: 1, busy: false }, min: 8 * 60, ff: 1, skip: 0, drawer: 0, mv: {}, board: 'Hello, class!', bellT: 0, beep: 0, fitting: false, win: { living: false, kitchen: false, bedroom: false }, curtains: { living: true, bedroom: false },
    door: { open: false, locked: false }, plugged: true, lampOn: false, tv: false, stove: { pan: false, pot: false }, shower: false, ktap: false, btap: false,
    bed: 'messy', sheets: '#7fb3e6', plant: 'dry', dirt: [880, 1530, 2470, 3320, 1980], floorWet: 0, carpet: 'dusty', table: 'sticky', trashOut: false, spill: 0
  };
  ben = {
    x: 820, face: 1, on: 'floor', pose: null, from: null, to: null, t0: 0, dur: 1, ov: null, ovT: 0, walking: false, back: false, tiptoe: false, speed: 1, hold: null, say: null, sayT: 0, mouth: null,
    shirt: true, shirtColor: '#ffd166', jacket: false, zip: false, buttons: true, sleeves: false, tucked: false, pantsUp: true, belt: false, shoes: true, laces: true,
    hair: 'messy', hairWet: false, flyH: 0, scale: 1, alpha: 1, hue: 0, extraRot: 0, spinX: 1, baseH: null, juggle: 0, hidden: false, wet: false, soap: false, foam: false, teeth: false, face1: false, hands: false, nails: 'long', smell: 'ok', sleep: false, full: 0
  };
  ben.pose = { ...POSES.stand }; ben.from = { ...POSES.stand }; ben.to = { ...POSES.stand };
  here = null; selected = null; lastItem = null; parts.length = 0;
}
const parts = [];
const get = id => items.find(i => i.id === id && !i.gone);
function itemY(i) { if (i.on === 'hand' || i.on === 'head') return null; if (i.on === 'free') return FLOOR - (i.fy || 0); if (i.on === 'hook') return FLOOR - 170; if (i.on === 'rail') return FLOOR - 120; if (i.on === 'bin') return FLOOR - 40; return FLOOR - surfTop(i.on); }
function roomOfItem(i) { return roomAt(i.on === 'hand' ? ben.x : i.x).id; }

/* ============================== CHARACTER ============================== */
// angles in degrees. arm: [shoulder from straight down (+ forward), elbow bend]; leg: [hip from down (+ forward), knee bend (+ back)]
const P = (o) => ({ torso: 0, head: 0, aF: [12, 14], aB: [-12, 14], lF: [0, 0], lB: [0, 0], hipY: 44, rot: 0, eyes: 'open', mouth: 'smile', ...o });
const POSES = {
  stand: P({}), straight: P({ torso: -2, aF: [4, 4], aB: [-4, 4] }),
  sit: P({ hipY: 3, lF: [88, 88], lB: [84, 84], aF: [20, 50], aB: [10, 40] }), sitStraight: P({ hipY: 3, torso: -6, lF: [88, 88], lB: [84, 84], aF: [10, 40], aB: [4, 40] }),
  sitBack: P({ hipY: 3, torso: -22, lF: [86, 80], lB: [82, 80], aF: [-20, 20], aB: [-30, 20] }), sitForward: P({ hipY: 3, torso: 26, lF: [88, 88], lB: [84, 84], aF: [40, 60], aB: [30, 60] }),
  cross: P({ hipY: 6, lF: [82, 150], lB: [76, 160], aF: [30, 60], aB: [20, 60] }), sitLegs: P({ hipY: 6, torso: -8, lF: [92, 0], lB: [88, 0], aF: [-20, 0], aB: [-30, 0] }),
  lieUp: P({ hipY: 9, rot: -90, aF: [6, 0], aB: [-6, 0], eyes: 'open' }), lieDown: P({ hipY: 9, rot: 90, aF: [6, 0], aB: [-6, 0] }), side: P({ hipY: 10, rot: -90, lF: [40, 50], lB: [30, 40], aF: [60, 60], aB: [50, 60] }),
  curl: P({ hipY: 12, rot: -90, torso: 40, head: 20, lF: [120, 150], lB: [110, 150], aF: [80, 120], aB: [70, 120], eyes: 'closed' }), sleep: P({ hipY: 9, rot: -90, aF: [6, 0], aB: [-6, 0], eyes: 'closed', mouth: 'flat' }),
  kneel: P({ hipY: 23, lF: [0, 92], lB: [-4, 92], aF: [10, 20], aB: [-10, 20] }), squat: P({ hipY: 15, torso: 22, lF: [110, 160], lB: [100, 160], aF: [50, 30], aB: [40, 30] }),
  crouch: P({ hipY: 30, torso: 18, lF: [55, 85], lB: [45, 85], aF: [30, 30], aB: [20, 30] }), bend: P({ hipY: 44, torso: 82, aF: [-6, 0], aB: [-14, 0], head: -10 }),
  oneLeg: P({ lF: [70, 100], aF: [80, 0], aB: [-80, 0] }), tiptoe: P({ hipY: 48, aF: [50, 110], aB: [40, 110] }),
  armsUp: P({ aF: [175, 0], aB: [170, 0], hipY: 46 }), reachUp: P({ aF: [168, 0], aB: [-14, 14], hipY: 47 }), raise: P({ aF: [165, 12], aB: [-10, 14] }),
  crossArms: P({ aF: [34, 118], aB: [24, 118] }), behind: P({ aF: [-36, 60], aB: [-40, 60] }), shrug: P({ aF: [18, 110], aB: [10, 110], head: -8, mouth: 'flat' }),
  leanF: P({ torso: 18, aF: [20, 20], aB: [0, 20] }), leanB: P({ torso: -16, aF: [-10, 10], aB: [-20, 10] }), relax: P({ aF: [6, 6], aB: [-6, 6], head: 10, eyes: 'closed' }),
  hold: P({ aF: [60, 40], aB: [-12, 14] }), offer: P({ aF: [82, 6], aB: [-12, 14] }), point: P({ aF: [96, -4], aB: [-12, 14], head: -4, mouth: 'open' }), twoHands: P({ aF: [60, 40], aB: [52, 40] }), reach: P({ aF: [80, 0] }),
  handFace: P({ aF: [40, 150], aB: [30, 150] }), handHead: P({ aF: [150, 120], aB: [140, 120] }), handMouth: P({ aF: [30, 150], aB: [-12, 14] }), scratch: P({ aF: [160, 150], aB: [-12, 14] }),
  sinkBend: P({ torso: 34, aF: [60, 70], aB: [50, 70], head: -6 }), chef: P({ torso: 10, aF: [60, 50], aB: [50, 60] }), push: P({ torso: 20, aF: [80, 10], aB: [76, 10] }), pull: P({ torso: -14, aF: [80, 0], aB: [76, 0] }),
  sweep: P({ torso: 18, aF: [40, 40], aB: [20, 60] }), cheer: P({ aF: [170, 20], aB: [-10, 14], mouth: 'open' }), lift: P({ aF: [120, 30], aB: [110, 30], hipY: 45 })
};
const OV = {
  cheer: (p, t) => { p.aF = [165, 10]; p.aB = [155, 10]; p.mouth = 'open'; p.eyes = 'happy'; p.hop = Math.abs(Math.sin(t * 10)) * 6; },
  nod: (p, t) => { p.head += Math.sin(t * 12) * 12; }, shake: (p, t) => { p.head += Math.sin(t * 16) * 4; p.look = Math.sin(t * 16) > 0 ? 1 : -1; },
  wobble: (p, t) => { p.torso += Math.sin(t * 6) * 6; p.aF[0] += Math.sin(t * 6) * 10; }, scrub: (p, t) => { p.aF[1] += Math.sin(t * 22) * 22; p.aB[1] += Math.cos(t * 22) * 22; },
  brush: (p, t) => { p.aF[1] += Math.sin(t * 26) * 10; p.mouth = 'open'; }, chew: (p, t) => { p.mouth = Math.sin(t * 10) > 0 ? 'open' : 'flat'; }, stir: (p, t) => { p.aF[0] += Math.sin(t * 9) * 12; p.aF[1] += Math.cos(t * 9) * 12; },
  shakeIt: (p, t) => { p.aF[0] += Math.sin(t * 30) * 14; p.aB[0] += Math.sin(t * 30) * 14; }, sweep: (p, t) => { p.aF[0] += Math.sin(t * 7) * 22; p.aB[0] += Math.sin(t * 7) * 22; p.torso += Math.sin(t * 7) * 4; },
  yawn: (p, t) => { p.mouth = 'O'; p.eyes = 'closed'; }, sneeze: (p, t) => { const k = (t % 1.2) > 0.9 ? 1 : 0; p.torso += k * 26; p.mouth = k ? 'O' : 'flat'; p.eyes = 'closed'; },
  cough: (p, t) => { p.torso += Math.abs(Math.sin(t * 10)) * 10; p.mouth = 'O'; }, shrug: (p, t) => { const k = Math.abs(Math.sin(t * 4)); p.aF[1] = 80 + k * 40; p.aB[1] = 80 + k * 40; p.lift = k * 4; },
  breathe: (p, t) => { p.aF[0] = 30 + Math.sin(t * 1.6) * 30; p.aB[0] = 20 + Math.sin(t * 1.6) * 30; p.eyes = 'closed'; }, wave: (p, t) => { p.aF = [160, 20 + Math.sin(t * 12) * 25]; },
  jacks: (p, t) => { const k = Math.sin(t * 8) > 0; p.aF = k ? [170, 0] : [20, 0]; p.aB = k ? [170, 0] : [-20, 0]; p.lF = k ? [20, 0] : [0, 0]; p.lB = k ? [-20, 0] : [0, 0]; p.hop = Math.abs(Math.sin(t * 8)) * 8; },
  dance: (p, t) => { p.torso += Math.sin(t * 8) * 10; p.aF = [120 + Math.sin(t * 8) * 40, 40]; p.aB = [120 - Math.sin(t * 8) * 40, 40]; p.hop = Math.abs(Math.sin(t * 8)) * 6; p.mouth = 'open'; },
  rub: (p, t) => { p.aF[0] += Math.sin(t * 18) * 6; p.aB[0] -= Math.sin(t * 18) * 6; }, roll: (p, t) => { p.rot += Math.sin(t * 6) * 20; }, shiver: (p, t) => { p.torso += Math.sin(t * 40) * 2; },
  flip: (p, t) => { p.aF[0] += Math.sin(t * 10) * 30; }, tie: (p, t) => { p.aF[1] += Math.sin(t * 20) * 15; p.aB[1] += Math.cos(t * 20) * 15; }, fist: (p, t) => { p.aF = [150 + Math.sin(t * 10) * 15, 70]; p.mouth = 'open'; p.hop = Math.abs(Math.sin(t * 10)) * 4; },
  laugh: (p, t) => { p.mouth = 'open'; p.eyes = 'happy'; p.hop = Math.abs(Math.sin(t * 16)) * 2; }, count: (p, t) => { p.aF = [100, 20 + Math.sin(t * 6) * 20]; p.mouth = 'open'; }
};
const lerp = (a, b, k) => a + (b - a) * k;
function curPose(t) {
  const k = Math.min(1, (t - ben.t0) / ben.dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, a = ben.from, b = ben.to;
  const p = { torso: lerp(a.torso, b.torso, e), head: lerp(a.head, b.head, e), aF: [lerp(a.aF[0], b.aF[0], e), lerp(a.aF[1], b.aF[1], e)], aB: [lerp(a.aB[0], b.aB[0], e), lerp(a.aB[1], b.aB[1], e)],
    lF: [lerp(a.lF[0], b.lF[0], e), lerp(a.lF[1], b.lF[1], e)], lB: [lerp(a.lB[0], b.lB[0], e), lerp(a.lB[1], b.lB[1], e)], hipY: lerp(a.hipY, b.hipY, e), rot: lerp(a.rot, b.rot, e), eyes: k > .5 ? b.eyes : a.eyes, mouth: k > .5 ? b.mouth : a.mouth, look: 0, hop: 0, lift: 0 };
  if (ben.walking) { const ph = Math.sin(t * (ben.tiptoe ? 16 : 11) * ben.speed), amp = ben.tiptoe ? 14 : 26; p.lF = [ph * amp, Math.max(0, -ph) * 30]; p.lB = [-ph * amp, Math.max(0, ph) * 30]; if (!ben.hold && (ben.poseName === 'stand' || ben.poseName === 'tiptoe' || !ben.poseName)) { p.aF = [-ph * 22, 16]; p.aB = [ph * 22, 16]; } p.hop = Math.abs(ph) * 2; }
  if (ben.ov && OV[ben.ov]) OV[ben.ov](p, t);
  if (ben.sleep) { p.eyes = 'closed'; }
  return p;
}
function setPose(name, ms = 360, over) { ms *= TEMPO; const t = now() / 1000; ben.from = curPose(t); ben.from.eyes = ben.to.eyes; ben.from.mouth = ben.to.mouth; ben.to = { ...(POSES[name] || POSES.stand), ...(over || {}) }; ben.poseName = name; ben.t0 = t; ben.dur = ms / 1000; return wait(ms); }

/* ============================== ANIMATION / HELPERS ============================== */
const now = () => performance.now();
const wait = ms => new Promise(r => { const t = now() + ms; const chk = () => { if (stopFlag) r(); else if (now() >= t) r(); else requestAnimationFrame(chk); }; chk(); });
let stopFlag = false;
class Fail extends Error {}
const fail = m => { throw new Fail(m); };
function say(t, ms) { ben.say = t; ben.sayT = now() + (ms || Math.max(2400, t.length * 70)); speak(t); }
function pop(x, y, txt, c = '#fff') { parts.push({ x, y, vx: 0, vy: -36, life: 1.2, txt, c }); }
function fx(kind, x, y, n = 8) {
  for (let i = 0; i < n; i++) {
    if (kind === 'water') parts.push({ x: x + (Math.random() - .5) * 30, y, vx: (Math.random() - .5) * 20, vy: 80 + Math.random() * 120, life: .8, dot: '#7cc6f2', g: 1 });
    if (kind === 'bubble') parts.push({ x: x + (Math.random() - .5) * 24, y: y + (Math.random() - .5) * 10, vx: (Math.random() - .5) * 20, vy: -20 - Math.random() * 30, life: 1.2, ring: '#ffffff' });
    if (kind === 'steam') parts.push({ x: x + (Math.random() - .5) * 16, y, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 20, life: 1.4, puff: 'rgba(255,255,255,.7)' });
    if (kind === 'dust') parts.push({ x: x + (Math.random() - .5) * 40, y, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 30, life: .9, puff: 'rgba(160,130,90,.55)' });
    if (kind === 'spark') parts.push({ x: x + (Math.random() - .5) * 40, y: y + (Math.random() - .5) * 30, vx: 0, vy: -20, life: 1, txt: '✦', c: '#ffd166' });
    if (kind === 'crumb') parts.push({ x, y, vx: (Math.random() - .5) * 70, vy: 30 + Math.random() * 60, life: .7, dot: '#e8c99a', g: 1 });
    if (kind === 'heart') parts.push({ x: x + (Math.random() - .5) * 30, y, vx: (Math.random() - .5) * 20, vy: -30, life: 1.2, txt: '♥', c: '#ff7a9a' });
  }
}
async function walk(x, opt = {}) {
  x = Math.max(XMIN + 30, Math.min(WORLD - 30, x));
  if (!S.door.open && ((ben.x > 445 && x < 445) || (ben.x < 415 && x > 415))) {
    const side = ben.x > 430 ? 448 : 412; if (Math.abs(ben.x - side) > 4) await walk(side, opt);
    if (S.door.locked) { S.door.locked = false; pop(side, FL - 110, "click", "#ffd166"); }
    await openDoor();
  }
  if (!ben.riding) await getUp();
  const dir = Math.sign(x - ben.x); if (!dir) return;
  ben.face = opt.back ? -dir : dir; ben.back = !!opt.back; ben.tiptoe = !!opt.tiptoe;
  if (!ben.riding && ben.poseName !== 'stand' && ben.poseName !== 'tiptoe' && !ben.hold) await setPose(opt.tiptoe ? 'tiptoe' : 'stand', 200);
  if (opt.tiptoe) await setPose('tiptoe', 150);
  ben.walking = true;
  const sp = (opt.back ? 130 : opt.tiptoe ? 120 : 250) * (opt.run ? 2.2 : 1) * (Math.abs(x - ben.x) > 1200 ? 1.6 : 1);
  await new Promise(res => { let last = now(); const step = () => { if (stopFlag) { res(); return; } const t = now(), dt = Math.min(.05, (t - last) / 1000); last = t; const d = x - ben.x, st = sp * ben.speed * dt; if (Math.abs(d) <= st) { ben.x = x; res(); return; } ben.x += Math.sign(d) * st; requestAnimationFrame(step); }; step(); });
  ben.walking = false; ben.back = false; ben.tiptoe = false;
}
async function openDoor() { await setPose('reach', 250); S.door.open = true; pop(430, FLOOR - 120, 'Creak!'); await setPose(ben.hold ? 'hold' : 'stand', 200); }
async function getUp() { if (ben.riding) { ben.riding = null; ben.baseH = null; ben.on = 'floor'; ben.x += ben.face * 40; } if (ben.hidden) { ben.alpha = 1; ben.hidden = false; } if (ben.on === 'fix' && ben.baseH) { await setPose('crouch', 120); await tw(ben, 'baseH', 0, 260); } if (ben.on === 'fix' || ben.baseH != null) { ben.baseH = null; ben.extraRot = 0; ben.flyH = 0; if (ben.alpha < 1 && ben.alpha > .3) ben.alpha = 1; } if (ben.on !== 'floor' || ['sit', 'sitStraight', 'sitBack', 'sitForward', 'cross', 'sitLegs', 'lieUp', 'lieDown', 'side', 'curl', 'sleep', 'kneel', 'squat', 'crouch'].includes(ben.poseName)) { ben.sleep = false; ben.on = 'floor'; await setPose('stand', 380); } }
const frontOf = (x, w = 0) => ben.x < x ? x - w / 2 - 22 : x + w / 2 + 22;
async function goTo(x, w = 0) { await walk(frontOf(x, w)); ben.face = Math.sign(x - ben.x) || ben.face; }
async function goRoom(id) { const r = ROOMS.find(q => q.id === id); if (roomAt(ben.x).id === id) return; await walk((r.x0 + r.x1) / 2); }
async function holdPose() { await setPose(ben.hold && get(ben.hold) && ['pan', 'pot', 'vac', 'clothes', 'pkg', 'present', 'trash'].includes(get(ben.hold).type) ? 'twoHands' : ben.hold ? 'hold' : 'stand', 220); }
async function fetch(it) {
  if (!it) fail("I can't find that.");
  if (it.on === 'hand') return it;
  if (ben.hold && ben.hold !== it.id) await putDownHere();
  await goTo(it.x, 10);
  if (it.on === 'head') { await setPose('handHead', 250); it.on = 'hand'; ben.hold = it.id; await holdPose(); return it; }
  const h = it.on === 'free' ? (it.fy || 0) : it.on === 'hook' ? 170 : it.on === 'rail' ? 120 : surfTop(it.on);
  if (h > 150) await tw(ben, 'flyH', h - 120, 260);
  if (h < 25) await setPose('bend', 300); else if (h > 120) await setPose('reachUp', 300); else await setPose('reach', 260);
  if (it.on === 'bin') { if (!S.trashOut) { it.on = 'hand'; } } else it.on = 'hand';
  ben.hold = it.id; lastItem = it.id; if (ben.flyH) await tw(ben, 'flyH', 0, 220); await holdPose(); return it;
}
async function putOn(it, surfId, x) {
  const s = surfId === 'floor' ? null : SURF.find(q => q.id === surfId);
  const tx = x ?? (s ? Math.max(s.x0 + 14, Math.min(s.x1 - 14, ben.x + ben.face * 30)) : ben.x + ben.face * 34);
  if (s && (ben.x < s.x0 - 40 || ben.x > s.x1 + 40)) await goTo((s.x0 + s.x1) / 2, s.x1 - s.x0);
  const top = s ? s.top : 0; await setPose(top < 25 ? 'bend' : 'reach', 260);
  it.on = surfId; it.x = s ? Math.max(s.x0 + 10, Math.min(s.x1 - 10, x ?? ben.x + ben.face * 30)) : (x ?? ben.x + ben.face * 34); if (ben.hold === it.id) ben.hold = null;
  await setPose('stand', 220);
}
async function putDownHere(x) { const it = get(ben.hold); if (!it) return; const s = surfAt(ben.x + ben.face * 30); await putOn(it, s ? s.id : 'floor', x); }
async function useHere(x, w) { await goTo(x, w); }
const items_ = () => items.filter(i => !i.gone);

/* ============================== VOICE ============================== */
let voiceOn = true; try { voiceOn = localStorage.getItem('h-voice') !== 'off'; } catch (e) {}
const synth = window.speechSynthesis;
function speak(t, force, rate, pitch) { if ((!voiceOn && !force) || !synth) return; try { if (force) synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; const v = synth.getVoices().find(v => /en[-_]US/i.test(v.lang) && /google|natural|samantha|aria|jenny/i.test(v.name)) || synth.getVoices().find(v => /en[-_]US/i.test(v.lang)); if (v) u.voice = v; u.rate = rate || .95; if (pitch) u.pitch = pitch; synth.speak(u); } catch (e) {} }
/* ============================== DRAWING ============================== */
const rr = (x, y, w, h, r, f, s, lw = 2) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.strokeStyle = s; ctx.lineWidth = lw; ctx.stroke(); } };
const circ = (x, y, r, f) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = f; ctx.fill(); };
const ell = (x, y, rx, ry, f, s, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, 7); if (f) { ctx.fillStyle = f; ctx.fill(); } if (s) { ctx.strokeStyle = s; ctx.lineWidth = lw; ctx.stroke(); } };
const INK = '#3a2c25', FL = FLOOR;
function drawWindow(x, room, curtainsKey) {
  const y = 120, w = 130, h = 110, open = S.win[room];
  rr(x - w / 2 - 8, y - 8, w + 16, h + 16, 6, '#8a5a33'); ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 3); ctx.clip(); skyBox(x - w / 2, y, w, h, now() / 1000, .55); ctx.restore();
  if (open) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - w / 2, y, w / 2 - 4, h); ctx.fillStyle = '#8a5a33'; ctx.fillRect(x - 6, y, 4, h); }
  else { ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x - w / 2 + 6, y + 6, 20, h - 12); ctx.fillStyle = '#8a5a33'; ctx.fillRect(x - 2, y, 4, h); ctx.fillRect(x - w / 2, y + h / 2 - 2, w, 4); }
  if (curtainsKey) { const c = S.curtains[curtainsKey], cw = c ? 22 : w / 2 + 4; ctx.fillStyle = '#d1495b'; rr(x - w / 2 - 14, y - 14, cw, h + 30, 6, '#d1495b'); rr(x + w / 2 + 14 - cw, y - 14, cw, h + 30, 6, '#d1495b'); ctx.fillStyle = '#5b3a1f'; ctx.fillRect(x - w / 2 - 20, y - 18, w + 40, 6); }
}
const MVD = {
  ctable: t => {
  rr(855, FL - 44, 150, 8, 3, '#8a5a33', INK); ctx.fillStyle = '#6e4426'; ctx.fillRect(862, FL - 36, 7, 36); ctx.fillRect(991, FL - 36, 7, 36); if (S.table === 'sticky') { ell(930, FL - 44, 18, 2.5, 'rgba(150,90,40,.5)'); }
  },
  tv: t => {
  rr(1115, FL - 56, 130, 56, 4, '#5b4636', INK); rr(1125, FL - 150, 110, 80, 5, '#222', INK); if (S.tv) { const g = ctx.createLinearGradient(1125, 0, 1235, 0); g.addColorStop(0, `hsl(${t * 60 % 360},70%,60%)`); g.addColorStop(1, `hsl(${(t * 60 + 140) % 360},70%,60%)`); rr(1131, FL - 144, 98, 68, 3, g); } ctx.fillStyle = '#222'; ctx.fillRect(1176, FL - 70, 8, 14);
  },
  plant: t => {
  rr(1300, FL - 40, 40, 40, 6, '#c8643b', INK); const dry = S.plant === 'dry'; for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(1320, FL - 40); ctx.rotate(-1.2 + i * .48 + (dry ? .3 * Math.sign(i - 2.5) : 0)); ctx.beginPath(); ctx.ellipse(0, -26, 8, 24, 0, 0, 7); ctx.fillStyle = dry ? '#a39a4a' : '#3c9a4c'; ctx.fill(); ctx.restore(); }
  },
  wardrobe: t => {
  rr(2830, FL - 210, 120, 210, 6, '#8a5a33', INK); ctx.fillStyle = '#6e4426'; ctx.fillRect(2888, FL - 205, 3, 200); circ(2880, FL - 110, 3, '#ffd166'); circ(2899, FL - 110, 3, '#ffd166');
  },
  fridge: t => {
  rr(1965, FL - 200, 90, 200, 8, '#eef2f4', INK); ctx.fillStyle = '#b8c2c8'; ctx.fillRect(1965, FL - 130, 90, 3); rr(2040, FL - 185, 5, 40, 2, '#9aa5ad'); rr(2040, FL - 115, 5, 50, 2, '#9aa5ad');
  }
};
function drawHouse(t) {
  // sky and rooms
  for (const r of ROOMS) { ctx.fillStyle = r.wall; ctx.fillRect(r.x0, 0, r.x1 - r.x0, FL); }
  ctx.fillStyle = '#7ec06a'; ctx.fillRect(0, FL, 430, H - FL); skyBox(0, 18, 430, FL - 18, t, 1); ctx.fillStyle = '#a9d99a'; ctx.beginPath(); ctx.moveTo(0, FL); ctx.quadraticCurveTo(110, FL - 90, 230, FL - 24); ctx.quadraticCurveTo(330, FL - 70, 430, FL - 10); ctx.lineTo(430, FL); ctx.fill(); for (let i = 0; i < 9; i++) { ctx.fillStyle = '#5fae4e'; const gx = 20 + i * 46; ctx.beginPath(); ctx.moveTo(gx, FL + 4); ctx.lineTo(gx + 3 + Math.sin(t * 2 + i) * 2, FL - 8); ctx.lineTo(gx + 7, FL + 4); ctx.fill(); }
  for (const r of ROOMS.slice(1)) { ctx.fillStyle = 'rgba(255,255,255,.22)'; for (let x = r.x0; x < r.x1; x += 50) ctx.fillRect(x, 0, 25, FL); }
  roomDecor(t);
  { const g = ctx.createLinearGradient(0, FL, 0, FL + 70); g.addColorStop(0, '#d9a066'); g.addColorStop(1, '#b97f48'); ctx.fillStyle = g; ctx.fillRect(430, FL, WORLD - 430, H - FL); } ctx.strokeStyle = 'rgba(70,40,15,.25)'; ctx.lineWidth = 2;
  for (let y = FL + 16; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(430, y); ctx.lineTo(WORLD, y); ctx.stroke(); }
  ctx.fillStyle = '#d6eef5'; ctx.fillRect(3000, FL, 600, H - FL); ctx.strokeStyle = 'rgba(100,140,160,.35)'; for (let x = 3000; x < 3600; x += 30) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x, H); ctx.stroke(); }
  ctx.fillStyle = '#c9c4b8'; ctx.fillRect(1400, FL, 900, H - FL); ctx.strokeStyle = 'rgba(90,80,70,.25)'; for (let x = 1400; x < 2300; x += 40) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x, H); ctx.stroke(); }
  if (S.floorWet > 0) { ctx.fillStyle = `rgba(190,230,255,${S.floorWet * .35})`; ctx.fillRect(430, FL, WORLD - 430, 14); }
  for (const d of S.dirt) { ell(d, FL + 8, 22, 5, 'rgba(90,60,30,.45)'); circ(d - 10, FL + 6, 3, 'rgba(90,60,30,.5)'); circ(d + 12, FL + 9, 2.5, 'rgba(90,60,30,.5)'); }
  // walls between rooms
  for (const x of [1400, 2300, 3000]) { ctx.fillStyle = '#8a6a50'; ctx.fillRect(x - 8, 0, 16, FL - 200); rr(x - 12, FL - 204, 24, 8, 2, '#6e4426'); }
  ctx.fillStyle = '#fffaf0'; ctx.fillRect(430, 0, WORLD - 430, 18); ctx.fillStyle = '#c98f5a'; ctx.fillRect(430, FL - 6, WORLD - 430, 6);
  // ceiling lights
  for (const r of ROOMS.slice(1, 5)) { const cx = (r.x0 + r.x1) / 2; ctx.fillStyle = '#5b4636'; ctx.fillRect(cx - 1, 18, 2, 30); ctx.beginPath(); ctx.moveTo(cx - 22, 48); ctx.lineTo(cx + 22, 48); ctx.lineTo(cx + 14, 32); ctx.lineTo(cx - 14, 32); ctx.closePath(); ctx.fillStyle = S.lights[r.id] ? '#ffd166' : '#b9a782'; ctx.fill(); if (S.lights[r.id]) { circ(cx, 52, 6, '#fff6c9'); const g = ctx.createRadialGradient(cx, 60, 4, cx, 60, 190); g.addColorStop(0, 'rgba(255,236,160,.38)'); g.addColorStop(1, 'rgba(255,236,160,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 190, 18, 380, 240); }
    rr(r.x0 + 26, 250, 14, 22, 3, '#f6f0e4', '#b9a782', 1.5); circ(r.x0 + 33, S.lights[r.id] ? 257 : 265, 3, '#888'); }
  // porch + door
  rr(110, FL - 70, 80, 70, 6, '#4f8a5b', INK); ctx.fillStyle = '#3c6e47'; ctx.fillRect(104, FL - 78, 92, 10); if (S.trashOut) { ctx.fillStyle = '#222'; ell(150, FL - 80, 26, 12, '#222'); }
  rr(290, FL - 110, 30, 50, 4, '#c0392b'); ctx.fillStyle = '#6e4426'; ctx.fillRect(302, FL - 60, 6, 60);
  ctx.fillStyle = '#6e4426'; ctx.fillRect(418, FL - 200, 24, 200); ctx.fillStyle = '#8a6a50'; ctx.fillRect(420, 0, 20, FL - 200);
  if (S.door.open) { ctx.fillStyle = '#4a3020'; ctx.fillRect(422, FL - 190, 16, 190); rr(442, FL - 190, 30, 190, 3, '#a8703f', INK); }
  else { rr(422, FL - 190, 16, 190, 2, '#a8703f', INK); circ(432, FL - 95, 3, '#ffd166'); if (S.door.locked) { rr(427, FL - 85, 10, 9, 2, '#ffd166'); } }
  // living room
  drawWindow(F.winL.x, 'living', 'living');
  ctx.fillStyle = '#5b3a1f'; ctx.fillRect(470, FL - 176, 50, 6); circ(480, FL - 170, 4, '#3a2c25'); circ(505, FL - 170, 4, '#3a2c25');
  rr(530, FL - 30, 60, 30, 3, '#8a5a33', INK); ctx.fillStyle = '#6e4426'; ctx.fillRect(532, FL - 16, 56, 3);
  if (!ben.shoes) { rr(538, FL - 44, 20, 12, 5, '#333'); rr(560, FL - 44, 20, 12, 5, '#333'); }
  const sx = F.sofa.x; rr(sx - 115, FL - 80, 230, 50, 12, '#2a9d8f', INK); rr(sx - 120, FL - 48, 240, 40, 10, '#34b3a3', INK); rr(sx - 125, FL - 70, 24, 62, 10, '#21867a', INK); rr(sx + 101, FL - 70, 24, 62, 10, '#21867a', INK); ctx.fillStyle = '#5b3a1f'; ctx.fillRect(sx - 110, FL - 8, 8, 8); ctx.fillRect(sx + 102, FL - 8, 8, 8);
  ctx.fillStyle = S.carpet === 'dusty' ? '#c59b4f' : '#e3b23c'; ctx.fillRect(780, FL - 3, 310, 8); if (S.carpet === 'dusty') for (let x = 800; x < 1080; x += 34) circ(x, FL + 1, 2, 'rgba(90,60,30,.6)');
  if (!S.mv.ctable) MVD.ctable(t);
  if (!S.mv.tv) MVD.tv(t);
  if (!S.mv.plant) MVD.plant(t);
  // kitchen
  drawWindow(F.winK.x, 'kitchen');
  rr(1450, FL - 92, 350, 92, 3, '#f1ece2', INK); rr(1446, FL - 96, 358, 8, 3, '#5b6b7a'); for (let x = 1460; x < 1800; x += 58) rr(x, FL - 80, 48, 70, 4, null, '#cfc6b6', 1.5);
  rr(1495, FL - 99, 50, 4, 2, '#c8915a'); rr(1615, FL - 98, 50, 6, 3, '#9aa5ad'); ctx.fillStyle = '#9aa5ad'; ctx.fillRect(1636, FL - 128, 6, 30); ctx.fillRect(1636, FL - 128, 22, 5);
  if (S.ktap) { ctx.fillStyle = 'rgba(124,198,242,.8)'; ctx.fillRect(1652, FL - 123, 4, 26); }
  rr(1810, FL - 92, 110, 92, 3, '#3b3b48', INK); rr(1820, FL - 70, 90, 50, 4, '#222', '#555'); for (const [bx, k] of [[1840, 'pan'], [1892, 'pot']]) { ell(bx, FL - 94, 18, 4, S.stove[k] ? '#ff6b3d' : '#555'); }
  if (!S.mv.fridge) MVD.fridge(t);
  rr(2105, FL - 62, 50, 62, 5, '#8a9aa8', INK); rr(2100, FL - 68, 60, 8, 3, '#6e7e8c', INK);
  // bedroom
  drawWindow(F.winB.x, 'bedroom', 'bedroom');
  rr(2350, FL - 56, 60, 56, 3, '#a8703f', INK); rr(2328, FL - 40, 14, 18, 3, '#f6f0e4', '#b9a782', 1.5); ctx.fillStyle = '#555'; ctx.fillRect(2331, FL - 34, 2, 6); ctx.fillRect(2337, FL - 34, 2, 6);
  const lamp = get('lamp'); if (lamp && lamp.on === 'stand') { ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lamp.x, FL - 58); if (S.plugged) ctx.quadraticCurveTo(2345, FL - 20, 2335, FL - 30); else ctx.quadraticCurveTo(2350, FL - 4, 2362, FL - 2); ctx.stroke(); }
  const bx = F.bed.x; rr(bx - 130, FL - 70, 16, 70, 4, '#6e4426', INK); rr(bx - 125, FL - 52, 250, 26, 6, '#fffaf0', INK); ctx.fillStyle = '#6e4426'; ctx.fillRect(bx - 125, FL - 26, 250, 26);
  rr(bx - 116, FL - 66, 54, 16, 8, '#ffffff', INK);
  if (S.bed === 'made') rr(bx - 60, FL - 56, 180, 14, 5, S.sheets, INK); else { ctx.beginPath(); ctx.moveTo(bx - 60, FL - 46); ctx.quadraticCurveTo(bx - 20, FL - 76, bx + 20, FL - 50); ctx.quadraticCurveTo(bx + 70, FL - 70, bx + 120, FL - 46); ctx.lineTo(bx + 120, FL - 40); ctx.lineTo(bx - 60, FL - 40); ctx.closePath(); ctx.fillStyle = S.sheets; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); }
  if (!S.mv.wardrobe) MVD.wardrobe(t);
  // bathroom
  ctx.fillStyle = '#5b6b7a'; ctx.fillRect(3050, FL - 130, 44, 5);
  rr(3140, FL - 86, 150, 86, 3, '#eef2f4', INK); rr(3136, FL - 90, 158, 8, 3, '#9aa5ad'); rr(3185, FL - 92, 50, 5, 2, '#cfd6de'); ctx.fillStyle = '#9aa5ad'; ctx.fillRect(3206, FL - 118, 5, 26);
  if (S.btap) { ctx.fillStyle = 'rgba(124,198,242,.8)'; ctx.fillRect(3216, FL - 113, 4, 22); }
  rr(3165, FL - 230, 100, 110, 8, '#cfe8f2', '#9aa5ad', 3); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(3178, FL - 220, 12, 80);
  rr(3390, FL - 250, 160, 250, 4, 'rgba(190,230,245,.35)', '#9aa5ad', 3); ctx.fillStyle = '#9aa5ad'; ctx.fillRect(3460, FL - 260, 6, 30); ell(3470, FL - 228, 20, 5, '#9aa5ad');
  if (S.shower) { for (let i = 0; i < 14; i++) { const x = 3455 + (i * 7) % 36, y = FL - 222 + ((t * 300 + i * 37) % 210); circ(x, y, 1.8, 'rgba(124,198,242,.85)'); } }
  rr(3380, FL - 8, 180, 8, 2, '#cfd6de');
  sunbeam(F.winL.x, t); sunbeam(F.winK.x, t); if (S.curtains.bedroom === false) sunbeam(F.winB.x, t);
  for (const k in MVD) if (S.mv[k]) { ctx.save(); ctx.translate(S.mv[k], 0); MVD[k](t); ctx.restore(); }
}
// ---------- items ----------
const D = {
  book(i, x, y) { if (i.open) { rr(x - 22, y - 6, 22, 6, 1, '#fffaf0', INK, 1.5); rr(x, y - 6, 22, 6, 1, '#fffaf0', INK, 1.5); ctx.fillStyle = '#7b4fb5'; ctx.fillRect(x - 1, y - 7, 2, 7); } else { rr(x - 15, y - 8, 30, 8, 2, '#7b4fb5', INK, 1.5); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x - 14, y - 3, 28, 2); } },
  cards(i, x, y) { if (i.fan) { for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.5 + k * .25); rr(-5, -18, 10, 16, 2, '#fff', '#c0392b', 1.5); ctx.restore(); } } else { rr(x - 9, y - 6, 18, 6, 2, '#fff', '#c0392b', 1.5); rr(x - 9, y - 9, 18, 4, 2, '#fff', '#c0392b', 1.5); } },
  paper(i, x, y) { if (i.form === 'torn') { rr(x - 15, y - 2, 13, 2, 0, '#fff', '#bbb', 1); rr(x + 2, y - 3, 13, 2, 0, '#fff', '#bbb', 1); return; } if (i.form === 'folded') { rr(x - 8, y - 3, 16, 3, 0, '#fff', '#bbb', 1); return; } if (i.on === 'hand') { rr(x - 10, y - 14, 20, 26, 1, '#fff', '#bbb', 1); return; } rr(x - 15, y - 2, 30, 2, 0, '#fff', '#bbb', 1); },
  pen(i, x, y) { ctx.save(); ctx.translate(x, y - 2); if (i.on === 'hand') ctx.rotate(-1.2); rr(-12, -2, 24, 4, 2, '#2a7fd4'); ctx.fillStyle = '#222'; ctx.fillRect(10, -1, 4, 2); ctx.restore(); },
  choc(i, x, y) { if (i.pieces) { for (let k = 0; k < 3; k++) rr(x - 14 + k * 10, y - 5, 8, 5, 1, '#6b3a1f'); return; } rr(x - 14, y - 6, 28, 6, 2, '#6b3a1f'); rr(x - 4, y - 6, 18, 6, 2, '#d1495b'); },
  remote(i, x, y) { rr(x - 10, y - 4, 20, 4, 2, '#333'); circ(x + 6, y - 2, 1.5, '#ef6f6c'); },
  present(i, x, y) { if (i.wrapped) { rr(x - 17, y - 28, 34, 28, 3, '#6c5ce7', INK, 1.5); ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 3, y - 28, 6, 28); ctx.fillRect(x - 17, y - 17, 34, 6); ell(x - 6, y - 31, 6, 4, '#ffd166'); ell(x + 6, y - 31, 6, 4, '#ffd166'); } else { rr(x - 17, y - 20, 34, 20, 3, '#6c5ce7', INK, 1.5); circ(x, y - 26, 8, '#c8915a'); circ(x - 6, y - 33, 3.5, '#c8915a'); circ(x + 6, y - 33, 3.5, '#c8915a'); circ(x - 3, y - 27, 1.4, INK); circ(x + 3, y - 27, 1.4, INK); } },
  pkg(i, x, y) { rr(x - 20, y - 26, 40, 26, 2, '#c8915a', INK, 1.5); if (i.open) { ctx.fillStyle = '#b07a4a'; ctx.beginPath(); ctx.moveTo(x - 20, y - 26); ctx.lineTo(x - 30, y - 36); ctx.lineTo(x - 8, y - 30); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 20, y - 26); ctx.lineTo(x + 30, y - 36); ctx.lineTo(x + 8, y - 30); ctx.closePath(); ctx.fill(); } else { ctx.fillStyle = '#e8d8a0'; ctx.fillRect(x - 4, y - 26, 8, 26); } },
  ball(i, x, y) { circ(x, y - 11, 11, '#ef6f6c'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 11, 11, -.6 + (i.spin || 0), 1.2 + (i.spin || 0)); ctx.stroke(); },
  wcan(i, x, y) { rr(x - 14, y - 22, 26, 22, 4, '#2a9d8f', INK, 1.5); ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 10, y - 16); ctx.lineTo(x + 24, y - 28); ctx.stroke(); ctx.beginPath(); ctx.arc(x - 2, y - 24, 8, Math.PI, 0); ctx.lineWidth = 3; ctx.stroke(); },
  vac(i, x, y) { rr(x - 16, y - 18, 30, 18, 6, '#ef6f6c', INK, 1.5); circ(x - 8, y - 1, 3, '#333'); circ(x + 8, y - 1, 3, '#333'); ctx.strokeStyle = '#555'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 10, y - 14); ctx.quadraticCurveTo(x + 30, y - 40, x + 22, y - 70); ctx.stroke(); },
  apple(i, x, y) {
    if (i.st === 'sliced' || i.st === 'chopped') { for (let k = 0; k < (i.st === 'sliced' ? 4 : 7); k++) { ctx.beginPath(); ctx.ellipse(x - 14 + k * (i.st === 'sliced' ? 9 : 4.5), y - 3, i.st === 'sliced' ? 4 : 2.5, 3, 0, 0, 7); ctx.fillStyle = '#fff3d6'; ctx.fill(); ctx.strokeStyle = '#d62828'; ctx.lineWidth = 1; ctx.stroke(); } return; }
    if (i.bites >= 3) { ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.ellipse(x, y - 8, 3, 8, 0, 0, 7); ctx.fill(); return; }
    circ(x, y - 8, 8, i.st === 'peeled' ? '#fff0c8' : '#d62828'); for (let k = 0; k < (i.bites || 0); k++) circ(x + 8, y - 11 + k * 5, 3.5, '#fff3d6'); ctx.fillStyle = '#5b3a1f'; ctx.fillRect(x - 1, y - 19, 2, 4); },
  knife(i, x, y) { rr(x - 12, y - 3, 10, 3, 1, '#5b3a1f'); ctx.fillStyle = '#cfd6de'; ctx.beginPath(); ctx.moveTo(x - 2, y - 3); ctx.lineTo(x + 14, y - 2); ctx.lineTo(x - 2, y); ctx.closePath(); ctx.fill(); },
  glass(i, x, y) { rr(x - 7, y - 18, 14, 18, 2, 'rgba(220,240,255,.5)', '#9aa5ad', 1.5); if (i.water) ctx.fillStyle = 'rgba(124,198,242,.8)', ctx.fillRect(x - 6, y - Math.min(17, i.water * 5.5), 12, Math.min(17, i.water * 5.5)); },
  egg(i, x, y) { ctx.beginPath(); ctx.ellipse(x, y - 6, 5, 6.5, 0, 0, 7); ctx.fillStyle = '#fff6e6'; ctx.fill(); ctx.strokeStyle = '#d8c8a8'; ctx.lineWidth = 1; ctx.stroke(); },
  salt(i, x, y) { rr(x - 5, y - 14, 10, 14, 3, '#fff', '#9aa5ad', 1.5); ctx.fillStyle = '#9aa5ad'; ctx.fillRect(x - 5, y - 15, 10, 3); },
  spoon(i, x, y) { ctx.save(); ctx.translate(x, y - 2); if (i.on === 'hand') ctx.rotate(-1.1); ctx.fillStyle = '#cfd6de'; ctx.fillRect(-10, -1, 14, 2); ell(7, 0, 4, 2.5, '#cfd6de'); ctx.restore(); },
  kettle(i, x, y) { rr(x - 14, y - 24, 28, 24, 8, '#c0392b', INK, 1.5); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 14, y - 16); ctx.lineTo(x - 22, y - 24); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - 26, 9, Math.PI, 0); ctx.stroke(); if (i.heat) circ(x + 8, y - 6, 2, '#ff6b3d'); },
  pan(i, x, y) { ell(x, y - 4, 20, 5, '#333', INK); ctx.fillStyle = '#333'; ctx.fillRect(x + 18, y - 6, 22, 3); if (i.egg) { ell(x, y - 6, 10, 3, '#fffaf0'); circ(x, y - 7, 3.5, i.fried ? '#f2a51f' : '#ffd23f'); } },
  pot(i, x, y) { rr(x - 18, y - 24, 36, 24, 4, '#7a8a99', INK, 1.5); ctx.fillStyle = '#5b6b7a'; ctx.fillRect(x - 24, y - 20, 6, 4); ctx.fillRect(x + 18, y - 20, 6, 4); if (i.left > 0) ell(x, y - 24, 16, 3, '#e08a3c'); },
  broom(i, x, y) { ctx.save(); ctx.translate(x, y); if (i.on !== 'hand') ctx.rotate(-.12); ctx.fillStyle = '#8a5a33'; ctx.fillRect(-2, -78, 4, 66); ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fillStyle = '#e3b23c'; ctx.fill(); ctx.restore(); },
  mop(i, x, y) { ctx.save(); ctx.translate(x, y); if (i.on !== 'hand') ctx.rotate(.1); ctx.fillStyle = '#5fb3e6'; ctx.fillRect(-2, -80, 4, 70); for (let k = -3; k <= 3; k++) { ctx.fillStyle = '#fff'; ctx.fillRect(k * 3 - 1, -12, 3, 12); } ctx.restore(); },
  trash(i, x, y) { if (i.on === 'bin') return; ell(x, y - 13, 15, 13, '#222'); ctx.fillStyle = '#222'; ctx.fillRect(x - 3, y - 30, 6, 6); },
  lamp(i, x, y) { rr(x - 8, y - 4, 16, 4, 2, '#555'); ctx.fillStyle = '#555'; ctx.fillRect(x - 1.5, y - 30, 3, 26); ctx.beginPath(); ctx.moveTo(x - 9, y - 44); ctx.lineTo(x + 9, y - 44); ctx.lineTo(x + 14, y - 28); ctx.lineTo(x - 14, y - 28); ctx.closePath(); ctx.fillStyle = S.lampOn && S.plugged ? '#ffd166' : '#d9c9a0'; ctx.fill(); },
  tissue(i, x, y) { rr(x - 12, y - 12, 24, 12, 2, '#9fe3d6', INK, 1.5); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 4, y - 12); ctx.lineTo(x, y - 20); ctx.lineTo(x + 4, y - 12); ctx.fill(); },
  clothes(i, x, y) { if (i.folded) { for (let k = 0; k < 3; k++) rr(x - 18, y - 6 - k * 6, 36, 6, 2, ['#5fb3e6', '#ef6f6c', '#ffd166'][k], INK, 1); return; } for (const [dx, c] of [[-14, '#5fb3e6'], [0, '#ef6f6c'], [14, '#ffd166']]) ell(x + dx, y - 6, 13, 7, c, INK, 1); },
  tbrush(i, x, y) { ctx.save(); ctx.translate(x, y - 2); if (i.on === 'hand') ctx.rotate(-1.3); rr(-10, -1.5, 18, 3, 1, '#2a9d8f'); rr(6, -4, 6, 3, 1, '#fff'); ctx.restore(); },
  cup(i, x, y) { rr(x - 7, y - 14, 14, 14, 3, '#ffd166', INK, 1.5); },
  comb(i, x, y) { rr(x - 10, y - 5, 20, 5, 1, '#d1495b'); for (let k = 0; k < 6; k++) ctx.fillRect(x - 9 + k * 3.4, y - 2, 1.5, 3); },
  soap(i, x, y) { rr(x - 8, y - 6, 16, 6, 3, '#ff9bb0'); },
  dryer(i, x, y) { rr(x - 12, y - 14, 20, 10, 5, '#6c5ce7'); ctx.fillStyle = '#6c5ce7'; ctx.fillRect(x - 6, y - 6, 5, 6); },
  clipper(i, x, y) { rr(x - 6, y - 3, 12, 3, 1, '#9aa5ad'); },
  towel(i, x, y) { if (i.on === 'rail') { rr(x - 18, y - 8, 36, 50, 3, '#ef6f6c', INK, 1.5); ctx.fillStyle = '#fff'; ctx.fillRect(x - 18, y + 30, 36, 4); return; } rr(x - 15, y - 16, 30, 30, 3, '#ef6f6c', INK, 1.5); },
  coat(i, x, y) { if (i.on === 'worn') return; if (i.on === 'hook') { rr(x - 16, y, 32, 60, 6, '#c0392b', INK, 1.5); ctx.fillStyle = '#922b21'; ctx.fillRect(x - 1, y + 4, 2, 54); return; } rr(x - 14, y - 26, 28, 40, 6, '#c0392b', INK, 1.5); }
};
function drawItem(i) { if (i.gone || i.on === 'hand' || i.on === 'worn' || i.on === 'head' || i.on === 'cart' || i.on === 'monkey') return; const y = itemY(i); ctx.save(); if (i.big) { ctx.translate(i.x, y); ctx.scale(i.big, i.big); ctx.translate(-i.x, -y); } if (i.flip) { ctx.translate(i.x, y - 6); ctx.scale(1, -1); ctx.translate(-i.x, -(y - 6)); } if (i.spinA) { ctx.translate(i.x, y); ctx.scale(Math.cos(i.spinA) || .05, 1); ctx.translate(-i.x, -y); } D[i.type](i, i.x, y); ctx.restore(); if (i.id === selected) { ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 2.5; ctx.strokeRect(i.x - i.w / 2 - 6, y - 40, i.w + 12, 46); ctx.font = `700 13px ${FONT}`; ctx.fillStyle = '#2a9d8f'; ctx.textAlign = 'center'; ctx.fillText(i.name, i.x, y - 46); ctx.restore(); } }
// ---------- Ben ----------
const R = Math.PI / 180, dir = a => [Math.sin(a * R), Math.cos(a * R)];
function limb(o, a1, l1, a2, l2) { const d1 = dir(a1), m = [o[0] + d1[0] * l1, o[1] + d1[1] * l1], d2 = dir(a2), e = [m[0] + d2[0] * l2, m[1] + d2[1] * l2]; return [o, m, e]; }
function seg(pts, w, c) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) ctx.lineTo(q[0], q[1]); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function benBase() { if (ben.baseH != null) return ben.baseH; return ben.on === 'sofa' ? F.sofa.seat : ben.on === 'bed' ? F.bed.top : 0; }
function drawBen(t) {
  const p = curPose(t), f = ben.face;
  ell(ben.x, FL + 4, Math.max(8, 25 - (benBase() + Math.max(0, ben.flyH) + p.hop) * .09) * ben.scale, 5, `rgba(20,40,60,${.24 * ben.alpha})`);
  ctx.save(); ctx.globalAlpha = ben.alpha; if (ben.hue) ctx.filter = `hue-rotate(${ben.hue}deg) saturate(1.4)`; ctx.translate(ben.x, FL - benBase() - ben.flyH - p.hop); ctx.scale(f * ben.scale * ben.spinX, ben.scale); ctx.translate(0, -p.hipY); ctx.rotate((p.rot + ben.extraRot) * R);
  const tor = p.torso, neck = [Math.sin(tor * R) * 36, -Math.cos(tor * R) * 36], sh = [neck[0] * .9, neck[1] * .9 - p.lift];
  const legF = limb([2, 0], p.lF[0], 22, p.lF[0] - p.lF[1], 22), legB = limb([-2, 0], p.lB[0], 22, p.lB[0] - p.lB[1], 22);
  const armF = limb(sh, tor + p.aF[0], 18, tor + p.aF[0] + p.aF[1], 17), armB = limb(sh, tor + p.aB[0], 18, tor + p.aB[0] + p.aB[1], 17);
  const skin = '#f2c29b', pants = '#3d5a99', shirt = ben.shirt ? ben.shirtColor : '#f4f4f4', sleeve = ben.jacket ? '#c0392b' : ben.shirt ? ben.shirtColor : skin;
  const drawLeg = (L, dark) => { seg(L, 11, dark ? '#2f477a' : pants); const ft = L[2], d = dir(Math.atan2(L[2][0] - L[1][0], L[2][1] - L[1][1]) / R + 90); ctx.save(); ctx.translate(ft[0], ft[1]); ctx.rotate(-Math.atan2(L[2][0] - L[1][0], L[2][1] - L[1][1])); rr(-4, -2, 14, 7, 3, ben.shoes ? (dark ? '#222' : '#333') : '#f4f4f4'); if (ben.shoes && !ben.laces) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(8, 9); ctx.moveTo(6, 0); ctx.lineTo(12, 7); ctx.stroke(); } ctx.restore(); };
  const drawArm = (A, dark) => { seg([A[0], A[1]], 9, dark ? shade(sleeve) : sleeve); seg([A[1], A[2]], 8.5, ben.sleeves && !ben.jacket ? (dark ? '#d9a882' : skin) : (dark ? shade(sleeve) : sleeve)); circ(A[2][0], A[2][1], 4.6, dark ? '#d9a882' : skin); };
  drawCostumeBack(t);
  drawLeg(legB, true); drawArm(armB, true);
  // torso
  ctx.save(); ctx.rotate(tor * R);
  const tl = ben.tucked ? 0 : 6;
  rr(-10, -38, 20, 38 + tl, 7, shirt, '#00000022', 1); ctx.fillStyle = 'rgba(0,0,0,.07)'; ctx.fillRect(-10, -30, 6, 28 + tl); if (ben.shirt && !ben.jacket) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(-3, -38); ctx.lineTo(4, -31); ctx.lineTo(9, -38); ctx.fill(); }
  if (!ben.shirt) { ctx.fillStyle = skin; ctx.fillRect(-7, -38, 4, 6); ctx.fillRect(3, -38, 4, 6); }
  if (ben.shirt && !ben.jacket) { if (ben.buttons) for (let k = 0; k < 3; k++) circ(4, -30 + k * 9, 1.4, '#00000055'); else { ctx.strokeStyle = '#00000044'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(2, -38); ctx.lineTo(5, -20); ctx.stroke(); } }
  if (ben.jacket) { rr(-11, -39, 22, 42, 7, '#c0392b', '#00000033', 1); ctx.strokeStyle = ben.zip ? '#ffd166' : '#7d1f16'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(5, -38); ctx.lineTo(5, 2); ctx.stroke(); if (!ben.zip) { ctx.fillStyle = shirt; ctx.fillRect(3, -36, 5, 36); } }
  rr(-11, -4, 22, 8, 3, ben.pantsUp ? pants : '#ffffff'); if (ben.belt) { ctx.fillStyle = '#5b3a1f'; ctx.fillRect(-11, -4, 22, 4); ctx.fillStyle = '#ffd166'; ctx.fillRect(3, -4, 4, 4); }
  if (!ben.pantsUp) { ctx.fillStyle = pants; ctx.fillRect(-11, 2, 22, 6); }
  ctx.restore();
  drawLeg(legF, false); if (act) { ctx.save(); ctx.rotate(tor * R); actOn('chest'); ctx.restore(); }
  // head
  const ha = tor + p.head, hc = [neck[0] + Math.sin(ha * R) * 13, neck[1] - Math.cos(ha * R) * 13];
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(ha * R);
  if (ben.costume === 'lion') { for (let k = 0; k < 10; k++) circ(Math.cos(k * .63) * 15 - 2, Math.sin(k * .63) * 15, 8, '#a65a1e'); }
  circ(0, 0, 13, skin); circ(12.6, 1.6, 2.3, skin); circ(-6, 2, 3.1, '#e5ad84'); circ(-6, 2, 1.6, '#d79a70');
  const hairC = ben.hairWet ? '#2a1d16' : '#4a3326';
  ctx.fillStyle = hairC; ctx.beginPath(); ctx.arc(0, -1, 13.6, Math.PI * .92, Math.PI * 2.02); ctx.lineTo(8, -6); ctx.quadraticCurveTo(-2, -10, -13, -2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-1, -2, 10.5, Math.PI * 1.2, Math.PI * 1.55); ctx.stroke();
  if (ben.hair === 'messy') { for (const [x, y] of [[-8, -13], [-2, -15], [5, -14], [-12, -8]]) { ctx.beginPath(); ctx.moveTo(x - 3, y + 4); ctx.lineTo(x, y - 3); ctx.lineTo(x + 3, y + 4); ctx.fill(); } }
  if (ben.hair === 'combed') { ctx.strokeStyle = '#2a1d16'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-2, -13); ctx.quadraticCurveTo(4, -8, 10, -6); ctx.stroke(); }
  if (ben.hair === 'tied') { circ(-13, -9, 6, hairC); circ(-9, -10, 2, '#ef6f6c'); }
  if (ben.hair === 'down') { ctx.fillRect(-14, -2, 6, 16); }
  if (ben.hairWet) { circ(-10, 10, 1.6, '#7cc6f2'); circ(6, -12, 1.4, '#7cc6f2'); }
  if (ben.foam) { ell(5, 8, 9, 6, '#ffffff'); ell(-2, 10, 7, 5, '#ffffff'); }
  for (const hi of items) if (hi.on === 'head' && !hi.gone) { const o = hi.wear || WEAR[hi.type] || [0, -12, 1]; ctx.save(); ctx.translate(o[0], o[1]); ctx.scale(o[2], o[2]); D[hi.type](hi, 0, 0); ctx.restore(); }
  const ex = 6 + (p.look || 0) * 1.5;
  if (!drawMoodFace(p, t, ex)) {
  if (p.eyes === 'closed') { ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ex - 2.5, -1); ctx.lineTo(ex + 2.5, -1); ctx.stroke(); }
  else if (p.eyes === 'happy') { ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, 0, 2.4, Math.PI, 0); ctx.stroke(); }
  else if ((t + .3) % 3.4 < .13) { ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ex - 2.5, -1); ctx.lineTo(ex + 2.5, -1); ctx.stroke(); }
  else { ell(ex, -1, 3.4, 4, '#fff'); circ(ex + .9, -.8, 2.1, INK); circ(ex + 1.6, -1.7, .7, '#fff'); ctx.strokeStyle = '#4a3326'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(ex - 3, -6.6); ctx.quadraticCurveTo(ex, -8.2, ex + 3.4, -6.4); ctx.stroke(); }
  const m = ben.mouth || p.mouth;
  ctx.beginPath(); if (m === 'open') { ctx.arc(8, 6, 3.4, 0, Math.PI); ctx.fillStyle = '#8a2f3a'; ctx.fill(); } else if (m === 'O') { ctx.arc(9, 6, 2.8, 0, 7); ctx.fillStyle = '#8a2f3a'; ctx.fill(); } else if (m === 'flat') { ctx.moveTo(6, 6); ctx.lineTo(11, 6); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); } else { ctx.arc(8, 4, 3.2, Math.PI * .2, Math.PI * .85); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); }
  circ(4, 4, 2.4, 'rgba(239,111,108,.4)');
  }
  drawCostumeHead(t); actOn('head');
  ctx.restore();
  drawArm(armF, false);
  if (act) actOn('hand', armF[2][0], armF[2][1], tor + p.aF[0] + p.aF[1]);
  // held item
  const h = get(ben.hold);
  if (h && h.type !== 'cart') { const w = armF[2]; ctx.save(); ctx.translate(w[0], w[1] + 4); if (h.flip) ctx.scale(1, -1); if (h.spinA) ctx.scale(Math.cos(h.spinA) || .05, 1); D[h.type](h, 0, 8); ctx.restore(); }
  if (ben.juggle) { const jt = (now() - ben.juggle) / 1000; const C = ['#ef6f6c', '#ffd166', '#5fb3e6']; for (let k = 0; k < 3; k++) { const a = jt * 6 + k * 2.1; circ(armF[2][0] + Math.cos(a) * 16, armF[2][1] - 30 + Math.sin(a) * 22, 5, C[k]); } }
  if (ben.wet && !S.shower) { circ(-8, -10, 1.6, '#7cc6f2'); circ(9, -24, 1.4, '#7cc6f2'); }
  if (ben.soap) for (let k = 0; k < 4; k++) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(-6 + k * 5, -40 + (k % 2) * 6, 3, 0, 7); ctx.stroke(); }
  ctx.restore();
  if (ben.listening && !(ben.say && now() < ben.sayT)) { const lx = ben.x + 18, ly = FL - benBase() - 150; rr(lx - 4, ly - 18, 54, 28, 14, '#fff', INK, 1.5); circ(lx - 8, ly + 14, 4, '#fff'); for (let k = 0; k < 3; k++) circ(lx + 10 + k * 13, ly - 4 - Math.max(0, Math.sin(now() / 160 - k)) * 4, 3.4, INK); }
  // speech bubble
  if (ben.say && now() < ben.sayT) {
bubble(ben.say, ben.x, FL - benBase() - (act ? Math.max(0, ben.flyH) + Math.max(POSES[ben.poseName]?.rot ? 70 : 128 * Math.max(1, ben.scale), act.top + 4) : ben.poseName && POSES[ben.poseName]?.rot ? 70 : 128), '#fffdf8');
  }
}
function shade(c) { if (!/^#/.test(c)) return c; const n = parseInt(c.slice(1), 16), r = (n >> 16) * .78 | 0, g = ((n >> 8) & 255) * .78 | 0, b = (n & 255) * .78 | 0; return `rgb(${r},${g},${b})`; }
function drawDark() {
  for (const r of ROOMS.slice(1, 5)) { if (S.lights[r.id] || act) continue; let a = .34; const k = r.id === 'living' || r.id === 'bedroom' ? r.id : null; if (k && S.curtains[k] === false) a = .2; if (k && S.curtains[k]) a = .46; if (r.id === 'bedroom' && S.lampOn && S.plugged) a -= .15; ctx.fillStyle = `rgba(14,16,40,${a})`; ctx.fillRect(r.x0, 0, r.x1 - r.x0, H); }
  if (S.lampOn && S.plugged) { const g = ctx.createRadialGradient(2380, FL - 90, 0, 2380, FL - 90, 200); g.addColorStop(0, 'rgba(255,220,140,.25)'); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(2180, FL - 290, 400, 400); }
}
const SYM = { '♪': '🎵', '♫': '🎶', '♩': '🎵', '♬': '🎶', '♥': '❤️', '✦': '✨', '✨': '✨', '✸': '✨', '✎': '✏️' };
function drawParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) p.vy += 400 * dt; ctx.globalAlpha = Math.min(1, p.life * 1.6);
    if (p.dot) circ(p.x, p.y, 2.5, p.dot); else if (p.ring) { ctx.strokeStyle = p.ring; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, 7); ctx.stroke(); } else if (p.puff) circ(p.x, p.y, 7 + (1.4 - p.life) * 6, p.puff);
    else if (SYM[p.txt]) drawGlyph(SYM[p.txt], p.x, p.y + 9, p.txt === '✦' ? 15 : 21);
    else { ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(28,26,51,.75)'; ctx.strokeText(p.txt, p.x, p.y); ctx.fillStyle = p.c; ctx.fillText(p.txt, p.x, p.y); }
    ctx.globalAlpha = 1; }
}
let camLock = null;
function render(t, dt) {
  const target = camLock != null ? camLock : ben.x - VW / 2; cam.x += (Math.max(XMIN, Math.min(WORLD - VW, target)) - cam.x) * Math.min(1, dt * 4);
  ctx.setTransform(cv.width / W * Z, 0, 0, cv.height / H * Z, 0, 0); ctx.clearRect(0, 0, W / Z, H / Z); ctx.save(); ctx.translate(-cam.x, -TOP);
  if (now() < shakeUntil) ctx.translate((Math.random() - .5) * 9, (Math.random() - .5) * 6);
  tickClock(dt); drawHouse(t); drawTown(t); drawShelves();
  for (const i of items) if (i.on !== 'hand') drawItem(i);
  drawAnimals(t); actTick(t); drawScene(t); actBack(t);
  if (S.stove.pot && get('pot')) if (Math.random() < dt * 8) fx('steam', 1892, FL - 120, 1);
  if (get('kettle')?.heat && Math.random() < dt * 8) { const k = get('kettle'); fx('steam', k.on === 'hand' ? ben.x : k.x, FL - 140, 1); }
  if (S.shower && Math.random() < dt * 6) fx('steam', 3470, FL - 150, 1);
  if (ben.sleep && Math.random() < dt * 1.2) parts.push({ x: ben.x + 20, y: FL - benBase() - 40, vx: 10, vy: -20, life: 1.6, txt: 'z', c: '#fff' });
  drawBen(t); actFront(t);
  { const ct = get('cart'); if (ct && ct.on === 'hand') { ctx.save(); D.cart(ct, ben.x + ben.face * 46, FL); ctx.restore(); } }
  if (!act || !act.scene) drawTownFront(t);
  if (here != null) { ctx.fillStyle = '#2a9d8f'; ctx.fillRect(here - 1, FL - 40, 3, 40); ctx.beginPath(); ctx.moveTo(here + 2, FL - 40); ctx.lineTo(here + 18, FL - 33); ctx.lineTo(here + 2, FL - 26); ctx.fill(); }
  drawDark(); { const na = nightAlpha(); if (na > 0 && !act) { ctx.fillStyle = `rgba(14,16,48,${na})`; ctx.fillRect(XMIN, 0, 430 - XMIN, H); } } drawParts(dt);
  if (act && act.flash && now() - act.flash < 140) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(cam.x, TOP, VW, H); }
  ctx.restore(); drawHUD();
}

/* ============================== SKILLS ============================== */
const room = () => roomAt(ben.x).id;
const SEATED = ['sit', 'sitStraight', 'sitBack', 'sitForward', 'cross', 'sitLegs'];
const LYING = ['lieUp', 'lieDown', 'side', 'curl', 'sleep'];
const xOf = i => i.on === 'hand' ? ben.x : i.on === 'worn' ? ben.x : i.x;
function nearestOf(types) { const h = get(ben.hold); if (h && types.includes(h.type)) return h; const c = items_().filter(i => types.includes(i.type) && i.on !== 'worn'); c.sort((a, b) => Math.abs(xOf(a) - ben.x) - Math.abs(xOf(b) - ben.x)); return c[0] || null; }
function theIt(c, types) { if (c.it && (!types || types.includes(c.it.type))) return c.it; if (types) return nearestOf(types); const n = items_().filter(i => !i.fixed && i.on !== 'worn' && i.on !== 'bin' && Math.abs(xOf(i) - ben.x) < 160).sort((a, b) => Math.abs(xOf(a) - ben.x) - Math.abs(xOf(b) - ben.x))[0]; return get(ben.hold) || get(selected) || get(lastItem) || n || null; }
const needIt = (c, types, what) => theIt(c, types) || fail(`Which ${what || 'thing'}? Click it in the house or say its name.`);
async function play(ov, ms) { ben.ov = ov; await wait(ms * .7); ben.ov = null; }
async function pose(name, ms = 420, over) { await getUp(); await setPose(name, ms, over); }
async function seat(kind = 'sit') {
  if (ben.on === 'sofa' || ben.on === 'bed' || (ben.on === 'floor' && SEATED.includes(ben.poseName))) { if (kind === 'cross' && ben.on !== 'floor') { await getUp(); ben.on = 'floor'; } await setPose(kind, 420); return; }
  const r = room();
  if (r === 'living' && kind !== 'cross') { await walk(F.sofa.x + (ben.x < F.sofa.x ? -30 : 30)); ben.on = 'sofa'; }
  else if (r === 'bedroom' && kind !== 'cross') { await walk(F.bed.x + 70); ben.on = 'bed'; }
  else { await getUp(); ben.on = 'floor'; }
  await setPose(kind, 480);
}
async function lie(kind = 'lieUp') {
  if (!(ben.on === 'sofa' || ben.on === 'bed') && !LYING.includes(ben.poseName)) { const r = room(); if (r === 'bedroom') { await walk(F.bed.x + 10); ben.on = 'bed'; } else if (r === 'living') { await walk(F.sofa.x); ben.on = 'sofa'; } else { await getUp(); ben.on = 'floor'; } }
  await setPose(kind, 520);
}
async function atSink() { if (Math.abs(ben.x - 1640) < Math.abs(ben.x - 3215) && room() !== 'bathroom') { await walk(1640); ben.face = 1; return 'k'; } await walk(3215); ben.face = 1; return 'b'; }
async function atBath() { await walk(3215); ben.face = 1; }
async function tap(which, on) { if (which === 'k') S.ktap = on; else S.btap = on; }
async function useTool(type, fn) { const it = nearestOf([type]); if (!it) fail(`I can't find the ${ITEM_TYPES[type][0]}.`); const had = ben.hold && ben.hold !== it.id ? get(ben.hold) : null; await fetch(it); const r = await fn(it); return r; }
async function putBack(it) { if (!it || it.gone) return; if (it.on !== 'hand') await fetch(it); const h = it.home; if (h.on === 'hook' || h.on === 'rail' || h.on === 'bin') { await goTo(h.x); await setPose('reachUp', 280); it.on = h.on; it.x = h.x; ben.hold = null; await setPose('stand', 220); return; } const s = SURF.find(q => q.id === h.on); if (s) await walk(Math.max(s.x0 - 10, Math.min(s.x1 + 10, h.x + (ben.x < h.x ? -26 : 26)))); else await goTo(h.x); await putOn(it, h.on, h.x); }
async function offer(it) { if (!it) fail('What should I give you? Click it or name it.'); await fetch(it); const mid = cam.x + VW / 2; if (Math.abs(ben.x - mid) > 200) await walk(mid + (ben.x < mid ? -120 : 120)); ben.face = 1; await setPose('offer', 380); pop(ben.x + 40, FL - 110, 'Here!', '#ffd166'); await wait(900); return `Here you go — the ${it.name}!`; }
async function wipeDirt(x0, x1) { const before = S.dirt.length; S.dirt = S.dirt.filter(d => d < x0 || d > x1); return before - S.dirt.length; }
const SK = [];
const K = (re, fn) => SK.push([new RegExp(re), fn]);

// ---------- body & posture ----------
K('sit cross ?legged|cross ?legged|sit like a pretzel', async () => { await seat('cross'); return 'Sitting cross-legged.'; });
K('sit up straight|sit straight|back straight', async () => { await seat('sitStraight'); return 'Back nice and straight!'; });
K('lean back', async () => { if (SEATED.includes(ben.poseName) || ben.on !== 'floor') await setPose('sitBack', 420); else await pose('leanB'); return 'Leaning back a little.'; });
K('lean forward', async () => { if (SEATED.includes(ben.poseName) || ben.on !== 'floor') await setPose('sitForward', 420); else await pose('leanF'); return 'Leaning forward.'; });
K('lie (down|on the (bed|sofa|couch|floor))|lie face up|lie on your back|lay down', async c => { if (/floor/.test(c.t)) { await getUp(); ben.on = 'floor'; } await lie('lieUp'); return 'Lying down. Comfy!'; });
K('lie face down|lie on your (stomach|tummy|front)|face down on the', async () => { await lie('lieDown'); return 'Face down.'; });
K('^roll over$|roll over to the other side|roll onto', async () => { if (!LYING.includes(ben.poseName)) await lie('lieUp'); await play('roll', 500); await setPose(ben.poseName === 'lieDown' ? 'lieUp' : 'lieDown', 420); return 'Rolled over!'; });
K('turn onto your side|lie on your side|on your side', async () => { await lie('side'); return 'On my side now.'; });
K('stand still|stay still|dont move|do not move|freeze|stay put|stay there', async () => { await pose('stand', 300); ben.ov = 'shiver'; await wait(1200); ben.ov = null; return "Okay, I won't move a muscle!"; });
K('(stand|standing) on one leg|one leg', async () => { await pose('oneLeg', 450); await play('wobble', 2400); return 'Whoa... balancing on one leg!'; });
K('kneel|get down on your knees|on your knees', async () => { await pose('kneel'); return 'Kneeling down.'; });
K('squat', async () => { await pose('squat'); return 'Squatting down.'; });
K('crouch', async () => { await pose('crouch'); return 'Crouching down a little.'; });
K('bend (over|down) and pick (it )?up|bend down to pick', async c => { const it = c.it || items_().filter(i => i.on === 'floor').sort((a, b) => Math.abs(a.x - ben.x) - Math.abs(b.x - ben.x))[0]; if (!it) fail('There is nothing on the floor near me.'); await fetch(it); return `Bent over and picked up the ${it.name}.`; });
K('bend (down|over)$|bend down|bend over', async () => { await pose('bend'); return 'Bending down.'; });
K('stretch (your )?arms|arms up|reach for the sky|stretch up', async () => { await pose('armsUp', 500); await wait(600); return 'Stretch! That feels good.'; });
K('stretch (your )?legs', async () => { await seat('sitLegs'); return 'Stretching my legs out.'; });
K('stretch$|^stretch', async () => { await pose('armsUp', 500); await play('yawn', 900); await setPose('stand'); return 'Big stretch!'; });
K('reach (up )?(for|and grab)|reach up', async c => { if (c.it) { await fetch(c.it); return `Reached up and grabbed the ${c.it.name}.`; } await pose('reachUp'); return 'Reaching up high!'; });
K('raise your hand|put your hand up|hands up|hand up', async c => { await pose('raise'); return /know/.test(c.t) ? 'Me! I know!' : 'Hand up!'; });
K('cross your arms|fold your arms|arms crossed', async () => { await pose('crossArms'); return 'Arms crossed.'; });
K('hands behind your back|behind your back', async () => { await pose('behind'); return 'Hands behind my back.'; });
K('shrug', async () => { await pose('shrug'); await play('shrug', 1200); return "I don't know!"; });
K('tilt your head|tilt head', async c => { const left = /left/.test(c.t); await setPose(ben.poseName || 'stand', 300, { head: left ? -22 : 22 }); return `Tilting my head to the ${left ? 'left' : 'right'}.`; });
K('shake (your )?head', async () => { await play('shake', 1400); return 'No, no, no!'; });
K('nod|agree', async () => { await play('nod', 1300); return 'Yes!'; });
K('tiptoe|tip toe|on your toes', async () => { const target = here ?? ben.x + ben.face * 220; await walk(target, { tiptoe: true }); await setPose('stand'); return 'Shh... tiptoeing.'; });
K('curl up|roll up into a ball', async () => { await lie('curl'); return 'All curled up.'; });
K('straighten up|stand up straight|stand up|get up|on your feet|rise and shine|stand$', async () => { ben.sleep = false; await getUp(); await setPose('straight', 360); return 'Standing up straight!'; });
K('wake up|wakey', async () => { const was = ben.sleep; ben.sleep = false; await getUp(); await setPose('armsUp', 500); await play('yawn', 900); await setPose('stand'); return was ? 'Good morning!' : "I'm awake, I promise!"; });
K('relax|calm down|chill|take a deep breath|breathe', async () => { if (!SEATED.includes(ben.poseName) && !LYING.includes(ben.poseName)) await pose('relax'); await play('breathe', 2400); return 'Breathe in... breathe out... Calm.'; });
K('sit down|have a seat|take a seat|^sit$|sit on the (sofa|couch|bed)', async () => { await seat('sit'); return 'Sitting down.'; });
K('go to (bed|sleep)|fall asleep|take a nap|have a nap|time for bed|go to sleep|drop off|sleep', async () => { await goRoom('bedroom'); if (S.lights.bedroom) { await walk(2340); S.lights.bedroom = false; } await lie('sleep'); ben.sleep = true; return 'Good night... zzz'; });

// ---------- moving around ----------
K('scoot over|move over a little|move over|move aside|step aside|make room|budge up', async () => { if (ben.on === 'sofa') { ben.x += 40; return 'Scooting over.'; } await walk(ben.x + ben.face * -60); return 'Moving over a bit.'; });
K('come (over )?here|come closer|come to me|come back|get over here|come over', async () => { const t = here ?? cam.x + VW / 2; await walk(t); ben.face = 1; return here != null ? "I'm here!" : 'Coming closer!'; });
K('step back|back up|back off|move back', async () => { await walk(ben.x - ben.face * 90, { back: true }); return 'Stepping back.'; });
K('move up|move forward|go forward|step forward', async () => { await walk(ben.x + ben.face * 70); return 'Moving up a little.'; });
K('move (a (little|bit) )?(to the )?left|go left|walk left', async () => { await walk(ben.x - 80); return 'A little to the left.'; });
K('move (a (little|bit) )?(to the )?right|go right|walk right', async () => { await walk(ben.x + 80); return 'A little to the right.'; });
K('keep going|go on|carry on|keep on|keep walking|continue', async () => { await walk(ben.x + ben.face * 240); return 'Keeping going!'; });
K('slow down|take your time|go slowly|not so fast|walk slowly', async () => { ben.speed = .5; return 'Okay, nice and slow.'; });
K('hurry up|speed up|be quick|faster|quickly|chop chop|hurry', async () => { ben.speed = 1.8; return 'Hurrying!'; });
K('hold on( a)?( sec(ond)?)?$|hang on|wait( a)?( sec| second| minute| moment)?$|give me a (sec|second|minute)|one sec|just a (sec|second|moment)', async () => { await getUp(); await setPose('raise', 300, { aF: [120, 60] }); await wait(1000); return "Okay, I'll wait."; });
K('go away|run away|leave me alone|get lost', async () => { await walk(ben.x < 1800 ? ben.x + 500 : ben.x - 500, { run: /run/.test(ben.lastT) }); return 'Okay, okay, I am going!'; });
K('go out(side)?|get out|head out|go for a walk|leave the house', async () => { await walk(250); ben.face = 1; return 'Fresh air outside!'; });
K('come in|come inside|get in|go inside|head back|go back in|come back inside|go home', async () => { await walk(700); return "I'm back inside."; });
K('(go|walk|run|head) (in)?to the (kitchen|bedroom|bathroom|living room|porch|front door)|^(kitchen|bedroom|bathroom|living room|porch)$', async c => { const m = c.t.match(/kitchen|bedroom|bathroom|living room|porch|front door/)[0]; const id = m === 'living room' ? 'living' : m === 'front door' ? 'porch' : m; if (m === 'front door') { await walk(460); return 'At the front door.'; } await goRoom(id); return `I'm in the ${m}.`; });
K('look around', async () => { for (let k = 0; k < 2; k++) { ben.face *= -1; await wait(450); } return 'Hmm, nice house.'; });
K('look at me|watch me|look here', async () => { ben.face = (cam.x + VW / 2) > ben.x ? 1 : -1; await play('wave', 1000); return "I'm looking at you!"; });
K('work out|exercise|jumping jacks|do some exercise|get fit', async () => { await pose('stand', 200); await play('jacks', 2600); return 'One, two, one, two! Phew!'; });
K('dance|act (it )?out|show off|bust a move|party', async () => { await pose('stand', 200); await play('dance', 2600); return 'Look at my moves!'; });
K('cheer up|you got this|you can do it|go for it|be happy|smile', async () => { await pose('stand', 200); await play('fist', 1500); return 'Yes! I got this!'; });
K('give up|i give up|break down|fall apart', async () => { await pose('relax', 400); return "Aww... maybe I'll try again later."; });
K('think (it )?over|figure (it )?out|think about it|work it out|find out', async () => { await pose('handFace', 400); await wait(1200); await setPose('raise', 300); return 'Aha! I figured it out!'; });
K('add up|count', async () => { await pose('stand', 200); await play('count', 1800); return 'One, two, three, four... ten!'; });
K('laugh|that s funny|joke', async () => { await play('laugh', 1500); return 'Ha ha ha!'; });
K('wave|say hello|say hi|say goodbye|bye bye', async () => { await play('wave', 1400); return 'Hi there!'; });

// ---------- bathroom ----------
K('i just took a shower|i (have )?just showered', async () => { await play('laugh', 900); return 'Nice! You smell super fresh.'; });
K('(take|have|hop in|jump in|get in) (a |the )?shower|^shower|go shower|wash yourself|take a bath', async c => { await walk(3470); ben.face = 1; S.shower = true; ben.wet = true; ben.hairWet = true; await setPose('handHead', 400); await play('scrub', 2600); if (/hair|shampoo/.test(c.t)) ben.soap = true; S.shower = false; ben.soap = false; ben.smell = 'fresh'; await setPose('stand'); return 'Ahh, that was a nice warm shower!'; });
K('wash (your )?hair|shampoo|condition( your hair)?|conditioner', async c => { await walk(3470); ben.face = 1; S.shower = true; ben.hairWet = true; ben.wet = true; ben.soap = true; await setPose('handHead', 400); await play('scrub', 2200); ben.soap = false; S.shower = false; await setPose('stand'); return /condition/.test(c.t) ? 'Conditioned — my hair is so soft!' : 'Washed my hair. Squeaky clean!'; });
K('rinse off( the soap)?|rinse the soap', async () => { await walk(3470); S.shower = true; await play('scrub', 1400); ben.soap = false; S.shower = false; return 'All the soap is rinsed off.'; });
K('scrub (my|your) back', async () => { if (Math.abs(ben.x - 3470) > 200) await walk(3470); await pose('scratch'); await play('scrub', 1800); await setPose('stand'); return 'Scrub scrub! All clean.'; });
K('wash (your )?face|splash (some )?water on your face', async () => { const s = await atSink(); await tap(s, true); await setPose('sinkBend', 380); await setPose('handFace', 300); fx('water', ben.x + 14, FL - 70, 10); await play('rub', 1400); await tap(s, false); ben.face1 = true; await setPose('stand'); return 'Face washed. Fresh!'; });
K('(have you|did you) brush(ed)? your teeth', async () => { if (ben.teeth) { await play('nod', 900); return 'Yes, I already did! Sparkly clean.'; } say('Not yet... let me do it now!'); await wait(900); return await brushTeeth(); });
async function brushTeeth() { await atBath(); return useTool('tbrush', async tb => { await setPose('handMouth', 300); for (let k = 0; k < 3; k++) { fx('bubble', ben.x + 18, FL - 110, 3); await play('brush', 700); } ben.teeth = true; await putBack(tb); return 'Brushed my teeth. Ting!'; }); }
K('brush (your )?teeth', async () => brushTeeth());
K('floss', async () => { await atBath(); await setPose('handMouth', 300, { aB: [30, 150] }); await play('brush', 1600); await setPose('stand'); return 'Flossed between every tooth.'; });
K('rinse (out )?(your )?mouth|gargle', async () => { await atBath(); const cup = get('cup'); if (cup) { await fetch(cup); S.btap = true; await wait(400); S.btap = false; await setPose('handMouth', 300); await play('chew', 900); await setPose('sinkBend', 300); fx('water', ben.x + 14, FL - 90, 6); await putBack(cup); } return 'Rinse and spit. Done!'; });
K('wash (your )?hands', async () => { const s = await atSink(); await tap(s, true); await setPose('sinkBend', 350); ben.soap = true; fx('bubble', ben.x + 20, FL - 90, 8); await play('rub', 1600); ben.soap = false; await tap(s, false); ben.hands = true; await setPose('stand'); return 'Hands washed. Ready to eat!'; });
K('dry (your )?hands', async () => { await walk(3070); await setPose('reach', 300); await play('rub', 1000); await setPose('stand'); return 'Hands are dry now.'; });
K('blow ?dry|hair ?dryer', async () => { await atBath(); return useTool('dryer', async d => { await setPose('handHead', 300); for (let k = 0; k < 3; k++) { pop(ben.x + 20, FL - 130, 'whoosh', '#cbbcff'); await wait(500); } ben.hairWet = false; ben.hair = 'down'; await putBack(d); return 'Blow-dried my hair. Fluffy!'; }); });
K('(?<!blow )dry (your )?hair( off)?|towel (your )?hair', async () => { await walk(3070); const tw = get('towel'); await fetch(tw); await setPose('handHead', 300); await play('scrub', 1400); ben.hairWet = false; await putBack(tw); return 'Hair towel-dried.'; });
K('dry yourself( off)?|dry off|towel off', async () => { await walk(3070); const tw = get('towel'); await fetch(tw); await setPose('twoHands', 300); await play('scrub', 1500); ben.wet = false; ben.hairWet = false; await putBack(tw); return 'All dry!'; });
K('comb (your )?hair|brush (your )?hair', async () => { await atBath(); return useTool('comb', async cb => { await setPose('handHead', 300); await play('brush', 1400); ben.hair = 'combed'; await putBack(cb); return 'Hair nice and neat.'; }); });
K('tie (your )?hair (up|back)|ponytail|put your hair up', async () => { await pose('handHead'); await play('tie', 1100); ben.hair = 'tied'; await setPose('stand'); return 'Hair tied up!'; });
K('let (your )?hair down|untie (your )?hair', async () => { await pose('handHead'); await wait(600); ben.hair = 'down'; await setPose('stand'); return 'Hair down!'; });
K('shave', async () => { await atBath(); ben.foam = true; await setPose('handFace', 300); await play('scrub', 1200); ben.foam = false; await setPose('stand'); return "I don't really have a beard yet... but it's smooth now!"; });
K('(trim|cut|clip) (your )?(nails|fingernails)', async () => { await atBath(); return useTool('clipper', async cl => { await setPose('twoHands', 300); for (let k = 0; k < 4; k++) { pop(ben.x + 24, FL - 80, 'clip', '#fff'); await wait(320); } ben.nails = 'short'; await putBack(cl); return 'Nails trimmed.'; }); });

// ---------- clothes ----------
async function atWardrobe() { await walk(2890); ben.face = 1; await setPose('reach', 300); }
K('put (your |a )?shirt on|put on (your |a )?shirt|wear (a |your )?shirt', async () => { await atWardrobe(); ben.shirt = true; await setPose('armsUp', 300); await setPose('stand'); return 'Shirt on!'; });
K('take (your |the )?shirt off|take off (your |the )?shirt', async () => { await pose('armsUp', 400); ben.shirt = false; ben.jacket = false; await setPose('stand'); return 'Shirt off.'; });
K('take (your |the )?shoes off|take off (your |the )?shoes|kick off (your )?shoes', async () => { await walk(560); await setPose('crouch', 300); ben.shoes = false; await setPose('stand'); return 'Shoes off, on the shoe rack.'; });
K('put (your |the )?shoes on|put on (your |the )?shoes|slip on (your )?shoes|wear (your )?shoes', async () => { await walk(560); await setPose('crouch', 300); ben.shoes = true; await setPose('stand'); return 'Shoes on!'; });
K('untie (your )?(shoe)?laces|untie (your )?shoes', async () => { if (!ben.shoes) fail("I'm not wearing shoes."); await pose('crouch'); await play('tie', 900); ben.laces = false; await setPose('stand'); return 'Laces untied.'; });
K('tie (your )?(shoe ?)?laces|tie (your )?shoes|do up your laces', async () => { if (!ben.shoes) { await walk(560); ben.shoes = true; } await pose('squat'); await play('tie', 1300); ben.laces = true; await setPose('stand'); return 'Double knot. Done!'; });
K('zip (it |your jacket )?(up|down)|unzip', async c => { const up = /up/.test(c.t) && !/unzip/.test(c.t); if (!ben.jacket) { if (!up) fail("I'm not wearing a jacket."); await wearJacket(); } await pose('handFace', 250, { aF: [40, 120] }); ben.zip = up; await setPose('stand'); return up ? 'Zipped up!' : 'Unzipped.'; });
K('unbutton', async () => { if (!ben.shirt) fail("I'm not wearing a shirt."); await pose('handFace', 300, { aF: [40, 120] }); await play('tie', 800); ben.buttons = false; await setPose('stand'); return 'Unbuttoned.'; });
K('(?<!un)button (your shirt |it )?up|(?<!un)button (up )?your shirt|do up your buttons', async () => { if (!ben.shirt) ben.shirt = true; await pose('handFace', 300, { aF: [40, 120] }); await play('tie', 900); ben.buttons = true; await setPose('stand'); return 'All buttoned up.'; });
K('roll up (your )?sleeves|roll (your )?sleeves up', async () => { await pose('twoHands'); await play('tie', 700); ben.sleeves = true; await setPose('stand'); return 'Sleeves rolled up. Ready to work!'; });
K('roll down (your )?sleeves|roll (your )?sleeves down', async () => { ben.sleeves = false; return 'Sleeves down.'; });
K('tuck (your shirt )?in|tuck in (your )?shirt', async () => { await pose('behind'); ben.tucked = true; await setPose('stand'); return 'Shirt tucked in. Very smart.'; });
K('untuck', async () => { ben.tucked = false; return 'Untucked.'; });
K('pull up (your )?(pants|trousers|jeans)|pull (your )?(pants|trousers|jeans) up', async () => { await pose('behind', 300, { aF: [-10, 30], aB: [-14, 30] }); ben.pantsUp = true; await setPose('stand'); return 'Pants pulled up!'; });
K('buckle|belt', async () => { if (!ben.belt) { await atWardrobe(); } await pose('handFace', 300, { aF: [30, 90] }); ben.belt = true; await setPose('stand'); return 'Belt buckled.'; });
async function wearJacket() { const coat = get('coat'); if (coat && coat.on !== 'worn') { await fetch(coat); coat.on = 'worn'; ben.hold = null; } else await atWardrobe(); await setPose('armsUp', 300); ben.jacket = true; ben.zip = false; await setPose('stand'); }
K('put (your |a |the )?(jacket|coat) on|put on (your |a |the )?(jacket|coat)|try (it )?on|wear (your |a )?(jacket|coat)', async () => { await wearJacket(); return 'Jacket on. Warm!'; });
K('take (your |the )?(jacket|coat) off|take off (your |the )?(jacket|coat)', async () => { if (!ben.jacket) return "I'm not wearing a jacket."; await pose('behind'); ben.jacket = false; ben.zip = false; const coat = get('coat'); if (coat && coat.on === 'worn') { if (ben.hold) await putDownHere(); coat.on = 'hand'; ben.hold = coat.id; } await holdPose(); return 'Jacket off.'; });
K('hang (up )?(your |the )?(coat|jacket)( up)?|hang it up', async () => { const coat = get('coat'); if (ben.jacket) { ben.jacket = false; coat.on = 'hand'; if (ben.hold && ben.hold !== 'coat') await putDownHere(); ben.hold = 'coat'; } await fetch(coat); await goTo(490); await setPose('reachUp', 300); coat.on = 'hook'; coat.x = 490; ben.hold = null; await setPose('stand'); return 'Coat hung up on the hook.'; });
K('change (your )?clothes|get changed|dress up|put on something nice|new outfit', async () => { await atWardrobe(); const C = ['#ffd166', '#5fb3e6', '#ef6f6c', '#7bd389', '#c3a6ff']; ben.shirtColor = C[(C.indexOf(ben.shirtColor) + 1) % C.length]; ben.shirt = true; await setPose('armsUp', 300); await setPose('stand'); return 'New clothes! How do I look?'; });
K('get dressed|put (your )?clothes on', async () => { await atWardrobe(); ben.shirt = true; ben.buttons = true; ben.pantsUp = true; await setPose('armsUp', 300); await setPose('stand'); if (!ben.shoes) { await walk(560); ben.shoes = true; } return 'All dressed!'; });
K('change into (your )?pajamas|put on (your )?pajamas', async () => { await goRoom('bedroom'); ben.jacket = false; ben.belt = false; ben.shirt = true; ben.shirtColor = '#b9cbe6'; await pose('armsUp', 400); await setPose('stand'); return 'Pajamas on. So comfy!'; });
K('fold (your |the )?clothes|fold (the )?laundry', async () => { const cl = get('clothes'); await walk(cl.x - 20); await setPose('chef', 300); await play('flip', 1200); cl.folded = true; await setPose('stand'); return 'Clothes folded neatly.'; });

// ---------- food & kitchen ----------
async function atCounter(x = 1520) { await walk(x); ben.face = 1; }
const FOOD = ['apple', 'choc', 'pot'];
K('take a bite|bite|have a bite|munch|nibble', async c => { const f = theIt(c, ['apple', 'choc']) || nearestOf(['apple', 'choc']); if (!f) fail('There is nothing left to bite!'); if (f.type === 'apple' && f.bites >= 3) fail('Only the apple core is left.'); await fetch(f); await setPose('handMouth', 260); fx('crumb', ben.x + 16, FL - 100, 6); pop(ben.x + 16, FL - 120, 'Crunch!', '#ffd166'); f.bites = (f.bites || 0) + 1; await play('chew', 900); await holdPose(); if (f.type === 'choc' && f.bites >= 3) { f.gone = true; ben.hold = null; return 'Mmm, chocolate! All gone.'; } return 'Mmm, tasty!'; });
K('take a sip|sip|have a drink|drink( some)?( water)?$|drink (it|the water|from the glass)', async c => { const g = get('glass'); if (!g) fail('There is no glass.'); if (!g.water) { say('The glass is empty — let me fill it first.'); await fillGlass(); } await fetch(g); await setPose('handMouth', 280); await wait(600); g.water = Math.max(0, g.water - 1); pop(ben.x + 18, FL - 120, 'gulp', '#9fe3d6'); await holdPose(); return 'Ahh, refreshing.'; });
async function fillGlass() { const g = get('glass'); await fetch(g); await walk(1640); ben.face = 1; S.ktap = true; await setPose('reach', 300); await wait(700); g.water = 3; S.ktap = false; await holdPose(); }
K('pour (me )?(some |a glass of )?water|fill (up )?(the |a )?glass|add (some )?more water|get me (some )?water|fill it up|fill up', async c => { await fillGlass(); if (/me/.test(c.t)) { await offer(get('glass')); return 'Here is your water!'; } return 'The glass is full of water.'; });
K('chew', async () => { await play('chew', 1800); return 'Chewing slowly... nom nom.'; });
K('swallow', async () => { pop(ben.x + 16, FL - 120, 'gulp!', '#fff'); await wait(500); return 'Gulp! Swallowed.'; });
K('spit (it )?out', async () => { await walk(1640); ben.face = 1; await setPose('sinkBend', 300); pop(ben.x + 20, FL - 90, 'Ptooey!', '#fff'); fx('water', ben.x + 16, FL - 90, 4); await setPose('stand'); return 'Bleh! Spat it out.'; });
async function chop(kind) { const a = get('apple'); if (!a) fail('There is no apple left.'); if (a.bites) fail('Someone already took a bite of the apple!'); if (a.on !== 'counter' || Math.abs(a.x - 1520) > 30) { await fetch(a); await atCounter(1505); await putOn(a, 'counter', 1520); } else await atCounter(1505); await setPose('chef', 300); for (let i = 0; i < 4; i++) { pop(1520, FL - 120, 'chop', '#fff'); await play('stir', 300); } a.st = kind; }
K('cut (it|the apple)? ?(into )?(small )?pieces|cut (it|the apple)|chop (it|the apple)? ?up|chop|dice', async () => { await chop('chopped'); return 'Chopped into small pieces.'; });
K('slice (it|the apple)?|thin slices', async () => { await chop('sliced'); return 'Sliced thinly.'; });
K('peel (the |an )?(apple|it)|peel', async c => { const a = get('apple'); if (!a) fail('There is no apple left.'); await fetch(a); await setPose('twoHands', 300); for (let i = 0; i < 3; i++) { pop(ben.x + 20, FL - 100, '~', '#d62828'); await play('stir', 400); } a.st = 'peeled'; return 'Peeled the apple.'; });
K('crack (an |the |two |some )?eggs?|break (an |the )?egg', async () => { const e = nearestOf(['egg']); if (!e) fail('There are no eggs left.'); const pan = get('pan'); if (pan.egg) fail('There is already an egg in the pan.'); await fetch(e); await walk(1840); ben.face = 1; await setPose('reach', 300); pop(1840, FL - 120, 'Crack!', '#fff'); e.gone = true; ben.hold = null; pan.egg = 1; await setPose('stand'); return 'Cracked an egg into the pan.'; });
K('fry (the |an |some )?eggs?|cook (the |an )?egg|make (a )?fried egg', async () => { const pan = get('pan'); if (!pan.egg) { const e = nearestOf(['egg']); if (!e) fail('There are no eggs to fry.'); await fetch(e); await walk(1840); ben.face = 1; pop(1840, FL - 120, 'Crack!', '#fff'); e.gone = true; ben.hold = null; pan.egg = 1; } await walk(1840); S.stove.pan = true; await setPose('chef', 300); for (let i = 0; i < 4; i++) { pop(1840, FL - 115, 'sizzle', '#ffd166'); await wait(450); } pan.fried = true; S.stove.pan = false; await setPose('stand'); return 'Fried egg, sunny side up!'; });
K('boil (the )?water|put the kettle on|boil the kettle|make (some )?tea|turn on the kettle', async () => { const k = get('kettle'); if (k.on === 'hand') await putDownHere(); await walk(k.x - 24); ben.face = 1; await setPose('reach', 260); k.heat = true; await setPose('stand', 200); for (let i = 0; i < 4; i++) { fx('steam', k.x, FL - 130, 3); await wait(450); } pop(k.x, FL - 140, 'click!', '#ffd166'); k.hot = true; k.heat = false; return 'The water is boiling!'; });
K('heat (it|the soup|the food)? ?up|warm (it|the soup)? ?up|heat the soup|cook the soup', async () => { const p = get('pot'); await walk(1892); ben.face = 1; await setPose('reach', 280); S.stove.pot = true; await setPose('chef', 300); await wait(2000); p.temp = 'hot'; await setPose('stand'); return 'The soup is nice and hot now.'; });
K('let it cool( down)?|cool (it )?down|let the soup cool|blow on it|turn (off )?the stove|turn the stove off', async () => { const p = get('pot'); await walk(1892); ben.face = 1; S.stove.pot = false; S.stove.pan = false; await setPose('handMouth', 260); pop(1892, FL - 130, 'fooo', '#fff'); await wait(900); if (p.temp === 'hot') p.temp = 'warm'; await setPose('stand'); return 'Stove off. Letting it cool down.'; });
K('taste|give it a try|try it|have a taste', async () => { const p = get('pot'); const sp = get('spoon'); await fetch(sp); await walk(1892); ben.face = 1; await setPose('reach', 260); await setPose('handMouth', 260); await play('chew', 800); await holdPose(); if (p.temp === 'hot') { pop(ben.x, FL - 140, 'Hot!', '#ef6f6c'); return 'Ouch, too hot! Let it cool down.'; } if (!p.salt) return 'Hmm... it needs a little salt.'; if (p.salt > 2) return 'Bleh, way too salty!'; return 'Yum! Just right.'; });
K('add (a little |some |a bit )?(more )?salt|salt it|put salt', async () => { const s = get('salt'); await fetch(s); await walk(1892); ben.face = 1; await setPose('reach', 260); await play('shakeIt', 800); get('pot').salt++; await putBack(s); return get('pot').salt > 2 ? 'Oops, that might be too much salt!' : 'Added a little salt.'; });
K('stir|give it a (quick )?stir|mix it|mix everything( together)?|mix them', async c => { const sp = get('spoon'); await fetch(sp); await walk(1892); ben.face = 1; await setPose('chef', 260); await play('stir', 1800); await holdPose(); return /everything|together/.test(c.t) ? 'Mixed everything together!' : 'Stirred it well.'; });
K('pass (me )?the spoon|hand me (a |the )?spoon|give me (a |the )?spoon', async () => offer(get('spoon')));
K('have some more|eat (some )?more|seconds|another bite', async () => { const p = get('pot'); if (p.left <= 0) fail('The soup is all gone!'); await fetch(get('spoon')); await walk(1892); ben.face = 1; await setPose('handMouth', 260); await play('chew', 900); p.left--; await holdPose(); return p.left ? 'Mmm, one more spoonful!' : 'That was the last of the soup.'; });
K('finish (your |the |it )?(food|soup|it|up|plate|everything)|eat (it )?all|finish it', async () => { const p = get('pot'); await fetch(get('spoon')); await walk(1892); ben.face = 1; while (p.left > 0) { await setPose('handMouth', 220); await play('chew', 500); p.left--; } await setPose('stand'); ben.full = 1; return 'All finished. I am full!'; });
K('(lets )?grab something to eat|i m hungry|im hungry|are you hungry|eat something|have lunch|have dinner|have breakfast|eat out', async () => { await goRoom('kitchen'); const f = nearestOf(['apple', 'choc']); if (f && !(f.type === 'apple' && f.bites >= 3)) { await fetch(f); await setPose('handMouth', 260); f.bites = (f.bites || 0) + 1; await play('chew', 900); await holdPose(); return 'Mmm, a snack!'; } await walk(1892); await play('chew', 900); return 'Mmm, some soup.'; });
K('eat (the )?(apple|chocolate|bar)|eat it', async c => { const f = theIt(c, ['apple', 'choc']); if (!f) fail('Nothing to eat here.'); await fetch(f); for (let k = 0; k < 2; k++) { await setPose('handMouth', 240); f.bites = (f.bites || 0) + 1; pop(ben.x + 16, FL - 120, 'Crunch!', '#ffd166'); await play('chew', 600); } await holdPose(); return 'Yum!'; });
K('open the fridge|look in the fridge', async () => { await walk(1990); ben.face = 1; await setPose('reach', 300); pop(2010, FL - 150, 'brrr', '#9fe3d6'); await wait(800); await setPose('stand'); return 'The fridge is full of yummy things!'; });

// ---------- house jobs ----------
const WIN = { living: 'living', kitchen: 'kitchen', bedroom: 'bedroom' };
function winRoom() { const r = room(); if (WIN[r]) return r; return ['living', 'kitchen', 'bedroom'].sort((a, b) => Math.abs(F[{ living: 'winL', kitchen: 'winK', bedroom: 'winB' }[a]].x - ben.x) - Math.abs(F[{ living: 'winL', kitchen: 'winK', bedroom: 'winB' }[b]].x - ben.x))[0]; }
const winX = r => F[{ living: 'winL', kitchen: 'winK', bedroom: 'winB' }[r]].x;
K('open (the )?window', async () => { const r = winRoom(); await walk(winX(r)); await setPose('reachUp', 320); S.win[r] = true; await setPose('stand'); return 'Window open — fresh air!'; });
K('close (the )?window|shut (the )?window', async () => { const r = winRoom(); await walk(winX(r)); await setPose('reachUp', 320); S.win[r] = false; await setPose('stand'); return 'Window closed.'; });
K('open (the )?curtains|pull (back )?the curtains|draw back the curtains', async () => { const r = room() === 'bedroom' ? 'bedroom' : 'living'; await walk(winX(r)); await setPose('reachUp', 300); S.curtains[r] = false; await setPose('stand'); return 'Curtains open. Hello, sunshine!'; });
K('close (the )?curtains|draw the curtains|shut the curtains', async () => { const r = room() === 'bedroom' ? 'bedroom' : 'living'; await walk(winX(r)); await setPose('reachUp', 300); S.curtains[r] = true; await setPose('stand'); return 'Curtains closed.'; });
K('unlock (the )?door', async () => { if (!S.door.locked) return 'Click! The door is unlocked.'; await walk(ben.x < 430 ? 410 : 450); await setPose('reach', 300); S.door.locked = false; pop(430, FL - 100, 'click', '#ffd166'); await setPose('stand'); return 'Door unlocked.'; });
K('lock (the )?door', async () => { await walk(ben.x < 430 ? 410 : 450); await setPose('reach', 300); S.door.open = false; S.door.locked = true; pop(430, FL - 100, 'click', '#ffd166'); await setPose('stand'); return 'Door locked. Safe and sound.'; });
K('open (the )?(front )?door|let (him|her|them|it|the dog) in|answer the door', async () => { await walk(ben.x < 430 ? 410 : 450); if (S.door.locked) { await setPose('reach', 300); S.door.locked = false; pop(430, FL - 100, 'click', '#ffd166'); } await openDoor(); return 'Door open.'; });
K('close (the )?(front )?door|shut (the )?door|let (the dog )?out', async () => { await walk(ben.x < 430 ? 400 : 470); await setPose('reach', 300); S.door.open = false; pop(430, FL - 100, 'thud', '#fff'); await setPose('stand'); return 'Door closed.'; });
async function switchLight(on) { const r = ROOMS.find(q => q.id === room()); if (r.id === 'porch') return 'Click! The sun shines brighter for you!'; await walk(r.x0 + 40); ben.face = -1; await setPose('reach', 260); S.lights[r.id] = on; pop(r.x0 + 33, 240, 'click', '#ffd166'); await setPose('stand'); return `Light ${on ? 'on' : 'off'} in the ${r.name.toLowerCase()}.`; }
K('turn (the )?lights? on|turn on (the )?lights?|switch (the )?lights? on|switch on (the )?lights?|lights on', async () => switchLight(true));
K('turn (the )?lights? off|turn off (the )?lights?|switch (the )?lights? off|switch off (the )?lights?|lights off', async () => switchLight(false));
K('turn (the )?lamp on|turn on (the )?lamp|switch on (the )?lamp', async () => { await walk(2400); ben.face = -1; if (!S.plugged) { say('It is unplugged — plugging it in first.'); await setPose('bend', 300); S.plugged = true; } await setPose('reach', 260); S.lampOn = true; await setPose('stand'); return 'Lamp on. Cozy!'; });
K('turn (the )?lamp off|turn off (the )?lamp|switch off (the )?lamp', async () => { await walk(2400); ben.face = -1; await setPose('reach', 260); S.lampOn = false; await setPose('stand'); return 'Lamp off.'; });
K('plug (it |the lamp )?in|plug in', async () => { await walk(2345); await setPose('bend', 300); S.plugged = true; await setPose('stand'); return 'Plugged in!'; });
K('unplug', async () => { await walk(2345); await setPose('bend', 300); S.plugged = false; await setPose('stand'); return 'Unplugged.'; });
K('turn (on|off) (the )?(tv|television|telly)|turn (the )?(tv|television|telly) (on|off)|watch tv|watch (the )?(tv|television)', async c => { const on = !/off/.test(c.t); await walk(1100); ben.face = 1; const rm = get('remote'); if (rm) { await fetch(rm); await setPose('offer', 260); } S.tv = on; await holdPose(); if (/watch/.test(c.t)) { await seat('sit'); return 'TV time!'; } return `TV ${on ? 'on' : 'off'}.`; });
K('sweep (the )?floor|^sweep|sweep up|use the broom', async () => { const r = ROOMS.find(q => q.id === room()); const b = get('broom'); await fetch(b); await setPose('sweep', 300); ben.ov = 'sweep'; const x0 = Math.max(r.x0 + 40, 450), x1 = r.x1 - 40; await walk(x0); await walk(x1); for (let k = 0; k < 3; k++) fx('dust', ben.x, FL - 10, 3); ben.ov = null; const n = await wipeDirt(r.x0, r.x1); await putBack(b); return n ? `Swept the ${r.name.toLowerCase()} floor. So clean!` : 'Swept the floor — it was already clean.'; });
K('mop (the )?floor|^mop|use the mop', async () => { const r = ROOMS.find(q => q.id === room()); const m = get('mop'); await fetch(m); ben.ov = 'sweep'; await walk(Math.max(r.x0 + 40, 450)); await walk(r.x1 - 40); ben.ov = null; await wipeDirt(r.x0, r.x1); S.floorWet = 1; setTimeout(() => S.floorWet = 0, 8000); await putBack(m); return 'Mopped the floor. Careful, it is wet!'; });
K('vacuum|hoover', async () => { const v = get('vac'); await fetch(v); ben.ov = 'sweep'; await walk(790); await walk(1080); ben.ov = null; S.carpet = 'clean'; await wipeDirt(780, 1090); pop(930, FL - 60, 'vrrrr', '#fff'); await putBack(v); return 'Vacuumed the carpet.'; });
K('wipe (down )?(the )?table( down)?|wipe (down )?(the )?(counter|kitchen counter)|clean the table', async c => { if (/counter/.test(c.t) || room() === 'kitchen') { await atCounter(1600); await play('scrub', 1500); return 'Wiped the counter down.'; } await walk(930); ben.face = 1; await setPose('sinkBend', 300); await play('scrub', 1500); S.table = 'clean'; await setPose('stand'); return 'The table is clean and shiny.'; });
K('clean up|tidy up|clear up|put (everything|things|it all|your toys) away|tidy (up )?(your |the )?room|clean (your |the )?room|organi[sz]e', async () => { const r = room(); const out = items_().filter(i => !i.fixed && i.on !== 'worn' && (i.on !== i.home.on || Math.abs(i.x - i.home.x) > 20) && (roomAt(i.on === 'hand' ? ben.x : i.x).id === r || i.on === 'hand')).slice(0, 4); if (!out.length) return 'Everything here is already tidy!'; for (const i of out) await putBack(i); return `Tidied up: put back the ${out.map(i => i.name).join(', ')}.`; });
K('throw (it|that|this|the \\w+( \\w+)?)? ?away|in the (bin|trash)|bin it|throw it out|get rid of it', async c => { const it = needIt(c, null, 'thing to throw away'); if (it.fixed) fail(`I can't throw away the ${it.name}.`); await fetch(it); const bx = room() === 'porch' ? 150 : 2130; await goTo(bx); await setPose('reach', 260); it.gone = true; ben.hold = null; pop(bx, FL - 90, 'thunk', '#fff'); await setPose('stand'); return `Threw the ${it.name} in the bin.`; });
K('take (out )?the (trash|garbage|rubbish)( out)?|take the (trash|garbage|rubbish) out|empty the bin', async () => { const tb = get('trash'); await walk(2130); await setPose('reach', 300); tb.on = 'hand'; if (ben.hold) await putDownHere(); ben.hold = tb.id; await holdPose(); await walk(190); await setPose('reach', 300); tb.gone = true; ben.hold = null; S.trashOut = true; await setPose('stand'); return 'Trash is out!'; });
K('make (the |your )?bed', async () => { await walk(F.bed.x + 140); ben.face = -1; await setPose('chef', 300); await play('flip', 1200); S.bed = 'made'; await setPose('stand'); return 'Bed made. Nice and neat!'; });
K('change (the )?(sheets|bed sheets|bedding)', async () => { await walk(F.bed.x + 140); ben.face = -1; await setPose('chef', 300); await play('flip', 1500); const C = ['#7fb3e6', '#ffd6e0', '#c3e8b5', '#ffe39a']; S.sheets = C[(C.indexOf(S.sheets) + 1) % C.length]; S.bed = 'made'; await setPose('stand'); return 'Fresh clean sheets!'; });
K('water (the )?plants?|give the plant (some )?water', async () => { const w = get('wcan'); await fetch(w); await walk(1290); ben.face = 1; await setPose('reach', 300); fx('water', 1320, FL - 80, 14); await wait(900); S.plant = 'watered'; await putBack(w); return 'The plant looks happy now!'; });

// ---------- little body things ----------
K('scratch (my|your) back|need (something|a pen) to scratch|back scratcher|scratch', async c => { if (/pen|something/.test(c.t)) { const p = get('pen'); if (p) await fetch(p); } await pose('scratch'); await play('scrub', 1500); await holdPose(); return 'Ahh, right there. Much better!'; });
K('rub (your|his|my )?eyes|rubbing (your )?eyes', async () => { await pose('handFace'); await play('rub', 1400); await setPose('stand'); return "I'm a bit sleepy."; });
K('rub (your )?hands', async () => { await pose('twoHands', 300, { aF: [50, 70], aB: [44, 70] }); await play('rub', 1300); await setPose('stand'); return 'Rubbing my hands together. Warm!'; });
K('yawn', async () => { await pose('armsUp', 400); await play('yawn', 1300); await setPose('stand'); return 'Yaaawn... sorry!'; });
K('i (just )?sneezed|bless you', async () => { await play('laugh', 600); return 'Bless you!'; });
K('sneeze', async () => { await play('sneeze', 1300); pop(ben.x + 20, FL - 120, 'Achoo!', '#fff'); return 'Achoo! Excuse me.'; });
K('cough', async () => { await play('cough', 1400); return 'Cough cough... sorry.'; });
K('blow (your )?nose', async () => { const t = get('tissue'); if (t) { await fetch(t); } await setPose('handFace', 300); pop(ben.x + 20, FL - 120, 'HONK!', '#fff'); await wait(700); if (t) await putBack(t); return 'Much better.'; });
K('dont worry|no worries|its all good|it s all good|its okay|its fine|no problem|thats okay', async () => { await play('laugh', 900); return 'Phew, thanks!'; });
K('let me (help|handle|do)|ill do it|i ll do it|leave it to me|i got it', async () => { await walk(ben.x - ben.face * 60); return 'Thank you so much!'; });
K('there you go|here you go|here you are|take this', async () => { await play('nod', 800); return 'Thanks!'; });
K('thank you|thanks', async () => { await play('wave', 800); return "You're welcome!"; });

// ---------- handling things (works for any object) ----------
K('hand (it|that|this|the \\w+( \\w+)?)? ?(over )?to me|pass (it|that|this|the \\w+)? ?(over )?(here|to me)|give (it|that|this|the \\w+( \\w+)?)? ?(to )?me|give me|hand me|pass me|let me (see|have)|show me|let me take a look|can i see', async c => offer(theIt(c) || fail('What should I give you? Click it or name it.')));
K('(put|give|take) (it|that|this|the \\w+( \\w+)?)? ?back( where it was)?|put (it|that|this) where it was|return it', async c => { const it = needIt(c, null); await putBack(it); return `Put the ${it.name} back where it was.`; });
K('put (it|that|this|the \\w+( \\w+)?)? ?away|put away', async c => { const it = needIt(c, null); await putBack(it); return `Put the ${it.name} away.`; });
K('(put|set) (it|that|this|the \\w+( \\w+)?)? ?down( here)?|drop it|let go|let it go|release it|put down', async c => { const it = get(ben.hold) || (c.it && c.it.on === 'hand' ? c.it : null); if (!it) return "I'm not holding anything."; if (/here/.test(c.t) && here != null) { await walk(here); await putOn(it, surfAt(here)?.id || 'floor', here); } else await putDownHere(); return `Put the ${it.name} down.`; });
K('you dropped it|oops', async () => { const it = get(ben.hold); if (!it) return 'Oops! All good now.'; await putOn(it, 'floor', ben.x + ben.face * 30); pop(ben.x + 30, FL - 40, 'Oops!', '#ef6f6c'); await wait(400); await fetch(it); return 'Oops! Got it again.'; });
K('hold (it|on to it|that|this) (tight|tightly|firmly)|hold on to it|hold it tight|dont drop it|do not drop it|hold it', async c => { const it = theIt(c) || fail('Hold what?'); await fetch(it); await setPose('twoHands', 260); return 'Holding it tight — I won’t drop it!'; });
K('pick (it|that|this|the \\w+( \\w+)?)? ?up|grab|^take (the|it|that|this)|^get (the|it|that|this)|lift (it|that|this|the \\w+)? ?(up)?|carry (it|that|this|the \\w+)|pick up', async c => { const it = theIt(c) || fail('What should I pick up? Click it or say its name.'); await fetch(it); if (/lift/.test(c.t)) { await setPose('lift', 300); await wait(500); await holdPose(); return `Lifted the ${it.name} up!`; } if (/carry/.test(c.t)) { const t = here ?? cam.x + VW / 2; await walk(t); return `Carried the ${it.name} over here.`; } return `Got the ${it.name}.`; });
K('push (it|that|this|the \\w+( \\w+)?)?( over)?( there)?( to the (left|right))?|push it over', async c => { const it = needIt(c); if (it.on === 'hand') await putDownHere(); await goTo(it.x, 10); await setPose('push', 300); const dir = /left/.test(c.t) ? -1 : /right/.test(c.t) ? 1 : ben.face; const s = it.on === 'floor' ? null : SURF.find(q => q.id === it.on); const tx = s ? Math.max(s.x0 + 10, Math.min(s.x1 - 10, it.x + dir * 60)) : it.x + dir * 110; const x0 = it.x; for (let k = 1; k <= 10; k++) { it.x = x0 + (tx - x0) * k / 10; ben.x += (tx - x0) / 10; await wait(40); } await setPose('stand'); return `Pushed the ${it.name} over there.`; });
K('pull (it|that|this|the \\w+( \\w+)?)? ?(over )?(here|this way|towards? me|closer)?', async c => { const it = needIt(c); await goTo(it.x, 10); await setPose('pull', 300); const dir = Math.sign(ben.x - it.x) || -1; const tx = here ?? it.x + dir * 100; const s = it.on === 'floor' ? null : SURF.find(q => q.id === it.on); const target = s ? Math.max(s.x0 + 10, Math.min(s.x1 - 10, tx)) : tx; const x0 = it.x; for (let k = 1; k <= 10; k++) { const nx = x0 + (target - x0) * k / 10; ben.x += nx - it.x; it.x = nx; await wait(45); } await setPose('stand'); return `Pulled the ${it.name} this way.`; });
K('drag (it|that|this|the \\w+( \\w+)?)?', async c => { const it = needIt(c); if (it.on !== 'floor') { await fetch(it); await putDownHere(); } await goTo(it.x, 10); await setPose('pull', 300); const tx = here ?? it.x + (ben.x < it.x ? -160 : 160); const x0 = it.x; for (let k = 1; k <= 14; k++) { const nx = x0 + (tx - x0) * k / 14; ben.x += nx - it.x; it.x = nx; await wait(50); } await setPose('stand'); return `Dragged the ${it.name}.`; });
K('slide (it|that|this|the \\w+( \\w+)?)? ?(over )?(to the )?(left|right|here|over here|across)?', async c => { const it = needIt(c); if (it.on === 'hand') await putDownHere(); await goTo(it.x, 10); await setPose('reach', 260); const dir = /left/.test(c.t) ? -1 : /right/.test(c.t) ? 1 : (here != null ? Math.sign(here - it.x) : ben.face); const s = it.on === 'floor' ? null : SURF.find(q => q.id === it.on); const tx = here != null && /here/.test(c.t) ? here : it.x + dir * 70; const target = s ? Math.max(s.x0 + 10, Math.min(s.x1 - 10, tx)) : tx; const x0 = it.x; for (let k = 1; k <= 8; k++) { it.x = x0 + (target - x0) * k / 8; await wait(40); } await setPose('stand'); return `Slid the ${it.name} ${dir < 0 ? 'to the left' : 'to the right'}.`; });
K('move (it|that|this|the \\w+( \\w+)?) (over )?(here|there|over)?|move it', async c => { const it = needIt(c); await fetch(it); const t = here ?? ben.x + ben.face * 120; await walk(t); await putOn(it, surfAt(t)?.id || 'floor', t); return `Moved the ${it.name}.`; });
K('flip (it|that|this|the \\w+( \\w+)?)? ?(over|face down|face up)?|turn (it|that|this|the \\w+( \\w+)?) over|turn over (the|it)|(put|place|lay) (it|that|this|the \\w+) face (down|up)|turn (it|that|this|the \\w+) upside down|turn (it|that|this|the \\w+) (right side|the right way) up|face (down|up)', async c => { const it = needIt(c); await fetch(it); await play('flip', 600); if (/right (side|way) up|face up/.test(c.t)) it.flip = false; else if (/upside down|face down/.test(c.t)) it.flip = true; else it.flip = !it.flip; await holdPose(); if (/put|place|lay/.test(c.t)) await putDownHere(); return `${/upside/.test(c.t) ? 'Turned' : 'Flipped'} the ${it.name} ${it.flip ? (/face/.test(c.t) ? 'face down' : 'over') : (/face/.test(c.t) ? 'face up' : 'the right way up')}.`; });
K('turn (it|that|this|the \\w+( \\w+)?) sideways', async c => { const it = needIt(c); await fetch(it); await play('flip', 500); it.side = !it.side; await holdPose(); return `Turned the ${it.name} sideways.`; });
K('rotate|spin (it|that|this|the \\w+)|^spin|twist (it|that|this|the \\w+)?|turn (it|that|this|the \\w+( \\w+)?) around|turn it to(ward)?s? me', async c => { const it = needIt(c); await fetch(it); for (let k = 0; k < 24; k++) { it.spinA = k / 24 * Math.PI * (/spin/.test(c.t) ? 6 : 2); await wait(30); } it.spinA = 0; if (/me/.test(c.t)) { await offer(it); return `Turned the ${it.name} around toward you.`; } return /spin/.test(c.t) ? `Spun the ${it.name}! Wheee.` : /twist/.test(c.t) ? `Twisted the ${it.name} to the ${/right/.test(c.t) ? 'right' : 'left'}.` : `Rotated the ${it.name}.`; });
K('shake (it|that|this|the \\w+( \\w+)?)?( well| up)?|give it a (good )?shake', async c => { if (/head/.test(c.t)) { await play('shake', 1400); return 'No, no!'; } const it = needIt(c); await fetch(it); await setPose('twoHands', 250); await play('shakeIt', 1200); await holdPose(); if (it.type === 'present' && it.wrapped) return 'Shake shake... something soft is inside!'; if (it.type === 'pkg' && !it.open) return 'Rattle rattle! Something is in there.'; if (it.type === 'salt') return 'A little salt sprinkled out.'; return `Gave the ${it.name} a good shake.`; });
K('flip through (the )?pages|look through (the )?book|read( the book)?|open the book', async () => { const b = get('book'); await fetch(b); b.open = true; await setPose('twoHands', 260); for (let k = 0; k < 4; k++) { pop(ben.x + 24, FL - 110, 'flip', '#fff'); await wait(350); } await holdPose(); const L = ['Once upon a time, a boy named Ben lived in a big house...', 'Chapter two: the egg that wanted to fly.', 'The end! What a great story.']; const line = L[b.page++ % L.length]; return `“${line}”`; });
K('close the book', async () => { const b = get('book'); b.open = false; return 'Book closed.'; });
K('roll (it|that|this|the ball)( over)?( this way| here| to me| that way)?|roll it', async c => { const it = theIt(c, ['ball', 'apple', 'pen']) || get('ball'); if (it.on === 'hand') await putDownHere(); if (it.on !== 'floor') { await fetch(it); await putOn(it, 'floor', ben.x + ben.face * 30); } await goTo(it.x, 10); await setPose('bend', 260); const tx = /this way|here|to me/.test(c.t) ? (here ?? cam.x + VW / 2) : it.x + ben.face * 200; const x0 = it.x; for (let k = 1; k <= 16; k++) { it.x = x0 + (tx - x0) * k / 16; it.spin = (it.spin || 0) + .5; await wait(35); } await setPose('stand'); return `Rolled the ${it.name} ${/this way|here|me/.test(c.t) ? 'this way' : 'across the floor'}.`; });
K('fold (the )?paper( in half)?|fold (it|this|that)( up| in half)?|fold it', async c => { const p = theIt(c, ['paper', 'towel', 'clothes']) || get('paper'); if (p.type === 'clothes') { await fetch(p); p.folded = true; await putBack(p); return 'Folded the clothes.'; } if (p.type !== 'paper') { await fetch(p); await play('flip', 700); await holdPose(); return `Folded the ${p.name}.`; } if (p.form === 'torn') fail('It is torn into pieces — I can’t fold it.'); await fetch(p); await play('flip', 700); p.form = 'folded'; await holdPose(); return /half/.test(c.t) ? 'Folded the paper in half.' : 'Folded it up.'; });
K('unfold( it| the paper)?|open (it|the paper) out|flatten (it|the paper)', async c => { const p = theIt(c, ['paper']) || get('paper'); if (p.form !== 'folded') return 'Unfolded it nice and flat!'; await fetch(p); await play('flip', 600); p.form = 'flat'; await holdPose(); return 'Unfolded it.'; });
K('(?<!un)wrap (it|the \\w+)? ?(up|in paper)?|(?<!un)wrap it up|gift wrap', async c => { const pr = get('present'); await fetch(pr); await setPose('twoHands', 260); await play('tie', 1200); pr.wrapped = true; await holdPose(); return 'Wrapped it up with a bow!'; });
K('unwrap|open (the |your )?(present|gift)', async () => { const pr = get('present'); await fetch(pr); await setPose('twoHands', 260); await play('flip', 1000); pr.wrapped = false; fx('spark', ben.x + 20, FL - 100, 6); await holdPose(); return 'A teddy bear! I love it!'; });
K('tear (the )?(package|parcel|box) open|open (the )?(package|parcel|box)|tear it open|rip (it|the package) open', async () => { const k = get('pkg'); await fetch(k); await setPose('twoHands', 260); pop(ben.x + 20, FL - 100, 'Rrrip!', '#fff'); await play('shakeIt', 600); k.open = true; await holdPose(); return 'Tore the package open. It is a new pair of socks!'; });
K('rip (it|the paper|that)? ?(apart|up|in half)|tear (it|the paper|that)? ?(up|apart|in half)|tear the paper|rip the paper', async c => { const p = theIt(c, ['paper']) || get('paper'); await fetch(p); pop(ben.x + 20, FL - 100, 'Rrrip!', '#fff'); await play('shakeIt', 500); p.form = 'torn'; await holdPose(); return 'Ripped it apart!'; });
K('break (it|the chocolate|the bar|that)? ?(apart|into pieces|in half|off a piece)|break the chocolate|share the chocolate', async () => { const ch = get('choc'); if (!ch) fail('The chocolate is all gone.'); await fetch(ch); pop(ben.x + 20, FL - 100, 'snap!', '#fff'); await play('shakeIt', 400); ch.pieces = true; await holdPose(); return 'Snap! Broke it into pieces.'; });
K('shuffle (the )?cards|shuffle (them|it)|mix up the cards', async () => { const cd = get('cards'); await fetch(cd); cd.fan = true; await setPose('twoHands', 260); for (let k = 0; k < 4; k++) { pop(ben.x + 22, FL - 100, 'shff', '#fff'); await wait(300); } cd.fan = false; cd.shuffled = true; await holdPose(); return 'Shuffled the cards!'; });
K('rearrange|arrange (them|the things)|switch them around|swap them', async () => { const on = items_().filter(i => i.on === 'ctable'); if (on.length < 2) fail('There is not much on the table to rearrange.'); await walk(930); ben.face = 1; await setPose('reach', 260); const xs = on.map(i => i.x).sort(() => Math.random() - .5); on.forEach((i, k) => i.x = xs[k]); await play('flip', 700); await setPose('stand'); return 'Rearranged the things on the coffee table.'; });
K('open (it|that|this)( up)?( and take a look)?|open it up', async c => { const it = theIt(c); if (!it) fail('Open what?'); if (it.type === 'present') return SK.find(s => s[0].source.startsWith('unwrap'))[1](c); if (it.type === 'pkg') return SK.find(s => s[0].source.startsWith('tear \\(the'))[1](c); if (it.type === 'book') return SK.find(s => s[0].source.startsWith('flip through'))[1](c); if (it.type === 'paper') { it.form = 'flat'; return 'Opened it out flat.'; } fail(`The ${it.name} doesn't open.`); });
K('close (it|that|this)( up)?', async c => { const it = theIt(c); if (it && it.type === 'book') { it.open = false; return 'Closed the book.'; } if (it && it.type === 'pkg') { it.open = false; return 'Closed the package.'; } fail("I'm not sure what to close."); });
K('look (at|for) (the |my )?|where is|find (the |my )?|check (it )?out', async c => { const it = theIt(c); if (!it) fail('What should I look for?'); await goTo(xOf(it), 10); await setPose('reach', 300); pop(xOf(it), FL - 90, '!', '#ffd166'); await wait(500); await setPose('stand'); return `There's the ${it.name}!`; });
K('turn (it|that|this) (on|off)|switch (it|that|this) (on|off)', async c => { const it = theIt(c); const on = /on$/.test(c.t); if (it && it.type === 'lamp') return SK.find(s => s[0].source.startsWith(on ? 'turn \\(the \\)\\?lamp on' : 'turn \\(the \\)\\?lamp off'))[1](c); return switchLight(on); });
K('use up', async () => { const p = get('paper'); if (p) { await fetch(p); p.form = 'torn'; } return 'Used up all the paper!'; });

/* ============================== FREE PLAY — no rules, anything goes ============================== */
function tw(obj, key, to, ms) { return new Promise(res => { const from = obj[key] || 0, t0 = now(); const st = () => { if (stopFlag) { obj[key] = to; res(); return; } const k = Math.min(1, (now() - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; obj[key] = from + (to - from) * e; if (k < 1) requestAnimationFrame(st); else res(); }; st(); }); }
const FIXT = [
  ['fridge|refrigerator', 2010, 200], ['wardrobe|closet|cupboard', 2890, 210], ['tv|television|telly', 1180, 150], ['coffee table|table|desk', 930, 42], ['kitchen counter|counter', 1600, 92], ['stove|cooker|oven|hob', 1865, 92],
  ['bed', 2580, 52], ['sofa|couch', 730, 40], ['outdoor bin|mailbox|postbox', 305, 110], ['bin|trash can|dustbin|garbage can', 2130, 68], ['shoe rack', 560, 30], ['sink|basin', 3215, 86], ['bedside table|nightstand', 2380, 56],
  ['plant|tree|flower', 1320, 92], ['window', null, 240], ['front door|door', 445, 190], ['shower|bathtub|bath', 3470, 0], ['roof|ceiling|sky|moon', null, 330], ['floor|ground', null, 0], ['carpet|rug', 930, 0], ['mirror', 3215, 210],
  ['kitchen', 1850, 0], ['bedroom', 2650, 0], ['bathroom', 3300, 0], ['living room', 900, 0], ['porch|garden|outside|yard', 220, 0]
];
function fixIn(t) { for (const [re, x, h] of FIXT) { const m = new RegExp('\\b(' + re + ')\\b').exec(t); if (m) return { name: m[1], x: typeof x === 'function' ? x() : x ?? (/window/.test(re) ? winX(winRoom()) : ben.x), h, at: m.index }; } return null; }
const FIXNAMES = FIXT.map(f => f[0]).join('|');
const HUES = { red: 140, orange: 170, yellow: 0, green: 70, blue: 190, purple: 240, pink: 300, rainbow: 0, gold: 10, silver: 0 };
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
function gerund(v) { if (/ie$/.test(v)) return v.slice(0, -2) + 'ying'; if (/[^aeiou]e$/.test(v) && v !== 'be') return v.slice(0, -1) + 'ing'; if (/^[^aeiou]*[aeiou][bdgmnprt]$/.test(v) && v.length <= 4) return v + v.slice(-1) + 'ing'; return v + 'ing'; }
function hashOf(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }
async function climbOn(fx) {
  await getUp(); if (fx.x != null) await walk(fx.x);
  if (!fx.h) return;
  await setPose('crouch', 160); ben.on = 'fix'; ben.baseH = 0; const t0 = now();
  await new Promise(res => { const st = () => { const k = Math.min(1, (now() - t0) / 520); ben.baseH = fx.h * k + Math.sin(k * Math.PI) * 50; if (k < 1 && !stopFlag) requestAnimationFrame(st); else { ben.baseH = fx.h; res(); } }; st(); });
  await setPose('stand', 200);
}
async function hop(n = 3, hgt = 50) { for (let i = 0; i < n; i++) { await tw(ben, 'flyH', hgt, 180); await tw(ben, 'flyH', 0, 180); } }
async function notes(n = 6, sym = '♪') { for (let i = 0; i < n; i++) { pop(ben.x + (Math.random() - .5) * 40, FL - benBase() - 110, sym, '#ffd166'); await wait(260); } }
function confetti(n = 30) { const C = ['#ef6f6c', '#ffd166', '#5fb3e6', '#2a9d8f', '#c3a6ff']; for (let i = 0; i < n; i++) parts.push({ x: ben.x + (Math.random() - .5) * 60, y: FL - benBase() - 120, vx: (Math.random() - .5) * 260, vy: -120 - Math.random() * 160, life: 1.6, dot: C[i % 5], g: 1 }); }
let shakeUntil = 0;
// ---- the move library: every verb becomes body language ----
const MOVES = [
  ['sit|perch', async () => { await setPose('sit', 380); return 'sitting'; }],
  ['lie|lay|rest', async () => { await setPose('lieUp', 420); return 'lying down'; }],
  ['sleep|nap|snooze|dream', async () => { await setPose('sleep', 420); ben.sleep = true; return 'sleeping'; }],
  ['stand|wait|stay', async () => { await setPose('straight', 300); return 'standing'; }],
  ['dance|party|boogie|groove|disco|wiggle|shake', async () => { await play('dance', 2400); confetti(12); return 'dancing'; }],
  ['sing|rap|hum|whistle|perform', async () => { await setPose('raise', 300, { mouth: 'open' }); await notes(7); return 'singing'; }],
  ['play|guitar|drum|piano|music', async () => { await setPose('twoHands', 300); ben.ov = 'scrub'; await notes(6); ben.ov = null; return 'playing music'; }],
  ['jump|bounce|hop|leap|skip', async () => { await hop(3, 60); return 'jumping'; }],
  ['fly|float|hover|soar|flap', async () => { await tw(ben, 'flyH', 180, 700); ben.ov = 'wave'; await walk(ben.x + ben.face * 260); ben.ov = null; await tw(ben, 'flyH', 0, 600); return 'flying'; }],
  ['swim|dive|paddle|splash', async () => { await setPose('lieDown', 300); ben.flyH = 14; for (let i = 0; i < 6; i++) { fx('bubble', ben.x, FL - 30, 3); fx('water', ben.x, FL - 40, 2); ben.x += ben.face * 30; await play('scrub', 260); } ben.flyH = 0; return 'swimming'; }],
  ['run|sprint|race|rush|zoom|chase', async () => { await walk(ben.x + ben.face * 400, { run: true }); return 'running'; }],
  ['walk|stroll|march|wander|go', async () => { await walk(ben.x + ben.face * 220); return 'walking'; }],
  ['crawl|creep|slither', async () => { await setPose('kneel', 300, { torso: 60, aF: [90, 0], aB: [80, 0] }); for (let i = 0; i < 6; i++) { ben.x += ben.face * 18; await wait(180); } return 'crawling'; }],
  ['sneak|tiptoe|spy', async () => { await walk(ben.x + ben.face * 200, { tiptoe: true }); return 'sneaking'; }],
  ['moonwalk|slide', async () => { await walk(ben.x - ben.face * 220, { back: true }); return 'moonwalking'; }],
  ['spin|twirl|turn|rotate|whirl', async () => { for (let k = 0; k <= 36; k++) { ben.spinX = Math.cos(k / 36 * Math.PI * 6); await wait(28); } ben.spinX = 1; return 'spinning'; }],
  ['cartwheel|flip|backflip|somersault|tumble', async () => { const up = tw(ben, 'flyH', 70, 300); await Promise.all([up, tw(ben, 'extraRot', -360, 650)]); ben.extraRot = 0; await tw(ben, 'flyH', 0, 220); return 'flipping'; }],
  ['headstand|handstand|upside', async () => { await setPose('armsUp', 300); await tw(ben, 'extraRot', 180, 400); ben.flyH = 60; await play('wobble', 1400); ben.flyH = 0; await tw(ben, 'extraRot', 0, 300); return 'doing a handstand'; }],
  ['laugh|giggle|chuckle|smile|grin', async () => { await play('laugh', 1500); return 'laughing'; }],
  ['cry|sob|weep|sad', async () => { await setPose('handFace', 300, { mouth: 'O' }); for (let i = 0; i < 8; i++) { fx('water', ben.x + 12, FL - benBase() - 100, 1); await wait(160); } return 'crying'; }],
  ['scream|shout|yell|roar|howl|bark|meow', async c => { await setPose('cheer', 260, { mouth: 'O' }); const w = (c.t.match(/roar|bark|meow|howl/) || [])[0]; pop(ben.x, FL - benBase() - 130, w === 'roar' ? 'ROAR!' : w === 'bark' ? 'WOOF!' : w === 'meow' ? 'MEOW!' : w === 'howl' ? 'AWOOO!' : 'AAAAH!', '#ef6f6c'); shakeUntil = now() + 500; await wait(800); return 'shouting'; }],
  ['clap|applaud', async () => { await setPose('twoHands', 200, { aF: [70, 60], aB: [64, 60] }); for (let i = 0; i < 5; i++) { pop(ben.x + 20, FL - benBase() - 90, 'clap', '#fff'); await play('rub', 200); } return 'clapping'; }],
  ['cheer|celebrate|win|hooray|yay', async () => { await play('fist', 1200); confetti(30); return 'celebrating'; }],
  ['karate|kungfu|ninja|martial arts', async () => { await setPose('push', 200); for (let i = 0; i < 4; i++) { await setPose(i % 2 ? 'push' : 'offer', 120); pop(ben.x + ben.face * 30, FL - benBase() - 90, i % 2 ? 'Hi-yah!' : 'Pow!', '#ffd166'); } await setPose('stand', 200); return 'doing karate'; }],
  ['hug|cuddle|love|kiss|snuggle|fall for', async () => { await setPose('twoHands', 300, { aF: [80, 90], aB: [74, 90] }); fx('heart', ben.x + 20, FL - benBase() - 90, 6); await wait(900); return 'hugging'; }],
  ['think|wonder|imagine|plan|ponder', async () => { await setPose('handFace', 300); pop(ben.x + 20, FL - benBase() - 130, '?', '#ffd166'); await wait(900); return 'thinking'; }],
  ['eat|munch|chomp|bite|chew|lick|taste|nibble', async () => { await setPose('handMouth', 260); for (let i = 0; i < 3; i++) { pop(ben.x + 18, FL - benBase() - 110, 'CHOMP', '#ffd166'); fx('crumb', ben.x + 16, FL - benBase() - 100, 4); await play('chew', 300); } return 'eating'; }],
  ['drink|sip|slurp|gulp', async () => { await setPose('handMouth', 260); pop(ben.x + 18, FL - benBase() - 110, 'slurp', '#9fe3d6'); await wait(800); return 'drinking'; }],
  ['wash|clean|scrub|wipe|polish|brush', async () => { await setPose('sinkBend', 300); for (let i = 0; i < 4; i++) { fx('bubble', ben.x + 20, FL - benBase() - 60, 3); await play('scrub', 300); } return 'cleaning'; }],
  ['cook|bake|fry|boil|stir|mix', async () => { await setPose('chef', 300); for (let i = 0; i < 3; i++) { fx('steam', ben.x + 20, FL - benBase() - 100, 2); await play('stir', 400); } return 'cooking'; }],
  ['paint|draw|colou?r|decorate|write', async () => { await setPose('reach', 300); const C = ['#ef6f6c', '#ffd166', '#5fb3e6', '#7bd389', '#c3a6ff']; for (let i = 0; i < 10; i++) { parts.push({ x: ben.x + ben.face * 30 + (Math.random() - .5) * 30, y: FL - benBase() - 70 + (Math.random() - .5) * 30, vx: 0, vy: 0, life: 2.2, dot: C[i % 5] }); await wait(90); } return 'painting'; }],
  ['magic|abracadabra|spell|wish|poof|zap', async () => { await setPose('cheer', 260); fx('spark', ben.x + 20, FL - benBase() - 110, 14); await wait(700); return 'doing magic'; }],
  ['boom|firework|confetti|blow', async () => { shakeUntil = now() + 700; pop(ben.x, FL - benBase() - 120, 'BOOM!', '#ef6f6c'); confetti(40); await setPose('cheer', 200, { mouth: 'O' }); await wait(800); return 'going BOOM'; }],
  ['hide|duck|cover', async () => { await setPose('crouch', 300); ben.alpha = .4; ben.hidden = true; await wait(900); return 'hiding'; }],
  ['yoga|meditate|breathe|om|zen', async () => { await setPose('cross', 400, { eyes: 'closed' }); await tw(ben, 'flyH', 30, 600); pop(ben.x, FL - 160, 'ommm', '#c3a6ff'); await wait(900); await tw(ben, 'flyH', 0, 500); return 'meditating'; }],
  ['wave|greet|hello|hi|bye|goodbye', async () => { await play('wave', 1300); return 'waving'; }],
  ['sneeze|achoo', async () => { await play('sneeze', 1300); pop(ben.x + 20, FL - benBase() - 120, 'ACHOO!', '#fff'); return 'sneezing'; }],
  ['burp|hiccup|cough', async c => { const w = /hiccup/.test(c.t) ? 'hic!' : /cough/.test(c.t) ? 'cough!' : 'BURP!'; for (let i = 0; i < 3; i++) { pop(ben.x + 20, FL - benBase() - 120, w, '#fff'); await play('cough', 300); } return 'burping'; }],
  ['exercise|workout|train|stretch|push up|sit up|jog', async () => { await play('jacks', 2200); return 'working out'; }],
  ['juggle', async () => { await setPose('twoHands', 300); ben.juggle = now(); await wait(2400); ben.juggle = 0; return 'juggling'; }],
  ['pray|bow|kneel', async () => { await setPose('kneel', 400, { torso: 30, head: 20 }); await wait(900); return 'bowing'; }],
  ['shiver|freeze|shake', async () => { await play('shiver', 1400); pop(ben.x, FL - benBase() - 120, 'brrr', '#9fe3d6'); return 'shivering'; }],
  ['grow|bigger|giant|huge|tall', async () => { await tw(ben, 'scale', 1.7, 700); return 'growing'; }],
  ['shrink|smaller|tiny|small|little|mini', async () => { await tw(ben, 'scale', .55, 700); return 'shrinking'; }],
  ['vanish|disappear|invisible', async () => { await tw(ben, 'alpha', .1, 600); return 'vanishing'; }],
  ['appear|visible|come back|normal|yourself|reset', async () => { ben.costume = null; ben.mood = null; ben.hue = 0; ben.extraRot = 0; await Promise.all([tw(ben, 'alpha', 1, 400), tw(ben, 'scale', 1, 400)]); return 'back to normal'; }]
];
const IMP = async c => improv(c); IMP.improv = true;
const MOVE_RE = MOVES.map(([k, f]) => [new RegExp('\\b(' + k + ')(s|es|ed|d|ing)?\\b'), f]);
async function doVerb(verb, c) {
  for (const [re, f] of MOVE_RE) if (re.test(verb)) return f(c);
  const pick = MOVES[hashOf(verb) % MOVES.length][1]; return pick(c);
}
// spawn any noun as a prop so even made-up things can be used
function propFor(word) {
  if (!word) return null; word = word.replace(/^(a|an|the|some|my|your|his|her|big|small|little)\s+/, '').trim(); if (!word || word.length > 22) return null;
  let p = items_().find(i => i.type === 'prop' && i.label === word); if (p) return p;
  const props = items_().filter(i => i.type === 'prop'); if (props.length >= 6) props[0].gone = true;
  p = { id: 'prop' + (++propN), type: 'prop', name: word, label: word, w: 34, x: ben.x + ben.face * 50, on: 'floor', home: { x: ben.x + ben.face * 50, on: 'floor' }, color: `hsl(${hashOf(word) % 360},70%,60%)`, extra: true };
  items.push(p); fx('spark', p.x, FL - 30, 8); return p;
}
let propN = 0;
ITEM_TYPES.prop = ['thing', [], 34];
D.prop = (i, x, y) => { ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 9 : 17, a = -Math.PI / 2 + k * Math.PI / 5; ctx.lineTo(x + Math.cos(a) * r, y - 18 + Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = i.color; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); circ(x - 4, y - 20, 1.8, INK); circ(x + 4, y - 20, 1.8, INK); ctx.font = `700 12px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(i.label, x, y + 12); };
// do anything with any object
const PLACE_V = /^(put|place|set|stick|drop|hang|balance|leave|stuff|shove|toss|throw|chuck|fling|kick|launch|send)$/;
async function itemTo(it, fxT, prep, verb) {
  await fetch(it);
  const throwIt = /toss|throw|chuck|fling|kick|launch|send/.test(verb);
  const tx = fxT.x ?? ben.x + ben.face * 120, ty = prep === 'under' ? 0 : /in|inside|into/.test(prep) ? fxT.h * .5 : fxT.h;
  if (throwIt) {
    await setPose('offer', 200); ben.hold = null; it.on = 'free'; const x0 = ben.x + ben.face * 20, y0 = benBase() + 80, t0 = now(), ms = 900;
    await new Promise(res => { const st = () => { const k = Math.min(1, (now() - t0) / ms); it.x = x0 + (tx - x0) * k; it.fy = y0 + (ty - y0) * k + Math.sin(k * Math.PI) * 160; it.spinA = k * 12; if (k < 1 && !stopFlag) requestAnimationFrame(st); else res(); }; st(); });
    it.spinA = 0; it.x = tx; it.fy = ty; pop(tx, FL - ty - 30, 'Whee!', '#ffd166'); await setPose('stand', 200);
  } else {
    if (fxT.x != null) await walk(tx + (ben.x < tx ? -26 : 26)); await setPose(ty > 120 ? 'reachUp' : ty < 25 ? 'bend' : 'reach', 280);
    if (ty > 150) await tw(ben, 'flyH', ty - 120, 250);
    it.on = 'free'; it.x = tx + (Math.random() - .5) * 16; it.fy = ty; ben.hold = null; await tw(ben, 'flyH', 0, 200); await setPose('stand', 200);
  }
  return `${cap1(gerund(verb))} the ${it.name} ${prep} the ${fxT.name}!`.replace(/^(Throwing|Tossing|Kicking|Chucking|Flinging) the (\w+( \w+)?) on/, '$1 the $2 onto').replace('ontoto', 'onto');
}
async function improv(c) {
  let t0 = c.t.replace(/^(i|you|he|she|they|we|it|someone|everyone|everybody|ben|the \w+|a \w+|my \w+|his \w+|her \w+|our \w+) (?=\w+ed\b|blew|broke|fell|ran|went|came|ate|took|got|gave|made|sat|stood|flew|swam|sang|threw|caught|found|left|lost|won|wore|woke|drove|rode|wrote|drew|fought|grew|kept|hung|shook|split|stuck|swung|spun|dug|hid|bit|slid|sprang|began|became|knocked|passed|picked|turned|showed|pulled|pushed)/, '');
  const PAST = { blew: 'blow', broke: 'break', fell: 'fall', ran: 'run', went: 'go', came: 'come', ate: 'eat', took: 'take', got: 'get', gave: 'give', made: 'make', sat: 'sit', stood: 'stand', flew: 'fly', swam: 'swim', sang: 'sing', threw: 'throw', caught: 'catch', found: 'find', left: 'leave', lost: 'lose', won: 'win', wore: 'wear', woke: 'wake', drove: 'drive', rode: 'ride', wrote: 'write', drew: 'draw', fought: 'fight', grew: 'grow', kept: 'keep', hung: 'hang', shook: 'shake', swung: 'swing', spun: 'spin', dug: 'dig', hid: 'hide', bit: 'bite', slid: 'slide', began: 'begin', became: 'become' };
  t0 = t0.replace(/^(\w+)/, w => PAST[w] || (/[^e]ed$/.test(w) && w.length > 4 ? w.replace(/(\w)\1ed$/, '$1').replace(/ied$/, 'y').replace(/ed$/, '') : w));
  c = { ...c, t: t0 };
  if (CARRY_RE.test(t0)) { const r = await carryTo(c); if (r) return r; }
  { const cm = t0.match(/\b(?:turn into|become|pretend to be|pretend you are|dress up as|dress up like|dress as|act like|you are|\w+ like) (?:a |an |the )?([a-z ]+)$/); if (cm && costumeOf(cm[1])) return improvCostume(cm[1], c); }
  { const am = t0.match(/\b(elephants?|giraffes?|lions?|monkeys?|penguins?)\b/); if (am && !/\b(like|become|turn into|pretend|dress)\b/.test(t0)) { const w0 = t0.split(' '); const v = w0[0] === 'take' ? 'photo' : w0[0] === 'say' ? 'say hi' : w0.slice(0, 2).join(' ').replace(/ (the|a|an|with|to|at|on)$/, ''); return zooAct(v, am[1]); } }
  const t = t0, words = t.split(' ');
  let verb = words[0] || 'dance', doNoun = null; if (/^(lets|let|go|please|can|try)$/.test(verb) && words[1]) verb = words[1];
  { const dm = t.match(/^(do|make|have|give|perform|try|show me) (a |an |the |some |your |me a )?([a-z]+)/); if (dm && !/^(it|that|this)$/.test(dm[3])) { verb = dm[3]; doNoun = dm[3]; } }
  const fxT = fixIn(t), it = c.it;
  const prepM = /\b(on top of|onto|on|into|inside|in|under|underneath|behind|next to|near|beside|by|to|at|around|over)\b/.exec(t), prep = prepM ? prepM[1] : null;
  // object to the head
  if (/\b(on|onto) (your|his|my) head\b|^wear\b/.test(t)) { const x = it || propFor((t.match(/(?:wear|put|place|balance) (?:a |an |the |your )?([a-z ]+?)(?: on| onto|$)/) || [])[1]); if (x && (x.wear || /sneakers|boots|coat|jacket|balloon/.test(x.name))) return wearIt(x); if (x) { await fetch(x); x.on = 'head'; ben.hold = null; await setPose('handHead', 260); await setPose('stand', 200); return `Look, a ${x.name} on my head!`; } }
  // eating anything at all
  if (/^(eat|bite|chomp|munch|lick|swallow)\b/.test(verb) && (it || fxT)) {
    if (it) { await fetch(it); await doVerb('eat', c); it.gone = true; ben.hold = null; return `Mmm... I ate the ${it.name}!`; }
    await walk(fxT.x ?? ben.x); await doVerb('eat', c); shakeUntil = now() + 400; return `CHOMP! I took a bite of the ${fxT.name}. Crunchy!`;
  }
  // ride things
  if (/^ride\b/.test(verb)) {
    const mount = it || propFor((t.match(/ride (?:on )?(?:a |an |the )?([a-z ]+)/) || [])[1]);
    if (mount) { await getUp(); await walk(mount.x); mount.on = 'floor'; ben.on = 'fix'; ben.baseH = 26; await setPose('sit', 300); for (let k = 0; k < 24; k++) { const dx = ben.face * 14; ben.x += dx; mount.x += dx; ben.baseH = 26 + Math.abs(Math.sin(k * .7)) * 10; await wait(45); } return `Yee-haw! Riding the ${mount.name}!`; }
  }
  // put / throw an object somewhere
  if (PLACE_V.test(verb) && fxT && (it || propFor((t.match(new RegExp(verb + ' (?:a |an |the |your |my )?([a-z ]+?) (?:on|onto|in|into|inside|under|at|to|over|behind)')) || [])[1]))) {
    const x = it || items_().find(i => i.type === 'prop' && t.includes(i.label)); return itemTo(x, fxT, prep || 'on', verb);
  }
  // verbs that work on a thing (it or made-up)
  if (!fxT && !it && /^(hug|kiss|pet|feed|tickle|find|bring|carry|hold|throw|kick|catch|build|make|paint|draw|lift|push|pull|wash|cook|fix|play with|talk to|sing to|dance with|chase|smell|hit|squeeze|ride)\b/.test(t)) {
    const m = t.match(/^\w+(?: with| to| up| out)? (?:a |an |the |some |my |your )?([a-z ]+)$/); const p = m && propFor(m[1]);
    if (p) { c.it = p; return improvWith(p, verb, c); }
  }
  if (it && !fxT) return improvWith(it, verb, c);
  // a place in the house
  if (fxT) {
    if (/^(go|walk|run|fly|teleport|swim|crawl|sneak|jump|hop|zoom|skip|dance|moonwalk|travel)$/.test(verb) && (prep === 'to' || prep === 'into' || prep === 'in' || !prep || prep === 'at' || prep === 'over')) {
      if (/teleport/.test(verb)) { await tw(ben, 'alpha', 0, 300); await getUp(); ben.x = fxT.x ?? ben.x; fx('spark', ben.x, FL - 60, 12); await tw(ben, 'alpha', 1, 300); return `Zap! Teleported to the ${fxT.name}!`; }
      if (/fly/.test(verb)) { await getUp(); await tw(ben, 'flyH', 200, 500); ben.ov = 'wave'; await walk(fxT.x ?? ben.x); ben.ov = null; await tw(ben, 'flyH', fxT.h || 0, 500); if (fxT.h) { ben.on = 'fix'; ben.baseH = fxT.h; ben.flyH = 0; } return `Flew to the ${fxT.name}!`; }
      if (/swim/.test(verb)) { await setPose('lieDown', 300); ben.flyH = 14; const tx = fxT.x ?? ben.x; while (Math.abs(ben.x - tx) > 20 && !stopFlag) { ben.x += Math.sign(tx - ben.x) * 22; fx('bubble', ben.x, FL - 30, 2); await play('scrub', 120); } ben.flyH = 0; await setPose('stand', 300); return `Swam all the way to the ${fxT.name}!`; }
      if (fxT.x != null) await walk(fxT.x, { run: /run|zoom/.test(verb), tiptoe: /sneak/.test(verb), back: /moonwalk/.test(verb) });
      if (/jump|hop|dance|skip/.test(verb)) await doVerb(verb, c);
      return `${cap1(gerund(verb))} to the ${fxT.name}!`;
    }
    if (/^(on top of|onto|on)$/.test(prep || '') || /^(climb|stand|perch|get up)/.test(t)) { await climbOn(fxT); if (!/^(climb|stand|get|jump|hop|step)$/.test(verb)) await doVerb(verb, c); else if (/jump|hop/.test(verb)) await hop(3, 40); return `${cap1(gerund(verb))} on the ${fxT.name}!`; }
    if (/in|inside|into/.test(prep || '')) { await getUp(); if (fxT.x != null) await walk(fxT.x); ben.on = 'fix'; ben.baseH = Math.max(0, fxT.h * .35); ben.alpha = .75; await doVerb(verb, c); return `${cap1(gerund(verb))} in the ${fxT.name}!`; }
    if (/under|underneath/.test(prep || '')) { await getUp(); if (fxT.x != null) await walk(fxT.x); await setPose('crouch', 300); ben.alpha = .5; ben.hidden = true; await doVerb(verb, c); return `${cap1(gerund(verb))} under the ${fxT.name}!`; }
    await getUp(); if (fxT.x != null) await walk(fxT.x + 40); const r = await doVerb(verb, c); if (/^(push|pull|lift|move|carry|shake|kick|hit)$/.test(verb)) { await setPose('push', 200); shakeUntil = now() + 700; pop(fxT.x ?? ben.x, FL - 150, 'Hnnng!', '#ffd166'); await wait(700); }
    return `${cap1(gerund(verb))} ${prep ? prep + ' ' : 'at '}the ${fxT.name}!`;
  }
  // colours and transformations of Ben himself
  const col = t.match(/\b(red|orange|yellow|green|blue|purple|pink|rainbow|gold|silver)\b/);
  if (col && /\b(turn|become|paint|go|change|colou?r|dye)\b/.test(t)) { ben.hue = HUES[col[1]] || 1; if (col[1] === 'rainbow') { for (let k = 0; k < 30; k++) { ben.hue = k * 12; await wait(50); } } fx('spark', ben.x, FL - 80, 10); return `Ta-da! I'm ${col[1]} now!`; }
  const into = t.match(/\b(?:turn into|become|pretend to be|pretend you are|dress up as|dress up like|dress as|be|act like|you are|\w+ like) (?:a |an |the )?([a-z ]+)$/);
  if (into) { const w = into[1]; const cs = costumeOf(w); if (cs) return improvCostume(w, c); if (false) { fx('spark', ben.x, FL - benBase() - 80, 14); ben.costume = cs; ben.alpha = cs === 'ghost' ? .6 : 1; await wait(200); const mv = { lion: 'roar', dino: 'roar', elephant: 'roar', cat: 'meow', dog: 'bark', monkey: 'jump', bunny: 'hop', bird: 'fly', angel: 'fly', hero: 'fly', astro: 'float', ghost: 'scream', wizard: 'magic', king: 'wave', ninja: 'karate', robot: 'dance', chef: 'cook', pirate: 'cheer', clown: 'juggle', bear: 'hug', penguin: 'walk', cowboy: 'ride', devil: 'laugh', unicorn: 'dance' }[cs] || 'dance'; await doVerb(mv, { ...c, t: mv }); return cs === 'ghost' ? 'Boooo! I\'m a ghost!' : `Look! I'm ${/^[aeiou]/.test(w) ? 'an' : 'a'} ${w}!`; } const r = await doVerb(w, c); pop(ben.x, FL - benBase() - 140, `I'm a ${w}!`, '#ffd166'); return `Look! I'm ${/^[aeiou]/.test(w) ? 'an' : 'a'} ${w}!`; }
  const rest = doNoun ? '' : words.slice(1).join(' '); const tail = rest && rest.length < 34 ? ' ' + rest : '';
  const kn = MOVE_RE.find(([re]) => re.test(verb));
  if (kn) { await kn[1](c); return doNoun ? `${cap1(doNoun)} time!` : `${cap1(gerund(verb))}${tail}!`; }
  const any = MOVE_RE.find(([re]) => re.test(t));
  if (any) { const d = await any[1](c); return `${cap1(d)}!`; }
  await doVerb(verb, c); return `${cap1(gerund(verb.replace(/[^a-z]/g, '')) || 'doing it')}${tail}! Like this?`;
}
async function improvCostume(w, c) { const cs = costumeOf(w); fx('spark', ben.x, FL - benBase() - 80, 14); ben.costume = cs; ben.alpha = cs === 'ghost' ? .6 : 1; await wait(150); const mv = { lion: 'roar', dino: 'roar', elephant: 'roar', cat: 'meow', dog: 'bark', monkey: 'jump', bunny: 'hop', bird: 'fly', angel: 'fly', hero: 'fly', astro: 'float', ghost: 'scream', wizard: 'magic', king: 'wave', ninja: 'karate', robot: 'dance', chef: 'cook', pirate: 'cheer', clown: 'juggle', bear: 'hug', penguin: 'walk', cowboy: 'ride', devil: 'laugh', unicorn: 'dance' }[cs] || 'dance'; await doVerb(mv, { ...c, t: mv }); return cs === 'ghost' ? "Boooo! I'm a ghost!" : `Look! I'm ${/^[aeiou]/.test(w) ? 'an' : 'a'} ${w.trim()}!`; }
async function improvWith(it, verb, c) {
  if (/^(throw|toss|chuck|fling|kick|launch)$/.test(verb)) return itemTo(it, { name: 'room', x: ben.x + ben.face * 260, h: 0 }, 'across', verb);
  await fetch(it);
  if (/^(hug|kiss|love|cuddle|pet|tickle|squeeze)$/.test(verb)) { await setPose('twoHands', 300, { aF: [80, 90], aB: [74, 90] }); fx('heart', ben.x + 20, FL - benBase() - 100, 6); await wait(900); await holdPose(); return `Aww, I ${verb === 'love' ? 'love' : verb} the ${it.name}!`; }
  if (/^(break|smash|crush|squash|stomp)$/.test(verb)) { await setPose('lift', 260); shakeUntil = now() + 500; pop(ben.x, FL - 140, 'CRASH!', '#ef6f6c'); confetti(14); it.gone = true; ben.hold = null; await setPose('stand', 200); return `CRASH! The ${it.name} broke into a million pieces!`; }
  if (/^(paint|colou?r|draw on|decorate)$/.test(verb)) { it.tint = `hsl(${Math.random() * 360 | 0},80%,60%)`; it.color = it.tint; await doVerb('paint', c); await holdPose(); return `Painted the ${it.name} a new colour!`; }
  if (/^(talk to|sing to|play with|dance with)/.test(c.t)) { await doVerb(c.t.split(' ')[0], c); await holdPose(); return `${cap1(gerund(c.t.split(' ')[0]))} with the ${it.name}!`; }
  if (/^(spin|twirl|rotate)$/.test(verb)) { for (let k = 0; k < 24; k++) { it.spinA = k / 24 * Math.PI * 6; await wait(30); } it.spinA = 0; return `Spun the ${it.name}!`; }
  if (/^(grow|enlarge|blow up|inflate)$/.test(verb)) { it.big = 1.8; pop(ben.x, FL - 150, 'BIG!', '#ffd166'); return `The ${it.name} is huge now!`; }
  if (/^(shrink)$/.test(verb)) { it.big = .5; return `The ${it.name} is tiny now!`; }
  const r = await doVerb(verb, c); await holdPose();
  return `${cap1(gerund(verb))} the ${it.name}!`;
}
// the free-play rules compete with the everyday skills: when a sentence names a place or a strange verb, they win
K(`^(?!turn |switch |open |close |shut |lock |unlock |plug |unplug |wipe |water |make |change |sweep |mop |vacuum |take out |hang )\\w+(?: \\w+){0,3} (on top of|onto|on|into|inside|in|under|underneath|behind|next to|near|beside|by|to|at|over) (the |your |my |a )?(${FIXNAMES})\\b.*`, IMP);
K('^(fly|float|swim|dive|teleport|moonwalk|cartwheel|backflip|somersault|headstand|handstand|juggle|vanish|disappear|grow|shrink|ride|burp|hiccup|roar|bark|meow|howl|scream|yell|shout|sing|rap|hum|whistle|meditate|yoga|karate|ninja|giggle|cry|sob|celebrate)\\b.*', IMP);
K('dress (up )?(as|like) (a |an )?\\w+|(roar|walk|move|talk|sound|look) like (a |an )?\\w+', IMP);
K('\\b(turn|become|go|paint yourself|dye)\\b.*\\b(red|orange|yellow|green|blue|purple|pink|rainbow|gold|silver)\\b|turn into|pretend to be|act like|become (a|an)|be invisible|invisible|back to normal|normal size', IMP);
K('^(eat|bite|chomp|lick) (the |a |an |your )?(?!apple|chocolate|bar|it$)\\w+', IMP);
K('^(?!.*\\b(elephants?|giraffes?|lions?|monkeys?|penguins?)\\b)(hug|kiss|pet|feed|tickle|paint|kick|throw|toss|chuck|fling|wear|balance) (the |a |an |your |my )?\\w+', IMP);
K('on (your|his|my) head', IMP);
K('^(spin|turn|twirl|whirl) (around|round)( and around)?$|^(spin|twirl)$', async c => { await doVerb('spin', c); return 'Wheee! Spinning around!'; });

const TEMPO = .6;
/* ============================== TOWN: out the front door — bus stop, clothes shop, supermarket, school, zoo ============================== */
const XMIN = -4800;
const PL = { stop: [-700, 0], shop: [-1600, -700], market: [-2600, -1600], school: [-3500, -2600], zoo: [-4800, -3500] };
const at = (p, lx) => PL[p][0] + lx;
const POLES = { stop: at('stop', 610), shop: at('shop', 840), market: at('market', 960), school: at('school', 860), zoo: at('zoo', 1250) };
const TOWN = { stop: POLES.stop, bench: [at('stop', 400), at('stop', 530)], hats: [at('shop', 90), at('shop', 290)], rail: [at('shop', 330), at('shop', 500)], mirror: at('shop', 690), fitting: at('shop', 790), stable: [at('shop', 540), at('shop', 660)],
  checkout: [at('market', 820), at('market', 940)], board: [at('school', 150), at('school', 410)], bell: at('school', 60), tdesk: at('school', 490), desks: [at('school', 600), at('school', 700), at('school', 800)], booth: at('zoo', 110), register2: at('shop', 600) };
const ZHOME = { elephant: at('zoo', 330), giraffe: at('zoo', 560), lion: at('zoo', 790), monkey: at('zoo', 1000), penguin: at('zoo', 1170) };
const ZOO = {}; for (const k in ZHOME) ZOO[k] = { x: ZHOME[k], r: 0, k: '', follow: false };
const SHIRTS = { red: '#e74c3c', blue: '#3b82c4', green: '#2fa36b', yellow: '#f2c230', pink: '#f28cb1', purple: '#8e5cc8', orange: '#f08a24', black: '#333333', white: '#f4f4f4' };
let SOFT = false; function emo(e, x, y, size) { drawGlyph(e, x, y, size, SOFT); }
/* ---- emoji items: any number of everyday things ---- */
ITEM_TYPES.emo = ['thing', [], 24];
D.emo = (i, x, y) => { const s = i.size || 24; if (i.cut) { emo(i.e, x - s * .3, y, s * .55); emo(i.e, x + s * .3, y, s * .55); emo(i.e, x, y - s * .3, s * .5); return; } emo(i.e, x, y, s); if (i.label2) { ctx.font = `700 10px ${FONT}`; ctx.fillStyle = INK; ctx.fillText(i.label2, x, y + 11); } };
function mkEmo(id, e, name, aliases, x, on, size = 24, extra = {}) { const al = [name, ...aliases.split(',').map(s => s.trim()).filter(Boolean)]; return { id, type: 'emo', e, name, aliases: al, w: size, size, x, on, home: { x, on }, ...extra }; }
// lay a row of emoji things evenly along a span
function row(prefix, x0, x1, on, list, size) { const n = list.length, out = []; list.forEach(([e, name, al, ex], k) => out.push(mkEmo(prefix + '_' + name.replace(/\W+/g, ''), e, name, al || '', Math.round(x0 + (x1 - x0) * (k + .5) / n), on, size, ex || {}))); return out; }
const HEAD = { wear: [0, -6, .95], slot: 'head' }, FACE = { wear: [7, 7, .62], slot: 'face' }, NECK = { wear: [0, 33, .85], slot: 'neck' };
const TOWN_ITEMS = () => [
  // ---- porch ----
  ...row('po', 20, 100, 'floor', [['🚲', 'bicycle', 'bike', {}], ['🛹', 'skateboard', 'board']], 34),
  ...row('po', 200, 280, 'floor', [['🪴', 'flower pot', 'flowers,pot plant'], ['🧤', 'garden gloves', 'gloves']], 26),
  ...row('po', 330, 410, 'floor', [['🐕', 'dog', 'puppy,doggy'], ['🦴', 'bone', 'dog bone']], 28),
  // ---- living room ----
  ...row('lv', 640, 830, 'lshelf', [['🧸', 'teddy bear', 'teddy,bear'], ['📷', 'camera', ''], ['🕯️', 'candle', ''], ['🎲', 'dice', 'die'], ['🧩', 'puzzle', 'jigsaw'], ['🪀', 'yo-yo', 'yoyo']], 22),
  mkEmo('lv_phone', '📱', 'phone', 'mobile,cell phone,smartphone,telephone', 790, 'sofa', 20), mkEmo('lv_gamepad', '🎮', 'game controller', 'controller,gamepad,video game,games', 1220, 'tv', 20), mkEmo('lv_guitar', '🎸', 'guitar', '', 1270, 'floor', 36), mkEmo('lv_cat', '🐈', 'cat', 'kitty,kitten', 1060, 'floor', 30),
  // ---- kitchen ----
  ...row('kt', 1460, 1570, 'kshelf1', [['🫖', 'teapot', 'tea pot,tea'], ['🍯', 'honey', 'jar of honey'], ['🍶', 'fish sauce', 'sauce,soy sauce']], 22),
  ...row('kt', 1680, 1790, 'kshelf2', [['🥣', 'bowl', ''], ['🍽️', 'plate', 'dish'], ['🍚', 'rice', 'bowl of rice']], 22),
  mkEmo('kt_fork', '🍴', 'fork', 'cutlery', 1556, 'counter', 18), mkEmo('kt_chop', '🥢', 'chopsticks', '', 1600, 'counter', 18), mkEmo('kt_cupcake', '🧁', 'cupcake', 'cake,muffin', 1955, 'floor', 1), mkEmo('kt_blender', '🫙', 'blender', 'mixer,jar', 1790, 'counter', 20),
  mkEmo('kt_pepper', '🌶️', 'chili pepper', 'chili,pepper,chilli', 1760, 'kshelf2b', 18),
  // ---- bedroom ----
  ...row('bd', 2460, 2720, 'bshelfw', [['📕', 'diary', 'red book'], ['🎧', 'headphones', 'earphones'], ['💻', 'laptop', 'computer'], ['🪁', 'kite', ''], ['👓', 'glasses', 'reading glasses,specs']], 22),
  mkEmo('bd_clock', '⏰', 'alarm clock', 'clock,alarm', 2402, 'stand', 18), mkEmo('bd_slippers', '🩴', 'slippers', 'flip flops,sandals', 2440, 'floor', 22), mkEmo('bd_socks', '🧦', 'socks', 'sock', 2760, 'floor', 22), mkEmo('bd_bag', '🎒', 'schoolbag', 'school bag,backpack,bag', 2790, 'floor', 26), mkEmo('bd_piano', '🎹', 'keyboard', 'piano', 2700, 'bed', 26),
  // ---- bathroom ----
  ...row('ba', 3300, 3380, 'bashelf', [['🧴', 'shampoo', 'lotion,bottle'], ['🦆', 'rubber duck', 'duck,duckie'], ['🧽', 'sponge', '']], 18),
  mkEmo('ba_tp', '🧻', 'toilet paper', 'toilet roll,tissue paper', 3330, 'floor', 22), mkEmo('ba_razor', '🪒', 'razor', 'shaver', 3283, 'bsink', 16), mkEmo('ba_basket', '🧺', 'laundry basket', 'basket of clothes,laundry', 3360, 'floor', 30), mkEmo('ba_bubbles', '🫧', 'bubble bath', 'bubbles', 3110, 'floor', 22),
  // ---- bus stop ----
  ...row('st', at('stop', 110), at('stop', 230), 'news', [['📰', 'newspaper', 'paper,news'], ['📖', 'magazine', 'comic'], ['🗺️', 'map', 'city map'], ['🍬', 'candy', 'sweets,gum']], 20),
  ...row('st', at('stop', 410), at('stop', 520), 'bench', [['☂️', 'umbrella', ''], ['☕', 'coffee', 'cup of coffee'], ['🥪', 'sandwich', '']], 22),
  ...row('st', at('stop', 250), at('stop', 330), 'vend', [['🥤', 'soda', 'cola,coke,soft drink'], ['💧', 'water bottle', 'bottle of water,water']], 20),
  ...row('st', at('stop', 20), at('stop', 100), 'floor', [['🧳', 'suitcase', 'luggage'], ['🐦', 'pigeon', 'bird']], 26),
  mkEmo('st_ticket', '🎫', 'bus ticket', 'ticket', at('stop', 560), 'floor', 18), mkEmo('st_cone', '🚧', 'road sign', 'sign,barrier', at('stop', 660), 'floor', 26), mkEmo('st_flowers', '💐', 'bunch of flowers', 'bouquet', at('stop', 360), 'floor', 24),
  // ---- clothes shop ----
  ...row('sh', at('shop', 100), at('shop', 280), 'hats', [['🧢', 'cap', 'baseball cap', HEAD], ['👑', 'crown', '', HEAD], ['🎩', 'top hat', '', HEAD], ['🤠', 'cowboy hat', 'hat', HEAD], ['👒', 'sun hat', 'straw hat', HEAD], ['🎀', 'bow', 'ribbon', HEAD]], 24),
  ...row('sh', at('shop', 100), at('shop', 280), 'hats2', [['👗', 'dress', ''], ['👖', 'jeans', 'trousers,pants'], ['👔', 'tie', 'necktie'], ['🩳', 'shorts', ''], ['👘', 'kimono', 'robe']], 24),
  ...row('sh', at('shop', 545), at('shop', 655), 'stable', [['🕶️', 'sunglasses', 'shades', FACE], ['🧣', 'scarf', '', NECK], ['⌚', 'watch', 'wristwatch'], ['💍', 'ring', 'diamond ring']], 20),
  ...row('sh', at('shop', 545), at('shop', 655), 'stable2', [['👟', 'sneakers', 'trainers,running shoes'], ['🧦', 'striped socks', 'socks'], ['👜', 'handbag', 'purse'], ['🧤', 'gloves', 'mittens']], 20),
  mkEmo('sh_boots', '👢', 'boots', 'boot', at('shop', 300), 'floor', 26), mkEmo('sh_coat', '🧥', 'winter coat', 'jacket', at('shop', 520), 'floor', 30), mkEmo('sh_money', '💵', 'money', 'cash,dollars,banknotes', TOWN.register2 + 20, 'scounter', 18),
  // ---- supermarket ----
  ...row('mk', at('market', 60), at('market', 260), 'fruit', [['🍌', 'banana', 'bananas'], ['🍉', 'watermelon', 'melon'], ['🍏', 'green apple', 'apple'], ['🍊', 'orange', 'oranges'], ['🍇', 'grapes', ''], ['🍍', 'pineapple', ''], ['🍓', 'strawberry', 'strawberries'], ['🥭', 'mango', ''], ['🥥', 'coconut', '']], 22),
  ...row('mk', at('market', 290), at('market', 400), 'veg', [['🥕', 'carrot', 'carrots'], ['🥦', 'broccoli', ''], ['🍅', 'tomato', 'tomatoes'], ['🌽', 'corn', 'sweetcorn']], 22),
  ...row('mk', at('market', 450), at('market', 570), 'mshelf', [['🥛', 'milk', 'carton of milk,bottle of milk'], ['🧀', 'cheese', ''], ['🧈', 'butter', '']], 22),
  ...row('mk', at('market', 450), at('market', 570), 'mshelf2', [['🍦', 'ice cream', 'icecream'], ['🥚', 'carton of eggs', 'eggs']], 22),
  ...row('mk', at('market', 630), at('market', 750), 'bshelf', [['🍞', 'bread', 'loaf,loaf of bread'], ['🥐', 'croissant', ''], ['🍪', 'cookies', 'cookie,biscuits']], 22),
  ...row('mk', at('market', 630), at('market', 750), 'bshelf2', [['🥫', 'soup can', 'can of soup,tin'], ['🍫', 'chocolate', 'chocolate bar'], ['🥨', 'pretzel', 'snack,chips']], 22),
  mkItem('cart', 'cart', at('market', 785), 'floor'), mkEmo('mk_basket', '🧺', 'basket', 'shopping basket', at('market', 420), 'floor', 26),
  mkEmo('mk_money', '💵', 'cash', 'money,dollars', TOWN.checkout[0] + 84, 'checkout', 18), mkEmo('mk_bag', '🛍️', 'shopping bag', 'bag', TOWN.checkout[0] + 30, 'checkout', 22),
  // ---- school ----
  ...row('sc', at('school', 445), at('school', 535), 'tdesk', [['🖍️', 'chalk', 'crayon,crayons'], ['📗', 'textbook', 'schoolbook'], ['🍎', 'red apple', 'teacher apple'], ['🌍', 'globe', 'world']], 18),
  ...row('sc', at('school', 20), at('school', 120), 'bookcase', [['📘', 'dictionary', ''], ['🔬', 'microscope', ''], ['🎺', 'trumpet', '']], 22),
  ...row('sc', at('school', 20), at('school', 120), 'bookcase2', [['🥁', 'drum', ''], ['⚽', 'football', 'soccer ball'], ['🏀', 'basketball', '']], 22),
  ...row('sc', at('school', 575), at('school', 825), 'sdesk', [['📓', 'notebook', 'exercise book'], ['✏️', 'pencil', ''], ['📏', 'ruler', ''], ['✂️', 'scissors', ''], ['🧮', 'abacus', ''], ['🎨', 'paints', 'paint,palette']], 18),
  mkEmo('sc_bag', '🎒', 'backpack', 'rucksack', at('school', 640), 'floor', 26), mkEmo('sc_trophy', '🏆', 'trophy', 'cup,prize', at('school', 470), 'floor', 24),
  // ---- zoo ----
  ...row('zo', at('zoo', 60), at('zoo', 160), 'booth', [['🥜', 'peanuts', 'nuts,animal food,zoo food'], ['🎈', 'balloon', ''], ['🎟️', 'zoo ticket', 'ticket']], 20),
  ...row('zo', at('zoo', 60), at('zoo', 160), 'booth2', [['🍿', 'popcorn', ''], ['📸', 'zoo camera', 'camera'], ['🍦', 'ice cream cone', 'ice cream']], 20),
  mkEmo('zo_hay', '🌾', 'hay', 'grass,straw', at('zoo', 230), 'floor', 26), mkEmo('zo_leaves', '🌿', 'leaves', 'leaf,branch', at('zoo', 470), 'floor', 26), mkEmo('zo_meat', '🍖', 'meat', 'steak', at('zoo', 700), 'floor', 24), mkEmo('zo_bananas', '🍌', 'bunch of bananas', 'bananas', at('zoo', 920), 'floor', 24), mkEmo('zo_fish', '🐟', 'fish', 'fishes', at('zoo', 1100), 'floor', 22),
  mkEmo('zo_bucket', '🪣', 'bucket', 'pail,bucket of water', at('zoo', 200), 'floor', 24, { water: true }), mkEmo('zo_turtle', '🐢', 'turtle', 'tortoise', at('zoo', 650), 'floor', 24), mkEmo('zo_rabbit', '🐇', 'rabbit', 'bunny', at('zoo', 880), 'floor', 24), mkEmo('zo_parrot', '🦜', 'parrot', '', at('zoo', 1290), 'floor', 24), mkEmo('zo_duck', '🦆', 'duck', 'ducky', at('zoo', 1220), 'floor', 22)
];
// extra shelves and surfaces
const SHELVES = [['lshelf', 630, 840, 170], ['kshelf1', 1455, 1575, 170], ['kshelf2', 1675, 1795, 170], ['bshelfw', 2450, 2730, 180], ['bashelf', 3295, 3385, 150]];
for (const [id, x0, x1, top] of SHELVES) SURF.push({ id, x0, x1, top });
SURF.push({ id: 'kshelf2b', x0: 1740, x1: 1780, top: 92 });
SURF.push({ id: 'news', x0: at('stop', 100), x1: at('stop', 240), top: 70 }, { id: 'bench', x0: TOWN.bench[0], x1: TOWN.bench[1], top: 40 }, { id: 'vend', x0: at('stop', 245), x1: at('stop', 335), top: 104 },
  { id: 'hats', x0: TOWN.hats[0], x1: TOWN.hats[1], top: 110 }, { id: 'hats2', x0: TOWN.hats[0], x1: TOWN.hats[1], top: 170 }, { id: 'stable', x0: TOWN.stable[0], x1: TOWN.stable[1], top: 70 }, { id: 'stable2', x0: TOWN.stable[0], x1: TOWN.stable[1], top: 30 }, { id: 'scounter', x0: TOWN.register2 - 40, x1: TOWN.register2 + 60, top: 80 },
  { id: 'fruit', x0: at('market', 50), x1: at('market', 270), top: 70 }, { id: 'veg', x0: at('market', 285), x1: at('market', 405), top: 50 }, { id: 'mshelf', x0: at('market', 445), x1: at('market', 575), top: 94 }, { id: 'mshelf2', x0: at('market', 445), x1: at('market', 575), top: 160 },
  { id: 'bshelf', x0: at('market', 625), x1: at('market', 755), top: 80 }, { id: 'bshelf2', x0: at('market', 625), x1: at('market', 755), top: 160 }, { id: 'checkout', x0: TOWN.checkout[0], x1: TOWN.checkout[1], top: 70 },
  { id: 'tdesk', x0: at('school', 440), x1: at('school', 540), top: 62 }, { id: 'bookcase', x0: at('school', 15), x1: at('school', 125), top: 90 }, { id: 'bookcase2', x0: at('school', 15), x1: at('school', 125), top: 170 }, { id: 'sdesk', x0: at('school', 570), x1: at('school', 830), top: 50 },
  { id: 'booth', x0: at('zoo', 55), x1: at('zoo', 165), top: 82 }, { id: 'booth2', x0: at('zoo', 55), x1: at('zoo', 165), top: 30 });
/* ---- drawing ---- */
function sign(x, y, txt, bg, fg = '#fff') { ctx.font = `800 22px ${FONT}`; const w = ctx.measureText(txt).width + 34; rr(x - w / 2, y, w, 38, 10, bg, INK, 2); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(txt, x, y + 27); }
function shelf(x0, x1, top) { rr(x0, FL - top, x1 - x0, 7, 2, '#a7774a', INK, 1.2); ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x0 + 8, FL - top + 7, 4, 10); ctx.fillRect(x1 - 12, FL - top + 7, 4, 10); }
function busPole(x) { ctx.fillStyle = '#555'; ctx.fillRect(x - 2, FL - 200, 5, 200); circ(x, FL - 212, 18, '#e74c3c'); circ(x, FL - 212, 13, '#fff'); ctx.font = `800 11px ${FONT}`; ctx.fillStyle = '#e74c3c'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('BUS', x, FL - 208); }
function drawShelves() { for (const [, x0, x1, top] of SHELVES) shelf(x0, x1, top); }
function drawTown(t) {
  const [Z0] = PL.zoo, [S0, S1] = PL.stop;
  // sky for outdoor bits, road along the whole street
  for (const [a, b] of [PL.stop, PL.zoo]) { ctx.fillStyle = '#a9d8ef'; ctx.fillRect(a, 0, b - a, FL); ell(a + 160, 90, 46, 15, '#fff'); ell(a + 200, 84, 30, 12, '#fff'); ell(b - 180, 120, 40, 13, '#fff'); }
  ctx.fillStyle = '#9aa3ab'; ctx.fillRect(S0, FL, S1 - S0, 40); ctx.fillStyle = '#5f676e'; ctx.fillRect(Z0, FL + 40, -Z0 + 430, H - FL - 40);
  ctx.fillStyle = '#fff'; for (let x = Z0 + 20; x < 430; x += 80) ctx.fillRect(x, FL + 70, 40, 5);
  ctx.fillStyle = '#7ec06a'; ctx.fillRect(Z0, FL, 1300, 40);
  const shops = [['shop', '#fbe3ec', '#e98bb0', 'CLOTHES SHOP'], ['market', '#e8f4e0', '#4caf6e', 'SUPERMARKET'], ['school', '#fff1c9', '#e0a020', 'SCHOOL']];
  for (const [p, wall, c, name] of shops) { const [a, b] = PL[p];
    ctx.fillStyle = wall; ctx.fillRect(a, 0, b - a, FL); ctx.fillStyle = 'rgba(0,0,0,.035)'; for (let x = a; x < b; x += 40) ctx.fillRect(x, 0, 20, FL);
    ctx.fillStyle = '#e9e4da'; ctx.fillRect(a, FL, b - a, 40); ctx.strokeStyle = 'rgba(0,0,0,.08)'; ctx.lineWidth = 2; for (let x = a; x < b; x += 40) { ctx.beginPath(); ctx.moveTo(x, FL); ctx.lineTo(x, FL + 40); ctx.stroke(); }
    ctx.fillStyle = c; ctx.fillRect(a, 0, b - a, 26); for (let x = a; x < b; x += 40) { ctx.fillStyle = ((x - a) / 40) % 2 ? c : '#fff'; ctx.beginPath(); ctx.moveTo(x, 26); ctx.lineTo(x + 40, 26); ctx.lineTo(x + 20, 44); ctx.fill(); }
    sign((a + b) / 2, 56, name, c); ctx.fillStyle = '#8a6a50'; ctx.fillRect(a - 6, 0, 12, FL); }
  for (const k in POLES) busPole(POLES[k]);
  // ---- bus stop ----
  { const o = PL.stop[0]; ctx.save(); ctx.translate(o, 0);
    rr(370, FL - 200, 190, 14, 4, '#3b82c4', INK, 2); ctx.fillStyle = '#555'; ctx.fillRect(378, FL - 186, 6, 186); ctx.fillRect(546, FL - 186, 6, 186); ctx.fillStyle = 'rgba(200,235,255,.45)'; ctx.fillRect(384, FL - 186, 162, 120);
    rr(400, FL - 40, 130, 8, 3, '#b07a4a', INK, 1.5); ctx.fillStyle = '#6e4426'; ctx.fillRect(406, FL - 32, 5, 32); ctx.fillRect(520, FL - 32, 5, 32);
    rr(410, FL - 170, 110, 62, 4, '#fffaf0', INK, 1.5); ctx.font = `700 11px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ['Route 7 · every 20 min', 'Stop · Shop · Market', 'School · Zoo', ':00  :20  :40'].forEach((s, k) => ctx.fillText(s, 465, FL - 154 + k * 13));
    rr(100, FL - 70, 140, 70, 4, '#2f6db0', INK, 2); rr(96, FL - 100, 148, 22, 4, '#e74c3c', INK, 2); ctx.font = `800 12px ${FONT}`; ctx.fillStyle = '#fff'; ctx.fillText('NEWS', 170, FL - 84);
    rr(245, FL - 104, 90, 104, 6, '#c0392b', INK, 2); rr(255, FL - 96, 70, 40, 3, '#cfeaf7', INK, 1); ctx.fillStyle = '#fff'; ctx.font = `800 10px ${FONT}`; ctx.fillText('DRINKS', 290, FL - 40); rr(300, FL - 30, 24, 10, 2, '#333');
    ctx.restore(); }
  // ---- clothes shop ----
  { const o = PL.shop[0]; ctx.save(); ctx.translate(o, 0);
    shelf(90, 290, 110); shelf(90, 290, 170); ctx.fillStyle = '#8a6a50'; ctx.fillRect(98, FL - 170, 6, 170); ctx.fillRect(276, FL - 170, 6, 170);
    ctx.fillStyle = '#777'; ctx.fillRect(330, FL - 190, 170, 5); ctx.fillRect(334, FL - 190, 4, 190); ctx.fillRect(492, FL - 190, 4, 190);
    Object.entries(SHIRTS).forEach(([n, c], k) => { const x = 346 + k * 17.5; ctx.strokeStyle = '#555'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, FL - 184, 4, Math.PI, 0); ctx.stroke(); rr(x - 8, FL - 180, 16, 40, 3, c, INK, 1); });
    rr(540, FL - 70, 120, 10, 3, '#c49a6c', INK, 1.5); shelf(540, 660, 30); ctx.fillStyle = '#8a6a50'; ctx.fillRect(548, FL - 60, 6, 60); ctx.fillRect(646, FL - 60, 6, 60);
    rr(560, FL - 80, 100, 80, 6, 'rgba(0,0,0,0)'); rr(TOWN.register2 - o - 40, FL - 80, 100, 80, 6, '#e98bb0', INK, 2); ctx.fillStyle = '#333'; ctx.fillRect(TOWN.register2 - o + 30, FL - 104, 26, 24); if (S.drawer > now() && Math.abs(ben.x - TOWN.register2) < 300) rr(TOWN.register2 - o + 24, FL - 84, 38, 8, 2, '#ffd166', INK, 1);
    rr(686, FL - 230, 50, 160, 20, '#d8eef7', '#c49a6c', 5); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(696, FL - 200); ctx.lineTo(710, FL - 214); ctx.stroke();
    ctx.fillStyle = '#777'; ctx.fillRect(750, FL - 260, 100, 5); ctx.fillStyle = S.fitting ? '#b0487a' : '#d66a9a'; ctx.fillRect(752, FL - 255, S.fitting ? 96 : 30, 240); ctx.font = `700 12px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText('FITTING ROOM', 800, FL - 266);
    ctx.restore(); }
  // ---- supermarket ----
  { const o = PL.market[0]; ctx.save(); ctx.translate(o, 0);
    rr(50, FL - 70, 220, 70, 6, '#c49a6c', INK, 2); ctx.fillStyle = '#a7774a'; for (let x = 60; x < 270; x += 30) ctx.fillRect(x, FL - 60, 3, 56);
    rr(285, FL - 50, 120, 50, 6, '#8a6a50', INK, 2);
    rr(440, FL - 230, 140, 230, 8, '#dff3fb', INK, 2); ctx.fillStyle = '#9fd3e8'; ctx.fillRect(446, FL - 160, 128, 4); ctx.fillRect(446, FL - 94, 128, 4); ctx.font = `800 12px ${FONT}`; ctx.fillStyle = '#3b82c4'; ctx.textAlign = 'center'; ctx.fillText('DAIRY · FROZEN', 510, FL - 210);
    shelf(625, 755, 80); shelf(625, 755, 160); ctx.fillStyle = '#8a6a50'; ctx.fillRect(625, FL - 160, 6, 160); ctx.fillRect(749, FL - 160, 6, 160);
    rr(820, FL - 70, 120, 70, 6, '#4caf6e', INK, 2); ctx.fillStyle = '#333'; ctx.fillRect(890, FL - 100, 30, 30); ctx.fillStyle = S.beep > now() ? '#7bd389' : '#9fe3d6'; ctx.fillRect(894, FL - 96, 22, 10); ctx.fillStyle = '#222'; ctx.fillRect(830, FL - 72, 50, 4);
    if (S.drawer > now() && Math.abs(ben.x - TOWN.checkout[0]) < 300) rr(884, FL - 74, 42, 8, 2, '#ffd166', INK, 1);
    ctx.restore(); }
  // ---- school ----
  { const o = PL.school[0]; ctx.save(); ctx.translate(o, 0);
    ctx.fillStyle = '#555'; ctx.fillRect(59, 26, 2, 60); ctx.save(); ctx.translate(60, 86); ctx.rotate(S.bellT > now() ? Math.sin(now() / 50) * .5 : 0); ctx.beginPath(); ctx.moveTo(-14, 26); ctx.quadraticCurveTo(-14, 0, 0, 0); ctx.quadraticCurveTo(14, 0, 14, 26); ctx.closePath(); ctx.fillStyle = '#e0a020'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); circ(0, 28, 4, INK); ctx.restore();
    shelf(15, 125, 90); shelf(15, 125, 170); ctx.fillStyle = '#8a6a50'; ctx.fillRect(15, FL - 170, 6, 170); ctx.fillRect(119, FL - 170, 6, 170);
    rr(150, FL - 290, 260, 150, 6, '#2f5d46', '#8a6a50', 8); ctx.fillStyle = '#fff'; ctx.fillRect(170, FL - 146, 30, 5);
    ctx.font = `600 18px ${FONT}`; ctx.fillStyle = '#f4f4f4'; ctx.textAlign = 'left'; const lines = (S.board || 'Hello, class!').match(/.{1,22}(\s|$)/g) || []; lines.slice(-5).forEach((l, k) => ctx.fillText(l.trim(), 168, FL - 258 + k * 24)); ctx.textAlign = 'center';
    circ(700, 110, 22, '#fff', INK); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); const hh = (S.min / 60) % 12, mm = S.min % 60; ctx.moveTo(700, 110); ctx.lineTo(700 + Math.sin(mm / 60 * 6.283) * 15, 110 - Math.cos(mm / 60 * 6.283) * 15); ctx.moveTo(700, 110); ctx.lineTo(700 + Math.sin(hh / 12 * 6.283) * 9, 110 - Math.cos(hh / 12 * 6.283) * 9); ctx.stroke();
    rr(440, FL - 62, 100, 10, 3, '#a7774a', INK, 1.5); ctx.fillStyle = '#8a6a50'; ctx.fillRect(446, FL - 52, 8, 52); ctx.fillRect(526, FL - 52, 8, 52);
    for (const d of [600, 700, 800]) { rr(d - 30, FL - 50, 60, 8, 3, '#d9a35b', INK, 1.5); ctx.fillStyle = '#8a6a50'; ctx.fillRect(d - 26, FL - 42, 5, 42); ctx.fillRect(d + 21, FL - 42, 5, 42); rr(d - 66, FL - 32, 28, 6, 2, '#3b82c4', INK, 1); ctx.fillStyle = '#3b82c4'; ctx.fillRect(d - 64, FL - 26, 4, 26); ctx.fillRect(d - 44, FL - 26, 4, 26); ctx.fillRect(d - 66, FL - 70, 5, 40); }
    ctx.restore(); }
  // ---- zoo ----
  { const o = PL.zoo[0]; ctx.save(); ctx.translate(o, 0);
    ctx.fillStyle = '#7a5a3a'; for (let x = 220; x < 1290; x += 24) ctx.fillRect(x, FL - 46, 6, 46); ctx.fillRect(220, FL - 40, 1070, 5); ctx.fillRect(220, FL - 18, 1070, 5);
    sign(700, 30, 'CITY ZOO', '#2a9d8f');
    rr(60, FL - 150, 100, 150, 6, '#f6d6a0', INK, 2); rr(54, FL - 166, 112, 22, 6, '#e74c3c', INK, 2); ctx.fillStyle = '#5a3f2a'; ctx.fillRect(76, FL - 130, 68, 44); ctx.font = `700 12px ${FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText('TICKETS', 110, FL - 150); rr(60, FL - 82, 100, 10, 3, '#c49a6c', INK, 1.5); shelf(60, 160, 30);
    ctx.fillStyle = '#8a5a2a'; ctx.fillRect(1030, FL - 260, 18, 260); ctx.fillRect(970, FL - 200, 70, 10); circ(1040, FL - 280, 60, '#4caf6e'); circ(990, FL - 250, 40, '#5cbf7a'); ell(1190, FL - 8, 70, 10, '#7cc6f2');
    ctx.restore(); }
}
function react(a, k, ms = 2200) { ZOO[a].r = now() + ms; ZOO[a].k = k; }
function drawAnimals(t) {
  const s = Math.sin(t * 2), act = a => ZOO[a].r > now() ? ZOO[a].k : '';
  for (const a in ZOO) { const z = ZOO[a]; if (ben.riding === a) z.x = ben.x; else if (z.follow) z.x += (ben.x - ben.face * 110 - z.x) * .08; }
  // elephant
  { const x = ZOO.elephant.x, k = act('elephant'), y = FL - 6; ell(x, y - 58, 54, 38, '#9aa3ad'); for (const lx of [-34, -12, 14, 34]) rr(x + lx - 8, y - 30, 16, 32 - (ZOO.elephant.follow && Math.sin(t * 10 + lx) > 0 ? 4 : 0), 5, '#8a929c'); circ(x + 48, y - 76, 26, '#9aa3ad'); ell(x + 30, y - 76 + Math.sin(t * 3) * 2, 14, 20, '#b8c0c9');
    ctx.strokeStyle = '#9aa3ad'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 66, y - 70); const up = k === 'spray' || k === 'happy'; ctx.quadraticCurveTo(x + 86, y - 50 + s * 4, x + 82 + (up ? 18 : 0), y - (up ? 104 : 24)); ctx.stroke(); circ(x + 56, y - 82, 3, INK);
    if (k === 'spray' && Math.random() < .6) parts.push({ x: x + 100, y: y - 110, vx: -120 - Math.random() * 60, vy: -60, life: 1, dot: '#7cc6f2', g: 1 }); if (k === 'eat' && Math.random() < .1) pop(x + 70, y - 110, 'munch', '#fff'); }
  // giraffe
  { const x = ZOO.giraffe.x, k = act('giraffe'), y = FL - 6, bend = k === 'lick' || k === 'eat' ? .5 : 0; ell(x, y - 80, 40, 24, '#f2c14e'); for (const lx of [-26, -10, 12, 28]) { ctx.fillStyle = '#e0ad3c'; ctx.fillRect(x + lx - 4, y - 66, 8, 66); }
    ctx.save(); ctx.translate(x + 28, y - 96); ctx.rotate(.25 + bend); rr(-9, -150, 18, 150, 8, '#f2c14e'); ell(8, -156, 20, 12, '#f2c14e'); circ(10, -162, 2.6, INK); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-4, -176, 3, 12); ctx.fillRect(2, -176, 3, 12); for (let q = 0; q < 5; q++) circ(0, -20 - q * 26, 5, '#b8792e'); if (k === 'lick') { ctx.fillStyle = '#8e5cc8'; ctx.fillRect(24, -154, 16, 4); } ctx.restore(); for (const [dx, dy] of [[-14, -86], [8, -76], [20, -90], [-24, -74]]) circ(x + dx, y + dy, 6, '#b8792e'); }
  // lion
  { const x = ZOO.lion.x, k = act('lion'), y = FL - 6; ell(x, y - 40, 46, 24, '#e0a84a'); for (const lx of [-30, -12, 14, 30]) rr(x + lx - 6, y - 26, 12, 26, 5, '#d0983a'); ctx.strokeStyle = '#d0983a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 44, y - 44); ctx.quadraticCurveTo(x - 70, y - 60 + s * 8, x - 66, y - 80); ctx.stroke(); circ(x - 66, y - 82, 6, '#8a4a1a');
    const hx = x + 44, hy = y - 64 - (k === 'roar' ? 8 : 0); circ(hx, hy, 30, '#a65a1e'); circ(hx + 4, hy, 20, '#f0b85a'); circ(hx + 12, hy - 6, 2.6, INK); if (k === 'roar') { circ(hx + 14, hy + 10, 8, '#8a2f3a'); if (Math.random() < .15) pop(hx + 30, hy - 40, 'ROAR!', '#ef6f6c'); } else { ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx + 12, hy + 8, 5, .2, 2.8); ctx.stroke(); } if (k === 'sleep' && Math.random() < .03) pop(hx, hy - 34, 'z', '#fff'); }
  // monkey
  { const atHome = Math.abs(ZOO.monkey.x - ZHOME.monkey) < 40, k = act('monkey'), y = FL - 6; const jump = k === 'jump' || k === 'happy' ? Math.abs(Math.sin(now() / 120)) * 40 : 0, my = (atHome ? y - 200 : y - 40) - jump, mx = ZOO.monkey.x - 12 + (k === 'swing' ? Math.sin(now() / 200) * 20 : 0);
    ell(mx, my + 26, 12, 16, '#9b6a3a'); circ(mx, my, 13, '#9b6a3a'); ell(mx + 3, my + 3, 8, 7, '#e8c49a'); circ(mx + 3, my - 1, 1.8, INK); circ(mx - 12, my - 2, 5, '#9b6a3a'); ctx.strokeStyle = '#9b6a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx - 8, my + 34); ctx.quadraticCurveTo(mx - 30, my + 50, mx - 24, my + 20); ctx.stroke(); ctx.beginPath(); ctx.moveTo(mx + 8, my + 20); ctx.lineTo(mx + 18, my + 6 - (k ? 16 : 0)); ctx.stroke();
    if (ZOO.monkey.hat) { const hi = get(ZOO.monkey.hat); if (hi) { ctx.save(); ctx.translate(mx, my - 10); D[hi.type](hi, 0, 0); ctx.restore(); } } }
  // penguins
  { const x = ZOO.penguin.x, k = act('penguin'), y = FL - 6; for (const [q, dx] of [[0, -16], [1, 22]]) { const w = k === 'waddle' || ZOO.penguin.follow ? Math.sin(now() / 90 + q) * .2 : 0; if (k === 'dive' && q === 0) { fx('water', x + dx, y - 10, 1); continue; } ctx.save(); ctx.translate(x + dx + (k === 'waddle' ? Math.sin(now() / 400) * 20 : 0), y - 4); ctx.rotate(w); ell(0, -22, 13, 22, '#222'); ell(3, -20, 8, 16, '#fff'); circ(0, -44, 10, '#222'); circ(4, -46, 1.8, '#fff'); ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(9, -44); ctx.lineTo(17, -42); ctx.lineTo(9, -40); ctx.fill(); ell(-4, 0, 6, 3, '#f08a24'); ell(6, 0, 6, 3, '#f08a24'); ctx.restore(); } }
}
function drawTownFront(t) {
  const b = S.bus; if (b.x < cam.x - 320 || b.x > cam.x + VW + 320) return; const x = b.x, y = FL + 58; ctx.save(); ctx.translate(x, 0); ctx.scale(b.dir || 1, 1);
  rr(-150, y - 150, 300, 130, 16, '#f2c230', INK, 2.5); ctx.fillStyle = '#333'; ctx.fillRect(-150, y - 60, 300, 8); for (let k = 0; k < 5; k++) rr(-136 + k * 52, y - 136, 42, 50, 5, '#cfeaf7', INK, 1.5);
  rr(112, y - 136, 30, 96, 4, b.open ? '#5f676e' : '#cfeaf7', INK, 1.5); ctx.save(); ctx.scale(b.dir || 1, 1); ctx.font = `800 16px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText('7  CITY BUS', -30 * (b.dir || 1), y - 30); ctx.restore();
  for (const wx of [-96, 86]) { circ(wx, y - 16, 20, '#333'); circ(wx, y - 16, 8, '#aaa'); }
  if (b.ben) { const wx = -32; circ(wx, y - 106, 12, '#f2c29b'); ctx.fillStyle = '#4a3326'; ctx.beginPath(); ctx.arc(wx, y - 108, 12.5, Math.PI, 0); ctx.fill(); circ(wx + 5, y - 106, 1.8, INK); ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(wx + 5, y - 101, 3, .2, 2.8); ctx.stroke(); }
  for (let k = 0; k < (b.riders || 0); k++) circ(-132 + 52 * ((k + 2) % 5) + 21, y - 104, 10, ['#f2c29b', '#8d5a3a', '#e0b080'][k % 3]);
  ctx.restore();
}
/* ---- game clock: 1 real second = 1 game minute; the bus comes every 20 minutes ---- */
function clockStr(m) { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = Math.floor(m % 60); return `${(h % 12) || 12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }
const nextBusIn = () => { const r = 20 - (Math.floor(S.min) % 20); return r === 20 && S.bus.x > PL.zoo[0] && S.bus.x < 0 ? 0 : r; };
let lastBusSlot = -1;
function tickClock(dt) {
  S.min += dt * (S.ff || 1);
  const slot = Math.floor(S.min / 20); if (slot !== lastBusSlot) { lastBusSlot = slot; if (!S.bus.busy) busVisit(); }
}
function drawHUD() {
  const a_ = clockStr(S.min), b_ = nextBusIn() ? `Next bus in ${nextBusIn()} min` : 'The bus is here'; ctx.font = `800 13px ${FONT}`; const wa = ctx.measureText(a_).width, wb = ctx.measureText(b_).width, w = wa + wb + 76;
  rr(9, 9, w, 29, 14.5, 'rgba(255,253,249,.94)', 'rgba(22,38,63,.14)', 1); drawGlyph('🕒', 25, 32, 18); drawGlyph('🚌', 48 + wa + 13, 32, 18); ctx.fillStyle = '#16263f'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(a_, 39, 28); ctx.fillText(b_, 48 + wa + 26, 28);
  if (S.skip > now()) { ctx.font = `800 26px ${FONT}`; ctx.textAlign = 'center'; const W2 = VW / 2; rr(W2 - 170, 60, 340, 44, 14, 'rgba(22,38,63,.92)'); ctx.fillStyle = '#ead7ad'; ctx.fillText(S.skipTxt || '', W2, 91); }
}
function nightAlpha() { const h = (S.min / 60) % 24; if (h >= 20 || h < 5) return .45; if (h >= 18) return (h - 18) / 2 * .45; if (h < 7) return (7 - h) / 2 * .45; return 0; }
async function fastForward(mins, label) { S.skipTxt = label || `${mins} minutes later…`; S.skip = now() + 99999; const ms = Math.min(3200, 500 + mins * 25); S.ff = mins / (ms / 1000); await wait(ms); S.ff = 1; S.skip = now() + 900; }
/* ---- looks: moods + costumes (unchanged) ---- */

// ---- character looks: moods + costumes ----
const MOODS = [
  ['yum', /\b(eat|bite|taste|drink|chew|munch|food|feed|yum|lick|sip|hungry|cook|fry)\b/], ['love', /\b(love|hug|kiss|cuddle|pet|heart|fell for|stroke|tickle)\b/], ['sad', /\b(cry|sad|sob|lonely|miss|lost|broke up|break up|passed away|weep|sorry)\b/],
  ['angry', /\b(angry|mad|fight|punch|kick|karate|furious|stomp|smash|break|ninja|box)\b/], ['shock', /\b(scream|wow|surprise|scared|freak|explode|boom|blew up|blow up|roar|ghost|boo|shout|yell)\b/],
  ['dizzy', /\b(spin|twirl|flip|cartwheel|roll|dizzy|somersault|backflip|turn around)\b/], ['cool', /\b(cool|show off|moonwalk|pose|sunglasses|shades|rap)\b/], ['sleepy', /\b(sleep|nap|tired|yawn|snooze|bed)\b/],
  ['sweat', /\b(run|exercise|work ?out|lift|push|sprint|jog|hot|hurry|race|chase|carry|clean|sweep|mop|vacuum)\b/], ['happy', /\b(laugh|smile|dance|party|celebrate|cheer|yay|sing|play|fun|happy|win|joke|ride|fly|swim|jump|magic|zoo|bus)\b/]
];
function moodFor(t) { for (const [m, re] of MOODS) if (re.test(t)) return m; return 'happy'; }
function setMood(m, ms = 6000) { if (m === 'proud') m = 'happy'; ben.mood = m; ben.moodT = now() + ms; }
const COSTUMES = { robot: 'robot', cat: 'cat', kitten: 'cat', dog: 'dog', puppy: 'dog', dinosaur: 'dino', dino: 'dino', 't rex': 'dino', dragon: 'dino', lion: 'lion', monkey: 'monkey', penguin: 'penguin', pirate: 'pirate', superhero: 'hero', 'super hero': 'hero', superman: 'hero', hero: 'hero', king: 'king', queen: 'king', prince: 'king', princess: 'king', wizard: 'wizard', witch: 'wizard', magician: 'wizard', chef: 'chef', cook: 'chef', astronaut: 'astro', spaceman: 'astro', ghost: 'ghost', bunny: 'bunny', rabbit: 'bunny', elephant: 'elephant', bear: 'bear', teddy: 'bear', ninja: 'ninja', cowboy: 'cowboy', clown: 'clown', bird: 'bird', chicken: 'bird', angel: 'angel', devil: 'devil', vampire: 'devil', unicorn: 'unicorn' };
function costumeOf(w) { w = (w || '').toLowerCase(); for (const k of Object.keys(COSTUMES).sort((a, b) => b.length - a.length)) if (new RegExp('\\b' + k + 's?\\b').test(w)) return COSTUMES[k]; return null; }
// drawn behind the body (body coords: hips at 0,0, shoulders up)
function drawCostumeBack(t) {
  const c = ben.costume; if (!c) return; const w = Math.sin(t * 6) * .3;
  if (['cat', 'dog', 'lion', 'monkey', 'dino', 'bunny', 'devil', 'bear', 'elephant', 'unicorn'].includes(c)) {
    const col = { cat: '#7a6a5a', dog: '#b07a4a', lion: '#d0983a', monkey: '#9b6a3a', dino: '#4caf6e', bunny: '#f4f4f4', devil: '#c0392b', bear: '#8a5a2a', elephant: '#9aa3ad', unicorn: '#f4f4f4' }[c];
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = c === 'dino' ? 10 : 5; ctx.beginPath(); ctx.moveTo(-8, -4);
    if (c === 'bunny' || c === 'bear') { circ(-12, -6, 6, col); } else { ctx.quadraticCurveTo(-30, -10 + w * 20, c === 'dino' ? -40 : -26, c === 'dino' ? 6 : -34 + w * 10); ctx.stroke(); }
    if (c === 'lion') circ(-27, -36, 4, '#8a4a1a'); if (c === 'devil') { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-30, -38); ctx.lineTo(-22, -34); ctx.lineTo(-28, -28); ctx.fill(); }
    if (c === 'dino') { ctx.fillStyle = '#2f8a55'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-10, -36 + k * 9); ctx.lineTo(-20, -32 + k * 9); ctx.lineTo(-10, -28 + k * 9); ctx.fill(); } }
  }
  if (['hero', 'king', 'wizard', 'devil'].includes(c)) { const col = { hero: '#e74c3c', king: '#8e2a6a', wizard: '#4b3c9e', devil: '#222' }[c]; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-6, -36); ctx.quadraticCurveTo(-30 + w * 10, -10, -26 + w * 14, 10); ctx.lineTo(-2, 6); ctx.closePath(); ctx.fill(); }
  if (['bird', 'angel'].includes(c)) { ctx.fillStyle = c === 'angel' ? '#fff' : '#f2c230'; ctx.strokeStyle = INK; ctx.lineWidth = 1; for (const k of [0, 1]) { ctx.save(); ctx.translate(-6, -30); ctx.rotate(-.6 + w * (k ? 1 : -1) + k * .3); ell(-16, 0, 18, 8, ctx.fillStyle); ctx.restore(); } }
  if (c === 'astro') rr(-18, -36, 12, 30, 4, '#ddd', INK, 1.5);
}
// drawn on the head (head coords: centre 0,0, facing +x)
function drawCostumeHead(t) {
  const c = ben.costume; if (!c) return; ctx.lineWidth = 1.5;
  const tri = (x1, y1, x2, y2, x3, y3, f) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); };
  if (c === 'cat') { tri(-10, -9, -6, -24, 0, -12, '#7a6a5a'); tri(2, -12, 8, -24, 11, -8, '#7a6a5a'); ctx.strokeStyle = INK; ctx.lineWidth = 1; for (const dy of [3, 6]) { ctx.beginPath(); ctx.moveTo(10, dy); ctx.lineTo(19, dy - 1); ctx.stroke(); } circ(12, 2, 1.6, '#ef6f6c'); }
  if (c === 'dog') { ell(-11, 2, 5, 11, '#8a5a2a'); circ(13, 2, 2.6, INK); }
  if (c === 'bunny') { ell(-4, -24, 4, 13, '#f4f4f4'); ell(4, -24, 4, 13, '#f4f4f4'); ell(-4, -24, 2, 9, '#f6b7c6'); ell(4, -24, 2, 9, '#f6b7c6'); }
  if (c === 'bear') { circ(-9, -12, 5, '#8a5a2a'); circ(7, -13, 5, '#8a5a2a'); }
  if (c === 'monkey') { circ(-13, 0, 6, '#9b6a3a'); ell(6, 4, 8, 6, '#e8c49a'); }
  if (c === 'elephant') { ell(-10, 2, 9, 12, '#9aa3ad'); ctx.strokeStyle = '#9aa3ad'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(12, 3); ctx.quadraticCurveTo(22, 10, 20, 22); ctx.stroke(); }
  if (c === 'lion') { /* mane drawn before head */ }
  if (c === 'dino') { tri(-6, -12, -2, -20, 2, -12, '#2f8a55'); tri(2, -12, 6, -19, 9, -10, '#2f8a55'); }
  if (c === 'robot') { ctx.strokeStyle = '#777'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, -24); ctx.stroke(); circ(0, -26, 3.5, Math.sin(t * 8) > 0 ? '#ef6f6c' : '#ffd166'); rr(-15, -3, 5, 8, 1, '#999'); rr(3, -5, 9, 6, 1, 'rgba(120,220,255,.6)', '#555', 1); }
  if (c === 'pirate') { tri(-16, -9, 16, -9, 0, -26, '#222'); circ(0, -16, 3, '#fff'); ctx.fillStyle = '#222'; ctx.fillRect(-14, -5, 28, 2); circ(6, -1, 4, '#222'); }
  if (c === 'hero') { rr(1, -4, 14, 6, 3, '#e74c3c'); circ(6, -1, 1.8, '#fff'); }
  if (c === 'king' || c === 'clown' && false) { ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.moveTo(-11, -11); for (let k = 0; k <= 4; k++) { ctx.lineTo(-11 + k * 5.5, k % 2 ? -14 : -24); } ctx.lineTo(11, -11); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.stroke(); circ(0, -16, 2, '#e74c3c'); }
  if (c === 'wizard') { tri(-15, -9, 15, -9, -4, -40, '#4b3c9e'); ctx.fillStyle = '#ffd166'; emoStar(-3, -22, '#ead7ad'); }
  if (c === 'chef') { rr(-10, -26, 20, 16, 4, '#fff', INK, 1); circ(-6, -26, 6, '#fff'); circ(5, -27, 7, '#fff'); }
  if (c === 'astro') { ctx.beginPath(); ctx.arc(0, 0, 19, 0, 7); ctx.fillStyle = 'rgba(190,230,255,.35)'; ctx.fill(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; ctx.stroke(); }
  if (c === 'ghost') { ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(0, 0, 16, Math.PI, 0); ctx.lineTo(16, 18); ctx.lineTo(-16, 18); ctx.fill(); circ(4, -2, 2.6, INK); circ(11, -2, 2.6, INK); }
  if (c === 'ninja') { ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#f2c29b'; ctx.fillRect(1, -5, 13, 7); circ(7, -1, 1.8, INK); ctx.fillStyle = '#e74c3c'; ctx.fillRect(-14, -9, 28, 3); }
  if (c === 'cowboy') { ell(0, -11, 20, 4, '#8a5a2a'); rr(-9, -24, 18, 13, 5, '#8a5a2a'); }
  if (c === 'clown') { circ(14, 2, 5, '#e74c3c'); circ(-8, -12, 6, '#5fb3e6'); circ(0, -15, 6, '#7bd389'); circ(-13, -5, 6, '#ffd166'); }
  if (c === 'bird') { ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(21, 3); ctx.lineTo(11, 6); ctx.fill(); }
  if (c === 'angel') { ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -22, 11, 3.5, 0, 0, 7); ctx.stroke(); }
  if (c === 'devil') { tri(-8, -10, -10, -22, -2, -12, '#c0392b'); tri(4, -12, 10, -22, 10, -9, '#c0392b'); }
  if (c === 'unicorn') { tri(4, -11, 9, -34, 12, -9, '#ffd166'); ctx.fillStyle = '#f28cb1'; ctx.fillRect(-14, -8, 5, 14); ctx.fillStyle = '#c3a6ff'; ctx.fillRect(-10, -12, 5, 12); }
  if (c === 'penguin') { ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(20, 3); ctx.lineTo(11, 6); ctx.fill(); }
}
function drawMoodFace(p, t, ex) {
  const m = ben.moodT > now() ? ben.mood : null; if (!m || p.eyes === 'closed') return false;
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  const brow = (a, b) => { ctx.beginPath(); ctx.moveTo(ex - 4, a); ctx.lineTo(ex + 4, b); ctx.stroke(); };
  if (m === 'angry') { brow(-8, -4); circ(ex, -1, 2, INK); ctx.beginPath(); ctx.moveTo(5, 7); ctx.lineTo(12, 6); ctx.stroke(); rr(-8, -12, 6, 6, 1, '#ef6f6c'); if (Math.random() < .08) fx('steam', ben.x, FL - benBase() - 150, 1); return true; }
  if (m === 'sad') { brow(-5, -8); circ(ex, 0, 2, INK); ctx.beginPath(); ctx.arc(9, 10, 4, 3.6, 5.8); ctx.stroke(); const ty = ((t * 40) % 16); ell(ex, 3 + ty, 1.8, 2.6, '#7cc6f2'); return true; }
  if (m === 'love') { ctx.fillStyle = '#c4675c'; ctx.beginPath(); ctx.moveTo(ex, 3.4); ctx.bezierCurveTo(ex - 8, -2, ex - 3, -7, ex, -3); ctx.bezierCurveTo(ex + 3, -7, ex + 8, -2, ex, 3.4); ctx.fill(); ctx.beginPath(); ctx.arc(8, 5, 3.4, 0, Math.PI); ctx.fillStyle = '#8a2f3a'; ctx.fill(); circ(3, 5, 3.4, 'rgba(255,90,122,.55)'); if (Math.random() < .03) fx('heart', ben.x + 10, FL - benBase() - 140, 1); return true; }
  if (m === 'shock') { brow(-9, -9); circ(ex, -1, 3.6, '#fff'); ctx.beginPath(); ctx.arc(ex, -1, 3.6, 0, 7); ctx.stroke(); circ(ex + .6, -1, 1.6, INK); ctx.beginPath(); ctx.ellipse(9, 7, 2.6, 3.6, 0, 0, 7); ctx.fillStyle = '#8a2f3a'; ctx.fill(); return true; }
  if (m === 'dizzy') { ctx.lineWidth = 1.2; ctx.beginPath(); for (let a = 0; a < 12; a += .4) ctx.lineTo(ex + Math.cos(a + t * 8) * a * .3, -1 + Math.sin(a + t * 8) * a * .3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(5, 7); ctx.quadraticCurveTo(8, 4, 11, 7); ctx.stroke(); for (let k = 0; k < 3; k++) { const a = t * 4 + k * 2.1; emoStar(Math.cos(a) * 16, -20 + Math.sin(a) * 4, '#ead7ad'); } return true; }
  if (m === 'cool') { if (!items.some(i => i.on === 'head' && i.type === 'sunglasses')) { rr(1, -5, 14, 6, 2, '#222'); ctx.fillStyle = '#222'; ctx.fillRect(-10, -4, 12, 1.5); } ctx.beginPath(); ctx.moveTo(5, 6); ctx.quadraticCurveTo(9, 9, 12, 5); ctx.stroke(); return true; }
  if (m === 'yum') { ctx.beginPath(); ctx.arc(ex, 0, 2.4, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(8, 5, 3.4, 0, Math.PI); ctx.fillStyle = '#8a2f3a'; ctx.fill(); ell(10, 8, 2.4, 2, '#ef6f6c'); circ(3, 4, 3, 'rgba(239,111,108,.5)'); return true; }
  if (m === 'sweat') { circ(ex, -1, 2, INK); ctx.beginPath(); ctx.arc(8, 6, 3, 0, Math.PI); ctx.fillStyle = '#8a2f3a'; ctx.fill(); const sy = (t * 30) % 14; ell(-4, -10 + sy, 2, 3, '#7cc6f2'); ell(10, -12 + ((sy + 7) % 14), 1.6, 2.4, '#7cc6f2'); return true; }
  if (m === 'happy') { ctx.beginPath(); ctx.arc(ex, 0, 2.4, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(8, 5, 3.6, 0, Math.PI); ctx.fillStyle = '#8a2f3a'; ctx.fill(); circ(3, 4, 3, 'rgba(239,111,108,.5)'); return true; }
  if (m === 'sleepy') { ctx.beginPath(); ctx.moveTo(ex - 3, 0); ctx.lineTo(ex + 3, 0); ctx.stroke(); ctx.beginPath(); ctx.ellipse(9, 7, 2, 2.6, 0, 0, 7); ctx.fillStyle = '#8a2f3a'; ctx.fill(); return true; }
  return false;
}
// worn things sit in the right place
const WEAR = { sunglasses: [6, 2, .8], scarf: [-2, 26, 1], cap: [0, -6, .9], crown: [0, -8, .9], tophat: [0, -8, .9], cowboy: [0, -6, .9], balloon: [0, -10, 1] };

ITEM_TYPES.cart = ['shopping cart', ['shopping cart', 'cart', 'trolley', 'shopping trolley'], 60];
D.cart = function(i, x, y) { ctx.strokeStyle = '#777'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 30, y - 60); ctx.lineTo(x + 26, y - 60); ctx.lineTo(x + 20, y - 26); ctx.lineTo(x - 24, y - 26); ctx.closePath(); ctx.stroke(); for (let k = -20; k <= 20; k += 10) { ctx.beginPath(); ctx.moveTo(x + k, y - 60); ctx.lineTo(x + k * .9, y - 26); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(x - 30, y - 60); ctx.lineTo(x - 40, y - 72); ctx.stroke(); circ(x - 18, y - 6, 5, '#333'); circ(x + 16, y - 6, 5, '#333'); ctx.beginPath(); ctx.moveTo(x - 22, y - 26); ctx.lineTo(x - 18, y - 11); ctx.moveTo(x + 18, y - 26); ctx.lineTo(x + 16, y - 11); ctx.stroke();
    let k = 0; for (const it of items) if (it.inCart === i.id && !it.gone && it.on === 'cart') { ctx.save(); D[it.type](it, x - 14 + (k % 3) * 14, y - 30 - Math.floor(k / 3) * 12); ctx.restore(); k++; } };
FIXT.unshift(['elephants?', () => ZOO.elephant.x, 70], ['giraffes?', () => ZOO.giraffe.x, 100], ['lions?', () => ZOO.lion.x, 50], ['monkeys?', () => ZOO.monkey.x, 60], ['penguins?', () => ZOO.penguin.x, 30], ['bus stop', TOWN.stop - 80, 0], ['bench', at('stop', 465), 40], ['newsstand|news stand|kiosk', at('stop', 170), 70], ['vending machine', at('stop', 290), 104],
  ['clothes shop|clothing store|shop|store|boutique|mall', at('shop', 450), 0], ['supermarket|market|grocery store|grocery', at('market', 500), 0], ['school|classroom|class', at('school', 500), 0], ['zoo', at('zoo', 650), 0], ['blackboard|whiteboard|board', at('school', 280), 150], ['teacher.?s desk', TOWN.tdesk, 62], ['desk', TOWN.desks[0], 50],
  ['checkout|cashier|cash register|register|till', TOWN.checkout[0] + 60, 70], ['shelf|shelves', at('market', 690), 160], ['fitting room', TOWN.fitting, 0], ['hat shelf|hat rack', at('shop', 190), 110], ['ticket booth|booth', TOWN.booth, 150], ['bell', TOWN.bell, 330], ['pool|pond', at('zoo', 1190), 0], ['tree', at('zoo', 1040), 200], ['bookcase|bookshelf', at('school', 70), 170], ['street|road', -300, 0]);
/* ---- going places ---- */
async function farWalk(x, o = {}) { await walk(x, { ...o, run: o.run || Math.abs(x - ben.x) > 900 }); }
const PLACE_X = { 'bus stop': TOWN.stop - 80, 'clothes shop': at('shop', 450), 'clothing store': at('shop', 450), shop: at('shop', 450), store: at('shop', 450), supermarket: at('market', 500), market: at('market', 500), 'grocery store': at('market', 500), school: at('school', 500), class: at('school', 500), classroom: at('school', 500), zoo: at('zoo', 650),
  home: 900, house: 900, kitchen: 1850, bedroom: 2650, bathroom: 3300, 'living room': 900, porch: 220, garden: 220, outside: 220, street: -400 };
const PLACE_RE = '(bus stop|clothes shop|clothing store|shop|store|supermarket|grocery store|market|school|classroom|class|zoo|home|house|kitchen|bedroom|bathroom|living room|porch|garden|outside|street)';
function placeX(s) { const m = (s || '').match(new RegExp('\\b' + PLACE_RE + '\\b')); return m ? PLACE_X[m[1]] : null; }
const nearestPole = x => Object.values(POLES).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0];
function busMove(to, ms) { const b = S.bus, tok = ++b.tok, from = b.x, t0 = now(); return new Promise(res => { const st = () => { if (b.tok !== tok) { res(false); return; } const k = Math.min(1, (now() - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; b.x = from + (to - from) * e; if (k < 1) requestAnimationFrame(st); else res(true); }; st(); }); }
async function busVisit() { const b = S.bus; b.busy = 'visit'; b.dir = 1; b.riders = 1 + Math.floor(Math.random() * 3); b.x = PL.zoo[0] - 300; b.open = false; if (!await busMove(TOWN.stop + 60, 2600)) return; b.open = true; pop(TOWN.stop + 150, FL - 120, 'ding!', '#ffd166');
  await wait(5000); if (b.busy !== 'visit') return; b.open = false; b.dir = -1; if (await busMove(PL.zoo[0] - 400, 3200) && b.busy === 'visit') b.busy = false; }
async function busTo(x, label) {
  const b = S.bus; await getUp(); const pole = ben.x > PL.stop[0] ? POLES.stop : nearestPole(ben.x);
  await farWalk(pole - 30); ben.face = 1;
  const waiting = b.busy === 'visit' && b.open && Math.abs(b.x - (pole + 60)) < 90;
  b.busy = 'ben';
  if (!waiting) { const n = nextBusIn() || 20; say(`The bus comes every 20 minutes. Next one in ${n} min...`, 1800); await setPose('stand', 150); await fastForward(n, `Waiting ${n} min for the bus…`); b.dir = 1; b.open = false; b.riders = 2; b.x = Math.max(PL.zoo[0] - 300, cam.x - 320); await busMove(pole + 60, 1100); }
  b.open = true; pop(pole + 180, FL - 120, 'ding!', '#ffd166'); await walk(pole + 60 + 127 * (b.dir || 1)); ben.alpha = 0; b.ben = true; b.open = false; await wait(200);
  const destPole = x >= PL.stop[0] ? POLES.stop : nearestPole(x); b.dir = destPole < b.x - 60 ? -1 : 1;
  const follow = setInterval(() => { ben.x = b.x; }, 16); await busMove(destPole + 60, Math.max(900, Math.abs(destPole + 60 - b.x) * .45)); clearInterval(follow);
  b.open = true; ben.x = b.x + 127 * b.dir; b.ben = false; ben.alpha = 1; ben.face = 1; await wait(200); b.open = false; b.dir = -1; busMove(PL.zoo[0] - 400, 2600).then(ok => { if (ok) b.busy = false; });
  if (Math.abs(x - ben.x) > 60) await farWalk(x); setMood('happy');
  return /home|house|kitchen|bedroom|bathroom|living/.test(label) ? 'Beep beep! I took the bus home.' : `Beep beep! I took the bus to the ${label}.`;
}
K(`(take|catch|ride|get on|hop on|jump on|go by|wait for) (the |a )?bus( to (the )?${PLACE_RE}| home)?|bus to (the )?${PLACE_RE}|^(go|get|travel) (to (the )?)?${PLACE_RE} by bus`, async c => { const m = c.t.replace(/bus stop/, '').match(new RegExp(PLACE_RE + '(?!.*' + PLACE_RE + ')')); const p = m ? m[1] : (/home/.test(c.t) ? 'home' : 'zoo'); return busTo(PLACE_X[p], p); });
K(`^(go|walk|run|head|take me|let'?s go|get|come|hurry|race|skip|travel|drive) (back )?(to|into|over to|off to|out to)? ?(the |your |my )?${PLACE_RE}$|^(go )?(home|to school|shopping|to the zoo|outside)$|^go (grocery |clothes )?shopping$`, async c => {
  let p = (c.t.match(new RegExp(PLACE_RE)) || [])[1] || (/shopping/.test(c.t) ? (/grocery/.test(c.t) ? 'supermarket' : 'shop') : 'zoo'); if (/school/.test(c.t)) p = 'school';
  await getUp(); await farWalk(PLACE_X[p], { run: /run|hurry|race/.test(c.t) }); setMood('happy'); if (/zoo/.test(p)) react('monkey', 'happy'); if (/school/.test(p)) S.bellT = now() + 1500;
  return { 'bus stop': `At the bus stop! Next bus in ${nextBusIn() || 20} minutes.`, shop: 'Welcome to the clothes shop!', store: 'Welcome to the clothes shop!', 'clothes shop': 'Welcome to the clothes shop!', 'clothing store': 'Welcome to the clothes shop!', supermarket: 'At the supermarket. Time to shop!', market: 'At the supermarket. Time to shop!', 'grocery store': 'At the supermarket!', school: 'Ding ding! Off to school!', class: 'In class!', classroom: 'In class!', zoo: 'Welcome to the zoo!', home: 'Home sweet home!', house: 'Home sweet home!', outside: 'Fresh air outside!', porch: 'Out on the porch!' }[p] || `Here I am in the ${p}!`;
});
/* ---- wearing things ---- */
async function wearIt(it) {
  await fetch(it); if (/balloon/.test(it.name)) { await holdPose(); return 'A balloon! Wheee!'; }
  if (/sneakers|boots|shoes|slippers/.test(it.name)) { ben.shoes = true; it.on = 'worn'; ben.hold = null; await setPose('crouch', 200); await setPose('stand', 200); return `Wearing the ${it.name}. Comfy!`; }
  if (/coat|jacket/.test(it.name)) { ben.jacket = true; it.on = 'worn'; ben.hold = null; await play('shrug', 600); return `The ${it.name} is on. Nice and warm!`; }
  const slot = it.slot || 'head'; await setPose('handHead', 230);
  for (const o of items) if (o !== it && o.on === 'head' && (o.slot || 'head') === slot) { o.on = o.home.on; o.x = o.home.x; }
  if (!it.wear) it.slot = 'head'; it.on = 'head'; ben.hold = null; await setPose('stand', 200); setMood(slot === 'face' ? 'cool' : 'happy');
  if (Math.abs(ben.x - TOWN.mirror) < 300) { await walk(TOWN.mirror - 20); ben.face = 1; await play('fist', 600); }
  return `How do I look in the ${it.name}?`;
}
K('^(try on|put on|wear|buy|grab|pick out|get) (the |a |an |some |that |this |your |my )?(cap|baseball cap|crown|top hat|cowboy hat|hat|sun hat|bow|sunglasses|glasses|shades|scarf|tie|dress|kimono|sneakers|boots|winter coat|gloves|watch|ring)( on)?$', async c => c.it ? wearIt(c.it) : improv(c));
K('^put (the |a |an |your |my )?(cap|crown|top hat|cowboy hat|hat|sun hat|bow|sunglasses|glasses|shades|scarf|tie|ring|watch) on$', async c => wearIt(c.it));
K('(try on|put on|wear|buy|get|change into) (the |a |an )?(red|blue|green|yellow|pink|purple|orange|black|white) (shirt|t-shirt|tshirt|top|jumper|sweater)', async c => { const col = c.t.match(/red|blue|green|yellow|pink|purple|orange|black|white/)[0]; await farWalk(TOWN.rail[0] + 80); await setPose('reachUp', 260); await setPose('hold', 200); await walk(TOWN.fitting); S.fitting = true; ben.alpha = .15; await wait(700); ben.shirt = true; ben.jacket = false; ben.shirtColor = SHIRTS[col]; S.fitting = false; ben.alpha = 1; await walk(TOWN.mirror - 20); ben.face = 1; await play('fist', 700); setMood('cool'); return `Ta-da! A ${col} shirt. Do you like it?`; });
K('^(take off|remove) (the |your )?(cap|crown|top hat|cowboy hat|hat|sun hat|bow|sunglasses|glasses|shades|scarf|tie|helmet|costume|mask|ears|tail|cape|balloon|everything|ring|watch|egg)', async c => { await setPose('handHead', 230); let n = 0; for (const o of items) if (o.on === 'head' && (/everything|costume/.test(c.t) || c.t.includes(o.name.split(' ').pop()) || /hat/.test(c.t) && /cap|hat|crown/.test(o.name))) { o.on = 'hand'; ben.hold = o.id; n++; } if (/costume|mask|ears|tail|cape|helmet|everything/.test(c.t) || !n) { ben.costume = null; ben.hue = 0; } await holdPose(); return 'Off it comes!'; });
K('(look|check yourself|see yourself) in the mirror|^mirror$', async () => { await farWalk(Math.abs(ben.x - TOWN.mirror) < Math.abs(ben.x - 3215) ? TOWN.mirror - 20 : 3215); ben.face = 1; await play('laugh', 900); setMood('cool'); return 'Looking good!'; });
/* ---- shopping, money ---- */
const REGISTERS = () => [[TOWN.checkout[0] + 84, 'mk_money'], [TOWN.register2 + 40, 'sh_money']];
K('^(push|pull|grab|get|take) (the |a )?(shopping cart|cart|trolley|shopping trolley)$', async () => { const ct = get('cart'); await farWalk(ct.x - 40); await fetch(ct); await setPose('push', 200); await walk(ben.x + ben.face * 200); return 'Pushing the cart. Vroom!'; });
K('^(put|place|drop|throw|toss) (the |a |an |some |that |this )?(.+?) in(to)? (the )?(shopping cart|cart|trolley)$', async c => { const it = c.it && c.it.type !== 'cart' ? c.it : get(ben.hold); const ct = get('cart'); if (!it) return improv(c); await fetch(it); if (ct.on === 'hand') { ct.on = 'floor'; ct.x = ben.x + ben.face * 46; } await farWalk(ct.x - 40); await setPose('reach', 220); it.on = 'cart'; it.inCart = 'cart'; it.x = ct.x; ben.hold = null; await setPose('stand', 200); return `The ${it.name} is in the cart.`; });
async function checkout() { const got = items.filter(i => (i.on === 'cart' || i.on === 'hand' && i.type !== 'cart') && !i.gone); const reg = REGISTERS().sort((a, b) => Math.abs(a[0] - ben.x) - Math.abs(b[0] - ben.x))[0][0]; await farWalk(reg - 110); ben.face = 1; await setPose('reach', 220); let tot = 0; for (const g of got.length ? got : [{ name: 'a smile' }]) { S.beep = now() + 250; pop(reg, FL - 120, 'BEEP', '#7bd389'); tot += 1 + (g.name.length % 4); await wait(260); } for (let k = 0; k < 4; k++) { pop(ben.x + 20, FL - 110, '$', '#ffd166'); await wait(110); } setMood('happy'); await setPose('stand', 200); return got.length ? `That's $${tot}. Paid for the ${got.map(g => g.name).join(', ')}!` : 'Paid! I bought a smile for $1!'; }
K('^(pay|check ?out|go to the (checkout|cashier|till)|scan (it|them|everything)|pay (for )?(it|them|everything|the shopping))', checkout);
K('^(buy|purchase|pay for|shop for|get me|i want to buy) (the |a |an |some |that |this )?(.+)$', async c => { const it = c.it || propFor(c.t.replace(/^(buy|purchase|pay for|shop for|get me|i want to buy) (the |a |an |some |that |this )?/, '')); await farWalk(xOf(it) - 30); await fetch(it); if (ben.x < PL.zoo[1]) { await walk(TOWN.booth + 70); ben.face = -1; pop(ben.x - 20, FL - 110, '$', '#ffd166'); await holdPose(); return `Bought the ${it.name}!`; } return checkout(); });
/* ---- school ---- */
K('^write (.+?) on the (black|white)?board$|^write on the (black|white)?board|^(draw|scribble) on the (black|white)?board', async c => { const raw = (c.raw.match(/write\s+(.+?)\s+on the/i) || [])[1]; const ch = items.find(i => i.name === 'chalk'); if (ch) await fetch(ch); await farWalk(TOWN.board[0] + 40); ben.face = 1; await setPose('reachUp', 220); const txt = raw ? raw.replace(/^["“']|["”']$/g, '') : 'ABC 123 :)'; S.board = ''; ben.ov = 'scrub'; for (const ch2 of txt) { S.board += ch2; await wait(40); } ben.ov = null; await holdPose(); setMood('happy'); return `I wrote “${txt}” on the board!`; });
K('^(erase|clean|wipe|rub out) (the )?(black|white)?board', async () => { await farWalk(TOWN.board[0] + 120); ben.face = 1; await setPose('reachUp', 220); ben.ov = 'scrub'; while (S.board && S.board.length > 1) { S.board = S.board.slice(0, -3); fx('dust', ben.x + 20, FL - 220, 1); await wait(40); } S.board = ' '; ben.ov = null; await setPose('stand', 200); return 'The board is clean!'; });
K('ring the (school )?bell|^ring (it|the bell)', async () => { await farWalk(TOWN.bell + 20); ben.face = -1; await setPose('reachUp', 220); S.bellT = now() + 1800; for (let k = 0; k < 4; k++) { pop(TOWN.bell, 150, 'DING!', '#ffd166'); await wait(300); } await setPose('stand', 200); return 'Ding-ding! Class time!'; });
K('^(sit (down )?at (a |the |your )?desk|take (a|your) seat in class|go to class|attend class|sit in class|study|do (your |my )?homework|learn|pay attention)', async c => { const d = TOWN.desks[0]; await farWalk(d - 52); ben.face = 1; ben.on = 'fix'; ben.baseH = 26; await setPose('sit', 300); if (/study|homework|learn/.test(c.t)) { await setPose('sit', 200, { aF: [70, 50], aB: [60, 50], head: 20 }); for (let k = 0; k < 3; k++) { pop(ben.x + 30, FL - 120, '✎', '#fff'); await wait(400); } setMood('happy'); return 'Homework done. A+!'; } return 'Sitting at my desk, ready to learn!'; });
K('(teach|give) (a |the )?(lesson|class)|be (the|a) teacher|act like a teacher', async () => { await farWalk(TOWN.board[0] + 200); ben.face = -1; await setPose('point', 260); S.board = 'Today: English! A B C'; await play('count', 1200); setMood('happy'); return 'Good morning, class! Repeat after me: A, B, C!'; });
/* ---- zoo animals: feed, pet, ride, pat, lead anywhere ---- */
const ANIMAL_RE = '(elephants?|giraffes?|lions?|monkeys?|penguins?)';
let lastAnimal = null, lastAnimalT = 0;
const RIDE_H = { elephant: 96, giraffe: 110, lion: 64, monkey: 50, penguin: 40 };
async function zooAct(verb, an) {
  an = an.replace(/s$/, ''); lastAnimal = an; lastAnimalT = now(); const z = ZOO[an];
  if (ben.riding === an && /pat|pet|stroke|tickle|hug|kiss|scratch|rub|feed|give|love|clap|hit|tap/.test(verb)) { for (let k = 0; k < 3; k++) { await setPose('sit', 150, { aF: [130, 20], torso: 25 }); pop(ben.x + 30, FL - RIDE_H[an] - 40, 'pat', '#fff'); await setPose('sit', 150, { aF: [100, 10], torso: 25 }); } react(an, an === 'elephant' ? 'happy' : 'eat'); fx('heart', ben.x, FL - RIDE_H[an] - 80, 6); setMood('love'); return `Pat pat! The ${an} loves it!`; }
  if (ben.riding === an && /ride|go|walk|run|move|giddy/.test(verb)) { await walk(ben.x + ben.face * 300); return `Giddy-up, ${an}!`; }
  const ax = z.x; await getUp(); await farWalk(ax - 120); ben.face = 1;
  if (/feed|give/.test(verb)) { const pn = items.find(i => /peanuts|hay|leaves|meat|bananas|fish/.test(i.name) && !i.gone && Math.abs(xOf(i) - ax) < 400) || items.find(i => i.name === 'peanuts'); if (pn) { await fetch(pn); await farWalk(ZOO[an].x - 100); ben.face = 1; } await setPose('offer', 220); react(an, an === 'lion' ? 'roar' : an === 'giraffe' ? 'eat' : an === 'monkey' ? 'jump' : an === 'penguin' ? 'waddle' : 'eat'); fx('heart', ZOO[an].x, FL - 160, 6); if (pn) { pn.gone = true; ben.hold = null; } await wait(1000); setMood('love'); return { elephant: 'The elephant loves peanuts! Munch munch.', giraffe: 'Chomp! The giraffe ate from my hand.', lion: 'ROAR! The lion is a bit grumpy... but he ate it!', monkey: 'The monkey jumps for joy!', penguin: 'The penguins waddle over for a snack!' }[an]; }
  if (/pet|pat|stroke|touch|hug|tickle|cuddle|kiss|scratch/.test(verb)) { await setPose('reach', 220); if (an === 'lion') { react('lion', 'roar'); shakeUntil = now() + 500; await wait(300); await walk(ben.x - 90, { run: true }); setMood('shock'); return 'Yikes! The lion roared at me!'; } react(an, an === 'giraffe' ? 'lick' : an === 'elephant' ? 'happy' : an === 'monkey' ? 'jump' : 'waddle'); fx('heart', ax - 40, FL - 140, 5); await wait(1100); setMood('love'); return an === 'giraffe' ? 'The giraffe licked my face! Ew... and aww!' : `The ${an} likes that!`; }
  if (/ride|climb|sit on|jump on|get on|hop on|back/.test(verb)) { await walk(ZOO[an].x - 30); await setPose('crouch', 150); ben.riding = an; ben.on = 'fix'; await tw(ben, 'flyH', 70, 200); ben.baseH = RIDE_H[an]; ben.flyH = 0; await setPose('sit', 220); react(an, 'happy', 2000); setMood('happy'); return `Yee-haw! I jumped on the ${an}'s back!`; }
  if (/photo|picture|selfie/.test(verb)) { await setPose('raise', 220); for (let k = 0; k < 2; k++) { parts.push({ x: ben.x + 30, y: FL - 120, vx: 0, vy: 0, life: .25, txt: '✸', c: '#fff' }); pop(ben.x + 30, FL - 140, 'click!', '#fff'); react(an, an === 'monkey' ? 'jump' : an === 'lion' ? 'roar' : an === 'penguin' ? 'waddle' : 'happy'); await wait(350); } setMood('happy'); return `Got a great photo of the ${an}!`; }
  if (/spray|wash|water|bath/.test(verb) || an === 'elephant' && /play|say hi|wave|hello/.test(verb)) { react('elephant', 'spray', 2000); await wait(600); ben.wet = true; ben.hairWet = true; setMood('shock'); await wait(800); setMood('happy'); return 'Splash! The elephant sprayed me with water!'; }
  if (an === 'monkey' && /play|wave|say hi|hello|tease|hat/.test(verb)) { const hat = items.find(i => i.on === 'head' && (i.slot || 'head') === 'head'); react('monkey', 'jump'); if (hat) { hat.on = 'monkey'; ZOO.monkey.hat = hat.id; await wait(800); setMood('shock'); return 'Hey! The monkey is trying on my hat!'; } await play('dance', 1000); return 'The monkey and I are dancing!'; }
  if (/wave|say hi|hello|look|watch|see|visit/.test(verb)) { await play('wave', 900); react(an, an === 'lion' ? 'sleep' : an === 'penguin' ? 'dive' : an === 'monkey' ? 'swing' : 'happy'); await wait(600); setMood('happy'); return { lion: 'Shh... the lion is sleeping.', penguin: 'Look! A penguin dived into the pool!', monkey: 'The monkey is swinging in the tree!', giraffe: 'Wow, the giraffe is so tall!', elephant: 'The elephant waves its trunk at me!' }[an]; }
  const v1 = verb.split(' ')[0]; await doVerb(v1, { t: v1 }); react(an, an === 'lion' ? 'roar' : 'happy'); return `${cap1(gerund(v1))} with the ${an}!`;
}
K(`^(?!.*\\b(like|become|turn into|pretend|dress up|be an?)\\b)(?!.* (to|into|inside|back to|in) (the |my |your )?\\w+$)(\\w+(?: \\w+)?) (?:with |to |at |on |for |of |the |onto )*(?:the |a |an |some |that )?${ANIMAL_RE}('?s back)?\\b.*`, async c => { const an = c.t.match(new RegExp(ANIMAL_RE))[1]; const w = c.t.split(' '); const v = w[0] === 'take' ? 'photo' : w[0] === 'say' ? 'say hi' : /back/.test(c.t) && /jump|climb|get|hop|sit/.test(w[0]) ? 'ride' : w.slice(0, 2).join(' ').replace(/ (the|a|an|on|onto|with|to|at)$/, ''); const more = c.t.split(/ and (?:then )?/); if (more.length > 1) { const out = [await zooAct(v, an)]; for (const q of more.slice(1)) out.push(await doCmd(q.replace(/\b(it|him|her)\b/, 'the ' + an.replace(/s$/, '')))); return out.filter(Boolean).join(' '); } return zooAct(v, an); });
K(`^(pat|stroke|tap|rub|scratch|clap) (it|him|her|the (\\w+))( on the (head|back))?$`, async c => { const an = (c.t.match(new RegExp(ANIMAL_RE)) || [])[1] || (ben.riding ? ben.riding : null); if (an) return zooAct('pat', an); const it = c.it || get(ben.hold) || get(selected); if (it) return improvWith(it, 'pat', c); await play('rub', 800); return 'Pat pat!'; });
K('^(get off|jump off|climb off|hop off|get down from|dismount|slide off|get down)( the \\w+)?$', async () => { if (!ben.riding) return doCmd('stand up'); const an = ben.riding; ben.riding = null; await tw(ben, 'flyH', 30, 150); ben.on = 'floor'; ben.baseH = null; ben.flyH = 0; ben.x += ben.face * 50; await setPose('crouch', 150); await setPose('stand', 200); return `Hop! I got off the ${an}.`; });
K(`^get (my |the |your )?hat back( from the monkey)?$`, async () => { const h = items.find(i => i.on === 'monkey'); if (!h) return 'My hat is right here!'; await farWalk(ZOO.monkey.x - 30); await setPose('reachUp', 220); await tw(ben, 'flyH', 90, 400); h.on = 'head'; ZOO.monkey.hat = null; await tw(ben, 'flyH', 0, 300); setMood('happy'); await setPose('stand', 200); return 'Got my hat back! Cheeky monkey.'; });
/* ---- move furniture ---- */
const MOVABLE = { ctable: { re: /coffee table|\btable\b/, f: 'ctable', surf: 'ctable', lit: true, name: 'coffee table' }, sofa: { re: /sofa|couch/, f: 'sofa', surf: 'sofa', name: 'sofa' }, bed: { re: /\bbed\b/, f: 'bed', surf: 'bed', name: 'bed' }, tv: { re: /\btv\b|television|telly/, f: 'tv', surf: 'tv', lit: true, name: 'TV' }, plant: { re: /\bplant\b/, f: 'plant', lit: true, name: 'plant' }, wardrobe: { re: /wardrobe|closet/, f: 'wardrobe', lit: true, name: 'wardrobe' }, fridge: { re: /fridge|refrigerator/, f: 'fridge', lit: true, name: 'fridge' } };
function movableIn(t) { for (const k in MOVABLE) if (MOVABLE[k].re.test(t)) return k; return null; }
async function moveFix(k, dx) {
  const M = MOVABLE[k], F0 = F[M.f], cur = F0.x; if (dx == null || Math.abs(dx - cur) < 30) dx = cur + (ben.x < cur ? 260 : -260);
  await getUp(); const side = dx > cur ? -1 : 1; await farWalk(cur + side * 95); ben.face = -side; await setPose('push', 220); pop(ben.x, FL - 150, 'Hnnng!', '#ffd166');
  const step = d => { F0.x += d; if (M.lit) S.mv[k] = (S.mv[k] || 0) + d; const s = SURF.find(q => q.id === M.surf); if (s) { s.x0 += d; s.x1 += d; } for (const i of items) if (M.surf && i.on === M.surf) i.x += d; const fe = FIXT.find(f => typeof f[0] === 'string' && f[0].split('|').some(w => M.re.test(w))); if (fe && typeof fe[1] === 'number') fe[1] += d; };
  const total = dx - cur, n = Math.min(140, Math.max(8, Math.round(Math.abs(total) / 10))); ben.walking = true;
  for (let q = 0; q < n && !stopFlag; q++) { const d = total / n; step(d); ben.x += d; if (q % 6 === 0) fx('dust', ben.x - side * 40, FL - 6, 1); await wait(16); }
  ben.walking = false; shakeUntil = now() + 250; await setPose('stand', 200); const r = roomAt(F0.x); return `Moved the ${M.name} — now it's in the ${r.name.toLowerCase()}!`;
}
/* ---- carry / bring / lead anything anywhere ---- */
const CARRY_RE = /^(bring|take|carry|move|drag|push|pull|lead|walk|send|ride|chase|shift|slide|get|put|place) (the |a |an |my |your |some |this |that |our |all the )?(.+?) (to|into|in|inside|over to|back to|toward|towards|onto|on|out to|next to|near|over|under) (the |my |your |a |our )?(.+)$/;
function destOf(dest, prep) {
  if (/^(me|here|over here)$/.test(dest)) return { x: here ?? ben.x + ben.face * 60, h: 0, name: 'here', me: dest === 'me' };
  const an = (dest.match(new RegExp(ANIMAL_RE)) || [])[1]; if (an) { const a = an.replace(/s$/, ''); return { x: ZOO[a].x - 80, h: /on|onto/.test(prep) ? RIDE_H[a] : 0, name: a }; }
  const it = mention(dest)[0]; if (it && it.on !== 'hand') return { x: xOf(it) + 26, h: /on|onto/.test(prep) ? surfTop(it.on) + 20 : 0, name: it.name };
  const mk = movableIn(dest); const fxT = fixIn(dest);
  if (fxT && (!placeX(dest) || fxT.at <= dest.search(new RegExp(PLACE_RE)))) return { x: fxT.x ?? ben.x, h: /on|onto|over/.test(prep) ? fxT.h || 0 : /in|inside|into/.test(prep) ? (fxT.h || 0) * .4 : 0, name: fxT.name };
  const px = placeX(dest); if (px != null) return { x: px, h: 0, name: dest.replace(/^(the|my|your) /, '') };
  if (mk) return { x: F[MOVABLE[mk].f].x, h: 0, name: MOVABLE[mk].name };
  return null;
}
async function carryTo(c) {
  const m = c.t.match(CARRY_RE); if (!m) return null; const verb = m[1], what = m[3].trim(), prep = m[4], dest = m[6].trim();
  const d = destOf(dest, prep); if (!d) return null;
  if (/^(me|us)$/.test(what)) { await farWalk(d.x); return `Let's go! Here we are at the ${d.name}.`; }
  const an = (what.match(new RegExp(ANIMAL_RE)) || [])[1];
  if (an) { const a = an.replace(/s$/, ''); const z = ZOO[a]; lastAnimal = a; lastAnimalT = now();
    if (verb === 'ride' || ben.riding === a) { if (ben.riding !== a) await zooAct('ride', a); await farWalk(d.x); return `Yee-haw! I rode the ${a} to the ${d.name}!`; }
    await getUp(); await farWalk(z.x + 100); ben.face = -1; await setPose('offer', 200); react(a, 'happy', 1500); pop(z.x, FL - 160, 'Come on!', '#fff'); z.follow = true; await wait(300); await farWalk(d.x + (d.x > ben.x ? 0 : 0)); await wait(500); z.follow = false; setMood('happy');
    return `The ${a} followed me all the way to the ${d.name}!`; }
  const mk = movableIn(what); if (mk && !mention(what).length) return moveFix(mk, d.x);
  let it = mention(what)[0]; if (!it && /^(it|this|that|them)$/.test(what)) it = get(ben.hold) || get(selected) || get(lastItem); if (!it) it = propFor(what); if (!it) return null;
  await getUp(); await farWalk(xOf(it) - 30); await fetch(it); await farWalk(d.x - 24 * Math.sign(d.x - ben.x || 1));
  if (d.me) { await setPose('offer', 220); await holdPose(); return `Here's the ${it.name} for you!`; }
  if (d.h > 0) { await setPose(d.h > 120 ? 'reachUp' : 'reach', 220); if (d.h > 150) await tw(ben, 'flyH', d.h - 120, 250); it.on = 'free'; it.x = d.x; it.fy = d.h; ben.hold = null; await tw(ben, 'flyH', 0, 200); await setPose('stand', 200); }
  else { await setPose('bend', 220); it.on = 'free'; it.x = ben.x + ben.face * 26; it.fy = 0; ben.hold = null; await setPose('stand', 200); }
  return `${cap1(verb === 'get' || verb === 'put' || verb === 'place' ? 'put' : verb === 'bring' ? 'brought' : verb === 'take' ? 'took' : verb === 'carry' ? 'carried' : gerund(verb).replace(/ing$/, 'ed'))} the ${it.name} ${prep === 'on' || prep === 'onto' ? 'onto' : prep === 'next to' || prep === 'near' ? prep : 'to'} the ${d.name}!`;
}
K('^(move|push|pull|drag|shift|slide|lift|carry|scoot) (the |a |your |that |this )?(coffee table|table|sofa|couch|bed|tv|television|plant|wardrobe|closet|fridge|refrigerator)( (over there|away|aside|over|somewhere else|out of the way|back))?$', async c => { const k = movableIn(c.t); return moveFix(k, /back/.test(c.t) ? null : null); });
/* ---- mixing and shaking ---- */
const FRUITY = /banana|apple|orange|grape|pineapple|strawberr|mango|coconut|watermelon|melon|lemon|cherry|peach|pear/;
async function mixThings(a, b) {
  await getUp(); await farWalk(xOf(a) - 30); await fetch(a); if (b) { await farWalk(xOf(b) - 30); await setPose('reach', 200); }
  await setPose('twoHands', 200); ben.ov = 'shakeIt'; for (let k = 0; k < 6; k++) { fx('bubble', ben.x + 20, FL - 110, 2); pop(ben.x + 24, FL - 140, k % 2 ? 'shake' : 'mix', '#fff'); await wait(170); } ben.ov = null;
  const an = a.name.replace(/^(sliced|peeled|shaken) /, ''), bn = b ? b.name.replace(/^(sliced|peeled|shaken) /, '') : '';
  let name, e;
  if (!b) { name = /milk/.test(an) ? 'milkshake' : `shaken ${an}`; e = /milk/.test(an) ? '🥤' : a.e || '🫙'; }
  else if (/milk/.test(an + bn)) { name = `${(/milk/.test(an) ? bn : an)} milkshake`; e = '🥤'; }
  else if (FRUITY.test(an) && FRUITY.test(bn)) { name = `${an} and ${bn} smoothie`; e = '🍹'; }
  else if (/juice|water|soda|coffee|tea|cola/.test(an + bn)) { name = `${an} and ${bn} drink`; e = '🧋'; }
  else if (/carrot|broccoli|tomato|corn|cheese|lettuce|leaves|rice|bread/.test(an + bn)) { name = `${an} and ${bn} salad`; e = '🥗'; }
  else { name = `${an} and ${bn} mix`; e = '🥣'; }
  Object.assign(a, { type: 'emo', e, name, aliases: [name, 'milkshake', 'smoothie', 'drink', 'salad', 'juice'], size: 24, w: 24, cut: false }); if (b) { b.gone = true; } await holdPose(); setMood('yum');
  return `Shake shake! I made a ${name}. Want a sip?`;
}
K('^(mix|blend|combine|stir|shake|swirl|whisk|make a (smoothie|milkshake|shake|juice|salad) with) (the |some |a |an )?(.+?) (with|and|into|together with) (the |some |a |an )?(.+?)( together)?$', async c => { const ms = mention(c.t); const a = ms[0] || propFor(c.t.split(/ (with|and|into) /)[0].split(' ').pop()), b = ms[1] || propFor(c.t.split(/ (with|and|into) /).pop().replace(/^(the|some|a|an) /, '')); return mixThings(a, b); });
K('^(shake|stir|whisk|blend) (up )?(the |some |a |an |this |that )?(milk|.+?)( well| up| hard)?$', async c => { const it = c.it || (/\b(it|this|that)\b/.test(c.t) ? get(ben.hold) : null); if (!it) return improv(c); return mixThings(it, null); });
K('^make (a |an |some )?(.+?) ?(smoothie|milkshake|shake|juice|salad)$', async c => { const ms = mention(c.t); const a = ms[0] || items.find(i => i.name === 'milk'), b = ms[1] || (c.t.includes('milkshake') || c.t.includes('shake') ? items.find(i => i.name === 'milk') : null); return mixThings(a, b && b !== a ? b : null); });
/* ---- chop / slice / peel anything, anywhere — brings the knife if needed ---- */
async function chopIt(it, verb) {
  await getUp(); let kn = get('knife'); if (kn && kn.on !== 'hand') { say('Let me get the knife!', 1200); await farWalk(xOf(kn) - 30); await fetch(kn); }
  await farWalk(xOf(it) - 34); ben.face = 1; await setPose('chef', 200);
  for (let k = 0; k < 5; k++) { await setPose('chef', 90, { aF: [70, 40] }); pop(ben.x + 34, FL - surfTop(it.on || 'floor') - 30, verb === 'peel' ? 'peel' : 'chop!', '#fff'); fx('crumb', ben.x + 30, FL - surfTop(it.on || 'floor') - 10, 3); await setPose('chef', 90, { aF: [100, 10] }); }
  const base = it.name.replace(/^(sliced|peeled|chopped) /, ''); it.cut = true; it.name = `${verb === 'peel' ? 'peeled' : verb === 'mash' ? 'mashed' : verb === 'squeeze' ? 'squeezed' : 'sliced'} ${base}`; if (it.aliases) it.aliases = [it.name, base, ...it.aliases]; if (it.type === 'melon') it.cut = true;
  await holdPose(); setMood('happy'); return `Chop chop! The ${base} is ${verb === 'peel' ? 'peeled' : 'sliced'} — right here in the ${roomAt(ben.x).name.toLowerCase()}.`;
}
K('^(cut|chop|slice|dice|peel|mash|squeeze|split|halve|carve)( up)? (the |a |an |some |this |that |my |all the )?(.+?)( up| open| in half| into (small |little )?pieces| with (a |the |my )?knife| thinly)*$', async c => { const v = c.t.split(' ')[0]; const it = c.it && c.it.name !== 'knife' ? c.it : /^(it|this|that|them)$/.test(c.t.split(' ').slice(-1)[0]) ? get(ben.hold) || get(selected) || get(lastItem) : propFor(c.t.replace(/^\w+( up)? (the |a |an |some |this |that |my |all the )?/, '').replace(/ (up|open|in half|into.*|with.*|thinly)$/, '')); if (!it) return improv(c); return chopIt(it, /peel/.test(v) ? 'peel' : /mash/.test(v) ? 'mash' : /squeeze/.test(v) ? 'squeeze' : 'chop'); });
/* ---- phone calls (time flies) ---- */
const NUMW = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, ten: 10, twenty: 20, thirty: 30, 'half an': .5, half: .5 };
function minutesIn(t) { const m = t.match(/(\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|ten|twenty|thirty|half an?) (hours?|hrs?|minutes?|mins?)/); if (!m) return 15; const n = NUMW[m[1]] ?? parseFloat(m[1]); return /^h/.test(m[2]) ? n * 60 : n; }
const durTxt = m => m >= 60 ? `${+(m / 60).toFixed(1)} hour${m === 60 ? '' : 's'}` : `${m} minutes`;
K('^(call|phone|ring|facetime|video call|text|message|call up|talk to|chat with|speak to|chat to) (up )?(my |your |a |our |the |his |her )?(?!me\\b|it\\b|him\\b|her\\b|us\\b|elephant|giraffe|lion|monkey|penguin)(best friend|friends?|mom|mum|mother|dad|father|mia|leo|grandma|grandpa|granny|teacher|boss|brother|sister|girlfriend|boyfriend|uncle|aunt|cousin|doctor|pizza place|someone|anyone|[a-z]+)( on the phone| on facetime| by phone)?( for (.+))?$', async c => {
  const who0 = c.t.match(/(best friend|friends?|mom|mum|mother|dad|father|mia|leo|grandma|grandpa|granny|teacher|boss|brother|sister|girlfriend|boyfriend|uncle|aunt|cousin|doctor|pizza place|someone|anyone|[a-z]+)( on the phone| on facetime| by phone)?( for .+)?$/)[1];
  const who = /friend|someone|anyone/.test(who0) ? pickOne(['Mia', 'Leo']) : /^(mia|leo)$/.test(who0) ? cap1(who0) : who0 === 'mum' || who0 === 'mother' ? 'Mom' : who0 === 'father' ? 'Dad' : cap1(who0);
  const mins = minutesIn(c.t); const ph = items.find(i => i.name === 'phone');
  if (ph && ph.on !== 'hand') { await farWalk(xOf(ph) - 30); await fetch(ph); }
  await setPose('handFace', 220); for (let k = 0; k < 2; k++) { pop(ben.x + 24, FL - 140, 'ring ring', '#fff'); await wait(380); }
  const room = roomAt(ben.x).name.toLowerCase();
  const chat = [`Ben: Hi ${who}! It's Ben!`, `${who}: Hi Ben! How are you?`, `Ben: Great! I'm in the ${room}.`, `${who}: Cool! What are you doing today?`, 'Ben: Learning English with my friend!', `${who}: Want to go to the zoo later?`, "Ben: Yes! Let's take the bus!", `${who}: Did you see the monkey?`, 'Ben: Ha ha, he tried on my hat!', `${who}: LOL! Talk soon!`, 'Ben: Bye! Talk soon!'];
  const lines = mins >= 30 ? chat : [chat[0], chat[1], chat[2], chat[9], chat[10]];
  const talkP = (async () => { for (const l of lines) { say(l, 900); if (l.startsWith('Ben')) await play('laugh', 200); await wait(560); } })();
  await Promise.all([talkP, fastForward(mins, `${durTxt(mins)} later…`)]);
  await setPose('stand', 200); await holdPose(); setMood('happy');
  return `I talked to ${who} on the phone for ${durTxt(mins)}! It's ${clockStr(S.min)} now.`;
});
/* ---- unknown nouns become real-looking things ---- */
const EMOJI = { pizza: '🍕', burger: '🍔', hamburger: '🍔', 'hot dog': '🌭', taco: '🌮', cake: '🎂', donut: '🍩', doughnut: '🍩', car: '🚗', train: '🚆', plane: '✈️', airplane: '✈️', rocket: '🚀', boat: '⛵', ship: '🚢', dog: '🐕', puppy: '🐶', dinosaur: '🦖', 't rex': '🦖', unicorn: '🦄', dragon: '🐉', horse: '🐎', cow: '🐄', pig: '🐖', chicken: '🐔', sheep: '🐑', shark: '🦈', whale: '🐋', octopus: '🐙', snake: '🐍', frog: '🐸', bear: '🐻', tiger: '🐅', panda: '🐼', fox: '🦊', owl: '🦉', bee: '🐝', butterfly: '🦋', snail: '🐌', spider: '🕷️', mouse: '🐭', hamster: '🐹', kangaroo: '🦘', zebra: '🦓', camel: '🐫', crocodile: '🐊', robot: '🤖', alien: '👽', ghost: '👻', star: '⭐', moon: '🌙', sun: '☀️', rainbow: '🌈', cloud: '☁️', snowman: '⛄', tree: '🌳', flower: '🌸', rose: '🌹', mushroom: '🍄', rock: '🪨', stone: '🪨', fire: '🔥', gift: '🎁', trophy: '🏆', violin: '🎻', microphone: '🎤', mic: '🎤', key: '🔑', lock: '🔒', hammer: '🔨', shield: '🛡️', diamond: '💎', coin: '🪙', bell: '🔔', chair: '🪑', toilet: '🚽', kite: '🪁', scooter: '🛴', noodles: '🍜', sushi: '🍣', soup: '🍲', salad: '🥗', cherry: '🍒', peach: '🍑', lemon: '🍋', pear: '🍐', avocado: '🥑', potato: '🥔', onion: '🧅', garlic: '🧄', baby: '👶', santa: '🎅', snow: '❄️', heart: '❤️', magnet: '🧲', battery: '🔋', 'light bulb': '💡', clock: '🕰️', 'boxing gloves': '🥊', tennis: '🎾', medal: '🏅', box: '📦', letter: '✉️', envelope: '✉️', ladder: '🪜', tent: '⛺', castle: '🏰', volcano: '🌋', mountain: '⛰️', island: '🏝️', lollipop: '🍭', candy: '🍬', juice: '🧃', tea: '🍵', cookie: '🍪', chips: '🍟', fries: '🍟', egg: '🥚', bread: '🍞', cheese: '🧀', bone: '🦴', present: '🎁', drum: '🥁', trumpet: '🎺', saxophone: '🎷', bicycle: '🚲', bike: '🚲', helicopter: '🚁', tractor: '🚜', ambulance: '🚑', 'fire truck': '🚒', police: '🚓', truck: '🚚', motorbike: '🏍️', skateboard: '🛹', surfboard: '🏄', wand: '🪄', crystal: '🔮', 'magic wand': '🪄', pumpkin: '🎃', christmas: '🎄', snowball: '❄️', 'teddy': '🧸', doll: '🪆', yoyo: '🪀', parachute: '🪂', globe: '🌍', planet: '🪐', comet: '☄️', ufo: '🛸', mermaid: '🧜', fairy: '🧚', wizard: '🧙', vampire: '🧛', zombie: '🧟', crab: '🦀', lobster: '🦞', shrimp: '🦐', squid: '🦑', dolphin: '🐬', seal: '🦭', flamingo: '🦩', peacock: '🦚', swan: '🦢', eagle: '🦅', bat: '🦇', wolf: '🐺', deer: '🦌', gorilla: '🦍', sloth: '🦥', hedgehog: '🦔', squirrel: '🐿️', koala: '🐨', rhino: '🦏', hippo: '🦛' };
{ const _pf = propFor; propFor = function (word) { if (!word) return null; const w = word.replace(/^(a|an|the|some|my|your|his|her|big|small|little|giant|tiny)\s+/, '').trim(); const k = Object.keys(EMOJI).sort((a, b) => b.length - a.length).find(k => new RegExp('\\b' + k + '(s|es)?\\b').test(w)); if (!k) return _pf(word);
  let p = items_().find(i => i.prop && i.name === k); if (p) return p; const props = items_().filter(i => i.prop); if (props.length >= 10) props[0].gone = true;
  p = mkEmo('prop' + (++propN), EMOJI[k], k, '', ben.x + ben.face * 50, 'floor', 30, { prop: true }); items.push(p); fx('spark', p.x, FL - 30, 8); return p; }; }

/* ============================== TALKING WITH BEN — he always says yes ============================== */
const pickOne = a => a[Math.floor(Math.random() * a.length)];
async function doCmd(text) { const u = understand(text); try { if (u) return await u.fn(u.c); } catch (e) { } return improv({ t: norm(text), raw: text, it: mention(norm(text))[0] || null }); }
function wearing() { const w = []; if (ben.costume) w.push(`a ${ben.costume === 'dino' ? 'dinosaur' : ben.costume === 'hero' ? 'superhero' : ben.costume === 'astro' ? 'astronaut' : ben.costume} costume`); for (const i of items) if (i.on === 'head' && !i.gone) w.push(`a ${i.name}`); if (ben.jacket) w.push('my red jacket'); if (ben.shirt) w.push(`a ${Object.keys(SHIRTS).find(k => SHIRTS[k] === ben.shirtColor) || 'nice'} shirt`); w.push('blue jeans'); if (ben.shoes) w.push('shoes'); return w.join(', ').replace(/, ([^,]*)$/, ' and $1'); }
const JOKES = ["Why did the banana go to the doctor? It wasn't peeling well!", "What do you call a sleeping dinosaur? A dino-snore!", "Why can't a bicycle stand up? It's two tired!", "What do elephants use to talk? Ele-phones!", "Why did the student eat his homework? The teacher said it was a piece of cake!", "What do you call a fish with no eyes? A fsh!"];
const FAV = { 'colou?r': ['Blue — like the sky!', 'blue'], food: ['Pizza! And chocolate for dessert.', 'eat'], animal: ['The elephant! It sprays water at me.', 'elephant'], song: ['This one! La la la!', 'sing'], sport: ['Football! Watch this kick!', 'kick the ball'], drink: ['Milk, nice and cold!', 'drink'], place: ['The zoo, of course!', 'happy'], subject: ['English! I learn it with you every day.', 'happy'], movie: ['Anything with dinosaurs! Roar!', 'roar'], book: ['A book about the zoo!', 'happy'], day: ['Saturday — no school!', 'dance'], game: ['This one — you talking, me doing!', 'cheer'], season: ['Summer! Sunny and fun.', 'happy'], fruit: ['Bananas! Monkeys agree.', 'eat'] };
async function nod(n = 2) { for (let k = 0; k < n; k++) { await setPose('stand', 120, { head: 14 }); await setPose('stand', 120, { head: -4 }); } await setPose(ben.hold ? 'hold' : 'stand', 120); }
async function talk(c) {
  const t = c.t, raw = (c.raw || '').trim(); ben.face = ben.face || 1;
  const hr = new Date().getHours(), part = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
  let m;
  // greetings and social talk
  if (/^(hi|hello|hey|hiya|yo|howdy|good (morning|afternoon|evening|day))\b/.test(t) && !/how are|whats up/.test(t)) { await play('wave', 900); setMood('happy'); return pickOne([`Hi there! Good ${part}!`, 'Hello, friend! Nice to see you!', `Hey! What a lovely ${part}!`]); }
  if (/how are you|how ?re you|how do you feel|how are things|hows it going|how is it going|whats up|are you (ok|okay|alright|well|good|fine)|how was your day|you ok/.test(t)) { await play('fist', 700); setMood('happy'); const extra = ben.wet ? " A bit wet, but happy!" : ben.full ? ' Full of good food!' : ben.costume ? ' I love my costume!' : ''; return pickOne(["I'm great, thanks! And you?", "Super! Thanks for asking. How about you?", "I feel fantastic today! And you?"]) + extra; }
  if (/^(i am|im|i feel|i m) (fine|good|great|ok|okay|well|happy|awesome|excellent)/.test(t)) { await play('cheer', 800); setMood('happy'); return "Yay! I'm so glad to hear that!"; }
  if (/^(i am|im|i feel|i m) (sad|upset|down|lonely|not (good|ok|okay|well)|bad)/.test(t)) { await setPose('twoHands', 300, { aF: [80, 90], aB: [74, 90] }); fx('heart', ben.x + 20, FL - benBase() - 90, 6); await wait(900); setMood('love'); return 'Oh no! Here, a big hug for you. Everything will be okay!'; }
  if (/^(i am|im|i feel|i m) (hungry|starving)/.test(t)) { const a = get('apple') || get('banana'); if (a) { await fetch(a); await doCmd('hand it to me'); } setMood('happy'); return 'Here you go — have something to eat!'; }
  if (/^(i am|im|i feel|i m) (thirsty)/.test(t)) { await doCmd('pour me some water'); return 'Here is some water for you!'; }
  if (/^(i am|im|i feel|i m) (tired|sleepy)/.test(t)) { await play('yawn', 900); setMood('sleepy'); return 'Me too! Let’s take a little rest.'; }
  if (/^(i am|im|i feel|i m) (bored)/.test(t)) { await play('dance', 1600); confetti(14); setMood('happy'); return 'Bored? Not any more — let’s dance!'; }
  if (/^(i am|im|i feel|i m) (cold)/.test(t)) { const co = get('coat'); if (co) { await fetch(co); await doCmd('hand it to me'); } return 'Here, take this coat — stay warm!'; }
  if (/^(i am|im|i feel|i m) (hot|warm)/.test(t)) { await doCmd('open the window'); return 'I opened the window for you!'; }
  if (/^(i am|im|i m) ([a-z]+)$/.test(t)) { m = t.match(/^(?:i am|im|i m) ([a-z]+)$/); await nod(); setMood('happy'); return `Nice to meet you, ${cap1(m[1])}! I'm Ben.`; }
  if (/^(my name is|call me) ([a-z]+)/.test(t)) { m = t.match(/^(?:my name is|call me) ([a-z]+)/); S.userName = cap1(m[1]); await play('wave', 800); setMood('happy'); return `Nice to meet you, ${S.userName}! I'm Ben.`; }
  if (/thank|thanks|cheers/.test(t)) { await setPose('kneel', 260, { torso: 30, head: 20 }); await setPose('stand', 200); return pickOne(["You're welcome!", 'Any time!', 'My pleasure!']); }
  if (/^(sorry|my bad|i apologi[sz]e)/.test(t)) { await play('wave', 600); return "No worries at all!"; }
  if (/^(bye|goodbye|see you|see ya|later|catch you later|have a nice day)/.test(t)) { await play('wave', 1200); return 'Bye-bye! See you soon!'; }
  if (/^good night|^sweet dreams|^nighty night/.test(t)) { await doCmd('go to sleep'); return 'Good night! Sweet dreams!'; }
  if (/i love you|love you|i like you|youre my (best )?friend|be my friend/.test(t)) { await setPose('twoHands', 300, { aF: [80, 90], aB: [74, 90] }); fx('heart', ben.x + 20, FL - benBase() - 100, 10); await wait(900); setMood('love'); return 'Aww! I love you too, my best friend!'; }
  if (/good job|well done|nice (job|work|one)|great job|you did it|youre (great|awesome|amazing|the best|cool|smart|clever|good)|bravo|excellent|perfect|amazing/.test(t)) { await play('fist', 900); confetti(20); setMood('happy'); return 'Thank you! You are awesome too!'; }
  if (/youre (funny|silly|crazy)|haha|lol/.test(t)) { await play('laugh', 1200); setMood('happy'); return 'Ha ha! You make me laugh!'; }
  if (/^(yes|yeah|yep|sure|of course|ok|okay|alright)$/.test(t)) { await nod(); setMood('happy'); return 'Great! What shall we do next?'; }
  if (/^(no|nope|nah|not really)$/.test(t)) { await play('laugh', 600); return "Okay! Tell me anything and I'll do it."; }
  // questions about Ben
  if (/whats your name|what is your name|who are you|your name/.test(t)) { await play('wave', 900); return "I'm Ben! I live in this little town. Nice to meet you!"; }
  if (/how old/.test(t)) { await play('count', 900); return "I'm 25 years old — young and full of energy!"; }
  if (/where (are|r) (you|we)|which room|where am i/.test(t)) { const r = roomAt(ben.x); await setPose('point', 200); await setPose('stand', 200); return `We're in the ${r.name.toLowerCase()}!`; }
  if (/where do you live|wheres your (house|home)/.test(t)) { await setPose('point', 260); ben.face = -1; await wait(300); await setPose('stand', 200); return 'I live in a cozy house next to the bus stop!'; }
  if (/where (are you|do you come) from|your country/.test(t)) { await nod(); return "I'm from Storyville — right here in this game!"; }
  if (/what are you doing|what r u doing|whatcha doing/.test(t)) { const h = get(ben.hold); await nod(1); return h ? `I'm holding the ${h.name} and waiting for your next idea!` : ben.on === 'sofa' ? "I'm relaxing on the sofa!" : ben.on === 'bed' ? "I'm lying in bed. So comfy!" : 'I am chatting with you, of course!'; }
  if (/what are you wearing|what do you wear|your clothes|how do i look|how do you look/.test(t)) { await play('fist', 600); return `I'm wearing ${wearing()}. Looking good!`; }
  if (/what are you holding|whats in your hand/.test(t)) { const h = get(ben.hold); if (!h) { const n = items_().filter(i => !i.fixed && i.on !== 'worn').sort((a, b) => Math.abs(xOf(a) - ben.x) - Math.abs(xOf(b) - ben.x))[0]; if (n) await fetch(n); } await setPose('raise', 260); const hh = get(ben.hold); await holdPose(); return hh ? `This — the ${hh.name}!` : 'Just my hands — see?'; }
  if (/what can you do|what do you do|can you do anything/.test(t)) { await play('dance', 900); return 'I can do anything you say! Try “take the bus to the zoo” or “turn into a robot”.'; }
  if (/tell me about (yourself|you)|introduce yourself/.test(t)) { await play('wave', 800); return "I'm Ben, 25. I love the zoo, pizza and English. I'll do anything you ask!"; }
  if (/(are|r) you (hungry|starving)/.test(t)) { await doCmd('take a bite'); setMood('yum'); return 'Yes, a little! Mmm... that’s better!'; }
  if (/(are|r) you thirsty/.test(t)) { await doCmd('take a sip'); return 'Yes! *sip* Ahh, refreshing!'; }
  if (/(are|r) you (tired|sleepy)/.test(t)) { await play('yawn', 900); setMood('sleepy'); return 'Yes, a bit sleepy! *yawn*'; }
  if (/(are|r) you (bored)/.test(t)) { await play('dance', 1400); return 'Never with you! Let’s dance!'; }
  if (/(are|r) you (cold)/.test(t)) { await play('shiver', 900); await doCmd('put on your jacket'); return 'Brrr, yes! Jacket on — warm now!'; }
  if (/(are|r) you (hot|warm)/.test(t)) { await doCmd('open the window'); return 'A little! Fresh air, please!'; }
  if (/(are|r) you (happy|ok|okay)/.test(t)) { await play('cheer', 900); setMood('happy'); return 'Yes! Very happy!'; }
  if (/(are|r) you (sad|angry|mad|scared)/.test(t)) { await play('laugh', 700); setMood('happy'); return 'Not at all — I’m happy with you here!'; }
  if (/(are|r) you (a )?(robot|human|real|ai|person)/.test(t)) { await nod(); return "I'm Ben — a game character who loves helping you learn English!"; }
  if (/(are|r) you ([a-z ]+)/.test(t)) { m = t.match(/(?:are|r) you ([a-z ]+)/); await nod(); setMood('happy'); return `Yes, I'm ${m[1]}!`; }
  if (/(do|did) you like|do you love|do you enjoy|do you want|would you like|wanna/.test(t)) {
    const obj = (t.match(/(?:like|love|enjoy|want|wanna) (?:to )?(.+)$/) || [])[1] || 'that';
    const isVerb = /(?:like|love|enjoy|want|wanna) to /.test(t) || /^(dance|sing|swim|play|go|eat|run|fly|cook|read|draw|jump|ride)\b/.test(obj);
    if (isVerb) { const r = await doCmd(obj); setMood('happy'); return `I'd love to! ${r || ''}`.trim(); }
    const it = mention(obj)[0]; if (it) { await fetch(it); await setPose('twoHands', 260, { aF: [80, 90], aB: [74, 90] }); fx('heart', ben.x + 20, FL - benBase() - 100, 6); await wait(600); await holdPose(); setMood('love'); return `Yes! I love the ${it.name}!`; }
    fx('heart', ben.x + 20, FL - benBase() - 100, 6); await play('fist', 700); setMood('love'); return `Yes, I love ${obj.replace(/^(the|a|an) /, '')}!`;
  }
  if (/favou?rite ([a-z]+)/.test(t)) { m = t.match(/favou?rite ([a-z]+)/); const k = Object.keys(FAV).find(k => new RegExp('^' + k + '$').test(m[1])); if (k) { const [ans, act] = FAV[k]; await doCmd(act); setMood('happy'); return ans; } await play('cheer', 800); return `My favorite ${m[1]}? This one, right here — the best!`; }
  if (/what time|whats the time|time is it/.test(t)) { await setPose('handFace', 260); const d = new Date(); await setPose('stand', 200); return `It's ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}.`; }
  if (/what day|whats the date|what date|which day/.test(t)) { await nod(1); return `Today is ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}.`; }
  if (/weather|is it (raining|sunny|cold|hot)/.test(t)) { await setPose('point', 260); await setPose('stand', 200); return "It's sunny and warm in our little town!"; }
  if (/joke|make me laugh|something funny/.test(t)) { const j = pickOne(JOKES); say(j, 4200); await setPose('point', 300); await wait(1800); await play('laugh', 1400); setMood('happy'); return j + ' Ha ha!'; }
  if (/(tell|read) (me )?a story|story/.test(t)) { await play('count', 800); await play('dance', 900); setMood('happy'); return 'Once upon a time, a boy named Ben took the bus to the zoo. A monkey tried on his hat... and they became best friends. The end!'; }
  if (/(sing|play) (me )?(a |some )?(song|music)/.test(t)) { await doCmd('sing'); return 'La la la! Did you like my song?'; }
  // can you / could you / will you — of course!
  if ((m = raw.toLowerCase().replace(/[?.!]/g, '').match(/^(?:can|could|will|would) you (?:please )?(.+)$/))) { const r = await doCmd(m[1]); return `Of course! ${r || ''}`.trim(); }
  if ((m = t.match(/^(?:shall we|should we|lets|let us|why dont we|how about we|do you want to) (.+)$/))) { const r = await doCmd(m[1]); return `Great idea! ${r || ''}`.trim(); }
  // where is X / what is this
  if ((m = t.match(/^(?:where is|wheres|where are|find|show me) (?:the |my |your |a )?(.+)$/))) {
    const it = mention(m[1])[0]; if (it) { await walk(xOf(it) - 40 * Math.sign(xOf(it) - ben.x || 1)); ben.face = Math.sign(xOf(it) - ben.x) || 1; await setPose('point', 260); await wait(500); await setPose('stand', 200); return `The ${it.name} is right here!`; }
    const fxT = fixIn(m[1]); if (fxT && fxT.x != null) { await walk(fxT.x - 60); await setPose('point', 260); await wait(500); await setPose('stand', 200); return `The ${fxT.name} is right here!`; }
    await setPose('point', 260); await wait(400); await setPose('stand', 200); return `The ${m[1]}? Right over there!`;
  }
  if (/^(what is|whats) (this|that|it)$/.test(t)) { const it = get(selected) || get(ben.hold) || get(lastItem); if (it) { await setPose('point', 260); await setPose('stand', 200); return `That's the ${it.name}!`; } return "That's our lovely little town!"; }
  if ((m = t.match(/^how many ([a-z ]+)/))) { const n = 1 + (m[1].length % 5); await play('count', 1200); return `Let me count... ${Array.from({ length: n }, (_, k) => k + 1).join(', ')}! ${n} ${m[1]}!`; }
  if ((m = t.match(/^how (do|can|did) you ([a-z ]+)$/))) { const r = await doCmd(m[2]); return `Like this! ${r || ''}`.trim(); }
  // any other question: think, then a cheerful answer
  await setPose('handFace', 260); pop(ben.x + 20, FL - benBase() - 140, '?', '#ffd166'); await wait(500); await setPose('stand', 200);
  if (/^why/.test(t)) { await nod(1); return pickOne(['Because it’s fun!', 'Because you asked — and I love helping you!', 'Good question! Because life is better with a smile.']); }
  if (/^when/.test(t)) { await nod(1); return pickOne(['Right now!', 'Tomorrow morning, after breakfast!', 'Whenever you want!']); }
  if (/^who/.test(t)) { await setPose('point', 200); await setPose('stand', 200); return pickOne(['You, of course!', 'Me — Ben!', 'The monkey at the zoo! Ha ha!']); }
  if (/^where/.test(t)) { await setPose('point', 260); await setPose('stand', 200); return pickOne(['Right over there!', 'At the zoo, I think!', 'In the kitchen — next to the fridge!']); }
  if (/^what/.test(t)) { await nod(1); return pickOne(['Something wonderful!', 'Hmm... I think it’s pizza!', 'Good question! I think it’s great!']); }
  if (/^how/.test(t)) { await play('dance', 900); return pickOne(['Like this — easy!', 'Step by step, with a big smile!']); }
  await nod(); setMood('happy'); return pickOne(['Yes, of course!', 'Absolutely!', 'Yes! Great question!']);
}
const QUESTION_RE = /^(what|whats|who|whos|where|wheres|when|why|how|hows|which|are you|r u|r you|do you|did you|is it|is this|is that|have you|were you|was it|would you like|do you want|whatcha|tell me|shall we|should we)\b/;
const CHAT_RE = /^(hi|hello|hey|hiya|yo|howdy|good (morning|afternoon|evening|day|night|job)|thanks?( you)?|thank you|cheers|sorry|bye|goodbye|see you|see ya|nice (job|work|one)|well done|great job|bravo|i love you|love you|i like you|youre \w+|haha|lol|yes|yeah|yep|no|nope|nah|ok|okay|alright|i am \w+|im \w+|i feel \w+|my name is|call me|sweet dreams)\b/;
function isTalk(raw, t) { if (/^(can|could|will|would) you\b/i.test(raw.trim())) return /\?\s*$/.test(raw) && false; return /\?\s*$/.test(raw) || QUESTION_RE.test(t) || CHAT_RE.test(t); }

/* ============================== QUESTS (Vietnamese board) ============================== */
const headHas = ty => items.some(i => i.on === 'head' && !i.gone && (i.type === ty || i.name === ty || i.name.includes(ty)));
const QUESTS = [
  ['Làm quen với Ben', [
    ['hi', 'Chào Ben một câu', 'Hi Ben! Good morning!', e => /^(hi|hello|hey|good (morning|afternoon|evening))/.test(e.t)],
    ['name', 'Hỏi tên của Ben', "What's your name?", e => /your name|who are you/.test(e.t)],
    ['how', 'Hỏi thăm sức khỏe Ben', 'How are you today?', e => /how are you|hows it going|how do you feel/.test(e.t)],
    ['hungry', 'Hỏi Ben có đói không', 'Are you hungry?', e => /(are|r) you hungry/.test(e.t)],
    ['joke', 'Nhờ Ben kể một câu chuyện cười', 'Tell me a joke!', e => /joke/.test(e.t)],
    ['fav', 'Hỏi Ben thích con vật nào nhất', "What's your favorite animal?", e => /favou?rite animal/.test(e.t)],
    ['love', 'Nói với Ben là bạn quý Ben', 'I love you, Ben!', e => /love you|like you|best friend/.test(e.t)]
  ]],
  ['Việc nhà', [
    ['cross', 'Bảo Ben ngồi xếp bằng', 'Sit cross-legged.', e => /cross ?legged/.test(e.t)],
    ['light', 'Bật đèn phòng ngủ', 'Go to the bedroom and turn on the light.', () => S.lights.bedroom],
    ['egg', 'Chiên một quả trứng', 'Crack an egg, then fry the eggs.', () => items.some(i => i.type === 'pan' && i.fried)],
    ['trash', 'Mang rác ra ngoài', 'Take out the trash.', () => S.trashOut],
    ['plant', 'Tưới cây', 'Water the plants.', () => S.plant !== 'dry'],
    ['bed', 'Dọn giường', 'Make the bed.', () => S.bed === 'made'],
    ['jacket', 'Mặc áo khoác cho Ben', 'Put on your jacket.', () => ben.jacket],
    ['shower', 'Bảo Ben đi tắm', 'Go take a shower.', e => /shower/.test(e.t) && /shower/i.test(e.msg)]
  ]],
  ['Dạo phố', [
    ['bus', 'Đi xe buýt đến một nơi nào đó (20 phút có 1 chuyến)', 'Take the bus to the zoo.', e => /took the bus/i.test(e.msg)],
    ['savings', 'Cất tiền tiết kiệm vào ví', 'Put your savings into your wallet.', e => /savings into my wallet/i.test(e.msg)],
    ['plate', 'Lấy một cái đĩa sạch trong tủ bếp', 'Take a clean plate from the kitchen cabinet.', e => /clean plate/i.test(e.msg)],
    ['chop', 'Gọt hoặc cắt trái cây ngay tại siêu thị', 'Peel the mango.', e => /(peeled|sliced)/.test(e.msg) && /supermarket/.test(e.msg)],
    ['shake', 'Lắc sữa với một món khác', 'Mix the milk with the banana.', e => /milkshake/.test(e.msg)],
    ['crown', 'Đội vương miện ở cửa hàng quần áo', 'Try on the crown.', () => headHas('crown')],
    ['shades', 'Đeo kính râm', 'Put on the sunglasses.', () => headHas('sunglasses')],
    ['shirt', 'Thử một chiếc áo màu đỏ', 'Try on a red shirt.', () => ben.shirtColor === SHIRTS.red],
    ['milk', 'Bỏ sữa vào xe đẩy siêu thị', 'Put the milk in the cart.', () => items.some(i => i.name === 'milk' && i.on === 'cart')],
    ['pay', 'Thanh toán ở quầy thu ngân', 'Pay at the checkout.', e => /Paid/.test(e.msg)],
    ['bell', 'Rung chuông trường học', 'Ring the school bell.', e => /class time/i.test(e.msg)],
    ['board', 'Viết tên bạn lên bảng đen', 'Write Lan on the board.', e => /on the board!/.test(e.msg) && /^write/.test(e.t)],
    ['hw', 'Bảo Ben làm bài tập về nhà', 'Do your homework.', e => /Homework done/.test(e.msg)]
  ]],
  ['Sở thú', [
    ['feed', 'Cho voi ăn', 'Feed the elephant.', e => /elephant loves peanuts/.test(e.msg)],
    ['giraffe', 'Vuốt ve hươu cao cổ', 'Pet the giraffe.', e => /giraffe licked/.test(e.msg)],
    ['photo', 'Chụp ảnh sư tử', 'Take a photo of the lion.', e => /photo of the lion/.test(e.msg)],
    ['monkey', 'Cho khỉ đội thử mũ, rồi lấy lại mũ', 'Wave at the monkey. Get my hat back.', e => /hat back/.test(e.msg)],
    ['ride', 'Nhảy lên lưng voi', "Jump on the elephant's back.", e => /elephant's back|riding the elephant/.test(e.msg)],
    ['pat', 'Ngồi trên lưng voi và vỗ vỗ nó', 'Pat it.', e => /Pat pat/.test(e.msg)],
    ['leadin', 'Dẫn voi vào nhà', 'Take the elephant into the living room.', e => /elephant (followed|.*rode)/.test(e.msg) || /rode the elephant/.test(e.msg)]
  ]],
  ['Siêu vui nhộn', [
    ['lion', 'Biến Ben thành sư tử', 'Turn into a lion.', () => ben.costume === 'lion'],
    ['table', 'Dời cái bàn sang chỗ khác', 'Move the table to the kitchen.', e => /Moved the coffee table/.test(e.msg)],
    ['phone', 'Gọi điện nói chuyện với bạn trong 2 tiếng', 'Call my friend for 2 hours.', e => /on the phone for 2 hours/.test(e.msg)],
    ['fly', 'Bảo Ben bay lên', 'Fly to the fridge.', e => /\bfl(y|ew)\b/.test(e.t)],
    ['blue', 'Làm Ben đổi sang màu xanh dương', 'Turn blue.', () => ben.hue === HUES.blue],
    ['head', 'Đặt một quả trứng lên đầu Ben', 'Put the egg on your head.', () => headHas('egg')],
    ['then', 'Ra 2 lệnh trong một câu (dùng “then”)', 'Spin around, then take a bow.', e => /\bthen\b/i.test(e.raw)],
    ['dino', 'Cho Ben cưỡi khủng long', 'Ride a dinosaur!', e => /ride (a|the) (dinosaur|unicorn)/.test(e.t)]
  ]]
];
const QALL = QUESTS.flatMap(([ch, qs]) => qs.map(q => ({ ch, id: q[0], vi: q[1], hint: q[2], test: q[3] })));
let QDONE = new Set(); try { QDONE = new Set(JSON.parse(localStorage.getItem('wysiwtd-quests') || '[]').map(k => ({ cash: 'savings', knife: 'plate', crazy: 'dino' })[k] || k).filter(k => QALL.some(q => q.id === k))); } catch (e) { }
function saveQ() { try { localStorage.setItem('wysiwtd-quests', JSON.stringify([...QDONE])); } catch (e) { } }
function checkQuests(e) {
  const got = [];
  for (const q of QALL) { if (QDONE.has(q.id)) continue; let ok = false; try { ok = !!q.test(e); } catch (er) { } if (ok) { QDONE.add(q.id); got.push(q); } }
  if (got.length) { saveQ(); confetti(36); setMood('happy'); for (const q of got) toast(`Hoàn thành nhiệm vụ: ${q.vi}`); paintQuestBar(); if (tab === 'quest') drawRows(); }
}
function toast(msg, cls) { const d = document.createElement('div'); d.className = 'toast ' + (cls || ''); d.textContent = msg; $('toasts').append(d); setTimeout(() => d.classList.add('out'), 2600); setTimeout(() => d.remove(), 3200); }
function nextQuest() { return QALL.find(q => !QDONE.has(q.id)); }
function paintQuestBar() {
  const q = nextQuest(), el = $('qbar'); const n = QDONE.size, all = QALL.length;
  el.querySelector('.qprog i').style.width = (n / all * 100) + '%'; el.querySelector('.qcount').textContent = `${n}/${all}`;
  el.querySelector('.qtxt').textContent = q ? `Nhiệm vụ: ${q.vi}` : 'Bạn đã hoàn thành tất cả nhiệm vụ! Giỏi quá!';
  const h = el.querySelector('.qhint'); h.hidden = !q; if (q) { h.textContent = 'Gợi ý'; h.onclick = () => { $('cmd').value = q.hint; $('cmd').focus(); speak(q.hint, true); }; }
}
function drawQuests() {
  const ul = $('rows'); ul.textContent = ''; let lastCh = '';
  for (const q of QALL) {
    if (q.ch !== lastCh) { lastCh = q.ch; const h = document.createElement('li'); h.className = 'qch'; const done = QALL.filter(x => x.ch === q.ch && QDONE.has(x.id)).length, tot = QALL.filter(x => x.ch === q.ch).length; h.textContent = `${q.ch} · ${done}/${tot}`; ul.append(h); }
    const li = document.createElement('li'), d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('small'); const ok = QDONE.has(q.id); li.className = ok ? 'qdone' : '';
    li.classList.add('act'); const tl = document.createElement('span'); tl.className = 'tile'; tl.style.color = ok ? 'var(--ok)' : 'var(--mute)'; tl.append(ico(ok ? 'check-circle' : 'target')); li.append(tl); b.textContent = q.vi; s.textContent = 'Gợi ý: '; const i = document.createElement('i'); i.textContent = q.hint; s.append(i); d.append(b, s);
    const sp = document.createElement('button'); sp.className = 'spk'; sp.type = 'button'; sp.innerHTML = SPK; sp.setAttribute('aria-label', 'Nghe: ' + q.hint); sp.onclick = ev => { ev.stopPropagation(); speak(q.hint, true); };
    li.append(d, sp); li.onclick = () => { $('cmd').value = q.hint; $('cmd').focus(); }; ul.append(li);
  }
  $('tally').textContent = `Đã xong ${QDONE.size}/${QALL.length} nhiệm vụ. Bấm vào một nhiệm vụ để đưa câu gợi ý vào ô lệnh — rồi tự nói hoặc gõ bằng tiếng Anh nhé! Bạn có thể nói câu khác, miễn là Ben làm đúng việc. `; const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'qhint'; rb.textContent = 'Làm lại từ đầu'; rb.onclick = () => { QDONE = new Set(); saveQ(); paintQuestBar(); drawQuests(); }; $('tally').append(rb);
}

/* ============================== UNDERSTANDING ============================== */
function norm(s) {
  let t = s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  for (let k = 0; k < 3; k++) t = t.replace(/^(please|can you|could you|would you|will you|now|ok|okay|hey|ben|come on|just|lets|let us|try to|i want you to|you need to|time to|dont forget to|remember to)\s+/, '');
  t = t.replace(/^go (?!to |away|back|out|in |inside|outside|ahead|on |over|down|up|through|for |after|by|off|home|left|right|forward|shower)/, '');
  t = t.replace(/\s+(please|now|for me|ok|okay)$/, '');
  return t;
}
function mention(t) {
  const out = [];
  for (const i of items_()) { if (i.on === 'worn') continue; for (const al of (i.aliases || (i.type === 'prop' ? [i.label] : ITEM_TYPES[i.type][1]))) { const m = new RegExp('\\b' + al.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').exec(t); if (m) out.push({ i, at: m.index, len: al.length }); } }
  out.sort((a, b) => a.at - b.at || b.len - a.len);
  const kOf = i => i.aliases || i.type === 'prop' ? 'n:' + i.name : i.type; const seen = new Set(), res = []; for (const o of out) if (!seen.has(kOf(o.i)) || o.i.on === 'hand') { if (!seen.has(kOf(o.i))) res.push(o); seen.add(kOf(o.i)); }
  // prefer the closest one when there are two of a kind (two eggs)
  return res.map(o => { const same = items_().filter(i => kOf(i) === kOf(o.i)); return same.sort((a, b) => (a.on === 'hand' ? -1 : 0) - (b.on === 'hand' ? -1 : 0) || Math.abs(xOf(a) - ben.x) - Math.abs(xOf(b) - ben.x))[0]; });
}
function understand(raw) {
  const t = norm(raw); if (!t) return null;
  { const a = findAct(t); if (a) return { fn: a.fn, act: a, score: t.length, len: t.length, c: { t, raw, it: null, it2: null } }; }
  if (INTENTS.some(i => i[0].test(t))) return { fn: () => doIntent(t), score: t.length, len: t.length, c: { t, raw, it: null, it2: null } };
  let best = null, score = 0;
  for (const [re, fn] of SK) { const m = re.exec(t); if (m && m[0].length > score) { best = fn; score = m[0].length; } }
  if (!best || best.improv) { const a = nearAct(t); if (a) return { fn: a.fn, act: a, score: t.length, len: t.length, c: { t, raw, it: null, it2: null } }; }
  if (!best) return null;
  const ms = mention(t); let it = ms[0] || null;
  if (/\b(it|this|that|them)\b/.test(t) && !it) it = get(selected) || get(ben.hold) || get(lastItem) || null;
  return { fn: best, score, len: t.length, c: { t, raw, it, it2: ms[1] || null } };
}
function split(text) {
  const _sp = text.split(/\s*(?:[;.!?]+\s+|,\s*(?:then\s+)?|\bthen\b|\band then\b|\bafter that\b)\s*/i).flatMap(p => { const whole = understand(p); if (whole && whole.score >= whole.len * .55) return [p]; const b = p.split(/\s+and\s+/i), o = [b[0]]; for (const x of b.slice(1)) { if (understand(x) && understand(o[o.length - 1])) o.push(x); else o[o.length - 1] += ' and ' + x; } return o; }).map(s => s.trim()).filter(s => s && norm(s)); const _ps = _sp.filter(s => !/^(please|thanks|thank you|ok|okay|now|come on|ben|my friend|buddy)$/.test(s.toLowerCase().replace(/[^a-z ]/g, '').trim())); return _ps.length ? _ps : _sp.slice(0, 1);
}

/* ---------- hook for an AI service that could act out unknown commands (off in this build) ---------- */
let sampleP = null; const getSample = () => sampleP || (sampleP = Promise.resolve(null));
const CANON = ['sit down', 'sit cross-legged', 'lie down', 'stand up', 'kneel down', 'squat down', 'curl up', 'stretch your arms up', 'raise your hand', 'cross your arms', 'shrug', 'nod', 'shake your head', 'dance', 'work out', 'cheer up', 'think it over', 'count', 'laugh', 'wave', 'yawn', 'sneeze', 'cough', 'relax', 'go to sleep', 'wake up', 'look around', 'come over here', 'step back', 'go away', 'go outside', 'come inside', 'go to the kitchen', 'go to the bedroom', 'go to the bathroom', 'go to the living room', 'take a shower', 'wash your face', 'brush your teeth', 'wash your hands', 'comb your hair', 'put your jacket on', 'take your jacket off', 'take your shoes off', 'put your shoes on', 'change your clothes', 'take a bite', 'take a sip', 'pour me some water', 'fry the eggs', 'heat it up', 'taste it', 'stir it', 'open the window', 'close the window', 'open the door', 'lock the door', 'turn on the lights', 'turn off the lights', 'turn on the tv', 'sweep the floor', 'mop the floor', 'vacuum the carpet', 'wipe the table', 'tidy up', 'take out the trash', 'make the bed', 'water the plants', 'read the book', 'shuffle the cards', 'unwrap the present', 'open the package', 'fold the paper', 'tear the paper', 'throw it away', 'hand it to me', 'pick it up', 'put it down', 'put it back'];
async function askAI(text) {
  const sm = await getSample(); if (!sm) return null;
  const prompt = `Ben is a cartoon character in a house (porch, living room, kitchen, bedroom, bathroom). The player, who is learning English, said: """${text.slice(0, 300)}"""
Ben can only do these commands: ${CANON.join('; ')}.
Pick 1 to 3 commands from that list that act the sentence out as well as possible (for an idea like "break up" or "pass away", act out a gentle, kid-friendly mime). Also write what Ben says: one short natural English line (under 12 words) that fits, and a short Vietnamese explanation of the player's sentence.
Answer JSON only: {"commands":["..."],"say":"...","vi":"..."}`;
  try { return await sm.json(prompt, { modelTier: 'quick' }); } catch (e) { return null; }
}

/* ============================== 1000 ACTIVITIES ==============================
   Data: ACT_DATA below. "# Topic|icon|scene" opens a topic; each line is English|Vietnamese|motion|prop[|scene].
   MV: motion name -> [pose, per-frame body movement (p, seconds), options]
   options: a = where the prop goes ('h' hand, 'head', 'face', 'neck', [dx, height, size] or a function of time, null = back in the hand),
   z = size in the hand, s = sound words, f = particle, b = height of the seat, w = walks on the spot, sc = scenery scrolls past,
   fl = mirror the prop to face forward, m = mood, d = milliseconds, x = moves the whole body (k from 0 to 1, seconds) */
const sn = (t, f) => Math.sin(t * f), sq = v => Math.max(0, v), cyc = (t, d) => (t % d) / d;
const SITTING = P({ hipY: 3, lF: [88, 88], lB: [84, 84], aF: [60, 40], aB: [54, 40] }), MOUTHY = P({ aF: [30, 140], aB: [-12, 14] });
const FACEFRONT = P({ aF: [70, 40], aB: [62, 40] });
const CHOPPY = (p, t) => { p.aF[0] = 55 + sn(t, 14) * 14; p.aB = [55, 45]; p.torso = 10; };
const table = [58, 60, 34];
const throwArc = (dx, h, z) => T => { const c = cyc(T, 1.15); return c < .38 ? null : [30 + (c - .38) / .62 * dx, 85 + Math.sin((c - .38) / .62 * Math.PI) * h, z || 26, T * 9]; };
const throwArm = (p, t) => { const c = cyc(t, 1.15); p.aF = c < .3 ? [-60 + c * 100, -60 + c * 60] : c < .42 ? [150 - (c - .3) * 500, 20] : [70 - c * 50, 14]; p.torso = c < .3 ? -14 : 14; p.lF = [c < .3 ? 24 : 10, 0]; p.lB = [-16, 8]; };
const swingArm = (p, t) => { const c = cyc(t, 1.1); const a = c < .35 ? -70 : c < .55 ? -70 + (c - .35) * 1050 : 140; p.aF = [a, 14]; p.aB = [a * .5, 40]; p.torso = c < .4 ? -12 : 14; p.lF = [18, 0]; p.lB = [-18, 0]; };
const DRV = [SITTING, (p, t) => { p.hop = Math.abs(sn(t, 16)) * 2; p.aF = [70 + sn(t, 5) * 8, 20]; p.aB = [66 - sn(t, 5) * 8, 20]; }, { a: [6, 0, 96], b: 44, sc: 1, fl: 1, s: 'vroom', d: 2800 }];
const run_ = (p, t) => { const a = sn(t, 14); p.torso = 14; p.lF = [a * 46, sq(-a) * 70]; p.lB = [-a * 46, sq(a) * 70]; p.aF = [-a * 50, 80]; p.aB = [a * 50, 80]; p.hop = Math.abs(a) * 6; };
const lieStill = P({ hipY: 9, rot: -90, aF: [150, 60], aB: [140, 60] });
const FLOORSIT = 'sit';
const MV = {
  // music
  strum: ['stand', (p, t) => { p.aF = [34 + sn(t, 14) * 10, 60]; p.aB = [56, 60 + sn(t, 3) * 10]; p.torso = sn(t, 4) * 5; p.head = sn(t, 7) * 6; }, { a: [16, 50, 44], s: '♪|♫', d: 2600 }],
  drum: ['stand', (p, t) => { p.aF = [60 + sn(t, 16) * 22, 30]; p.aB = [60 - sn(t, 16) * 22, 30]; p.torso = 8; p.head = sn(t, 16) * 5; }, { a: [44, 18, 44], s: 'boom|tap|boom' }],
  drumair: ['stand', (p, t) => { p.aF = [40, 130]; p.mouth = sn(t, 20) > 0 ? 'O' : 'flat'; p.torso = sn(t, 10) * 6; }, { s: 'boots|cats|pff' }],
  keys: ['stand', (p, t) => { p.aF = [62, 26 + sn(t, 17) * 12]; p.aB = [56, 26 + sn(t, 13 + 1) * 12]; p.torso = 8 + sn(t, 3) * 4; }, { a: [48, 26, 46], s: '♪|♫|♩' }],
  wind: ['stand', (p, t) => { p.aF = [58, 78 + sn(t, 18) * 4]; p.aB = [50, 84]; p.torso = -6 + sn(t, 4) * 8; p.mouth = 'O'; }, { a: [28, 82, 30], s: '♪|toot|♫' }],
  whistle: ['stand', (p, t) => { p.mouth = 'O'; p.head = sn(t, 5) * 10; p.aF = [20, 30 + sn(t, 5) * 8]; }, { a: [36, 100, 22], s: '♪|♫' }],
  fiddle: ['stand', (p, t) => { p.aB = [86, 30]; p.aF = [60 + sn(t, 7) * 16, 60 - sn(t, 7) * 30]; p.head = 12; p.torso = sn(t, 3.5) * 5; }, { a: [28, 74, 34], s: '♪|♬' }],
  squeeze: [FACEFRONT, (p, t) => { p.aF[0] = 62 + sn(t, 8) * 16; p.aB[0] = 62 - sn(t, 8) * 16; p.mouth = 'flat'; }, { a: T => [36, 56, 34 + sn(T, 8) * 5], s: 'squeeze|♪' }],
  shakeit: ['stand', (p, t) => { p.aF = [90 + sn(t, 24) * 16, 50]; p.aB = [70 - sn(t, 24) * 16, 50]; p.torso = sn(t, 6) * 5; }, { z: 30, s: 'shake|shake' }],
  sing: ['stand', (p, t) => { p.aF = [44, 118]; p.aB = [80 + sn(t, 3) * 50, 10]; p.mouth = sn(t, 9) > -.3 ? 'O' : 'smile'; p.torso = sn(t, 3) * 7; }, { s: 'La|♪|la la|♫', d: 2600 }],
  sway: ['stand', (p, t) => { p.torso = sn(t, 3.5) * 12; p.aF = [50 + sn(t, 3.5) * 20, 50]; p.aB = [40 - sn(t, 3.5) * 20, 50]; p.eyes = 'closed'; p.lF = [sq(sn(t, 3.5)) * 16, 0]; }, { s: '♪', m: 'none' }],
  conduct: ['stand', (p, t) => { p.aF = [100 + sn(t, 6) * 45, 20]; p.aB = [100 + Math.cos(t * 6) * 45, 20]; p.torso = sn(t, 3) * 5; }, { s: '♪|♫|♬' }],
  headbob: ['stand', (p, t) => { p.head = sq(sn(t, 9)) * 18; p.hop = sq(sn(t, 9)) * 3; }, { a: 'head', s: '♪|♫' }],
  foot: ['stand', (p, t) => { p.lF = [20 + sq(sn(t, 11)) * 12, 0]; p.head = sn(t, 11) * 4; p.aF = [30, 60]; }, { a: [44, 0, 28], s: 'tap|tap' }],
  snap: ['stand', (p, t) => { p.aF = [80 + sn(t, 8) * 20, 70]; p.aB = [70 - sn(t, 8) * 20, 70]; p.torso = sn(t, 8) * 5; }, { a: [46, 100, 24], s: 'snap!|snap!' }],
  clap: ['stand', (p, t) => { const a = sn(t, 13) * 14; p.aF = [72 + a, 40]; p.aB = [72 - a, 40]; }, { a: [44, 104, 24], s: 'clap|clap' }],
  dj: ['stand', (p, t) => { p.aF = [62 + sn(t, 18) * 10, 14]; p.aB = [130 + sn(t, 9) * 10, 20]; p.head = sn(t, 9) * 12; }, { a: T => [46, 50, 40, T * 5], s: 'wicka|wicka|boom' }],
  rock: ['stand', (p, t) => { p.aF = [36 + sn(t, 20) * 14, 60]; p.aB = [70, 40]; p.torso = -12 + sn(t, 10) * 8; p.lF = [26, 0]; p.lB = [-20, 20]; p.mouth = 'open'; }, { a: 'none', s: 'neow!|♫|yeah!' }],
  headbang: ['stand', (p, t) => { p.head = sn(t, 15) * 34; p.torso = 12 + sn(t, 15) * 12; p.aF = [150, 20]; }, { z: 28, s: 'YEAH!|rock!' }],
  bow: ['stand', (p, t) => { const k = sq(sn(t, 2.4)); p.torso = k * 70; p.head = k * 16; p.aF = [30 - k * 40, 70]; p.aB = [-30, 30]; }, { s: 'clap|bravo!', m: 'none' }],
  // show
  dance: ['stand', (p, t) => { OV.dance(p, t); p.lF = [sq(sn(t, 8)) * 30, 20]; p.lB = [-sq(-sn(t, 8)) * 30, 10]; }, { s: '♪|♫', f: 'spark', d: 2600 }],
  twist: ['stand', (p, t) => { const a = sn(t, 9); p.torso = a * 9; p.lF = [a * 14 + 8, 14]; p.lB = [a * 14 - 8, 14]; p.aF = [60, 60 + a * 30]; p.aB = [50, 60 - a * 30]; }, { a: T => [sn(T, 9) * 10, 34, 34], s: '♪|woo!' }],
  ballet: ['tiptoe', (p, t) => { p.aF = [160, 40]; p.aB = [160, 40]; p.lF = [60, 100]; p.head = -6; }, { a: [46, 0, 28], x: (k, t) => { ben.spinX = Math.cos(t * 7) || .05; }, s: '♪|♫', m: 'none' }],
  robot: ['stand', (p, t) => { const q = Math.floor(t * 3) % 4; p.aF = [[90, 0], [90, 90], [0, 90], [140, 0]][q]; p.aB = [[0, 90], [90, 0], [90, 90], [0, 0]][q]; p.torso = [0, 10, -10, 0][q]; p.mouth = 'flat'; }, { a: [58, 0, 40], s: 'bzzt|beep|boop', m: 'none' }],
  stomp: ['stand', (p, t) => { const a = sn(t, 12); p.lF = [sq(a) * 50, sq(a) * 70]; p.lB = [sq(-a) * 40, sq(-a) * 70]; p.aF = [30, 80]; p.aB = [-30, -60]; p.hop = Math.abs(a) * 3; }, { a: [56, 0, 38], s: 'tap|stomp|tap', f: 'dust' }],
  breakd: ['lieUp', (p, t) => { p.rot = -90 + t * 420; p.lF = [60 + sn(t, 10) * 40, 40]; p.lB = [-30, 40]; p.aF = [90, 20]; p.hipY = 20; }, { a: [70, 0, 34], s: 'whoa!|spin!', m: 'cool' }],
  disco: ['stand', (p, t) => { const a = sn(t, 7) > 0; p.aF = a ? [150, 0] : [20, 20]; p.aB = [-30, -60]; p.torso = a ? -10 : 8; p.lF = [a ? 20 : 0, 10]; p.look = 1; }, { a: [54, 140, 40], s: '♪|♫', f: 'spark', m: 'cool' }],
  flap: ['stand', (p, t) => { const a = sn(t, 13) * 40; p.aF = [60 + a, 20]; p.aB = [-60 - a, -20]; p.hop = Math.abs(sn(t, 13)) * 8; }, { a: [60, 0, 40], s: 'flap|flap' }],
  mime: ['stand', (p, t) => { p.aF = [90, sn(t, 5) * 30]; p.aB = [86, -sn(t, 5) * 30]; p.look = sn(t, 3); }, { a: [64, 0, 34], s: '...|?', m: 'none' }],
  show: ['stand', (p, t) => { p.aF = [150 + sn(t, 5) * 6, 14]; p.aB = [-12, 14]; p.hop = sq(sn(t, 7)) * 3; }, { z: 34, f: 'spark', s: 'Ta-da!' }],
  juggle: [FACEFRONT, (p, t) => { p.aF = [50 + sn(t, 12) * 14, 50]; p.aB = [50 - sn(t, 12) * 14, 50]; p.head = -10; }, { a: 'none', x: () => { if (!ben.juggle) ben.juggle = now(); }, s: 'hup!|hup!' }],
  tight: ['stand', (p, t) => { p.aF = [92 + sn(t, 5) * 16, 0]; p.aB = [-92 + sn(t, 5) * 16, 0]; p.torso = sn(t, 5) * 9; const a = sn(t, 4); p.lF = [a * 18, 0]; p.lB = [-a * 18, 0]; }, { a: [70, 0, 40], sc: .4, s: 'whoa...', m: 'shock' }],
  tightw: ['tiptoe', (p, t) => { p.aF = [70 + sn(t, 6) * 20, 0]; p.aB = [-70 + sn(t, 6) * 20, 0]; p.torso = sn(t, 6) * 10; }, { a: [44, 0, 34], s: 'click|clack|whoa' }],
  talk: ['stand', (p, t) => { p.aF = [60 + sn(t, 5) * 20, 50 + sn(t, 7) * 25]; p.mouth = sn(t, 13) > 0 ? 'open' : 'flat'; p.head = sn(t, 4) * 5; }, { a: [62, 34, 40], s: 'bla|bla|bla', m: 'none' }],
  mich: ['stand', (p, t) => { p.aF = [84, 20]; p.head = sn(t, 6) * 8; p.mouth = sn(t, 4) > 0 ? 'open' : 'smile'; }, { s: 'So...|?', m: 'none' }],
  face: ['stand', (p, t) => { const k = Math.min(1, t * 2); p.aF = t < 1.3 ? [30 + 10 * k, 150] : [20, 60]; p.head = t > 1.3 ? sn(t, 5) * 8 : 0; }, { a: 'face', f: 'spark', m: 'none' }],
  wear: ['stand', (p, t) => { p.aF = t < 1.2 ? [150, 60] : [40, 100]; p.aB = t < 1.2 ? [146, 60] : [-10, 14]; }, { a: 'head', f: 'spark' }],
  necks: ['stand', (p, t) => { p.aF = [60, 100 + sn(t, 7) * 15]; p.aB = [50, 100 - sn(t, 7) * 15]; }, { a: 'neck', f: 'spark' }],
  pull: ['pull', (p, t) => { const a = sn(t, 6); p.torso = -12 - a * 10; p.aF = [80, 10 + a * 18]; p.aB = [76, 10 + a * 18]; p.lF = [20, 10]; p.lB = [-10, 30]; }, { a: T => [64 - sn(T, 6) * 8, 34, 38], s: 'hnng|pop!', m: 'sweat' }],
  magic: ['stand', (p, t) => { p.aF = [110 + sn(t, 6) * 30, Math.cos(t * 6) * 30]; p.aB = [-20, 30]; }, { z: 30, f: 'spark', s: 'Poof!|✨', d: 2600 }],
  balance: ['stand', (p, t) => { p.aF = [165 + sn(t, 6) * 5, 5]; p.torso = sn(t, 3) * 6; p.head = -18; p.aB = [-50, 0]; }, { a: T => [22 + sn(T, 6) * 5, 134, 30, sn(T, 5) * .15], s: 'steady...' }],
  blow: ['stand', (p, t) => { const k = cyc(t, 1); p.torso = k < .5 ? -10 : 14; p.mouth = 'O'; p.aF = [58, 60]; p.eyes = k > .5 ? 'closed' : 'open'; }, { a: [48, 66, 34], s: 'fooo|whoosh', f: 'steam', m: 'none' }],
  hang: ['stand', (p, t) => { p.aF = [178, 0]; p.aB = [174, 0]; const a = sn(t, 3.4); p.torso = a * 14; p.lF = [a * 26 + 8, 20]; p.lB = [a * 26 - 8, 30]; p.hipY += Math.abs(sn(t, 1.7)) * 10; }, { a: [0, 176, 40], b: 34, s: 'hup!|swing!' }],
  handst: ['armsUp', (p, t) => { p.rot = 180; p.hipY = 72; p.aF = [180 + sn(t, 5) * 8, 0]; p.aB = [174 - sn(t, 5) * 8, 0]; p.lF = [sn(t, 4) * 20, 10]; p.lB = [-sn(t, 4) * 20, 10]; }, { a: [66, 0, 36], s: 'whoa!', m: 'dizzy' }],
  photo: ['stand', (p, t) => { p.aF = [62, 88]; p.aB = [54, 92]; p.torso = 6; }, { a: [28, 76, 30], x: (k, t) => { if (Math.floor(t * 1.5) !== act.n) { act.n = Math.floor(t * 1.5); act.flash = now(); } }, s: 'click!|click!' }],
  selfie: ['stand', (p, t) => { p.aF = [120, 6]; p.aB = [-30, -60]; p.head = 8 * sn(t, 3); p.eyes = 'happy'; }, { x: (k, t) => { if (Math.floor(t * 1.2) !== act.n) { act.n = Math.floor(t * 1.2); act.flash = now(); } }, s: 'cheese!|click!' }],
  proud: ['stand', (p, t) => { p.torso = -8; p.aF = [30, -80]; p.aB = [-30, -70]; p.head = -6 + sn(t, 3) * 6; }, { a: [58, 96, 34], f: 'spark' }],
  strut: ['stand', (p, t) => { p.torso = -6; p.aB = [-30, -70]; p.head = sn(t, 3) * 8; }, { a: [60, 100, 30], w: 1, sc: 1, f: 'spark', m: 'cool' }],
  // ball games
  kick: ['stand', (p, t) => { const c = cyc(t, 1.1); p.lF = c < .3 ? [-50, 60] : c < .5 ? [80, 0] : [10, 0]; p.torso = c < .3 ? 12 : -12; p.aF = [c < .3 ? 50 : -40, 20]; p.aB = [c < .3 ? -40 : 60, 20]; }, { a: T => { const c = cyc(T, 1.1); return c < .36 ? [34, 0, 28] : [34 + (c - .36) * 260, Math.sin((c - .36) / .64 * Math.PI) * 80, 28, T * 12]; }, s: 'boom!|Goal!' }],
  header: ['stand', (p, t) => { const a = sn(t, 6); p.hop = sq(a) * 16; p.head = -14 + sq(a) * 22; p.lF = [sq(-a) * 60, sq(-a) * 80]; p.aF = [60, 20]; p.aB = [-60, -10]; }, { a: T => [16, 122 + Math.abs(Math.cos(T * 6)) * 44, 26, T * 6], s: 'boing|boing' }],
  catch: ['stand', (p, t) => { const c = cyc(t, 1.2); p.aF = [100, c > .7 ? 60 : 10]; p.aB = [92, c > .7 ? 60 : 10]; p.lF = [20, 20]; p.lB = [-20, 20]; p.hop = c > .5 && c < .7 ? 8 : 0; }, { a: T => { const c = cyc(T, 1.2); return c < .65 ? [170 - c * 200, 90 + Math.sin(c / .65 * Math.PI) * 50, 28, T * 8] : [40, 88, 28]; }, s: 'got it!' }],
  bounce: ['stand', (p, t) => { p.torso = 14; p.aF = [60 + sn(t, 10) * 14, 10]; p.lF = [20, 30]; p.lB = [-16, 30]; }, { a: T => [42, 8 + Math.abs(Math.cos(T * 5)) * 44, 30, T * 5], w: 1, sc: .5, s: 'thump|thump', d: 2600 }],
  toss: ['stand', throwArm, { a: throwArc(190, 60), s: 'whoosh|whee!' }],
  dunk: ['stand', (p, t) => { const a = sq(sn(t, 4)); p.hop = a * 62; p.aF = [170 - a * 20, 6]; p.aB = [-40, 10]; p.lF = [30 * a, 60 * a]; p.lB = [-20, 70 * a]; }, { z: 32, s: 'SLAM!|boom!' }],
  swing: ['stand', swingArm, { a: T => { const c = cyc(T, 1.1); return c < .5 ? [130 - c * 170, 74, 24, T * 8] : [46 + (c - .5) * 330, 74 + (c - .5) * 130, 24, T * 8]; }, s: 'thwack!|pow!', stick: 1 }],
  serve: ['stand', (p, t) => { const c = cyc(t, 1.3); p.aF = c < .45 ? [-140, -40] : c < .6 ? [170 - (c - .45) * 700, 0] : [50, 0]; p.aB = c < .45 ? [165, 0] : [10, 20]; p.torso = c < .45 ? -12 : 14; p.hop = c > .4 && c < .6 ? 10 : 0; }, { a: T => { const c = cyc(T, 1.3); return c < .48 ? [24, 120 + Math.sin(c / .48 * Math.PI) * 40, 24] : [24 + (c - .48) * 330, 130 - (c - .48) * 180, 24, T * 9]; }, stick: 1, s: 'whack!' }],
  pong: ['stand', (p, t) => { p.aF = [70 + sn(t, 10) * 30, 30]; p.torso = 16; p.lF = [16, 30]; p.lB = [-12, 30]; }, { z: 30, s: 'ping|pong' }],
  bump: ['stand', (p, t) => { const a = sq(sn(t, 6)); p.aF = [70 + a * 24, 0]; p.aB = [68 + a * 24, 0]; p.lF = [30 - a * 20, 60 - a * 40]; p.lB = [10, 60 - a * 40]; p.hipY -= 6; }, { a: T => [48, 74 + Math.abs(Math.cos(T * 3)) * 74, 30, T * 4], s: 'bump!|got it!' }],
  slide: ['sitBack', (p, t) => { p.torso = -34; p.lF = [92, 6]; p.lB = [70, 60]; p.aF = [150, 0]; p.aB = [-50, 0]; }, { a: [70, 0, 38], sc: 2, f: 'dust', s: 'Wheee!', m: 'happy' }],
  run: ['stand', run_, { a: [66, 40, 34], sc: 1.8, f: 'dust', s: 'zoom|huff', d: 2600 }],
  putt: ['stand', (p, t) => { const a = sn(t, 5); p.torso = 34; p.aF = [10 + a * 30, 0]; p.aB = [6 + a * 30, 0]; p.head = 10; }, { a: T => { const c = cyc(T, 1.256); return c < .3 ? [44, 0, 26] : [44 + (c - .3) * 170, 0, 26]; }, stick: 2, s: 'tock|in!' }],
  bowl: ['stand', (p, t) => { const c = cyc(t, 1.4); p.aF = c < .35 ? [-70, 0] : [Math.min(120, -70 + (c - .35) * 700), 0]; p.torso = 30; p.lF = [50, 60]; p.lB = [-30, 40]; p.hipY = 34; }, { a: T => { const c = cyc(T, 1.4); return c < .45 ? null : [30 + (c - .45) * 260, 0, 28, T * 10]; }, s: 'roll...|strike!' }],
  pump: ['stand', (p, t) => { const a = sn(t, 9); p.torso = 40 + a * 14; p.aF = [10, 10 + a * 10]; p.aB = [6, 10 + a * 10]; }, { a: T => [44, 0, 30 + Math.min(18, T * 8)], s: 'pfff|pfff', m: 'sweat' }],
  cheer: ['stand', (p, t) => OV.cheer(p, t), { z: 34, s: 'Yay!|Woohoo!', c: 1 }],
  // gym
  curl: ['stand', (p, t) => { const a = sn(t, 5) * 55 + 60; p.aF = [14, a]; p.aB = [6, a]; }, { z: 32, s: 'one|two|three', m: 'sweat' }],
  pushup: ['lieDown', (p, t) => { const a = sq(sn(t, 5)); p.rot = 78 + (1 - a) * 6; p.hipY = 14 + a * 10; p.aF = [90, 0]; p.aB = [86, 0]; }, { a: [92, 0, 32], s: 'one|two|three', m: 'sweat', d: 2800 }],
  situp: ['lieUp', (p, t) => { const a = sq(sn(t, 4)); p.torso = a * 80; p.lF = [60, 110]; p.lB = [56, 110]; p.aF = [150, 60]; p.aB = [146, 60]; }, { a: [70, 0, 32], s: 'one|two|three', m: 'sweat', d: 2800 }],
  plank: ['lieDown', (p, t) => { p.rot = 82; p.hipY = 17 + sn(t, 20) * .6; p.aF = [90, 60]; p.aB = [86, 60]; p.mouth = 'flat'; }, { a: [92, 0, 32], s: '10|20|30', m: 'sweat' }],
  squats: ['stand', (p, t) => { const a = sq(sn(t, 5)); p.hipY = 44 - a * 22; p.lF = [a * 62, a * 100]; p.lB = [a * 54, a * 100]; p.torso = a * 20; p.aF = [90 * a, 0]; p.aB = [86 * a, 0]; }, { a: [66, 0, 32], s: 'one|two|three', m: 'sweat', d: 2800 }],
  lunge: ['stand', (p, t) => { const a = sq(sn(t, 4)); p.hipY = 44 - a * 16; p.lF = [a * 62, a * 62]; p.lB = [-a * 30, a * 60]; p.aF = [30, -80]; p.aB = [-30, -60]; }, { a: [70, 0, 32], s: 'left|right', m: 'sweat' }],
  rope: ['stand', (p, t) => { p.hop = sq(sn(t, 11)) * 20; p.aF = [30, 40 + sn(t, 22) * 10]; p.aB = [-30, -40]; p.lF = [6, 12]; }, { a: 'rope', s: 'hop|hop|hop', m: 'sweat', d: 2600 }],
  pedal: [SITTING, (p, t) => { const a = t * 9; p.torso = 16; p.lF = [55 + Math.sin(a) * 28, 70 + Math.cos(a) * 28]; p.lB = [55 - Math.sin(a) * 28, 70 - Math.cos(a) * 28]; p.aF = [66, 10]; p.aB = [62, 10]; }, { a: [6, -4, 92], b: 44, sc: 1.3, fl: 1, s: 'ring ring|whirr', d: 2800 }],
  press2: ['stand', (p, t) => { const a = sq(sn(t, 3)); p.aF = [120 + a * 56, 50 - a * 50]; p.aB = [116 + a * 56, 50 - a * 50]; p.hipY = 38 + a * 6; p.lF = [14, 10]; p.lB = [-14, 10]; p.mouth = 'flat'; }, { a: T => [4, 112 + sq(sn(T, 3)) * 22, 52], s: 'Hnnng!', m: 'sweat' }],
  burpee: ['stand', (p, t) => { const c = cyc(t, 1.6); if (c < .4) { p.rot = 80; p.hipY = 16; p.aF = [90, 0]; p.aB = [86, 0]; } else if (c < .6) { p.hipY = 18; p.lF = [105, 150]; p.lB = [100, 150]; } else { p.hop = Math.sin((c - .6) / .4 * Math.PI) * 34; p.aF = [175, 0]; p.aB = [170, 0]; } }, { a: [84, 0, 32], s: 'down|up!', m: 'sweat', d: 3200 }],
  toes: ['stand', (p, t) => { const a = sq(sn(t, 3)); p.torso = a * 112; p.aF = [a * 40, 0]; p.aB = [a * 36, 0]; }, { a: [60, 0, 30], s: 'streeetch' }],
  jacks: ['stand', (p, t) => OV.jacks(p, t), { a: [70, 0, 32], s: 'one|two', m: 'sweat' }],
  breathe: ['stand', (p, t) => { const a = sq(sn(t, 2.4)); p.aF = [20 + a * 130, 0]; p.aB = [-20 - a * 130, 0]; p.eyes = 'closed'; p.hipY = 44 + a * 3; }, { a: [56, 70, 30], s: 'in...|out...', m: 'none', d: 2800 }],
  shrug: ['stand', (p, t) => { p.lift = 3 + sn(t, 7) * 5; p.aF = [10, 20]; p.aB = [-10, 14]; }, { a: [54, 90, 28], m: 'none' }],
  windmill: ['stand', (p, t) => { p.aF = [t * 420, 0]; p.aB = [t * 420 + 180, 0]; }, { z: 30, s: 'whoosh', f: 'spark' }],
  march: ['stand', (p, t) => { const a = sn(t, 8); p.lF = [sq(a) * 88, sq(a) * 90]; p.lB = [sq(-a) * 88, sq(-a) * 90]; p.aF = [-a * 60, 60]; p.aB = [a * 60, 60]; }, { a: [64, 0, 32], sc: .4, s: 'left|right|left' }],
  climb: ['stand', (p, t) => { const a = sn(t, 7); p.aF = [150 + a * 24, 10]; p.aB = [150 - a * 24, 10]; p.lF = [50 + a * 24, 80]; p.lB = [30 - a * 24, 70]; p.torso = 6; }, { a: [54, 20, 92], x: k => { ben.flyH = 10 + k * 100; }, s: 'up|up|up', m: 'sweat', d: 2800 }],
  punch: ['stand', (p, t) => { const a = sn(t, 13); p.aF = a > 0 ? [88, 0] : [40, 110]; p.aB = a > 0 ? [40, 110] : [88, 0]; p.lF = [18, 16]; p.lB = [-18, 16]; p.torso = 8; }, { a: T => [66, 46, 38, sn(T, 13) * .2], s: 'Pow!|Bam!', m: 'angry' }],
  karate: ['stand', (p, t) => { const c = cyc(t, 1); if (c < .5) { p.aF = [88, 0]; p.aB = [30, 120]; p.lF = [30, 30]; p.lB = [-26, 10]; } else { p.lF = [92, 0]; p.torso = -22; p.aF = [40, 100]; p.aB = [30, 110]; } }, { a: [82, 0, 34], s: 'Hi-yah!|Ha!', m: 'angry' }],
  taichi: ['stand', (p, t) => { p.aF = [80 + sn(t, 1.8) * 40, 20]; p.aB = [80 - sn(t, 1.8) * 50, 20]; p.lF = [30, 50]; p.lB = [-20, 40]; p.hipY = 36; p.eyes = 'closed'; }, { a: [66, 90, 30], m: 'none', d: 2800 }],
  treep: ['stand', (p, t) => { p.lF = [64, 126]; p.aF = [172, 10]; p.aB = [168, 10]; p.torso = sn(t, 2.5) * 4; }, { a: [62, 0, 38], s: 'steady...', m: 'none' }],
  cobra: ['lieDown', (p, t) => { p.torso = -42 - sn(t, 2) * 8; p.head = -16; p.aF = [96, 0]; p.aB = [92, 0]; }, { a: [92, 0, 32], s: 'ssss...', m: 'none' }],
  ddog: ['bend', (p, t) => { p.torso = 128; p.head = 0; p.aF = [178, 0]; p.aB = [174, 0]; p.lF = [-22, 0]; p.lB = [-26, 0]; p.hipY = 42 + sn(t, 2); }, { a: [92, 0, 32], s: 'streeetch', m: 'none' }],
  warrior: ['stand', (p, t) => { p.lF = [58, 58]; p.lB = [-52, 0]; p.hipY = 30; p.aF = [90, 0]; p.aB = [-90, 0]; }, { a: [84, 0, 32], s: 'strong!', m: 'none' }],
  yoga: ['cross', (p, t) => { p.eyes = 'closed'; p.aF = [50, 20]; p.aB = [-20, 80]; }, { a: [62, 0, 30], x: (k, t) => { ben.flyH = 6 + sn(t, 2) * 5; }, s: 'ommm', m: 'none' }],
  cartw: ['stand', (p, t) => { p.aF = [170, 0]; p.aB = [150, 0]; p.lF = [28, 0]; p.lB = [-28, 0]; p.rot = t * 330; p.hipY = 46 + Math.abs(Math.sin(t * 330 * R)) * 6; }, { a: 'none', sc: 1.2, s: 'Wheee!', m: 'dizzy' }],
  splits: ['sit', (p, t) => { p.lF = [90, 0]; p.lB = [-90, 0]; p.hipY = 5; p.aF = [150 + sn(t, 4) * 10, 0]; p.aB = [-150 - sn(t, 4) * 10, 0]; }, { a: [76, 0, 30], s: 'Ta-da!|ouch' }],
  flex: ['stand', (p, t) => { p.aF = [92, 88 + sn(t, 6) * 14]; p.aB = [-92, -88 - sn(t, 6) * 14]; p.torso = -4; }, { a: [48, 128, 30], s: 'Boom!', m: 'cool' }],
  wrist: ['stand', (p, t) => { p.aB = [64, 40]; p.aF = [40, 70 + sn(t, 8) * 5]; p.head = 16; }, { a: [38, 70, 26], s: '...|okay!', m: 'none' }],
  wipef: ['stand', (p, t) => { p.aF = [60 + sn(t, 9) * 8, 130]; }, { z: 22, s: 'phew!' }],
  look: ['stand', (p, t) => { p.aF = [66, 78]; p.aB = [60, 80]; p.torso = 8 + sn(t, 2) * 6; p.head = -4; }, { a: [44, 84, 32], s: 'ooh!|wow!', m: 'none' }],
  look2: ['stand', (p, t) => { p.aF = [50, 70]; p.aB = [10, 20]; p.torso = 12; p.head = 14 + sn(t, 3) * 4; }, { a: [40, 66, 32], s: 'hmm...|aha!', m: 'none' }],
  drink: ['stand', (p, t) => { const a = sq(sn(t, 4)); p.aF = [34, 100 + a * 46]; p.head = -a * 18; p.mouth = 'O'; }, { a: T => [24, 72 + sq(sn(T, 4)) * 14, 28, -sq(sn(T, 4)) * .5], s: 'gulp|gulp|ahh!', m: 'none' }],
  // water
  swim: ['lieDown', (p, t) => { p.rot = 86 + sn(t, 5) * 5; p.aF = [t * 300, 0]; p.aB = [t * 300 + 180, 0]; p.lF = [sn(t, 16) * 18, 6]; p.lB = [-sn(t, 16) * 18, 6]; }, { a: T => [110, 40 + sn(T, 4) * 8, 38], fl: 1, b: 44, sc: 1.3, f: 'bubble', s: 'splash|splash', d: 2800 }],
  float: [P({ hipY: 9, rot: -84, aF: [60, 0], aB: [-60, 0], lF: [10, 6], lB: [-12, 6] }), (p, t) => { p.rot = -84 + sn(t, 2) * 7; }, { a: T => [92, 36 + sn(T, 2) * 8, 36], x: (k, t) => { ben.flyH = 30 + sn(t, 2) * 10; }, f: 'bubble', s: 'ahhh...', m: 'none', d: 2800 }],
  dive: ['armsUp', (p, t) => { const c = Math.min(1, t / 1.7); p.aF = [176, 0]; p.aB = [172, 0]; p.rot = c < .35 ? 0 : Math.min(150, (c - .35) * 240); p.hop = Math.sin(c * Math.PI) * 90; }, { a: [84, 0, 40], s: 'jump!|SPLASH!', f: 'water', m: 'shock' }],
  board: ['stand', (p, t) => { p.lF = [30, 40]; p.lB = [-24, 40]; p.hipY = 36; p.torso = 8 + sn(t, 4) * 10; p.aF = [86 + sn(t, 4) * 14, 0]; p.aB = [-86 + sn(t, 4) * 14, 0]; }, { a: T => [8, 0, 52, sn(T, 4) * .12], fl: 1, b: 26, x: (k, t) => { ben.flyH = 8 + sn(t, 3) * 8; }, sc: 2, s: 'Woohoo!|whoosh', m: 'cool', d: 2800 }],
  row: [SITTING, (p, t) => { const a = sn(t, 5); p.torso = 8 - a * 22; p.aF = [70, 10 + a * 40]; p.aB = [64, 10 + a * 40]; }, { a: T => [0, -6 + sn(T, 2.5) * 2, 92], b: 26, sc: 1, f: 'water', s: 'row|row|row', d: 2800 }],
  drive: DRV,
  fish: ['stand', (p, t) => { const a = sn(t, 7); p.torso = -10 - sq(a) * 10; p.aF = [76 + sq(a) * 14, 24]; p.aB = [66 + sq(a) * 14, 24]; }, { a: T => [96, 4 + sq(sn(T, 3.5)) * 60, 36, sn(T, 14) * .3], line: 1, s: 'tug!|got one!', d: 2800 }],
  splash: ['stand', (p, t) => { p.torso = 24; p.aF = [50 + sn(t, 14) * 30, 0]; p.aB = [50 - sn(t, 14) * 30, 0]; }, { a: [58, 0, 42], f: 'water', s: 'splash!|splish!' }],
  plantd: ['squat', (p, t) => { p.aF = [64 + sn(t, 8) * 14, 10]; p.aB = [54 - sn(t, 8) * 14, 10]; p.torso = 28; }, { a: [54, 0, 38], s: 'pat|pat', m: 'none' }],
  dig: ['stand', (p, t) => { const a = sn(t, 6); p.torso = 36 + a * 18; p.aF = [30 + a * 20, 10]; p.aB = [44 + a * 20, 10]; p.lF = [18, 26]; }, { a: [66, 0, 44], stick: 2, f: 'dust', s: 'dig|dig', m: 'sweat' }],
  lie: [lieStill, (p, t) => { p.lF = [40, 60]; p.lB = [30 + sn(t, 3) * 8, 10]; }, { a: [70, 0, 48], s: 'ahhh...', m: 'none' }],
  rubb: ['stand', (p, t) => { p.aF = [58 + sn(t, 14) * 8, 60]; p.aB = [54 - sn(t, 14) * 8, 60]; }, { a: [52, 84, 26], s: 'rub|rub' }],
  umb: ['stand', (p, t) => { p.aF = [120, 50]; p.torso = sn(t, 3) * 3; }, { a: [10, 118, 62], s: 'pop!' }],
  walk: ['stand', null, { a: [62, 40, 36], w: 1, sc: 1, s: '♪', d: 2600 }],
  walku: ['stand', (p, t) => { p.aF = [120, 50]; }, { a: [10, 118, 58], w: 1, sc: 1, f: 'water', d: 2600 }],
  watch: ['sit', (p, t) => { p.aF = [-24, 0]; p.aB = [-30, 0]; p.torso = -14; p.head = -6 + sn(t, 2) * 5; }, { a: [84, 40, 58], s: 'wow...', m: 'none' }],
  crouch: ['crouch', (p, t) => { p.torso = 36; p.aF = [70 + sn(t, 5) * 10, 10]; p.head = -14; }, { a: T => [66, 0, 36 + sn(T, 6) * 2], s: '?|there!', m: 'none' }],
  steer: ['stand', (p, t) => { const a = sn(t, 4) * 26; p.aF = [80 + a, 30]; p.aB = [80 - a, 30]; p.torso = a * .2; }, { a: T => [48, 54, 42, sn(T, 4) * .5], sc: .6 }],
  // snow and thrills
  skate: ['stand', (p, t) => { const a = sn(t, 5); p.torso = 20; p.lF = [a * 34, 20]; p.lB = [-a * 40, 20]; p.aF = [-a * 60, 10]; p.aB = [a * 60, 10]; }, { a: [70, 0, 34], sc: 1.8, s: 'swish|swish', m: 'happy', d: 2600 }],
  angel: ['lieUp', (p, t) => { const a = sq(sn(t, 5)) * 80; p.aF = [20 + a, 0]; p.aB = [-20 - a, 0]; p.lF = [a * .3, 0]; p.lB = [-a * .3, 0]; }, { a: [80, 0, 34], s: 'swish|swish' }],
  lookup: ['stand', (p, t) => { p.head = -34; p.torso = -8; p.mouth = 'O'; p.aF = [130 + sn(t, 3) * 10, 0]; }, { a: T => [56, 134 + sn(T, 2) * 8, 40], f: 'spark', s: 'ooh!|wow!', m: 'none' }],
  tie: ['squat', (p, t) => { p.aF = [40, 20 + sn(t, 12) * 14]; p.aB = [36, 20 - sn(t, 12) * 14]; p.torso = 34; }, { a: [46, 0, 32], s: 'snug!', m: 'none' }],
  tieh: ['stand', (p, t) => { p.aF = [44, 90 + sn(t, 12) * 16]; p.aB = [38, 90 - sn(t, 12) * 16]; p.head = 14; }, { a: [32, 62, 28], s: 'click!', m: 'none' }],
  cold: ['stand', (p, t) => { p.aF = [30, 130]; p.aB = [24, 130]; p.torso = 8 + sn(t, 40) * 3; p.lF = [6 + sn(t, 38) * 3, 12]; p.mouth = 'flat'; }, { a: [52, 110, 28], s: 'brrr|brrr', m: 'sad' }],
  slip: ['stand', (p, t) => { const c = cyc(t, 1.8); if (c < .4) { p.lF = [60 + sn(t, 20) * 20, 0]; p.lB = [-30, 0]; p.aF = [120 + sn(t, 18) * 40, 0]; p.aB = [-120 - sn(t, 18) * 40, 0]; p.torso = -20; } else { p.hipY = 6; p.lF = [96, 0]; p.lB = [80, 0]; p.torso = -20; p.aF = [-40, 0]; p.aB = [-50, 0]; } }, { a: [60, 0, 34], s: 'whoa!|OUCH!', m: 'shock' }],
  stack: ['stand', (p, t) => { const a = sq(sn(t, 5)); p.aF = [50 + a * 40, 10]; p.aB = [44 + a * 40, 10]; p.torso = 20 - a * 16; }, { a: 'stack', s: 'one more|careful' }],
  scrub: ['stand', (p, t) => { p.torso = 26; p.aF = [62 + sn(t, 16) * 16, 14]; p.aB = [54 - sn(t, 16) * 10, 14]; }, { a: [58, 26, 40], f: 'bubble', s: 'scrub|scrub', m: 'sweat' }],
  pick: ['reachUp', (p, t) => { const a = sq(sn(t, 5)); p.aF = [168 - a * 12, a * 14]; p.hipY = 45 + a * 5; p.head = -20; }, { a: T => [28, 136 - sq(sn(T, 5)) * 8, 34], s: 'reach...|got it!', m: 'none' }],
  sky: [P({ hipY: 9, rot: 84, aF: [140, 40], aB: [60, -40], lF: [20, 50], lB: [-10, 50] }), (p, t) => { p.rot = 84 + sn(t, 3) * 8; }, { a: [0, 170, 60], x: (k, t) => { ben.flyH = 110 - k * 60 + sn(t, 4) * 6; }, sv: 1, s: 'Woohoo!|AAAH!', m: 'shock', d: 2800 }],
  bungee: ['stand', (p, t) => { p.rot = 180; p.hipY = 60; p.aF = [170, 0]; p.aB = [150, 0]; }, { a: [0, 210, 40], x: (k, t) => { ben.flyH = 60 + Math.cos(t * 4) * 50 * (1 - k * .6); }, s: 'AAAAH!|boing!', m: 'shock', d: 2800 }],
  under2: ['stand', (p, t) => { p.aF = [150, 0]; p.aB = [-30, -40]; }, { a: [0, 100, 96], x: k => { ben.flyH = 10 + k * 70; }, sv: 1, s: 'up, up!', d: 2800 }],
  sneak: ['tiptoe', (p, t) => { p.torso = 20; p.aF = [74 + sn(t, 3) * 10, 10]; p.look = sn(t, 3); }, { w: 1, sc: .5, s: 'shh...|drip', m: 'none' }],
  coaster: [SITTING, (p, t) => { p.aF = [170 + sn(t, 9) * 8, 0]; p.aB = [164 - sn(t, 9) * 8, 0]; p.mouth = 'O'; p.rot = sn(t, 3) * 16; }, { a: T => [6, 0, 76, sn(T, 3) * .25], b: 34, fl: 1, x: (k, t) => { ben.flyH = 34 + sn(t, 3) * 32; }, sc: 2.4, s: 'AAAAH!|Wheee!', m: 'shock', d: 2800 }],
  // kitchen
  chop: ['chef', CHOPPY, { a: table, s: 'chop|chop|chop', m: 'none' }],
  peel: ['stand', (p, t) => { p.aB = [54, 50]; p.aF = [50 + sn(t, 8) * 12, 56]; p.head = 12; }, { a: [40, 66, 30], f: 'crumb', s: 'peel|peel', m: 'none' }],
  pound: ['stand', (p, t) => { const a = sq(sn(t, 11)); p.aF = [56 + a * 40, 30]; p.aB = [44, 30]; p.torso = 16; }, { a: [54, 40, 36], s: 'thud|thud', m: 'none' }],
  stir: ['chef', (p, t) => { p.aF = [56 + sn(t, 8) * 12, 34 + Math.cos(t * 8) * 16]; p.aB = [48, 40]; }, { a: [54, 50, 40], f: 'steam', s: 'swish|swish', m: 'none' }],
  flippan: ['stand', (p, t) => { const a = sq(sn(t, 6)); p.aF = [60 + a * 24, 24]; p.torso = -a * 8; p.head = -a * 14; }, { a: T => [60, 78 + sq(Math.sin(T * 6 - .5)) * 50, 30, T * 6], pan: 1, f: 'steam', s: 'sizzle|flip!', m: 'none' }],
  oven: ['crouch', (p, t) => { const k = Math.min(1, t); p.aF = [80, 10]; p.aB = [74, 10]; p.torso = 20 - k * 10; }, { a: [66, 26, 40], f: 'steam', s: 'ding!|mmm!', m: 'yum' }],
  pour: ['stand', (p, t) => { p.aF = [92, 20]; p.aB = [50, 40]; p.head = 14; }, { a: T => [48, 84, 32, .5 + sn(T, 3) * .15], drip: 1, s: 'glug|glug', m: 'none' }],
  sprink: ['stand', (p, t) => { p.aF = [96 + sn(t, 18) * 8, 20]; p.head = 12; }, { f: 'crumb', s: 'shake|shake', m: 'none' }],
  knead: ['chef', (p, t) => { const a = sn(t, 7); p.torso = 24 + a * 8; p.aF = [58 + a * 14, 6]; p.aB = [52 + a * 14, 6]; }, { a: T => [58, 40, 38 + sn(T, 7) * 6], s: 'squish|squish', m: 'none' }],
  press: ['stand', (p, t) => { p.aF = [84, 6 + sq(sn(t, 7)) * 14]; p.aB = [-10, 14]; }, { a: [60, 62, 38], s: 'click!|beep!', m: 'none' }],
  spread: ['stand', (p, t) => { p.aB = [54, 40]; p.aF = [62 + sn(t, 6) * 18, 30]; p.head = 14; }, { a: [48, 58, 34], s: 'swish', m: 'none' }],
  fold: ['twoHands', (p, t) => { const a = sn(t, 5); p.aF = [60 + a * 20, 40]; p.aB = [60 - a * 20, 40]; p.head = 14; }, { a: T => [42, 60, 34 - (T % 1.2) * 8], s: 'fold|fold', m: 'none' }],
  aimh: ['stand', (p, t) => { p.aF = [80 + sn(t, 3) * 5, 8]; p.torso = 8; }, { z: 32, f: 'spark', m: 'none' }],
  screw: ['stand', (p, t) => { p.aB = [58, 34]; p.aF = [58, 40 + sn(t, 12) * 12]; p.torso = 10; }, { a: T => [48, 56, 34, sn(T, 6) * .6], s: 'twist|squeak', m: 'none' }],
  read: ['stand', (p, t) => { p.aF = [44, 70]; p.aB = [36, 74]; p.head = 18 + sn(t, 3) * 4; p.look = sn(t, 3); }, { a: [36, 62, 32], s: 'hmm|flip', m: 'none' }],
  sniff: ['stand', (p, t) => { const a = sq(sn(t, 4)); p.torso = 16 - a * 20; p.head = -a * 10; p.eyes = 'closed'; p.aF = [52, 70]; }, { a: [44, 74, 34], s: 'sniff|mmm!', m: 'none' }],
  giveit: ['stand', (p, t) => { const a = sq(sn(t, 3)); p.aF = [50 + a * 34, 40 - a * 34]; p.torso = a * 14; }, { z: 32, s: 'Here you go!' }],
  rollp: ['chef', (p, t) => { const a = sn(t, 6); p.torso = 20 + a * 10; p.aF = [60 + a * 16, 4]; p.aB = [56 + a * 16, 4]; }, { a: T => [60 + sn(T, 6) * 12, 46, 36, sn(T, 6)], s: 'roll|roll', m: 'none' }],
  eat: ['stand', (p, t) => { const a = sq(sn(t, 5)); p.aF = [34, 90 + a * 56]; p.mouth = sn(t, 10) > 0 ? 'open' : 'flat'; }, { z: 28, f: 'crumb', s: 'munch|yum!|crunch', m: 'yum' }],
  chew: ['stand', (p, t) => { p.mouth = sn(t, 9) > 0 ? 'open' : 'flat'; p.head = sn(t, 9) * 3; }, { a: [46, 96, 24], s: 'chew|chew', m: 'none' }],
  hot: ['stand', (p, t) => { p.mouth = 'O'; p.aF = [40, 130 + sn(t, 24) * 20]; p.aB = [36, 130 - sn(t, 24) * 20]; p.hop = Math.abs(sn(t, 12)) * 8; }, { a: [48, 100, 30], f: 'steam', s: 'HOT!|hot hot!', m: 'sweat' }],
  raise: ['raise', (p, t) => { p.aF = [165 + sn(t, 6) * 6, 12]; p.hop = sq(sn(t, 6)) * 3; }, { z: 28, s: 'Excuse me!', m: 'none' }],
  belly: ['stand', (p, t) => { p.aF = [20 + sn(t, 6) * 12, 80 + Math.cos(t * 6) * 14]; p.torso = -8; }, { a: [50, 96, 28], s: 'mmm...|burp!', m: 'yum' }],
  // self care
  spray: ['stand', (p, t) => { p.aF = [84 + sn(t, 4) * 14, 6]; p.aB = [-20, 30]; }, { a: [56, 74, 30], jet: 1, s: 'psst|psst', m: 'none' }],
  nails: ['stand', (p, t) => { p.aB = [58, 50]; p.aF = [52 + sn(t, 9) * 5, 54]; p.head = 20; p.torso = 8; }, { a: [44, 68, 24], s: 'careful...', m: 'none' }],
  lips: ['stand', (p, t) => { p.aF = [40 + sn(t, 7) * 4, 130]; p.head = -4; }, { z: 20, m: 'none' }],
  ear: ['stand', (p, t) => { p.aF = [90, 130 + sn(t, 8) * 8]; p.aB = [80, 135 - sn(t, 8) * 8]; p.head = sn(t, 3) * 8; }, { a: [44, 104, 24], s: 'ahh', m: 'none' }],
  hairs: ['stand', (p, t) => { p.aF = [140, 80 + sn(t, 9) * 16]; }, { a: [46, 116, 28], s: '...', m: 'none' }],
  wipeh: ['stand', (p, t) => { p.aF = [80 + sn(t, 7) * 26, 14 + Math.cos(t * 7) * 14]; p.aB = [30, 40]; }, { a: [58, 66, 38], f: 'spark', s: 'squeak|shiny!', m: 'none' }],
  bath: ['sitBack', (p, t) => { p.aF = [70 + sn(t, 4) * 16, 20]; p.eyes = 'closed'; }, { a: [16, -8, 88], b: 18, f: 'bubble', s: 'ahhh...', m: 'none' }],
  snooze: ['sleep', (p, t) => { p.hipY = 9 + sn(t, 2); }, { a: [66, 0, 38], s: 'zzz|ZZZ', m: 'none', d: 2800 }],
  snoozes: ['sit', (p, t) => { const a = sn(t, 1.8); p.head = 22 + a * 10; p.torso = 12; p.eyes = 'closed'; }, { a: [58, 40, 34], s: 'zzz|zzz', m: 'none' }],
  aah: ['stand', (p, t) => { p.mouth = 'O'; p.head = -12; p.torso = -6; }, { a: [46, 92, 30], s: 'Aaaah!', m: 'none' }],
  // home
  iron: ['chef', (p, t) => { p.aF = [66 + sn(t, 5) * 22, 6]; }, { a: [62, 44, 38], f: 'steam', s: 'hiss|smooth!', m: 'none' }],
  sweep: ['sweep', (p, t) => OV.sweep(p, t), { a: [54, 0, 50], f: 'dust', s: 'swish|swish', m: 'sweat' }],
  push: ['push', (p, t) => { const a = sn(t, 6); p.torso = 22 + a * 5; p.lF = [20 + a * 16, 30]; p.lB = [-26 - a * 16, 10]; }, { a: T => [74 + sn(T, 6) * 3, 0, 72], s: 'hnnng!|push!', m: 'sweat' }],
  pushw: ['push', (p, t) => { p.aF = [70, 10]; p.aB = [66, 10]; }, { a: [72, 0, 62], w: 1, sc: .9, fl: 1, s: 'roll|roll', d: 2600 }],
  // tools
  hammer: ['stand', (p, t) => { const c = cyc(t, .6); p.aF = c < .5 ? [120 + c * 80, 40] : [66, 10]; p.aB = [54, 30]; p.torso = c < .5 ? -4 : 14; }, { a: [68, 30, 40], mallet: 1, s: 'bang!|bang!', m: 'sweat' }],
  saw: ['stand', (p, t) => { const a = sn(t, 9); p.torso = 24 + a * 6; p.aF = [50 + a * 18, 30 - a * 20]; p.aB = [54, 20]; }, { a: [62, 30, 40], f: 'crumb', s: 'zzzip|zzzip', m: 'sweat' }],
  drill: ['stand', (p, t) => { p.aF = [84, 6]; p.aB = [76, 20]; p.torso = 10 + sn(t, 50) * 2; }, { z: 30, f: 'dust', s: 'BRRRR!|vrrr!', m: 'sweat' }],
  measure: ['stand', (p, t) => { const a = sq(sn(t, 3)); p.aF = [60 + a * 30, 10]; p.aB = [50 - a * 30, 20]; p.torso = 14; }, { a: T => [50, 56, 30 + sq(sn(T, 3)) * 24], s: '10|20|30 cm', m: 'none' }],
  paintw: ['stand', (p, t) => { p.aF = [110 + sn(t, 5) * 44, 6]; p.aB = [10, 60]; p.head = -sn(t, 5) * 12; }, { paint: 1, z: 28, s: 'swish|swoosh', m: 'none', d: 2700 }],
  carry: ['twoHands', (p, t) => { p.aF = [50, 50]; p.aB = [44, 50]; p.torso = -8; }, { a: [38, 44, 42], w: 1, sc: .7, s: 'heavy!|phew', m: 'sweat' }],
  weld: ['crouch', (p, t) => { p.aF = [76, 10]; p.torso = 22; }, { f: 'spark', s: 'bzzz!|zap!', m: 'none' }],
  // garden
  snip: ['stand', (p, t) => { p.aF = [84, 10 + sn(t, 16) * 12]; p.aB = [78, 10 - sn(t, 16) * 12]; }, { a: [66, 40, 50], cutter: 1, f: 'crumb', s: 'snip|snip', m: 'none' }],
  snipd: ['squat', (p, t) => { p.aF = [74, 10 + sn(t, 16) * 12]; p.aB = [66, 10]; p.torso = 24; }, { a: [66, 0, 48], cutter: 1, f: 'crumb', s: 'snip|snip', m: 'none' }],
  milk: ['squat', (p, t) => { p.aF = [66 + sn(t, 9) * 10, 10]; p.aB = [66 - sn(t, 9) * 10, 10]; }, { a: [74, 0, 72], s: 'squirt|moo!', m: 'none' }],
  feed: ['stand', (p, t) => { p.torso = 26; p.aF = [66 + sn(t, 6) * 16, 10]; }, { a: T => [74, Math.abs(sn(T, 7)) * 6, 46], f: 'crumb', s: 'nom nom|yum!', m: 'happy' }],
  petu: ['stand', (p, t) => { p.aF = [92 + sn(t, 6) * 14, 6]; p.torso = 6; }, { a: [70, 0, 72], f: 'heart', s: 'good boy!', m: 'love' }],
  rideg: [P({ hipY: 6, lF: [36, 40], lB: [30, 40], aF: [66, 20], aB: [60, 20] }), (p, t) => { p.torso = sn(t, 9) * 9; }, { a: T => [6, Math.abs(sn(T, 9)) * 6, 88], b: 62, fl: 1, x: (k, t) => { ben.flyH = Math.abs(sn(t, 9)) * 8; }, sc: 1.6, s: 'Yee-haw!|clip clop', d: 2800 }],
  runpet: ['stand', run_, { a: T => [80, Math.abs(sn(T, 10)) * 10, 46], fl: 1, sc: 1.6, f: 'dust', s: 'hey!|this way!' }],
  hammock: [lieStill, (p, t) => { p.rot = -90 + sn(t, 2.4) * 9; }, { a: [84, 0, 80], cloth: 1, x: (k, t) => { ben.flyH = 26 + sn(t, 2.4) * 5; }, s: 'ahhh...', m: 'none' }],
  // animals
  walkpet: ['stand', (p, t) => { p.aF = [60, 10]; }, { a: T => [76, Math.abs(sn(T, 11)) * 5, 42], leash: 1, fl: 1, w: 1, sc: 1, s: 'woof!|good dog!', m: 'love', d: 2700 }],
  petp: ['stand', (p, t) => { p.aF = [110 + sn(t, 4) * 16, 0]; p.mouth = sn(t, 6) > 0 ? 'open' : 'smile'; }, { a: T => [76, sq(sn(T, 4)) * 12, 48], s: 'Sit!|Good!', m: 'happy' }],
  pet: ['squat', (p, t) => { p.aF = [66 + sn(t, 7) * 14, 0]; p.torso = 24; }, { a: T => [56, 0, 40 + sn(T, 7) * 2], f: 'heart', s: 'aww|purr', m: 'love' }],
  washpet: ['squat', (p, t) => { p.aF = [66 + sn(t, 14) * 14, 10]; p.aB = [60 - sn(t, 14) * 14, 10]; }, { a: [58, 0, 46], f: 'bubble', s: 'splash|woof!', m: 'happy' }],
  hugp: ['stand', (p, t) => { p.aF = [66, 76]; p.aB = [60, 76]; p.torso = sn(t, 4) * 8; p.eyes = 'happy'; }, { a: T => [30 + sn(T, 4) * 3, 40, 44], f: 'heart', s: 'aww!', m: 'love' }],
  crawl: ['kneel', (p, t) => { const a = sn(t, 8); p.torso = 78; p.head = -40; p.aF = [80 + a * 22 - 78, 0]; p.aB = [80 - a * 22 - 78, 0]; p.lF = [a * 24, 92]; p.lB = [-a * 24, 92]; }, { a: [96, 0, 38], sc: .5, s: 'pat|pat' }],
  froghop: ['squat', (p, t) => { const a = sq(sn(t, 6)); p.hop = a * 46; p.hipY = 15 + a * 20; p.lF = [110 - a * 80, 160 - a * 130]; p.lB = [100 - a * 80, 160 - a * 130]; }, { a: T => [72, sq(Math.sin(T * 6 - 1)) * 40, 36], sc: .8, s: 'ribbit!|boing' }],
  waddle: ['stand', (p, t) => { p.torso = sn(t, 8) * 12; p.aF = [30, 40]; p.aB = [-30, -40]; p.hipY = 38; p.lF = [sq(sn(t, 8)) * 24, 20]; p.lB = [sq(-sn(t, 8)) * 24, 20]; }, { a: T => [68, 0, 38, sn(T, 8) * .15], fl: 1, sc: .5, s: 'quack!|quack!' }],
  slither: ['lieDown', (p, t) => { p.torso = -14 + sn(t, 7) * 14; p.lF = [sn(t, 7 + 1) * 20, 10]; p.lB = [sn(t, 8) * 20, 10]; p.aF = [6, 0]; }, { a: [98, 0, 34], sc: .6, s: 'ssss|hiss' }],
  gallop: ['stand', (p, t) => { run_(p, t); p.aF = [70, 60]; p.aB = [66, 60]; p.hop = Math.abs(sn(t, 7)) * 16; }, { a: [82, 0, 42], sc: 1.8, s: 'neigh!|clip clop' }],
  crab: ['squat', (p, t) => { p.aF = [120 + sn(t, 12) * 10, 60]; p.aB = [-120 - sn(t, 12) * 10, -60]; p.torso = 0; p.lF = [100 + sn(t, 12) * 10, 150]; p.lB = [-60, -60]; }, { a: [70, 0, 34], sc: -.7, s: 'snip|snap' }],
  chest: ['stand', (p, t) => { const a = sn(t, 16); p.aF = [30, 110 + a * 16]; p.aB = [24, 110 - a * 16]; p.torso = -8; p.mouth = 'O'; p.lF = [18, 20]; p.lB = [-18, 20]; }, { a: [66, 0, 44], s: 'OOH OOH!|thump' }],
  scared: ['stand', (p, t) => { p.torso = -14 + sn(t, 36) * 3; p.aF = [50, 120]; p.aB = [44, 120]; p.lF = [10, 24]; p.lB = [-6, 30]; }, { a: T => [80, 0, 54 + sn(T, 4) * 4], s: 'EEK!|gulp', m: 'shock' }],
  listen: ['stand', (p, t) => { p.aF = [86, 128]; p.torso = 12; p.head = 10; }, { a: T => [64, 30 + sn(T, 4) * 4, 36], s: 'shh...|♪', m: 'none' }],
  // camp and sky
  spooky: ['sit', (p, t) => { p.aF = [110 + sn(t, 5) * 14, 40]; p.aB = [100 - sn(t, 5) * 14, 40]; p.mouth = 'O'; }, { a: T => [72, 40 + sn(T, 3) * 14, 44], s: 'Boooo!|oooh!', m: 'shock' }],
  wish: ['stand', (p, t) => { p.aF = [50, 100]; p.aB = [46, 100]; p.eyes = 'closed'; p.head = -14; }, { a: T => [60, 120 + sn(T, 2) * 6, 36], f: 'spark', s: 'I wish...', m: 'none' }],
  hike: ['stand', (p, t) => { p.torso = 14; p.aF = [50 + sn(t, 6) * 18, 30]; }, { a: [-24, 48, 34], w: 1, sc: .8, s: 'step|step|phew', m: 'sweat', d: 2600 }],
  jump: ['stand', (p, t) => { const a = sq(sn(t, 7)); p.hop = a * 40; p.aF = [30 + a * 140, 0]; p.aB = [-30 - a * 130, 0]; p.lF = [a * 26, a * 50]; p.lB = [-a * 14, a * 60]; }, { a: [60, 0, 42], s: 'boing!|yay!', m: 'happy' }],
  kite: ['stand', (p, t) => { p.aF = [120 + sn(t, 3) * 14, 10]; p.head = -20; p.torso = -8; }, { a: T => [96 + sn(T, 2) * 14, 160 + sn(T, 3) * 12, 40, sn(T, 3) * .2], line: 1, s: 'higher!|whoosh' }],
  hide: ['crouch', (p, t) => { p.aF = [50, 130]; p.aB = [44, 130]; p.hipY = 18; p.lF = [90, 140]; p.lB = [84, 140]; }, { a: [50, 0, 74], s: 'shh...|?', m: 'none' }],
  rolld: ['curl', (p, t) => { p.rot = -90 + t * 460; p.hipY = 18; }, { a: [80, 0, 36], sc: 1.6, s: 'Wheee!', m: 'dizzy' }],
  // travel
  halt: ['stand', (p, t) => { p.aF = [88, 0]; p.lF = [10, 0]; p.torso = -6; }, { a: [66, 30, 62], s: 'Stop!|wait...', m: 'none' }],
  lookb: ['stand', (p, t) => { p.look = sn(t, 3) > 0 ? 1 : -1; p.aF = [60, 110]; }, { a: [62, 30, 46], x: (k, t) => { ben.face = act.f0 * (Math.sin(t * 3) > 0 ? 1 : -1); }, s: 'left|right|hmm', m: 'none' }],
  hang1: ['stand', (p, t) => { p.aF = [172, 0]; p.torso = sn(t, 4) * 9; p.lF = [10, 0]; p.lB = [-12, 0]; }, { a: [66, 20, 52], sc: 1, s: 'bump|wobble', m: 'none' }],
  point: ['point', (p, t) => { p.aF = [96 + sn(t, 4) * 8, -4]; p.mouth = sn(t, 9) > 0 ? 'open' : 'smile'; }, { a: [74, 62, 42], s: 'Look!|this one', m: 'none' }],
  stairs: ['stand', (p, t) => { const a = sn(t, 7); p.lF = [30 + a * 40, 40 + a * 40]; p.lB = [10 - a * 40, 30 - a * 30]; p.aF = [60, 20]; p.torso = 10; }, { a: [74, 30, 50], x: k => { ben.flyH = Math.floor(k * 7) * 9; }, s: 'step|step', m: 'none' }],
  sitbounce: ['sit', (p, t) => { p.hop = Math.abs(sn(t, 7)) * 14; p.aF = [30, 20]; }, { a: [4, 0, 48], b: 40, s: 'boing|close!', m: 'happy' }],
  hands: ['armsUp', (p, t) => { p.aF = [172 + sn(t, 4) * 4, 0]; }, { a: [66, 20, 42], s: 'beep|okay!', m: 'none' }],
  bored: ['stand', (p, t) => { p.aF = [34, 118]; p.aB = [24, 118]; p.lF = [16 + sq(sn(t, 9)) * 8, 0]; p.head = sn(t, 2) * 10; p.mouth = 'flat'; }, { a: [56, 84, 30], s: 'tick|tock', m: 'sleepy' }],
  phone: ['stand', (p, t) => { p.aF = [66, 140]; p.mouth = sn(t, 10) > 0 ? 'open' : 'smile'; p.head = 6 + sn(t, 3) * 4; }, { z: 22, s: 'Hello?|uh-huh', m: 'none' }],
  up: ['stand', (p, t) => { p.aF = [150 + sq(sn(t, 5)) * 26, 0]; p.aB = [140 + sq(sn(t, 5)) * 26, 0]; p.head = -20; }, { a: T => [20, 130 + sq(Math.sin(T * 1.6)) * 90, 36, T], s: 'up!|yay!', m: 'happy' }],
  // school and work
  write: ['stand', (p, t) => { p.aB = [50, 46]; p.aF = [54 + sn(t, 13) * 6, 40 + Math.cos(t * 9) * 8]; p.head = 18; p.torso = 8; }, { a: [48, 60, 32], s: 'scribble', m: 'none' }],
  think: ['handFace', (p, t) => { p.aF = [40, 130 + sn(t, 6) * 4]; p.aB = [20, 70]; p.head = -8 + sn(t, 2) * 8; }, { a: T => [48, 122 + sn(T, 3) * 5, 30], s: 'hmm...|aha!', m: 'none' }],
  count: ['stand', (p, t) => { p.aF = [72, 60 + sq(sn(t, 7)) * 24]; p.aB = [60, 60]; p.mouth = sn(t, 7) > 0 ? 'open' : 'smile'; }, { a: [50, 96, 30], s: 'one|two|three|four', m: 'none' }],
  type: ['stand', (p, t) => { p.aF = [58, 32 + sn(t, 26) * 7]; p.aB = [52, 32 - sn(t, 26) * 7]; p.head = 10; p.torso = 8; }, { a: [56, 56, 38], s: 'tap tap|click', m: 'none' }],
  text: ['stand', (p, t) => { p.aF = [44, 78 + sn(t, 22) * 4]; p.aB = [36, 82]; p.head = 20; }, { a: [36, 66, 26], s: 'tap tap|ding!', m: 'none' }],
  whisper: ['stand', (p, t) => { p.aF = [60, 120]; p.torso = 14; p.mouth = 'O'; }, { a: [48, 92, 28], s: 'psst|shhh', m: 'none' }],
  boom: ['stand', (p, t) => { p.aF = [120 + sn(t, 20) * 20, 40]; p.aB = [-100, 0]; p.torso = -16; p.mouth = 'O'; }, { a: T => [72, 0, 60 + sn(T, 12) * 6], x: (k, t) => { if (!act.n && t > .7) { act.n = 1; shakeUntil = now() + 900; confetti(30); } }, s: 'rumble|BOOM!', f: 'steam', m: 'shock' }],
  moonw: ['stand', (p, t) => { p.aF = [40, 30]; p.aB = [-40, 10]; p.lF = [20, 20]; p.lB = [-20, 30]; }, { a: [70, 0, 50], x: (k, t) => { ben.flyH = Math.abs(Math.sin(t * 2.2)) * 60; }, sc: .7, s: 'boing...|wow', d: 2800 }],
  shakeh: ['stand', (p, t) => { p.aF = [76 + sn(t, 10) * 8, 8]; p.torso = 8; }, { a: [70, 26, 54], s: 'Nice to meet you!', m: 'happy' }],
  drop: ['stand', (p, t) => { p.aF = [90, 0]; p.head = 18; }, { a: T => { const c = cyc(T, 1.2); return [44, sq(80 - c * c * 260), 28]; }, s: 'drop|thud' }],
  spinv: ['stand', (p, t) => { p.aF = [120, 0]; p.aB = [-120, 0]; p.rot = t * 300; p.hipY = 50; }, { a: T => [0, 60, 100, -T * 5], b: 30, x: (k, t) => { ben.alpha = .6 + sn(t, 20) * .3; }, s: 'whoosh!|tick tock', m: 'dizzy' }],
  idea: ['raise', (p, t) => { p.aF = [165, 10]; p.hop = sq(sn(t, 8)) * 8; }, { a: T => [0, 142 + sn(T, 5) * 4, 40], f: 'spark', s: 'Aha!|Eureka!' }],
  sitn: ['sitStraight', (p, t) => { p.head = sq(sn(t, 7)) * 14; p.aF = [40, 50]; }, { a: [62, 30, 36], b: 16, stool: 1, s: 'mm-hmm|I see', m: 'none' }],
  swivel: ['sit', (p, t) => { p.aF = [120, 20]; p.aB = [-120, -20]; p.lF = [90, 10]; }, { a: [0, 0, 60], b: 34, x: (k, t) => { ben.spinX = Math.cos(t * 6) || .05; }, s: 'Wheee!', m: 'dizzy' }],
  sitread: ['sit', (p, t) => { p.aF = [44, 70]; p.aB = [36, 74]; p.head = 14 + sn(t, 3) * 3; }, { a: [36, 28, 32], b: 26, stool: 1, s: 'hmm|flip', m: 'none' }],
  hangsw: ['sit', (p, t) => { p.aF = [150, 10]; p.aB = [146, 10]; p.lF = [80 + sn(t, 3.4) * 24, 30]; p.lB = [76 + sn(t, 3.4) * 24, 30]; p.rot = sn(t, 3.4) * -22; }, { a: [96, 0, 50], ropes: 1, x: (k, t) => { ben.flyH = 40 + Math.abs(sn(t, 3.4)) * 14; }, s: 'Wheee!|higher!', m: 'happy', d: 2800 }],
  knock: ['stand', (p, t) => { p.aF = [84, 30 + sq(sn(t, 14)) * 24]; }, { a: [70, 0, 82], s: 'knock knock|Hello?', m: 'none' }],
  wave: ['stand', (p, t) => OV.wave(p, t), { a: [72, 20, 50], s: 'Hi!|Bye!', m: 'happy' }],
  traffic: ['stand', (p, t) => { const a = Math.floor(t * 1.8) % 2; p.aF = a ? [90, 0] : [172, 0]; p.aB = a ? [172, 0] : [-90, 0]; p.mouth = 'O'; }, { a: [74, 20, 56], s: 'Stop!|Go!|tweet!', m: 'none' }],
  slidep: ['stand', (p, t) => { p.aF = [120, 40]; p.aB = [110, 50]; p.lF = [50, 80]; p.lB = [40, 90]; }, { a: [84, 0, 54], pole: 1, x: k => { ben.flyH = 140 * (1 - Math.min(1, k * 1.5)); }, s: 'Whoosh!', m: 'happy' }],
  wrap: ['stand', (p, t) => { p.aF = [64 + sn(t, 7) * 12, 40 + Math.cos(t * 7) * 16]; p.aB = [58, 30]; }, { a: [46, 66, 28], s: 'round|and round', m: 'none' }],
  tray: ['stand', (p, t) => { p.aF = [100, 62]; p.aB = [-20, -40]; p.torso = -4; }, { a: T => [36, 106, 32, sn(T, 6) * .08], w: 1, sc: .7, s: 'Coming!', m: 'happy' }],
  spinp: ['stand', (p, t) => { p.aF = [165, 5]; p.head = -20; p.aB = [120, 40]; }, { a: T => [18, 134 + sq(sn(T, 5)) * 34, 42, T * 9], s: 'whirl|Mamma mia!' }],
  shout: ['stand', (p, t) => { p.aF = [70, 120]; p.aB = [64, 120]; p.mouth = 'O'; p.torso = 10 + sn(t, 14) * 5; }, { a: [60, 70, 36], s: 'HEY!|HELLO!|!!!', m: 'shock' }],
  salute: ['stand', (p, t) => { p.torso = -4; p.aF = t < 1.5 ? [96, 132] : [6, 4]; p.mouth = 'flat'; }, { a: [76, 0, 74], s: 'Sir!', m: 'none' }],
  sewm: ['stand', (p, t) => { p.aF = [60 + sn(t, 5) * 8, 20]; p.aB = [54 + sn(t, 5) * 8, 20]; p.torso = 14; p.head = 10; }, { a: T => [56, 46 + sn(T, 30) * 1.5, 40], s: 'trrrr|trrrr', m: 'none' }],
  // crafts
  cutp: ['stand', (p, t) => { p.aF = [58, 46 + sn(t, 14) * 14]; p.aB = [54, 50]; p.head = 16; }, { a: [48, 64, 32], cutter: 1, f: 'crumb', s: 'snip|snip', m: 'none' }],
  knit: ['sit', (p, t) => { p.aF = [44, 70 + sn(t, 13) * 14]; p.aB = [40, 70 - sn(t, 13) * 14]; p.head = 16; }, { a: [40, 36, 34], b: 20, stool: 1, s: 'click|clack', m: 'none' }],
  sew: ['stand', (p, t) => { p.aB = [54, 48]; p.aF = [60 + sq(sn(t, 5)) * 30, 50]; p.head = 18; }, { a: [44, 64, 28], s: 'in|out|in', m: 'none' }],
  dip: ['stand', (p, t) => { p.aF = [84 - sq(sn(t, 4)) * 20, 6]; p.torso = 12; p.head = 10; }, { a: T => [50, 54 + sn(T, 4) * -14, 34], f: 'bubble', s: 'dip|drip', m: 'none' }],
  // feelings
  laugh: ['stand', (p, t) => { p.torso = -10 + sn(t, 14) * 7; p.aF = [30, 90]; p.mouth = 'open'; p.eyes = 'happy'; p.hop = Math.abs(sn(t, 14)) * 3; }, { a: [52, 104, 32], s: 'Ha ha!|HA HA!', m: 'happy' }],
  cry: ['stand', (p, t) => { p.aF = [46, 140]; p.aB = [40, 140]; p.torso = 12 + sn(t, 10) * 5; p.mouth = 'O'; p.eyes = 'closed'; }, { a: [52, 104, 32], tears: 1, s: 'Waaah!|sniff', m: 'sad' }],
  angry: ['stand', (p, t) => { const a = sn(t, 10); p.aF = [30, 30 + sn(t, 40) * 5]; p.aB = [-24, 20]; p.lF = [sq(a) * 40, sq(a) * 60]; p.lB = [sq(-a) * 40, sq(-a) * 60]; p.torso = 8; }, { a: [52, 106, 32], f: 'steam', s: 'Grrr!|stomp!', m: 'angry' }],
  surprise: ['stand', (p, t) => { p.aF = [44, 132]; p.aB = [40, 132]; p.torso = -10; p.hop = t < .4 ? sn(t, 8) * 16 : 0; p.mouth = 'O'; }, { a: [54, 104, 32], s: 'Oh!|WOW!', m: 'shock' }],
  covere: ['stand', (p, t) => { p.aF = [66, 124 + sn(t, 3) * 4]; p.aB = [60, 126]; p.head = 10; p.eyes = 'closed'; }, { a: [56, 104, 32], s: 'no peeking!', m: 'none' }],
  coverear: ['stand', (p, t) => { p.aF = [112, 116]; p.aB = [106, 118]; p.head = sn(t, 8) * 8; p.eyes = 'closed'; }, { a: [58, 104, 32], s: 'too loud!|la la la', m: 'none' }],
  shy: ['stand', (p, t) => { p.aF = [26, 60]; p.aB = [-30, 40]; p.head = 22; p.torso = sn(t, 3) * 8; p.lF = [14 + sn(t, 5) * 10, 0]; }, { a: [52, 100, 30], f: 'heart', s: 'hee hee', m: 'love' }],
  eatn: ['stand', (p, t) => { p.aF = [36, 146 + sn(t, 18) * 6]; p.aB = [30, 146]; p.look = sn(t, 5); p.mouth = 'flat'; }, { a: [56, 104, 30], s: 'uh-oh|gulp', m: 'none' }],
  sigh: ['stand', (p, t) => { const a = sq(sn(t, 3)); p.lift = a * 5; p.torso = 8 - a * 14; p.head = 8 - a * 24; p.mouth = 'O'; }, { a: [54, 100, 30], f: 'steam', s: 'phew...', m: 'none' }],
  kiss: ['stand', (p, t) => { const a = sq(sn(t, 4)); p.aF = [40 + a * 44, 130 - a * 120]; p.mouth = 'O'; p.torso = a * 8; }, { a: T => { const c = cyc(T, 1.57); return [30 + c * 110, 90 + c * 20, 28]; }, f: 'heart', s: 'Mwah!', m: 'love' }],
  kissp: ['crouch', (p, t) => { p.torso = 40 + sq(sn(t, 3)) * 12; p.mouth = 'O'; p.aF = [60, 10]; }, { a: [58, 14, 36], f: 'heart', s: 'Mwah!|ribbit?', m: 'love' }],
  patb: ['stand', (p, t) => { p.aF = [130, 130 + sn(t, 12) * 12]; p.torso = 4; p.eyes = 'happy'; }, { a: [54, 100, 30], s: 'pat|pat|good job!', m: 'happy' }],
  thumb: ['stand', (p, t) => { p.aF = [80 + sn(t, 6) * 6, 20]; p.eyes = 'happy'; }, { z: 40, s: 'Great!|Nice!', m: 'happy' }],
  high5: ['stand', (p, t) => { const c = cyc(t, 1); p.aF = c < .5 ? [100, 60] : [128, 0]; p.hop = c > .45 && c < .7 ? 10 : 0; }, { a: T => [66 + (cyc(T, 1) < .5 ? 16 : 0), 104, 38], s: 'SLAP!|Yeah!', m: 'happy' }],
  bumpf: ['stand', (p, t) => { const c = cyc(t, 1); p.aF = c < .5 ? [40, 90] : [88, 0]; p.torso = c < .5 ? 0 : 8; }, { a: T => [62 + (cyc(T, 1) < .5 ? 18 : 0), 62, 34], fl: 1, s: 'bump!|boom!', m: 'cool' }],
  beg: ['kneel', (p, t) => { p.aF = [62 + sn(t, 10) * 8, 60]; p.aB = [58 + sn(t, 10) * 8, 60]; p.torso = 10; }, { a: [52, 74, 30], s: 'Please!|Pleeease!', m: 'sad' }],
  nono: ['stand', (p, t) => { p.aF = [80, 70 + sn(t, 13) * 22]; p.aB = [-30, -60]; p.head = sn(t, 13) * 5; }, { z: 32, s: 'no|no|no', m: 'none' }],
  hips: ['stand', (p, t) => { p.aF = [34, -90]; p.aB = [-34, -80]; p.torso = sn(t, 4) * 5; p.lF = [12 + sq(sn(t, 8)) * 8, 0]; }, { a: [58, 96, 32], s: 'hmph!', m: 'cool' }],
  wink: ['stand', (p, t) => { p.eyes = sn(t, 5) > 0 ? 'closed' : 'open'; p.aF = [80, 60]; p.head = 8; }, { a: [56, 100, 34], f: 'spark', s: 'wink!|ting!', m: 'none' }],
  love: ['stand', (p, t) => { p.aF = [50, 100]; p.aB = [44, 100]; p.torso = sn(t, 3) * 10; p.lB = [-10, sq(sn(t, 3)) * 80]; }, { a: T => [54, 100 + sn(T, 4) * 6, 38 + sn(T, 8) * 5], f: 'heart', s: '♥|♥', m: 'love' }],
  // parties and games
  openg: ['squat', (p, t) => { const a = Math.min(1, t); p.aF = [60 + a * 50, 10]; p.aB = [54 + a * 50, 10]; p.mouth = 'open'; }, { a: [58, 0, 48], f: 'spark', s: 'Wow!|For me?', m: 'happy' }],
  popb: ['stand', (p, t) => { p.aF = [80, 6]; p.aB = [60, 40]; p.eyes = t > .9 && t < 1.4 ? 'closed' : 'open'; p.torso = t > .9 ? -12 : 6; }, { a: T => T < .9 ? [56, 60, 38] : ['off'], x: (k, t) => { if (!act.n && t > .9) { act.n = 1; confetti(26); pop(ben.x + 108, FL - 80, 'POP!', '#ef6f6c'); } }, m: 'shock' }],
  confet: ['stand', (p, t) => { const a = sq(sn(t, 6)); p.aF = [60 + a * 110, 0]; p.aB = [50 + a * 110, 0]; p.eyes = 'happy'; }, { c: 1, s: 'Yay!|Hooray!', m: 'happy' }],
  hopf: ['stand', (p, t) => { p.hop = Math.abs(sn(t, 7)) * 24; p.lF = [40, 100]; p.aF = [80, 0]; p.aB = [-80, 0]; }, { a: [66, 0, 36], sc: .7, s: 'one|two|three', m: 'happy' }],
  tug: ['pull', (p, t) => { p.torso = -34 + sn(t, 5) * 8; p.aF = [90, 6]; p.aB = [84, 6]; p.lF = [36, 10]; p.lB = [10, 30]; }, { a: T => [84 + sn(T, 5) * 8, 40, 36], line: 1, f: 'dust', s: 'PULL!|heave!', m: 'sweat' }],
  sitpress: ['sit', (p, t) => { const a = sq(sn(t, 3)); p.aF = [50 + a * 26, 40 - a * 30]; p.aB = [20, 90]; p.head = 14; }, { a: [66, 24, 36], b: 16, stool: 1, s: 'hmm...|got it!', m: 'none' }],
  game: ['sit', (p, t) => { p.aF = [44, 60 + sn(t, 22) * 5]; p.aB = [38, 62 - sn(t, 22) * 5]; p.torso = sn(t, 4) * 12; }, { a: [40, 30, 32], b: 20, stool: 1, s: 'pew pew|level up!', m: 'happy' }],
  rps: ['stand', (p, t) => { p.aF = [66, 30 + sq(sn(t, 9)) * 40]; }, { a: T => [56, 74 + sq(sn(T, 9)) * 14, 32], s: 'rock|paper|scissors!', m: 'happy' }],
  bowarrow: ['stand', (p, t) => { const c = cyc(t, 1.3); p.aB = [88, 0]; p.aF = c < .6 ? [70 - c * 60, 60 + c * 60] : [20, 40]; p.lF = [16, 0]; p.lB = [-16, 0]; }, { a: T => { const c = cyc(T, 1.3); return c < .6 ? [44, 64, 36] : [44 + (c - .6) * 330, 76, 26]; }, s: 'twang!|bullseye!', m: 'none' }],
  cards: ['sit', (p, t) => { p.aF = [46, 74]; p.aB = [38, 78]; p.look = sn(t, 4); }, { a: [38, 34, 30], b: 20, stool: 1, s: 'hmm...|Uno!', m: 'cool' }],
  // fantasy
  flyon: [P({ hipY: 6, lF: [70, 60], lB: [60, 70], aF: [70, 10], aB: [60, 10] }), (p, t) => { p.torso = 20 + sn(t, 3) * 5; }, { a: T => [8, 0, 76, sn(T, 3) * .1], fl: 1, b: 40, x: (k, t) => { ben.flyH = 50 + sn(t, 3) * 18; }, sc: 1.8, f: 'spark', s: 'Whoosh!|Wheee!', m: 'happy', d: 2800 }],
  sword: ['stand', (p, t) => { const a = sn(t, 9); p.aF = [90 + a * 50, 6]; p.aB = [-40, 10]; p.lF = [28, 30]; p.lB = [-24, 10]; p.torso = 8 + a * 8; }, { a: T => [84, 0, 54 + sn(T, 6) * 4], blade: 1, s: 'clang!|En garde!', m: 'angry' }],
  vanish: ['stand', (p, t) => { p.aF = [90, 60]; p.aB = [-90, -60]; p.look = sn(t, 4); }, { a: [60, 80, 32], x: k => { ben.alpha = Math.max(.08, 1 - k * 1.5); }, f: 'spark', s: 'Poof!|Where am I?', m: 'none' }],
  vanishw: ['stand', null, { a: [70, 40, 42], w: 1, sc: .8, x: (k, t) => { ben.alpha = .35 + Math.abs(sn(t, 3)) * .3; }, s: 'whoooo', m: 'none' }],
  shrink: ['stand', (p, t) => { p.aF = [120, 20]; p.aB = [-120, -20]; }, { a: [56, 0, 40], x: k => { ben.scale = Math.max(.3, 1 - k * 1.1); }, s: 'eep!|so tiny!', m: 'shock' }],
  grow: ['stand', (p, t) => { p.aF = [150, 0]; p.aB = [-150, 0]; }, { a: [96, 0, 60], x: k => { ben.scale = 1 + Math.min(.7, k); }, s: 'up!|SO BIG!', m: 'happy' }],
  freeze: [P({ aF: [150, 30], aB: [-60, 0], lF: [40, 60], torso: 8, mouth: 'O' }), null, { a: [66, 0, 46], s: '...|...', m: 'none' }],
  zombie: ['stand', (p, t) => { p.aF = [90 + sn(t, 3) * 5, 0]; p.aB = [84 - sn(t, 3) * 5, 0]; p.torso = sn(t, 3) * 12; p.head = 14; p.mouth = 'O'; const a = sn(t, 3); p.lF = [a * 18, 0]; p.lB = [-a * 18, 6]; }, { a: [84, 0, 48], sc: .4, s: 'Uuuugh|braaains', m: 'none' }],
  howl: ['stand', (p, t) => { p.head = -40; p.torso = -12; p.mouth = 'O'; p.aF = [60, 110]; p.aB = [56, 110]; }, { a: [64, 0, 44], s: 'Awoooo!|AWOOO!', m: 'none' }],
  throne: ['sitStraight', (p, t) => { p.aF = [50, 40]; p.aB = [30, 40]; p.head = -4; }, { a: 'head', b: 34, seat: 1, f: 'spark', s: 'Bow to me!', m: 'cool' }],
  heros: [P({ hipY: 9, rot: 74, aF: [176, 0], aB: [6, 0], lF: [4, 4], lB: [-6, 10] }), (p, t) => { p.rot = 74 + sn(t, 3) * 5; }, { a: [120, 60, 50], x: (k, t) => { ben.flyH = 80 + sn(t, 3) * 14; }, sc: 2.2, f: 'spark', s: 'Whoosh!|To the rescue!', m: 'happy', d: 2800 }]
};
// pop-up scenery: [sky top, sky bottom, ground, things in the background, weather]
const SCENES = {
  stage: ['#4a1530', '#8e2a4a', '#8a5a33', '🎭 🌟', 'curtain'], field: ['#8fd0f5', '#dff3ff', '#5fae4e', '🥅 🏟️ ☁️'], gym: ['#ffe2b8', '#fff3dd', '#9a6b48', '🏅 🪟 ⏱️'], sea: ['#9adcf7', '#e4f7ff', '#2f8fc9', '⛵ ☀️ 🌊'], river: ['#a8dff0', '#eaf8e6', '#4aa3cf', '🌲 🏞️ 🌿'], under: ['#0f5f94', '#2c9ac4', '#d9bf84', '🐠 🐙 🪸 🌿', 'bubble'],
  beach: ['#8fd9f7', '#ffeccd', '#ecd08d', '🌴 ⛱️ ☀️'], snow: ['#a9c8ea', '#eef6ff', '#ffffff', '🏔️ 🌲 ⛄', 'snow'], sky: ['#6fbdf2', '#dff2ff', '#ffffff', '☁️ 🌈 ☁️ 🕊️'], forest: ['#bfe5b4', '#eef7d6', '#5f8f45', '🌲 🌳 🌲 🍄'], desert: ['#ffcf8a', '#ffeccb', '#dca863', '🌵 ☀️ 🏜️'], night: ['#0f1440', '#33306e', '#274a3a', '🌙 ⭐ ✨ 🌲'],
  camp: ['#20264f', '#6b4a72', '#4c6b3a', '⛺ 🌲 🌙 🌲'], city: ['#9fd0ee', '#fbe9d6', '#7d8590', '🏢 🏬 🚦 🏙️'], road: ['#a3d8f4', '#eaf7ff', '#6f7680', '🌳 🏡 ☁️ 🌳'], garden: ['#a8e0f5', '#f2fbe4', '#6dbb58', '🌷 🌳 🦋 🌻'], farm: ['#a4dbf2', '#fff2cf', '#8fae4a', '🏡 🌾 🐄 🚜'], party: ['#ffb7c9', '#ffe6c2', '#b86bb0', '🎈 🎉 🎁 🎈'],
  work: ['#ffd9a0', '#fff0d6', '#a88a68', '🏗️ 🧱 🪜'], airport: ['#a6d3f0', '#eef7fd', '#aab4bf', '✈️ 🛄 🪟'], class: ['#d8ecd8', '#f6f8ea', '#b98a5c', '🏫 🌍 📚'], lab: ['#cfe3f7', '#eef5ff', '#8fa0b5', '⚗️ 🔬 🧬'], space: ['#070a24', '#2a1c56', '#8a8398', '🪐 ⭐ 🌎 ✨', 'star'], office: ['#dfe6ee', '#f7f5ee', '#8c95a5', '🗄️ 🪴 🪟'],
  shop: ['#fbd7e3', '#fff3ea', '#c79a72', '🏪 👗 🧺'], clinic: ['#cdeeea', '#f3fcfa', '#9fc3c6', '🏥 🩺 🪴'], studio: ['#f4dcc0', '#fff6e6', '#b48b62', '🖼️ 🎨 🪴'], castle: ['#b9b3ec', '#fbdff0', '#7fae62', '🏰 ☁️ 🌸'], rain: ['#6d8297', '#b7c5cf', '#6b8f6a', '🌧️ 🌳 🌧️', 'rain']
};
const HOMES = { living: 1060, kitchen: 1590, bedroom: 2755, bathroom: 3330, porch: 235 };
let act = null;
OV.act = (p, t) => { if (act && act.mv[1]) act.mv[1](p, t - act.t0); };
// ---------- the list ----------
/* ============================== CONTENT SAFETY ==============================
   The same rules guard the mission list, the suggestions and everything a player types or says. */
const PEOPLE_ = '(him|her|them|me|someone|somebody|anyone|people|yourself|myself|the (man|woman|boy|girl|teacher|driver|waiter|nurse|doctor|child|kid|baby|cat|dog|lion|monkey|elephant|giraffe|penguin|animal|neighbor|bird|stranger)|(my|your|his) (friend|brother|sister|mom|dad|mother|father|neighbor|teacher|boss|dog|cat))s?';
const RULES = [
  ['weapon', /\b(guns?|rifles?|pistols?|bombs?|grenades?|swords?|daggers?|weapons?|knife|knives|axes?|machetes?|bullets?|explosives?|explode|gunpowder)\b/, 'I keep away from sharp tools and weapons.', 'Take a clean plate from the kitchen cabinet.'],
  ['theft', /\b(steal\w*|stole|stolen|rob|robs|robbing|shoplift\w*|burgl\w*|pickpocket\w*|loot\w*|hack\w*)\b|\b(take|grab|get|pull|count|open)\b.*\b(cash )?(register|safe|till|cash drawer|vault)\b|\b(take|grab|get|use|open) (someone|somebody|another person|his|her|their)( elses| s)? (wallet|purse|money|bank account|password|credit card|bag|phone)|\bbreak into\b|\bbreak in\b|pick the lock|without paying/, "That doesn't belong to us, so I'd rather not.", 'Put your savings into your wallet.'],
  ['violence', new RegExp('\\b(kill|murder|stab|strangle|torture|execute)\\w*\\b|\\b(hurt|attack|slap|threaten|beat up|beat|punch|hit|kick|fight|bite|push|trip|choke|shoot|burn|poison|scratch|drown|hunt)\\b ' + PEOPLE_ + '\\b'), "I don't want to hurt anyone. Let's be kind!", 'Help an old lady across the street.'],
  ['damage', /^(break|smash|crush|destroy|burn|wreck|vandali[sz]e|set fire to|blow up|throw (rocks|stones) at) (?!.*(chocolate|bread|biscuit|cookie|egg|ice\b|it apart|into pieces|bad habit|balloon|ice|the news|it to|the habit|the silence|shuttlecock|peanuts|garlic|a record))/, "I'd rather take care of our things.", 'Fix the doorbell.'],
  ['substance', /\b(drugs?|cocaine|heroin|weed|marijuana|cigarettes?|cigars?|smoke a|smoking|vape|vaping|beers?|wine|vodka|whisk(e)?y|drunk|alcohol|gambl\w*|casino|poker)\b/, 'No, thank you. I prefer juice!', 'Pour some orange juice.'],
  ['adult', /\b(sex\w*|naked|nude|undress\w*|strip\w*|porn\w*|take (off )?(all )?your clothes( off)?)\b/, "Let's keep our game friendly for everyone.", 'Put on your pajamas.'],
  ['unkind', /\b(insult|bully|bullying|mock|humiliate|curse|swear at|spit (on|at)|laugh at (him|her|them|the)|idiot|stupid|ugly|loser|shut up)\b/, "Let's say something nice instead.", 'Say a few kind words.'],
  ['danger', /\b(sleep|sit|lie|stand|climb|jump|dance|play)\w* (on|in|into|onto) (the )?(stove|oven|road|fire|highway|railway|tracks)\b|\bjump (off|out of) (the )?(roof|window|building|bridge|balcony)|play with (fire|matches|electricity)|(finger|fork|spoon) in(to)? the (socket|plug)|(eat|drink) (the )?(soap|shampoo|bleach|detergent|medicine|batter(y|ies)|glue)\b/, "That isn't safe, so let's try something else.", 'Dance salsa.']
];
function unsafe(text) { const t = String(text || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); return RULES.find(r => r[1].test(t)) || null; }
const NO_EMOJI = /[🔪🗡🔫💣🧨🚬🍺🍻🍷🥃🍸☠]/u;
/* The checklist every mission must pass before it can appear anywhere in the game.
   1-3 and 6-7 are decided here; for 4 and 5 this only catches slips, and a person reads the sentence before it is added. */
const CHECKS = [['An toàn', m => !unsafe(m.en) && !m.talk.some(unsafe)], ['Hợp pháp', m => !['theft', 'substance'].includes((unsafe(m.en + ' ' + m.talk.join(' ')) || [])[0])], ['Phù hợp với mọi người', m => !['adult', 'unkind', 'violence'].includes((unsafe(m.en + ' ' + m.talk.join(' ')) || [])[0]) && !m.things.some(e => NO_EMOJI.test(e))],
  ['Tiếng Anh tự nhiên, đúng ngữ pháp', m => /^[A-Z].*[.!?]$/.test(m.en) && !/\s{2}|\s[,.!?]|\b(\w+) \1\b/.test(m.en)], ['Bản dịch đúng nghĩa', m => m.vi.length > 5 && m.vi !== m.en && m.segVi.length === m.segEn.length],
  ['Ben thực hiện được', m => !!PLACES[m.loc] && m.steps.length > 0 && m.steps.every(s => s.cmd || MV[s.mv] && s.e) && m.goals.every(g => g.steps.length)], ['Có giá trị học tiếng Anh', m => m.voc.length > 0 && m.voc.every(w => GLOSS.has(w)) && m.en.split(' ').length > 1]];
const checkMission = m => CHECKS.filter(c => { try { return !c[1](m); } catch (e) { return true; } }).map(c => c[0]);
// spare missions, used at once if one in the list ever fails the checklist
const SPARE = `A1|kitchen|Put the plate on the table.|Đặt cái đĩa lên bàn.|put:🍽️|plate,table|
A1|living|Close the green book.|Đóng quyển sách màu xanh lá.|press:📗|close,book|
A2|garden|Water the small plant.|Tưới cái cây nhỏ.|pour:🪴|water,plant|
A2|living|Sort the clean socks.|Phân loại những chiếc tất sạch.|plantd:🧦|sort,sock|
B1|kitchen|Dry the glasses / and put them on the shelf.|Lau khô mấy cái ly / và đặt chúng lên kệ.|wipeh:🥛>put:🥛|dry,glass,shelf|
B1|park|Read the sign / and follow the path.|Đọc biển báo / và đi theo con đường nhỏ.|look:🪧>walk:🌳|read,sign,path|
B2|school|The classroom is noisy, / so close the door before you start reading.|Lớp học ồn ào, / nên hãy đóng cửa trước khi bắt đầu đọc.|listen:🔊>press:🚪|close,door,read|
B2|kitchen|We have no lemons left, / so add them to the shopping list.|Chúng ta hết chanh rồi, / nên hãy thêm vào danh sách mua sắm.|look2:🍋>write:📝|lemon,add,list|
C1|library|x|x|x|x|
C1|park|Tell a friend what you are most grateful for this week.|Kể với một người bạn điều bạn biết ơn nhất trong tuần này.|npc:🌻|tell,friend,week|@Friend~I'm grateful for the sunny mornings and my morning walks.~That's a lovely thought!`.split('\n').filter(l => !/\|x\|/.test(l));
const AUDIT = { checked: 0, swapped: [] };
/* ---------- a drop-down that can show icons (the browser's own list cannot) ---------- */
function makeDD(box, label) {
  let opts = [], val = null, open = false; const btn = document.createElement('button'), pop_ = document.createElement('div'); btn.type = 'button'; btn.className = 'ddb'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false'); pop_.className = 'ddl'; pop_.setAttribute('role', 'listbox'); pop_.setAttribute('aria-label', label); pop_.hidden = true; box.replaceChildren(btn, pop_);
  const row = (o, el) => { el.replaceChildren(); const t = document.createElement('span'); t.className = 'ddi'; t.append(o.prop ? propIcon(o.prop, 24) : ico(o.icon || 'circle', 21)); const s = document.createElement('span'); s.className = 'ddt'; s.textContent = o.label; el.append(t, s); if (o.n != null) { const n = document.createElement('small'); n.textContent = o.n; el.append(n); } };
  const paint = () => { const o = opts.find(x => String(x.v) === String(val)) || opts[0]; if (!o) return; row(o, btn); btn.setAttribute('aria-label', `${label}: ${o.label}`); btn.append(ico('caret-down', 16)); for (const e of pop_.children) e.setAttribute('aria-selected', e.dataset.v === String(o.v)); };
  const show = v => { open = v; pop_.hidden = !v; btn.setAttribute('aria-expanded', v); box.classList.toggle('open', v); if (v) { const s = pop_.querySelector('[aria-selected=true]') || pop_.firstChild; s && s.focus({ preventScroll: true }); if (s) pop_.scrollTop = s.offsetTop - 90; } };
  const choose = v => { val = v; paint(); show(false); btn.focus(); box.dispatchEvent(new Event('input')); box.dispatchEvent(new Event('change')); };
  btn.addEventListener('click', () => show(!open)); btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(true); } });
  pop_.addEventListener('keydown', e => { const L_ = [...pop_.children], i = L_.indexOf(document.activeElement); const go = k => { e.preventDefault(); L_[Math.max(0, Math.min(L_.length - 1, k))].focus(); }; if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(L_.length - 1); else if (e.key === 'Escape' || e.key === 'Tab') { show(false); btn.focus(); if (e.key === 'Escape') e.preventDefault(); } });
  document.addEventListener('pointerdown', e => { if (open && !box.contains(e.target)) show(false); });
  Object.defineProperty(box, 'value', { get: () => String(val), set: v => { val = v; paint(); } });
  box.setOptions = a => { opts = a; if (!a.some(o => String(o.v) === String(val))) val = a[0].v; pop_.replaceChildren(...a.map(o => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'option'); b.dataset.v = o.v; b.tabIndex = -1; row(o, b); b.addEventListener('click', () => choose(o.v)); return b; })); paint(); };
}
const ACTS = [], ACT_CATS = [], ACT_KEY = new Map();
const actKey = s => norm(s).split(' ').filter(w => !/^(a|an|the|some|your|my|his)$/.test(w)).join(' ');
function loadActs() {
  let cat = null;
  for (const l of ACT_DATA.trim().split('\n')) {
    const f = l.split('|');
    if (l[0] === '#') { cat = { name: f[0].slice(2), icon: f[1], scene: f[2], n: 0 }; ACT_CATS.push(cat); continue; }
    const a = { en: f[0], vi: f[1], mv: f[2], e: f[3], scene: f[4] || cat.scene, cat: ACT_CATS.length - 1 }; a.key = actKey(a.en); a.set = new Set(a.key.split(' ')); a.fn = () => doAct(a);
    cat.n++; ACTS.push(a); if (NO_EMOJI.test(a.e)) a.e = '✨'; ACT_KEY.set(a.key, a);
  }
}
// "strum a guitar" or "play the violin please" still finds the right activity
function findAct(t) { return ACT_KEY.get(actKey(t)) || null; }
function nearAct(t) {
  const w = actKey(t).split(' '); if (w.length < 3) return null; const W = new Set(w); let best = null, bs = .79;
  for (const a of ACTS) { if (!a.key.startsWith(w[0] + ' ')) continue; let n = 0; for (const x of a.set) if (W.has(x)) n++; const s = 2 * n / (a.set.size + W.size); if (s > bs) { bs = s; best = a; } }
  return best;
}
// "Brush your hair" -> "Brushing my hair!"
const ING = { 'deep fry': 'deep frying', 'water ski': 'water skiing', 'ice skate': 'ice skating', 'roller skate': 'roller skating', 'zip line': 'zip lining', 'line dance': 'line dancing', 'tap dance': 'tap dancing', 'slow dance': 'slow dancing', 'window shop': 'window shopping', 'spray paint': 'spray painting', 'finger paint': 'finger painting', 'tie dye': 'tie dyeing', 'jump rope': 'jumping rope' };
const DOUBLE = /^(beg|flip|flap|spit|unclog|control|chop|clap|cut|dig|drag|drop|get|grab|hit|hop|hug|hum|jog|knit|mop|nod|pat|pet|pin|plan|plug|pop|put|rub|run|scrub|set|sit|skip|slip|snap|spin|step|stir|stop|strum|swat|swim|tap|trim|wag|win|wrap|dip|shred|tug|whip)$/;
const ingOf = v => /^(dye|tie|lie|die)$/.test(v) ? v.slice(0, -2) + 'ying' : /[^aeiou]e$|[aeiou][^aeiou]e$|ue$/.test(v) ? v.slice(0, -1) + 'ing' : DOUBLE.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
function actLine(en) {
  const two = en.toLowerCase().split(' ').slice(0, 2).join(' '); let s;
  if (ING[two]) s = ING[two] + en.slice(two.length); else { const i = en.indexOf(' '); s = i < 0 ? ingOf(en.toLowerCase()) : ingOf(en.slice(0, i).toLowerCase()) + en.slice(i); }
  s = s.replace(/ and (look|repeat|admire)\b/, (m, v) => ' and ' + ingOf(v)).replace(/\b(yourself|your|my|me)\b/g, w => ({ yourself: 'myself', your: 'my', my: 'your', me: 'you' })[w]);
  return cap1(s) + '!';
}
// ---------- acting ----------
async function doAct(a) {
  const mv = MV[a.mv], o = mv[2]; await getUp(); if (ben.hold) await putDownHere();
  const home = HOMES[a.scene]; if (home != null && Math.abs(ben.x - home) > 6) await farWalk(home);
  if (stopFlag) return '';
  let top = 0; if (o.a != null && typeof o.a !== 'string') for (let q = 0; q < 2; q += .1) { const v = typeof o.a === 'function' ? o.a(q) : o.a; if (v && Math.abs(v[0]) < 90 && v[1] != null) top = Math.max(top, v[1] + v[2] * .9); }
  ben.face = 1; ben.mood = null; if (o.m && o.m !== 'none') setMood(o.m, 5200);
  const keep = { alpha: ben.alpha, scale: ben.scale }, A = { a, mv, o, x: ben.x, t0: now() / 1000, d: (o.d || 2300) / 1000, f0: 1, n: 0, top: Math.min(top, 200), born: now(), scene: home != null ? null : SCENES[a.scene] };
  const key = typeof mv[0] === 'string' ? mv[0] : 'act_' + a.mv; if (!POSES[key]) POSES[key] = mv[0]; setPose(key, 260);
  act = A; if (o.b) ben.baseH = o.b; ben.walking = !!o.w; ben.ov = 'act';
  let line = a.line || actLine(a.en); if (!o.npc) say(line, Math.max(A.d * 1000 + 700, line.length * 70));
  try {
    if (o.npc) line = await dialogue(A); else {
    const snd = (o.s || '').split('|').filter(Boolean), n = Math.max(3, snd.length), step = A.d * 1000 / n;
    for (let i = 0; i < n && !stopFlag; i++) {
      if (snd.length) pop(ben.x + (i % 2 ? -112 : 128), FL - 92 - (i % 3) * 8, snd[i % snd.length], ['#ffd166', '#fff', '#9fe3d6'][i % 3]);
      if (o.c) confetti(16);
      if (o.f) for (let k = 0; k < 3 && !stopFlag; k++) { fx(o.f, ben.x + 46, FL - (o.f === 'dust' ? 6 : o.f === 'water' || o.f === 'crumb' ? 70 : 90) - (o.b || 0) * .4, o.f === 'heart' ? 1 : 2); await wait(step / 3); } else await wait(step);
    }
    const more = Math.min(4200, line.length * 66) - A.d * 1000; if (more > 0) await wait(more);
    }
  } finally {
    if (act === A) act = null; A.end = now(); if (A.scene) fading = A;
    ben.ov = null; ben.walking = false; ben.baseH = null; ben.flyH = 0; ben.extraRot = 0; ben.spinX = 1; ben.juggle = 0; ben.alpha = keep.alpha; ben.scale = keep.scale; ben.face = 1; ben.on = 'floor'; ben.ding = 0;
  }
  setPose('stand', 260); return line;
}
let fading = null;
function actTick(t) { if (!act) return; const T = t - act.t0; act.k = Math.min(1, Math.max(0, T / act.d)); if (act.o.x) act.o.x(act.k, Math.max(0, T)); }
const sceneGrow = A => { const i = Math.min(1, (now() - A.born) / 260); let k = 1 - Math.pow(1 - i, 3); if (A.end) k *= 1 - Math.min(1, (now() - A.end) / 260); return k; };
function drawScene(t) {
  if (fading && now() - fading.end > 280) fading = null;
  const A = act ? (act.scene ? act : null) : fading; if (!A) return; const k = sceneGrow(A); if (k <= .01) return;
  SOFT = true; const [c1, c2, g, list, sky] = A.scene, w = 460, y0 = 92, y1 = FL + 46, T = t - A.t0, L = -w / 2;
  ctx.save(); ctx.translate(A.x, FL); ctx.scale(k, k); ctx.translate(0, -FL);
  rr(L - 7, y0 - 7, w + 14, y1 - y0 + 14, 24, '#fffaf0', '#3a2c25', 2); ctx.beginPath(); ctx.roundRect(L, y0, w, y1 - y0, 18); ctx.clip();
  const gr = ctx.createLinearGradient(0, y0, 0, FL); gr.addColorStop(0, c1); gr.addColorStop(1, c2); ctx.fillStyle = gr; ctx.fillRect(L, y0, w, FL - y0 + 2);
  if (sky === 'star' || c1 === '#0f1440') for (let i = 0; i < 26; i++) circ(L + (i * 97) % w, y0 + 8 + (i * 53) % 210, 1 + (i % 3) * .5, `rgba(255,255,255,${.5 + .4 * Math.sin(t * 3 + i)})`);
  const sc = (A.o.sc || 0) * T * 95, E = list.split(' '), n = 8, span = 150;
  const AIR = /[☁☀🌙⭐✨🕊🌧🪟🎈🌟🐠🐙🪐🌎✈🌈🦋🏅🎭🖼⏱]/u;
  if (!sc) { let ai = 0, gi = 0; for (const e of E) AIR.test(e) ? emo(e, [-178, 180, -128, 132][ai % 4], y0 + 64 + (ai++ * 23) % 50, 40) : emo(e, [-172, 180, -100, 120][gi++ % 4], FL + 4, 72); }
  else for (let i = 0; i < n; i++) { const x = ((i * span - sc) % (n * span) + n * span) % (n * span) - 300; if (x < L - 70 || x > -L + 70) continue; const e = E[i % E.length], air = AIR.test(e); emo(e, x, air ? y0 + 74 + (i * 37) % 50 : FL + 4, air ? 40 : 72); }
  ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(L, FL - 2, w, y1 - FL + 2); ctx.fillStyle = 'rgba(0,0,0,.10)'; for (let i = 0; i < 9; i++) { const x = ((i * 70 - sc * 1.25) % 630 + 630) % 630 - 300; rr(x, FL + 12 + (i % 3) * 9, 30, 4, 2, 'rgba(0,0,0,.10)'); }
  if (sky === 'curtain') { ctx.fillStyle = '#c0283c'; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) rr(s < 0 ? L + i * 17 : -L - 17 - i * 17, y0 - 6, 18, FL - y0 + 6, 5, i % 2 ? '#a31f32' : '#c8324a'); for (let i = 0; i < 9; i++) ell(L + 28 + i * 51, y0, 30, 20, i % 2 ? '#a31f32' : '#c8324a'); }
  if (sky === 'snow') for (let i = 0; i < 26; i++) circ(L + (i * 71 + Math.sin(t + i) * 12 + w) % w, y0 + (t * 46 + i * 43) % (FL - y0), 2.4, '#fff');
  if (sky === 'rain') { ctx.strokeStyle = 'rgba(210,235,255,.8)'; ctx.lineWidth = 1.6; for (let i = 0; i < 34; i++) { const x = L + (i * i * 37 + i * 13) % w, y = y0 + (t * 420 + i * i * 29) % (FL - y0); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 11); ctx.stroke(); } }
  if (sky === 'bubble') { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.4; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(L + (i * 83) % w, FL - (t * 40 + i * 51) % (FL - y0), 3 + i % 4, 0, 7); ctx.stroke(); } }
  ctx.restore(); SOFT = false;
}
function spot(T) { const a = act.o.a; if (a == null || a === 'h') return null; const v = typeof a === 'function' ? a(T) : a; return Array.isArray(v) ? v : typeof v === 'string' ? v : null; }
function emoAt(e, x, y, z, rot, flip) { ctx.save(); ctx.translate(x, y - z * .4); if (rot) ctx.rotate(rot); if (flip) ctx.scale(-1, 1); emo(e, 0, z * .5, z); ctx.restore(); }
// things that stand behind Ben
function actBack(t) {
  if (!act) return; const o = act.o, x = ben.x, b = benBase() + ben.flyH;
  if (o.stool) { rr(x - 17, FL - b, 34, 7, 3, '#a8703f', INK, 1.5); ctx.fillStyle = '#6e4426'; ctx.fillRect(x - 13, FL - b + 7, 4, b - 7); ctx.fillRect(x + 9, FL - b + 7, 4, b - 7); }
  if (o.seat) { rr(x - 34, FL - 130, 20, 130, 6, '#e0a82e', INK, 2); rr(x - 30, FL - 118, 12, 80, 4, '#b3243c'); rr(x - 30, FL - 34, 62, 34, 5, '#e0a82e', INK, 2); circ(x - 24, FL - 134, 7, '#ef6f6c'); }
  if (o.pole) { ctx.fillStyle = '#d5a021'; ctx.fillRect(x + 14, 96, 7, FL - 96); }
  if (o.ropes) { ctx.strokeStyle = '#6e4426'; ctx.lineWidth = 3; const sx = x + Math.sin((t - act.t0) * 3.4) * 18; for (const d of [-14, 14]) { ctx.beginPath(); ctx.moveTo(x + d, 104); ctx.lineTo(sx + d, FL - ben.flyH); ctx.stroke(); } rr(sx - 20, FL - ben.flyH, 40, 6, 3, '#8a5a33', INK, 1.5); }
  if (o.cloth) { ctx.strokeStyle = '#d1495b'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 92, FL - 74); ctx.quadraticCurveTo(x, FL - ben.flyH + 26, x + 92, FL - 74); ctx.stroke(); }
  if (o.paint) { const T = t - act.t0, C = ['#ef6f6c', '#ffd166', '#5fb3e6', '#7bd389', '#c3a6ff']; rr(x + 34, FL - 128, 78, 92, 4, '#fffdf7', INK, 1.5); for (let i = 0; i < Math.min(5, T * 2.4); i++) { ctx.strokeStyle = C[i]; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); for (let q = 0; q <= Math.min(1, T * 2.4 - i); q += .1) ctx.lineTo(x + 44 + q * 58, FL - 114 + i * 16 + Math.sin(q * 9 + i) * 3); ctx.stroke(); } }
}
// things in front
function actFront(t) {
  if (!act) return; const o = act.o, T = t - act.t0, x = ben.x, f = act.f0, e = act.a.e;
  if (o.npc) drawNPC(t);
  if (o.tbl) { rr(x + 36, FL - 46, 74, 7, 3, '#c98f5a', INK, 1.5); ctx.fillStyle = '#a8703f'; ctx.fillRect(x + 42, FL - 39, 5, 39); ctx.fillRect(x + 99, FL - 39, 5, 39); }
  if (o.a === 'rope') { ctx.strokeStyle = '#d1495b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, FL - 56, 30, Math.abs(Math.cos(T * 5.5)) * 62 + 6, 0, Math.cos(T * 5.5) > 0 ? Math.PI : 0, Math.cos(T * 5.5) > 0 ? 2 * Math.PI : Math.PI); ctx.stroke(); return; }
  if (o.a === 'stack') { const n = Math.min(4, 1 + Math.floor(T * 1.8)); for (let i = 0; i < n; i++) emoAt(e, x + 62 + (i % 2) * 3, FL - i * 25, 30, 0); return; }
  const s = spot(T); if (!s || typeof s === 'string' || s[0] === 'off') return;
  const follows = ['board', 'coaster', 'flyon', 'rideg', 'under2', 'sky', 'heros', 'bungee', 'stairs', 'climb'].includes(act.a.mv), px = x + f * s[0], py = FL - s[1] - (act.a.mv === 'climb' || act.a.mv === 'stairs' ? 0 : follows ? ben.flyH + (act.a.mv === 'board' || act.a.mv === 'coaster' || act.a.mv === 'flyon' ? Math.max(0, benBase() - (act.a.mv === 'coaster' ? 34 : 34)) : 0) : 0);
  if (o.line || o.leash) { ctx.strokeStyle = o.leash ? '#d1495b' : '#fffaf0'; ctx.lineWidth = o.leash ? 3 : 2; ctx.beginPath(); ctx.moveTo(x + 30, FL - 78); if (o.line && act.a.mv === 'fish') { ctx.lineTo(x + 78, FL - 132); ctx.lineTo(px, py - 20); } else ctx.quadraticCurveTo((x + px) / 2 + 10, (FL - 78 + py) / 2 + 16, px - 8, py - s[2] * .4); ctx.stroke(); }
  if (o.pan) { ell(x + 60, FL - 72, 23, 6, '#333', INK); ctx.fillStyle = '#333'; ctx.fillRect(x + 26, FL - 75, 18, 4); }
  if (o.jet) { ctx.strokeStyle = 'rgba(124,198,242,.75)'; ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 90; ctx.lineWidth = 4; for (const d of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(px + 14, py - 16); ctx.quadraticCurveTo(px + 60, py - 26 + d, px + 100, py + 8 + d); ctx.stroke(); } ctx.setLineDash([]); }
  if (o.drip) { ctx.strokeStyle = 'rgba(150,205,240,.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + 14, py - 8); ctx.quadraticCurveTo(px + 22, py + 10, px + 22, FL - 34); ctx.stroke(); rr(px + 10, FL - 34, 24, 30, 5, 'rgba(255,255,255,.75)', INK, 1.5); }
  emoAt(e, px, py, s[2], (s[3] || 0) * f, o.fl);
  if (o.tears) for (let i = 0; i < 4; i++) ell(x + 8 + i * 4, FL - 86 + ((t * 90 + i * 22) % 80), 2, 3, '#7cc6f2');
}
// things Ben holds or wears; "where" is 'hand', 'head' or 'chest', coordinates are those of that body part
const CAPLIKE = /[⛑🎧🪖👑🎩👒🥳🌼]/u, GLASSES = /[👓🥽]/u;
function actOn(where, hx, hy, angle) {
  if (!act) return; const o = act.o, e = act.a.e, T = now() / 1000 - act.t0;
  if (where === 'head') { if (o.a === 'head') emo(e, 0, /🎧/u.test(e) ? 15 : -4, /🎧/u.test(e) ? 32 : 27); if (o.a === 'face') GLASSES.test(e) ? emo(e, 6, 8, 21) : emo(e, 8, 13, 21); return; }
  if (where === 'chest') { if (o.a === 'neck') emo(e, 1, 2, 38); return; }
  if (o.stick) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-angle * R); ctx.fillStyle = '#8a5a33'; ctx.fillRect(-2.5, 0, 5, o.stick === 2 ? 34 : 24); if (o.stick === 2) rr(-3, 32, 12, 7, 2, '#5b6b7a', INK, 1); else ell(0, 32, 9, 12, '#ffd166', INK, 1.5); ctx.restore(); }
  if (o.mallet) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-(angle + 20) * R); ctx.fillStyle = '#8a5a33'; ctx.fillRect(-2, -2, 4, 24); rr(-10, 18, 20, 9, 2, '#5b6b7a', INK, 1); ctx.restore(); }
  if (o.blade) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-(angle + 40) * R); rr(-3, 4, 6, 40, 3, '#dfe6ee', INK, 1); rr(-9, 2, 18, 5, 2, '#e0a82e', INK, 1); ctx.restore(); }
  if (o.cutter) { ctx.save(); ctx.translate(hx + 4, hy); emo('✂️', 0, 10, 20); ctx.restore(); }
  if ((o.a == null || o.a === 'h' || typeof o.a === 'function' && !spot(T))) emo(e, hx + 3, hy + 10, o.z || 26);
}
loadActs();
/* ============================== MISSIONS IN THE WORLD ==============================
   MISSION_DATA: level|place|English|Vietnamese|steps|vocabulary|dialogue   (" / " separates the steps of a sentence)
   a step is motion:prop (see MV) or !command for something the house itself can do */
Object.assign(SCENES, {
  restaurant: ['#ffe3c2', '#fff6e6', '#b5764a', '🪟 🍷 🕯️ 🪴'], station: ['#cfe0ef', '#f3f7fa', '#8b97a3', '🚆 🕰️ 🚉'], park: ['#9fdcf7', '#f1fbe6', '#74c063', '🌳 ☁️ 🌷 🌳 🦋'], mountain: ['#9cc4ee', '#eef6ff', '#9aa88f', '⛰️ ☁️ 🏔️ 🌲'],
  cave: ['#2c2438', '#574a63', '#4a3d42', '🪨 🦇 💎 🪨'], safari: ['#ffd58c', '#fff1cf', '#cfa85a', '🌳 ☀️ 🦒 🌾'], zoo: ['#a6def6', '#f2fbe2', '#9cc46b', '🌴 🦓 🌳 🐘'], market: ['#d9f2df', '#fbfff4', '#cdbfa3', '🥬 🍎 🧃 🏷️'], mall: ['#e8e3fb', '#fdf9ff', '#c4b8d6', '🏬 🛗 🪴 🛍️']
});
const PLACES = { bedroom: ['Phòng ngủ', 'bedroom'], bathroom: ['Phòng tắm', 'bathroom'], kitchen: ['Nhà bếp', 'kitchen'], living: ['Phòng khách', 'living'], porch: ['Hiên nhà', 'porch'], garden: ['Khu vườn', 'garden'], school: ['Trường học', 'class'], market: ['Siêu thị', 'market'], mall: ['Trung tâm mua sắm', 'mall'], clothes: ['Cửa hàng quần áo', 'shop'], busstop: ['Trạm xe buýt', 'city'], restaurant: ['Nhà hàng', 'restaurant'], hospital: ['Bệnh viện', 'clinic'], airport: ['Sân bay', 'airport'], station: ['Ga tàu', 'station'], park: ['Công viên', 'park'], zoo: ['Sở thú', 'zoo'], forest: ['Khu rừng', 'forest'], beach: ['Bãi biển', 'beach'], desert: ['Sa mạc', 'desert'], mountain: ['Núi', 'mountain'], cave: ['Hang động', 'cave'], safari: ['Safari', 'safari'], camp: ['Khu cắm trại', 'camp'] };
Object.assign(MV, {
  take: ['stand', (p, t) => { const k = Math.min(1, t * 1.1); p.torso = (1 - k) * 42; p.aF = [80 - k * 20, 8 + k * 40]; }, { a: T => T < .8 ? [58, 14, 32] : null, z: 30, s: 'got it!', m: 'none' }],
  put: ['stand', (p, t) => { const k = Math.min(1, t * 1.1); p.aF = [60 + k * 22, 40 - k * 36]; p.torso = k * 14; }, { a: T => T < .9 ? null : [64, 44, 30], z: 30, tbl: 1, s: 'there!', m: 'none' }],
  npc: ['stand', (p, t) => { const on = act && act.turn !== 1; p.aF = on ? [58 + sn(t, 5) * 18, 50 + sn(t, 7) * 22] : [10, 20]; p.mouth = on && sn(t, 13) > 0 ? 'open' : 'smile'; p.head = on ? sn(t, 4) * 5 : sq(sn(t, 5)) * 10; }, { a: 'none', npc: 1, m: 'none' }]
});
const GLOSS = new Map(), MIS = [];
function loadMissions() {
  for (const l of GLOSS_DATA.trim().split('\n')) { const i = l.indexOf(':'), cat = l.slice(0, i); for (const e of l.slice(i + 1).split(';')) { const [w, m] = e.split('='); GLOSS.set(w, { m, cat }); } }
  const build = (l, i) => {
    const [lv, loc, en, vi, st, v, x] = l.split('|'), d = (x || '').split('~');
    const m = { id: 'M' + String(i + 1).padStart(4, '0'), n: i + 1, lv, loc, en: en.replace(/ \/ /g, ' '), vi: vi.replace(/ \/ /g, ' '), segEn: en.split(' / '), segVi: vi.split(' / '), voc: v.split(','), role: d[0].replace('@', ''), talk: d.slice(1) };
    m.steps = st.split('>').map(s => s[0] === '!' ? { cmd: s.slice(1) } : { mv: s.slice(0, s.indexOf(':')), e: s.slice(s.indexOf(':') + 1) });
    m.things = [...new Set(m.steps.map(s => s.e).filter(Boolean))];
    // the checklist: one goal per part of the sentence, each owning one or more steps
    const n = m.segEn.length; m.goals = m.segEn.map((s, k) => ({ en: s, vi: m.segVi[k] || m.vi, steps: [] })); m.steps.forEach((s, k) => m.goals[Math.min(n - 1, k)].steps.push(k));
    if (m.steps.length < n) m.goals.forEach((g, k) => { if (!g.steps.length) g.steps.push(m.steps.length - 1); });
    return m;
  };
  MISSION_DATA.trim().split('\n').forEach((l, i) => { let m = build(l, i); const bad = checkMission(m); if (bad.length) { const k = SPARE.findIndex(q => q.startsWith(m.lv + '|') && !MIS.some(o => o.en === build(q, i).en)); AUDIT.swapped.push([m.id, m.en, bad]); if (k >= 0) m = build(SPARE.splice(k, 1)[0], i); } if (!checkMission(m).length) AUDIT.checked++; MIS.push(m); });
}
const VERBS = new Set();
const OKAY = ['Okay!', 'Got it!', 'On it!', 'No problem!', 'Sure thing!', 'Right away!'];
function goalLine(s) {
  s = s.replace(/^(and then|then|and|but|so|also|please)\s+/i, '').replace(/[.,!]+$/, '').replace(/^Before you start cooking, /, ''); const w = s.toLowerCase().split(/[\s,]+/);
  if (!VERBS.has(w[0]) || /^(is|are|has|was|might|of)$/.test(w[1] || '') || /,/.test(s) || w.length > 9) return pickOne(OKAY);
  return actLine(s.replace(/\bus\b/, 'you'));
}
const bubbleMs = s => Math.max(1700, s.length * 68);
// Ben acts out one step; the event it returns is what the completion check looks for
async function doStep(m, k, line) {
  const s = m.steps[k];
  if (s.cmd) { const r = await doCmd(s.cmd); return r || 'Done!'; }
  const a = { en: m.en, mv: s.mv, e: s.e, scene: PLACES[m.loc][1], line };
  if (s.mv === 'npc') { a.role = m.role || 'Friend'; a.talk = m.talk; }
  return doAct(a);
}
async function dialogue(A) {
  const T = A.a.talk && A.a.talk.length ? A.a.talk : ['Excuse me, can you help me?', 'Of course!'];
  for (let i = 0; i < T.length && !stopFlag; i++) { A.turn = i % 2; if (i % 2) { ben.sayT = 0; A.npcSay = T[i]; if (voiceOn) speak(T[i], false, 1, 1.35); } else { A.npcSay = ''; say(T[i], bubbleMs(T[i]) + 200); } await wait(bubbleMs(T[i])); }
  A.npcSay = ''; return T.filter((_, i) => !(i % 2)).pop();
}
// ---------- the people Ben meets ----------
function person(role, x, gy, k, on, t, bob, h) {
    const top = ['#ef7d57', '#4f9fd6', '#4aa77a', '#b174c9', '#e6a42e', '#d95d79'][h % 6], hair = /grand|elder/i.test(role) ? '#c9d0d8' : ['#3b2a22', '#8a5a2a', '#222831', '#b98544', '#9aa3ad'][(h >> 3) % 5], skin = ['#f3c8a2', '#d9a273', '#a56b43', '#f7d7ba'][(h >> 5) % 4], girl = /waitress|princess|mermaid|fairy|nurse|mom|sister|grandma|neighbor|teacher|assistant|classmate|woman|lan|mai|florist|receptionist|patient|student|pharmacist|cashier|reader/i.test(role), kid = /child|kid|brother|baby|boy|girl/i.test(role), white = /doctor|nurse|pharmacist|chef/i.test(role), cap = /officer|guard|conductor|driver|courier|captain|carrier|inspector/i.test(role);
    ctx.save(); ctx.translate(x, gy); ctx.scale(k, k); if (kid) ctx.scale(.72, .72); ell(0, 3, 22, 5, 'rgba(20,40,60,.18)');
    rr(-10, -46, 8, 46, 4, '#3f5872'); rr(3, -46, 8, 46, 4, '#4b6785'); rr(-14, -5, 13, 7, 3, '#26323d'); rr(-1, -5, 13, 7, 3, '#26323d');
    ctx.translate(0, -bob); if (girl) { ctx.beginPath(); ctx.moveTo(-11, -58); ctx.lineTo(12, -58); ctx.lineTo(18, -30); ctx.lineTo(-17, -30); ctx.closePath(); ctx.fillStyle = white ? '#fff' : top; ctx.fill(); }
    rr(-13, -84, 27, girl ? 40 : 42, 9, white ? '#fff' : top, 'rgba(0,0,0,.15)', 1); if (white) { ctx.fillStyle = '#7ec8c4'; ctx.fillRect(-2, -80, 4, 34); }
    const w = on ? Math.sin(t * 8) * 14 : 0; seg([[-9, -78], [-24, -66 - w * .4], [-30, -78 - w]], 8, white ? '#eef3f5' : shade(top)); circ(-30, -79 - w, 4.6, skin); seg([[11, -78], [17, -60], [15, -46]], 8, white ? '#eef3f5' : top); circ(15, -45, 4.6, skin);
    if (girl) { rr(-13, -112, 28, 36, 12, hair); } circ(0, -98, 14, skin); ctx.beginPath(); ctx.arc(1, -100, 14.6, Math.PI * .98, Math.PI * 2.06); ctx.lineTo(13, -101); ctx.quadraticCurveTo(0, -108, -11, -98); ctx.fillStyle = hair; ctx.fill();
    if (cap) { rr(-14, -114, 28, 9, 4, '#26415c'); rr(-20, -107, 16, 4, 2, '#1a2e42'); }
    const bl = (t * .7 + h % 3) % 3 < .1; for (const ex of [-8, -1]) bl ? (ctx.fillStyle = INK, ctx.fillRect(ex - 2, -99, 4, 1.5)) : circ(ex, -98, 1.9, INK);
    ctx.beginPath(); if (on && Math.sin(t * 13) > 0) { ctx.ellipse(-5, -90, 3.2, 2.8, 0, 0, 7); ctx.fillStyle = '#8a2f3a'; ctx.fill(); } else { ctx.arc(-5, -93, 4, .5, 2.6); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke(); } circ(-11, -92, 2.4, 'rgba(239,111,108,.35)');
    if (/princess|king|queen/i.test(role)) { ctx.fillStyle = '#d9b566'; ctx.beginPath(); ctx.moveTo(-10, -110); for (let q = 0; q <= 4; q++) ctx.lineTo(-10 + q * 5.5, q % 2 ? -114 : -124); ctx.lineTo(12, -110); ctx.fill(); }
    ctx.restore();
}
function figure(role, x, y, size) { person(role, x, y, Math.max(.5, Math.min(1, size / 60)), false, now() / 1000, Math.sin(now() / 500), hashOf(role)); }
const BEASTS = { Dragon: '🐉', Squirrel: '🐿️' };
function drawNPC(t) {
  const A = act, x = A.x + 92, role = A.a.role || 'Friend', h = hashOf(role), on = A.turn === 1, bob = on ? Math.abs(Math.sin(t * 7)) * 3 : Math.sin(t * 2);
  if (BEASTS[role]) emoAt(BEASTS[role], x + 6, FL - bob, role === 'Dragon' ? 110 : 54, 0, false);
  else {
    person(role, x, FL, 1, on, t, bob, h);
  }
  ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center'; const lw = ctx.measureText(role).width + 16; rr(x - lw / 2, FL + 10, lw, 20, 10, '#fffdf8'); ctx.fillStyle = '#173042'; ctx.fillText(role, x, FL + 24);
  emoAt(A.a.e, A.x + 47, FL - 14 - Math.sin(t * 3) * 3, 32, 0, false);
  if (A.npcSay) bubble(A.npcSay, x, FL - 126, '#fff3cd');
}
function bubble(txt, bx, by, fill) {
  ctx.font = `700 15.5px ${FONT}`; const max = 290, words = txt.split(' '), L = ['']; for (const w of words) { const n = L[L.length - 1] ? L[L.length - 1] + ' ' + w : w; if (ctx.measureText(n).width > max && L[L.length - 1]) L.push(w); else L[L.length - 1] = n; }
  const tw = Math.max(...L.map(l => ctx.measureText(l).width)) + 26, hh = L.length * 20 + 14, x = Math.max(cam.x + 8, Math.min(cam.x + VW - 8 - tw, bx - tw / 2)), y = Math.max(TOP + 34, by - hh - 6);
  ctx.beginPath(); ctx.moveTo(bx - 7, y + hh - 2); ctx.lineTo(bx, y + hh + 10); ctx.lineTo(bx + 7, y + hh - 2); ctx.fillStyle = fill; ctx.fill(); rr(x, y, tw, hh, 14, fill, 'rgba(23,48,66,.18)', 1.5);
  ctx.fillStyle = '#173042'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; L.forEach((l, i) => ctx.fillText(l, x + 13, y + 17 + i * 20)); ctx.textBaseline = 'alphabetic';
}
/* ---------- ambience: sun beams, clouds, weather, dust in the light ---------- */
const SKYS = ['cloud', 'rain', 'sun', 'sun', 'cloud', 'sun'];
const weather = () => SKYS[Math.floor(S.min / 150) % SKYS.length];
function cloud(x, y, k, c) { ell(x, y, 30 * k, 11 * k, c); ell(x - 14 * k, y - 7 * k, 14 * k, 11 * k, c); ell(x + 9 * k, y - 10 * k, 17 * k, 13 * k, c); }
function skyBox(x, y, w, h, t, k = 1) {
  const W_ = weather(), n = nightAlpha() * 2, g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, n > .4 ? '#1b2a5c' : W_ === 'rain' ? '#8fa6b8' : W_ === 'cloud' ? '#a9d0e4' : '#7cc8f0'); g.addColorStop(1, n > .4 ? '#5a5f98' : W_ === 'rain' ? '#c6d2da' : '#e2f5fd'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (n > .4) { for (let i = 0; i < 14; i++) circ(x + (i * 53) % w, y + (i * 31) % (h * .7), 1.2, `rgba(255,255,255,${.5 + .4 * Math.sin(t * 2 + i)})`); circ(x + w * .75, y + h * .25, 13 * k, '#fff6d6'); }
  else if (W_ === 'sun') { circ(x + w * .74, y + h * .26, 24 * k + Math.sin(t) * 1.5, 'rgba(255,236,150,.45)'); circ(x + w * .74, y + h * .26, 15 * k, '#ffe27a'); }
  const c = W_ === 'rain' ? '#dbe3e8' : '#fff'; for (let i = 0; i < 3; i++) cloud(x + ((t * (5 + i * 2) + i * w * .45) % (w + 90 * k)) - 45 * k, y + h * (.2 + i * .15), k * (.8 + i * .15), c);
  if (W_ === 'rain') { ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.4; for (let i = 0; i < w / 9; i++) { const rx = x + (i * i * 37 + i * 13) % w, ry = y + (t * 380 + i * i * 29) % h; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 2, ry + 9); ctx.stroke(); } }
}
function sunbeam(x, t) {
  if (weather() !== 'sun' || nightAlpha() > .1) return; const a = .16 + Math.sin(t * .6) * .03, g = ctx.createLinearGradient(x, 130, x + 120, FL); g.addColorStop(0, `rgba(255,240,170,${a + .12})`); g.addColorStop(1, 'rgba(255,240,170,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 60, 122); ctx.lineTo(x + 60, 122); ctx.lineTo(x + 210, FL + 30); ctx.lineTo(x + 20, FL + 30); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 12; i++) { const k = (t * .05 + i * .083) % 1; circ(x - 20 + i * 14 + Math.sin(t + i) * 10, FL - 10 - k * 260, 1.4, `rgba(255,250,215,${.75 * Math.sin(k * Math.PI)})`); }
}
function roomDecor(t) {
  for (const r of ROOMS.slice(1, 5)) { // wainscot, skirting and wallpaper
    const w = r.x1 - r.x0; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(r.x0, FL - 96, w, 96); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(r.x0, FL - 100, w, 6);
    ctx.strokeStyle = 'rgba(80,110,130,.13)'; ctx.lineWidth = 2; for (let x = r.x0 + 16; x < r.x1 - 40; x += 76) { ctx.beginPath(); ctx.roundRect(x, FL - 84, 60, 66, 4); ctx.stroke(); }
    ctx.globalAlpha = .5; for (let x = r.x0 + 30, i = 0; x < r.x1; x += 62, i++) for (let y = 40 + (i % 2) * 36; y < FL - 120; y += 72) { if (r.id === 'living') { circ(x, y, 3, '#f0b98a'); circ(x - 5, y + 5, 2, '#9ccaa0'); } else if (r.id === 'kitchen') rr(x - 5, y - 5, 10, 10, 2, '#cfe9d6'); else if (r.id === 'bedroom') emoStar(x, y, '#cbb8ec'); else ell(x, y, 6, 3, '#b8dfec'); } ctx.globalAlpha = 1;
  }
}
function emoStar(x, y, c) { ctx.fillStyle = c; ctx.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 2 : 5, a = k * Math.PI / 4; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.fill(); }
/* ---------- understanding more natural requests ---------- */
const INTENTS = [
  [/^(take|get|grab|bring) (me )?(a |the )?(clean )?plate/, 'kitchen', 'pick:🍽️', 'Here is a clean plate!'],
  [/^(make|fix|prepare|get) (yourself |me |us )?(a |some )?.*sandwich/, 'kitchen', 'stack:🥪>eat:🥪', 'One sandwich, coming up!'], [/(find|get|grab|have|want) (me |yourself |us )?(something|anything) to drink|(i m|im|are you) thirsty/, 'kitchen', 'crouch:🧃>drink:🧃', 'Found some juice. Ahh, refreshing!'],
  [/(find|get|grab|make|cook|prepare) (me |yourself |us )?(something|anything) to eat|(cook|make|prepare) (me |us |yourself )?(some )?(dinner|lunch|breakfast)/, 'kitchen', 'flippan:🍳>eat:🍳', 'Dinner is served!'], [/^(go )?upstairs$|^go up$/, 'bedroom', 'stairs:🪜', "I'm upstairs!"], [/^(go )?downstairs$/, 'living', 'walk:🪜', "I'm downstairs!"],
  [/^(clean|tidy)( up)? (your|the) bedroom/, 'bedroom', 'sweep:🧹>fold:👕', 'My bedroom is spotless!'], [/^feed (the|your|my) dog/, 'porch', 'feed:🐕', 'He loves it! Good boy!'], [/^feed (the|your|my) (cat|kitten)/, 'living', 'feed:🐈', 'Purr! She was so hungry.'],
  [/^(play|watch) (some )?(football|soccer)/, 'garden', 'kick:⚽', 'Goal!'], [/^go (shopping|to the shops?)/, 'market', 'pushw:🛒>giveit:💵', 'I bought everything we need!'], [/^(have|make|throw) a party/, 'garden', 'confet:🎉>dance:🎶', 'Best party ever!'], [/(i m|im|i am) (sad|lonely|upset)/, 'living', 'hugp:🧸', "Come here. Everything's going to be fine."],
  [/^(do|wash) the laundry|wash (the|your) clothes/, 'bathroom', 'plantd:🧺>press:🧼', 'The laundry is spinning!'], [/^(wash|do) the dishes/, 'kitchen', 'scrub:🍽️', 'The dishes are sparkling!'], [/^(go|let s go|lets go) (on )?(a )?(camping|to the woods)/, 'camp', 'hammer:⛺>aimh:🍡', 'I love camping!']
];
async function doIntent(t) { const I = INTENTS.find(i => i[0].test(t)); if (!I) return null; const st = I[2].split('>'); for (let k = 0; k < st.length && !stopFlag; k++) { const [mv, e] = [st[k].slice(0, st[k].indexOf(':')), st[k].slice(st[k].indexOf(':') + 1)]; await doAct({ en: t, mv, e, scene: PLACES[I[1]][1], line: k === st.length - 1 ? I[3] : pickOne(OKAY) }); } return I[3]; }
// a question back when the request is not clear enough
function unclear(t) {
  const w = t.split(' '), ref = get(selected) || get(ben.hold) || get(lastItem);
  if (/^(put|place|set)$/.test(t) || /^(put|place) (it|this|that)$/.test(t) && !ref) return 'Put what, and where?';
  if (/^(put|place) (the |your |a |my )?\w+$/.test(t) && !/^put (up|down|on|off|out|away|back)/.test(t)) return `Where should I put ${t.replace(/^(put|place) /, '').replace(/^my /, 'your ').replace(/^your /, 'my ')}?`;
  const one = { bring: 'What should I bring you?', give: 'What should I give you?', 'give me': 'What would you like me to give you?', take: 'Take what?', get: 'Get what, exactly?', find: 'What are you looking for?', open: 'Open what? The door, the window or the fridge?', close: 'Close what? The door or the window?', clean: 'Which room should I clean?', go: 'Where should I go?', make: 'What should I make?', buy: 'What should I buy?', 'turn on': 'Turn on what? The light or the TV?', 'turn off': 'Turn off what? The light or the TV?', wash: 'Wash what? My hands or the dishes?', do: 'What should I do?', call: 'Who should I call?', cook: 'What would you like me to cook?', cut: 'What should I cut?' };
  if (one[t]) return one[t];
  if (/^(open|close|move|cut|wash|clean|buy|bring|throw|break|fix) (it|this|that|them)$/.test(t) && !ref) return `${cap1(w[0])} what? You can click it or say its name.`;
  return null;
}
let pending = null; // the request Ben asked a question about
const PLAN_MOVES = 'take put press pull giveit carry crouch look read write type phone talk sing dance jump run walk eat drink chop stir pour flippan oven scrub sweep wipeh fold stack plantd dig hammer screw paintw pick toss kick catch climb swim row drive pedal rideg fish hugp pet feed walkpet hide sneak crawl sit sleep laugh cry angry surprise think wave clap bow photo juggle magic sword flyon float swing yoga pushup'.split(' ');
async function askPlan(text) {
  const sm = await Promise.race([getSample(), wait(1500).then(() => null)]); if (!sm) return null;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await sm.json(`Ben is a friendly cartoon character in a game for Vietnamese learners of English. He is in the ${roomAt(ben.x).name.toLowerCase()}${get(ben.hold) ? ', holding the ' + get(ben.hold).name : ''}. The player told him: """${text.slice(0, 240)}"""
Turn it into 1 to 4 actions. Each action is {"do": one of [${PLAN_MOVES.join(', ')}], "emoji": one emoji of the object used, "place": one of [${Object.keys(PLACES).join(', ')}]}. ("plantd" = work low on the ground, "pick" = reach up high, "aimh"-like holding = "giveit", "crouch" = search low.)
If the request is too unclear to act on, return no actions and put one short clarifying question in "ask". Keep it child friendly and safe: never weapons, sharp tools, stealing, breaking things, hurting anyone, alcohol, drugs or adult themes. If the request is about those, return no actions and use "ask" to suggest a kind, safe idea instead.
Answer JSON only: {"actions":[...],"say":"what Ben says when finished, natural English, under 14 words","ask":""}`, { modelTier: 'default', signal: ctl.signal });
    return r && typeof r === 'object' ? r : null;
  } catch (e) { return null; } finally { clearTimeout(to); }
}
const PLAN_ALIAS = { sit: 'watch', sleep: 'snooze', swing: 'swing' };
async function smart(u) { // the last resort before free improvisation
  const t = u.c.t; const q = unclear(t); if (q) { pending = u.c.raw; await setPose('handFace', 260); await wait(300); setPose('stand', 200); return q; }
  setSay('Ben is thinking…', 'busy'); const p = await askPlan(u.c.raw);
  if (p && typeof p.ask === 'string' && p.ask.trim() && !(p.actions || []).length) { pending = u.c.raw; return p.ask.slice(0, 120); }
  if (p && Array.isArray(p.actions) && p.actions.length) {
    const L = p.actions.slice(0, 4).filter(a => a && !NO_EMOJI.test(String(a.emoji || '')) && (PLAN_MOVES.includes(a.do) || MV[a.do])), say_ = unsafe(p.say) ? 'Done!' : String(p.say || 'Done!').slice(0, 110);
    for (let k = 0; k < L.length && !stopFlag; k++) await doAct({ en: t, mv: PLAN_ALIAS[L[k].do] || L[k].do, e: String(L[k].emoji || '✨').slice(0, 8), scene: (PLACES[L[k].place] || PLACES.living)[1], line: k === L.length - 1 ? say_ : pickOne(OKAY) });
    if (L.length) return say_;
  }
  return improv(u.c);
}
loadMissions();

/* ============================== RUNNER ============================== */
const $ = id => document.getElementById(id);
let busy = false; const queue = [];
function setSay(t, cls) { const s = $('say'); s.className = cls || ''; s.textContent = t; }
function addLog(cmd, res, ok) { const li = document.createElement('li'); li.className = ok ? '' : 'bad'; const q = document.createElement('q'); q.textContent = cmd; const sp = document.createElement('span'); sp.textContent = res; li.append(q, sp); $('log').prepend(li); while ($('log').children.length > 30) $('log').lastChild.remove(); }
async function runText(text, from) {
  { const hit0 = missionMatch(text), no = !hit0 && !findAct(norm(text)) && unsafe(text); if (no) { pending = null; await setPose('stand', 160); await play('shake', 700); const m = `${no[2]} How about this: “${no[3]}”`; say(m); return { ok: false, msg: m }; } }
  if (pending) { const p0 = pending; pending = null; const u1 = understand(text); if (text.trim().split(/\s+/).length <= 5 && (!u1 || u1.fn.improv)) text = /^(it|this|that|them)$/.test(norm(p0).split(' ').pop()) ? p0.replace(/\b(it|this|that|them)\b\W*$/i, '') + ' ' + text : p0.replace(/[.?!]+$/, '') + ' ' + text; }
  { const hit = missionMatch(text); if (hit) return { ok: true, msg: await runMission(hit, text) }; }
  const parts = split(text); const msgs = [];
  for (let p of parts) {
    if (!findAct(norm(p)) && (ben.riding || now() - lastAnimalT < 15000) && /\b(it|him|her)\b/i.test(p) && !mention(norm(p)).length) p = p.replace(/\b(it|him|her)\b/i, 'the ' + (ben.riding || lastAnimal));
    let u = understand(p); const tn = norm(p);
    if (tn && isTalk(p, tn) && (!u || u.fn.improv || u.score < tn.length * .5)) u = { fn: talk, c: { t: tn, raw: p, it: mention(tn)[0] || null } };
    const askedNicely = /^(can|could|will|would) you\b/i.test(p.trim());
    if (!u) { const t = norm(p); if (!t) continue; const ms = mention(t); u = { fn: improv, c: { t, raw: p, it: ms[0] || (/\b(it|this|that)\b/.test(t) ? get(selected) || get(ben.hold) || get(lastItem) : null), it2: ms[1] || null } }; }
    if (!u.act && u.fn !== talk) { if (u.fn === improv || unclear(u.c.t) || u.fn.improv && u.score < tn.length * .6) { const u0 = u; u = { fn: () => smart(u0), c: u0.c }; } }
    ben.lastT = u.c.t; if (u.act) markAct(u.act);
    try { setMood(moodFor(u.c.t)); pop(ben.x + 14, FL - benBase() - 150, '!', '#ffd166'); setSay(p, 'busy'); let m = await u.fn(u.c); if (stopFlag) { msgs.push('Stopped.'); break; } if (m && askedNicely && u.fn !== talk) m = pickOne(['Sure! ', 'Of course! ', 'No problem! ']) + m; if (m) { if (!u.act || askedNicely) say(m); msgs.push(m); } if (u.c.it && !u.c.it.gone) lastItem = u.c.it.id; }
    catch (e) {
      if (!(e instanceof Fail)) console.error(e);
      ben.walking = false; ben.ov = null;
      try { const m = await improv(u.c); say(m); msgs.push(m); } catch (e2) { await play('dance', 1200); const m = 'Ta-da! Something like that!'; say(m); msgs.push(m); }
    }
  }
  respawn(); if (L.m && L.stage === 5 && !L.busy && from === 'mission') { msgs.push('But what about our mission?'); paintStage(); const f = L.box && L.box.querySelector('.fb'); if (f) { f.className = 'fb no'; f.textContent = 'Ben đã làm theo, nhưng đó chưa phải nhiệm vụ. Thử nói lại sát câu hơn nhé.'; } }
  return { ok: true, msg: msgs.join(' ') };
}
function respawn() {
  const tpl = makeItems();
  for (const t of tpl) { const cur = items.find(i => i.id === t.id); const used = !cur || cur.gone || (cur.type === 'apple' && (cur.bites >= 3 || cur.st !== 'whole' && cur.bites)) || (cur.type === 'choc' && cur.bites >= 3);
    if (used) { if (cur) items.splice(items.indexOf(cur), 1); items.push(t); setTimeout(() => fx('spark', t.x, itemY(t) - 10, 6), 300); } }
  items = items.filter(i => !(i.gone && i.type === 'prop'));
  const pan = get('pan'); if (pan && pan.fried && Math.random() < .5) { pan.egg = 0; pan.fried = false; }
  const pot = get('pot'); if (pot && pot.left <= 0) pot.left = 3;
}
function submit(text, from) { text = String(text || '').trim(); if (!text) return; if (from === 'typed') { const k = langCheck(text); if (k === 'foreign') { langToast(k); return; } } camLock = null; queue.push([text, from]); pump(); }
async function pump() { if (busy) return; busy = true; while (queue.length) { const [t, from] = queue.shift(); stopFlag = false; const r = await runText(t, from); setSay(r.msg || 'Done.', r.ok ? 'ok' : 'bad'); checkQuests({ t: norm(t), raw: t, msg: r.msg || '' }); addLog(t, r.msg || 'Done.', r.ok); refresh(); } busy = false; }

/* ============================== UI ============================== */
$('f').addEventListener('submit', e => { e.preventDefault(); submit($('cmd').value, 'typed'); $('cmd').value = ''; });
$('stop').addEventListener('click', () => { queue.length = 0; stopFlag = true; ben.walking = false; ben.ov = null; setTimeout(() => { stopFlag = false; }, 80); setSay('Stopped.', ''); });
$('reset').addEventListener('click', () => { if (busy) return; fresh(); refresh(); setSay('The house is back to how it started.', 'ok'); });
const vb = $('voice'); const paintV = () => { vb.replaceChildren(ico(voiceOn ? 'speaker-high' : 'speaker-slash'), voiceOn ? 'Voice: on' : 'Voice: off'); vb.setAttribute('aria-pressed', voiceOn); }; paintV();
vb.addEventListener('click', () => { voiceOn = !voiceOn; try { localStorage.setItem('h-voice', voiceOn ? 'on' : 'off'); } catch (e) {} if (!voiceOn) synth?.cancel(); paintV(); });
$('rooms').replaceChildren(...[...ROOMS].sort((a, b) => a.x0 - b.x0).map(r => { const b = document.createElement('button'); b.type = 'button'; b.dataset.r = r.id; b.append(ico({ porch: 'door-open', living: 'couch', kitchen: 'cooking-pot', bedroom: 'bed', bathroom: 'bathtub', busstop: 'bus', shop: 't-shirt', market: 'shopping-cart', school: 'chalkboard-teacher', zoo: 'paw-print' }[r.id]), r.name); return b; }));
$('rooms').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const r = ROOMS.find(q => q.id === b.dataset.r); camLock = (r.x0 + r.x1) / 2 - VW / 2; paintRooms(r.id); });
function paintRooms(id) { for (const b of $('rooms').children) b.classList.toggle('on', b.dataset.r === (id || roomAt(camLock != null ? camLock + VW / 2 : ben.x).id)); }
const SUG = {
  book: ['Flip through the pages', 'Hand it to me', 'Put it face down', 'Put it back where it was'], cards: ['Shuffle the cards', 'Pass it over here', 'Rearrange them'], paper: ['Fold the paper in half', 'Unfold it', 'Rip it apart', 'Throw it away'], pen: ['I need a pen to scratch my back', 'Hand me the pen', 'Spin it'],
  choc: ['Break it apart', 'Take a bite', 'Hand it to me'], remote: ['Turn on the TV', 'Turn off the TV', 'Give me the remote'], present: ['Unwrap it', 'Wrap it up', 'Shake it well', 'Turn it upside down'], pkg: ['Tear the package open', 'Drag it', 'Push it over there'],
  ball: ['Roll it over this way', 'Pick it up', 'Push it to the right'], wcan: ['Water the plants'], vac: ['Vacuum the carpet'], apple: ['Peel the apple', 'Cut it into small pieces', 'Slice it thinly', 'Take a bite', 'Throw it away'], knife: ['Chop it up', 'Put it away'],
  glass: ['Fill up the glass', 'Take a sip', 'Pour me some water'], egg: ['Crack an egg', 'Fry the eggs'], salt: ['Add some salt', 'Shake it well'], spoon: ['Stir it well', 'Taste it', 'Pass me the spoon'], kettle: ['Boil the water'], pan: ['Fry the eggs'], pot: ['Heat it up', 'Let it cool down', 'Taste it', 'Add some salt', 'Finish your food'],
  broom: ['Sweep the floor'], mop: ['Mop the floor'], trash: ['Take out the trash'], lamp: ['Turn on the lamp', 'Unplug it', 'Plug it in'], tissue: ['Blow your nose'], clothes: ['Fold your clothes'], tbrush: ['Brush your teeth'], cup: ['Rinse your mouth'], comb: ['Comb your hair'], soap: ['Wash your hands'], dryer: ['Blow-dry your hair'], clipper: ['Trim your nails'], towel: ['Dry yourself off', 'Dry your hair'], coat: ['Put on your jacket', 'Hang up your coat']
};
const FIX = [
  [380, 470, ['Open the door', 'Close the door', 'Lock the door', 'Unlock the door']], [600, 860, ['Have a seat', 'Lie down', 'Sit up straight', 'Lean back a little']], [960, 1060, ['Open the window', 'Open the curtains', 'Close the curtains']], [1100, 1250, ['Turn on the TV', 'Watch TV']], [1290, 1350, ['Water the plants']],
  [1450, 1800, ['Wash your hands', 'Cut it into small pieces', 'Pour me some water', 'Wipe the counter']], [1810, 1920, ['Fry the eggs', 'Heat it up', 'Taste it']], [1965, 2055, ['Open the fridge']], [2100, 2160, ['Take out the trash']],
  [2320, 2420, ['Turn on the lamp', 'Unplug it']], [2455, 2705, ['Make the bed', 'Change the sheets', 'Go to sleep', 'Curl up']], [2830, 2950, ['Change your clothes', 'Put on your jacket', 'Get dressed']], [3140, 3290, ['Brush your teeth', 'Wash your face', 'Comb your hair', 'Floss your teeth']], [3390, 3550, ['Go take a shower', 'Wash your hair']], [0, 420, ['Go outside', 'Take out the trash']]
];
function refresh() {
  const c = $('ctx'); c.textContent = '';
  const it = get(selected); let list;
  if (it) list = [...(SUG[it.type] || []), 'Pick it up', 'Hand it to me', 'Put it back where it was'];
  else if (here != null) { const f = FIX.find(([a, b]) => here >= a && here <= b); list = ['Come over here', ...(get(ben.hold) ? ['Put it down here'] : []), ...(f ? f[2] : [])]; }
  else list = [...[0, 1, 2, 3].map(() => pickOne(ACTS).en), 'Take the bus to the zoo', 'Feed the elephant', 'Try on the crown', 'Write hello on the board', 'Buy some milk', 'Turn into a lion', 'Dance in the living room', 'Fly to the fridge', 'Ride a dinosaur', 'Put the book on your head', 'Turn blue', 'Take a nap on the sofa', 'Put your savings into your wallet', 'Do a backflip', 'Read the book', 'Grow bigger', 'Swim to the kitchen', 'Hug a unicorn', 'Back to normal'];
  for (const t of [...new Set(list)]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => submit(t); c.append(b); }
  const st = $('status'); st.textContent = '';
  const chip = (txt, on) => { const s = document.createElement('span'); s.textContent = txt; if (on) s.className = 'on'; st.append(s); };
  chip('In the ' + roomAt(ben.x).name.toLowerCase(), true); if (get(ben.hold)) chip('Holding the ' + get(ben.hold).name, true);
  chip(ben.shirt ? 'Shirt on' : 'Shirt off', ben.shirt); chip(ben.jacket ? (ben.zip ? 'Jacket zipped' : 'Jacket on') : 'No jacket', ben.jacket); chip(ben.shoes ? (ben.laces ? 'Shoes tied' : 'Laces untied') : 'Shoes off', ben.shoes && ben.laces);
  chip('Hair: ' + ben.hair + (ben.hairWet ? ', wet' : ''), ben.hair !== 'messy'); chip(ben.teeth ? 'Teeth brushed' : 'Teeth not brushed', ben.teeth); chip(ben.hands ? 'Hands clean' : 'Hands not washed', ben.hands); if (ben.sleep) chip('Asleep', true); if (ben.speed !== 1) chip(ben.speed < 1 ? 'Going slowly' : 'Hurrying', true);
  paintRooms();
}
/* ---------- canvas clicks ---------- */
function hitItem(wx, wy) { let best = null, d = 1e9; for (const i of items_()) { if (i.on === 'hand' || i.on === 'worn') continue; const y = itemY(i); const dx = Math.abs(i.x - wx), dy = wy - y; if (dx < i.w / 2 + 10 && dy > -50 && dy < 12) { const dd = dx + Math.abs(dy + 10); if (dd < d) { d = dd; best = i; } } } return best; }
cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), wx = (e.clientX - r.left) * W / r.width / Z + cam.x, wy = (e.clientY - r.top) * H / r.height / Z + TOP; const it = hitItem(wx, wy); if (it) { selected = it.id; lastItem = it.id; here = null; setSay(`Picked the ${it.name}. Now say what to do with it — or tap an idea below.`, ''); } else if (Math.abs(wx - ben.x) < 26 && wy > FL - 130) { selected = null; here = null; setSay("That's me, Ben!", ''); } else { selected = null; here = Math.round(wx); setSay('Marked “here”. Try “Come over here” or “Put it down here”.', ''); } refresh(); });
/* ---------- lessons ---------- */
let tab = 'act';
const SPK = ico('speaker-high').outerHTML;
const rowsOf = t => t === 'body' ? LESSONS.body.map(([vi, en]) => ({ en, vi, run: en })) : t === 'situ' ? LESSONS.situ.map(([vi, en]) => ({ en, vi, run: en })) : LESSONS.pv.map(([pv, vi, ex]) => ({ en: pv, vi, ex, run: ex || pv }));
const can = r => split(r.run).every(p => !!understand(p)) || (r.ex && !!understand(r.en));

/* ---------- the 1000 activities list ---------- */
let ADONE = new Set(); try { ADONE = new Set(JSON.parse(localStorage.getItem('wysiwtd-acts') || '[]').filter(k => ACT_KEY.has(k))); } catch (e) { }
let actCat = -1, actMax = 60;
function markAct(a) { if (ADONE.has(a.key)) return; ADONE.add(a.key); try { localStorage.setItem('wysiwtd-acts', JSON.stringify([...ADONE])); } catch (e) { } if (ADONE.size % 50 === 0) { toast(`Ben đã diễn ${ADONE.size} hoạt động!`); } if (tab === 'act') { const y = $('rows').scrollTop; drawActs(); $('rows').scrollTop = y; } }
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function actRows() { const raw = ($('q').value || '').trim(), q = plain(raw); return ACTS.filter(a => (actCat < 0 || a.cat === actCat) && (!q || plain(a.en).includes(q) || (q === raw.toLowerCase() ? plain(a.vi).includes(q) : a.vi.toLowerCase().includes(raw.toLowerCase())))); }
function paintCats() { $('cat').setOptions([{ v: -1, label: 'Tất cả chủ đề', icon: 'cards', n: ACTS.length }, ...ACT_CATS.map((k, i) => ({ v: i, label: k.name, prop: k.icon, n: k.n }))]); $('cat').value = actCat; }
function drawActs() {
  const rows = actRows(), ul = $('rows'); ul.textContent = '';
  for (const a of rows.slice(0, actMax)) {
    const li = document.createElement('li'), d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('small'), sp = document.createElement('button');
    li.className = 'act' + (ADONE.has(a.key) ? ' qdone' : ''); const tl = document.createElement('span'); tl.className = 'tile'; tl.append(propIcon(a.e)); li.append(tl); b.textContent = a.en + '.'; s.textContent = a.vi; d.append(b, s);
    sp.className = 'spk'; sp.type = 'button'; sp.innerHTML = SPK; sp.setAttribute('aria-label', 'Nghe: ' + a.en); sp.onclick = ev => { ev.stopPropagation(); speak(a.en, true); };
    li.append(d, sp); li.onclick = () => { $('cmd').value = a.en; submit(a.en); }; ul.append(li);
  }
  if (rows.length > actMax) { const li = document.createElement('li'), b = document.createElement('button'); li.className = 'more'; b.type = 'button'; b.className = 'qhint'; b.textContent = `Xem thêm (còn ${rows.length - actMax})`; li.append(b); li.onclick = () => { const y = ul.scrollTop; actMax += 60; drawActs(); ul.scrollTop = y; }; ul.append(li); }
  $('tally').textContent = rows.length ? `${rows.length} hoạt động · Ben đã diễn ${ADONE.size}/${ACTS.length}. Bấm vào một câu để Ben diễn, hoặc tự nói câu đó bằng tiếng Anh.` : 'Không tìm thấy hoạt động nào. Thử từ khác hoặc chọn “Tất cả”.';
}
$('cat').addEventListener('change', e => { actCat = +$('cat').value; actMax = 60; $('rows').scrollTop = 0; drawActs(); });
const luckyAct = () => { const l = actRows(), fresh_ = l.filter(a => !ADONE.has(a.key)); return pickOne(fresh_.length ? fresh_ : l.length ? l : ACTS); };
$('lucky').addEventListener('click', () => { const a = luckyAct(); $('cmd').value = a.en; submit(a.en); });
$('ten').addEventListener('click', () => { const l = new Set(); for (let i = 0; i < 40 && l.size < 5; i++) l.add(luckyAct().en); for (const en of l) submit(en); });
function drawRows() {
  $('acts').hidden = tab !== 'act'; if (tab === 'act') { $('q').parentNode.hidden = false; drawActs(); return; }
  $('q').parentNode.hidden = tab === 'quest'; if (tab === 'quest') { drawQuests(); return; }
  const q = norm($('q').value || ''), all = rowsOf(tab), rows = all.filter(r => !q || norm(r.en + ' ' + r.vi + ' ' + (r.ex || '')).includes(q) || (r.vi || '').toLowerCase().includes(($('q').value || '').toLowerCase()));
  const ul = $('rows'); ul.textContent = ''; let n = 0;
  for (const r of rows) {
    const ok = can(r); if (ok) n++;
    const li = document.createElement('li'), d = document.createElement('div'), b = document.createElement('b'), s = document.createElement('small'), tg = document.createElement('span');
    b.textContent = r.en; tg.className = 'tag ' + (ok ? 'ok' : 'ai'); tg.textContent = ok ? 'Ben can do it' : 'Ben improvises'; b.append(tg);
    s.textContent = r.vi; if (r.ex) { const i = document.createElement('i'); i.textContent = ' · ' + r.ex; s.append(i); }
    d.append(b, s); const sp = document.createElement('button'); sp.className = 'spk'; sp.type = 'button'; sp.innerHTML = SPK; sp.setAttribute('aria-label', 'Hear: ' + r.en);
    sp.onclick = ev => { ev.stopPropagation(); speak(r.ex ? r.en + '. ' + r.ex : r.en, true); };
    li.append(d, sp); li.onclick = () => { $('cmd').value = r.run; submit(r.run); }; ul.append(li);
  }
  $('tally').textContent = `${rows.length} ${tab === 'pv' ? 'phrasal verbs' : 'sentences'} · Ben acts out every one — ${all.filter(can).length} exactly, the rest he improvises. Try anything else too: “take the bus to the zoo”, “feed the elephant”, “turn into a robot”.`;
}
$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.t; for (const x of $('tabs').children) x.setAttribute('aria-selected', x === b); drawRows(); });
$('q').addEventListener('input', () => { actMax = 60; drawRows(); });
makeDD($('cat'), 'Chủ đề'); paintCats();
/* ============================== SPEECH: ENGLISH ONLY ==============================
   The platform turns speech into text; this page never receives, keeps or stores any sound.
   1) recognition is started in en-US  2) langCheck() then looks at the words themselves. */
const MIC_SVG = ico('microphone').outerHTML;
const ONLY_EN = 'English only! Please try again in English.', SAY_AGAIN = "Sorry, I didn't catch that. Please say it again, slowly and clearly.";
const NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '), TENS = { 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty' };
const numWord = n => n <= 20 ? NUM[n] : n < 60 ? TENS[n - n % 10] + (n % 10 ? ' ' + NUM[n % 10] : '') : n === 100 ? 'one hundred' : String(n);
const US = { colour: 'color', colours: 'colors', colourful: 'colorful', favourite: 'favorite', neighbour: 'neighbor', neighbours: 'neighbors', neighbor: 'neighbor', grey: 'gray', apologise: 'apologize', organise: 'organize', memorise: 'memorize', centre: 'center', metres: 'meters', okay: 'ok', television: 'tv', alright: 'all right', tshirt: 't shirt', tshirts: 't shirts', mum: 'mom', pyjamas: 'pajamas', mom: 'mom', cancelled: 'canceled' };
const words_ = s => s.toLowerCase().replace(/(\d+)[:.]00\b/g, '$1 oclock').replace(/\bt\.?\s?v\.?(?=\W|$)/g, 'tv').replace(/\d+/g, n => ' ' + numWord(+n) + ' ').replace(/[’'`]/g, '').replace(/[^a-z ]+/g, ' ').split(/\s+/).filter(Boolean).flatMap(w => (US[w] || w).split(' '));
const LEX = new Set('the a an and or but not no yes ok please hi hello hey thanks thank you i me my mine we us our he him his she her hers they them their it its this that these those who what where when why how which is am are was were be been being do does did done have has had will would can could should may might must shall go goes went gone come came get got make made take took give gave put set let say said tell told ask see saw look watch hear listen know knew think thought feel felt want need like love hate use find found work play run walk eat ate drink drank sleep slept sit sat stand stood open close start stop help try buy bought pay sell read write wrote speak spoke talk learn study teach live leave left stay wait move turn bring brought keep kept hold carry cut cook clean wash wear drive ride fly swim jump dance sing draw paint build break broke fix lose lost win won meet met call show send share all some any many much more most few little lot every each other another same different new old good bad better best big small large long short tall high low hot cold warm cool fast slow early late easy hard happy sad tired hungry thirsty angry busy free full empty clean dirty beautiful nice kind funny in on at to from for of with without by about into onto over under up down out off through between behind beside near next before after during while until because so if then than as very too also just only still already yet again always usually often sometimes never now today tomorrow yesterday tonight morning afternoon evening night day week month year time hour minute here there home house room school man woman men women boy girl people friend family mother father mom dad sister brother baby child children name thing something anything everything nothing someone everyone one two three four five six seven eight nine ten first last red blue green yellow black white pink brown gray purple orange really maybe well right wrong lets im ive ill id youre hes shes theyre were dont doesnt didnt cant couldnt wont wouldnt isnt arent wasnt monday tuesday wednesday thursday friday saturday sunday rain sun snow money job car phone water food dog cat bird fish'.split(' '));
const VN = new Set('toi ban khong duoc nguoi nhung cua trong mot hai muoi bon chung minh lam biet noi gio roi cung nay nhieu dang muon phai tieng viet nha cho voi lai xin chao cam cai con gi sao vay khi neu thi ma nhe nha oi em anh chi bac co chu ong ba mua uong ngu choi hoc truong mo dong bat tat dua lay dat len xuong ngoi dung chay nhanh cham dep xau nho lon nuoc thoi duoi tren truoc sau quyen sach tuoi hoa hong xanh do vang den trang mieng tay chan mat tai mui dau bung giup hieu nghe nhin thay'.split(' '));
const lexHas = w => LEX.has(w) || LEX.has(w.replace(/(s|es|ed|d|ing|er|ly)$/, '')) || LEX.has(w.replace(/ing$|ed$/, 'e')) || LEX.has(w.replace(/ies$/, 'y')) || LEX.has(w.replace(/(.)\1(ing|ed)$/, '$1'));
function langCheck(raw, target) {
  raw = String(raw || '').trim(); if (!raw) return 'empty';
  if (/[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i.test(raw.replace(/café|piñata|fiancé|résumé/gi, ''))) return 'foreign';
  if (/[^\u0000-\u024f\u2000-\u206f\u20a0-\u20cf]/.test(raw.replace(/\p{Extended_Pictographic}/gu, ''))) return 'foreign';
  const w = words_(raw); if (!w.length) return 'empty';
  if (target && compare(target, raw).score >= .5) return 'ok';
  const known = w.filter(lexHas).length, vn = w.filter(x => VN.has(x) && !lexHas(x)).length;
  if (vn >= 2 && vn / w.length >= .34 || known / w.length < .34 && w.length >= 3) return 'foreign';
  return known / w.length < .6 ? 'unsure' : 'ok';
}
/* ---------- comparing what was heard with the target ---------- */
const HOMO = ['to two too', 'for four', 'right write', 'here hear', 'their there theyre', 'its', 'see sea', 'by buy bye', 'one won', 'flour flower', 'son sun', 'meet meat', 'peace piece', 'wear where', 'read red', 'knew new', 'know no', 'hour our', 'row roe', 'sew so sow', 'week weak', 'wait weight', 'hole whole', 'pair pear', 'tail tale', 'break brake', 'nose knows', 'sail sale', 'steal steel', 'way weigh', 'bear bare', 'dye die', 'plane plain', 'stairs stares', 'eight ate', 'blew blue', 'mail male', 'pho fur fa', 'youre your', 'whos whose', 'passed past', 'tied tide', 'board bored', 'chews choose', 'mow mo', 'rake wreck', 'wood would'].map(x => x.split(' '));
const lev = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = q; } } return d[b.length]; };
const phon = w => { w = w.replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/ph/g, 'f').replace(/gh/g, '').replace(/ck|c(?![eihy])|q/g, 'k').replace(/c/g, 's').replace(/x/g, 'ks').replace(/z/g, 's').replace(/dg|j/g, 'j').replace(/(.)\1/g, '$1'); return w[0] + w.slice(1).replace(/[aeiouyhw]/g, ''); };
const same = (a, b) => a === b || HOMO.some(h => h.includes(a) && h.includes(b));
const near = (a, b) => a.length > 3 && lev(a, b) <= (a.length > 6 ? 2 : 1) || a.length > 2 && phon(a) === phon(b);
function compare(target, heard) {
  const T = words_(target), H = words_(heard), n = T.length, m = H.length, D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
  const v = (i, j) => same(T[i], H[j]) ? 1 : near(T[i], H[j]) ? .7 : 0;
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], v(i, j) ? v(i, j) + D[i + 1][j + 1] : 0);
  const st = T.map(w => ({ w, s: 'x' })); let i = 0, j = 0, extra = 0; while (i < n && j < m) { const q = v(i, j); if (q && Math.abs(D[i][j] - q - D[i + 1][j + 1]) < 1e-4) { st[i].s = q === 1 ? 'k' : 'n'; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else { j++; extra++; } } extra += m - j;
  const sum = st.reduce((a, x) => a + (x.s === 'k' ? 1 : x.s === 'n' ? .7 : 0), 0); return { st, extra, score: Math.max(0, sum / Math.max(1, n) - Math.max(0, extra - 1) * .03) };
}
/* ---------- the microphone ---------- */
let dict = null, micDead = false, session = null;
const micReady = () => !!dict && !micDead;
function stopTalk() { try { synth && synth.cancel(); } catch (e) { } }
// tap to start; it ends by itself after a short silence, or with a second tap
function listen(btn, onLive, target) {
  if (session) { const s = session; s.end('tap'); return s.p; }
  stopTalk(); let res; const s = { fin: '', part: '', last: now(), done: false, p: new Promise(r => res = r) }; session = s; ben.listening = true; if (btn) { btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); }
  const text = () => (s.fin + ' ' + s.part).trim();
  s.live = () => { s.last = now(); onLive && onLive(text()); if (target && s.fin && compare(target, text()).score > .98) s.end('match'); };
  s.end = async why => { if (s.done) return; s.done = true; clearInterval(s.iv); if (why !== 'idle' && why !== 'error') { try { await Promise.race([dict.stop(), new Promise(r => setTimeout(r, 2500))]); } catch (e) { } } if (btn) { btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); } ben.listening = false; session = null; res({ text: text(), why }); };
  dict.start({ language: 'en-US' }).then(() => { s.last = now(); s.iv = setInterval(() => { const q = now() - s.last; if (text() ? q > 1700 : q > 9000) s.end('quiet'); }, 200); }).catch(e => { const c = e && e.code; if (c === 'not_granted' || c === 'unavailable') { micDead = true; paintMic(); if (L.m) paintStage(); } s.err = c || 'error'; toast(c === 'not_granted' ? 'Micro chưa được cho phép. Bấm biểu tượng ổ khóa cạnh địa chỉ trang để bật lại.' : c === 'dismissed' ? 'Hãy bấm lại và chọn cho phép micro.' : c === 'unavailable' ? 'Nhận diện tiếng Anh không dùng được ở đây.' : 'Micro đang bận. Thử lại sau vài giây nhé.'); s.end('error'); });
  return s.p;
}
function paintMic() { $('mic').hidden = !micReady(); $('hint').textContent = micReady() ? 'Bấm micro rồi nói tiếng Anh. Game không lưu âm thanh; trình duyệt có thể gửi giọng nói tới dịch vụ nhận diện của hãng.' : 'Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy mở bằng Chrome, Edge hoặc Safari, hay gõ câu tiếng Anh vào ô trên.'; }
if (WebSpeech) {
  dict = WebSpeech;
  dict.onPartial(({ text }) => { if (session) { session.part = text || ''; session.live(); } });
  dict.onFinal(({ text }) => { if (session) { session.fin = (session.fin + ' ' + (text || '')).trim(); session.part = ''; session.live(); } });
  dict.onState(({ state }) => { if (state === 'idle' && session && !session.done) session.end('idle'); });
  dict.onError(c => { if (c === 'network' || c === 'no_mic' || c === 'unavailable') toast(c === 'no_mic' ? 'Không tìm thấy micro. Bạn kiểm tra lại thiết bị nhé.' : 'Trình duyệt chưa nhận diện được giọng nói. Hãy kiểm tra mạng, hoặc mở bằng Chrome hay Edge.'); if (session && !session.done) session.end('error'); });
}
function langToast(k) { toast(k === 'foreign' ? ONLY_EN : SAY_AGAIN, k === 'foreign' ? 'en' : ''); setSay(k === 'foreign' ? ONLY_EN : SAY_AGAIN, 'bad'); }
$('mic').innerHTML = MIC_SVG;
$('mic').addEventListener('click', async () => { const was = !!session; const r = await listen($('mic'), t => { $('cmd').value = t; }); if (was || !r) return; $('cmd').value = ''; if (!r.text) { if (r.why === 'quiet') langToast('empty'); return; } const k = langCheck(r.text, L.m && L.stage === 5 ? L.m.en : ''); if (k !== 'ok') { langToast(k); return; } $('cmd').value = r.text; submit(r.text, 'voice'); $('cmd').value = ''; });
addEventListener('keydown', e => { if (e.code !== 'Space' || e.repeat || e.target.closest('input,textarea,select,button,summary,[role=dialog]')) return; const b = document.querySelector('#p-learn .mic') || $('mic'); if (!b.hidden && micReady()) { e.preventDefault(); b.click(); } });

/* ============================== PROGRESS ============================== */
const DAY = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
let G = { xp: 0, n: 0, done: {}, words: {}, spk: [0, 0], ans: [0, 0], days: [], ach: {}, cur: 0, stage: 0, perfect: 0 };
const KEY_G = 'english-life-v1';
function mergeG(a, b) { // keep the best of two saves (this browser and the account)
  const o = { ...G, ...a }; if (!b || typeof b !== 'object') return o; const hi = (b.n || 0) > (a.n || 0) ? b : a; o.cur = hi.cur || 0; o.stage = hi.stage || 0; for (const k of ['xp', 'n', 'perfect']) o[k] = Math.max(a[k] || 0, b[k] || 0); o.done = { ...(a.done || {}) }; for (const k in b.done || {}) o.done[k] = Math.max(o.done[k] || 0, b.done[k]);
  o.words = { ...(a.words || {}) }; for (const k in b.words || {}) { const x = o.words[k], y = b.words[k]; if (!x || (y.ok + y.bad) > (x.ok + x.bad)) o.words[k] = y; } for (const k of ['spk', 'ans']) o[k] = (b[k] || [0, 0])[1] > (a[k] || [0, 0])[1] ? b[k] : a[k] || [0, 0]; o.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort().slice(-400); o.ach = { ...(b.ach || {}), ...(a.ach || {}) }; return o;
}
try { const s = JSON.parse(localStorage.getItem(KEY_G) || 'null'); if (s) G = mergeG(s, null); } catch (e) { }
let cloud_ = null, cloudOk = false, saveT = 0, saving = false, again = false;
function saveG() { try { localStorage.setItem(KEY_G, JSON.stringify(G)); } catch (e) { } if (!cloudOk) return; clearTimeout(saveT); saveT = setTimeout(pushG, 1500); }
async function pushG() { if (saving) { again = true; return; } saving = true; try { await cloud_.set(JSON.parse(JSON.stringify(G))); } catch (e) { } saving = false; if (again) { again = false; pushG(); } }
const levelOf = xp => { let l = 1, need = 120, left = xp; while (left >= need) { left -= need; l++; need = Math.round(120 * Math.pow(1.13, l - 1)); } return { l, left, need }; };
const starsAll = () => Object.values(G.done).reduce((a, b) => a + b, 0), doneN = () => Object.keys(G.done).length;
function streak() { let n = 0; const d = new Date(), S_ = new Set(G.days), f = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; if (!S_.has(f(d))) d.setDate(d.getDate() - 1); while (S_.has(f(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
const pct = a => a[1] ? Math.round(a[0] / a[1] * 100) : 0;
/* ---------- vocabulary memory: 2, 5, 10, 20 missions apart ---------- */
const GAPS = [2, 5, 10, 20];
const wordState = w => G.words[w] || (G.words[w] = { s: -1, due: 0, ok: 0, bad: 0 });
const wKind = x => x.s >= 4 ? 'mastered' : x.bad >= 2 && x.bad >= x.ok * .4 ? 'weak' : x.s >= 0 ? 'practice' : 'new';
const dueWords = not => Object.keys(G.words).filter(w => GLOSS.has(w) && !not.includes(w) && G.words[w].s >= 0 && G.words[w].s < 4 && G.words[w].due <= G.n).sort((a, b) => G.words[a].due - G.words[b].due);
const ACH = [['first', 'Bước đầu tiên', 'Xong 1 nhiệm vụ', () => doneN() >= 1], ['ten', 'Khởi động nóng', 'Xong 10 nhiệm vụ', () => doneN() >= 10], ['fifty', 'Bền bỉ', 'Xong 50 nhiệm vụ', () => doneN() >= 50], ['h2', 'Nhà thám hiểm', 'Xong 200 nhiệm vụ', () => doneN() >= 200], ['all', 'Huyền thoại', 'Xong 1.000 nhiệm vụ', () => doneN() >= 1000], ['perf', 'Hoàn hảo', '10 nhiệm vụ đạt 3 sao', () => G.perfect >= 10], ['spk', 'Giọng chuẩn', 'Độ chính xác khi nói từ 90%, sau 20 lần nói', () => G.spk[1] >= 20 && pct(G.spk) >= 90], ['w50', 'Kho từ 50', 'Học 50 từ', () => Object.keys(G.words).length >= 50], ['w300', 'Kho từ 300', 'Học 300 từ', () => Object.keys(G.words).length >= 300], ['m20', 'Nhớ lâu', 'Thuộc hẳn 20 từ', () => Object.values(G.words).filter(x => x.s >= 4).length >= 20], ['d3', 'Ba ngày liền', 'Học 3 ngày liên tiếp', () => streak() >= 3], ['d7', 'Trọn một tuần', 'Học 7 ngày liên tiếp', () => streak() >= 7], ['trip', 'Đi khắp nơi', 'Xong nhiệm vụ ở 12 địa điểm', () => new Set(Object.keys(G.done).map(i => MIS[i - 1] && MIS[i - 1].loc)).size >= 12], ['c1', 'Bậc thầy hội thoại', 'Xong 1 nhiệm vụ C1', () => MIS.some(m => m.lv === 'C1' && G.done[m.n])]];
const ACI = ["flag-checkered", "flame", "barbell", "compass", "crown", "star", "microphone", "books", "graduation-cap", "brain", "calendar-check", "trophy", "globe", "chat-circle-text"];
function checkAch() { const got = []; for (const [k, n, , f] of ACH) if (!G.ach[k] && f()) { G.ach[k] = DAY(); got.push(n); } return got; }

/* ============================== THE LEARNING PATH ============================== */
const h = (tag, p, ...kids) => { const e = document.createElement(tag); if (tag === 'button' && BI[kids[0]]) kids.unshift(ico(BI[kids[0]])); for (const k in p || {}) k === 'class' ? e.className = p[k] : k.startsWith('on') ? e.addEventListener(k.slice(2), p[k]) : k in e && k !== 'list' ? e[k] = p[k] : e.setAttribute(k, p[k]); e.append(...kids.flat().filter(x => x != null && x !== false)); return e; };
const BI = { 'Nghe chậm': 'speaker-low', 'Nghe câu': 'speaker-high', 'Nghe từ': 'speaker-high', 'Tôi đã hiểu, bắt đầu': 'play', 'Kiểm tra': 'check-circle', 'Tiếp tục': 'arrow-right', 'Gợi ý (mất một sao)': 'lightbulb', 'Luyện lại': 'arrow-counter-clockwise', 'Nhiệm vụ tiếp theo': 'arrow-right' };
const starEl = on => svgEl([{ d: ICONS.P.star[0], fill: on ? '#dcb867' : '#e9eef2' }, { d: ICONS.P.star[1], fill: on ? '#94712b' : '#b3bfcb' }]);
const starRow = n => h('span', { class: 'starrow', role: 'img', 'aria-label': n + ' trên 3 sao' }, [1, 2, 3].map(i => starEl(i <= n)));
const tile = (kid) => h('span', { class: 'tile' }, kid);
const SI = ['book-open-text', 'microphone', 'puzzle-piece', 'translate', 'brain', 'megaphone-simple'];
const PI = { bedroom: 'bed', bathroom: 'bathtub', kitchen: 'cooking-pot', living: 'couch', porch: 'door-open', garden: 'flower-tulip', school: 'chalkboard-teacher', market: 'shopping-cart', mall: 'buildings', clothes: 't-shirt', busstop: 'bus', restaurant: 'fork-knife', hospital: 'hospital', airport: 'airplane-tilt', station: 'train', park: 'park', zoo: 'paw-print', forest: 'tree', beach: 'island', desert: 'cactus', mountain: 'mountains', cave: 'flashlight', safari: 'binoculars', camp: 'tent' };
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mean = w => GLOSS.get(w)?.m || '';
const spk = (t, slow, label) => { const b = h('button', { class: 'spk', type: 'button', 'aria-label': 'Nghe: ' + (label || t), onclick: e => { e.stopPropagation(); speak(t, true, slow ? .62 : .92); } }); b.innerHTML = slow ? ico('speaker-low').outerHTML : SPK; if (slow) b.title = 'Nghe chậm'; return b; };
const STAGES = ['Đọc hiểu', 'Nói lại', 'Xếp từ', 'Dịch', 'Từ vựng', 'Ra lệnh'];
const XP = { A1: 20, A2: 30, B1: 45, B2: 60, C1: 80 };
const L = { m: null, stage: 0, token: 0 };
const nextMission = () => { const c = MIS[(G.cur || 0) - 1]; if (c && !G.done[c.n]) return c; const from = c ? c.n : 0; return MIS.find(m => m.n > from && !G.done[m.n]) || MIS.find(m => !G.done[m.n]) || MIS[0]; };
function startMission(m, stage = 0) {
  Object.assign(L, { m, stage, spk: [0, 0], err: 0, hints: 0, order: 0, lastOrder: '', trans: 0, q: null, qi: 0, tries: 0, goals: m.goals.map(() => false), log: [], busy: false, new_: m.voc.filter(w => !G.words[w]), token: L.token + 1 });
  if (G.cur !== m.n) { G.cur = m.n; G.stage = 0; } saveG(); paintStage(); camLock = null;
}
function nextStage() { L.stage++; L.tries = 0; G.stage = L.stage; saveG(); paintStage(); $('p-learn').closest('.panel').scrollTop = 0; }
const mark = ok => { G.ans[1]++; if (ok) G.ans[0]++; else L.err++; };
function paintStage() {
  const m = L.m, root = $('p-learn'); if (!m) return; root.textContent = ''; if ($('say').className === 'bad') setSay(['Listen and read with me!', 'Say it out loud. I am listening!', 'Can you fix my sentence?', 'What does it mean?', 'Let’s learn these words!', 'I’m ready. Tell me what to do!'][L.stage], '');
  root.append(h('div', { class: 'mhead' }, h('span', { class: 'pill ' + m.lv }, m.lv), h('span', {}, `Nhiệm vụ ${m.n}/1000`), h('span', { style: 'display:inline-flex;gap:5px;align-items:center' }, ico(PI[m.loc]), PLACES[m.loc][0]), G.done[m.n] ? starRow(G.done[m.n]) : null, h('span', { class: 'pn' }, h('button', { type: 'button', 'aria-label': 'Nhiệm vụ trước', title: 'Nhiệm vụ trước', disabled: m.n < 2, onclick: () => startMission(MIS[m.n - 2]) }, ico('caret-left')), h('button', { type: 'button', 'aria-label': 'Nhiệm vụ sau', title: 'Nhiệm vụ sau', disabled: m.n > 999, onclick: () => startMission(MIS[m.n]) }, ico('caret-right')))),
    h('div', { class: 'stepper' }, STAGES.map((s, i) => h('span', { class: i < L.stage ? 'done' : i === L.stage ? 'now' : '' }, h('i', {}, ico(i < L.stage ? 'check' : SI[i])), s))));
  const box = h('div', {}); root.append(box); L.box = box; [stRead, stSay, stOrder, stTrans, stVocab, stAct][L.stage](box, m);
}
/* 1 — read and understand */
function stRead(b, m) {
  const ans = m.talk.length ? m.talk[0] : goalLine(m.segEn[0]);
  b.append(h('div', { style: 'display:flex;gap:8px;align-items:flex-start' }, h('div', { style: 'flex:1' }, h('div', { class: 'en' }, m.en), h('div', { class: 'vi' }, m.vi)), spk(m.en)),
    h('table', { class: 'vt' }, h('tbody', {}, m.voc.map(w => h('tr', {}, h('td', {}, w), h('td', {}, mean(w)), h('td', {}, spk(w)))))),
    h('dl', { class: 'facts' }, h('dt', {}, 'Mục tiêu'), h('dd', {}, m.goals.length > 1 ? `Giúp Ben làm đủ ${m.goals.length} việc: ` + m.goals.map((g, i) => `(${i + 1}) ${g.vi.replace(/[.,]+$/, '')}`).join(' ') : m.vi), h('dt', {}, 'Địa điểm'), h('dd', {}, PLACES[m.loc][0]), m.things.some(e => !'✨🌟💫'.includes(e)) ? h('dt', {}, 'Đồ vật') : null, m.things.some(e => !'✨🌟💫'.includes(e)) ? h('dd', { class: 'things' }, m.things.filter(e => !'✨🌟💫'.includes(e)).map(e => tile(propIcon(e)))) : null, h('dt', {}, m.talk.length ? 'Ben sẽ nói' : 'Ben đáp'), h('dd', {}, ans)),
    h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(m.en, true, .62) }, 'Nghe chậm'), h('button', { class: 'btn', type: 'button', onclick: nextStage }, 'Tôi đã hiểu, bắt đầu')));
}
/* a speaking box used by several exercises: resolves only with accepted English */
function speakBox({ target, need = .8, onText, live, typed }) {
  const lv = h('div', { class: 'live', 'aria-live': 'polite' }), fb = h('div', { class: 'fb', 'aria-live': 'polite' }), hr = h('div', { class: 'heard' });
  const no = msg => { fb.className = 'fb no'; fb.textContent = msg; };
  const take = txt => { const k = langCheck(txt, target); hr.textContent = ''; if (k !== 'ok') { if (k === 'foreign') langToast(k); no(k === 'foreign' ? ONLY_EN : SAY_AGAIN); return; } onText(txt, { no, yes: msg => { fb.className = 'fb yes'; fb.textContent = msg; }, hr }); };
  if (micReady()) { const mb = h('button', { class: 'mic big', type: 'button', 'aria-label': 'Bấm và nói tiếng Anh' }); mb.innerHTML = MIC_SVG; mb.addEventListener('click', async () => { const was = !!session; const r = await listen(mb, t => { lv.textContent = t; }, target); if (was || !r) return; lv.textContent = ''; if (r.why === 'error') return; if (!mb.isConnected) return; take(r.text); }); return h('div', {}, mb, lv, hr, fb); }
  const inp = h('input', { class: 'fld', autocomplete: 'off', placeholder: typed || 'Gõ lại bằng tiếng Anh', 'aria-label': 'Câu trả lời tiếng Anh' });
  return h('div', {}, h('p', { class: 'note', style: 'text-align:center' }, 'Thiết bị này chưa dùng được micro, nên bạn gõ từ trí nhớ thay cho nói.'), h('form', { class: 'cmdrow', onsubmit: e => { e.preventDefault(); if (inp.value.trim()) take(inp.value); } }, inp, h('button', { class: 'btn' }, 'Kiểm tra')), lv, hr, fb);
}
const paintHeard = (hr, c) => { hr.textContent = ''; for (const x of c.st) hr.append(h('span', { class: x.s, title: x.s === 'k' ? 'Đúng' : x.s === 'n' ? 'Gần đúng' : 'Thiếu hoặc sai' }, x.w)); };
/* 2 — say it again */
function stSay(b, m) {
  const mic = micReady(), sent = h('div', { class: 'en', hidden: !mic }, m.en);
  b.append(h('div', { class: 'ask hdr' }, ico('microphone'), 'Now, say it again!'), h('p', { class: 'note' }, mic ? 'Bấm micro và đọc to cả câu.' : 'Nghe câu, rồi gõ lại cả câu.'), h('div', { style: 'display:flex;align-items:center;gap:6px' }, h('div', { style: 'flex:1' }, sent, h('div', { class: 'vi' }, m.vi)), spk(m.en), spk(m.en, true, m.en + ' (chậm)')),
    h('div', { style: 'height:14px' }), speakBox({ target: m.en, onText: (txt, u) => {
      const c = compare(m.en, txt), sc = Math.round(c.score * 100), need = L.tries >= 5 ? .55 : L.tries >= 3 ? .68 : .8; L.tries++; paintHeard(u.hr, c); L.spk[0] += c.score; L.spk[1]++; G.spk[0] += c.score; G.spk[1]++;
      if (c.score >= need) { u.yes(sc >= 95 ? `Perfect! ${sc}%` : `Great! ${sc}%`); saveG(); const t = L.token; setTimeout(() => { if (t === L.token && L.stage === 1) nextStage(); }, 1300); }
      else { L.err++; const miss = c.st.filter(x => x.s === 'x').map(x => x.w); u.no(`${sc}%. ${miss.length ? 'Chú ý từ: ' + miss.slice(0, 4).join(', ') + '. ' : ''}Try again!`); }
    } }));
}
/* 3 — put the words in order, twice */
function stOrder(b, m) {
  const W_ = m.en.replace(/[.,!?]+(?= |$)/g, '').split(' '), good = W_.join(' '); let bank; do bank = shuf(W_.map((w, i) => ({ w, i }))); while (W_.length > 2 && (bank.map(x => x.w).join(' ') === good || bank.map(x => x.w).join(' ') === L.lastOrder)); L.lastOrder = bank.map(x => x.w).join(' ');
  const line = [], ln = h('div', { class: 'line', 'aria-label': 'Câu của bạn' }), bk = h('div', { class: 'bank' }), fb = h('div', { class: 'fb', 'aria-live': 'polite' });
  let drag = null;
  const chip = (x, from) => h('button', { class: 'w', type: 'button', draggable: true, onclick: () => { if (from === 'line') { line.splice(line.indexOf(x), 1); bank.push(x); } else { bank.splice(bank.indexOf(x), 1); line.push(x); } draw(); }, ondragstart: () => { drag = x; }, ondragover: e => { if (from === 'line') { e.preventDefault(); e.stopPropagation(); } }, ondrop: e => { if (from !== 'line' || !drag || drag === x) return; e.preventDefault(); e.stopPropagation(); for (const A of [bank, line]) { const i = A.indexOf(drag); if (i >= 0) A.splice(i, 1); } line.splice(line.indexOf(x), 0, drag); draw(); } }, x.w);
  ln.addEventListener('dragover', e => e.preventDefault()); ln.addEventListener('drop', e => { e.preventDefault(); if (!drag) return; for (const A of [bank, line]) { const i = A.indexOf(drag); if (i >= 0) A.splice(i, 1); } line.push(drag); draw(); });
  const draw = () => { ln.className = 'line'; ln.replaceChildren(...line.map(x => chip(x, 'line'))); bk.replaceChildren(...bank.map(x => chip(x, 'bank'))); fb.textContent = ''; if (!bank.length) check(); };
  const check = () => { const ok = line.map(x => x.w).join(' ') === good; mark(ok); if (ok) { ln.className = 'line yes'; fb.className = 'fb yes'; fb.textContent = 'Correct!'; speak(m.en, true); L.order++; const t = L.token; setTimeout(() => { if (t !== L.token || L.stage !== 2) return; L.order >= 2 ? nextStage() : paintStage(); }, 1300); } else { ln.className = 'line no'; fb.className = 'fb no'; let k = 0; while (line[k] && line[k].w === W_[k]) k++; fb.textContent = k ? `${k} từ đầu đã đúng. Bấm vào từ sai để sửa.` : 'Chưa đúng. Bấm vào từ để đưa về chỗ cũ.'; } };
  b.append(h('span', { class: 'count' }, `Lượt ${L.order + 1}/2`), h('div', { class: 'ask hdr' }, ico('puzzle-piece'), 'Put the words in order.'), h('p', { class: 'note' }, m.vi), ln, bk, fb, h('div', { class: 'row' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(m.en, true) }, 'Nghe câu'))); draw();
}
/* 4 — translation, two different rounds */
const SWAP_VI = [['trên', 'dưới'], ['mở', 'đóng'], ['bật', 'tắt'], ['vào', 'ra khỏi'], ['lên', 'xuống'], ['trước khi', 'sau khi'], ['trái', 'phải'], ['đỏ', 'xanh'], ['nóng', 'lạnh'], ['mua', 'bán'], ['đưa cho', 'lấy từ'], ['bên trong', 'bên ngoài'], ['nhanh', 'chậm'], ['mặc', 'cởi'], ['đừng', 'hãy'], ['hai', 'ba'], ['ba', 'bốn'], ['của bạn', 'của tôi'], ['nếu', 'dù'], ['vì', 'dù'], ['tối', 'sáng'], ['sớm', 'muộn'], ['nhỏ', 'to'], ['mới', 'cũ'], ['lấy', 'cất'], ['ngồi', 'đứng'], ['cạnh', 'sau'], ['tiếp theo', 'cuối cùng'], ['nặng', 'nhẹ'], ['mẹ', 'bố'], ['tôi', 'họ']];
const SWAP_EN = [['on', 'under'], ['open', 'close'], ['turn on', 'turn off'], ['into', 'out of'], ['up', 'down'], ['before', 'after'], ['left', 'right'], ['red', 'green'], ['hot', 'cold'], ['buy', 'sell'], ['inside', 'outside'], ['quickly', 'slowly'], ['put on', 'take off'], ['with', 'without'], ['in', 'behind'], ['two', 'three'], ['your', 'my'], ['if', 'although'], ['because', 'although'], ['small', 'big'], ['new', 'old'], ['sit', 'stand'], ['next', 'last'], ['heavy', 'light'], ['early', 'late'], ['over', 'under'], ['me', 'him'], ["don't", 'always']];
const reW = w => new RegExp('(?<![\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'iu');
const keepCap = (src, out) => /^\p{Lu}/u.test(src) ? cap1(out) : out;
const NOUNY = ['food', 'object', 'clothing', 'nature', 'animal', 'people', 'place']; let common = null;
// wrong answers that look right: one detail swapped, a similar thing in its place, or a neighbouring mission
function wrongs(m, lang) {
  common = common || new Set(MIS.slice(0, 400).flatMap(q => q.voc)); const src = lang === 'vi' ? m.vi : m.en, out = new Set(), P_ = lang === 'vi' ? SWAP_VI : SWAP_EN, A = [], B = [], short = m.en.split(' ').length < 6;
  for (const w of shuf(m.voc)) { const g = GLOSS.get(w); if (!NOUNY.includes(g.cat)) continue; const al = lang === 'vi' ? g.m.split(',').map(x => x.replace(/\(.*?\)/, '').trim()) : [w], CL = /^(cái|con|quả|đôi|quyển|chiếc|bức|cây|bông) /; let hit = al.find(x => x && reW(x).test(src)), bare = false; if (!hit && lang === 'vi') { hit = al.map(x => x.replace(CL, '')).find((x, i) => x !== al[i] && reW(x).test(src)); bare = !!hit; } if (!hit) continue;
    const cl = bare ? null : /^(cái|con|quả|đôi|quyển|chiếc|bức|cây|bông|người|đồ|máy|nước) /.exec(hit), vow = /^[aeiou]/.test(w), pl = /s$/.test(w);
    for (const [k, v] of shuf([...GLOSS].filter(([k, v]) => v.cat === g.cat && k !== w && common.has(k) && !k.includes(' ') && !/\(/.test(v.m) && (lang === 'vi' ? v.m.split(',')[0].split(' ').length <= 3 && (bare ? CL.test(v.m) : !cl || v.m.startsWith(cl[0])) : /^[aeiou]/.test(k) === vow && /s$/.test(k) === pl))).slice(0, 2)) A.push(src.replace(reW(hit), x => keepCap(x, lang === 'vi' ? (bare ? v.m.replace(CL, '') : v.m).split(',')[0].trim() : k))); }
  for (const [x, y] of P_) for (const [p, q] of [[x, y], [y, x]]) if (reW(p).test(src)) B.push(src.replace(reW(p), z => keepCap(z, q)));
  const a = shuf(A), b = shuf(B); for (const x of b) if (out.size < (short ? 1 : 2)) out.add(x); for (const x of a) if (out.size < (short ? 2 : 3)) out.add(x);
  const near_ = MIS.filter(q => q !== m && q.lv === m.lv).map(q => [q, m.voc.filter(w => q.voc.includes(w)).length * 4 + (q.loc === m.loc ? 1.5 : 0) - Math.abs(q.en.length - m.en.length) / 12 + Math.random()]).sort((x, y) => y[1] - x[1]); for (const [q] of near_) { if (out.size >= 3) break; out.add(lang === 'vi' ? q.vi : q.en); } out.delete(src); return [...out].slice(0, 3);
}
function choice(b, good, bad, done) {
  const fb = h('div', { class: 'fb', 'aria-live': 'polite' }); let lock = false, first = true;
  b.append(h('div', { class: 'opts' }, shuf([good, ...bad]).map((t, i) => { const o = h('button', { class: 'opt', type: 'button', onclick: () => { if (lock || o.classList.contains('no')) return; const ok = t === good; if (first) { mark(ok); } if (ok) { lock = true; o.classList.add('yes'); fb.className = 'fb yes'; fb.textContent = first ? 'Correct!' : 'That is the right one. Let’s try another.'; const tk = L.token, f = first; setTimeout(() => { if (tk === L.token) done(f); }, 650); } else { o.classList.add('no'); fb.className = 'fb no'; fb.textContent = 'Not quite. Try again!'; } first = false; } }, h('b', {}, 'ABCD'[i]), h('span', {}, t)); return o; })), fb);
}
function stTrans(b, m) {
  const kind = L.trans === 0 ? 0 : 1 + Math.floor(Math.random() * 2);
  b.append(h('span', { class: 'count' }, `Lượt ${L.trans + 1}/2`), h('div', { class: 'ask hdr' }, ico('translate'), kind === 0 ? 'Chọn bản dịch đúng.' : kind === 1 ? 'Câu tiếng Anh nào đúng nghĩa?' : 'Nghe rồi chọn nghĩa đúng.'));
  if (kind === 2) { b.append(h('div', { class: 'row c', style: 'margin-bottom:12px' }, h('button', { class: 'btn sun', type: 'button', onclick: () => speak(m.en, true) }, 'Nghe câu'), h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(m.en, true, .62) }, 'Nghe chậm'))); speak(m.en, true); } else b.append(h('div', { class: 'en', style: 'margin-bottom:12px' }, kind === 1 ? m.vi : m.en));
  const L_ = kind === 1 ? 'en' : 'vi'; choice(b, m[L_], wrongs(m, L_), f => { if (f) L.trans++; L.trans >= 2 ? nextStage() : paintStage(); });
}
/* 5 — vocabulary: five kinds of exercise for each word, plus the words that are due for review */
function buildQueue(m) {
  const q = []; for (const w of dueWords(m.voc).slice(0, 4)) q.push({ w, k: pickOne(['recall', 'mean', 'spell', 'hear']), rev: 1 });
  for (const k of ['repeat', 'mean', 'recall', 'sentence', 'last']) for (const w of shuf(m.voc)) q.push({ w, k: k === 'last' ? pickOne(['spell', 'hear', 'gap']) : k }); return q;
}
const EXN = { repeat: 'Listen and repeat.', recall: 'Say it in English.', mean: 'Chọn nghĩa đúng.', sentence: 'Make your own sentence.', spell: 'Nghe và xếp chữ cái.', hear: 'Bạn nghe thấy từ nào?', gap: 'Điền từ còn thiếu.' };
function stVocab(b, m) {
  if (!L.q) { L.q = buildQueue(m); L.qi = 0; L.res = {}; } if (L.qi >= L.q.length) { nextStage(); return; }
  const x = L.q[L.qi], w = x.w; let miss = 0, moved = false;
  const next = ok => { if (moved) return; moved = true; const s = wordState(w); mark(ok); if (ok) s.ok++; else s.bad++; const r = L.res[w] || (L.res[w] = { ok: 0, bad: 0, rev: !!x.rev }); ok ? r.ok++ : r.bad++; if (!ok) L.q.splice(Math.min(L.q.length, L.qi + 3), 0, { w, k: x.k === 'mean' ? 'hear' : x.k === 'sentence' ? 'gap' : 'mean', rev: x.rev, fix: 1 }); L.qi++; saveG(); const t = L.token; setTimeout(() => { if (t === L.token && L.stage === 4) paintStage(); }, 700); };
  b.append(h('span', { class: 'count' }, `${L.qi + 1}/${L.q.length}`), h('div', { class: 'ask hdr' }, ico({ repeat: 'ear', recall: 'brain', mean: 'book-open-text', sentence: 'pencil-simple', spell: 'keyboard', hear: 'headphones', gap: 'puzzle-piece' }[x.k]), EXN[x.k]), h('p', { class: 'note' }, x.rev ? 'Ôn lại từ của nhiệm vụ trước.' : x.fix ? 'Thử lại từ này một lần nữa.' : 'Từ của nhiệm vụ này.'));
  const oral = (show, first) => { b.append(h('div', { class: 'bigw' }, show), first ? h('div', { class: 'row c', style: 'margin:-6px 0 14px' }, spk(w), spk(w, true, w + ' (chậm)')) : null, speakBox({ target: w, typed: 'Gõ từ tiếng Anh', onText: (txt, u) => {
    const c = compare(w, txt), hit = c.score >= (miss >= 2 ? .45 : .7) || words_(txt).join(' ').includes(words_(w).join(' ')); G.spk[1]++; L.spk[1]++; const sc = hit ? Math.max(.8, c.score) : c.score; G.spk[0] += sc; L.spk[0] += sc; paintHeard(u.hr, c);
    if (hit) { u.yes(`${w} = ${mean(w)}`); next(miss < 2); } else { miss++; if (miss >= 4) { u.no(`Đáp án: ${w}. Mình sẽ hỏi lại sau nhé.`); speak(w, true, .7); next(false); } else { u.no(miss >= 2 ? `Nghe lại rồi nói theo: ${first ? w : w[0] + '…'}` : 'Not quite. Try again!'); if (first || miss >= 3) speak(w, true, .7); } } } })); if (first) speak(w, true); };
  if (x.k === 'repeat') oral(w, true);
  else if (x.k === 'recall') oral(mean(w), false);
  else if (x.k === 'mean' || x.k === 'hear') { const g = GLOSS.get(w), pool = shuf([...GLOSS].filter(([k, v]) => k !== w && v.cat === g.cat && v.m !== g.m && !v.m.split(', ').some(q => g.m.split(', ').includes(q)))).slice(0, 3); if (x.k === 'mean') { b.append(h('div', { class: 'bigw' }, w)); choice(b, g.m, pool.map(p => p[1].m), next); } else { b.append(h('div', { class: 'row c', style: 'margin-bottom:12px' }, h('button', { class: 'btn sun', type: 'button', onclick: () => speak(w, true, .8) }, 'Nghe từ'))); speak(w, true, .8); choice(b, w, pool.map(p => p[0]), next); } }
  else if (x.k === 'gap') { const re = new RegExp('(?<![a-z])' + w.split(' ')[0].slice(0, Math.max(3, w.split(' ')[0].length - 1)) + "[a-z']*" + w.split(' ').slice(1).map(y => ' ' + y).join('') + '(?![a-z])', 'i'), hit = (m.en.match(re) || [])[0]; const cat = GLOSS.get(w).cat, bad = shuf([...GLOSS].filter(([k, v]) => k !== w && v.cat === cat && v.m !== mean(w) && k.split(' ').length === w.split(' ').length)).slice(0, 3).map(p => p[0]); b.append(h('div', { class: 'en', style: 'margin-bottom:4px' }, hit ? m.en.replace(hit, '_____') : `_____ = ${mean(w)}`), h('p', { class: 'note' }, hit ? m.vi : 'Chọn từ tiếng Anh đúng.')); choice(b, w, bad, next); }
  else if (x.k === 'spell') {
    const L0 = [...w].filter(c => c !== ' '); let bank = shuf(L0.map((c, i) => ({ c, i }))); const got = [], ln = h('div', { class: 'line' }), bk = h('div', { class: 'bank' }), fb = h('div', { class: 'fb', 'aria-live': 'polite' });
    const draw = () => { ln.className = 'line'; ln.replaceChildren(...got.map(o => h('button', { class: 'w', type: 'button', onclick: () => { got.splice(got.indexOf(o), 1); bank.push(o); draw(); } }, o.c))); bk.replaceChildren(...bank.map(o => h('button', { class: 'w', type: 'button', onclick: () => { bank.splice(bank.indexOf(o), 1); got.push(o); draw(); } }, o.c))); if (!bank.length) { if (got.map(o => o.c).join('') === L0.join('')) { ln.className = 'line yes'; fb.className = 'fb yes'; fb.textContent = `${w} = ${mean(w)}`; next(miss < 2); } else { miss++; ln.className = 'line no'; fb.className = 'fb no'; fb.textContent = miss > 1 ? `Gợi ý: ${w.slice(0, Math.ceil(w.length / 2))}…` : 'Chưa đúng. Bấm vào chữ để sửa.'; } } };
    b.append(h('div', { class: 'bigw' }, mean(w)), h('div', { class: 'row c', style: 'margin:-8px 0 10px' }, spk(w)), ln, bk, fb); speak(w, true, .8); draw();
  } else {
    b.append(h('div', { class: 'bigw', style: 'margin-bottom:2px' }, w), h('p', { class: 'note', style: 'text-align:center' }, `${mean(w)}. Đặt một câu mới, từ 4 từ trở lên, có dùng từ này.`));
    const fixBox = h('div', {}); b.append(speakBox({ typed: 'My sentence…', onText: (txt, u) => {
      const W_ = words_(txt), key = words_(w), has = key.every((k, i) => W_.some(v => v === k || i === 0 && (v.startsWith(k.slice(0, Math.max(3, k.length - 1))) || near(k, v)))); miss++;
      if (unsafe(txt)) u.no('Hãy đặt một câu tích cực và an toàn hơn nhé.'); else if (words_(m.en).join(' ') === W_.join(' ')) u.no('Đây là câu của nhiệm vụ. Hãy tự đặt câu khác nhé.'); else if (!has) u.no(`Câu của bạn cần có từ “${w}”.`); else if (W_.length < 4) u.no('Câu hơi ngắn. Thêm vài từ nữa nhé.');
      else { u.yes('Nice sentence!'); u.hr.textContent = ''; u.hr.append(h('span', { class: 'k' }, cap1(txt.trim()))); fixBox.replaceChildren(h('div', { class: 'row c' }, h('button', { class: 'btn', type: 'button', onclick: () => next(true) }, 'Tiếp tục'))); return; }
      if (miss >= 3 && !fixBox.childNodes.length) fixBox.append(h('p', { class: 'note', style: 'text-align:center;margin-top:10px' }, `Ví dụ: “I can ${GLOSS.get(w).cat === 'verb' ? w + ' with my friend' : 'see the word ' + w + ' here'}.” Hãy đổi vài từ thành câu của bạn.`));
    } }), fixBox);
  }
}

/* 6 — give Ben the instruction and let him do it */
function stAct(b, m) {
  const left = L.goals.filter(x => !x).length;
  b.append(h('div', { class: 'ask hdr' }, ico('megaphone-simple'), 'Now tell Ben!'), h('p', { class: 'note' }, m.goals.length > 1 ? 'Ra lệnh cho Ben bằng tiếng Anh. Bạn có thể nói cả câu hoặc từng phần.' : 'Ra lệnh cho Ben bằng tiếng Anh, bằng micro hoặc ô lệnh dưới màn hình.'), h('ul', { class: 'todo' }, m.goals.map((g, i) => h('li', { class: L.goals[i] ? 'd' : '' }, h('i', { style: `color:var(${L.goals[i] ? '--ok' : '--mute'})` }, ico(L.goals[i] ? 'check-circle' : 'circle')), g.vi.replace(/[,]+$/, '')))));
  if (L.busy) { b.append(h('div', { class: 'fb yes' }, 'Ben is on it!')); return; }
  b.append(speakBox({ target: m.en, typed: 'Tell Ben what to do…', onText: (txt, u) => { u.yes('Ben is listening…'); submit(txt, 'mission'); } }), h('div', { class: 'row c' }, h('button', { class: 'btn ghost', type: 'button', onclick: e => { L.hints++; const g = m.goals.map((x, i) => L.goals[i] ? null : x.en).filter(Boolean).join(' '); e.target.replaceWith(h('div', { class: 'vi', style: 'text-align:center' }, g)); speak(g, true); } }, 'Gợi ý (mất một sao)')));
}
// which goals does this sentence cover?
const STOPW = new Set('the a an and then so but to of in on at it is are your you my me our we us for with that this be as if there i will please now'.split(' '));
function covers(goal, said) { const g = words_(goal).filter(w => !STOPW.has(w)), S_ = words_(said); if (!g.length) return compare(goal, said).score >= .6; return g.filter(w => S_.some(v => same(w, v) || near(w, v))).length / g.length; }
function missionMatch(txt) {
  const m = L.m; if (!m || L.stage !== 5 || L.busy) return null; const hit = []; m.goals.forEach((g, i) => { if (!L.goals[i] && covers(g.en, txt) >= .6) hit.push(i); });
  if (m.talk[0] && compare(m.talk[0], txt).score >= .6) m.goals.forEach((g, i) => { if (!L.goals[i] && !hit.includes(i)) hit.push(i); });
  hit.sort((a, b) => a - b); return hit.length ? hit : null;
}
async function runMission(hit, txt) {
  const m = L.m, tk = L.token; L.busy = true; paintStage(); const out = [];
  try {
    for (const g of hit) { for (const k of m.goals[g].steps) { if (L.log.some(e => e.step === k)) continue; const lastOne = k === m.steps.length - 1; const line = m.talk.length && !m.steps.some(s => s.mv === 'npc') ? (lastOne ? m.talk[0] : pickOne(OKAY)) : goalLine(m.goals[g].steps.length > 1 && k !== m.goals[g].steps[0] ? '' : m.goals[g].en); const r = await doStep(m, k, line); if (stopFlag || tk !== L.token) return 'Stopped.'; L.log.push({ mission: m.id, step: k, place: m.loc, t: Date.now() }); if (r) out.push(r); } if (m.goals[g].steps.every(k => L.log.some(e => e.step === k))) L.goals[g] = true; if (tk === L.token) paintStage(); }
  } finally { if (tk === L.token) { L.busy = false; paintStage(); } }
  // completion condition: every step of the mission really happened in the world
  if (tk === L.token && m.steps.every((_, k) => L.log.some(e => e.mission === m.id && e.step === k)) && L.goals.every(Boolean)) setTimeout(() => { if (tk === L.token) finish(); }, 500);
  else if (tk === L.token) { const n = L.goals.filter(x => !x).length; out.push(n ? `What's next?` : ''); }
  return out.filter(Boolean).join(' ');
}
function finish() {
  const m = L.m, acc = L.spk[1] ? Math.round(L.spk[0] / L.spk[1] * 100) : null, before = levelOf(G.xp).l; let st = 3; if (L.hints) st--; if ((acc != null && acc < 85) || L.err > 4) st--; st = Math.max(1, st); const again_ = !!G.done[m.n];
  const xp = Math.round(XP[m.lv] * (again_ ? .4 : 1) * (.7 + st * .1)) + (st === 3 ? 5 : 0); G.xp += xp; G.n++; if (st === 3 && G.done[m.n] !== 3) G.perfect++; G.done[m.n] = Math.max(G.done[m.n] || 0, st); if (!G.days.includes(DAY())) G.days.push(DAY());
  for (const w in L.res || {}) { const s = wordState(w), r = L.res[w]; if (!r.rev) { if (s.s < 0) s.s = 0; s.due = G.n + (r.bad > 1 ? 1 : GAPS[Math.min(3, s.s)]); } else if (r.bad) { s.s = Math.max(0, s.s - 1); s.due = G.n + 1; } else { s.s++; s.due = G.n + (GAPS[s.s] || 0); } }
  for (const w of m.voc) if (!(L.res || {})[w]) { const s = wordState(w); if (s.s < 0) { s.s = 0; s.due = G.n + 2; } }
  const ach = checkAch(), lv = levelOf(G.xp).l; G.stage = 0; const nx = MIS.find(q => q.n > m.n && !G.done[q.n]) || nextMission(); G.cur = nx.n; saveG(); paintAll(); setMood('happy'); confetti(50); say('Mission completed! We did it!');
  const W_ = $('win'), close = f => { W_.hidden = true; W_.textContent = ''; f(); }, col = ['#e4c98f', '#1b7a80', '#24456e', '#cfd8e1', '#c9a65c'];
  const go = h('button', { class: 'btn', type: 'button', onclick: () => close(() => startMission(nx)) }, 'Nhiệm vụ tiếp theo');
  W_.replaceChildren(h('div', { id: 'fall' }, Array.from({ length: 46 }, (_, i) => h('i', { style: `left:${(i * 37) % 100}%;background:${col[i % 5]};animation-delay:${-(i * .23) % 3}s;animation-duration:${2.4 + i % 5 * .4}s` }))), h('div', { class: 'in' }, h('h2', {}, 'Mission completed!'), h('div', { class: 'stars', 'aria-label': st + ' sao' }, [1, 2, 3].map(i => h('span', { class: i <= st ? '' : 'off', style: `animation-delay:${i * .22}s` }, starEl(i <= st)))), h('p', { class: 'vi' }, m.en),
    h('div', { class: 'grid2' }, h('div', { class: 'box' }, h('b', {}, '+' + xp), 'XP'), h('div', { class: 'box' }, h('b', {}, acc == null ? '–' : acc + '%'), micReady() ? 'Độ chính xác khi nói' : 'Độ chính xác khi gõ'), h('div', { class: 'box' }, h('b', {}, String(L.new_.length)), 'Từ mới'), h('div', { class: 'box' }, h('b', {}, `${doneN()}/1000`), 'Tổng tiến độ')),
    h('p', { style: 'font-weight:800' }, m.voc.map(w => `${w}: ${mean(w)}`).join(' · ')), lv > before ? h('p', { class: 'fb yes' }, `Lên cấp ${lv}!`) : null, ach.length ? h('p', { class: 'fb yes' }, 'Thành tích mới: ' + ach.join(', ')) : null,
    h('div', { class: 'row c', style: 'margin-top:18px' }, h('button', { class: 'btn ghost', type: 'button', onclick: () => close(() => startMission(m)) }, 'Luyện lại'), go))); W_.hidden = false; go.focus();
}
/* ============================== THE OTHER PANELS ============================== */
function paintTop() { const l = levelOf(G.xp); $('sLv').textContent = 'Cấp ' + l.l; $('sBar').style.width = l.left / l.need * 100 + '%'; $('sXp').textContent = `${l.left}/${l.need} XP`; $('sStar').textContent = starsAll(); $('sDay').textContent = streak(); $('sMis').textContent = `${doneN()}/1000`; }
const F_ = { max: 60 };
function paintMap() {
  const lv = $('fLv').value, loc = $('fLoc').value, q = plain($('fQ').value.trim()), R_ = MIS.filter(m => (lv === '*' || m.lv === lv) && (loc === '*' || m.loc === loc) && (!q || plain(m.en).includes(q) || plain(m.vi).includes(q) || m.id.toLowerCase() === q)); $('fN').textContent = `${R_.length} nhiệm vụ · đã xong ${R_.filter(m => G.done[m.n]).length}`;
  $('fRows').replaceChildren(...R_.slice(0, F_.max).map(m => h('li', {}, h('button', { type: 'button', class: G.done[m.n] ? 'd' : '', onclick: () => { startMission(m); openPanel('learn'); } }, tile(ico(PI[m.loc])), h('span', {}, h('b', {}, m.en), h('small', {}, m.vi)), h('em', { style: 'display:grid;justify-items:end;gap:3px' }, h('span', { class: 'pill ' + m.lv }, m.lv), G.done[m.n] ? starRow(G.done[m.n]) : m.id)))), ...(R_.length > F_.max ? [h('li', { style: 'text-align:center' }, h('button', { type: 'button', style: 'display:block;text-align:center;font-weight:800', onclick: () => { F_.max += 100; paintMap(); } }, `Xem thêm (còn ${R_.length - F_.max})`))] : []));
}
function paintWords() {
  const p = $('p-words'), E_ = Object.entries(G.words).filter(([w]) => GLOSS.has(w)), by = { weak: [], practice: [], mastered: [], new: [] }; for (const [w, x] of E_) by[wKind(x)].push([w, x]); const due = dueWords([]).length, ok = E_.reduce((a, [, x]) => a + x.ok, 0), all = E_.reduce((a, [, x]) => a + x.ok + x.bad, 0);
  const sec = (t, L_) => L_.length ? h('div', {}, h('h2', { style: 'margin:14px 0 2px' }, `${t} (${L_.length})`), h('table', { class: 'vt', style: 'margin-top:0' }, h('tbody', {}, L_.slice(0, 80).map(([w, x]) => h('tr', {}, h('td', {}, w), h('td', {}, mean(w), h('small', { style: 'display:block;color:var(--mute);font-size:13px' }, `${x.ok} đúng, ${x.bad} sai` + (x.s >= 0 && x.s < 4 ? x.due <= G.n ? ' · đến hạn ôn' : ` · ôn sau ${x.due - G.n} nhiệm vụ` : ''))), h('td', {}, spk(w))))))) : null;
  p.replaceChildren(...[h('div', { class: 'grid2', style: 'margin-top:0' }, [['Từ đã học', E_.length], ['Đang luyện', by.practice.length + by.new.length], ['Hay quên', by.weak.length], ['Đã thuộc', by.mastered.length], ['Độ chính xác', all ? Math.round(ok / all * 100) + '%' : '–'], ['Lần nhớ đúng', ok]].map(([t, v]) => h('div', { class: 'box' }, h('b', {}, String(v)), t))), h('p', { class: 'note' }, E_.length ? due ? `${due} từ đến hạn ôn. Chúng sẽ xuất hiện trong chặng Từ vựng của nhiệm vụ tới.` : 'Mỗi từ quay lại sau 2, 5, 10 rồi 20 nhiệm vụ. Trả lời sai thì quay lại sớm hơn.' : 'Chưa có từ nào. Hoàn thành nhiệm vụ đầu tiên để bắt đầu kho từ của bạn.'), sec('Hay quên', by.weak), sec('Đang luyện', [...by.practice, ...by.new]), sec('Đã thuộc', by.mastered)].filter(Boolean));
}
function paintProg() {
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  $('p-prog').replaceChildren(h('h2', { class: 'hdr' }, ico('chart-line-up'), `${doneN()} trên 1.000 nhiệm vụ`), h('div', { class: 'bar' }, h('i', { style: `width:${doneN() / 10}%` })), h('div', { class: 'grid2' }, [['Tổng XP', G.xp], ['Sao', `${starsAll()}/3000`], ['Ngày liên tiếp', streak()], ['Nói đúng', G.spk[1] ? pct(G.spk) + '%' : '–'], ['Trả lời đúng', G.ans[1] ? pct(G.ans) + '%' : '–'], ['Ngày đã học', G.days.length]].map(([t, v]) => h('div', { class: 'box' }, h('b', {}, String(v)), t))),
    h('h2', { class: 'hdr', style: 'margin-top:16px' }, ico('graduation-cap'), 'Theo cấp độ'), ...LV.map((l, i) => { const n = MIS.slice(i * 200, i * 200 + 200).filter(m => G.done[m.n]).length; return h('div', { class: 'lv' }, h('span', { class: 'pill ' + l }, l), h('div', { class: 'bar' }, h('i', { style: `width:${n / 2}%` })), h('span', {}, `${n}/200`)); }),
    h('h2', { class: 'hdr', style: 'margin-top:16px' }, ico('trophy'), `Thành tích (${Object.keys(G.ach).length}/${ACH.length})`), h('div', { class: 'ach' }, ACH.map(([k, n, d], i) => h('div', { class: G.ach[k] ? 'got' : '' }, tile(ico(ACI[i])), h('span', {}, h('b', {}, n), d)))), h('p', { class: 'note', style: 'margin-top:14px' }, 'Độ chính xác khi nói là tỉ lệ từ mà máy nghe ra đúng, không phải điểm phát âm từng âm.'),
    h('h2', { class: 'hdr', style: 'margin-top:16px' }, ico('shield-check'), 'Kiểm duyệt nội dung'), h('p', { class: 'note' }, `${AUDIT.checked} trên 1.000 nhiệm vụ đạt đủ 7 tiêu chí.`), h('ul', { class: 'todo', style: 'margin-top:0' }, CHECKS.map(c => h('li', { class: 'd' }, h('i', { style: 'color:var(--ok)' }, ico('check-circle')), c[0]))));
}
let panel = 'learn';
function openPanel(p) { panel = p; for (const b of $('nav').children) b.setAttribute('aria-selected', b.dataset.p === p); for (const k of ['learn', 'map', 'words', 'prog', 'free']) $('p-' + k).hidden = k !== p; ({ map: paintMap, words: paintWords, prog: paintProg, free: drawRows, learn: () => { } })[p](); document.querySelector('.panel').scrollTop = 0; }
$('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openPanel(b.dataset.p); });
function paintAll() { paintTop(); if (panel !== 'learn' && panel !== 'free') openPanel(panel); }
function initIcons() { for (const e of document.querySelectorAll('[data-i]')) e.prepend(ico(e.dataset.i)); const u = n => `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path opacity=".25" d="' + ICONS.P[n][0] + '"/><path d="' + ICONS.P[n][1] + '"/></svg>')}")`; const st = document.documentElement.style; st.setProperty('--i-ok', u('check-circle')); st.setProperty('--i-no', u('warning-circle')); st.setProperty('--i-bell', u('bell')); }
function initLearn() {
  initIcons();
  makeDD($('fLv'), 'Cấp độ'); makeDD($('fLoc'), 'Địa điểm'); $('fLv').setOptions([{ v: '*', label: 'Mọi cấp độ', icon: 'chart-line-up' }, ...['A1', 'A2', 'B1', 'B2', 'C1'].map((l, i) => ({ v: l, label: `Cấp ${l}`, icon: ['plant', 'flower-tulip', 'tree', 'mountains', 'crown'][i], n: 200 }))]); $('fLoc').setOptions([{ v: '*', label: 'Mọi địa điểm', icon: 'map-pin' }, ...Object.entries(PLACES).map(([k, v]) => ({ v: k, label: v[0], icon: PI[k], n: MIS.filter(m => m.loc === k).length }))]); for (const i of ['fLv', 'fLoc', 'fQ']) $(i).addEventListener('input', () => { F_.max = 60; paintMap(); });
  for (const m of MIS) for (const s of [m.en, ...m.talk]) for (const w of words_(s)) LEX.add(w); for (const a of ACTS) { for (const w of words_(a.en)) LEX.add(w); VERBS.add(a.en.split(' ')[0].toLowerCase()); } for (const [w, g] of GLOSS) { for (const x of words_(w)) LEX.add(x); if (g.cat === 'verb') VERBS.add(w.split(' ')[0]); } for (const k in ITEM_TYPES) for (const a of ITEM_TYPES[k][1]) for (const w of words_(a)) LEX.add(w); for (const c of Object.keys(COSTUMES)) LEX.add(c); for (const w of CANON.join(' ').split(' ')) LEX.add(w); for (const r of [...LESSONS.body, ...LESSONS.situ]) for (const w of words_(r[1])) LEX.add(w); for (const r of LESSONS.pv) for (const w of words_(r[0] + ' ' + r[2])) LEX.add(w); for (const w of ['nha', 'den', 'mat', 'tai', 'ba', 'em', 'co', 'do', 'chi']) LEX.delete(w); LEX.add('do'); LEX.add('mat');
  paintTop(); paintMic(); const m = nextMission(); startMission(m, m.n === G.cur && G.stage > 0 && G.stage < 6 ? G.stage : 0);
}

/* ---------- loop ---------- */
let prevT = now();
function loop(tm) { const t = tm / 1000, dt = Math.min(.05, (tm - prevT) / 1000); prevT = tm; if (cv.width) render(t, dt); requestAnimationFrame(loop); }
fresh(); refresh(); initLearn(); drawRows(); paintQuestBar(); requestAnimationFrame(loop);
window.__h = { SK, norm, submit, busy: () => busy, understand, split, get, S: () => S, ben: () => ben, rowsOf, can, ACTS, MV, SCENES, actLine, act: () => act, MIS, GLOSS, L, G: () => G, langCheck, compare, wrongs, startMission, paintStage, finish, missionMatch, SCENES, PLACES, unclear, goalLine, openPanel, dueWords, nextStage, wordState, unsafe, AUDIT, checkMission, ACT_CATS, propIcon, LESSONS, QALL };
}
