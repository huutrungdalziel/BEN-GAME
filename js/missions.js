/* The word list and the 1000 missions. A mission: level|place|English|Vietnamese|steps|vocabulary|dialogue; its number is its line, so keep the order. Every line must pass checkMission() in index.html. Then the 1000 free-play activities. */
const GLOSS_DATA = `
verb:open=mở;close=đóng;pick up=nhặt lên;pick=hái, chọn;pour=rót, đổ;turn on=bật;turn off=tắt;turn down=vặn nhỏ, từ chối;eat=ăn;drink=uống;crack=đập vỡ;wash=rửa, giặt;cut=cắt;taste=nếm;add=thêm;put on=mặc, đeo, mang, thoa;put up=dựng lên;put=đặt, bỏ, để, cho, cất, cắm;boil=đun sôi, luộc;clean=lau dọn;give=đưa, cho;smell=ngửi;sit=ngồi;read=đọc;water=tưới, nước;sweep=quét;find=tìm;look for=tìm kiếm;look at=nhìn vào;look up=tra cứu;look after=chăm sóc;look=nhìn;play=chơi;wake up=thức dậy;wake=đánh thức;make the bed=dọn giường;go to sleep=đi ngủ;fold=gấp;hug=ôm;brush=chải, đánh;take a shower=tắm vòi sen;take out=lấy ra, mang ra;take off=cởi ra;comb=chải tóc;dry=lau khô, khô;use=dùng;lock=khóa;call off=hủy bỏ;call=gọi;plant=trồng, cây;raise=giơ lên;listen=lắng nghe;write down=ghi lại;write=viết;draw=vẽ;count=đếm;stand up=đứng lên;stand=đứng;push=đẩy;pull out=nhổ ra;pull up=kéo lên;buy=mua;weigh=cân;carry=mang, xách;try on=mặc thử;try=thử;hold=cầm, giữ;wait for=chờ;wait=chờ đợi;get on=lên xe;get off=xuống xe;wave=vẫy tay;feed=cho ăn;walk=đi bộ, dắt;fly=bay, thả;run=chạy;ride=cưỡi, đi xe;kick=đá;jump=nhảy;swim=bơi;build=xây, đắp;take a photo=chụp ảnh;bite into=cắn vào;board=lên tàu/máy bay;pack=xếp đồ;show=cho xem, xuất trình;swing=vung, đu;climb=leo;throw away=vứt đi;throw=ném;chase=đuổi theo;follow=đi theo;crawl=bò;collect=nhặt, thu thập;watch=xem, ngắm, trông;lie down=nằm xuống;lie=nằm;row=chèo thuyền;light=thắp, đèn;pitch=dựng (lều);hop=nhảy lò cò;waddle=đi lạch bạch;peel=gọt vỏ, bóc vỏ;bake=nướng (lò);make=làm;chop=băm, chặt;slice=thái lát, lát;toss=trộn, tung;squeeze=vắt;fry=chiên, rang;dance=nhảy múa;strum=gảy đàn;smile=mỉm cười;laugh=cười;cover=che, phủ;blow out=thổi tắt;blow up=thổi phồng;blow=thổi;answer=trả lời;set the alarm=đặt báo thức;set the table=bày bàn ăn;match=ghép đôi, hợp;iron=ủi đồ;paint=sơn, vẽ;scrub=cọ rửa;sharpen=gọt nhọn;erase=tẩy xóa;learn=học;pay=trả tiền;wear=đội, mặc;whisk=đánh (trứng);grate=bào;mash=nghiền;flip=lật;spread=phết, trải;season=nêm nếm;preheat=làm nóng trước;knead=nhào bột;brew=pha (cà phê);load=chất vào;tie=buộc, cà vạt;dust=phủi bụi;change=thay, tiền thối;hang up=treo lên, cúp máy;hang=treo;vacuum=hút bụi;rearrange=sắp xếp lại;stack=xếp chồng;replace=thay thế;crunch=nhai rôm rốp;knit=đan len;organize=sắp xếp, tổ chức;fluff=vỗ phồng;charge=sạc, tính tiền;sort=phân loại;polish=đánh bóng;unpack=dỡ đồ;unclog=thông tắc;fix=sửa;style=tạo kiểu;knock on=gõ vào;pump up=bơm lên;sow=gieo;rake=cào;mow=cắt cỏ;trim=tỉa;spray=xịt;dig up=đào lên;dig=đào;relax=thư giãn;catch=bắt, đón;take notes=ghi chép;solve=giải;ask for=xin, yêu cầu;ask=hỏi;borrow=mượn;whisper=thì thầm;check=kiểm tra;memorize=học thuộc;line up=xếp hàng;measure=đo;compare=so sánh;wait in line=xếp hàng chờ;choose=chọn;order=gọi món;return=trả lại;sew=may, khâu;cross=băng qua;hold on to=bám chặt vào;hail=vẫy gọi;stop=dừng lại, trạm;leave a tip=để tiền boa;dip=chấm;wipe=lau;slurp=húp;print=in;exchange=đổi;roll up=xắn lên;roll=lăn, kéo;fasten=cài, thắt;say goodbye=tạm biệt;get lost=bị lạc;take the subway=đi tàu điện ngầm;jog=chạy bộ;skate=trượt;slide=trượt, cầu trượt;skip=nhảy, bỏ qua;talk to=nói chuyện với;talk=nói chuyện;gather=thu gom;hike=đi bộ leo núi;examine=xem xét kỹ;surf=lướt sóng;set up=dựng, thiết lập;bury=chôn, vùi;paddle=chèo;snorkel=lặn ống thở;rub=xoa, chà;ski=trượt tuyết;slip=trượt chân;wrap=gói, quấn;warm=làm ấm, ấm;shovel=xúc;explore=khám phá;roast=nướng, quay;tell=kể, nói;fill in=điền vào;fill=đổ đầy;put out=dập tắt;mix=trộn;bring in=mang vào;bring=mang đến;leave=rời đi, để lại;heat=làm nóng;move out=chuyển đi;move=di chuyển;hide=giấu, trốn;arrive=đến nơi;forget=quên;rinse=xả sạch;sign for=ký nhận;touch=chạm;invite=mời;finish=hoàn thành;press=nhấn;share=chia sẻ;book=đặt chỗ, sách;pass=chuyền, đưa;offer=đề nghị, mời, nhường;help=giúp;rest=nghỉ ngơi;teach=dạy;start=bắt đầu;rent=thuê;shake=lắc, giũ;zip up=kéo khóa lên;shout=hét;bend down=cúi xuống;drive=lái xe;cook=nấu ăn, đầu bếp;sing=hát;say hello=chào;go upstairs=lên lầu;go downstairs=xuống nhà;get dressed=mặc quần áo;perform=biểu diễn;surprise=làm bất ngờ;prepare=chuẩn bị;burn=cháy;restart=khởi động lại;figure out=tìm ra, hiểu ra;spill=làm đổ;pretend=giả vờ;untangle=gỡ rối;donate=quyên góp;worry=lo lắng;go off=reo (chuông);describe=mô tả;leak=rò rỉ, dột;save=cứu, tiết kiệm;run out of=hết;test=thử, kiểm tra;separate=tách riêng;repair=sửa chữa;grow=trồng, lớn lên;guide=hướng dẫn;explain=giải thích;summarize=tóm tắt;correct=sửa cho đúng;persuade=thuyết phục;divide=chia;hand out=phát ra;hand=đưa, bàn tay;apologize=xin lỗi;avoid=tránh;decide=quyết định;meet=gặp;fit=vừa vặn;force=ép, cố;shorten=cắt ngắn;miss=lỡ, nhớ;split=chia ra;recommend=gợi ý, đề xuất;make a reservation=đặt bàn trước;reschedule=dời lịch;stay calm=giữ bình tĩnh;cheer up=làm vui lên;delay=trì hoãn;report=báo cáo;swap=đổi chỗ;keep an eye on=trông chừng;challenge=thách đấu;trade=trao đổi;guess=đoán;back away=lùi lại;identify=nhận ra, xác định;rescue=giải cứu;protect=bảo vệ;travel=đi lại, du lịch;turn back=quay lại;twist=trẹo, xoắn;support=nâng đỡ, ủng hộ;breathe=thở;reach=chạm tới, đến;copy=chép lại;work out=tìm ra cách;inform=thông báo;attract=thu hút;record=ghi lại;give directions=chỉ đường;introduce=giới thiệu;lend=cho mượn;make an appointment=đặt lịch hẹn;assemble=lắp ráp;remember=nhớ;imagine=tưởng tượng;distract=làm phân tâm;enjoy=tận hưởng, thích;land=hạ cánh;chew=nhai;drop=làm rơi;meditate=thiền;imitate=bắt chước;freeze=đứng yên, đóng băng;melt=tan chảy;complain=phàn nàn;insist on=khăng khăng;compliment=khen ngợi;mention=nhắc đến;talk your friend into=thuyết phục bạn làm;bargain=trả giá;hint=gợi ý khéo;reassure=trấn an;go out of her way=hết lòng giúp;admit=thừa nhận;negotiate=thương lượng;convince=thuyết phục cho tin;strike up=bắt chuyện, kết bạn;upgrade=nâng hạng;comfort=an ủi;break your journey=ngắt chuyến đi;point out=chỉ ra;break the news=báo tin (xấu);break the ice=phá vỡ sự ngại ngùng;break it to=báo tin cho;decline=từ chối lịch sự;argue=lập luận, tranh cãi;disagree=không đồng ý;make up an excuse=bịa lý do;hold up=giơ lên, làm chậm trễ;give up=từ bỏ, nhường;mediate=hòa giải;catch up with=hàn huyên với;cancel=hủy;congratulate=chúc mừng;own up to=nhận lỗi;express=bày tỏ;remind=nhắc nhở;settle=dàn xếp, giải quyết;give away=tiết lộ, cho đi;adopt=nhận nuôi;propose=đề xuất;fail=trượt, thất bại;improvise=ứng biến;host=tổ chức, dẫn chương trình;suggest=gợi ý;weigh up=cân nhắc;reflect on=suy ngẫm về;rehearse=tập dượt;get rid of=vứt bỏ, tống khứ;practice=luyện tập;welcome=chào đón;steer the conversation=lái câu chuyện;resist=cưỡng lại;bump into=va phải;defend=bênh vực;estimate=ước chừng;invent=bịa ra, phát minh;debate=tranh luận;interview=phỏng vấn;warn=cảnh báo;motivate=truyền động lực;haggle over=mặc cả;ration=chia khẩu phần;survive=sống sót;speculate=phỏng đoán;translate=dịch;narrate=thuyết minh;break down=hỏng (xe);discuss=bàn luận;thank=cảm ơn;refuse=từ chối, không chịu;reminisce=hồi tưởng;volunteer=tình nguyện;clarify=làm rõ;calm down=trấn an;emigrate=di cư;make the most of=tận dụng tối đa;predict=dự đoán;nominate=đề cử;justify=biện minh;question=đặt câu hỏi, câu hỏi;chair=điều hành, cái ghế;act out=diễn lại;entertain=giải trí;accept=chấp nhận;look on the bright side=nhìn vào mặt tích cực;laugh off=cười xòa cho qua;come up with=nghĩ ra;confide in=tâm sự với;regret=hối tiếc;stare at=nhìn chằm chằm;keep=giữ, tiếp tục;bandage=băng bó, băng gạc;take a deep breath=hít thở sâu;take=lấy, uống, đi;set=đặt;pet=vuốt ve;go outside=đi ra ngoài;hit=đụng, đánh;send=gửi;plan=lên kế hoạch;work=làm việc, hoạt động;go=đi;feel=cảm thấy;have a picnic=đi dã ngoại;extend=gia hạn, kéo dài;decorate=trang trí;step over=bước qua;point to=chỉ vào;stay together=ở cạnh nhau;make up=sáng tác, bịa ra
food:egg=trứng;milk=sữa;bread=bánh mì;soup=súp;salt=muối;banana=chuối;coffee=cà phê;apple=táo;tomato=cà chua;rice=gạo, cơm;orange=quả cam;potato=khoai tây;ice cream=kem;pizza=bánh pizza;burger=bánh burger;medicine=thuốc;mushroom=nấm;coconut water=nước dừa;cake=bánh ngọt;sandwich=bánh mì kẹp;onion=hành tây;salad=xà lách trộn;lemon=chanh;cheese=phô mai;noodles=mì;pancake=bánh kếp;butter=bơ;recipe=công thức nấu ăn;pepper=tiêu;dinner=bữa tối;leftovers=đồ ăn thừa;dough=bột nhào;cereal=ngũ cốc;popcorn=bắp rang;breakfast=bữa sáng;strawberry=dâu tây;carrot=cà rốt;pho=phở;fries=khoai tây chiên;tea=trà;flour=bột mì;toast=nâng ly, bánh mì nướng;yogurt=sữa chua;grape=nho;dessert=món tráng miệng;chicken=thịt gà;main course=món chính;meal=bữa ăn;chocolate=sô-cô-la;sausage=xúc xích;marshmallow=kẹo dẻo;berry=quả mọng;ingredient=nguyên liệu;juice=nước ép;cookie=bánh quy;cream=kem tươi;watermelon=dưa hấu;peanut=đậu phộng;sugar=đường;meat=thịt;lettuce=rau xà lách;nuts=các loại hạt;dairy=sản phẩm từ sữa;dish=món ăn, cái đĩa;food=thức ăn;spicy=cay;fruit=trái cây;lunch=bữa trưa
object:refrigerator=tủ lạnh;fridge=tủ lạnh (nói tắt);cup=cái cốc;stove=bếp;spoon=cái muỗng;table=cái bàn;window=cửa sổ;sofa=ghế sofa;TV=TV (ti vi);floor=sàn nhà;ball=quả bóng;key=chìa khóa;box=cái hộp;clock=đồng hồ;fan=quạt, người hâm mộ;bed=giường;lamp=đèn bàn;curtain=rèm cửa;pillow=cái gối;wardrobe=tủ quần áo;mirror=gương;towel=khăn tắm;soap=xà phòng;door=cửa;trash=rác;letter=lá thư;desk=bàn học;circle=vòng tròn;cart=xe đẩy hàng;bag=cái túi;bench=băng ghế;kite=con diều;bike=xe đạp;sandcastle=lâu đài cát;boat=con thuyền;menu=thực đơn;chopsticks=đôi đũa;glass=cái ly;wheelchair=xe lăn;passport=hộ chiếu;suitcase=vali;ticket=vé;telescope=kính thiên văn;seashell=vỏ sò;sunscreen=kem chống nắng;snowball=quả bóng tuyết;snowman=người tuyết;sled=xe trượt tuyết;campfire=lửa trại;tent=cái lều;map=bản đồ;flashlight=đèn pin;dishes=chén bát;chess=cờ vua;guitar=đàn ghi-ta;candle=nến;gift=món quà;present=món quà;phone=điện thoại;selfie=ảnh tự chụp;blanket=cái chăn;alarm clock=đồng hồ báo thức;nail=móng tay, cái đinh;toilet=bồn cầu;bathtub=bồn tắm;pencil=bút chì;notebook=quyển vở;calculator=máy tính bỏ túi;triangle=hình tam giác;chalkboard=bảng phấn;cash=tiền mặt;money=tiền;oven=lò nướng;dishwasher=máy rửa chén;plate=cái đĩa;light bulb=bóng đèn;picture=bức tranh, ảnh;vase=bình hoa;furniture=đồ đạc;jigsaw puzzle=trò xếp hình;card=thẻ, lá bài;battery=pin;headphones=tai nghe;bookshelf=kệ sách;washing machine=máy giặt;sink=bồn rửa;bubble bath=bồn tắm bong bóng;faucet=vòi nước;gel=keo vuốt tóc;laundry=đồ giặt;doorbell=chuông cửa;fence=hàng rào;tire=lốp xe;seed=hạt giống;hammock=cái võng;dictionary=từ điển;ruler=thước kẻ;price tag=nhãn giá;price=giá cả;receipt=hóa đơn;groceries=hàng tạp hóa;elevator=thang máy;coin=đồng xu;birthday card=thiệp sinh nhật;button=cái nút, nút áo;handrail=tay vịn;newspaper=tờ báo;bill=hóa đơn tính tiền;napkin=khăn giấy;tray=cái khay;flu shot=mũi tiêm phòng cúm;ice pack=túi chườm đá;boarding pass=thẻ lên máy bay;luggage=hành lý;overhead bin=ngăn hành lý trên đầu;seat belt=dây an toàn;seat=chỗ ngồi;postcard=bưu thiếp;stick=cành cây, que;umbrella=cái ô;firewood=củi;zip line=dây trượt;kayak=thuyền kayak;fossil=hóa thạch;pyramid=kim tự tháp;cable car=cáp treo;scarf=khăn quàng;rope=dây thừng;treasure=kho báu;jeep=xe jeep;bottle=cái chai;bug spray=thuốc chống côn trùng;sleeping bag=túi ngủ;backpack=ba lô;counter=quầy, mặt bếp;timer=đồng hồ hẹn giờ;toy=đồ chơi;remote control=điều khiển từ xa;remote=điều khiển từ xa;bowl=cái bát;message=lời nhắn;carpet=tấm thảm;toothbrush=bàn chải đánh răng;drawer=ngăn kéo;sheet=ga giường, tờ;tap=vòi nước;cabinet=tủ thuốc;label=nhãn;package=gói hàng;parcel=bưu kiện;basket=cái giỏ;bird feeder=máng ăn cho chim;projector=máy chiếu;pen=cây bút;paper bag=túi giấy;escalator=thang cuốn;perfume=nước hoa;timetable=lịch chạy xe;form=mẫu đơn;scale=cái cân;scanner=máy quét;litter=rác xả bừa;bin=thùng rác;sign=biển báo;surfboard=ván lướt sóng;necklace=dây chuyền;helmet=mũ bảo hiểm;torch=đèn pin;binoculars=ống nhòm;heater=máy sưởi;apron=tạp dề;puzzle=mảnh ghép;balloon=bóng bay;jar=cái lọ;list=danh sách;closet=tủ quần áo;diary=nhật ký;bucket=cái xô;shampoo=dầu gội;scarecrow=bù nhìn;compost=phân hữu cơ;worksheet=phiếu bài tập;plastic=nhựa;discount=giảm giá;wallet=cái ví;fountain=đài phun nước;zipper=khóa kéo;pole=cây cột;flag=lá cờ;wheel=bánh xe;magnifying glass=kính lúp;plaster=băng cá nhân;instructions=hướng dẫn;ladder=cái thang;fire alarm=chuông báo cháy;paper plane=máy bay giấy;first aid=sơ cứu;signal=tín hiệu;housework=việc nhà;voicemail=lời nhắn thoại;musical instrument=nhạc cụ;petition=đơn kiến nghị;budget=ngân sách;needle=kim tiêm, kim;application=đơn ứng tuyển;spaceship=tàu vũ trụ;footprint=dấu chân;sandstorm=bão cát;gnome=chú lùn sân vườn;monster=quái vật;ghost=con ma;piano=đàn piano;drain=ống thoát nước;video game=trò chơi điện tử;appointment=cuộc hẹn;homework=bài tập về nhà;music=âm nhạc;train=tàu hỏa;bus=xe buýt;taxi=xe taxi;lap=đùi, vòng đua;trail=lối đi, vệt;mess=đống bừa bộn;massage chair=ghế mát-xa;poem=bài thơ;story=câu chuyện;plane=máy bay;frisbee=đĩa bay;car=xe hơi;lesson=buổi học;sit up=động tác gập bụng;haircut=kiểu tóc mới;recycling=rác tái chế;ten=mười;salsa=điệu salsa;math problem=bài toán;arm=cánh tay;line=hàng, vạch;top=đỉnh;wall=bức tường;song=bài hát;sentence=câu;article=bài báo;hour=giờ;dollar=đô la;week=tuần;savings=tiền tiết kiệm;castle=lâu đài;pine cone=quả thông;life jacket=áo phao;tunnel=đường hầm;goggles=kính bơi, kính bảo hộ;pile=đống;steps=bậc thang;drawing=bức vẽ;phone plan=gói cước điện thoại;joke=câu chuyện cười;snack=đồ ăn vặt
clothing:shirt=áo sơ mi;sock=chiếc tất;clothes=quần áo;hat=cái mũ;shoes=đôi giày;dress=chiếc váy;pajamas=đồ ngủ;glasses=kính mắt;glove=găng tay;jacket=áo khoác;high heels=giày cao gót;lab coat=áo choàng thí nghiệm;coat=áo khoác dài;boots=đôi ủng;belt=thắt lưng;T-shirt=áo thun;sleeve=tay áo;sandals=đôi dép;jeans=quần jean;suit=bộ vest;outfit=bộ trang phục;sweater=áo len;sunglasses=kính râm;pocket=túi áo, túi quần;shoelaces=dây giày;size=kích cỡ
nature:tree=cái cây;flower=bông hoa;rose=hoa hồng;leaf=chiếc lá;leaves=lá cây;sky=bầu trời;sea=biển;beach=bãi biển;star=ngôi sao;river=con sông;snow=tuyết;rock=tảng đá;cave=hang động;grass=cỏ;hedge=hàng rào cây;weed=cỏ dại;lawn=bãi cỏ;puddle=vũng nước;dandelion=bồ công anh;stone=hòn đá;lake=hồ nước;mountain=ngọn núi;coral reef=rạn san hô;sunset=hoàng hôn;sand=cát;sun=mặt trời;dinosaur bone=xương khủng long;stream=dòng suối;rain=mưa;path=con đường nhỏ;sand dune=đồi cát;echo=tiếng vọng;wind=gió;fire=lửa;hole=cái hố;storm=cơn bão;soil=đất trồng;smoke=khói;branch=cành cây;tide=thủy triều;current=dòng chảy;shade=bóng râm;sunrise=bình minh;weather=thời tiết;scenery=phong cảnh;climate change=biến đổi khí hậu;waterfall=thác nước;desert island=đảo hoang;stain=vết bẩn;garden=khu vườn;bridge=cây cầu
animal:cat=con mèo;dog=con chó;butterfly=con bướm;lion=sư tử;monkey=con khỉ;penguin=chim cánh cụt;elephant=con voi;tiger=con hổ;bird=con chim;ant=con kiến;bear=con gấu;camel=lạc đà;frog=con ếch;duck=con vịt;snake=con rắn;horse=con ngựa;ladybug=con bọ rùa;rabbit=con thỏ;parrot=con vẹt;flamingo=hồng hạc;kangaroo=chuột túi;panda=gấu trúc;gorilla=khỉ đột;crab=con cua;giraffe=hươu cao cổ;owl=con cú;scorpion=bọ cạp;bat=con dơi;leopard=con báo;zebra=ngựa vằn;hippo=hà mã;snail=ốc sên;crocodile=cá sấu;turtle=con rùa;buffalo=con trâu;herd=bầy đàn;squirrel=con sóc;dragon=con rồng;animal=con vật
people:teacher=giáo viên;driver=tài xế;waiter=người phục vụ, bồi bàn;baby=em bé;guest=khách mời;neighbor=hàng xóm;partner=bạn cùng cặp;friend=người bạn;sister=chị/em gái;brother=anh/em trai;nurse=y tá;receptionist=lễ tân;delivery man=người giao hàng;tour guide=hướng dẫn viên;patient=bệnh nhân, kiên nhẫn;dentist=nha sĩ;classmate=bạn cùng lớp;cousin=anh chị em họ;plumber=thợ ống nước;principal=hiệu trưởng;student=học sinh;stranger=người lạ;tourist=du khách;shop assistant=nhân viên cửa hàng;ranger=kiểm lâm;visitor=du khách;passenger=hành khách;landlord=chủ nhà;doctor=bác sĩ;chef=bếp trưởng;shop owner=chủ tiệm;officer=nhân viên, sĩ quan;conductor=nhân viên soát vé;professor=giáo sư;colleague=đồng nghiệp;roommate=bạn cùng phòng;parents=bố mẹ;salesman=người bán hàng;courier=người giao hàng;manager=người quản lý;employee=nhân viên;keeper=người chăm thú;swimmer=người bơi;climber=người leo núi;lifeguard=nhân viên cứu hộ;beginner=người mới bắt đầu;grandmother=bà;grandfather=ông;vegetarian=người ăn chay;toddler=trẻ mới biết đi;family=gia đình;child=đứa trẻ;children=trẻ em;clown=chú hề;president=tổng thống;cyclist=người đi xe đạp;customs officer=nhân viên hải quan;father=bố;woman=người phụ nữ;boy=cậu bé;mom=mẹ;elderly lady=bà cụ;park keeper=người quản lý công viên;captain=thuyền trưởng
place:kitchen=nhà bếp;bedroom=phòng ngủ;bathroom=phòng tắm;library=thư viện;class=lớp học;security=an ninh;gate=cổng;station=nhà ga;city=thành phố;stairs=cầu thang;park=công viên;forest=khu rừng;street=con đường;supermarket=siêu thị;checkout=quầy thu ngân;bookstore=hiệu sách;entrance=lối vào;cinema=rạp chiếu phim;food court=khu ẩm thực;fitting room=phòng thử đồ;waiting room=phòng chờ;exit=lối ra;platform=sân ga;porch=hiên nhà;clinic=phòng khám;bank=ngân hàng;museum=bảo tàng;information desk=quầy thông tin;parking lot=bãi đỗ xe;greenhouse=nhà kính;shelter=chỗ trú;cupboard=tủ bếp;old town=phố cổ;city hall=tòa thị chính;countryside=nông thôn;address=địa chỉ;road=con đường;route=tuyến đường;hospital=bệnh viện;restaurant=nhà hàng;school=trường học;shop=cửa hàng;zoo=sở thú;wedding=đám cưới;meeting=cuộc họp;picnic=buổi dã ngoại;party=bữa tiệc;location=vị trí;room=căn phòng;home=nhà;ankle=mắt cá chân;elbow=khuỷu tay;finger=ngón tay;knee=đầu gối;neck=cổ;ear=tai;eye=mắt;mouth=miệng;face=khuôn mặt;hair=tóc;teeth=răng;head=cái đầu;feet=bàn chân;chest=ngực, cái rương;wound=vết thương;blood pressure=huyết áp;temperature=nhiệt độ;pulse=mạch;name=tên
word:red=màu đỏ;blue=màu xanh dương;black=màu đen;white=màu trắng;front=phía trước;under=ở dưới;big=to, lớn;fast=nhanh;high=cao;two=hai;new=mới;funny=buồn cười;hot=nóng;cold=lạnh;dirty=bẩn;fresh=tươi mới;loud=to tiếng;dark=tối;scary=đáng sợ;heavy=nặng;yellow=màu vàng;safe=an toàn;small=nhỏ;before=trước khi;after=sau khi;while=trong khi;because=bởi vì;until=cho đến khi;when=khi;if=nếu;careful=cẩn thận;carefully=một cách cẩn thận;early=sớm;missing=bị mất;sleepy=buồn ngủ;wet=ướt;muddy=dính bùn;ripe=chín;outside=bên ngoài;inside=bên trong;twice=hai lần;first=trước tiên;cheaper=rẻ hơn;broken=bị hỏng;favorite=yêu thích;refund=hoàn tiền;expensive=đắt tiền;lighter=nhẹ hơn;next=tiếp theo;right=bên phải;without=không có;a day=một ngày;still=yên, vẫn;tired=mệt, mỏi;wooden=bằng gỗ;quiet=yên tĩnh, im lặng;poisonous=có độc;slowly=một cách chậm rãi;behind=phía sau;view=quang cảnh;freezing=lạnh cóng;near=ở gần;soft=nhẹ, mềm;straight=thẳng;corner=góc;local=địa phương;noise=tiếng ồn;both=cả hai;whether=liệu có, xem có;enough=đủ;too=quá;salty=mặn;strange=lạ;since=vì, từ khi;by hand=bằng tay;instead of=thay vì;healthy=tốt cho sức khỏe;stuck=bị kẹt;based on=dựa trên;asleep=đang ngủ;quietly=một cách nhẹ nhàng;slow=chậm;space=không gian, chỗ;away=đi vắng, xa;power=điện, sức mạnh;no longer=không còn nữa;somewhere=nơi nào đó;whatever=bất cứ điều gì;as possible=hết mức có thể;just in case=phòng khi;quickly=nhanh chóng;best=tốt nhất;foggy=mờ sương;for now=tạm thời;nobody=không ai;gently=nhẹ nhàng;rather than=thay vì;hurt=làm đau;waste=rác thải, lãng phí;rule=luật lệ;as if=như thể;absent=vắng mặt;experiment=thí nghiệm;by yourself=tự mình;mistake=lỗi sai;equation=phương trình;responsibility=trách nhiệm;similar=tương tự;reasonable=hợp lý;extra=thêm, thừa;on sale=đang giảm giá;unless=trừ khi;lost=bị lạc;out of order=bị hỏng (máy);in case=phòng khi;suitable for=phù hợp cho;colorful=nhiều màu sắc;last=cuối cùng;accident=tai nạn;tightly=chặt;suddenly=đột nhiên;allergic to=dị ứng với;politely=một cách lịch sự;polite=lịch sự;equally=đều nhau;fully booked=kín chỗ;symptom=triệu chứng;clearly=một cách rõ ràng;injured=bị thương;even though=mặc dù;sick=bị ốm;comfortable=thoải mái;final=cuối cùng;crowded=đông đúc;although=mặc dù;wrong=sai, nhầm;race=cuộc đua;even if=dù cho;again=lần nữa;except=ngoại trừ;sound=âm thanh;trapped=bị mắc kẹt;dangerous=nguy hiểm;real=có thật;worse=tệ hơn;late=muộn;weight=trọng lượng;less=ít hơn;ancient=cổ xưa;at once=ngay lập tức;patiently=một cách kiên nhẫn;wildlife=động vật hoang dã;nearest=gần nhất;larger=lớn hơn;yesterday=hôm qua;to each other=với nhau;double=gấp đôi;useful=hữu ích;already=rồi;calmly=một cách bình tĩnh;across=ngang qua;about to=sắp sửa;make sure=đảm bảo;pouring with rain=mưa như trút;beside=bên cạnh;in spite of=bất chấp;at the same time=cùng một lúc;for over an hour=hơn một tiếng;honest=thật lòng;opinion=ý kiến;tactful=khéo léo;tactfully=một cách khéo léo;sincere=chân thành;exaggerated=phóng đại;on behalf of=thay mặt cho;preference=sở thích;offend=làm phật lòng;without asking directly=không hỏi thẳng;remain=vẫn, còn lại;in detail=chi tiết;diagnosis=chẩn đoán;in simpler terms=bằng lời đơn giản hơn;routine=thông thường;operation=ca mổ;nervous=lo lắng;side effect=tác dụng phụ;aware of=biết về, nhận thức;advice=lời khuyên;by mistake=do nhầm lẫn;conversation=cuộc trò chuyện;chance=cơ hội;business class=hạng thương gia;turbulence=sự rung lắc (máy bay);step by step=từng bước một;shortly=ngay, chẳng mấy chốc;argument=cuộc tranh cãi;solid=vững chắc;reason=lý do;respectfully=một cách tôn trọng;extension=sự gia hạn;constructive feedback=góp ý xây dựng;presentation=bài thuyết trình;both sides=cả hai phía;on the verge of=sắp sửa, trên bờ vực;concept=khái niệm;comparison=sự so sánh;on speaking terms=còn nói chuyện với nhau;for ages=lâu lắm rồi;at the last minute=vào phút chót;sincerely=một cách chân thành;small talk=chuyện phiếm;quarrel=cãi vã;promotion=sự thăng chức;sympathy=sự cảm thông;awkward=ngượng ngùng;keeping it light=giữ giọng nhẹ nhàng;rude=thô lỗ;turn=lượt;embarrassing=đáng xấu hổ;plot=cốt truyện;ending=cái kết;mean it=thật lòng;fair=công bằng;driving test=bài thi lái xe;simple=đơn giản;subtly=một cách khéo léo;pros and cons=ưu và nhược điểm;speech=bài phát biểu;natural=tự nhiên;joy=niềm vui;exactly=chính xác;as though=như thể;take no for an answer=chấp nhận lời từ chối;abroad=ở nước ngoài;feel left out=cảm thấy bị bỏ rơi;touching=cảm động;mental health=sức khỏe tinh thần;situation=tình huống;helpful=hữu ích, hay giúp đỡ;gluten-free=không chứa gluten;temptation=sự cám dỗ;complaint=lời khiếu nại;practical=thiết thực;solution=giải pháp;survey=cuộc khảo sát;neutral=trung lập;holiday=ngày lễ, kỳ nghỉ;friendship=tình bạn;worth=đáng;guided tour=chuyến tham quan có hướng dẫn;hardest=khó nhất;frightened=hoảng sợ;panic=sự hoảng loạn;effect=tác động;vividly=một cách sống động;blind=khiếm thị;decision=quyết định;for centuries=hàng thế kỷ;one step at a time=từng bước một;safety=sự an toàn;precisely=một cách chính xác;in the style of=theo phong cách;documentary=phim tài liệu;disagreement=sự bất đồng;heartfelt=chân thành;short=ngắn;adventure=cuộc phiêu lưu;mission=nhiệm vụ;impression=ấn tượng;quieter=yên tĩnh hơn;concern=mối lo ngại;food waste=lãng phí thực phẩm;elderly=lớn tuổi;treatment=sự điều trị;terrified of=sợ hãi;accurately=một cách chính xác;frustration=sự bực bội;lose your temper=nổi nóng;farewell=lời chia tay;layover=thời gian chờ nối chuyến;curious=tò mò;technical terms=từ chuyên môn;award=giải thưởng;assumption=giả định;unwanted=không mong muốn;life=cuộc sống;skeptical=đa nghi;future self=bản thân tương lai;bad habit=thói quen xấu;famous=nổi tiếng;scene=cảnh;bored=buồn chán;secret=bí mật;tight budget=ngân sách eo hẹp;review=bài đánh giá;critical=có tính phê bình;enclosure=chuồng thú;hidden=bị ẩn giấu;danger=mối nguy;legend=truyền thuyết;unusual=khác thường;confidence=sự tự tin;language=ngôn ngữ;gratitude=lòng biết ơn;expect=mong đợi;date=ngày, cuộc hẹn;entire=toàn bộ;swap life stories=trao đổi chuyện đời;worst=tệ nhất;theory=giả thuyết;idea=ý tưởng;yourself=bản thân bạn;something=thứ gì đó;number=con số;news=tin tức;voice=giọng nói;part=phần;vegetables=rau củ;boring=nhàm chán;cloth=mảnh vải, khăn;photo=tấm ảnh;everyone=mọi người;closed=bị đóng;windy=có gió;bright=sáng, gắt;smooth=nhẵn;indoor=trong nhà;kind=tử tế;imaginary=tưởng tượng;imaginative=giàu trí tưởng tượng;in exchange for=để đổi lấy;first in line=xếp hàng trước;forgetful=hay quên
`;
const MISSION_DATA = `
A1|park|Jump high.|Nhảy cao lên.|jump:🌟|jump,high|
A1|zoo|Feed the ducks.|Cho vịt ăn.|feed:🦆|feed,duck|
A1|kitchen|Wash the cup.|Rửa cái cốc.|scrub:☕|wash,cup|
A1|bedroom|Wake up.|Thức dậy đi.|!wake up|wake up|
A1|restaurant|Read the menu.|Đọc thực đơn.|read:📋|read,menu|
A1|park|Run fast.|Chạy nhanh lên.|run:👟|run,fast|
A1|airport|Show your passport.|Xuất trình hộ chiếu.|show:🛂|show,passport|
A1|kitchen|Eat an apple.|Ăn một quả táo.|eat:🍎|eat,apple|
A1|market|Take two oranges.|Lấy hai quả cam.|take:🍊|take,orange|
A1|bathroom|Comb your hair.|Chải tóc đi.|!comb your hair|comb,hair|
A1|hospital|Push the wheelchair.|Đẩy xe lăn.|pushw:🦽|push,wheelchair|
A1|restaurant|Pour some orange juice.|Rót một ít nước cam.|pour:🧃|orange,juice|
A1|kitchen|Chop the onions.|Băm hành tây.|chop:🧅|chop,onion|
A1|living|Strum the guitar.|Gảy đàn ghi-ta.|strum:🎸|strum,guitar|
A1|garden|Plant a flower.|Trồng một bông hoa.|plantd:🌼|plant,flower|
A1|bedroom|Find your hat.|Tìm cái mũ của bạn.|crouch:🧢|find,hat|
A1|park|Smell the flowers.|Ngửi hoa.|sniff:🌸|smell,flower|
A1|kitchen|Squeeze the lemon.|Vắt chanh.|squeeze:🍋|squeeze,lemon|
A1|living|Play chess.|Chơi cờ vua.|sitpress:♟️|play,chess|
A1|beach|Row the boat.|Chèo thuyền.|row:🚣|row,boat|
A1|market|Buy some rice.|Mua một ít gạo.|giveit:🍚|buy,rice|
A1|park|Walk the dog.|Dắt chó đi dạo.|walkpet:🐕|walk,dog|
A1|kitchen|Make a sandwich.|Làm bánh mì kẹp.|stack:🥪|make,sandwich|
A1|camp|Read the map.|Đọc bản đồ.|read:🗺️|read,map|
A1|zoo|Feed the monkey.|Cho khỉ ăn.|feed:🐒|feed,monkey|
A1|market|Weigh the potatoes.|Cân khoai tây.|balance:🥔|weigh,potato|
A1|park|Jump rope.|Nhảy dây.|rope:➰|jump,rope|
A1|kitchen|Open the refrigerator.|Mở tủ lạnh.|!open the fridge|open,refrigerator|
A1|porch|Sweep the leaves.|Quét lá cây.|sweep:🍂|sweep,leaves|
A1|beach|Watch the waves.|Ngắm sóng biển.|watch:🌊|watch|
A1|market|Count your money.|Đếm tiền.|count:💵|count,money|
A1|park|Kick the ball.|Đá quả bóng.|kick:⚽|kick,ball|
A1|kitchen|Fry the rice.|Rang cơm.|flippan:🍚|fry,rice|
A1|bathroom|Brush your teeth.|Đánh răng đi.|!brush your teeth|brush,teeth|
A1|living|Dance salsa.|Nhảy salsa.|dance:🪇|dance,salsa|
A1|beach|Put on sunscreen.|Thoa kem chống nắng.|rubb:🧴|put on,sunscreen|
A1|park|Sit on the grass.|Ngồi trên cỏ.|watch:🌿|sit,grass|
A1|kitchen|Bake a cake.|Nướng một cái bánh.|oven:🎂|bake,cake|
A1|bathroom|Take a shower.|Đi tắm đi.|!take a shower|take a shower|
A1|desert|Ride the camel.|Cưỡi lạc đà.|rideg:🐪|ride,camel|
A1|airport|Board the plane.|Lên máy bay.|stairs:🛫|board,plane|
A1|park|Feed the birds.|Cho chim ăn.|feed:🐦|feed,bird|
A1|kitchen|Smell the coffee.|Ngửi mùi cà phê.|sniff:☕|smell,coffee|
A1|bathroom|Scrub the bathtub.|Cọ bồn tắm.|scrub:🛁|scrub,bathtub|
A1|living|Open the window.|Mở cửa sổ ra.|!open the window|open,window|
A1|mountain|Ride the sled.|Ngồi xe trượt tuyết.|drive:🛷|ride,sled|
A1|park|Hug a tree.|Ôm cái cây.|hugp:🌳|hug,tree|
A1|kitchen|Toss the salad.|Trộn xà lách.|stir:🥗|toss,salad|
A1|bathroom|Pick up the towel.|Nhặt cái khăn lên.|take:🧖|pick up,towel|
A1|bedroom|Make the bed.|Dọn giường đi.|!make the bed|make the bed|
A1|porch|Look at the sky.|Nhìn lên bầu trời.|lookup:☁️|look at,sky|
A1|park|Throw a frisbee.|Ném đĩa bay.|toss:🥏|throw,frisbee|
A1|kitchen|Clean the table.|Lau cái bàn.|!clean the table|clean,table|
A1|living|Open your birthday gifts.|Mở quà sinh nhật.|openg:🎁|open,gift|
A1|bedroom|Hug the pillow.|Ôm cái gối.|hugp:🧸|hug,pillow|
A1|school|Write your name.|Viết tên của bạn.|write:✏️|write,name|
A1|bathroom|Close the bathroom door.|Đóng cửa phòng tắm.|press:🚪|close,bathroom|
A1|kitchen|Toast the bread.|Nướng bánh mì.|press:🍞|toast,bread|
A1|forest|Listen to the birds.|Nghe chim hót.|listen:🐦|listen,bird|
A1|park|Fly a kite.|Thả diều.|kite:🪁|fly,kite|
A1|bedroom|Iron your shirt.|Ủi áo sơ mi.|iron:👔|iron,shirt|
A1|living|Blow out the candles.|Thổi nến.|blow:🎂|blow out,candle|
A1|kitchen|Peel a banana.|Bóc vỏ chuối.|peel:🍌|peel,banana|
A1|forest|Look through the telescope.|Nhìn qua kính thiên văn.|look:🔭|look,telescope|
A1|camp|Pitch the tent.|Dựng lều.|hammer:⛺|pitch,tent|
A1|porch|Take out the trash.|Đổ rác đi.|!take out the trash|take out,trash|
A1|living|Turn off the TV.|Tắt TV đi.|!turn off the tv|turn off,TV|
A1|kitchen|Give me a banana.|Đưa cho tôi một quả chuối.|giveit:🍌|give,banana|
A1|airport|Pack your suitcase.|Xếp hành lý vào vali.|plantd:🧳|pack,suitcase|
A1|clothes|Hold the bag.|Cầm cái túi.|show:👜|hold,bag|
A1|zoo|Look at the lion.|Nhìn con sư tử.|look:🦁|look at,lion|
A1|school|Count to ten.|Đếm đến mười.|count:🔟|count,ten|
A1|kitchen|Pour some water.|Rót một ít nước.|!pour some water|pour,water|
A1|market|Pay with cash.|Trả bằng tiền mặt.|giveit:💵|pay,cash|
A1|clothes|Buy a red dress.|Mua một chiếc váy đỏ.|giveit:👗|buy,dress|
A1|zoo|Hop like a frog.|Nhảy như ếch.|froghop:🐸|hop,frog|
A1|living|Sweep the floor.|Quét sàn nhà.|!sweep the floor|sweep,floor|
A1|kitchen|Drink some milk.|Uống một ít sữa.|drink:🥛|drink,milk|
A1|bathroom|Clean the toilet.|Cọ bồn cầu.|scrub:🚽|clean,toilet|
A1|mountain|Build a snowman.|Đắp người tuyết.|dig:⛄|build,snowman|
A1|zoo|Look at the snake.|Nhìn con rắn.|look:🐍|look at,snake|
A1|living|Open the curtains.|Mở rèm ra.|!open the curtains|open,curtain|
A1|garden|Water the flowers.|Tưới hoa.|pour:🌷|water,flower|
A1|bedroom|Turn on the lamp.|Bật đèn bàn lên.|!turn on the lamp|turn on,lamp|
A1|station|Ride the train.|Đi tàu hỏa.|drive:🚂|ride,train|
A1|kitchen|Slice the tomatoes.|Thái cà chua.|chop:🍅|slice,tomato|
A1|living|Pick up the ball.|Nhặt quả bóng lên.|take:🔴|pick up,ball|
A1|beach|Collect seashells.|Nhặt vỏ sò.|plantd:🐚|collect,seashell|
A1|bedroom|Fold the blanket.|Gấp chăn.|fold:🛌|fold,blanket|
A1|cave|Wave the castle flag.|Vẫy lá cờ lâu đài.|kite:🚩|castle,flag|
A1|garden|Smell the rose.|Ngửi hoa hồng.|sniff:🌹|smell,rose|
A1|living|Find your keys.|Tìm chìa khóa của bạn.|crouch:🔑|find,key|
A1|bathroom|Paint your nails.|Sơn móng tay.|nails:💅|paint,nail|
A1|bedroom|Put on your shirt.|Mặc áo sơ mi vào.|!put on your shirt|put on,shirt|
A1|school|Draw a triangle.|Vẽ hình tam giác.|paintw:🔺|draw,triangle|
A1|hospital|Take your temperature.|Đo nhiệt độ.|lips:🌡️|temperature|
A1|living|Cover your eyes.|Che mắt lại.|covere:🙈|cover,eye|
A1|bathroom|Wash your face.|Rửa mặt đi.|!wash your face|wash,face|
A1|forest|Follow the ants.|Đi theo đàn kiến.|crouch:🐜|follow,ant|
A1|cave|Pick up a smooth stone.|Nhặt một hòn đá nhẵn.|take:🪨|pick up,smooth|
A1|school|Erase the mistake.|Tẩy lỗi sai.|scrub:🧽|erase,mistake|
A1|living|Sit on the sofa.|Ngồi lên ghế sofa.|!sit on the sofa|sit,sofa|
A1|zoo|Ride the horse.|Cưỡi ngựa.|rideg:🐎|ride,horse|
A1|kitchen|Turn on the stove.|Bật bếp lên.|press:🔥|turn on,stove|
A1|desert|Drink coconut water.|Uống nước dừa.|drink:🥥|drink,coconut water|
A1|school|Raise your hand.|Giơ tay lên.|!raise your hand|raise,hand|
A1|living|Water the plant.|Tưới cây.|!water the plants|water,plant|
A1|zoo|Wave at the elephant.|Vẫy tay chào con voi.|wave:🐘|wave,elephant|
A1|kitchen|Crack an egg.|Đập một quả trứng.|!crack an egg|crack,egg|
A1|garden|Look at the butterfly.|Nhìn con bướm.|lookup:🦋|look at,butterfly|
A1|school|Close your book.|Đóng sách lại.|press:📕|close,book|
A1|restaurant|Eat with chopsticks.|Ăn bằng đũa.|eat:🥢|eat,chopsticks|
A1|living|Smile from ear to ear.|Cười toe toét.|proud:😁|smile,ear|
A1|kitchen|Add some salt.|Thêm một ít muối.|!add some salt|add,salt|
A1|garden|Pick a tomato.|Hái một quả cà chua.|pick:🍅|pick,tomato|
A1|school|Open your notebook.|Mở vở ra.|read:📒|open,notebook|
A1|market|Carry the bag.|Xách cái túi.|carry:🛍️|carry,bag|
A1|living|Laugh out loud.|Cười thật to.|laugh:😂|laugh,loud|
A1|restaurant|Call the waiter.|Gọi bồi bàn.|raise:🛎️|call,waiter|
A1|mountain|Throw a snowball.|Ném bóng tuyết.|toss:⚪|throw,snowball|
A1|school|Clean the chalkboard.|Lau bảng.|wipeh:🧽|clean,chalkboard|
A1|hospital|Take your medicine.|Uống thuốc.|drink:💊|take,medicine|
A1|living|Open the box.|Mở cái hộp ra.|openg:📦|open,box|
A1|restaurant|Bite into a burger.|Cắn một miếng burger.|eat:🍔|bite into,burger|
A1|porch|Lock the front door.|Khóa cửa trước.|!lock the door|lock,door|
A1|school|Sharpen your pencil.|Gọt bút chì.|screw:✏️|sharpen,pencil|
A1|kitchen|Wash the dishes.|Rửa bát đĩa.|scrub:🍽️|wash,dishes|
A1|living|Take a selfie.|Chụp ảnh tự sướng.|selfie:🤳|selfie|
A1|camp|Light the campfire.|Nhóm lửa trại.|crouch:🔥|campfire|
A1|clothes|Try on the blue hat.|Thử cái mũ xanh dương.|wear:🧢|try on,hat|
A1|school|Use a calculator.|Dùng máy tính bỏ túi.|type:🧮|use,calculator|
A1|park|Swing on the swing.|Chơi xích đu.|hangsw:🛝|swing|
A1|bedroom|Go to sleep.|Đi ngủ đi.|!go to sleep|go to sleep|
A1|living|Play with the cat.|Chơi với con mèo.|pet:🐈|play,cat|
A1|busstop|Wait for the bus.|Chờ xe buýt.|bored:🚌|wait for,bus|
A1|school|Open your book.|Mở sách ra.|read:📖|open,book|
A1|market|Push the cart.|Đẩy xe hàng.|pushw:🛒|push,cart|
A1|bedroom|Put on your socks.|Mang tất vào.|tie:🧦|put on,sock|
A1|camp|Turn on the flashlight.|Bật đèn pin.|aimh:🔦|turn on,flashlight|
A1|living|Read a book.|Đọc một quyển sách.|read:📖|read,book|
A1|school|Draw a big circle.|Vẽ một vòng tròn to.|paintw:⭕|draw,circle|
A1|market|Push the shopping cart.|Đẩy xe mua hàng.|pushw:🛒|push,shop|
A1|bedroom|Open the wardrobe.|Mở tủ quần áo.|pull:🚪|open,wardrobe|
A1|zoo|Walk like a penguin.|Đi như chim cánh cụt.|waddle:🐧|walk,penguin|
A1|forest|Crawl like a bear.|Bò như gấu.|crawl:🐻|crawl,bear|
A1|school|Listen to the teacher.|Lắng nghe giáo viên.|listen:👩‍🏫|listen,teacher|
A1|market|Smell the bread.|Ngửi mùi bánh mì.|sniff:🥖|smell,bread|
A1|bedroom|Match your socks.|Ghép đôi tất.|nails:🧦|match,sock|
A1|kitchen|Turn off the stove.|Tắt bếp đi.|!turn the stove off|turn off,stove|
A1|bathroom|Use the soap.|Dùng xà phòng.|rubb:🧼|use,soap|
A1|school|Stand up, please.|Mời bạn đứng lên.|!stand up|stand up|
A1|market|Find the milk.|Tìm sữa.|crouch:🥛|find,milk|
A1|bedroom|Fold the clothes.|Gấp quần áo lại.|!fold the clothes|fold,clothes|
A1|forest|Pick wild mushrooms.|Hái nấm rừng.|plantd:🍄|pick,mushroom|
A1|park|Chase a butterfly.|Đuổi theo con bướm.|run:🦋|chase,butterfly|
A1|kitchen|Taste the soup.|Nếm món súp.|!taste the soup|taste,soup|
A1|bathroom|Put on your glasses.|Đeo kính vào.|face:👓|put on,glasses|
A1|porch|Call the dog.|Gọi con chó.|shout:🐕|call,dog|
A1|living|Answer the phone.|Nghe điện thoại.|phone:📞|answer,phone|
A1|park|Ride a bike.|Đi xe đạp.|pedal:🚲|ride,bike|
A1|busstop|Get on the bus.|Lên xe buýt.|stairs:🚌|get on,bus|
A1|bathroom|Wash your hands.|Rửa tay đi.|!wash your hands|wash,hand|
A1|bedroom|Close the curtains.|Đóng rèm lại.|!close the curtains|close,curtain|
A1|kitchen|Boil the water.|Đun sôi nước.|!boil the water|boil,water|
A1|zoo|Waddle like a duck.|Đi lạch bạch như vịt.|waddle:🦆|waddle,duck|
A1|clothes|Try on a new hat.|Thử một chiếc mũ mới.|wear:🎩|try on,hat|
A1|bathroom|Dry your hands.|Lau khô tay.|!dry your hands|dry,hand|
A1|park|Pet the cat.|Vuốt ve con mèo.|pet:🐈|pet,cat|
A1|beach|Build a sandcastle.|Xây lâu đài cát.|dig:🏰|build,sandcastle|
A1|living|Turn on the TV.|Bật TV lên.|!turn on the tv|turn on,TV|
A1|busstop|Sit on the bench.|Ngồi lên băng ghế.|watch:🚏|sit,bench|
A1|kitchen|Close the kitchen window.|Đóng cửa sổ nhà bếp.|!close the window|close,kitchen|
A1|porch|Pick up the letter.|Nhặt lá thư lên.|take:✉️|pick up,letter|
A1|bedroom|Put on your pajamas.|Mặc đồ ngủ vào.|necks:👚|put on,pajamas|
A1|beach|Eat an ice cream.|Ăn một cây kem.|eat:🍦|eat,ice cream|
A1|zoo|Take a photo of the tiger.|Chụp ảnh con hổ.|photo:📷|take a photo,tiger|
A1|school|Sit at your desk.|Ngồi vào bàn học của bạn.|sitn:📒|sit,desk|
A1|busstop|Wave at the driver.|Vẫy tay chào tài xế.|wave:🚌|wave,driver|
A1|station|Buy a movie ticket.|Mua vé xem phim.|giveit:🎟️|buy,ticket|
A1|beach|Swim in the sea.|Bơi ngoài biển.|swim:🌊|swim,sea|
A1|porch|Put on your shoes.|Mang giày vào.|!put on your shoes|put on,shoes|
A1|camp|Look at the stars.|Ngắm sao.|lie:⭐|look at,star|
A1|bedroom|Turn off the bedroom light.|Tắt đèn phòng ngủ.|!turn off the light|turn off,bedroom|
A1|bathroom|Look in the mirror.|Nhìn vào gương.|look:🪞|look,mirror|
A1|school|Look at the board.|Nhìn lên bảng.|look:📋|look at|
A1|hospital|Put on a bandage.|Dán băng cá nhân.|wrist:🩹|bandage,put on|
A1|beach|Look at the boat.|Nhìn con thuyền.|look:⛵|look at,boat|
A1|living|Play a video game.|Chơi điện tử.|game:🎮|play,video game|
A1|bedroom|Set your alarm clock.|Đặt đồng hồ báo thức.|press:⏰|set,alarm clock|
A1|mountain|Put on your gloves.|Đeo găng tay vào.|rubb:🧤|put on,glove|
A1|porch|Open the front door.|Mở cửa trước.|!open the front door|open,door|
A1|beach|Lie on the beach.|Nằm trên bãi biển.|lie:🏖️|lie,beach|
A1|living|Turn on the fan.|Bật quạt lên.|press:🌀|turn on,fan|
A1|garden|Sit under the tree.|Ngồi dưới gốc cây.|watch:🌳|sit,tree|
A1|clothes|Look at the shoes.|Nhìn đôi giày.|look2:👟|look at,shoes|
A1|kitchen|Pick up the red cup.|Nhặt cái cốc đỏ lên.|take:☕|pick up,cup|
A1|restaurant|Eat a slice of pizza.|Ăn một miếng pizza.|eat:🍕|eat,pizza|
A1|living|Look at the clock.|Nhìn đồng hồ.|look:🕒|look at,clock|
A1|living|Put the book on the table.|Đặt quyển sách lên bàn.|put:📕|put,table|
A1|kitchen|Put the spoon on the table.|Đặt cái muỗng lên bàn.|put:🥄|put,spoon|
A2|mall|Window shop.|Ngắm đồ qua cửa kính.|walk:👗|window,shop|
A2|kitchen|Whisk the eggs.|Đánh trứng.|stir:🥚|whisk,egg|
A2|bedroom|Organize your bookshelf.|Sắp xếp kệ sách.|pick:📚|organize,bookshelf|
A2|restaurant|Leave a tip.|Để lại tiền boa.|giveit:🪙|leave a tip|
A2|living|Rearrange the furniture.|Sắp xếp lại đồ đạc.|push:🪑|rearrange,furniture|
A2|beach|Look for crabs.|Tìm cua.|crouch:🦀|look for,crab|
A2|desert|Take a photo of the pyramid.|Chụp ảnh kim tự tháp.|photo:📷|take a photo,pyramid|
A2|kitchen|Wash the vegetables.|Rửa rau.|scrub:🥬|wash,vegetables|
A2|garden|Catch a ladybug.|Bắt một con bọ rùa.|catch:🐞|catch,ladybug|
A2|living|Knit a sweater.|Đan áo len.|knit:🧶|knit,sweater|
A2|school|Give a presentation.|Thuyết trình.|point:📊|presentation|
A2|porch|Fix your bike.|Sửa xe đạp.|screw:🚲|fix,bike|
A2|kitchen|Preheat the oven.|Làm nóng lò trước.|press:🔥|preheat,oven|
A2|market|Pay by card.|Trả bằng thẻ.|press:💳|pay,card|
A2|garden|Sow the seeds.|Gieo hạt.|sprink:🌾|sow,seed|
A2|bedroom|Charge your phone.|Sạc điện thoại.|press:🔋|charge,phone|
A2|park|Have a picnic.|Đi dã ngoại.|eat:🧺|have a picnic|
A2|kitchen|Grate the cheese.|Bào phô mai.|scrub:🧀|grate,cheese|
A2|market|Wait in line.|Đứng chờ xếp hàng.|bored:⏳|wait in line|
A2|garden|Rake the leaves.|Cào lá.|sweep:🍂|rake,leaves|
A2|bedroom|Fluff your pillow.|Vỗ phồng cái gối.|shakeit:🛏️|fluff,pillow|
A2|bathroom|Fold the towels.|Gấp khăn tắm.|fold:🧖|fold,towel|
A2|kitchen|Boil the noodles.|Luộc mì.|stir:🍜|boil,noodles|
A2|market|Compare the prices.|So sánh giá cả.|lookb:🏷️|compare,price|
A2|garden|Trim the hedge.|Tỉa hàng rào cây.|snip:🌳|trim,hedge|
A2|beach|Surf a big wave.|Lướt một con sóng lớn.|board:🏄|surf,big|
A2|hospital|Take the patient's pulse.|Bắt mạch bệnh nhân.|wrist:❤️|pulse|
A2|kitchen|Mash the potatoes.|Nghiền khoai tây.|pound:🥔|mash,potato|
A2|bedroom|Polish your shoes.|Đánh giày.|wipeh:👞|polish,shoes|
A2|garden|Dig up the carrots.|Đào cà rốt lên.|dig:🥕|dig up,carrot|
A2|airport|Go through security.|Đi qua cửa an ninh.|hands:🛃|go,security|
A2|station|Buy a postcard.|Mua bưu thiếp.|giveit:🏞️|buy,postcard|
A2|zoo|Kick like a kangaroo.|Đá như chuột túi.|kick:🦘|kick,kangaroo|
A2|camp|Carry a heavy backpack.|Mang ba lô nặng.|hike:🎒|carry,backpack|
A2|kitchen|Load the dishwasher.|Xếp bát vào máy rửa chén.|plantd:🍽️|load,dishwasher|
A2|forest|Collect some pine cones.|Nhặt vài quả thông.|plantd:🌰|collect,pine cone|
A2|park|Jog in the park.|Chạy bộ trong công viên.|run:👟|jog,park|
A2|school|Solve the math problem.|Giải bài toán.|think:➗|solve,math problem|
A2|camp|Put out the campfire.|Dập lửa trại.|pour:🪣|put out,campfire|
A2|cave|Follow the treasure map.|Đi theo bản đồ kho báu.|walk:🗺️|follow,treasure|
A2|forest|Cross the bridge over the river.|Đi qua cây cầu bắc ngang sông.|walk:🌉|cross,bridge|
A2|restaurant|Slurp the noodles.|Húp mì sùm sụp.|eat:🍜|slurp,noodles|
A2|bathroom|Load the washing machine.|Cho đồ vào máy giặt.|plantd:🧺|load,washing machine|
A2|beach|Watch the sunset.|Ngắm hoàng hôn.|watch:🌇|watch,sunset|
A2|living|Replace the batteries.|Thay pin.|nails:🔋|replace,battery|
A2|hospital|Get a flu shot.|Tiêm phòng cúm.|wrist:💉|flu shot|
A2|busstop|Cross the street.|Băng qua đường.|walk:🚸|cross,street|
A2|forest|Follow the footprints.|Lần theo dấu chân.|crouch:🐾|follow,footprint|
A2|market|Carry the grocery bags.|Xách túi đồ chợ.|carry:🛍️|carry,bag|
A2|park|Do some sit ups.|Gập bụng.|situp:💪|sit up|
A2|hospital|Check your blood pressure.|Đo huyết áp.|wrist:🩺|check,blood pressure|
A2|garden|Pull out the weeds.|Nhổ cỏ dại.|pull:🌿|pull out,weed|
A2|kitchen|Knead the dough.|Nhào bột.|knead:🫓|knead,dough|
A2|market|Check the price tag.|Xem nhãn giá.|look2:🏷️|check,price tag|
A2|camp|Spray some bug spray.|Xịt thuốc chống côn trùng.|spray:🦟|spray,bug spray|
A2|bathroom|Take a bubble bath.|Tắm bồn bong bóng.|bath:🛁|bubble bath|
A2|mall|Take the elevator.|Đi thang máy.|press:🛗|take,elevator|
A2|station|Walk up the stairs.|Đi bộ lên cầu thang.|stairs:🪜|walk,stairs|
A2|garden|Pick some strawberries.|Hái dâu tây.|plantd:🍓|pick,strawberry|
A2|market|Ask for the receipt.|Xin hóa đơn.|raise:🧾|ask for,receipt|
A2|porch|Sort the recycling.|Phân loại rác tái chế.|plantd:♻️|sort,recycling|
A2|school|Take notes in class.|Ghi chép trong lớp.|write:📓|take notes,class|
A2|mall|Choose a birthday card.|Chọn thiệp sinh nhật.|look2:💌|choose,birthday card|
A2|garden|Relax in the hammock.|Thư giãn trên võng.|hammock:🌴|relax,hammock|
A2|kitchen|Flip the pancakes.|Lật bánh kếp.|flippan:🥞|flip,pancake|
A2|forest|Climb like a monkey.|Leo trèo như khỉ.|climb:🐒|climb,monkey|
A2|busstop|Hail a taxi.|Vẫy taxi.|raise:🚕|hail,taxi|
A2|zoo|Talk to the parrot.|Nói chuyện với con vẹt.|talk:🦜|talk to,parrot|
A2|cave|Explore the dark cave.|Khám phá hang tối.|sneak:🔦|explore,cave|
A2|hospital|Read the eye chart.|Đọc bảng đo thị lực.|look:👁️|read,eye|
A2|forest|Examine the leaf.|Quan sát chiếc lá.|look2:🍃|examine,leaf|
A2|beach|Paddle a kayak.|Chèo thuyền kayak.|row:🛶|paddle,kayak|
A2|park|Slide down the slide.|Trượt cầu trượt.|slide:🛝|slide|
A2|cave|Hold the safety rope.|Giữ dây an toàn.|show:🪢|hold,safety|
A2|station|Take the subway.|Đi tàu điện ngầm.|drive:🚇|take the subway|
A2|bedroom|Pack your school bag.|Soạn cặp đi học.|plantd:🎒|pack,school|
A2|mountain|Shovel the snow.|Xúc tuyết.|dig:🪏|shovel,snow|
A2|restaurant|Try some spicy food.|Thử món cay.|hot:🌶️|try,spicy|
A2|beach|Dry off in the sun.|Phơi mình cho khô dưới nắng.|lie:☀️|dry,sun|
A2|safari|Watch the birds.|Ngắm chim.|look:🐦|watch,bird|
A2|porch|Paint the fence.|Sơn hàng rào.|paintw:🖌️|paint,fence|
A2|living|Do a jigsaw puzzle.|Chơi xếp hình.|sitpress:🧩|jigsaw puzzle|
A2|restaurant|Order some fresh juice.|Gọi một ít nước ép tươi.|raise:🧃|fresh,juice|
A2|airport|Exchange some money.|Đổi tiền.|giveit:💵|exchange,money|
A2|kitchen|Clean out the fridge.|Dọn sạch tủ lạnh.|scrub:🧽|clean,fridge|
A2|school|Whisper in the library.|Thì thầm trong thư viện.|whisper:🤫|whisper,library|
A2|living|Play cards with your family.|Chơi bài với gia đình.|cards:🃏|play,family|
A2|busstop|Look both ways.|Nhìn cả hai bên đường.|lookb:🚦|look,both|
A2|hospital|Bandage the arm.|Băng bó cánh tay.|wrap:🩹|bandage,arm|
A2|restaurant|Order a bowl of pho.|Gọi một tô phở.|raise:🍜|order,pho|
A2|bathroom|Wash behind your ears.|Rửa sau tai.|ear:🧼|wash,ear|
A2|desert|Rub the magic lamp.|Xoa cây đèn thần.|wipeh:🪔|rub,lamp|
A2|living|Stack the blocks.|Xếp chồng các khối gỗ.|stack:🧱|stack|
A2|airport|Pick up your luggage.|Lấy hành lý.|carry:🧳|pick up,luggage|
A2|kitchen|Season the soup with pepper.|Nêm tiêu vào súp.|sprink:🌶️|season,pepper|
A2|cave|Open the treasure chest.|Mở rương kho báu.|openg:💰|open,chest|
A2|restaurant|Dip the fries in ketchup.|Chấm khoai tây vào tương cà.|eat:🍟|dip,fries|
A2|mountain|Ski down the mountain.|Trượt tuyết xuống núi.|board:🎿|ski,mountain|
A2|bedroom|Sort the dirty clothes.|Phân loại quần áo bẩn.|plantd:👖|sort,clothes|
A2|forest|Hike up the mountain.|Leo bộ lên núi.|hike:🥾|hike,mountain|
A2|station|Follow the tour guide.|Đi theo hướng dẫn viên.|walk:🚩|follow,tour guide|
A2|restaurant|Ask for the bill.|Xin tính tiền.|raise:🧾|ask for,bill|
A2|mall|Get a haircut.|Đi cắt tóc.|hairs:💇|haircut|
A2|park|Jump in a puddle.|Nhảy vào vũng nước.|jump:💦|jump,puddle|
A2|hospital|Open wide for the dentist.|Há miệng to cho nha sĩ.|aah:🦷|open,dentist|
A2|living|Dust the shelves.|Phủi bụi trên kệ.|wipeh:🪶|dust|
A2|camp|Tell a ghost story.|Kể chuyện ma.|spooky:👻|tell,ghost|
A2|zoo|Hug the panda.|Ôm gấu trúc.|hugp:🐼|hug,panda|
A2|kitchen|Dry the plates.|Lau khô đĩa.|wipeh:🍽️|dry,plate|
A2|porch|Hang the laundry outside.|Phơi đồ ngoài trời.|pick:👕|hang,laundry|
A2|living|Water the roses.|Tưới hoa hồng.|pour:🌹|water,rose|
A2|mountain|Ride the cable car.|Đi cáp treo.|drive:🚠|ride,cable car|
A2|zoo|Stand like a flamingo.|Đứng như hồng hạc.|treep:🦩|stand,flamingo|
A2|clothes|Try on some high heels.|Thử giày cao gót.|tightw:👠|try on,high heels|
A2|porch|Fix the doorbell.|Sửa chuông cửa.|screw:🔔|fix,doorbell|
A2|restaurant|Carry a tray of drinks.|Bưng khay nước.|tray:🥤|carry,tray|
A2|bedroom|Unpack your bags.|Dỡ hành lý.|plantd:👕|unpack,bag|
A2|school|Check your answers.|Kiểm tra lại câu trả lời.|look2:✅|check,answer|
A2|clothes|Sew on a button.|Đơm cúc áo.|sew:🧵|sew,button|
A2|airport|Fasten your seat belt.|Thắt dây an toàn.|tieh:🚗|fasten,seat belt|
A2|camp|Roast a marshmallow.|Nướng kẹo dẻo.|aimh:🍡|roast,marshmallow|
A2|forest|Gather some firewood.|Nhặt củi.|plantd:🪵|gather,firewood|
A2|school|Line up at the door.|Xếp hàng ở cửa.|march:🚪|line up,door|
A2|park|Open your umbrella.|Mở ô ra.|umb:☂️|open,umbrella|
A2|kitchen|Follow the recipe.|Làm theo công thức.|read:📖|follow,recipe|
A2|camp|Close the tent door.|Đóng cửa lều.|press:⛺|close,door|
A2|porch|Wash the car.|Rửa xe.|scrub:🚗|wash,car|
A2|bathroom|Unclog the sink.|Thông bồn rửa.|pound:🪠|unclog,sink|
A2|park|Skip stones on the lake.|Ném lia thia trên hồ.|toss:🪨|skip,lake|
A2|kitchen|Brew some coffee.|Pha cà phê.|pour:☕|brew,coffee|
A2|camp|Pack up the tent.|Thu dọn lều.|fold:⛺|pack,tent|
A2|busstop|Run after the bus.|Chạy đuổi theo xe buýt.|run:🚌|run,bus|
A2|garden|Mow the lawn.|Cắt cỏ.|pushw:🌱|mow,lawn|
A2|porch|Pump up the tire.|Bơm lốp xe.|pump:🛞|pump up,tire|
A2|hospital|Wear a lab coat.|Mặc áo choàng thí nghiệm.|necks:🥼|wear,lab coat|
A2|market|Smell the fresh bread.|Ngửi bánh mì mới ra lò.|sniff:🥖|smell,bread|
A2|living|Change the light bulb.|Thay bóng đèn.|pick:💡|change,light bulb|
A2|forest|Zip line through the forest.|Trượt dây zipline qua rừng.|hang:🪢|zip line,forest|
A2|bedroom|Put on your tie.|Thắt cà vạt.|tieh:👔|tie,put on|
A2|hospital|Clean the cut on your knee.|Rửa vết xước ở đầu gối.|tie:🩹|clean,knee|
A2|school|Memorize ten new words.|Học thuộc mười từ mới.|think:🧠|memorize,ten|
A2|porch|Knock on the door.|Gõ cửa.|knock:🚪|knock on,door|
A2|restaurant|Wipe your mouth with a napkin.|Lau miệng bằng khăn giấy.|wipef:🧻|wipe,mouth|
A2|bedroom|Eat breakfast in bed.|Ăn sáng trên giường.|eat:🥐|eat,breakfast|
A2|park|Blow on a dandelion.|Thổi bông bồ công anh.|blow:🌼|blow,dandelion|
A2|living|Hang a picture on the wall.|Treo tranh lên tường.|pick:🖼️|hang,picture|
A2|busstop|Stop at the red light.|Dừng lại ở đèn đỏ.|halt:🚦|stop,red|
A2|beach|Set up the beach umbrella.|Dựng ô che nắng.|umb:⛱️|set up,umbrella|
A2|station|Wave goodbye at the station.|Vẫy tay tạm biệt ở nhà ga.|wave:🚉|wave,station|
A2|desert|Discover a new fossil.|Phát hiện hóa thạch mới.|crouch:🐚|fossil,new|
A2|living|Listen to music with headphones.|Nghe nhạc bằng tai nghe.|headbob:🎧|listen,music|
A2|kitchen|Pour milk over your cereal.|Đổ sữa vào ngũ cốc.|pour:🥣|pour,cereal|
A2|mountain|Climb the indoor rock wall.|Leo vách đá trong nhà.|climb:🧗|climb,indoor|
A2|mall|Watch a funny movie.|Xem một bộ phim hài.|watch:🎬|watch|
A2|airport|Print your boarding pass.|In thẻ lên máy bay.|press:🎫|print,boarding pass|
A2|living|Take a piano lesson.|Học một buổi piano.|keys:🎹|piano,lesson|
A2|kitchen|Tie on your apron.|Buộc tạp dề vào.|tie:👩‍🍳|tie,apron|
A2|school|Read the poem aloud.|Đọc to bài thơ.|read:📜|read,poem|
A2|beach|Bury your feet in the sand.|Vùi chân vào cát.|foot:🏖️|bury,feet|
A2|bathroom|Hang your towel up to dry.|Treo khăn lên cho khô.|pick:🧖|hang,towel|
A2|living|Vacuum under the sofa.|Hút bụi dưới ghế sofa.|sweep:🧹|vacuum,sofa|
A2|kitchen|Blow on the hot soup.|Thổi bát súp nóng.|blow:🍲|blow,soup|
A2|mountain|Wrap a scarf around your neck.|Quàng khăn quanh cổ.|necks:🧣|scarf,neck|
A2|beach|Snorkel over the coral reef.|Bơi ống thở trên rạn san hô.|swim:🤿|snorkel,coral reef|
A2|bathroom|Fix the leaky faucet.|Sửa vòi nước rỉ.|screw:🚰|fix,faucet|
A2|living|Crunch on some popcorn.|Nhai bắp rang rôm rốp.|eat:🍿|crunch,popcorn|
A2|kitchen|Set the table for dinner.|Bày bàn ăn tối.|stack:🍴|set the table,dinner|
A2|safari|Ride a safari jeep.|Đi xe jeep ngắm thú.|drive:🚙|ride,jeep|
A2|station|Look at the city map.|Nhìn bản đồ thành phố.|read:🗺️|city,map|
A2|bedroom|Pull up the blanket.|Kéo chăn lên.|snooze:🛌|pull up,blanket|
A2|school|Ask the teacher a question.|Hỏi giáo viên một câu.|raise:❓|ask,teacher|
A2|airport|Look out the airplane window.|Nhìn ra cửa sổ máy bay.|look:🛩️|look,window|
A2|clothes|Look at yourself in the mirror.|Soi mình trong gương.|look:🪞|look at,mirror|
A2|zoo|Feed the rabbit a carrot.|Cho thỏ ăn cà rốt.|feed:🐇|feed,rabbit|
A2|hospital|Put an ice pack on your ankle.|Chườm đá lên mắt cá chân.|tie:🧊|ice pack,ankle|
A2|park|Roller skate in the park.|Trượt patin trong công viên.|skate:🛼|skate,park|
A2|camp|Crawl into your sleeping bag.|Chui vào túi ngủ.|lie:🛌|crawl,sleeping bag|
A2|school|Measure the line with a ruler.|Đo đường kẻ bằng thước.|measure:📏|measure,ruler|
A2|mountain|Warm your hands by the fire.|Hơ tay bên lửa.|rubb:🔥|hand,fire|
A2|busstop|Hold on to the handrail.|Bám vào tay vịn.|hang1:🚌|hold on to,handrail|
A2|kitchen|Spread butter on the bread.|Phết bơ lên bánh mì.|spread:🧈|spread,butter|
A2|bathroom|Style your hair with gel.|Vuốt keo tạo kiểu tóc.|hairs:💈|style,gel|
A2|mall|Buy a bunch of flowers.|Mua một bó hoa.|giveit:💐|buy,flower|
A2|safari|Draw a picture of the tiger.|Vẽ một bức tranh con hổ.|paintw:🐅|picture,tiger|
A2|busstop|Give up your seat on the bus.|Nhường ghế trên xe buýt.|giveit:💺|give up,bus|
A2|garden|Spray the garden with the hose.|Xịt nước tưới vườn bằng vòi.|spray:💦|spray,garden|
A2|desert|Dig up a dinosaur bone.|Đào xương khủng long.|dig:🦴|dig up,dinosaur bone|
A2|mall|Order a coffee to go.|Gọi cà phê mang đi.|raise:☕|order,coffee|
A2|zoo|Beat your chest like a gorilla.|Đấm ngực như khỉ đột.|chest:🦍|gorilla,chest|
A2|school|Borrow a book from the library.|Mượn sách ở thư viện.|carry:📚|borrow,library|
A2|park|Throw a stick for the dog.|Ném que cho chó.|toss:🦴|throw,stick|
A2|busstop|Read the newspaper on a bench.|Đọc báo trên ghế đá.|sitread:📰|read,newspaper|
A2|mall|Put your savings into your wallet.|Cất tiền tiết kiệm vào ví của bạn.|put:👛|savings,wallet|
A2|airport|Put your bag in the overhead bin.|Cất túi lên ngăn trên đầu.|pick:💼|put,overhead bin|
A2|kitchen|Put the leftovers in the fridge.|Cất đồ ăn thừa vào tủ lạnh.|press:🍱|put,leftovers|
A2|living|Put fresh flowers in the vase.|Cắm hoa tươi vào bình.|stack:💐|put,vase|
A2|school|Look up a word in the dictionary.|Tra một từ trong từ điển.|read:📕|look up,dictionary|
A2|mall|Put a coin in the vending machine.|Bỏ xu vào máy bán hàng.|press:🪙|put,coin|
A2|airport|Roll your suitcase to the gate.|Kéo vali ra cổng.|walk:🧳|roll,gate|
A2|camp|Fill your water bottle at the stream.|Đổ đầy bình nước ở suối.|plantd:💧|fill,stream|
B1|bedroom|Get dressed / and go outside.|Mặc quần áo vào / và ra ngoài.|necks:👕>walk:🚪|get dressed,go outside|
B1|station|Wake me up / when we arrive.|Đánh thức tôi / khi chúng ta đến nơi.|snoozes:😴>wave:🚉|wake,when,arrive|
B1|camp|Play the guitar / while we sing.|Chơi đàn ghi-ta / trong khi chúng tôi hát.|strum:🎸>sing:🎶|play,guitar,sing|
B1|safari|Count the elephants / near the river.|Đếm những con voi / gần con sông.|count:🐘>point:🏞️|elephant,near,river|
B1|forest|Be quiet / and listen to the owl.|Giữ im lặng / và lắng nghe con cú.|whisper:🤫>listen:🦉|quiet,listen,owl|
B1|mountain|Climb slowly / and listen to your guide.|Leo chậm thôi / và nghe theo người hướng dẫn.|climb:⛰️>listen:📢|climb,slowly,listen|
B1|beach|Collect five shells / and make a necklace.|Nhặt năm vỏ sò / và làm một sợi dây chuyền.|plantd:🐚>nails:📿|collect,make,necklace|
B1|restaurant|Share the dessert / with your friends.|Chia món tráng miệng / với bạn bè.|chop:🍰>giveit:🍰|share,dessert,friend|
B1|porch|Sweep the porch / and water the flowers.|Quét hiên nhà / và tưới hoa.|sweep:🧹>pour:🌷|sweep,porch,flower|
B1|hospital|Roll up your sleeve / and hold still.|Xắn tay áo lên / và giữ yên.|wrist:👕>aimh:💉|roll up,sleeve,still|
B1|busstop|Offer your seat / to the elderly lady.|Nhường ghế / cho bà cụ lớn tuổi.|giveit:💺>bow:👵|offer,elderly lady|
B1|mountain|Stop for a break / and eat some chocolate.|Dừng lại nghỉ / và ăn chút sô-cô-la.|halt:⛰️>eat:🍫|stop,eat,chocolate|
B1|airport|Take your suitcase / and follow the exit signs.|Lấy vali của bạn / và đi theo biển chỉ lối ra.|carry:🧳>walk:🚪|suitcase,exit,sign|
B1|park|Rest on the bench / if you are tired.|Nghỉ trên băng ghế / nếu bạn mệt.|watch:🌳>sigh:😮‍💨|rest,bench,tired|
B1|clothes|Find a belt / that matches your brown shoes.|Tìm một cái thắt lưng / hợp với đôi giày nâu của bạn.|crouch:👖>show:👞|find,belt,shoes|
B1|desert|Walk behind the guide / and look at the North Star.|Đi sau người hướng dẫn / và ngắm sao Bắc Đẩu.|walk:👣>lookup:⭐|guide,star|
B1|bedroom|Choose a clean shirt / and iron it carefully.|Chọn một cái áo sạch / và ủi nó cẩn thận.|look2:👕>iron:👔|choose,iron,carefully|
B1|airport|Fill your bottle / after you go through security.|Đổ đầy bình nước / sau khi qua an ninh.|pour:💧>hands:🛂|fill,after,security|
B1|restaurant|Order a chicken salad / without onions.|Gọi một phần xà lách gà / không có hành.|raise:🥗>nono:🧅|chicken,salad,without|
B1|zoo|Find the lion / and count its cubs.|Tìm con sư tử / và đếm đàn con của nó.|look:🦁>count:🦁|find,lion,count|
B1|hospital|Take this medicine twice a day / after meals.|Uống thuốc này hai lần một ngày / sau bữa ăn.|drink:💊>belly:🍽️|twice,a day,meal|
B1|cave|Don't wake the bats / while they are sleeping.|Đừng đánh thức lũ dơi / khi chúng đang ngủ.|whisper:🦇>sneak:🦇|wake,bat,while|
B1|desert|Feed the camel / before you ride it.|Cho lạc đà ăn / trước khi cưỡi nó.|feed:🐪>rideg:🐪|feed,camel,before|
B1|school|Borrow a pencil / and return it after class.|Mượn một cây bút chì / và trả lại sau giờ học.|take:✏️>giveit:✏️|borrow,pencil,return|
B1|garden|Set the table outside / and invite your neighbors.|Bày bàn ngoài trời / và mời hàng xóm.|stack:🍽️>wave:🏡|set the table,outside,invite|
B1|mountain|Shout your name / and wait for the echo.|Hét tên của bạn / và chờ tiếng vọng.|shout:📣>listen:⛰️|shout,wait for,echo|
B1|restaurant|Call the waiter / and ask for more water.|Gọi phục vụ / và xin thêm nước.|raise:🛎️>show:🥛|call,waiter,ask for|
B1|bedroom|Make the bed / and open the curtains.|Dọn giường / và mở rèm ra.|!make the bed>!open the curtains|make the bed,open,curtain|
B1|cave|Bend down / so you don't hit your head.|Cúi xuống / để không bị đụng đầu.|crouch:🪨>hairs:🤕|bend down,hit,head|
B1|zoo|Draw your favorite animal / and write its name.|Vẽ con vật bạn thích nhất / và viết tên nó.|paintw:🦓>write:✏️|favorite,animal,write|
B1|hospital|Lie down / and take a deep breath.|Nằm xuống / và hít thở sâu.|lie:🛏️>breathe:🌬️|lie down,take a deep breath|
B1|restaurant|Read the menu / and choose a main course.|Đọc thực đơn / và chọn một món chính.|read:📋>point:🍝|menu,choose,main course|
B1|bedroom|Turn off the lamp / when you feel sleepy.|Tắt đèn bàn / khi bạn thấy buồn ngủ.|press:💡>snooze:😴|turn off,feel,sleepy|
B1|bathroom|Dry your hair / before you go outside.|Sấy khô tóc / trước khi ra ngoài.|hairs:💇>walk:🚪|dry,hair,go outside|
B1|forest|Collect dry leaves / and put them in a pile.|Nhặt lá khô / và gom thành một đống.|plantd:🍂>stack:🍂|collect,leaves,pile|
B1|park|Climb to the top / and slide down.|Leo lên đỉnh / và trượt xuống.|climb:🪜>slide:🛝|climb,top,slide|
B1|restaurant|Book a table for four / at seven o'clock.|Đặt bàn cho bốn người / lúc bảy giờ.|phone:📞>write:🕖|book,table|
B1|mountain|Put on your helmet / and check the rope.|Đội mũ bảo hiểm / và kiểm tra dây thừng.|wear:⛑️>screw:🪢|helmet,check,rope|
B1|bedroom|Clean your bedroom / before going downstairs.|Dọn phòng ngủ / trước khi xuống nhà.|sweep:🧹>walk:🪜|clean,bedroom,go downstairs|
B1|beach|Put on a life jacket / and get into the boat.|Mặc áo phao vào / và lên thuyền.|necks:🦺>row:🛶|put on,life jacket,boat|
B1|school|Finish your homework / and show it to the teacher.|Làm xong bài tập / và đưa cho giáo viên xem.|write:📓>show:📓|homework,show,teacher|
B1|kitchen|Wash the dirty dishes / and leave them to dry.|Rửa chén bát bẩn / và để chúng cho khô.|scrub:🍽️>stack:🍽️|dirty,dishes,leave|
B1|mountain|Build a snowman / and give him your hat.|Đắp người tuyết / và cho nó cái mũ của bạn.|dig:⛄>giveit:🎩|build,snowman,hat|
B1|bedroom|Go upstairs / and take a hot shower.|Lên lầu / và tắm nước nóng.|stairs:🪜>!take a shower|go upstairs,hot|
B1|beach|Rent a surfboard / and catch a small wave.|Thuê ván lướt sóng / và bắt một con sóng nhỏ.|giveit:💵>board:🏄|rent,surfboard,small|
B1|safari|Drive slowly / so you don't scare the zebras.|Lái xe chậm / để không làm lũ ngựa vằn sợ.|drive:🚙>whisper:🦓|drive,slowly,zebra|
B1|kitchen|Boil some water / and make two cups of tea.|Đun một ít nước / rồi pha hai tách trà.|stir:💧>pour:🍵|boil,two,tea|
B1|school|Count the students / and give each one a cookie.|Đếm số học sinh / và cho mỗi bạn một cái bánh quy.|count:🧑‍🎓>giveit:🍪|count,student,cookie|
B1|porch|Take your umbrella / because the sky looks dark.|Mang theo ô / vì trời trông tối.|take:☂️>lookup:🌧️|umbrella,sky,dark|
B1|camp|Wash the pots with clean water / and dry them.|Rửa nồi bằng nước sạch / và lau khô.|scrub:🍲>wipeh:🍲|wash,clean,water|
B1|station|Look at the map / and find the right exit.|Nhìn bản đồ / và tìm đúng lối ra.|read:🗺️>point:🚪|look at,map,exit|
B1|cave|Turn on your torch / and watch your step.|Bật đèn pin / và cẩn thận bước chân.|aimh:🔦>sneak:🔦|turn on,torch,watch|
B1|bedroom|Change the sheets / and wash the old ones.|Thay ga giường / và giặt ga cũ.|!change the sheets>scrub:🧺|change,sheet,wash|
B1|garden|Put on your gloves / before you touch the roses.|Đeo găng tay / trước khi chạm vào hoa hồng.|rubb:🧤>nails:🌹|glove,touch,rose|
B1|bathroom|Brush your teeth / after you finish breakfast.|Đánh răng / sau khi ăn sáng xong.|lips:🪥>belly:🥐|brush,teeth,after|
B1|station|Change trains at the next station / and hurry up.|Đổi tàu ở ga tiếp theo / và nhanh lên.|stairs:🚆>run:🏃|train,next,station|
B1|safari|Stay in the car / when the lions are near.|Ở yên trong xe / khi sư tử ở gần.|drive:🚙>scared:🦁|car,lion,near|
B1|restaurant|Finish your meal / and pay the bill.|Ăn xong bữa / và thanh toán hóa đơn.|eat:🍽️>giveit:🧾|finish,meal,bill|
B1|airport|Find gate twelve / and wait for your flight.|Tìm cổng số mười hai / và chờ chuyến bay.|lookb:🚪>bored:✈️|find,gate,wait for|
B1|busstop|Check the timetable / and wait for bus number seven.|Kiểm tra lịch chạy xe / và chờ xe buýt số bảy.|look2:🕒>bored:🚌|timetable,wait for,number|
B1|park|Walk around the lake / and take some photos.|Đi dạo quanh hồ / và chụp vài tấm ảnh.|walk:🦢>photo:📷|lake,take,photo|
B1|forest|Look around you / and point to a squirrel.|Nhìn quanh bạn / và chỉ vào một con sóc.|lookb:🌲>point:🐿️|look,point to,squirrel|
B1|garden|Dig a small hole / and plant the seeds.|Đào một cái hố nhỏ / và gieo hạt.|dig:🕳️>sprink:🌱|dig,small,hole|
B1|living|Vacuum the carpet / before the guests arrive.|Hút bụi tấm thảm / trước khi khách đến.|sweep:🧹>wave:🙋|vacuum,carpet,guest|
B1|mall|Try three perfumes / and choose your favorite.|Thử ba loại nước hoa / và chọn loại bạn thích nhất.|spray:🧴>show:🧴|perfume,choose,favorite|
B1|mountain|Collect some firewood / and carry it to the cabin.|Nhặt ít củi / và mang vào nhà gỗ.|plantd:🪵>carry:🪵|collect,firewood,carry|
B1|zoo|Buy two tickets / and start with the elephants.|Mua hai vé / và bắt đầu với khu voi.|giveit:🎟️>look:🐘|ticket,start,elephant|
B1|school|Invite your friend / to your birthday party.|Mời bạn / đến tiệc sinh nhật của bạn.|wave:🎈>npc:💌|invite,friend,party|@Friend~Would you like to come to my party on Saturday?~I'd love to! What time?
B1|park|Throw the ball / and let the dog catch it.|Ném quả bóng / và để con chó bắt lấy.|toss:🎾>runpet:🐕|ball,dog,catch|
B1|forest|Step over the puddle / and keep walking.|Bước qua vũng nước / và đi tiếp.|stairs:💧>walk:🌲|step over,puddle,keep|
B1|desert|Drink some water / and cover your head.|Uống chút nước / và che đầu lại.|drink:💧>wear:👒|drink,cover,head|
B1|station|Buy a return ticket / and go to platform three.|Mua vé khứ hồi / và đến sân ga số ba.|giveit:🎟️>walk:🚉|buy,ticket,platform|
B1|school|Clean the board / and turn off the projector.|Lau bảng / và tắt máy chiếu.|wipeh:🧽>press:📽️|clean,turn off,projector|
B1|restaurant|Pass the salt / to the person on your right.|Chuyền lọ muối / cho người bên phải bạn.|take:🧂>giveit:🧂|pass,salt,right|
B1|airport|Turn off your phone / before the plane takes off.|Tắt điện thoại / trước khi máy bay cất cánh.|press:📱>drive:✈️|turn off,phone,plane|
B1|busstop|Tell the driver / where you want to go.|Nói với tài xế / nơi bạn muốn đến.|wave:🚕>npc:🚕|tell,driver|@Driver~Can you take me to the museum, please?~Sure! It takes ten minutes.
B1|clothes|Put the dress back / if it is too expensive.|Để chiếc váy lại chỗ cũ / nếu nó quá đắt.|pick:👗>nono:💸|dress,too,expensive|
B1|school|Work with your partner / and write five sentences.|Làm việc với bạn cùng cặp / và viết năm câu.|talk:👥>write:📝|work,partner,sentence|
B1|park|Tie your shoelaces / before you start running.|Buộc dây giày / trước khi bắt đầu chạy.|tie:👟>run:💨|tie,shoelaces,start|
B1|living|Answer the phone / and write down the message.|Nghe điện thoại / và ghi lại lời nhắn.|phone:📞>write:📝|answer,write down,message|
B1|kitchen|Peel the potatoes / while the water is boiling.|Gọt vỏ khoai tây / trong khi nước đang sôi.|peel:🥔>stir:💧|peel,potato,boil|
B1|market|Ask for a paper bag / and pack the vegetables.|Xin một túi giấy / và xếp rau củ vào.|raise:🛍️>plantd:🥦|paper bag,pack,vegetables|
B1|school|Listen to the story / and draw what you hear.|Nghe câu chuyện / và vẽ điều bạn nghe được.|listen:📻>paintw:🎨|listen,story,draw|
B1|park|Hide behind the tree / and surprise your friend.|Trốn sau cái cây / và làm bạn bất ngờ.|hide:🌳>shout:😮|hide,behind,surprise|
B1|busstop|Get off at the next stop / and turn left.|Xuống ở trạm tiếp theo / và rẽ trái.|stairs:🚌>walk:⬅️|get off,next,stop|
B1|kitchen|Throw away the old bread / and wipe the counter.|Vứt bánh mì cũ đi / rồi lau kệ bếp.|toss:🍞>wipeh:🧽|throw away,wipe,counter|
B1|market|Go to the checkout / and pay for the groceries.|Đến quầy thu ngân / và trả tiền hàng tạp hóa.|pushw:🛒>giveit:💵|checkout,pay,groceries|
B1|school|Practice the song three times / and then perform it.|Tập bài hát ba lần / rồi biểu diễn.|sing:🎼>bow:🎤|practice,song,perform|
B1|safari|Use the binoculars / and look for a leopard.|Dùng ống nhòm / và tìm một con báo.|look:🔭>point:🐆|binoculars,look for,leopard|
B1|zoo|Read the sign / before you feed the animals.|Đọc biển báo / trước khi cho thú ăn.|look:🪧>feed:🦌|sign,before,feed|
B1|living|Feed the cat / and then clean its bowl.|Cho mèo ăn / rồi rửa cái bát của nó.|feed:🐈>scrub:🥣|feed,cat,bowl|
B1|bathroom|Hang up the wet towel / and mop the floor.|Treo khăn ướt lên / và lau sàn nhà.|pick:🧖>sweep:🪣|hang up,wet,floor|
B1|camp|Cook the sausages over the fire / and share them.|Nướng xúc xích trên lửa / và chia cho mọi người.|aimh:🌭>giveit:🌭|sausage,fire,share|
B1|school|Read the question twice / before you answer it.|Đọc câu hỏi hai lần / trước khi trả lời.|read:📄>raise:💡|question,twice,answer|
B1|beach|Write your name in the sand / before the waves come.|Viết tên bạn lên cát / trước khi sóng đến.|dig:✍️>run:🌊|write,name,sand|
B1|living|Close the windows / because it is starting to rain.|Đóng cửa sổ lại / vì trời bắt đầu mưa.|press:🪟>lookup:🌧️|window,start,rain|
B1|kitchen|Squeeze three oranges / and pour the juice into a glass.|Vắt ba quả cam / và rót nước cam vào ly.|squeeze:🍊>pour:🧃|squeeze,orange,juice|
B1|camp|Put up the tent / before it gets dark.|Dựng lều / trước khi trời tối.|hammer:⛺>lookup:🌙|put up,tent,dark|
B1|zoo|Watch the penguins swim / but don't tap the glass.|Xem chim cánh cụt bơi / nhưng đừng gõ vào kính.|watch:🐧>nono:🪟|watch,penguin,swim|
B1|mall|Hold my shopping bags / while I tie my shoes.|Cầm túi mua sắm giúp tôi / trong khi tôi buộc giày.|carry:🛍️>tie:👟|hold,bag,tie|
B1|living|Play some soft music / and dance with your grandmother.|Mở nhạc nhẹ / và nhảy với bà của bạn.|press:📻>sway:👵|soft,music,grandmother|
B1|kitchen|Wash the apples, / then cut them into small pieces.|Rửa mấy quả táo, / sau đó cắt thành miếng nhỏ.|scrub:🍎>chop:🍎|apple,cut,small|
B1|porch|Pick up the package / and carry it inside.|Nhặt gói hàng lên / và mang vào trong nhà.|take:📦>carry:📦|pick up,package,inside|
B1|station|Stand behind the yellow line / until the train stops.|Đứng sau vạch vàng / cho đến khi tàu dừng.|halt:🟡>bored:🚆|yellow,line,until|
B1|bedroom|Look for your glasses / before you start reading.|Tìm kính của bạn / trước khi bắt đầu đọc.|crouch:👓>face:👓|look for,glasses,start|
B1|living|Turn down the TV / because the baby is sleeping.|Vặn nhỏ TV / vì em bé đang ngủ.|press:📺>whisper:👶|turn down,TV,baby|
B1|market|Choose six fresh eggs / and put them in the cart.|Chọn sáu quả trứng tươi / và bỏ vào xe hàng.|look2:🥚>put:🛒|fresh,egg,cart|
B1|park|Teach your brother / how to ride a bike.|Dạy em trai / cách đi xe đạp.|point:👦>pedal:🚲|teach,brother,bike|
B1|kitchen|Find something cold to drink / and bring it to me.|Tìm thứ gì đó lạnh để uống / và mang đến cho tôi.|crouch:🧃>giveit:🧃|something,cold,bring|
B1|garden|Cut the grass / and rake up the leaves.|Cắt cỏ / và cào lá lại.|pushw:🌿>sweep:🍂|cut,grass,rake|
B1|living|Light the candles / and turn off the lights.|Thắp nến / và tắt đèn.|aimh:🕯️>press:💡|light,candle,turn off|
B1|camp|Hang your wet clothes on the line / to dry.|Treo quần áo ướt lên dây / cho khô.|pick:👕>sigh:☀️|hang,wet,clothes|
B1|bedroom|Fold the clean clothes / and put them in the drawer.|Gấp quần áo sạch / và cất vào ngăn kéo.|fold:👕>put:👖|fold,clothes,drawer|
B1|clothes|Choose a warm coat / because winter is coming.|Chọn một cái áo khoác ấm / vì mùa đông sắp đến.|look2:🧥>cold:❄️|choose,warm,coat|
B1|garden|Pick the ripe tomatoes / and put them in the basket.|Hái cà chua chín / và bỏ vào giỏ.|pick:🍅>put:🧺|ripe,tomato,basket|
B1|busstop|Press the button / when you want to stop.|Nhấn nút / khi bạn muốn dừng.|press:🔴>halt:🚏|press,button,stop|
B1|porch|Clean your muddy boots / before you come in.|Lau đôi ủng dính bùn / trước khi vào nhà.|scrub:🥾>walk:🚪|muddy,boots,before|
B1|bedroom|Set the alarm for six / and go to bed early.|Đặt báo thức lúc sáu giờ / và đi ngủ sớm.|press:⏰>snooze:🛏️|set the alarm,go,early|
B1|forest|Follow the red signs / so we don't get lost.|Đi theo các biển đỏ / để chúng ta không bị lạc.|walk:🪧>look2:🧭|follow,sign,get lost|
B1|garden|Fill the bird feeder / and watch the birds eat.|Đổ đầy máng ăn cho chim / và ngắm chim ăn.|sprink:🌾>look:🐦|fill,bird feeder,bird|
B1|beach|Build a big sandcastle / and decorate it with shells.|Xây một lâu đài cát lớn / và trang trí bằng vỏ sò.|dig:🏰>put:🐚|build,sandcastle,decorate|
B1|mountain|Zip up your jacket / because the wind is freezing.|Kéo khóa áo khoác / vì gió lạnh buốt.|necks:🧥>cold:💨|zip up,jacket,wind|
B1|bedroom|Pack three T-shirts / and don't forget your toothbrush.|Xếp ba cái áo thun / và đừng quên bàn chải đánh răng.|plantd:👕>take:🪥|T-shirt,forget,toothbrush|
B1|busstop|Buy a ticket / and keep it until you get off.|Mua một vé / và giữ nó đến khi xuống xe.|giveit:🎫>show:🎫|ticket,until,get off|
B1|kitchen|Turn off the stove / before you leave the kitchen.|Tắt bếp / trước khi bạn rời nhà bếp.|press:🔥>walk:🚪|stove,leave,kitchen|
B1|mall|Return the broken headphones / and ask for a refund.|Trả lại tai nghe hỏng / và xin hoàn tiền.|giveit:🎧>raise:💵|broken,headphones,refund|
B1|market|Take a basket / and find the fruit section.|Lấy một cái giỏ / và tìm khu trái cây.|take:🧺>lookb:🍎|take,basket,fruit|
B1|bedroom|Take off your jacket / and hang it in the wardrobe.|Cởi áo khoác ra / và treo vào tủ quần áo.|necks:🧥>pick:🧥|take off,jacket,wardrobe|
B1|living|Bring me the blue blanket / and turn on the heater.|Mang cho tôi cái chăn xanh / và bật máy sưởi lên.|carry:🧣>press:🌡️|bring,blue,heater|
B1|kitchen|Go downstairs / and see what is making that noise.|Xuống nhà / và xem cái gì gây ra tiếng động đó.|walk:🪜>scared:🐭|go downstairs,noise|
B1|hospital|Clean the wound / and cover it with a bandage.|Rửa vết thương / và băng lại.|spray:🧴>wrap:🩹|wound,cover,bandage|
B1|airport|Show your ticket / and put your bag on the scale.|Xuất trình vé / và đặt túi lên cân.|show:🎫>plantd:🧳|show,ticket,scale|
B1|school|Open your book to page twenty / and read the first paragraph.|Mở sách trang hai mươi / và đọc đoạn đầu tiên.|press:📖>read:📖|book,read,first|
B1|living|Find the remote control / and turn on the news.|Tìm cái điều khiển từ xa / và bật tin tức lên.|crouch:📱>press:📺|remote control,turn on,news|
B1|mall|Meet your friend at the entrance / and go to the cinema.|Gặp bạn ở lối vào / và đi xem phim.|wave:🚪>walk:🎬|meet,entrance,cinema|
B1|garden|Give the dog a bath / and dry him with a towel.|Tắm cho chó / và lau khô nó bằng khăn.|washpet:🐕>petu:🐕|give,dog,towel|
B1|porch|Lock the door / and put the key in your pocket.|Khóa cửa / và bỏ chìa khóa vào túi.|press:🔒>belly:🔑|lock,key,pocket|
B1|desert|Climb the sand dune / and wave to your friends.|Leo lên đồi cát / và vẫy tay chào bạn bè.|climb:🏜️>wave:👋|climb,sand dune,friend|
B1|living|Look under the sofa / and find the missing sock.|Nhìn dưới ghế sofa / và tìm chiếc tất bị mất.|crouch:🔦>show:🧦|under,sofa,missing|
B1|mall|Find a seat in the food court / and order some noodles.|Tìm chỗ ngồi ở khu ẩm thực / và gọi một ít mì.|lookb:🪑>raise:🍜|seat,food court,order|
B1|forest|Follow the path / until you see a wooden bridge.|Đi theo con đường / cho đến khi thấy cây cầu gỗ.|walk:🌲>point:🌉|path,wooden,bridge|
B1|hospital|Tell the nurse your name / and sit in the waiting room.|Nói tên của bạn cho y tá / và ngồi ở phòng chờ.|talk:👩‍⚕️>watch:🕒|nurse,name,waiting room|
B1|beach|Put on some sunscreen / before you lie in the sun.|Thoa kem chống nắng / trước khi nằm phơi nắng.|rubb:🧴>lie:☀️|sunscreen,before,lie|
B1|living|Pick up the toys / and put them in the box.|Nhặt đồ chơi lên / và bỏ vào trong hộp.|take:🧸>put:📦|pick up,toy,box|
B1|clothes|Take the shirt to the fitting room / and check the size.|Mang áo vào phòng thử / và kiểm tra cỡ.|carry:👕>look:🏷️|shirt,fitting room,size|
B1|bathroom|Rinse the soap off your hands / and turn off the tap.|Rửa sạch xà phòng trên tay / và khóa vòi nước.|rubb:🧼>screw:🚰|rinse,soap,tap|
B1|porch|Find your shoes / and leave them beside the front door.|Tìm giày của bạn / và để chúng cạnh cửa trước.|crouch:👟>put:👟|shoes,beside,front|
B1|school|Run around the track twice / and drink some water.|Chạy quanh sân hai vòng / và uống nước.|run:🏃>drink:💧|run,twice,drink|
B1|cave|Hold the handrail / and walk down the steps.|Bám vào tay vịn / và đi xuống bậc thang.|hang1:🪜>walk:🪜|handrail,steps|
B1|living|Dust the bookshelf / and put the books back in order.|Phủi bụi kệ sách / và xếp lại sách theo thứ tự.|wipeh:📚>stack:📕|dust,bookshelf,book|
B1|forest|Don't eat those berries / because they may be poisonous.|Đừng ăn mấy quả mọng đó / vì chúng có thể có độc.|nono:🫐>sigh:🚫|berry,because,poisonous|
B1|porch|Wait for the delivery man / and sign for the parcel.|Chờ người giao hàng / và ký nhận bưu kiện.|bored:📦>write:🖊️|delivery man,sign for,parcel|
B1|hospital|Fill in the form / and give it to the receptionist.|Điền vào mẫu đơn / và đưa cho lễ tân.|write:📋>giveit:📋|fill in,form,receptionist|
B1|zoo|Look at the giraffe / and read the information sign.|Nhìn hươu cao cổ / và đọc bảng thông tin.|look:🦒>read:🪧|look at,giraffe,read|
B1|bedroom|Put your phone away / and read a book for ten minutes.|Cất điện thoại đi / và đọc sách mười phút.|press:📱>read:📖|phone,book,ten|
B1|station|Put your backpack on the rack / and sit by the window.|Để ba lô lên giá / và ngồi cạnh cửa sổ.|pick:🎒>watch:🪟|backpack,sit,window|
B1|beach|Take off your sandals / and walk along the water.|Cởi dép ra / và đi dọc mép nước.|tie:🩴>walk:🌊|take off,sandals,water|
B1|hospital|Bring some flowers / to your friend in the hospital.|Mang hoa / đến cho bạn bạn trong bệnh viện.|carry:💐>giveit:💐|bring,flower,hospital|
B1|airport|Take off your shoes / and walk through the scanner.|Cởi giày ra / và đi qua máy quét.|tie:👟>hands:🛂|take off,shoes,scanner|
B1|cave|Touch the wall / and tell me how it feels.|Chạm vào vách / và nói tôi biết cảm giác thế nào.|press:🪨>cold:🥶|touch,tell,feel|
B1|living|Wrap the present / and hide it behind the sofa.|Gói món quà / rồi giấu nó sau ghế sofa.|wrap:🎁>hide:🛋️|wrap,present,hide|
B1|clothes|Compare the two jackets / and buy the lighter one.|So sánh hai cái áo khoác / và mua cái nhẹ hơn.|lookb:🧥>giveit:💳|compare,jacket,lighter|
B1|market|Compare the two prices / and buy the cheaper one.|So sánh hai mức giá / và mua cái rẻ hơn.|lookb:🏷️>giveit:💵|compare,price,cheaper|
B1|kitchen|Read the recipe first, / then get all the ingredients ready.|Đọc công thức trước, / rồi chuẩn bị sẵn mọi nguyên liệu.|read:📖>stack:🥕|recipe,first,ingredient|
B1|bathroom|Take the medicine from the cabinet / and read the label.|Lấy thuốc trong tủ / và đọc nhãn.|pick:💊>read:💊|medicine,cabinet,label|
B1|beach|Shake the sand off your towel / and pack your bag.|Giũ cát khỏi khăn / và xếp đồ vào túi.|shakeit:🏖️>plantd:👜|shake,sand,towel|
B1|living|Move the chair next to the window / and sit down.|Dời cái ghế đến cạnh cửa sổ / rồi ngồi xuống.|push:🪑>watch:🪟|chair,window,sit|
B1|school|Put your bag under the desk / and take out a pen.|Để cặp dưới bàn / và lấy bút ra.|plantd:🎒>take:🖊️|under,take out,pen|
B1|busstop|Say hello to your new classmate / and ask her name.|Chào bạn học mới / và hỏi tên bạn ấy.|wave:👧>npc:👧|say hello,classmate,name|@Lan~Hi! I'm Ben. What's your name?~Hi Ben! I'm Lan.
B1|park|Blow up the balloons / and tie them to the tree.|Thổi bóng bay / và buộc vào cây.|blow:🎈>tieh:🎈|blow up,balloon,tree|
B1|restaurant|Try the local dish / and tell me what you think.|Thử món địa phương / và nói tôi biết bạn nghĩ gì.|eat:🍜>thumb:👍|try,local,dish|
B1|kitchen|Heat the leftovers / but be careful with the hot plate.|Hâm nóng đồ ăn thừa / nhưng cẩn thận với cái đĩa nóng.|oven:🍲>hot:🍽️|heat,leftovers,careful|
B1|market|Weigh the grapes / and stick the price on the bag.|Cân nho / và dán giá lên túi.|balance:🍇>press:🏷️|weigh,grape,price|
B1|zoo|Hold on to your hat / because it is very windy.|Giữ chặt mũ của bạn / vì trời rất gió.|wear:👒>umb:☂️|hold on to,hat,windy|
B1|park|Spread the blanket on the grass / and open the lunch box.|Trải chăn lên cỏ / và mở hộp cơm trưa.|plantd:🧺>openg:🍱|spread,grass,lunch|
B1|desert|Shake out your boots / because there may be a scorpion.|Giũ đôi ủng của bạn / vì có thể có bọ cạp.|shakeit:🥾>scared:🦂|shake,boots,scorpion|
B1|kitchen|Mix the flour with two eggs / and knead the dough.|Trộn bột mì với hai quả trứng / rồi nhào bột.|stir:🥚>knead:🫓|mix,flour,knead|
B1|clothes|Try on the black shoes / and walk around the shop.|Thử đôi giày đen / và đi quanh cửa hàng.|tie:👞>walk:👞|try on,black,shop|
B1|market|Put the heavy things in first / and the eggs on top.|Bỏ đồ nặng vào trước / và để trứng lên trên.|plantd:🥫>put:🥚|heavy,first,egg|
B1|bathroom|Fill the bathtub with warm water / and add some bubbles.|Xả đầy nước ấm vào bồn / và thêm một ít bọt.|pour:🛁>blow:🫧|bathtub,warm,add|
B1|park|Pick up the litter / and put it in the bin.|Nhặt rác lên / và bỏ vào thùng.|take:🥤>put:🗑️|pick up,litter,bin|
B1|kitchen|Fill the bottle with cold water / and put it in the fridge.|Đổ đầy nước lạnh vào chai / rồi cất vào tủ lạnh.|pour:🍶>press:🍶|bottle,cold,fridge|
B1|camp|Pour water on the fire / before you go to sleep.|Đổ nước lên đống lửa / trước khi đi ngủ.|pour:🔥>snooze:⛺|pour,fire,go to sleep|
B1|busstop|Help the old man / carry his bag onto the bus.|Giúp ông cụ / mang túi lên xe buýt.|wave:👴>carry:👜|help,carry,bus|
B1|restaurant|Put the napkin on your lap / and wait for the food.|Đặt khăn ăn lên đùi / và chờ món.|fold:🧻>bored:🍽️|napkin,lap,food|
B1|mall|Buy a gift for your sister / and ask them to wrap it.|Mua quà cho em gái / và nhờ họ gói lại.|giveit:🎁>raise:🎀|gift,sister,wrap|
B1|kitchen|Put on an apron / and help your father cook dinner.|Đeo tạp dề / và giúp bố nấu bữa tối.|tieh:👕>stir:🍲|apron,father,cook|
B1|camp|Keep the food in the car / so bears can't find it.|Để đồ ăn trong xe / để gấu không tìm thấy.|carry:🍱>scared:🐻|food,car,bear|
B1|market|Check the date on the yogurt / before you buy it.|Kiểm tra ngày trên hộp sữa chua / trước khi mua.|look2:🥛>giveit:💵|check,date,yogurt|
B1|living|Put the puzzle pieces on the floor / and start with the corners.|Đổ các mảnh ghép ra sàn / và bắt đầu từ các góc.|plantd:🧩>nails:🧩|puzzle,floor,corner|
B1|bathroom|Put the dirty clothes in the washing machine / and press the button.|Bỏ quần áo bẩn vào máy giặt / và nhấn nút.|plantd:👕>press:🔘|dirty,washing machine,press|
B1|kitchen|Taste the soup / and add more pepper if it needs it.|Nếm súp / và thêm tiêu nếu cần.|eat:🥄>sprink:🌶️|taste,soup,pepper|
B1|safari|Take a photo of the hippo / but don't go too close.|Chụp ảnh hà mã / nhưng đừng lại quá gần.|photo:📷>nono:🦛|take a photo,hippo,too|
B1|mall|Take the lift down / and meet me in the parking lot.|Đi thang máy xuống / và gặp tôi ở bãi đỗ xe.|press:🛗>walk:🚗|take,meet,parking lot|
B1|mountain|Take a picture of the view / and send it to your mom.|Chụp ảnh phong cảnh / và gửi cho mẹ.|photo:📷>text:💬|view,send,mom|
B1|living|Hang the picture above the sofa / and make sure it is straight.|Treo bức tranh phía trên ghế sofa / và đảm bảo nó thẳng.|hammer:🖼️>look:🖼️|picture,make sure,straight|
B1|kitchen|Make yourself a cheese sandwich / and eat it at the table.|Tự làm một cái bánh mì phô mai / và ăn ở bàn.|stack:🧀>eat:🥪|cheese,sandwich,table|
B1|mall|Take the escalator to the second floor / and look for the bookstore.|Đi thang cuốn lên tầng hai / và tìm hiệu sách.|stairs:🛗>lookb:📚|escalator,look for,bookstore|
B1|kitchen|Take the milk out of the refrigerator / and put it on the kitchen counter.|Lấy sữa ra khỏi tủ lạnh / rồi đặt lên kệ bếp.|take:🥛>put:🥛|milk,refrigerator,counter|
B1|kitchen|Put the cake in the oven / and set the timer for thirty minutes.|Cho bánh vào lò / và hẹn giờ ba mươi phút.|oven:🎂>press:⏲️|cake,oven,timer|
B2|forest|Leave nothing behind / except your footprints.|Đừng để lại gì / ngoài dấu chân của bạn.|take:🥤>walk:👣|leave,except,footprint|
B2|park|Teach the parrot / to say something polite.|Dạy con vẹt / nói điều gì đó lịch sự.|petp:🦜>laugh:🦜|teach,something,polite|
B2|cave|Work out / what the ancient drawing means.|Tìm hiểu xem / bức vẽ cổ xưa có nghĩa là gì.|look:🖼️>think:📜|work out,ancient,drawing|
B2|beach|Write a postcard / describing what you did today.|Viết một tấm bưu thiếp / mô tả bạn đã làm gì hôm nay.|write:🏖️>giveit:📮|write,postcard,describe|
B2|living|Assemble the chair / without looking at the instructions.|Lắp ráp cái ghế / mà không nhìn hướng dẫn.|screw:🪑>sitbounce:🪑|assemble,without,instructions|
B2|forest|Freeze, / because a snake is crossing the path.|Đứng yên, / vì một con rắn đang băng qua đường.|freeze:🐍>sigh:😮‍💨|freeze,snake,path|
B2|park|Organize a picnic / where everyone brings one dish.|Tổ chức buổi dã ngoại / nơi mỗi người mang một món.|phone:🧺>eat:🍱|organize,picnic,dish|
B2|desert|Protect your face / as the sandstorm approaches.|Che mặt lại / khi bão cát đang đến gần.|necks:🧣>covere:🌪️|protect,face,sandstorm|
B2|garden|Grow vegetables from seeds / rather than buying them.|Trồng rau từ hạt / thay vì mua.|plantd:🌱>pour:🌱|grow,vegetables,rather than|
B2|porch|Repair the doorbell, / which hasn't worked for weeks.|Sửa chuông cửa, / cái đã hỏng mấy tuần nay.|screw:🔔>press:🔔|repair,doorbell,week|
B2|living|Untangle the headphones / before you put them away.|Gỡ rối tai nghe / trước khi cất đi.|nails:🎧>put:🎧|untangle,headphones,before|
B2|bedroom|Turn your old T-shirt / into something useful.|Biến chiếc áo thun cũ / thành thứ gì đó hữu ích.|cutp:👕>show:👜|T-shirt,something,useful|
B2|park|Keep running / even if your legs feel tired.|Cứ chạy tiếp / dù chân bạn thấy mỏi.|run:👟>wipef:💦|even if,feel,tired|
B2|forest|Identify the bird / by the sound it makes.|Nhận ra loài chim / qua âm thanh của nó.|listen:🐦>look2:📗|identify,bird,sound|
B2|school|Summarize the article / in no more than three sentences.|Tóm tắt bài báo / trong tối đa ba câu.|read:📰>write:✍️|summarize,article,sentence|
B2|clothes|Pick something more colorful / than what you usually wear.|Chọn thứ gì đó nhiều màu sắc hơn / đồ bạn thường mặc.|pick:👚>dance:🌈|something,colorful,wear|
B2|zoo|Imitate three animals / and let your friends guess them.|Bắt chước ba con vật / và để bạn bè đoán.|waddle:🐧>chest:🦍>froghop:🐸|imitate,animal,guess|
B2|restaurant|Try eating with your left hand / without dropping anything.|Thử ăn bằng tay trái / mà không làm rơi gì.|eat:🥢>proud:🍚|hand,without,drop|
B2|bathroom|Clean the drain, / which is blocked with hair.|Thông ống thoát nước, / đang bị tóc làm tắc.|crouch:🕳️>pull:🪠|clean,drain,hair|
B2|school|Persuade the class / to recycle more plastic.|Thuyết phục cả lớp / tái chế nhiều nhựa hơn.|talk:♻️>point:♻️|persuade,class,plastic|
B2|living|Speak only in whispers / until the baby wakes up.|Chỉ nói thầm / cho đến khi em bé thức dậy.|whisper:🤫>wave:👶|whisper,until,wake up|
B2|station|Ask a stranger for directions / to the nearest bank.|Hỏi đường một người lạ / đến ngân hàng gần nhất.|wave:🏦>npc:🗺️|stranger,nearest,bank|@Stranger~Excuse me, how do I get to the nearest bank?~Go straight and turn left at the lights.
B2|bedroom|Hide the present / somewhere your sister would never look.|Giấu món quà / ở nơi em gái bạn sẽ không bao giờ tìm.|lookb:🎁>plantd:🎁|present,somewhere,sister|
B2|park|Introduce your two best friends / to each other.|Giới thiệu hai người bạn thân nhất / với nhau.|wave:🧑‍🤝‍🧑>npc:👋|introduce,best,to each other|@Mai~Mai, this is Tom. Tom, this is Mai.~Nice to meet you, Tom!
B2|kitchen|Instead of ordering pizza, / prepare something healthy for dinner.|Thay vì gọi pizza, / hãy chuẩn bị món gì đó tốt cho sức khỏe cho bữa tối.|nono:🍕>stir:🥗|instead of,prepare,healthy|
B2|restaurant|This isn't what you ordered, / so politely send it back.|Đây không phải món bạn gọi, / nên hãy lịch sự trả lại.|look2:🍲>npc:🍲|order,politely,send|@Waiter~Excuse me, I think I ordered the pasta.~I'm so sorry! I'll bring it right away.
B2|clothes|Find an outfit / that is suitable for a wedding.|Tìm một bộ trang phục / phù hợp cho đám cưới.|look2:👗>proud:👔|outfit,suitable for,wedding|
B2|zoo|One of the penguins is missing, / so count them again.|Thiếu một con chim cánh cụt, / nên hãy đếm lại.|count:🐧>point:🐧|penguin,missing,count|
B2|living|Measure the wall / before you order a new sofa.|Đo bức tường / trước khi đặt mua ghế sofa mới.|measure:📏>type:💻|measure,wall,sofa|
B2|mall|Ask for an exchange / if the shoes don't fit.|Yêu cầu đổi hàng / nếu đôi giày không vừa.|tie:👟>giveit:👟|exchange,if,fit|
B2|camp|Look at the leaf more closely / by using a magnifying glass.|Quan sát chiếc lá kỹ hơn / bằng cách dùng kính lúp.|look2:🍃>look2:🔍|leaf,use,magnifying glass|
B2|kitchen|Put on your goggles / before you peel the onions.|Đeo kính bảo hộ vào / trước khi bóc vỏ hành.|face:🥽>peel:🧅|put on,goggles,onion|
B2|zoo|Guess which animal is making that noise / without looking.|Đoán xem con vật nào kêu / mà không nhìn.|covere:🙈>listen:🐘|guess,animal,without|
B2|living|Teach your grandfather / how to make a video call.|Dạy ông của bạn / cách gọi video.|point:📱>wave:👴|teach,grandfather,call|
B2|beach|Rescue the turtle / that is trapped in the net.|Giải cứu con rùa / bị mắc trong lưới.|crouch:🐢>snipd:🐢|rescue,turtle,trapped|
B2|school|Imagine you are the president / and give a one-minute speech.|Tưởng tượng bạn là tổng thống / và phát biểu một phút.|proud:🎖️>talk:🎤|imagine,president,speech|
B2|bathroom|We've run out of shampoo, / so use soap for now.|Chúng ta hết dầu gội rồi, / nên tạm dùng xà phòng.|look2:🧴>rubb:🧼|run out of,shampoo,for now|
B2|restaurant|Split the bill equally / among the five of you.|Chia đều hóa đơn / cho năm người.|count:🧾>giveit:💵|split,bill,equally|
B2|busstop|Hold the pole tightly / because the driver brakes suddenly.|Nắm chặt cột / vì tài xế hay phanh gấp.|hang1:🚌>slip:🛑|pole,tightly,driver|
B2|bedroom|Organize your closet by color, / starting with the darkest clothes.|Sắp xếp tủ đồ theo màu, / bắt đầu từ đồ tối màu nhất.|pick:👗>stack:👖|organize,closet,start|
B2|airport|Change some money / before you leave the arrivals hall.|Đổi ít tiền / trước khi rời sảnh đến.|giveit:💵>walk:🚪|change,money,before|
B2|hospital|Reschedule your appointment / because you can't come on Monday.|Dời lịch hẹn / vì bạn không thể đến vào thứ Hai.|look2:📅>npc:📅|reschedule,appointment,because|@Receptionist~Could I move my appointment to Tuesday?~Yes, ten o'clock is free.
B2|safari|Record everything you see / for the wildlife report.|Ghi lại mọi thứ bạn thấy / cho báo cáo động vật hoang dã.|look:🦒>write:📋|record,wildlife,report|
B2|camp|Tell a story so funny / that everybody laughs out loud.|Kể một câu chuyện hài / đến mức ai cũng cười to.|talk:📖>laugh:😂|story,funny,laugh|
B2|kitchen|Since the dishwasher is broken, / wash everything by hand.|Vì máy rửa chén bị hỏng, / hãy rửa mọi thứ bằng tay.|crouch:🍽️>scrub:🍽️|since,broken,by hand|
B2|desert|Travel early in the morning / to avoid the heat.|Đi vào sáng sớm / để tránh nóng.|walk:🌅>sigh:🌡️|early,avoid,heat|
B2|restaurant|Recommend a dish / to someone who doesn't eat meat.|Gợi ý một món / cho người không ăn thịt.|read:📋>npc:🥗|recommend,dish,meat|@Friend~You should try the mushroom noodles.~That sounds delicious!
B2|clothes|These jeans are too long, / so have them shortened.|Quần jean này dài quá, / nên hãy nhờ người cắt ngắn.|look2:👖>giveit:👖|jeans,too,shorten|
B2|camp|Trade your last cookie / for a warmer sleeping bag.|Đổi cái bánh quy cuối cùng / lấy túi ngủ ấm hơn.|giveit:🍪>hugp:🛌|trade,last,sleeping bag|
B2|safari|Keep your voice down / unless you want to attract the lions.|Nói nhỏ thôi / trừ khi bạn muốn thu hút sư tử.|whisper:🦁>scared:🦁|voice,unless,attract|
B2|beach|Wear your goggles / so that you can see the fish clearly.|Đeo kính bơi / để bạn có thể nhìn rõ đàn cá.|face:🥽>swim:🐠|goggles,clearly|
B2|mountain|Breathe slowly, / since there is less oxygen up here.|Thở chậm thôi, / vì trên này ít ô-xy hơn.|breathe:🏔️>sigh:🌬️|breathe,since,less|
B2|clothes|Dress as warmly as you can / without looking like a snowman.|Mặc ấm hết mức có thể / mà không giống người tuyết.|necks:🧥>waddle:⛄|without,look,snowman|
B2|busstop|Let the passengers get off / before you get on.|Để hành khách xuống / trước khi bạn lên.|halt:🚌>stairs:🚌|passenger,get off,before|
B2|station|The ticket machine rejected your card, / so pay in cash instead.|Máy bán vé không nhận thẻ của bạn, / nên hãy trả bằng tiền mặt.|press:💳>giveit:💵|card,pay,cash|
B2|mall|Figure out how to use the massage chair / and enjoy it.|Tìm cách dùng ghế mát-xa / và tận hưởng nó.|press:💺>sigh:😌|figure out,massage chair,enjoy|
B2|mountain|Reach the top before sunrise / and plant our flag.|Lên đến đỉnh trước bình minh / và cắm cờ của chúng ta.|climb:🏔️>show:🚩|reach,sunrise,flag|
B2|market|Use your own bag / so that we waste less plastic.|Dùng túi của riêng bạn / để ta lãng phí ít nhựa hơn.|show:👜>plantd:🥕|waste,less,plastic|
B2|park|Meditate for a minute / in spite of the noise around you.|Thiền một phút / bất chấp tiếng ồn xung quanh.|yoga:🧘>breathe:🍃|meditate,in spite of,noise|
B2|busstop|Count how many red cars pass / while you are waiting.|Đếm xem bao nhiêu xe đỏ chạy qua / trong khi bạn chờ.|count:🚗>point:🚗|red,car,wait|
B2|school|Find the mistake in this equation / and correct it.|Tìm lỗi trong phương trình này / và sửa lại.|look2:➗>write:✏️|mistake,equation,correct|
B2|living|Call your landlord / and explain that the heater has stopped working.|Gọi chủ nhà / và giải thích rằng máy sưởi đã ngừng chạy.|cold:🌡️>phone:📞|call,landlord,heater|~Hello, the heater has stopped working. Could you send someone?
B2|market|You were given too much change, / so return the extra money.|Bạn được thối dư tiền, / nên hãy trả lại số tiền thừa.|count:💵>giveit:💵|change,return,extra|
B2|airport|Your suitcase is two kilos too heavy, / so take something out.|Vali của bạn nặng quá hai ký, / nên hãy lấy bớt ra.|balance:🧳>take:👕|suitcase,too,heavy|
B2|bedroom|Try to remember / where you last saw your passport.|Cố nhớ xem / lần cuối bạn thấy hộ chiếu ở đâu.|think:🛂>lookb:🛂|remember,last,passport|
B2|bathroom|Wait your turn, / as someone is already in the shower.|Chờ đến lượt bạn, / vì có người đang tắm rồi.|bored:🚿>knock:🚪|wait,turn,already|
B2|kitchen|If the milk smells strange, / pour it down the sink.|Nếu sữa có mùi lạ, / hãy đổ nó xuống bồn rửa.|sniff:🥛>pour:🥛|milk,strange,sink|
B2|park|Challenge your friend to a race, / but let him win.|Thách bạn chạy đua, / nhưng hãy để bạn ấy thắng.|run:🏁>clap:🏆|challenge,friend,race|
B2|airport|Your ears hurt during landing, / so chew some gum or swallow.|Tai bạn đau khi hạ cánh, / nên hãy nhai kẹo cao su hoặc nuốt.|ear:👂>chew:🍬|hurt,land,chew|
B2|cave|Walk through the tunnel / without touching the walls.|Đi qua đường hầm / mà không chạm vào vách.|walk:🔦>look2:🔦|tunnel|
B2|hospital|Phone the clinic / and make an appointment for Friday.|Gọi phòng khám / và đặt lịch hẹn vào thứ Sáu.|phone:📞>write:📅|phone,clinic,make an appointment|~I'd like to make an appointment for Friday, please.
B2|busstop|Give directions to the tourist / who is looking for the museum.|Chỉ đường cho du khách / đang tìm bảo tàng.|npc:🗺️>point:🏛️|give directions,tourist,museum|@Tourist~The museum? Take bus five and get off at the park.~Thank you so much!
B2|zoo|Although the crocodile looks asleep, / don't get any closer.|Dù con cá sấu trông như đang ngủ, / đừng lại gần thêm.|sneak:🐊>scared:🐊|although,crocodile,asleep|
B2|airport|Report your missing luggage / and describe what it looks like.|Báo mất hành lý / và mô tả nó trông thế nào.|lookb:🧳>npc:🧳|report,missing,luggage|@Clerk~My suitcase hasn't arrived. It's blue with a red ribbon.~Let me check the system for you.
B2|mountain|Test each rock / before you put your weight on it.|Thử từng tảng đá / trước khi dồn trọng lượng lên.|press:🪨>climb:🪨|test,rock,weight|
B2|hospital|Describe your symptoms clearly / so that the doctor can help you.|Mô tả rõ triệu chứng / để bác sĩ có thể giúp bạn.|npc:🩺>breathe:🌬️|symptom,clearly,doctor|@Doctor~I've had a headache since yesterday.~I see. Did you hit your head?
B2|school|If you don't understand the question, / ask your teacher to repeat it.|Nếu không hiểu câu hỏi, / hãy nhờ giáo viên nhắc lại.|think:❓>raise:✋|if,question,teacher|
B2|camp|There are only three marshmallows left, / so share them equally.|Chỉ còn ba viên kẹo dẻo, / nên hãy chia đều cho mọi người.|count:🍡>giveit:🍡|marshmallow,share,equally|
B2|airport|Run to gate thirty / because they are making the final call.|Chạy đến cổng ba mươi / vì họ đang gọi lần cuối.|listen:📢>run:🛫|run,gate,final|
B2|mountain|The path is closed today, / so look for a safer route.|Hôm nay lối đi bị đóng, / nên hãy tìm con đường an toàn hơn.|halt:🚧>read:🗺️|closed,look for,route|
B2|hospital|Stay calm / and help the injured cyclist sit down.|Giữ bình tĩnh / và giúp người đi xe đạp bị thương ngồi xuống.|breathe:🚲>wrap:🩹|stay calm,injured,cyclist|
B2|mall|Find a birthday gift / that costs less than twenty dollars.|Tìm một món quà sinh nhật / có giá dưới hai mươi đô.|lookb:🎁>look2:🏷️|find,gift,dollar|
B2|bedroom|Donate the clothes you no longer wear / instead of throwing them away.|Quyên góp quần áo bạn không còn mặc / thay vì vứt chúng đi.|plantd:👕>giveit:📦|donate,no longer,instead of|
B2|porch|A storm is coming, / so bring in everything that could blow away.|Bão sắp đến, / nên hãy mang vào mọi thứ có thể bị thổi bay.|lookup:⛈️>carry:🪑|storm,bring in,blow|
B2|garden|Turn the kitchen waste into compost / to feed the soil.|Biến rác nhà bếp thành phân hữu cơ / để nuôi đất.|pour:🍌>dig:🪱|waste,compost,soil|
B2|hospital|Visiting hours end at eight, / so say goodbye to your grandfather.|Giờ thăm bệnh kết thúc lúc tám giờ, / nên hãy tạm biệt ông.|bored:🕗>hugp:👴|hour,say goodbye,grandfather|
B2|park|The ducks look very hungry, / so feed them some healthy grain.|Lũ vịt trông rất đói, / nên hãy cho chúng ăn ít hạt tốt cho sức khỏe.|look:🦆>feed:🦆|duck,feed,healthy|
B2|living|Water the plants while I'm away, / but don't give them too much.|Tưới cây khi tôi đi vắng, / nhưng đừng tưới quá nhiều.|pour:🪴>nono:💧|plant,away,too|
B2|zoo|Learn three facts about snakes / and share them with a visitor.|Học ba điều về loài rắn / và chia sẻ với một du khách.|read:🐍>talk:🐍|learn,snake,visitor|
B2|mountain|Melt some snow over the stove / if you run out of water.|Nấu chảy tuyết trên bếp / nếu bạn hết nước.|dig:❄️>stir:🫕|melt,snow,run out of|
B2|hospital|Cheer up the sick children / by acting like a clown.|Làm các em bé bệnh vui lên / bằng cách đóng vai chú hề.|juggle:🤹>laugh:🤡|cheer up,children,clown|
B2|park|Someone has dropped a phone, / so run after them and return it.|Ai đó làm rơi điện thoại, / nên hãy chạy theo và trả lại.|take:📱>run:📱|drop,run,return|
B2|living|Pretend to be a statue / until someone says your name.|Giả vờ làm tượng / cho đến khi có người gọi tên bạn.|freeze:🗿>laugh:😄|pretend,until,name|
B2|zoo|The sun is very bright today, / so put on your sunglasses and find some shade.|Hôm nay nắng rất gắt, / nên hãy đeo kính râm và tìm bóng râm.|wipef:☀️>face:🕶️>watch:🌳|bright,put on,sunglasses|
B2|airport|Your flight has been delayed, / so find somewhere comfortable to rest.|Chuyến bay bị hoãn, / nên hãy tìm chỗ thoải mái để nghỉ.|lookb:✈️>snoozes:💺|delay,comfortable,rest|
B2|hospital|Don't stop taking the medicine / even though you feel better.|Đừng ngưng uống thuốc / dù bạn thấy khỏe hơn.|flex:💪>drink:💊|medicine,even though,feel|
B2|camp|Hang the food high in a tree / to keep animals away.|Treo đồ ăn cao trên cây / để tránh thú vật.|tieh:🪢>pick:🍱|food,high,animal|
B2|living|The remote isn't working, / so replace the batteries and test it.|Điều khiển không hoạt động, / nên hãy thay pin và thử lại.|press:📺>nails:🔋>press:📺|remote,work,replace|
B2|bedroom|Pack as lightly as possible, / but bring something warm just in case.|Xếp đồ càng gọn càng tốt, / nhưng mang theo đồ ấm để phòng khi cần.|plantd:🧳>necks:🧣|bring,warm,just in case|
B2|mountain|The weather is getting worse, / so turn back before it's too late.|Thời tiết đang xấu đi, / nên hãy quay lại trước khi quá muộn.|lookup:🌨️>walk:↩️|weather,turn back,late|
B2|kitchen|Double the recipe, / since eight people are coming for dinner.|Tăng gấp đôi công thức, / vì có tám người đến ăn tối.|write:📖>stir:🍲|double,since,dinner|
B2|beach|Don't swim beyond the red flag / because the current is dangerous.|Đừng bơi quá lá cờ đỏ / vì dòng nước nguy hiểm.|nono:🚩>look:🌊|red,current,dangerous|
B2|mall|Meet us by the fountain / in case we get separated.|Gặp chúng tôi cạnh đài phun nước / phòng khi bị lạc nhau.|walk:⛲>wave:⛲|meet,fountain,in case|
B2|living|Figure out why the internet is slow / and restart the router.|Tìm hiểu tại sao mạng chậm / và khởi động lại bộ định tuyến.|think:🌐>press:📶|figure out,slow,restart|
B2|market|Read the ingredients / to make sure there are no nuts.|Đọc thành phần / để chắc rằng không có hạt.|read:🥫>nono:🥜|ingredient,make sure,nuts|
B2|station|Keep an eye on my luggage / while I buy a ticket.|Trông hành lý giúp tôi / trong khi tôi mua vé.|look:🧳>salute:🧳|keep an eye on,luggage,while|
B2|school|Prepare for the exam / by testing yourself rather than rereading your notes.|Ôn thi / bằng cách tự kiểm tra thay vì đọc lại vở.|think:📝>write:✅|prepare,test,rather than|
B2|bedroom|The room is freezing, / so find another blanket and close the window.|Phòng lạnh cóng, / nên hãy tìm thêm chăn và đóng cửa sổ.|cold:🥶>take:🛏️>press:🪟|room,freezing,blanket|
B2|restaurant|Tell the waiter that you're allergic to peanuts / before you order.|Nói với phục vụ rằng bạn dị ứng đậu phộng / trước khi gọi món.|npc:🥜>read:📋|waiter,allergic to,peanut|@Waiter~I'm allergic to peanuts. Which dishes are safe?~The chicken and the salad are both safe.
B2|hospital|The patient can't reach the water, / so hold the glass for him.|Bệnh nhân không với tới nước, / nên hãy cầm ly giúp anh ấy.|take:🥛>giveit:🥛|patient,reach,glass|
B2|porch|Shovel the snow off the steps / so that nobody slips.|Xúc tuyết khỏi bậc thềm / để không ai bị trượt.|dig:❄️>stairs:🥾|shovel,nobody,slip|
B2|school|Take responsibility for the broken window / and apologize to the principal.|Nhận trách nhiệm về cửa sổ vỡ / và xin lỗi hiệu trưởng.|raise:🪟>bow:🙇|responsibility,apologize,principal|
B2|bedroom|If you can't sleep, / write down whatever is worrying you.|Nếu không ngủ được, / hãy viết ra điều đang làm bạn lo.|snooze:🌙>write:📔|if,whatever,worry|
B2|restaurant|The restaurant is fully booked, / so make a reservation for tomorrow.|Nhà hàng kín chỗ rồi, / nên hãy đặt bàn cho ngày mai.|sigh:🍽️>npc:📖|restaurant,fully booked,make a reservation|@Host~Could we book a table for tomorrow evening?~Of course. How many people?
B2|cave|Leave a trail of stones / so that we can find our way back.|Để lại vệt đá / để chúng ta tìm được đường về.|plantd:🪨>walk:🪨|leave,trail,stone|
B2|forest|We aren't sure of the way, / so stay together and check the map.|Chúng ta không chắc đường đi, / nên hãy ở cạnh nhau và xem bản đồ.|lookb:🧭>wave:👋>read:🗺️|stay together,map|
B2|school|Make a paper plane / that can fly across the whole classroom.|Gấp một chiếc máy bay giấy / có thể bay ngang cả lớp.|fold:📄>toss:✈️|paper plane,fly,across|
B2|bedroom|Keep a diary / and describe the best part of your day.|Viết nhật ký / và mô tả phần tuyệt nhất trong ngày.|write:📔>proud:🌟|diary,best,part|
B2|garden|The tomatoes are dying / because nobody has watered them, so save them.|Cây cà chua đang chết / vì không ai tưới, nên hãy cứu chúng.|crouch:🍅>pour:🍅|tomato,nobody,save|
B2|porch|The neighbor's dog has escaped, / so catch it and take it home.|Chó nhà hàng xóm sổng ra rồi, / nên hãy bắt nó và đưa về nhà.|runpet:🐕>walkpet:🐕|dog,catch,home|
B2|hospital|Learn how to do first aid / because it could save a life.|Học cách sơ cứu / vì nó có thể cứu một mạng người.|read:📕>pushup:❤️|learn,first aid,save|
B2|school|Your partner is absent today, / so do the experiment by yourself.|Bạn cùng nhóm vắng hôm nay, / nên hãy tự làm thí nghiệm.|lookb:👥>stir:🧪|absent,experiment,by yourself|
B2|mall|Since the shop is closing soon, / decide quickly which phone case you want.|Vì cửa hàng sắp đóng cửa, / hãy quyết định nhanh bạn muốn ốp điện thoại nào.|look2:📱>point:📱|since,decide,quickly|
B2|garden|Build a scarecrow / that looks scary enough to frighten the birds.|Làm một con bù nhìn / trông đủ đáng sợ để dọa chim.|stack:🎃>spooky:🐦|scarecrow,scary,enough|
B2|restaurant|You forgot your wallet, / so explain it and offer to wash the dishes.|Bạn quên ví rồi, / nên hãy giải thích và đề nghị rửa bát.|surprise:👛>scrub:🍽️|wallet,offer,dishes|
B2|forest|If you meet a bear, / back away slowly without turning around.|Nếu gặp gấu, / hãy lùi lại từ từ mà không quay lưng.|scared:🐻>sneak:🐻|meet,bear,back away|
B2|school|Divide the students into groups of four / and hand out the worksheets.|Chia học sinh thành nhóm bốn người / và phát phiếu bài tập.|count:👥>giveit:📄|divide,hand out,worksheet|
B2|living|Rearrange the furniture / so that there is more space to dance.|Sắp xếp lại đồ đạc / để có thêm chỗ nhảy.|push:🛋️>dance:💃|rearrange,furniture,space|
B2|market|You have only ten dollars, / so plan a dinner for two.|Bạn chỉ có mười đô la, / nên hãy lên kế hoạch bữa tối cho hai người.|count:💵>think:🍝|dollar,plan,dinner|
B2|station|You got on the wrong train, / so get off and go back.|Bạn lên nhầm tàu, / nên hãy xuống và quay lại.|surprise:🚆>walk:↩️|wrong,train,get off|
B2|desert|That lake might not be real, / so don't run towards it.|Cái hồ đó có thể không có thật, / nên đừng chạy về phía nó.|look:🏞️>nono:🏞️|lake,real,run|
B2|camp|Let the fire burn down / before you put the potatoes in it.|Để lửa cháy tàn bớt / trước khi cho khoai vào.|watch:🔥>plantd:🥔|fire,burn,potato|
B2|forest|Build a shelter out of branches / before the rain gets heavier.|Dựng chỗ trú bằng cành cây / trước khi mưa nặng hạt hơn.|stack:🪵>hide:🌧️|shelter,branch,rain|
B2|kitchen|Use the leftover rice from last night / to make fried rice with vegetables.|Dùng cơm nguội tối qua / để làm cơm chiên rau củ.|take:🍚>flippan:🥦|rice,fry,vegetables|
B2|station|The train has already left, / so check when the next one departs.|Tàu đã chạy mất rồi, / nên hãy kiểm tra khi nào chuyến tới khởi hành.|run:🚆>look:🕒|train,already,when|
B2|porch|You've forgotten your key, / so call your family and wait on the porch.|Bạn quên chìa khóa, / nên hãy gọi cho gia đình và chờ ở hiên nhà.|surprise:🔑>phone:📞>bored:🏡|call,family,porch|
B2|cave|There are strange drawings on the wall, / so copy them into your notebook.|Có hình vẽ lạ trên vách, / nên hãy chép vào sổ tay.|look:🖼️>write:📓|strange,wall,copy|
B2|airport|Offer to swap seats / so that the family can sit together.|Đề nghị đổi ghế / để gia đình họ ngồi cạnh nhau.|npc:💺>bow:👨‍👩‍👧|swap,seat,family|@Passenger~Would you like my seat so you can sit together?~That's so kind of you!
B2|kitchen|Let the cake cool down completely / before you decorate it with cream.|Để bánh nguội hẳn / trước khi trang trí bằng kem.|blow:🎂>spread:🍓|cake,before,cream|
B2|living|Choose a movie that everyone will enjoy / and make some popcorn.|Chọn một bộ phim mà ai cũng thích / và làm bắp rang.|look2:🎬>stir:🍿|choose,enjoy,popcorn|
B2|busstop|You've missed the last bus, / so call a taxi or walk home.|Bạn lỡ chuyến xe buýt cuối rồi, / nên hãy gọi taxi hoặc đi bộ về.|run:🚌>phone:🚕|miss,last,taxi|
B2|bedroom|Your alarm didn't go off, / so get dressed as quickly as you can.|Báo thức không reo, / nên hãy mặc đồ nhanh hết mức.|surprise:⏰>necks:👕|go off,get dressed,quickly|
B2|camp|The tent is leaking, / so cover it with a plastic sheet.|Lều bị dột, / nên hãy phủ một tấm nhựa lên.|lookup:💧>umb:⛺|tent,leak,plastic|
B2|kitchen|The jar is stuck, / so run it under hot water and try again.|Cái lọ bị kẹt nắp, / nên hãy xả nước nóng rồi thử lại.|pull:🫙>pour:🫙>screw:🫙|jar,stuck,hot|
B2|park|Take a photo in which everyone is jumping / at the same time.|Chụp một tấm ảnh mọi người đều nhảy lên / cùng một lúc.|jump:📸>photo:📷|take a photo,everyone,at the same time|
B2|school|Ask your classmate to lend you her notes / because you were sick yesterday.|Nhờ bạn cùng lớp cho mượn vở / vì hôm qua bạn bị ốm.|npc:📓>write:📓|lend,sick,yesterday|@Classmate~Could I borrow your notes? I was sick yesterday.~Sure, but give them back tomorrow.
B2|safari|The road is blocked by buffaloes, / so wait patiently until they move.|Đường bị trâu chắn, / nên hãy kiên nhẫn chờ đến khi chúng đi.|halt:🐃>bored:🐃|road,buffalo,patiently|
B2|market|The bag is about to tear, / so support it from the bottom.|Cái túi sắp rách, / nên hãy đỡ từ bên dưới.|look2:🛍️>carry:🛍️|bag,about to,support|
B2|kitchen|Make a shopping list / based on what is missing from the fridge.|Lập danh sách mua sắm / dựa trên những gì còn thiếu trong tủ lạnh.|look:🥬>write:📝|list,based on,fridge|
B2|mall|The toddler won't stop crying, / so distract her with a funny face.|Đứa bé khóc mãi không thôi, / nên hãy làm mặt hài để bé quên đi.|covere:👶>aah:🤪|toddler,distract,funny|
B2|clothes|The zipper is stuck, / so don't force it or it will break.|Khóa kéo bị kẹt, / nên đừng cố kéo mạnh kẻo hỏng.|necks:🧥>nono:🧥|zipper,stuck,force|
B2|desert|We have only one bottle of water left, / so drink it slowly.|Chỉ còn một chai nước, / nên hãy uống từ từ.|look2:💧>drink:💧|bottle,water,drink|
B2|bedroom|You have an interview tomorrow, / so prepare your suit and polish your shoes tonight.|Mai bạn có buổi phỏng vấn, / nên tối nay hãy chuẩn bị vest và đánh giày.|iron:👔>wipeh:👞|interview,suit,polish|
B2|kitchen|Something is burning, / so turn off the oven and open the window.|Có gì đó đang cháy, / nên hãy tắt lò và mở cửa sổ.|sniff:💨>press:🔥>press:🪟|something,burn,oven|
B2|market|Choose a watermelon / by knocking on it and listening to the sound.|Chọn dưa hấu / bằng cách gõ và nghe âm thanh.|knock:🍉>listen:🍉|watermelon,knock on,sound|
B2|clothes|Ask the shop assistant / whether they have this shirt in a larger size.|Hỏi nhân viên cửa hàng / xem có áo này cỡ lớn hơn không.|look2:👕>npc:👕|shop assistant,whether,larger|@Assistant~Excuse me, do you have this shirt in a larger size?~Let me check. Yes, here's a large.
B2|airport|Hold up a sign with her name / so that your guest can find you.|Giơ bảng có tên cô ấy / để khách của bạn tìm được bạn.|show:🪧>wave:👋|hold up,name,guest|
B2|forest|Your phone has no signal, / so use the sun to find north.|Điện thoại không có sóng, / nên hãy dùng mặt trời để tìm hướng bắc.|look2:📵>lookup:☀️|phone,use,sun|
B2|kitchen|Guests are arriving in ten minutes, / so hide the mess and set the table.|Khách đến trong mười phút nữa, / nên hãy giấu đống bừa bộn và bày bàn.|surprise:🕒>push:🧺>stack:🍽️|arrive,mess,set the table|
B2|market|Unless there is a discount, / leave the expensive cheese on the shelf.|Trừ khi có giảm giá, / hãy để phô mai đắt tiền lại trên kệ.|look2:🧀>pick:🧀|unless,discount,expensive|
B2|school|Explain the rules of the game / as if you were talking to a five-year-old.|Giải thích luật chơi / như thể đang nói với đứa trẻ năm tuổi.|talk:🎲>show:🎲|rule,as if,talk to|
B2|living|The power has gone out, / so find the candles in the drawer.|Mất điện rồi, / nên hãy tìm nến trong ngăn kéo.|scared:💡>crouch:🕯️|power,candle,drawer|
B2|cave|The torch is running out of battery, / so save it until we need it.|Đèn pin sắp hết pin, / nên hãy để dành đến khi cần.|aimh:🔦>press:🔦|torch,run out of,battery|
B2|kitchen|You've cut your finger, / so rinse it and put on a plaster.|Bạn bị đứt tay, / nên hãy rửa và dán băng cá nhân.|surprise:🤕>wrist:🩹|finger,rinse,plaster|
B2|market|Go to the supermarket, / buy three apples, / and bring them home.|Đến siêu thị, / mua ba quả táo, / và mang về nhà.|walk:🛒>giveit:🍎>carry:🛍️|supermarket,apple,home|
B2|garden|There is a butterfly inside the greenhouse, / so open the door and let it fly out.|Có một con bướm trong nhà kính, / nên hãy mở cửa cho nó bay ra.|lookup:🦋>press:🚪|butterfly,inside,greenhouse|
B2|station|Although it's crowded, / make some space for the lady with the stroller.|Dù đông người, / hãy nhường chỗ cho cô đẩy xe em bé.|hang1:🚆>bow:👶|although,crowded,space|
B2|desert|Leave a signal made of rocks / so that a plane can see us.|Để lại tín hiệu bằng đá / để máy bay thấy chúng ta.|stack:🪨>wave:✈️|signal,rock,plane|
B2|kitchen|Bake the bread until it turns golden brown, / which takes about forty minutes.|Nướng bánh mì đến khi vàng nâu, / mất khoảng bốn mươi phút.|oven:🍞>look2:⏲️|bake,bread,until|
B2|market|Avoid products with too much sugar, / even if they are on sale.|Tránh sản phẩm quá nhiều đường, / dù chúng đang giảm giá.|look2:🍬>nono:🍬|sugar,even if,on sale|
B2|restaurant|The soup is cold, / so ask the waiter to heat it up.|Súp nguội rồi, / nên hãy nhờ phục vụ hâm nóng lại.|eat:🥣>npc:🥣|soup,waiter,heat|@Waiter~Could you heat this up for me, please?~Certainly. I'll be right back.
B2|busstop|It's pouring with rain, / so share your umbrella with the person beside you.|Trời đang mưa như trút, / nên hãy che ô chung với người bên cạnh.|umb:☔>wave:🙂|pouring with rain,umbrella,beside|
B2|clothes|You spilled coffee on your shirt, / so buy a new one before the meeting.|Bạn làm đổ cà phê lên áo, / nên hãy mua áo mới trước cuộc họp.|surprise:☕>giveit:👔|spill,coffee,meeting|
B2|kitchen|The soup is too salty, / so add some water and a potato.|Súp mặn quá, / nên hãy thêm nước và một củ khoai tây.|eat:🥄>pour:🥔|soup,salty,add|
B2|forest|Cross the bridge slowly, / holding the handrail with both hands.|Đi qua cầu thật chậm, / bám tay vịn bằng cả hai tay.|walk:🌉>hang1:🌉|bridge,slowly,handrail|
B2|mountain|Your friend has twisted his ankle, / so support him on the way down.|Bạn của bạn bị trẹo mắt cá, / nên hãy dìu bạn ấy xuống núi.|wrap:🦶>walk:🧑‍🤝‍🧑|friend,twist,ankle|
B2|busstop|Someone left a backpack on the seat, / so hand it to the driver.|Ai đó để quên ba lô trên ghế, / nên hãy đưa cho tài xế.|take:🎒>giveit:🎒|backpack,hand,driver|
B2|beach|Write a kind message on a card / and give it to the lifeguard.|Viết một lời nhắn tử tế lên thiệp / và đưa cho nhân viên cứu hộ.|write:💌>giveit:💌|write,message,lifeguard|
B2|mall|The elevator is out of order, / so take the stairs to the fourth floor.|Thang máy bị hỏng, / nên hãy đi cầu thang bộ lên tầng bốn.|press:🛗>stairs:🪜|elevator,out of order,stairs|
B2|park|Your kite is stuck in a tree, / so ask the park keeper for help.|Diều của bạn mắc trên cây, / nên hãy nhờ người quản lý công viên giúp.|lookup:🪁>npc:🪁|kite,park keeper,help|@Park keeper~Excuse me, my kite is stuck. Could you help me, please?~Of course! I have a long pole.
B2|bathroom|Separate the white clothes from the dark ones / to avoid a pink disaster.|Tách đồ trắng khỏi đồ tối màu / để tránh thảm họa màu hồng.|plantd:👕>show:🩷|separate,white,dark|
B2|safari|A baby elephant is separated from its herd, / so inform the ranger at once.|Một chú voi con lạc khỏi đàn, / nên hãy báo kiểm lâm ngay.|look:🐘>phone:📻|herd,inform,at once|
B2|beach|The tide is coming in, / so move our things further up the beach.|Thủy triều đang lên, / nên hãy dời đồ của chúng ta lên cao hơn trên bãi.|surprise:🌊>carry:🧺|tide,move,beach|
B2|living|The cat is hiding under the sofa, / so offer it some tuna and wait patiently.|Con mèo đang trốn dưới ghế sofa, / nên hãy mời nó cá ngừ và kiên nhẫn chờ.|crouch:🐈>feed:🐟>watch:🐈|offer,wait,patiently|
B2|school|The fire alarm is ringing, / so leave your things and walk outside calmly.|Chuông báo cháy đang reo, / nên hãy để đồ lại và bình tĩnh đi ra ngoài.|coverear:🚨>walk:🚪|fire alarm,outside,calmly|
B2|bathroom|Test the water with your elbow / before you put the baby in the bath.|Thử nước bằng khuỷu tay / trước khi cho em bé vào bồn.|dip:🛁>washpet:👶|test,elbow,baby|
B2|mall|You've left your wallet in the restaurant, / so go back and look for it.|Bạn để quên ví ở nhà hàng, / nên hãy quay lại tìm.|surprise:👛>run:👛|wallet,restaurant,look for|
B2|beach|You've been in the sun too long, / so sit in the shade and drink something.|Bạn phơi nắng lâu quá rồi, / nên hãy ngồi trong bóng râm và uống gì đó.|wipef:☀️>drink:🥥|too,shade,drink|
B2|park|A child has fallen off her bike, / so help her up and check her knee.|Một bé gái ngã xe đạp, / nên hãy đỡ bé dậy và xem đầu gối.|run:🚲>crouch:🩹|child,help,knee|
B2|market|We're out of the usual rice, / so pick a similar brand at a reasonable price.|Hết loại gạo quen rồi, / nên hãy chọn nhãn tương tự với giá hợp lý.|look:🍚>look2:🏷️|rice,similar,reasonable|
B2|desert|The jeep is stuck in the sand, / so dig out the wheels and push.|Xe jeep mắc trong cát, / nên hãy đào bánh xe ra và đẩy.|dig:🛞>pushw:🚙|jeep,dig,wheel|
B2|bathroom|Water is leaking under the sink, / so put a bucket there and call a plumber.|Nước đang rò dưới bồn rửa, / nên hãy đặt xô ở đó và gọi thợ ống nước.|crouch:💧>plantd:🪣>phone:📞|leak,bucket,plumber|
B2|garden|Snails keep eating the lettuce, / so move them gently to the other side of the garden.|Ốc sên cứ ăn rau xà lách, / nên hãy nhẹ nhàng chuyển chúng sang bên kia vườn.|take:🐌>carry:🐌|snail,lettuce,gently|
B2|busstop|There has been an accident on the main road, / so find another way to work.|Có tai nạn trên đường chính, / nên hãy tìm đường khác đến chỗ làm.|surprise:🚧>read:🗺️|accident,road,find|
B2|market|A little boy has lost his mother, / so take him to the information desk.|Một cậu bé lạc mẹ, / nên hãy đưa cậu đến quầy thông tin.|crouch:👦>walk:👦|boy,lost,information desk|
B2|living|Your cousin spilled juice on the carpet, / so clean it up before it leaves a stain.|Em họ bạn làm đổ nước trái cây lên thảm, / nên hãy lau trước khi nó để lại vết.|surprise:🧃>scrub:🧽|cousin,spill,stain|
B2|porch|A package has arrived for you, / so check the label before opening it.|Có một gói hàng gửi cho bạn, / nên hãy kiểm tra nhãn trước khi mở.|look2:📦>openg:📦|package,check,label|
B2|bathroom|The mirror is so foggy that you can't see anything, / so wipe it with a cloth.|Gương mờ đến mức không thấy gì, / nên hãy lau bằng khăn.|look:🪞>wipeh:🪞|mirror,foggy,cloth|
B2|kitchen|Before you start cooking, check whether we have enough eggs, / and if not, write them on the list.|Trước khi nấu, hãy kiểm tra xem có đủ trứng không, / nếu không thì ghi vào danh sách.|look2:🥚>write:📝|cook,whether,enough|
B2|living|The baby has just fallen asleep, / so tiptoe out of the room and close the door quietly.|Em bé vừa ngủ, / nên hãy nhón chân ra khỏi phòng và đóng cửa nhẹ nhàng.|whisper:👶>sneak:🚪|asleep,room,quietly|
C1|airport|Comfort a nervous flyer during turbulence.|Trấn an một người sợ bay khi máy bay rung lắc.|npc:☁️|comfort,nervous,turbulence|@Passenger~It's just like a bumpy road. We'll be through it soon.~Thanks. Talking really helps.~Then let's keep talking.
C1|porch|Call off the barbecue and suggest another date.|Hủy buổi nướng thịt và đề xuất ngày khác.|lookup:⛈️>phone:📱|call off,suggest,date|~We'll have to call it off, I'm afraid. How about next Sunday instead?
C1|mountain|Congratulate the slowest climber on reaching the top.|Chúc mừng người leo chậm nhất đã lên tới đỉnh.|clap:🏔️>npc:🚩|congratulate,climber,top|@Climber~You never gave up, and that's what counts. Well done!~I thought I'd never make it.~But you did.
C1|park|Convince a skeptical friend that reading for ten minutes a day is worth it.|Thuyết phục người bạn đa nghi rằng đọc sách mười phút mỗi ngày là đáng.|npc:📚|convince,skeptical,a day|@Friend~Ten minutes a day is sixty hours a year!~Really? I've never looked at it like that.~Start with something short.
C1|living|Convince your parents to adopt a rescue dog.|Thuyết phục bố mẹ nhận nuôi một chú chó cứu hộ.|npc:🐶|convince,parents,adopt|@Dad~I'll walk him every morning, rain or shine.~Every morning? Can I have that in writing?~I've already written it!
C1|camp|Share something you've learned about yourself this year.|Chia sẻ điều bạn đã học được về bản thân trong năm nay.|npc:🔥|share,learn,yourself|@Friend~I've learned that asking for help isn't a weakness.~I needed to hear that.
C1|clothes|Bargain with the shop owner without offending him.|Trả giá với chủ tiệm mà không làm ông ấy phật lòng.|npc:💰|bargain,shop owner,offend|@Owner~I love it, but it's a bit over my budget. Could you come down a little?~For you, ten percent off.~That's very generous!
C1|cave|Tell the friendly dragon a joke in exchange for directions.|Kể cho chú rồng thân thiện một câu chuyện cười để được chỉ đường.|npc:🐉|dragon,joke,in exchange for|@Dragon~Why are dragons good storytellers? They have long tales!~Ha! The exit is on your left.~Thank you, great dragon.
C1|garden|Teach a complete beginner how to plant roses.|Dạy một người mới hoàn toàn cách trồng hoa hồng.|plantd:🌹>npc:🌹|teach,beginner,plant|@Beginner~Dig a hole twice as wide as the roots, and don't rush.~Like this?~You're a natural.
C1|busstop|Tell a new friend which languages you would like to learn, and why.|Kể với người bạn mới những ngôn ngữ bạn muốn học và lý do.|npc:🌍|friend,language,learn|@New friend~I'd love to learn Spanish, because I enjoy the music.~Me too! Shall we practice together?~I'd like that.
C1|school|Explain a difficult concept using an everyday comparison.|Giải thích một khái niệm khó bằng một so sánh đời thường.|think:🧲>npc:🧲|explain,concept,comparison|@Student~Gravity is like an invisible rubber band.~Oh, now it makes sense!
C1|clothes|Defend your unusual fashion choice with confidence.|Tự tin bảo vệ lựa chọn thời trang khác thường của bạn.|strut:🧦>npc:🧦|defend,unusual,confidence|@Friend~Odd socks are a statement. I refuse to be ordinary!~You know what? It works.
C1|forest|Give clear instructions for finding the hidden waterfall.|Đưa chỉ dẫn rõ ràng để tìm thác nước ẩn.|point:🏞️>npc:🏞️|instructions,hidden,waterfall|@Hiker~Follow the stream until it splits, then keep to the left.~And if we hear bees?~You've gone too far.
C1|porch|Express your gratitude to someone who never expects thanks.|Bày tỏ lòng biết ơn với người không bao giờ mong được cảm ơn.|giveit:💌>npc:📮|express,gratitude,expect|@Mail carrier~You bring us good news in all weathers. This is for you.~In twenty years, no one's ever done that!
C1|cave|Leave a message for whoever explores this cave next.|Để lại lời nhắn cho ai sẽ khám phá hang này tiếp theo.|write:📜>put:📜|explore,cave,next|~Dear explorer, mind the third step. It bites!
C1|school|Mediate between two classmates who aren't on speaking terms.|Hòa giải hai bạn cùng lớp đang không nói chuyện với nhau.|npc:🕊️|mediate,classmate,on speaking terms|@Classmate~Let's hear both sides before anyone gets upset.~Okay. I may have overreacted.~That's a good start.
C1|clothes|Turn down the salesperson's offer while remaining friendly.|Từ chối lời mời của người bán hàng mà vẫn thân thiện.|npc:🛍️|turn down,offer,remain|@Salesperson~Thanks for your help, but I'm just browsing today.~Take your time. Let me know if you need anything.
C1|living|Propose a fair way of dividing up the housework.|Đề xuất một cách công bằng để chia việc nhà.|write:📋>npc:🧹|propose,fair,housework|@Roommate~Let's swap chores every week so nobody gets stuck with one.~That sounds fair to me.
C1|garden|Give a toast that is both funny and touching.|Phát biểu nâng ly vừa hài hước vừa cảm động.|show:🥂>npc:🥂|toast,funny,touching|@Guest~To good friends, and to Tom, who finally arrived on time!~Cheers!
C1|hospital|Clarify the instructions before you agree to the treatment.|Làm rõ hướng dẫn trước khi đồng ý điều trị.|npc:📄|clarify,instructions,treatment|@Doctor~Just to be clear, I take one in the morning and two at night?~Exactly. And drink plenty of water.~Understood.
C1|school|Question an assumption that everyone else seems to accept.|Đặt câu hỏi về một giả định mà ai cũng có vẻ chấp nhận.|raise:❓>npc:💭|question,assumption,accept|@Teacher~How do we actually know that this is true?~Now that's the kind of question I like.
C1|restaurant|Raise a concern about food waste with the manager.|Nêu lo ngại về lãng phí thực phẩm với người quản lý.|npc:♻️|concern,food waste,manager|@Manager~Have you thought about donating what's left at closing time?~We'd love to. Do you know who to contact?~I can put you in touch.
C1|kitchen|Plan a week of meals on a tight budget.|Lên thực đơn một tuần với ngân sách eo hẹp.|think:💵>write:🗓️|plan,week,tight budget|~Soup on Monday, and whatever's left of it on Tuesday!
C1|beach|Haggle over the price of a boat trip.|Mặc cả giá một chuyến đi thuyền.|npc:⛵|haggle over,price,boat|@Boatman~Would you take fifty for the three of us?~Sixty, and I'll throw in lunch.~You've got a deal.
C1|garden|Explain why gardening is good for your mental health.|Giải thích vì sao làm vườn tốt cho sức khỏe tinh thần.|plantd:🌱>talk:🌻|explain,garden,mental health|~It slows you down, and there's always something to look forward to.
C1|airport|Make the most of a six-hour layover.|Tận dụng tối đa sáu tiếng chờ nối chuyến.|look2:🕕>walk:🛍️>snoozes:💺|make the most of,layover|~Six hours? That's a meal, a walk and a decent nap!
C1|restaurant|Reminisce about the best meal you've ever had.|Hồi tưởng về bữa ăn ngon nhất bạn từng có.|think:🍜>talk:🍜|reminisce,best,meal|~It was a bowl of noodles in the rain, and nothing has tasted as good since.
C1|kitchen|Replace an ingredient you don't have with something similar.|Thay một nguyên liệu bạn không có bằng thứ tương tự.|look:🍋>stir:🥣|replace,ingredient,similar|~No lemon? A splash of vinegar will do the trick.
C1|school|Give your classmate constructive feedback on her presentation.|Góp ý mang tính xây dựng cho bài thuyết trình của bạn cùng lớp.|npc:📊|classmate,constructive feedback,presentation|@Classmate~Your ideas were clear. You could slow down a little, though.~That's really useful. Thanks!
C1|living|Admit you were wrong and mean it.|Thừa nhận bạn đã sai và thật lòng như vậy.|npc:🙏|admit,wrong,mean it|@Brother~You were right, and I should have listened.~Wow. Can I record that?~Don't push your luck!
C1|bathroom|Justify spending an entire hour in the bathtub.|Biện minh cho việc nằm bồn tắm suốt một tiếng.|bath:🛁|justify,entire,hour|~It's not laziness. It's research into the science of bubbles.
C1|hospital|Ask the doctor to explain the diagnosis in simpler terms.|Nhờ bác sĩ giải thích chẩn đoán bằng từ ngữ đơn giản hơn.|npc:📋|doctor,diagnosis,in simpler terms|@Doctor~I'm not sure I follow. Could you put that more simply?~Of course. You have a mild infection.~Ah, now I understand.
C1|desert|Entertain the group with a legend about the lost city.|Kể cho cả nhóm nghe truyền thuyết về thành phố đã mất.|talk:🏛️>npc:🌙|entertain,legend,city|@Traveler~They say it only appears to those who aren't looking for it.~Then how will we ever find it?~Stop looking!
C1|busstop|Politely explain that the elderly passenger was first in line.|Lịch sự giải thích rằng hành khách lớn tuổi đã xếp hàng trước.|npc:👵|politely,passenger,first in line|@Passenger~Excuse me, I think this lady was here first.~Oh, I didn't notice. Please, go ahead!~Thank you for understanding.
C1|living|Entertain five bored children for as long as you can.|Giải trí cho năm đứa trẻ đang chán càng lâu càng tốt.|juggle:🤹>spooky:👻>dance:🎉|entertain,bored,children|~Right, who wants to be a dinosaur?
C1|station|Say farewell to a friend who is emigrating.|Nói lời chia tay với người bạn sắp ra nước ngoài định cư.|hugp:🧳>npc:👋|farewell,friend,emigrate|@Friend~It won't be the same without you. Promise you'll write.~Every week! And you'll visit?~Just try to stop me.
C1|hospital|Reassure your nervous friend that the operation is routine.|Trấn an người bạn đang lo rằng ca mổ là chuyện bình thường.|npc:🤝|reassure,operation,routine|@Friend~Try not to worry. They do this every single day.~I know, but I can't help being nervous.~I'll be here the whole time.
C1|zoo|Reassure a frightened child that the snakes are behind safe glass.|Trấn an một em bé đang sợ rằng lũ rắn ở sau lớp kính an toàn.|npc:🐍|reassure,frightened,snake|@Child~They can't get out. The glass is very thick.~Can we go and see the rabbits instead?~Of course we can.
C1|restaurant|Politely turn down dessert because you're completely full.|Lịch sự từ chối món tráng miệng vì bạn đã no căng.|npc:🍰|politely,turn down,dessert|@Waiter~It looks wonderful, but I couldn't eat another bite.~No problem. Shall I bring the bill?~Yes, please.
C1|airport|Negotiate with the airline after they've cancelled your flight.|Thương lượng với hãng bay sau khi họ hủy chuyến của bạn.|npc:✈️|negotiate,after,cancel|@Agent~Since the flight was cancelled, what are my options?~We can put you on tomorrow's flight and cover the hotel.~That works for me.
C1|park|Cancel your plans at the last minute and apologize sincerely.|Hủy kế hoạch vào phút chót và xin lỗi chân thành.|npc:📱|cancel,at the last minute,sincerely|@Friend~I'm so sorry, but something urgent has come up.~That's a pity. Is everything okay?~It will be. Let me make it up to you.
C1|hospital|Calm down a child who is terrified of needles.|Trấn an một em bé sợ kim tiêm.|npc:🧸|calm down,terrified of,needle|@Child~Look at the bear and count to three with me.~One, two... is it over already?~You were so brave!
C1|mall|Conduct a survey, making sure your questions are neutral.|Thực hiện khảo sát, đảm bảo câu hỏi của bạn trung lập.|write:📋>npc:📋|survey,make sure,neutral|@Shopper~How would you describe your experience here today?~Quite pleasant, although parking was tricky.~Thanks, that's really helpful.
C1|restaurant|Complain politely that you've been waiting for over an hour.|Phàn nàn một cách lịch sự rằng bạn đã chờ hơn một tiếng.|npc:🕒|complain,politely,for over an hour|@Waiter~I'm sorry to bother you, but we've been waiting for over an hour.~I do apologize. Your food is on its way.~Thank you, I appreciate it.
C1|airport|Apologize for taking the wrong suitcase by mistake.|Xin lỗi vì đã lấy nhầm vali.|npc:🧳|apologize,wrong,by mistake|@Traveler~I'm terribly sorry. I must have picked up yours by mistake.~Don't worry, they look exactly the same.
C1|park|Offer unwanted advice, realize your mistake, and apologize.|Đưa ra lời khuyên không ai cần, nhận ra sai lầm và xin lỗi.|npc:😬|unwanted,advice,mistake|@Jogger~You should really run on your toes. Sorry, you didn't ask, did you?~No, but I'll forgive you!
C1|hospital|Admit that you haven't been following the doctor's advice.|Thừa nhận rằng bạn chưa làm theo lời khuyên của bác sĩ.|npc:😅|admit,follow,advice|@Doctor~To be honest, I haven't been exercising as you suggested.~I appreciate your honesty. Let's start small.~That sounds manageable.
C1|market|Resist the temptation to buy things you don't need.|Cưỡng lại cám dỗ mua những thứ bạn không cần.|look2:🍩>nono:🍩|resist,temptation,buy|~I came for milk, and I shall leave with milk.
C1|forest|Settle a friendly debate about which animal left these tracks.|Phân định cuộc tranh luận thân thiện xem con vật nào để lại dấu chân này.|crouch:🐾>npc:🐾|debate,animal,leave|@Friend~They look like fox tracks to me.~Let's check the guidebook together.~Good idea!
C1|station|Express your frustration about the delay without losing your temper.|Bày tỏ sự bực bội về việc trễ tàu mà không nổi nóng.|sigh:🕒>npc:🚆|express,frustration,lose your temper|@Clerk~I know it's not your fault, but this is the third delay this week.~I completely understand. I'd be annoyed too.
C1|porch|Welcome the new neighbors and offer to show them around.|Chào đón hàng xóm mới và đề nghị dẫn họ đi xem quanh khu.|npc:🏡|welcome,neighbor,offer|@Neighbor~Welcome to the street! I'd be happy to show you around.~How kind! We don't know anyone yet.~Well, now you know me.
C1|cave|Speculate about who might have painted these animals, and why.|Phỏng đoán ai có thể đã vẽ những con vật này, và vì sao.|look:🦬>talk:🎨|speculate,paint,animal|~They might have been artists, telling stories about the animals they loved.
C1|bedroom|Leave a voicemail explaining why you'll be late for work.|Để lại lời nhắn thoại giải thích vì sao bạn đi làm trễ.|surprise:⏰>phone:📱|leave,voicemail,explain|~Hi, it's Ben. I've overslept, but I'll be there within the hour.
C1|school|Predict how schools will have changed by the year 2050.|Dự đoán trường học sẽ thay đổi ra sao vào năm 2050.|think:🔮>talk:🤖|predict,school,change|~By 2050, we'll probably have robot assistants, but we'll still need kind teachers.
C1|kitchen|Explain to Ben how to prepare a simple breakfast.|Giải thích cho Ben cách chuẩn bị một bữa sáng đơn giản.|press:🍞>flippan:🍳>eat:🥐|prepare,simple,breakfast|~First toast the bread, then fry an egg, and enjoy!
C1|zoo|Give a guided tour, inventing a funny story about each animal.|Dẫn một chuyến tham quan, bịa một câu chuyện vui về mỗi con vật.|point:🦒>npc:🦒|guided tour,invent,story|@Visitor~This giraffe once worked as a street light.~Ha! What about the hippo?~He's a retired ballet dancer.
C1|camp|Give up your warm tent to someone who needs it more.|Nhường chiếc lều ấm cho người cần nó hơn.|npc:⛺|give up,warm,tent|@Camper~Take mine. I've always wanted to sleep under the stars.~I don't know what to say!~Say good night.
C1|cave|Translate the ancient riddle and work out the answer.|Dịch câu đố cổ và tìm ra lời giải.|read:📜>think:🗝️>idea:💡|translate,ancient,work out|~"I speak without a mouth." It must be an echo!
C1|market|Ask where the gluten-free products are and which one tastes best.|Hỏi sản phẩm không gluten ở đâu và loại nào ngon nhất.|npc:🍞|ask,gluten-free,best|@Assistant~Where are the gluten-free products, and which would you go for?~Aisle five. The seeded bread is the best.~Seeded it is, then.
C1|beach|Confide in your friend about a decision you regret.|Tâm sự với bạn về một quyết định bạn hối tiếc.|npc:🌅|confide in,decision,regret|@Friend~I've never told anyone, but I wish I'd stayed in music school.~It's not too late, you know.~Maybe you're right.
C1|desert|Ration the water and explain your decision to the group.|Chia khẩu phần nước và giải thích quyết định của bạn cho nhóm.|balance:💧>npc:💧|ration,explain,decision|@Traveler~One cup each now, and the rest after sunset. It's safer that way.~Makes sense. You're in charge.
C1|bathroom|Practice staying calm while everyone knocks on the bathroom door.|Tập giữ bình tĩnh khi mọi người gõ cửa phòng tắm.|bath:🛁>breathe:🫧|stay calm,everyone,knock on|~I'll be out in five minutes. Or possibly ten.
C1|safari|Calmly explain what we should do if the jeep breaks down.|Bình tĩnh giải thích nên làm gì nếu xe jeep bị hỏng.|npc:🚙|calmly,jeep,break down|@Passenger~If we break down, we stay inside and radio for help.~And if a lion comes?~We wave. From inside.
C1|school|Nominate a classmate for an award and justify your choice.|Đề cử một bạn cùng lớp nhận giải và giải thích lựa chọn của bạn.|raise:🏆>npc:🏆|nominate,classmate,award|@Teacher~I'd like to nominate Minh, who helps everyone without being asked.~A wonderful choice.
C1|living|Break it to your roommate that you're planning to move out.|Báo với bạn cùng phòng rằng bạn định chuyển đi.|npc:📦|break it to,roommate,move out|@Roommate~There's something I need to tell you. I'm moving out in June.~Oh. I'll miss having you around.~We'll still see each other all the time.
C1|desert|Make up an imaginative story about a friendly spaceship.|Sáng tác một câu chuyện giàu trí tưởng tượng về con tàu vũ trụ thân thiện.|npc:🛸|make up,imaginative,spaceship|@Friend~Once upon a time, a tiny spaceship landed here to ask for water.~And what happened next?~They stayed for tea!
C1|beach|Compare the holiday you'd planned with the one you actually had.|So sánh kỳ nghỉ bạn đã lên kế hoạch với kỳ nghỉ thực tế.|lie:🏖️>laugh:🌧️|compare,holiday,plan|~I'd planned to relax all week. Instead, it rained and I learned to juggle.
C1|station|Describe your lost backpack to the station officer as accurately as possible.|Mô tả chiếc ba lô bị thất lạc cho nhân viên nhà ga chính xác nhất có thể.|npc:🎒|describe,accurately,as possible|@Officer~It's dark green, with a yellow name tag on the front.~I think someone handed it in this morning!~What a relief, thank you.
C1|school|Disagree with your professor respectfully and back up your point.|Không đồng ý với giáo sư một cách tôn trọng và bảo vệ ý kiến của mình.|npc:🎓|disagree,professor,respectfully|@Professor~I see your point, but the data seems to suggest otherwise.~Interesting. Go on.~The results changed after 2010.
C1|mountain|Radio for help, stating your location as precisely as you can.|Gọi bộ đàm cầu cứu, nêu vị trí của bạn chính xác nhất có thể.|phone:📻|help,location,precisely|~This is Ben. We're on the north ridge, two hundred meters below the hut.
C1|camp|Settle a disagreement about where to pitch the tents.|Dàn xếp bất đồng về chỗ dựng lều.|npc:⛺|settle,disagreement,pitch|@Camper~By the river it's prettier, but up here we'll stay dry.~Good point. Up here, then.~Everyone wins.
C1|beach|Warn the swimmers about the jellyfish without making them panic.|Cảnh báo người bơi về sứa mà không làm họ hoảng sợ.|npc:🪼|warn,swimmer,panic|@Swimmer~There are a few jellyfish today, so you may want to stay near the shore.~Thanks for the warning!
C1|kitchen|Ask for the secret recipe, knowing you'll probably be refused.|Hỏi xin công thức bí mật, dù biết có lẽ sẽ bị từ chối.|npc:📜|secret,recipe,refuse|@Grandma~I don't suppose you'd share the recipe?~Only if you help me cook it, dear.~It's a deal!
C1|school|Ask for an extension, explaining what has held you up.|Xin gia hạn, giải thích điều gì đã làm bạn chậm trễ.|npc:📅|ask for,extension,explain|@Teacher~Could I have two more days? My laptop broke down.~All right, but no later than Friday.~I promise.
C1|mountain|Remind a forgetful climber to put on his helmet.|Nhắc một người leo núi hay quên đội mũ bảo hiểm.|npc:⛑️|remind,forgetful,climber|@Climber~Don't forget your helmet! Safety comes first.~Good point. Thanks for reminding me.
C1|park|Change the subject smoothly when the conversation becomes awkward.|Đổi chủ đề khéo léo khi cuộc trò chuyện trở nên ngượng ngùng.|npc:😬|when,conversation,awkward|@Friend~Anyway, speaking of food, have you tried that new café?~Oh yes, their cake is incredible!
C1|porch|Talk to your neighbor calmly about repairing the fence.|Nói chuyện bình tĩnh với hàng xóm về việc sửa hàng rào.|npc:🪵|talk to,neighbor,repair|@Neighbor~Shall we repair the fence together this weekend?~Good idea. Coffee first?~Always.
C1|restaurant|Ask for a quieter table, giving a good reason.|Xin một bàn yên tĩnh hơn, kèm lý do hợp lý.|npc:🤫|quieter,table,reason|@Host~Could we move somewhere quieter? My grandmother is hard of hearing.~Certainly. Follow me, please.
C1|school|Encourage a classmate who is on the verge of giving up.|Động viên bạn cùng lớp đang sắp bỏ cuộc.|npc:💪|classmate,on the verge of,give up|@Classmate~You've come so far already. Don't quit now!~You really think I can do it?~I know you can.
C1|garden|Imagine what the garden would say if it could talk.|Tưởng tượng khu vườn sẽ nói gì nếu nó biết nói.|listen:🌻>talk:🌻|imagine,garden,talk|~It would say: less phone, more water!
C1|forest|Apologize to a tree you have just walked into.|Xin lỗi cái cây bạn vừa đâm vào.|slip:🌳>bow:🌳|apologize,tree,walk|~I beg your pardon, sir. Oh, you're a tree.
C1|camp|Look on the bright side after everything has gone wrong.|Nhìn vào mặt tích cực sau khi mọi thứ đều hỏng bét.|sigh:🌧️>laugh:🏕️|look on the bright side,after,wrong|~We've lost the food and the map, but at least it's stopped raining!
C1|kitchen|Offer the last slice of cake to your sister.|Mời em gái miếng bánh cuối cùng.|npc:🍰|offer,cake,sister|@Sister~There's one slice left. Would you like it?~Let's share it!~Even better.
C1|mall|Compare two phone plans before you decide which one suits you.|So sánh hai gói cước điện thoại trước khi quyết định gói nào hợp với bạn.|npc:📱|compare,phone plan,decide|@Assistant~Could you explain the difference between these two plans?~This one is cheaper, but that one has more data.~I'll think it over at home.
C1|beach|Organize a beach clean-up and motivate people to join in.|Tổ chức dọn rác bãi biển và truyền động lực cho mọi người tham gia.|shout:♻️>npc:🗑️|organize,beach,motivate|@Local~If each of us picks up ten things, we'll be done by lunch.~Count me in!~That's the spirit.
C1|forest|Tell the group we've been walking in circles without causing panic.|Báo cho cả nhóm rằng ta đang đi vòng tròn mà không gây hoảng loạn.|lookb:🌲>npc:🧭|circle,without,panic|@Hiker~So, good news: I know exactly where we are. We were here an hour ago.~That's the good news?~We've got snacks, too!
C1|bedroom|Talk yourself out of staying in bed all day.|Tự thuyết phục mình đừng nằm trên giường cả ngày.|snooze:🛏️>jacks:💪|bed|~Come on, Ben. The world isn't going to explore itself!
C1|park|Catch up with an old friend you haven't seen for ages.|Hàn huyên với người bạn cũ lâu lắm không gặp.|hugp:🧑>npc:☕|catch up with,friend,for ages|@Old friend~It's been ages! What have you been up to?~I've just moved back from Canada!~You have to tell me everything.
C1|cave|Reassure the group when the lights suddenly go out.|Trấn an cả nhóm khi đèn đột nhiên tắt.|scared:🔦>npc:🕯️|reassure,light,suddenly|@Tourist~Nobody move. I've got a spare torch right here.~Thank goodness you came prepared!
C1|beach|Thank the café owner for the lovely service and leave a kind review.|Cảm ơn chủ quán vì sự phục vụ dễ thương và để lại một lời nhận xét tử tế.|npc:🧃|thank,leave,kind|@Café owner~The service was lovely. I'll write a review tonight.~That's so kind of you!~You deserve it.
C1|safari|Ask the ranger what is being done to protect rare animals.|Hỏi kiểm lâm xem người ta đang làm gì để bảo vệ động vật quý hiếm.|npc:🦏|ranger,protect,animal|@Ranger~What's being done to protect the rhinos?~We look after their home, and local schools help us.~That's truly inspiring.
C1|living|Act out a famous scene without saying a single word.|Diễn lại một cảnh nổi tiếng mà không nói một lời nào.|mime:🎭>bow:🎭|act out,famous,scene|~Did you guess it? I was a man stuck in the rain!
C1|airport|Explain your job to a curious stranger without using technical terms.|Giải thích công việc của bạn cho người lạ tò mò mà không dùng từ chuyên môn.|npc:💼|curious,stranger,technical terms|@Passenger~I teach computers to understand what people say.~So they can finally listen? Teach my husband next!
C1|restaurant|Mention that there's a mistake on the bill without accusing anyone.|Nhắc rằng hóa đơn có nhầm lẫn mà không đổ lỗi cho ai.|npc:🧾|mention,mistake,bill|@Waiter~I might be wrong, but I think we were charged twice for the soup.~You're right. I'll fix it immediately.~No worries at all.
C1|station|Break the news that the last train has been cancelled.|Báo tin rằng chuyến tàu cuối đã bị hủy.|npc:🚫|break the news,last,cancel|@Friend~I hate to tell you this, but the last train has been cancelled.~You're kidding! What now?~Let's share a taxi.
C1|school|Summarize both sides of the debate before giving your own view.|Tóm tắt cả hai phía của cuộc tranh luận trước khi nêu quan điểm của bạn.|talk:⚖️>raise:💡|summarize,both sides,debate|~On the one hand it saves time; on the other hand it costs jobs. Personally, I'd support it.
C1|camp|Thank everyone for the trip in a short, heartfelt speech.|Cảm ơn mọi người về chuyến đi bằng một bài nói ngắn, chân thành.|show:🏕️>npc:👏|thank,short,heartfelt|@Camper~I came with a group of strangers, and I'm leaving with friends.~Group hug!~Get in here, all of you!
C1|airport|Strike up a conversation with the passenger sitting next to you.|Bắt chuyện với hành khách ngồi cạnh bạn.|npc:💺|strike up,conversation,passenger|@Passenger~Are you heading home or going on holiday?~I'm visiting my daughter, actually.~How lovely!
C1|restaurant|Order on behalf of the whole table, keeping everyone's preferences in mind.|Gọi món thay cho cả bàn, có lưu ý sở thích của mọi người.|read:📋>npc:🍽️|order,on behalf of,preference|@Waiter~We'll have two pastas, one salad and one steak, please.~Great choice. Anything to drink?~Just water for everyone.
C1|zoo|Debate whether animals should be kept in zoos at all.|Tranh luận xem có nên nuôi nhốt động vật trong sở thú không.|npc:⚖️|debate,whether,zoo|@Friend~Zoos protect rare species, but I do worry about space.~So you'd prefer safari parks?~In an ideal world, yes.
C1|garden|Apologize to your neighbor after your ball has broken her window.|Xin lỗi hàng xóm sau khi quả bóng của bạn làm vỡ cửa sổ.|kick:⚽>npc:🪟|apologize,neighbor,after|@Neighbor~I'm afraid my ball went through your window. I'll pay for it, of course.~Well, at least it was a good shot!
C1|mountain|Decide whether to turn back, taking everyone's safety into account.|Quyết định có quay lại không, có tính đến an toàn của mọi người.|lookup:🌨️>npc:⛰️|decide,turn back,safety|@Climber~The top isn't going anywhere. I say we head down.~I hate to admit it, but you're right.
C1|airport|Ask a customs officer what you're allowed to bring into the country.|Hỏi nhân viên hải quan bạn được mang gì vào nước này.|npc:🧀|ask,customs officer,bring|@Officer~Am I allowed to bring in cheese as a gift?~Hard cheese is fine, but no fresh meat.~Good thing I asked!
C1|mall|Make a complaint about the noise and suggest a practical solution.|Khiếu nại về tiếng ồn và đề xuất giải pháp thiết thực.|npc:🔊|complaint,practical,solution|@Manager~The music is quite loud. Could it be lowered near the café?~That's a reasonable suggestion.~I'm glad you think so.
C1|clothes|Give your honest opinion about your friend's outfit while being tactful.|Nêu ý kiến thật lòng về trang phục của bạn mình nhưng vẫn khéo léo.|npc:👗|honest,opinion,tactful|@Friend~The color suits you, but I think the blue one fits better.~Really? I had a feeling you'd say that.
C1|beach|Ask the lifeguard whether the sea is safe for beginners.|Hỏi nhân viên cứu hộ xem biển có an toàn cho người mới không.|npc:🛟|lifeguard,sea,safe|@Lifeguard~Would you say it's safe for a beginner today?~Yes, as long as you stay between the flags.~Will do.
C1|forest|Convince your friends to put their phones away and enjoy the silence.|Thuyết phục bạn bè cất điện thoại và tận hưởng sự yên tĩnh.|npc:📵|convince,phone,enjoy|@Friend~Let's switch them off for an hour. The forest won't text you.~All right, one hour. Starting now?~Starting now.
C1|airport|Ask the officer how you can extend your stay by one week.|Hỏi nhân viên cách gia hạn thời gian lưu trú thêm một tuần.|npc:🛂|officer,extend,week|@Officer~I'd like to stay one more week. What should I do?~Please fill in this form before Friday.~That's clear, thank you.
C1|market|Tell the manager how helpful one of the employees has been.|Nói với quản lý rằng một nhân viên đã giúp ích thế nào.|npc:⭐|manager,helpful,employee|@Manager~I just wanted to say that Anna was incredibly helpful.~How nice! I'll pass that on.
C1|kitchen|Improvise a meal using only what's left in the cupboard.|Ứng biến một bữa ăn chỉ với những gì còn lại trong tủ.|crouch:🥫>stir:🍲|improvise,meal,cupboard|~Beans, rice and a bit of imagination. Dinner is served!
C1|busstop|Laugh off an embarrassing moment in front of a crowd.|Cười xòa cho qua một khoảnh khắc xấu hổ trước đám đông.|slip:🍌>laugh:😂|laugh off,embarrassing,front|~And that, ladies and gentlemen, is my new dance move!
C1|restaurant|Ask whether the dish can be made without dairy products.|Hỏi xem món này có thể làm mà không dùng sản phẩm từ sữa không.|npc:🧀|whether,dish,dairy|@Waiter~Could you make this without any dairy?~Yes, we can use coconut milk instead.~Perfect, thank you.
C1|park|Compare life in the city with life in the countryside.|So sánh cuộc sống ở thành phố với cuộc sống ở nông thôn.|think:🏙️>talk:🌾|life,city,countryside|~The city never sleeps, whereas the countryside never hurries.
C1|market|Return an item without the receipt by explaining the situation.|Trả lại món hàng không có hóa đơn bằng cách giải thích tình huống.|npc:🧾|return,receipt,situation|@Cashier~I've lost the receipt, but I paid by card. Would that help?~Yes, I can look it up.~Brilliant, thank you.
C1|kitchen|Subtly suggest that the soup could do with a bit more salt.|Khéo léo gợi ý rằng súp nên thêm chút muối.|eat:🥣>npc:🧂|subtly,suggest,salt|@Mom~It's lovely! Maybe just a tiny pinch of salt?~I knew I'd forgotten something.
C1|mall|Apologize to someone you've bumped into and offer to replace her coffee.|Xin lỗi người bạn va phải và đề nghị mua lại ly cà phê cho cô ấy.|slip:☕>npc:☕|apologize,bump into,offer|@Woman~I'm so sorry! Let me get you another one.~Don't worry, it was nearly empty.~I insist!
C1|bedroom|Get rid of anything that no longer brings you joy.|Bỏ đi bất cứ thứ gì không còn mang lại niềm vui cho bạn.|plantd:📦>sigh:😌|get rid of,no longer,joy|~Goodbye, old jeans. We had some great times together.
C1|park|Express sympathy to a neighbor whose cat has gone missing.|Bày tỏ sự cảm thông với người hàng xóm bị lạc mèo.|npc:🐈|express,sympathy,neighbor|@Neighbor~I'm so sorry to hear about your cat. Can I help you look?~That would be wonderful, thank you.~Let's check the garden first.
C1|market|Swap life stories with the woman who sells the flowers.|Trao đổi chuyện đời với người phụ nữ bán hoa.|npc:💐|swap life stories,woman,flower|@Florist~How did you end up selling flowers?~I was a pilot, but I missed the ground!~You have to write a book.
C1|kitchen|Weigh up the pros and cons of becoming a vegetarian.|Cân nhắc ưu và nhược điểm của việc ăn chay.|think:🥦>balance:🥩|weigh up,pros and cons,vegetarian|~It's healthier and greener, but I'd miss my grandma's noodles.
C1|porch|Ask your neighbor to look after your plants while you're abroad.|Nhờ hàng xóm chăm cây giúp khi bạn ở nước ngoài.|npc:🪴|neighbor,look after,abroad|@Neighbor~Could you possibly water my plants while I'm away?~Sure, how often?~Twice a week should be plenty.
C1|station|Decline to sign a petition without being drawn into an argument.|Từ chối ký kiến nghị mà không bị cuốn vào tranh cãi.|npc:📝|decline,petition,argument|@Volunteer~I'd like to read more about it before I sign anything.~Fair enough. Here's a leaflet.
C1|living|Ask your neighbor to turn the music down without sounding rude.|Nhờ hàng xóm vặn nhỏ nhạc mà không tỏ ra thô lỗ.|knock:🚪>npc:🎶|neighbor,music,rude|@Neighbor~Sorry to bother you. Could you turn it down a touch?~Oh, I had no idea it was so loud!~Thanks for understanding.
C1|market|Explain to a child why we can't buy everything we want.|Giải thích cho một đứa trẻ vì sao ta không thể mua mọi thứ mình muốn.|npc:🍭|explain,child,buy|@Child~If we buy it all today, there'll be nothing left to look forward to.~Not even one candy?~Well, maybe one.
C1|garden|Have an imaginary conversation with the squirrel that loves your nuts.|Trò chuyện tưởng tượng với con sóc rất mê hạt của bạn.|npc:🌰|imaginary,conversation,squirrel|@Squirrel~You may have half the nuts if you leave the seeds alone.~Squeak... deal!~Pleasure doing business with you.
C1|restaurant|Talk your friend into trying something he has never eaten before.|Thuyết phục bạn thử món mà anh ấy chưa từng ăn.|npc:🐌|talk your friend into,try,before|@Friend~Come on, just one bite. You might love it!~Fine, but if I hate it, you're eating the rest.~It's a deal.
C1|clothes|Hint that you'd like the jacket for your birthday without asking directly.|Gợi ý khéo rằng bạn muốn chiếc áo khoác cho sinh nhật mà không hỏi thẳng.|npc:🧥|hint,jacket,without asking directly|@Mom~This jacket would be perfect for next month, wouldn't it?~Next month? Oh, I see what you're doing!~I'm just saying!
C1|airport|Ask if there's any chance of being upgraded to business class.|Hỏi xem có cơ hội nào được nâng lên hạng thương gia không.|npc:🎫|chance,upgrade,business class|@Agent~Is there any chance of an upgrade?~Let me see. You're in luck today!~You've made my day!
C1|bathroom|Sing in the shower as though thousands of fans were listening.|Hát trong phòng tắm như thể hàng nghìn người hâm mộ đang nghe.|sing:🎤>bow:👏|sing,as though,fan|~Thank you! You've been a wonderful audience!
C1|park|Help your friend plan a budget so that he can save for a bicycle.|Giúp bạn của bạn lập ngân sách để cậu ấy dành tiền mua xe đạp.|npc:🚲|help,friend,budget|@Friend~If you save a little every week, you'll have it by June.~I'd never thought of it that way.~Let's write it down.
C1|zoo|Write a review of the zoo that is fair but critical.|Viết bài đánh giá sở thú công bằng nhưng có phê bình.|write:⭐|review,fair,critical|~Lovely animals and friendly staff, though the signs could be clearer.
C1|living|Explain the plot of a film without giving away the ending.|Kể cốt truyện một bộ phim mà không tiết lộ cái kết.|npc:🎬|plot,give away,ending|@Friend~It's about a boy who finds a door in the sea. I won't say more!~Oh, come on, does he open it?~My lips are sealed.
C1|safari|Whisper your theory about why the giraffe is staring at us.|Thì thầm giả thuyết của bạn về việc vì sao hươu cao cổ nhìn chằm chằm chúng ta.|whisper:🦒>npc:🦒|theory,giraffe,stare at|@Guide~I think it's jealous of my hat.~Honestly, who isn't?
C1|desert|Ask the guide how his people have survived here for centuries.|Hỏi người dẫn đường xem dân tộc ông đã sống sót ở đây hàng thế kỷ thế nào.|npc:🐪|guide,survive,for centuries|@Guide~How have your people managed to live here for so long?~We listen to the desert, and we never hurry.~That's beautiful.
C1|camp|Discuss what you'd take with you to a desert island and why.|Bàn xem bạn sẽ mang gì ra đảo hoang và vì sao.|think:🏝️>npc:🏝️|discuss,desert island|@Friend~A good book, a guitar, and someone who can cook.~So basically, me?~I didn't want to assume!
C1|forest|Interview a ranger about the effects of climate change on the forest.|Phỏng vấn kiểm lâm về tác động của biến đổi khí hậu lên khu rừng.|npc:🌳|interview,effect,climate change|@Ranger~How has the forest changed since you started working here?~The springs come earlier, and there are more fires.~What can we do to help?
C1|living|Call the bank to report that you have lost your card.|Gọi ngân hàng báo rằng bạn bị mất thẻ.|phone:💳|call,report,card|~Hello, I've lost my card. Could you help me get a new one?
C1|safari|Narrate what the animals are doing in the style of a wildlife documentary.|Thuyết minh hoạt động của các con vật theo phong cách phim tài liệu.|whisper:🦓>talk:🎥|narrate,in the style of,documentary|~Here we see the zebra, blissfully unaware of its excellent haircut.
C1|mall|Pitch your business idea to a stranger in under thirty seconds.|Trình bày ý tưởng kinh doanh với người lạ trong chưa đầy ba mươi giây.|npc:💡|idea,stranger|@Investor~Imagine an umbrella that never gets lost, because it calls you.~I'd buy two. Do you have a card?~I certainly do!
C1|camp|Tell a campfire story that starts quietly and ends with a surprise.|Kể một câu chuyện bên lửa trại mở đầu nhẹ nhàng và kết thúc bất ngờ.|talk:🏕️>npc:🦉|campfire,quietly,surprise|@Camper~And the strange noise outside the tent was... a baby owl!~Aww! What a lovely ending!
C1|porch|Politely get rid of a salesman who won't take no for an answer.|Lịch sự tiễn một người bán hàng không chịu nghe từ chối.|npc:🚪|politely,salesman,take no for an answer|@Salesman~I appreciate your time, but my answer is still no.~Not even with a free toaster?~Not even with two!
C1|bathroom|Warn your roommate about the hot tap before it's too late.|Cảnh báo bạn cùng phòng về vòi nước nóng trước khi quá muộn.|run:🚰>npc:🚰|warn,roommate,late|@Roommate~Careful! The hot tap has a mind of its own.~Ouch! You might have mentioned it sooner!~I'm so sorry!
C1|living|Cheer up your brother after he has failed his driving test.|Làm em trai vui lên sau khi trượt bài thi lái xe.|npc:🚗|cheer up,fail,driving test|@Brother~Loads of people fail the first time. I failed twice!~You never told me that!~It's not something I brag about.
C1|park|Own up to losing the book you borrowed and offer to replace it.|Nhận lỗi làm mất quyển sách đã mượn và đề nghị đền lại.|npc:📖|own up to,borrow,offer|@Friend~I have a confession: I've lost your book. I'll buy you a new one.~Don't worry, I'd finished it anyway.~That's a relief!
C1|camp|Volunteer for the worst job and make it look like fun.|Xung phong làm việc tệ nhất và làm cho nó trông thật vui.|raise:🙋>scrub:🍲|volunteer,worst,make|~Greasy pots? My favorite! Watch and learn, everyone.
C1|mountain|Explain what motivates you to climb in spite of the danger.|Giải thích điều gì thôi thúc bạn leo núi bất chấp nguy hiểm.|climb:🏔️>talk:🏔️|climb,in spite of,danger|~Up here, every problem looks small.
C1|mall|Ask for a job application and make a good first impression.|Xin đơn ứng tuyển và tạo ấn tượng đầu tiên tốt đẹp.|npc:📄|application,first,impression|@Manager~Good morning! I noticed you're hiring. May I have an application form?~Of course. Do you have any experience?~Two years in a bakery.
C1|living|Give your sister advice about whether to accept the job abroad.|Khuyên em gái có nên nhận công việc ở nước ngoài không.|npc:✈️|advice,accept,abroad|@Sister~If I were you, I'd go. You can always come back.~What if I get homesick?~Then call me, day or night.
C1|school|Argue that students should have less homework, giving two solid reasons.|Lập luận rằng học sinh nên có ít bài tập hơn, đưa ra hai lý do vững chắc.|point:📚>npc:📚|argue,solid,reason|@Teacher~Less homework means better sleep and more time to read.~That's a convincing argument.
C1|safari|Politely ask a visitor not to feed snacks to the animals.|Lịch sự nhắc một du khách đừng cho thú ăn đồ ăn vặt.|npc:🥨|politely,visitor,snack|@Visitor~Excuse me, human snacks can make the animals ill.~I didn't realize. I'll stop.~Thank you for listening.
C1|garden|Host a garden party and make sure nobody feels left out.|Tổ chức tiệc sân vườn và đảm bảo không ai bị bỏ rơi.|wave:🎈>npc:🍹|host,make sure,feel left out|@Shy guest~Come and join us! You two both love gardening, I hear.~Really? What do you grow?
C1|hospital|Volunteer to read to elderly patients and ask what they enjoy.|Tình nguyện đọc sách cho bệnh nhân lớn tuổi và hỏi họ thích gì.|npc:📖|volunteer,elderly,patient|@Patient~Would you prefer a love story or a mystery?~A mystery, dear. I've had enough romance!~A mystery it is.
C1|living|Break a bad habit by replacing it with a better one.|Bỏ một thói quen xấu bằng cách thay nó bằng thói quen tốt hơn.|nono:📱>read:📖|bad habit,replace|~Whenever I reach for my phone, I'll read a page instead.
C1|busstop|Strike up a friendship with someone who is reading your favorite book.|Kết bạn với ai đó đang đọc quyển sách yêu thích của bạn.|npc:📚|strike up,friendship,favorite|@Reader~Have you got to the part with the lighthouse yet?~Don't you dare spoil it!~I wouldn't dream of it.
C1|market|Let the person behind you go first, as she only has one item.|Để người phía sau đi trước, vì cô ấy chỉ có một món.|npc:🛒|behind,go,first|@Shopper~You've only got one thing. Please, go ahead of me.~Are you sure? You're very kind.
C1|zoo|Ask the keeper what the hardest part of the job is.|Hỏi người chăm thú phần khó nhất của công việc là gì.|npc:🐘|keeper,hardest,part|@Keeper~What would you say is the hardest part of your job?~Saying goodbye when they move to another zoo.~I can imagine.
C1|hospital|Find out whether there are any side effects you should be aware of.|Hỏi xem có tác dụng phụ nào bạn cần biết không.|npc:💊|whether,side effect,aware of|@Pharmacist~Are there any side effects I should know about?~You may feel a little sleepy.~I won't drive, then.
C1|living|Write a letter to your future self and read it aloud.|Viết thư cho bản thân tương lai và đọc to lên.|write:✉️>read:✉️|write,letter,future self|~Dear future Ben, I hope you still laugh at your own jokes.
C1|busstop|Explain to the inspector that you bought the ticket on your phone.|Giải thích với người soát vé rằng bạn mua vé trên điện thoại.|npc:📱|explain,ticket,phone|@Inspector~I bought it on my phone. Here's the code.~That's fine. Have a good day.
C1|beach|Tell the captain that you can't swim before you get into the boat.|Nói với thuyền trưởng rằng bạn không biết bơi trước khi lên thuyền.|npc:🛟|captain,swim,boat|@Captain~Before we go, I should mention that I can't swim.~I'm glad you told me. Here's a life jacket.~I feel better already.
C1|forest|Describe the scenery so vividly that a blind person could picture it.|Tả phong cảnh sống động đến mức người khiếm thị cũng hình dung được.|look:🌲>talk:🍃|scenery,vividly,blind|~The light falls like honey through the leaves, and the air smells of rain.
C1|school|Admit that you forgot your homework instead of making up an excuse.|Thừa nhận bạn quên làm bài tập thay vì bịa ra lý do.|npc:📓|homework,instead of,make up an excuse|@Teacher~I have no excuse. I simply forgot.~Thank you for being honest. Bring it tomorrow.
C1|station|Ask the conductor whether you can break your journey for a night.|Hỏi nhân viên tàu xem bạn có thể ngắt chuyến đi một đêm không.|npc:🚆|conductor,whether,break your journey|@Conductor~Am I allowed to break my journey and continue tomorrow?~Yes, as long as you use it within two days.~That's very helpful.
C1|bedroom|Rehearse your speech in front of the mirror until it sounds natural.|Tập bài phát biểu trước gương cho đến khi nghe tự nhiên.|look:🪞>talk:📜|rehearse,speech,natural|~Ladies and gentlemen, thank you all for coming tonight.
C1|clothes|Work out which of these bags will last the longest, and explain why.|Tìm ra túi nào sẽ dùng bền nhất và giải thích vì sao.|look2:👜>point:👜|work out,bag,explain|~This one has strong seams and a proper zip, so it should last for years.
C1|busstop|Estimate how late the bus will be and decide whether it's worth waiting.|Ước chừng xe buýt sẽ trễ bao lâu và quyết định có đáng chờ không.|look2:🕒>walk:👟|estimate,decide,worth|~It's already fifteen minutes late. I'd rather walk.
C1|park|Remind your friend to bring back the book he borrowed, keeping it light.|Nhắc bạn mang trả quyển sách đã mượn, giữ giọng nhẹ nhàng.|npc:📖|remind,borrow,keeping it light|@Friend~By the way, my bookshelf misses that book!~Oh no, I completely forgot! I'll bring it tomorrow.~No rush.
C1|restaurant|Compliment the chef in a way that sounds sincere rather than exaggerated.|Khen bếp trưởng sao cho nghe chân thành chứ không phóng đại.|npc:👏|compliment,sincere,exaggerated|@Chef~The sauce was beautifully balanced. I really enjoyed it.~That means a lot to me!
C1|school|Chair the meeting so that quieter students get a chance to speak.|Điều hành cuộc họp để những bạn ít nói có cơ hội phát biểu.|npc:🗣️|chair,meeting,chance|@Student~Before we move on, I'd love to hear what you think.~Well, I do have one idea.~Please, go ahead.
C1|zoo|Report that a visitor has dropped his glasses into the bear enclosure.|Báo rằng một du khách làm rơi kính vào chuồng gấu.|npc:👓|visitor,drop,enclosure|@Keeper~Someone's glasses have fallen in with the bears.~Not again! That bear has quite a collection.
C1|kitchen|Calm your friend down after the dinner has gone up in smoke.|Trấn an bạn sau khi bữa tối cháy thành khói.|npc:🔥|after,dinner,smoke|@Friend~It's only chicken. Let's order in and laugh about it.~You always know what to say.
C1|park|Invite a colleague out, leaving it easy for him to say no.|Rủ đồng nghiệp đi chơi, để anh ấy dễ từ chối.|npc:🎬|invite,colleague,leave|@Colleague~A few of us are seeing a film. No pressure, but you're welcome to join.~Actually, I'd love to!~Great, seven o'clock then.
C1|mountain|Talk your friend through the final climb, one step at a time.|Hướng dẫn bạn vượt chặng leo cuối, từng bước một.|npc:🧗|final,climb,one step at a time|@Friend~Left foot on the ledge. Good. Now reach for my hand.~Got it! Don't let go!~Never.
C1|school|Break the ice with the new student who hasn't spoken to anyone yet.|Phá vỡ sự ngại ngùng với học sinh mới chưa nói chuyện với ai.|npc:👋|break the ice,new,student|@New student~I love your backpack. Where did you get it?~Thanks! My brother made it.~No way, that's amazing!
C1|airport|Tell the officer about the musical instrument you are carrying in your bag.|Nói với nhân viên về nhạc cụ bạn đang mang trong túi.|npc:🪈|officer,musical instrument,carry|@Officer~It's a bamboo flute. I'm taking it to a concert.~How lovely! Have a good trip.~Thank you very much.
C1|hospital|Ask how long it's likely to take before you can play football again.|Hỏi khoảng bao lâu nữa bạn mới có thể chơi bóng đá lại.|npc:⚽|ask,play,again|@Doctor~How long will it be before I can play again?~Six weeks, provided that you rest properly.~I'll do my best.
C1|park|Make small talk about the weather, then steer the conversation towards travel.|Nói chuyện phiếm về thời tiết, rồi lái sang chủ đề du lịch.|lookup:☁️>npc:🌍|small talk,steer the conversation,travel|@Stranger~Lovely day, isn't it? It reminds me of Italy.~Oh, have you been there?~Twice! And you?
C1|station|Point out, as gently as possible, that someone is sitting in your seat.|Nhẹ nhàng hết mức chỉ ra rằng ai đó đang ngồi ghế của bạn.|npc:💺|point out,gently,as possible|@Passenger~I'm sorry, but I believe this is my seat.~Oh, my mistake! I'll move.~No harm done.
C1|clothes|Persuade the assistant to hold the last pair of shoes until tomorrow.|Thuyết phục nhân viên giữ đôi giày cuối cùng đến ngày mai.|npc:👟|persuade,hold,last|@Assistant~Would it be possible to put these aside until tomorrow?~We don't usually do that, but all right.~You're a lifesaver!
C1|bedroom|Persuade your little brother that there are no monsters under the bed.|Thuyết phục em trai rằng không có quái vật dưới giường.|crouch:🛏️>npc:👹|brother,monster,bed|@Brother~I've checked, and there's only one very lonely sock.~Can you check again?~For you, a hundred times.
C1|living|Settle the argument over whose turn it is to do the dishes.|Giải quyết cuộc tranh cãi xem đến lượt ai rửa bát.|npc:🍽️|settle,argument,turn|@Sister~How about I wash and you dry?~Fine, but you're doing the pots.~Deal.
C1|park|Congratulate your friend on her promotion and ask how she feels about it.|Chúc mừng bạn được thăng chức và hỏi cô ấy cảm thấy thế nào.|npc:🎉|congratulate,promotion,feel|@Friend~Congratulations! You absolutely deserve it. How do you feel?~Excited, but a bit nervous.~You'll be brilliant.
C1|busstop|Ask the driver to let you know when you reach the city hall.|Nhờ tài xế báo cho bạn biết khi đến tòa thị chính.|npc:🚌|driver,reach,city hall|@Driver~Could you tell me when we get to the city hall?~No problem. It's about six stops.~Much appreciated.
C1|mall|Find out what time they close and whether they're open on holidays.|Hỏi mấy giờ họ đóng cửa và có mở ngày lễ không.|npc:🕘|close,open,holiday|@Guard~What time do you close, and are you open on holidays?~Ten o'clock, and only until noon on holidays.
C1|hospital|Describe the pain in detail, including when it started and what makes it worse.|Mô tả chi tiết cơn đau, gồm lúc bắt đầu và điều gì làm nó nặng hơn.|npc:🩺|describe,in detail,worse|@Doctor~It started two days ago, and it gets worse when I climb stairs.~On a scale of one to ten, how bad is it?~About a six.
C1|station|Ask someone to watch your bag, making it clear you'll be back shortly.|Nhờ ai đó trông túi, nói rõ là bạn sẽ quay lại ngay.|npc:👜|watch,bag,shortly|@Stranger~Would you mind watching my bag? I'll only be a minute.~Not at all. Go ahead.
C1|restaurant|Find out what the chef would recommend if you only had one night in town.|Hỏi xem bếp trưởng sẽ gợi ý món gì nếu bạn chỉ có một đêm ở thành phố.|npc:👨‍🍳|chef,recommend,if|@Chef~If I only had one night here, what should I order?~The grilled fish, without a doubt.~Then I'll have that!
C1|living|Tell the story of the most embarrassing thing that has ever happened to you.|Kể câu chuyện xấu hổ nhất từng xảy ra với bạn.|talk:😳>laugh:🤣|tell,story,embarrassing|~I once waved at a stranger for a full minute, thinking she was my aunt!
C1|mall|Turn a boring shopping trip into an adventure by making up a mission.|Biến buổi mua sắm nhàm chán thành cuộc phiêu lưu bằng cách bịa ra một nhiệm vụ.|sneak:🕶️>run:🎯|boring,adventure,mission|~Agent Ben here. Our target: the last blue umbrella.
C1|hospital|Thank the nurse for going out of her way to help your family.|Cảm ơn cô y tá vì đã hết lòng giúp gia đình bạn.|npc:💐|thank,nurse,go out of her way|@Nurse~I can't thank you enough for everything you've done.~It was my pleasure. Take care of yourselves.
C1|garden|Come up with a funny name for the new garden gnome.|Nghĩ ra một cái tên ngộ nghĩnh cho chú lùn sân vườn mới.|think:🌷>npc:🏡|come up with,garden,gnome|@Neighbor~Let's call him Sir Digs-a-Lot!~That's brilliant. He looks like a Sir.
C1|bathroom|Explain to the plumber exactly what the problem is and when it began.|Giải thích cho thợ ống nước chính xác vấn đề là gì và bắt đầu khi nào.|crouch:🚰>npc:🔧|plumber,exactly,when|@Plumber~It's been dripping since Tuesday, and it's getting worse.~Sounds like a worn-out seal. Easy fix.~What a relief.
C1|clothes|Explain that the sweater shrank even though you had followed the washing instructions.|Giải thích rằng áo len bị co dù bạn đã làm theo hướng dẫn giặt.|npc:🧶|sweater,even though,instructions|@Assistant~I followed the instructions, but it still shrank.~I'm sorry about that. Would you like a refund?~An exchange would be great.
C1|kitchen|Talk me through your grandmother's recipe as if you were hosting a cooking show.|Hướng dẫn tôi công thức của bà bạn như thể đang dẫn chương trình nấu ăn.|talk:🎥>stir:🍲>show:🍲|as if,host,cook|~Welcome back! Today's secret ingredient is love, and a lot of garlic.
C1|bedroom|Reflect on what you would do differently if you could start the week again.|Ngẫm xem bạn sẽ làm gì khác nếu được bắt đầu lại tuần này.|think:📔|reflect on,start,week|~If I could start again, I'd worry less and sleep more.
C1|porch|Lend your neighbor a ladder, and tactfully ask when you'll get it back.|Cho hàng xóm mượn thang, và khéo léo hỏi khi nào họ trả.|npc:🪜|lend,ladder,tactfully|@Neighbor~Of course you can borrow it. When do you think you'll be done?~By Sunday at the latest.~Perfect, no rush.
C1|station|Explain to a lost tourist how to get to the old town, step by step.|Giải thích từng bước cho du khách lạc đường cách đến phố cổ.|npc:🗺️|lost,old town,step by step|@Tourist~Take line two for three stops, then walk towards the river.~Is it far from there?~Five minutes at most.
C1|park|Ask the couple to keep their dog on a lead without starting a quarrel.|Nhờ cặp đôi xích chó lại mà không gây cãi vã.|npc:🐕|dog,without,quarrel|@Owner~He's adorable! Would you mind keeping him on a lead, though?~Of course, sorry about that.
C1|restaurant|Insist on paying the bill, even though your friend has already taken out her wallet.|Khăng khăng đòi trả hóa đơn, dù bạn của bạn đã lấy ví ra.|npc:🧾|insist on,even though,wallet|@Friend~Put your wallet away. It's my treat!~Are you sure? Next time it's on me.~Deal!
C1|porch|Explain to the courier that the parcel has been delivered to the wrong address.|Giải thích với người giao hàng rằng bưu kiện bị giao nhầm địa chỉ.|npc:📦|courier,parcel,address|@Courier~I think this was meant for number twelve, not twenty-one.~You're right, I misread it.~It happens to all of us.
`;
const ACT_DATA = `
# Âm nhạc|🎵|stage
Strum the guitar|Gảy đàn ghi-ta|strum|🎸
Bang on the drums|Đánh trống thật mạnh|drum|🥁
Play a tune on the piano|Chơi một giai điệu trên đàn piano|keys|🎹
Blow the trumpet|Thổi kèn trumpet|wind|🎺
Play the violin|Kéo đàn vĩ cầm|fiddle|🎻
Play the saxophone|Thổi kèn saxophone|wind|🎷
Squeeze the accordion|Kéo đàn phong cầm|squeeze|🪗
Shake the maracas|Lắc maracas|shakeit|🪇
Play the flute|Thổi sáo|wind|🪈
Pluck the banjo|Gảy đàn banjo|strum|🪕
Tap the bongo with your fingers|Gõ trống bongo bằng ngón tay|drum|🪘
Sing into the microphone|Hát vào micro|sing|🎤
Hum a lullaby|Ngân nga một bài hát ru|sway|🎶
Whistle a happy tune|Huýt sáo một giai điệu vui|whistle|🎵
Conduct the orchestra|Chỉ huy dàn nhạc|conduct|🥢
Tune the guitar|Lên dây đàn ghi-ta|screw|🎸
Turn up the radio|Vặn to đài lên|press|📻|living
Listen to music with headphones|Nghe nhạc bằng tai nghe|headbob|🎧
Tap your foot to the beat|Nhịp chân theo điệu nhạc|foot|🎵
Snap your fingers to the rhythm|Búng tay theo nhịp|snap|🎶
Clap along to the song|Vỗ tay theo bài hát|clap|🎵
Practice your scales|Luyện gam nhạc|keys|🎹
Read the sheet music|Đọc bản nhạc|read|🎼
Write a love song|Viết một bản tình ca|write|📝
Record a new song|Thu âm một bài hát mới|sing|🎙️
Mix some beats like a DJ|Phối nhạc như DJ|dj|💿
Scratch a record|Cà đĩa than|dj|📀
Put on some jazz|Mở chút nhạc jazz|press|📻|living
Sing karaoke with your friends|Hát karaoke với bạn bè|sing|🎤|party
Sing in the choir|Hát trong dàn hợp xướng|sway|🎼
Beatbox into the microphone|Beatbox vào micro|drumair|🎤
Play the air guitar|Giả vờ chơi ghi-ta|rock|🎸
Nod your head to rock music|Gật gù theo nhạc rock|headbob|🎧
Ring the little bell|Rung chiếc chuông nhỏ|shakeit|🔔
Strum the ukulele on the beach|Gảy ukulele trên bãi biển|strum|🪕|beach
Ring the big bell|Rung quả chuông lớn|pull|🔔
Take a piano lesson|Học một buổi piano|keys|🎹
Bow to the audience|Cúi chào khán giả|bow|💐
Sing your heart out|Hát hết mình|sing|🎤
Play one more song for the crowd|Chơi thêm một bài cho khán giả|strum|🎸
# Nhảy múa và biểu diễn|💃|stage
Dance the tango|Nhảy tango|sway|🌹
Dance ballet|Múa ba-lê|ballet|🩰
Do the twist|Nhảy điệu twist|twist|🎶
Do the robot dance|Nhảy điệu người máy|robot|🤖
Dance salsa|Nhảy salsa|dance|🪇
Waltz around the room|Nhảy điệu van quanh phòng|ballet|🎻
Tap dance|Nhảy thiết hài|stomp|👞
Breakdance on the floor|Nhảy breakdance trên sàn|breakd|🎧
Point to the disco ball|Chỉ tay lên quả cầu disco|disco|🪩
Shake your hips|Lắc hông|twist|🎵
Dance hip hop|Nhảy hip hop|dance|🧢
Do the chicken dance|Nhảy điệu con gà|flap|🐔
Line dance in cowboy boots|Nhảy hàng ngang với giày cao bồi|stomp|🤠
Spin like a ballerina|Xoay như vũ công ba-lê|ballet|🩰
Dance under the spotlight|Nhảy dưới ánh đèn sân khấu|disco|🔦
Slow dance with a rose|Nhảy chậm với một bông hồng|sway|🌹
Dance in the rain|Nhảy múa dưới mưa|dance|☔|rain
Do the lion dance|Múa lân|stomp|🦁|party
Dance with a hula hoop|Lắc vòng|twist|⭕
Learn a new dance move|Học một bước nhảy mới|dance|🎶
Act like a mime|Diễn kịch câm|mime|🎭
Put on a puppet show|Diễn múa rối|show|🧸
Juggle three balls|Tung hứng ba quả bóng|juggle|🤹
Walk the tightrope|Đi trên dây|tight|🎪
Tell jokes on stage|Kể chuyện cười trên sân khấu|talk|🎤
Take a bow|Cúi chào kết màn|bow|🎭
Read your lines|Đọc lời thoại|read|📜
Rehearse the play|Tập vở kịch|talk|📜
Put on stage makeup|Trang điểm lên sân khấu|face|💄
Wear a funny mask|Đeo mặt nạ ngộ nghĩnh|face|🎭
Pull a rabbit out of a hat|Lấy thỏ ra khỏi mũ|pull|🐇
Do a card trick|Làm ảo thuật với bài|magic|🃏
Balance a plate on your finger|Giữ thăng bằng cái đĩa trên ngón tay|balance|🍽️
Blow giant soap bubbles|Thổi bong bóng xà phòng khổng lồ|blow|🫧
Swing on the trapeze|Đu xà trên không|hang|🎪
Walk on your hands|Đi bằng tay|handst|🎪
Film a dance video|Quay một video nhảy|photo|📱
Pose for the camera|Tạo dáng trước máy ảnh|proud|📸
Accept the award|Nhận giải thưởng|show|🏆
Walk down the red carpet|Bước trên thảm đỏ|strut|🌟
# Bóng và vợt|⚽|field
Kick the soccer ball|Đá quả bóng|kick|⚽
Score a goal|Ghi một bàn thắng|kick|⚽
Head the ball|Đánh đầu|header|⚽
Block the shot|Cản cú sút|catch|🧤
Take a penalty kick|Đá phạt đền|kick|⚽
Pass the ball to your teammate|Chuyền bóng cho đồng đội|kick|⚽
Dribble the basketball|Dẫn bóng rổ|bounce|🏀
Shoot a three pointer|Ném bóng ba điểm|toss|🏀
Dunk the basketball|Úp rổ|dunk|🏀
Spin the ball on your finger|Xoay bóng trên ngón tay|balance|🏀
Swing the tennis racket|Vung vợt tennis|swing|🎾
Serve the ball|Giao bóng|serve|🎾
Hit a backhand|Đánh cú trái tay|swing|🎾
Play badminton|Chơi cầu lông|swing|🏸
Smash the shuttlecock|Đập cầu|serve|🏸
Play table tennis|Chơi bóng bàn|pong|🏓
Spike the volleyball|Đập bóng chuyền|dunk|🏐
Bump the volleyball|Đệm bóng chuyền|bump|🏐
Swing the baseball bat|Vung gậy bóng chày|swing|⚾
Pitch a fastball|Ném bóng nhanh|toss|⚾
Catch the baseball with a glove|Bắt bóng chày bằng găng|catch|🥎
Hit a home run|Đánh một cú ăn điểm trực tiếp|swing|⚾
Slide into home base|Trượt về gôn nhà|slide|⚾
Throw the football|Ném bóng bầu dục|toss|🏈
Run for a touchdown|Chạy ghi điểm touchdown|run|🏈
Push the training sled|Đẩy xe tập thể lực|push|🛷
Putt the golf ball|Gạt bóng gôn|putt|⛳
Hit a hole in one|Đánh một gậy vào lỗ|putt|⛳
Roll the bowling ball|Lăn bóng bowling|bowl|🎳
Get a strike|Đánh đổ hết ky|bowl|🎳
Play field hockey|Chơi khúc côn cầu trên cỏ|putt|🏑
Play lacrosse|Chơi bóng vợt|swing|🥍
Bowl a cricket ball|Ném bóng cricket|toss|🏏
Kick a shuttlecock with your foot|Đá cầu|header|🏸
Throw a frisbee|Ném đĩa bay|toss|🥏
Throw a boomerang|Ném boomerang|toss|🪃
Blow the whistle|Thổi còi|wind|📣
Show the red card|Rút thẻ đỏ|show|🟥
Pump up the ball|Bơm bóng|pump|⚽
Cheer for your team|Cổ vũ cho đội nhà|cheer|📣
# Tập gym và yoga|💪|gym
Lift the dumbbells|Nâng tạ tay|curl|🏋️
Do ten push ups|Hít đất mười cái|pushup|💪
Do some sit ups|Gập bụng|situp|💪
Hold a plank|Giữ tư thế plank|plank|⏱️
Do twenty squats|Đứng lên ngồi xuống hai mươi cái|squats|🔥
Do some lunges|Tập chùng chân|lunge|🔥
Jump rope|Nhảy dây|rope|➰
Run on the treadmill|Chạy trên máy chạy bộ|run|👟
Ride the exercise bike|Đạp xe tại chỗ|pedal|🚲
Do a pull up|Kéo xà|hang|💪
Lift a heavy barbell|Nâng tạ đòn nặng|press2|🏋️
Do some burpees|Tập burpee|burpee|🔥
Touch your toes|Chạm tay vào ngón chân|toes|🦶
Warm up before the race|Khởi động trước cuộc đua|jacks|👟
Cool down after your workout|Thả lỏng sau buổi tập|breathe|💧
Stretch your hamstrings|Giãn cơ đùi sau|toes|🧘
Roll your shoulders|Xoay vai|shrug|🔄
Rotate your ankles|Xoay cổ chân|foot|🔄
Swing your arms in circles|Xoay tròn hai tay|windmill|🔄
Do high knees|Chạy nâng cao đùi|march|🦵
Climb the rope|Leo dây thừng|climb|🪢
Do some shadow boxing|Tập đấm gió để khởi động|punch|⏱️
Practice karate|Tập karate|karate|🥋
Practice tai chi|Tập thái cực quyền|taichi|☯️
Do the tree pose|Làm tư thế cái cây|treep|🌳
Do the cobra pose|Làm tư thế rắn hổ mang|cobra|🐍
Do the downward dog|Làm tư thế chó úp mặt|ddog|🐕
Do the warrior pose|Làm tư thế chiến binh|warrior|🧘
Meditate on the mat|Thiền trên thảm|yoga|🕯️
Breathe in through your nose|Hít vào bằng mũi|breathe|🌬️
Roll out the yoga mat|Trải thảm yoga ra|plantd|🧘
Do a headstand|Trồng cây chuối bằng đầu|handst|🙃
Do a cartwheel|Lộn bánh xe|cartw|🤸
Do the splits|Xoạc chân|splits|🤸
Balance on one foot|Đứng thăng bằng một chân|treep|🦩
Flex your muscles|Gồng cơ bắp|flex|💪
Check your heart rate|Kiểm tra nhịp tim|wrist|❤️
Wipe the sweat off your forehead|Lau mồ hôi trên trán|wipef|💦
Stand on the scale|Đứng lên cân|look|⚖️
Drink a protein shake|Uống sữa protein|drink|🥤
# Thể thao dưới nước|🏊|sea
Swim freestyle|Bơi sải|swim|🏊
Swim like a dolphin|Bơi như cá heo|swim|🐬|under
Float on your back|Nằm ngửa thả nổi|float|🛟
Dive into the pool|Lao xuống hồ bơi|dive|🏊
Surf a big wave|Lướt một con sóng lớn|board|🏄
Paddle a kayak|Chèo thuyền kayak|row|🛶|river
Row the boat|Chèo thuyền|row|🚣|river
Sail the boat|Lái thuyền buồm|board|⛵
Snorkel over the coral reef|Bơi ống thở trên rạn san hô|swim|🤿|under
Go scuba diving|Đi lặn với bình khí|swim|🤿|under
Water ski behind the boat|Trượt nước sau thuyền|board|🎿
Ride a jet ski|Lái mô tô nước|drive|🚤
Catch a fish|Bắt một con cá|fish|🐟|river
Cast the fishing line|Quăng dây câu|fish|🎣|river
Reel in a big fish|Cuốn dây kéo con cá lớn|fish|🐠
Splash in the water|Vẫy nước tung tóe|splash|💦
Jump into the swimming pool|Nhảy xuống hồ bơi|dive|💦
Put on your goggles|Đeo kính bơi|face|🥽
Put on a life jacket|Mặc áo phao|show|🦺
Inflate the swim ring|Thổi phồng phao bơi|blow|🛟
Look at the fish under water|Ngắm cá dưới nước|float|🐠|under
Blow bubbles under water|Thổi bong bóng dưới nước|blow|🫧|under
Search for sunken treasure|Tìm kho báu chìm|swim|💰|under
Swim next to the sea turtle|Bơi cạnh con rùa biển|swim|🐢|under
Wave at the sea turtle|Vẫy tay chào rùa biển|wave|🐢|under
Collect seashells|Nhặt vỏ sò|plantd|🐚|beach
Build a sandcastle|Xây lâu đài cát|dig|🏰|beach
Bury your feet in the sand|Vùi chân vào cát|foot|🏖️|beach
Lie on the beach|Nằm trên bãi biển|lie|🏖️|beach
Put on sunscreen|Thoa kem chống nắng|rubb|🧴|beach
Set up the beach umbrella|Dựng ô che nắng|umb|⛱️|beach
Play beach volleyball|Chơi bóng chuyền bãi biển|bump|🏐|beach
Walk along the shore|Đi dạo dọc bờ biển|walk|🌅|beach
Watch the waves|Ngắm sóng biển|watch|🌊|beach
Look for crabs|Tìm cua|crouch|🦀|beach
Throw a stone into the water|Ném hòn đá xuống nước|toss|🪨|river
Drop the anchor|Thả neo|plantd|⚓
Steer the ship|Lái con tàu|steer|🚢
Look out from the lighthouse|Nhìn ra từ ngọn hải đăng|look|🔭
Dry off in the sun|Phơi mình cho khô dưới nắng|lie|☀️|beach
# Mùa đông và mạo hiểm|⛷️|snow
Ski down the mountain|Trượt tuyết xuống núi|board|🎿
Snowboard down the hill|Trượt ván tuyết xuống đồi|board|🏂
Ice skate on the lake|Trượt băng trên hồ|skate|⛸️
Build a snowman|Đắp người tuyết|dig|⛄
Throw a snowball|Ném bóng tuyết|toss|⚪
Make a snow angel|Nằm vẽ thiên thần tuyết|angel|❄️
Ride the sled|Ngồi xe trượt tuyết|drive|🛷
Shovel the snow|Xúc tuyết|dig|🪏
Catch a snowflake on your tongue|Hứng bông tuyết bằng lưỡi|lookup|❄️
Put on your gloves|Đeo găng tay vào|rubb|🧤
Wrap a scarf around your neck|Quàng khăn quanh cổ|necks|🧣
Pull on your winter boots|Xỏ ủng mùa đông|tie|🥾
Warm your hands by the fire|Hơ tay bên lửa|rubb|🔥|camp
Shiver in the cold|Run lên vì lạnh|cold|🥶
Walk carefully on the ice|Đi cẩn thận trên băng|tight|🧊
Play ice hockey|Chơi khúc côn cầu trên băng|putt|🏒
Drive a dog sled|Lái xe chó kéo|drive|🐕
Build an igloo|Xây lều tuyết|stack|🧊
Scrape the ice off the window|Cạo băng trên cửa sổ|scrub|🧊
Decorate the Christmas tree|Trang trí cây thông Noel|pick|🎄
Hang up the stockings|Treo tất Giáng sinh lên|pick|🧦|living
Climb the snowy mountain|Leo ngọn núi tuyết|climb|🏔️
Fly with a skydiving instructor|Bay cùng huấn luyện viên nhảy dù|sky|🪂|sky
Open the parachute|Bung dù|sky|🪂|sky
Fly in a wind tunnel|Bay trong đường hầm gió|sky|🪂|sky
Fly a hang glider|Bay tàu lượn|sky|🪂|sky
Ride in a hot air balloon|Đi khinh khí cầu|under2|🎈|sky
Climb the rock wall|Leo vách đá|climb|🧗|desert
Swing from a vine|Đu dây leo|hang|🌿|forest
Zip line through the forest|Trượt dây zipline qua rừng|hang|🪢|forest
Cross the rope bridge|Qua cầu dây|tight|🌉|forest
Raft down the river|Chèo bè vượt thác|row|🛶|river
Explore the dark cave|Khám phá hang tối|sneak|🔦|night
Ride a dirt bike|Lái mô tô địa hình|drive|🏍️|desert
Do a skateboard trick|Biểu diễn ván trượt|board|🛹|city
Roller skate in the park|Trượt patin trong công viên|skate|🛼|garden
Drive a go kart safely|Lái xe go-kart an toàn|drive|🏎️|road
Ride the roller coaster|Đi tàu lượn siêu tốc|coaster|🎢|party
Cross the finish line|Băng qua vạch đích|run|🏁|field
Raise the flag at the top|Cắm cờ trên đỉnh|show|🚩
# Nấu ăn|🍳|kitchen
Chop the onions|Băm hành tây|chop|🧅
Slice the tomatoes|Thái cà chua|chop|🍅
Peel the potatoes|Gọt vỏ khoai tây|peel|🥔
Grate the cheese|Bào phô mai|scrub|🧀
Mash the potatoes|Nghiền khoai tây|pound|🥔
Mince the garlic|Băm tỏi|chop|🧄
Dice the carrots|Cắt hạt lựu cà rốt|chop|🥕
Whisk the eggs|Đánh trứng|stir|🥚
Fry the rice|Rang cơm|flippan|🍚
Grill the steak|Nướng bít tết|flippan|🥩
Roast the chicken|Quay con gà|oven|🍗
Steam the dumplings|Hấp há cảo|stir|🥟
Boil the noodles|Luộc mì|stir|🍜
Drain the pasta|Vớt mì ống cho ráo nước|pour|🍝
Season the soup with pepper|Nêm tiêu vào súp|sprink|🌶️
Squeeze the lemon|Vắt chanh|squeeze|🍋
Crush the peanuts|Giã đậu phộng|pound|🥜
Marinate the meat|Ướp thịt|knead|🥩
Preheat the oven|Làm nóng lò trước|press|🔥
Set the kitchen timer|Hẹn giờ nấu|press|⏲️
Wash the vegetables|Rửa rau|scrub|🥬
Toss the salad|Trộn xà lách|stir|🥗
Make a sandwich|Làm bánh mì kẹp|stack|🥪
Spread butter on the bread|Phết bơ lên bánh mì|spread|🧈
Toast two slices of bread|Nướng hai lát bánh mì|press|🍞
Flip the pancakes|Lật bánh kếp|flippan|🥞
Fold the spring rolls|Cuốn chả giò|fold|🌯
Wrap the sushi|Cuộn sushi|fold|🍣
Stuff the peppers|Nhồi ớt chuông|stack|🫑
Skewer the meat|Xiên thịt|aimh|🍢
Deep fry the shrimp|Chiên ngập dầu con tôm|flippan|🍤
Measure one cup of rice|Đong một cốc gạo|pour|🍚
Open a can of beans|Mở hộp đậu|screw|🥫
Follow the recipe|Làm theo công thức|read|📖
Smell the curry|Ngửi mùi cà ri|sniff|🍛
Serve the food on a plate|Dọn thức ăn ra đĩa|giveit|🍽️
Set the table for dinner|Bày bàn ăn tối|stack|🍴
Put the leftovers in the fridge|Cất đồ ăn thừa vào tủ lạnh|press|🍱
Wash the dishes|Rửa bát đĩa|scrub|🍽️
Tie on your apron|Buộc tạp dề vào|tie|👩‍🍳
# Làm bánh và ăn uống|🍰|kitchen
Knead the dough|Nhào bột|knead|🫓
Roll out the dough|Cán bột|rollp|🥖
Sift the flour|Rây bột|sprink|🌾
Bake a cake|Nướng một cái bánh|oven|🎂
Bake some cookies|Nướng bánh quy|oven|🍪
Frost the cupcakes|Phủ kem lên bánh cupcake|spread|🧁
Whip the cream|Đánh bông kem|stir|🥛
Melt the chocolate|Đun chảy sô-cô-la|stir|🍫
Lick the spoon|Liếm cái muỗng|eat|🥄
Brew some coffee|Pha cà phê|pour|☕
Make a cup of green tea|Pha một tách trà xanh|pour|🍵
Pour milk over your cereal|Đổ sữa vào ngũ cốc|pour|🥣
Blend a smoothie|Xay sinh tố|shakeit|🥤
Squeeze some orange juice|Vắt nước cam|squeeze|🍊
Mix a fruit punch|Pha một ly nước trái cây|shakeit|🧃
Drink coconut water|Uống nước dừa|drink|🥥|beach
Drink through a straw|Uống bằng ống hút|drink|🧋
Blow on the hot soup|Thổi bát súp nóng|blow|🍲
Slurp the noodles|Húp mì sùm sụp|eat|🍜
Eat with chopsticks|Ăn bằng đũa|eat|🥢
Bite into a burger|Cắn một miếng burger|eat|🍔
Lick the ice cream|Liếm cây kem|eat|🍦
Peel a banana|Bóc vỏ chuối|peel|🍌
Eat a slice of pizza|Ăn một miếng pizza|eat|🍕
Dip the fries in ketchup|Chấm khoai tây vào tương cà|eat|🍟
Crunch on some popcorn|Nhai bắp rang rôm rốp|eat|🍿|living
Share your cookies|Chia sẻ bánh quy của bạn|giveit|🍪
Crack open a coconut|Bổ quả dừa|hammer|🥥
Spit out the watermelon seeds|Nhổ hạt dưa hấu ra|blow|🍉
Suck on a lollipop|Mút kẹo mút|eat|🍭
Chew some bubble gum|Nhai kẹo cao su|chew|🫧
Blow a big bubble with your gum|Thổi bong bóng kẹo cao su|blow|🫧
Try some spicy food|Thử món cay|hot|🌶️
Eat breakfast in bed|Ăn sáng trên giường|eat|🥐|bedroom
Have a midnight snack|Ăn khuya|eat|🍪
Order a bowl of pho|Gọi một tô phở|raise|🍜|city
Pick a cherry from the bowl|Nhặt một quả cherry từ bát|eat|🍒
Wipe your mouth with a napkin|Lau miệng bằng khăn giấy|wipef|🧻
Rub your full belly|Xoa cái bụng no|belly|😋
Raise your juice glass|Nâng ly nước trái cây|show|🧃|party
# Sức khỏe và chăm sóc bản thân|🩺|bathroom
Put on some lotion|Thoa kem dưỡng da|rubb|🧴
Look at yourself in the mirror|Soi mình trong gương|look|🪞
Spray some perfume|Xịt chút nước hoa|spray|🧴
Paint your nails|Sơn móng tay|nails|💅
Put on lip balm|Thoa son dưỡng môi|lips|💄
Wash behind your ears|Rửa sau tai|ear|🧼
Clean your glasses|Lau kính|wipeh|👓
Put on your glasses|Đeo kính vào|face|👓
Put in your contact lenses|Đeo kính áp tròng|lips|👁️
Style your hair with gel|Vuốt keo tạo kiểu tóc|hairs|💈
Get a haircut|Đi cắt tóc|hairs|💇|city
Take a bubble bath|Tắm bồn bong bóng|bath|🛁
Put on your pajamas|Mặc đồ ngủ vào|necks|👚|bedroom
Set your alarm clock|Đặt đồng hồ báo thức|press|⏰|bedroom
Snooze the alarm|Tắt báo thức ngủ thêm|snooze|⏰|bedroom
Take a power nap|Chợp mắt một lát|snooze|😴|living
Fluff your pillow|Vỗ phồng cái gối|shakeit|🛏️|bedroom
Pull up the blanket|Kéo chăn lên|snooze|🛌|bedroom
Take your temperature|Đo nhiệt độ|lips|🌡️|clinic
Take your medicine|Uống thuốc|drink|💊|clinic
Put on a bandage|Dán băng cá nhân|wrist|🩹|clinic
Clean the cut on your knee|Rửa vết xước ở đầu gối|tie|🩹|clinic
Put an ice pack on your ankle|Chườm đá lên mắt cá chân|tie|🧊|clinic
Get a flu shot|Tiêm phòng cúm|wrist|💉|clinic
Open wide for the dentist|Há miệng to cho nha sĩ|aah|🦷|clinic
Read the eye chart|Đọc bảng đo thị lực|look|👁️|clinic
Step on the bathroom scale|Bước lên cân trong phòng tắm|look|⚖️
Take your vitamins|Uống vitamin|drink|🍊
Drink a glass of warm milk|Uống một ly sữa ấm|drink|🥛|kitchen
Massage your neck|Xoa bóp cổ|ear|💆|living
Rub your temples|Xoa thái dương|think|💆|living
Crack your knuckles|Bẻ khớp tay|rubb|👊|living
Put on a face mask|Đeo khẩu trang|face|😷
Wear earplugs|Đeo nút tai|ear|🎧|bedroom
Pluck your eyebrows|Nhổ lông mày|lips|🪮
Trim your mustache|Tỉa ria mép|lips|✂️
Soak your feet in warm water|Ngâm chân nước ấm|watch|🦶
Check your blood pressure|Đo huyết áp|wrist|🩺|clinic
Hang your towel up to dry|Treo khăn lên cho khô|pick|🧖
Put your toothbrush in the cup|Cắm bàn chải vào cốc|press|🪥
# Dọn nhà và giặt giũ|🧹|living
Dust the shelves|Phủi bụi trên kệ|wipeh|🪶
Wipe the windows|Lau cửa sổ|wipeh|🪟
Scrub the bathtub|Cọ bồn tắm|scrub|🛁|bathroom
Clean the toilet|Cọ bồn cầu|scrub|🚽|bathroom
Unclog the sink|Thông bồn rửa|pound|🪠|bathroom
Load the washing machine|Cho đồ vào máy giặt|plantd|🧺|bathroom
Add some detergent|Cho thêm bột giặt|pour|🧴|bathroom
Hang the laundry outside|Phơi đồ ngoài trời|pick|👕|porch
Take in the laundry|Rút đồ vào|pick|🧺|porch
Iron your shirt|Ủi áo sơ mi|iron|👔|bedroom
Match your socks|Ghép đôi tất|nails|🧦|bedroom
Fold the blanket|Gấp chăn|fold|🛌|bedroom
Fold the towels|Gấp khăn tắm|fold|🧖|bathroom
Sort the dirty clothes|Phân loại quần áo bẩn|plantd|👖|bedroom
Remove the stain|Tẩy vết bẩn|scrub|👕|bathroom
Load the dishwasher|Xếp bát vào máy rửa chén|plantd|🍽️|kitchen
Dry the plates|Lau khô đĩa|wipeh|🍽️|kitchen
Clean out the fridge|Dọn sạch tủ lạnh|scrub|🧽|kitchen
Wipe the stove|Lau bếp|scrub|🧽|kitchen
Scrub the pots|Cọ nồi|scrub|🍲|kitchen
Sort the recycling|Phân loại rác tái chế|plantd|♻️|porch
Sweep the porch|Quét hiên nhà|sweep|🧹|porch
Shake out the rug|Giũ tấm thảm|shakeit|🧶|porch
Polish the silver spoons|Đánh bóng thìa bạc|wipeh|🥄|kitchen
Polish your shoes|Đánh giày|wipeh|👞|porch
Air out the room|Mở cho phòng thoáng khí|press|🪟|bedroom
Vacuum under the sofa|Hút bụi dưới ghế sofa|sweep|🧹
Get rid of the spider web|Dẹp mạng nhện|pick|🕸️
Let the butterfly out of the house|Thả con bướm ra khỏi nhà|wave|🦋
Fill the cookie jar|Đổ đầy hũ bánh quy|sprink|🍪|kitchen
Light a scented candle|Thắp nến thơm|aimh|🕯️
Change the light bulb|Thay bóng đèn|pick|💡
Hang a picture on the wall|Treo tranh lên tường|pick|🖼️
Straighten the picture frame|Chỉnh lại khung tranh cho thẳng|press|🖼️
Rearrange the furniture|Sắp xếp lại đồ đạc|push|🪑
Move the armchair|Dời ghế bành|push|🛋️
Empty the waste basket|Đổ sọt rác|pour|🗑️|porch
Organize your bookshelf|Sắp xếp kệ sách|pick|📚
Declutter your closet|Dọn bớt đồ trong tủ quần áo|plantd|👗|bedroom
Put fresh flowers in the vase|Cắm hoa tươi vào bình|stack|💐
# Sửa chữa và xây dựng|🔨|work
Hammer the nail|Đóng đinh|hammer|🔨
Pull out the nail|Nhổ cái đinh ra|pull|🔩
Tighten the screw|Siết chặt con ốc|screw|🪛
Loosen the bolt|Nới lỏng bu lông|screw|🔧
Saw the wood in half|Cưa đôi tấm gỗ|saw|🪚
Drill a hole in the wall|Khoan một lỗ trên tường|drill|🪛
Sand the table|Chà nhám cái bàn|scrub|🪵
Measure the board|Đo tấm ván|measure|📏
Paint the wall|Sơn tường|paintw|🖌️
Roll paint on the ceiling|Lăn sơn trần nhà|paintw|🎨
Climb the ladder|Leo thang|climb|🪜
Hold the ladder steady|Giữ thang cho chắc|push|🪜
Lay the bricks|Xây gạch|stack|🧱
Mix the cement|Trộn xi măng|dig|🪣
Carry the bricks|Khuân gạch|carry|🧱
Push the wheelbarrow|Đẩy xe cút kít|pushw|🛞
Fix the leaky faucet|Sửa vòi nước rỉ|screw|🚰|bathroom
Patch the hole in the tent|Vá lỗ thủng trên lều|sew|⛺
Glue the broken vase|Dán cái bình vỡ|nails|🏺|living
Tape up the box|Dán băng keo thùng|spread|📦
Pump up the tire|Bơm lốp xe|pump|🛞
Change the flat tire|Thay lốp xe xẹp|screw|🛞|road
Fix your bike|Sửa xe đạp|screw|🚲
Oil the chain|Tra dầu vào xích|pour|⛓️
Check the engine|Kiểm tra động cơ|crouch|⚙️
Put together the bookshelf|Lắp ráp kệ sách|hammer|📚|living
Read the instruction manual|Đọc sách hướng dẫn|read|📘
Replace the batteries|Thay pin|nails|🔋|living
Fix the doorbell|Sửa chuông cửa|screw|🔔|porch
Tighten the loose doorknob|Siết tay nắm cửa bị lỏng|screw|🚪|porch
Stack the firewood|Xếp chồng củi|stack|🪵|forest
Weld the metal|Hàn kim loại|weld|⚡
Put on your hard hat|Đội mũ bảo hộ|wear|⛑️
Put on your safety goggles|Đeo kính bảo hộ|face|🥽
Pull the lever|Kéo cần gạt|pull|🕹️
Operate the crane|Điều khiển cần cẩu|steer|🏗️
Dig a deep hole|Đào một cái hố sâu|dig|🕳️
Plaster the wall|Trát tường|spread|🧱
Tie a strong knot|Buộc một nút thắt chắc|tieh|🪢
Put your tools back in the box|Cất dụng cụ vào hộp|plantd|🧰
# Làm vườn và nông trại|🌻|garden
Plant a tree|Trồng một cái cây|plantd|🌱
Sow the seeds|Gieo hạt|sprink|🌾
Dig up the carrots|Đào cà rốt lên|dig|🥕
Water the roses|Tưới hoa hồng|pour|🌹
Pull out the weeds|Nhổ cỏ dại|pull|🌿
Rake the leaves|Cào lá|sweep|🍂
Mow the lawn|Cắt cỏ|pushw|🌱
Trim the hedge|Tỉa hàng rào cây|snip|🌳
Pick the apples|Hái táo|pick|🍎
Pick some strawberries|Hái dâu tây|plantd|🍓
Smell the flowers|Ngửi hoa|sniff|🌸
Make a flower crown|Kết vòng hoa đội đầu|wear|🌼
Chase a butterfly|Đuổi theo con bướm|run|🦋
Catch a ladybug|Bắt một con bọ rùa|catch|🐞
Spray the garden with the hose|Xịt nước tưới vườn bằng vòi|spray|💦
Dance with the scarecrow|Nhảy với bù nhìn rơm|dance|🎃|farm
Milk the cow|Vắt sữa bò|milk|🐄|farm
Feed the chickens|Cho gà ăn|feed|🐔|farm
Collect the eggs|Nhặt trứng|plantd|🥚|farm
Shear the sheep|Xén lông cừu|snipd|🐑|farm
Drive the tractor|Lái máy kéo|drive|🚜|farm
Harvest the corn|Thu hoạch ngô|pick|🌽|farm
Stack the hay|Chất rơm|stack|🌾|farm
Plant the rice|Cấy lúa|plantd|🌾|farm
Plow the field|Cày ruộng|pushw|🐃|farm
Ride the water buffalo|Cưỡi trâu|rideg|🐃|farm
Feed the pigs|Cho lợn ăn|feed|🐖|farm
Herd the sheep|Lùa cừu|runpet|🐑|farm
Brush the horse|Chải lông ngựa|petu|🐎|farm
Pick the grapes|Hái nho|pick|🍇|farm
Stomp on the grapes|Giẫm nho|stomp|🍇|farm
Collect honey from the beehive|Lấy mật từ tổ ong|pick|🍯|farm
Watch the busy bees|Ngắm đàn ong chăm chỉ|watch|🐝|farm
Carry a basket of vegetables|Mang giỏ rau|carry|🧺|farm
Pick a giant pumpkin|Hái quả bí ngô khổng lồ|press2|🎃|farm
Shake the mango tree|Rung cây xoài|push|🥭|farm
Fix the fence|Sửa hàng rào|hammer|🪵|farm
Open the barn door|Mở cửa chuồng|pull|🚪|farm
Hang a bird feeder|Treo máng ăn cho chim|pick|🐦
Relax in the hammock|Thư giãn trên võng|hammock|🌴
# Động vật và thú cưng|🐶|garden
Walk the dog|Dắt chó đi dạo|walkpet|🐕
Teach the dog to sit|Dạy chó ngồi|petp|🐕
Throw a stick for the dog|Ném que cho chó|toss|🦴
Give the dog a bath|Tắm cho chó|washpet|🐩|bathroom
Pet the cat|Vuốt ve con mèo|pet|🐈|living
Play with the kitten|Chơi với mèo con|pet|🐱|living
Feed the goldfish|Cho cá vàng ăn|sprink|🐠|living
Clean the fish tank|Rửa bể cá|wipeh|🐠|living
Hold the hamster|Bế con chuột hamster|hugp|🐹|living
Feed the rabbit a carrot|Cho thỏ ăn cà rốt|feed|🐇
Talk to the parrot|Nói chuyện với con vẹt|talk|🦜|living
Ride the horse|Cưỡi ngựa|rideg|🐎|farm
Ride the camel|Cưỡi lạc đà|rideg|🐪|desert
Race the turtle|Chạy đua với rùa|crawl|🐢
Hop like a frog|Nhảy như ếch|froghop|🐸
Waddle like a duck|Đi lạch bạch như vịt|waddle|🦆|river
Crawl like a bear|Bò như gấu|crawl|🐻|forest
Slither like a snake|Trườn như rắn|slither|🐍|forest
Climb like a monkey|Leo trèo như khỉ|climb|🐒|forest
Stand like a flamingo|Đứng như hồng hạc|treep|🦩|river
Flap your arms like a bird|Vỗ tay như chim|flap|🐦|sky
Gallop like a horse|Phi như ngựa|gallop|🐴|farm
Hop like a kangaroo|Nhảy như chuột túi|froghop|🦘|desert
Walk sideways like a crab|Đi ngang như cua|crab|🦀|beach
Beat your chest like a gorilla|Đấm ngực như khỉ đột|chest|🦍|forest
Feed the ducks|Cho vịt ăn|feed|🦆|river
Watch the birds|Ngắm chim|look|🐦|forest
Follow the ants|Đi theo đàn kiến|crouch|🐜
Rescue the cat from the tree|Cứu mèo trên cây|pick|🐈
Hug the panda|Ôm gấu trúc|hugp|🐼|forest
Tickle the puppy|Cù con cún|pet|🐶|living
Whisper to the horse|Thì thầm với ngựa|petu|🐎|farm
Cut the dog's nails|Cắt móng cho chó|snipd|🐕|living
Take the cat to the vet|Đưa mèo đi thú y|carry|🐈|clinic
Follow the footprints|Lần theo dấu chân|crouch|🐾|forest
Look at the snake through the glass|Nhìn con rắn qua lớp kính|look|🐍|forest
Draw a picture of the tiger|Vẽ một bức tranh con hổ|paintw|🐅|forest
Swim with the dolphins|Bơi cùng cá heo|swim|🐬|sea
Listen to the frogs|Lắng nghe tiếng ếch|listen|🐸|night
Tuck the puppy into bed|Đắp chăn cho cún đi ngủ|pet|🐶|bedroom
# Cắm trại và thiên nhiên|⛺|camp
Pitch the tent|Dựng lều|hammer|⛺
Light the campfire|Nhóm lửa trại|crouch|🔥
Gather some firewood|Nhặt củi|plantd|🪵
Roast a marshmallow|Nướng kẹo dẻo|aimh|🍡
Tell a ghost story|Kể chuyện ma|spooky|👻
Sing around the campfire|Hát quanh lửa trại|sing|🔥
Crawl into your sleeping bag|Chui vào túi ngủ|lie|🛌
Look at the stars|Ngắm sao|lie|⭐|night
Make a wish on a shooting star|Ước khi thấy sao băng|wish|🌠|night
Turn on the flashlight|Bật đèn pin|aimh|🔦|night
Hike up the mountain|Leo bộ lên núi|hike|🥾|forest
Carry a heavy backpack|Mang ba lô nặng|hike|🎒|forest
Read the map|Đọc bản đồ|read|🗺️
Check the compass|Xem la bàn|look2|🧭
Cross the river|Băng qua sông|tight|🪨|river
Fill your water bottle at the stream|Đổ đầy bình nước ở suối|plantd|💧|river
Measure the tree|Đo cái cây|measure|🌳|forest
Put up the mosquito net|Giăng mùng chống muỗi|umb|⛺
Spray some bug spray|Xịt thuốc chống côn trùng|spray|🦟
Pick wild mushrooms|Hái nấm rừng|plantd|🍄|forest
Pick some wildflowers|Hái hoa dại|plantd|🌼|garden
Hug a tree|Ôm cái cây|hugp|🌳|forest
Skip stones on the lake|Ném lia thia trên hồ|toss|🪨|river
Listen to the birds|Nghe chim hót|listen|🐦|forest
Watch the sunrise|Ngắm bình minh|watch|🌅|beach
Watch the sunset|Ngắm hoàng hôn|watch|🌇|beach
Fly a kite|Thả diều|kite|🪁|sky
Jump in a puddle|Nhảy vào vũng nước|jump|💦|rain
Walk in the rain|Đi dưới mưa|walku|☔|rain
Open your umbrella|Mở ô ra|umb|☂️|rain
Put on your raincoat|Mặc áo mưa vào|necks|🧥|rain
Stay indoors during the storm|Ở trong nhà khi có bão|watch|⛈️|living
Follow the rainbow|Đi theo cầu vồng|walk|🌈|sky
Blow on a dandelion|Thổi bông bồ công anh|blow|🌼|garden
Roll down the hill|Lăn xuống đồi|rolld|🌿|garden
Lie in the grass|Nằm trên cỏ|lie|🍀|garden
Have a picnic|Đi dã ngoại|eat|🧺|garden
Put out the campfire|Dập lửa trại|pour|🪣
Wave at the moon|Vẫy tay chào mặt trăng|wave|🌙|night
Pack up the tent|Thu dọn lều|fold|⛺
# Đi lại và phương tiện|🚗|road
Ride your bike|Đạp xe|pedal|🚲
Ride a motorbike|Đi xe máy|drive|🛵|city
Put on your helmet|Đội mũ bảo hiểm|wear|⛑️
Drive the car|Lái xe hơi|drive|🚗
Start the engine|Khởi động máy|steer|🔑
Honk the horn|Bấm còi|press|📯|city
Step on the brakes|Đạp phanh|foot|🛑
Check your speed|Kiểm tra tốc độ|look2|⏱️
Fasten your seat belt|Thắt dây an toàn|tieh|🚗
Turn the steering wheel|Xoay vô lăng|steer|🛞
Park the car|Đỗ xe|drive|🅿️|city
Fill the car with gas|Đổ xăng cho xe|pour|⛽
Charge your electric car|Sạc xe điện|press|🔌
Wash the car|Rửa xe|scrub|🚗|porch
Push the broken car|Đẩy chiếc xe hỏng|pushw|🚙
Stop at the red light|Dừng lại ở đèn đỏ|halt|🚦|city
Cross the street|Băng qua đường|walk|🚸|city
Look both ways|Nhìn cả hai bên đường|lookb|🚦|city
Hail a taxi|Vẫy taxi|raise|🚕|city
Take the subway|Đi tàu điện ngầm|drive|🚇|city
Hold on to the handrail|Bám vào tay vịn|hang1|🚌|city
Give up your seat on the bus|Nhường ghế trên xe buýt|giveit|💺|city
Run after the bus|Chạy đuổi theo xe buýt|run|🚌|city
Drive the fire truck|Lái xe cứu hỏa|drive|🚒|city
Drive the ambulance|Lái xe cứu thương|drive|🚑|city
Drive a big truck|Lái xe tải lớn|drive|🚚
Ride a scooter|Đi xe trượt|board|🛴|city
Ride the train|Đi tàu hỏa|drive|🚂|farm
Fly the airplane|Lái máy bay|drive|✈️|sky
Fly a helicopter|Lái trực thăng|drive|🚁|sky
Ride the ferry|Đi phà|board|⛴️|sea
Ride the cable car|Đi cáp treo|drive|🚠|snow
Ride in a rickshaw|Ngồi xe kéo|drive|🛺|city
Use the GPS|Dùng GPS|look2|📱
Ask for directions|Hỏi đường|talk|🗺️|city
Give directions to a tourist|Chỉ đường cho du khách|point|🧭|city
Check the rearview mirror|Nhìn gương chiếu hậu|look|🪞
Take the elevator|Đi thang máy|press|🛗|city
Walk up the stairs|Đi bộ lên cầu thang|stairs|🪜|city
Lock your bike|Khóa xe đạp|tie|🔒|city
# Du lịch|✈️|airport
Pack your suitcase|Xếp hành lý vào vali|plantd|🧳|bedroom
Sit on your full suitcase|Ngồi đè lên chiếc vali đầy ắp|sitbounce|🧳|bedroom
Roll your suitcase to the gate|Kéo vali ra cổng|walk|🧳
Show your passport|Xuất trình hộ chiếu|show|🛂
Go through security|Đi qua cửa an ninh|hands|🛃
Print your boarding pass|In thẻ lên máy bay|press|🎫
Board the plane|Lên máy bay|stairs|🛫
Put your bag in the overhead bin|Cất túi lên ngăn trên đầu|pick|💼
Look out the airplane window|Nhìn ra cửa sổ máy bay|look|🛩️|sky
Wait at the airport|Chờ ở sân bay|bored|🕰️
Pick up your luggage|Lấy hành lý|carry|🧳
Exchange some money|Đổi tiền|giveit|💵
Buy a postcard|Mua bưu thiếp|giveit|🏞️|city
Write a postcard to your grandma|Viết bưu thiếp cho bà|write|🏞️|beach
Buy a souvenir|Mua quà lưu niệm|show|🗿|shop
Take a selfie|Chụp ảnh tự sướng|selfie|🤳|city
Take a picture of the temple|Chụp ảnh ngôi đền|photo|📷|castle
Follow the tour guide|Đi theo hướng dẫn viên|walk|🚩|city
Check into the hotel|Nhận phòng khách sạn|talk|🏨|city
Unpack your bags|Dỡ hành lý|plantd|👕|bedroom
Order room service|Gọi đồ ăn lên phòng|phone|☎️|bedroom
Take a photo of the pyramid|Chụp ảnh kim tự tháp|photo|📷|desert
Ride a gondola|Đi thuyền gondola|row|🛶|river
Walk on the Great Wall|Đi trên Vạn Lý Trường Thành|walk|🏯|castle
Visit the museum|Tham quan bảo tàng|look|🏺|studio
Try the street food|Thử đồ ăn đường phố|eat|🍢|city
Bargain at the market|Trả giá ở chợ|talk|💰|shop
Learn a few words of French|Học vài từ tiếng Pháp|talk|🥐|city
Explore the old city|Khám phá phố cổ|walk|🗺️|city
Float down the river on a tube|Thả phao trôi sông|float|🛟|river
Wear a conical hat|Đội nón lá|wear|👒|farm
Release a flying lantern|Thả đèn trời|up|🏮|night
Throw a coin into the fountain|Ném đồng xu vào đài phun nước|toss|🪙|city
Relax in the hot spring|Thư giãn trong suối nước nóng|bath|♨️|snow
Take a photo of the Eiffel Tower|Chụp ảnh tháp Eiffel|photo|🗼|city
Ride a safari jeep|Đi xe jeep ngắm thú|drive|🚙|desert
Watch the fireworks|Ngắm pháo hoa|lookup|🎆|night
Plan your next trip|Lên kế hoạch chuyến đi tới|think|🌍|living
Pin a place on the map|Ghim một địa điểm trên bản đồ|press|📍|class
Wave goodbye at the station|Vẫy tay tạm biệt ở nhà ga|wave|🚉|city
# Học tập|📚|class
Write your name|Viết tên của bạn|write|✏️
Sharpen your pencil|Gọt bút chì|screw|✏️
Erase the mistake|Tẩy lỗi sai|scrub|🧽
Highlight the new words|Tô nổi bật từ mới|spread|🖍️
Look up a word in the dictionary|Tra một từ trong từ điển|read|📕
Take notes in class|Ghi chép trong lớp|write|📓
Solve the math problem|Giải bài toán|think|➗
Count to one hundred|Đếm đến một trăm|count|💯
Spell your name out loud|Đánh vần to tên của bạn|talk|🔤
Read the poem aloud|Đọc to bài thơ|read|📜
Learn the alphabet|Học bảng chữ cái|point|🔠
Practice your handwriting|Luyện chữ viết|write|✍️
Draw a triangle|Vẽ hình tam giác|paintw|🔺
Measure the line with a ruler|Đo đường kẻ bằng thước|measure|📏
Use a calculator|Dùng máy tính bỏ túi|type|🧮
Study for the exam|Ôn thi|read|📖
Take the test|Làm bài kiểm tra|write|📝
Check your answers|Kiểm tra lại câu trả lời|look2|✅
Ask the teacher a question|Hỏi giáo viên một câu|raise|❓
Answer the question|Trả lời câu hỏi|talk|💡
Give a presentation|Thuyết trình|point|📊
Work in a group|Làm việc nhóm|talk|👥
Borrow a book from the library|Mượn sách ở thư viện|carry|📚
Whisper in the library|Thì thầm trong thư viện|whisper|🤫
Return the library book|Trả sách thư viện|giveit|📗
Open your notebook|Mở vở ra|read|📒
Pack your school bag|Soạn cặp đi học|plantd|🎒|bedroom
Clean the chalkboard|Lau bảng|wipeh|🧽
Memorize ten new words|Học thuộc mười từ mới|think|🧠
Translate the sentence|Dịch câu này|write|🌐
Listen and repeat|Nghe và nhắc lại|listen|🔊
Point to Vietnam on the globe|Chỉ Việt Nam trên quả địa cầu|point|🌏
Pay attention in class|Chú ý trong lớp|listen|📖
Share your pencil with your friend|Cho bạn mượn bút chì|giveit|✏️
Line up at the door|Xếp hàng ở cửa|march|🚪
Play at recess|Chơi giờ ra chơi|jump|🛝
Wear your school uniform|Mặc đồng phục|necks|👔|bedroom
Get an A on the test|Được điểm A bài kiểm tra|cheer|🅰️
Throw your graduation cap|Tung mũ tốt nghiệp|up|🎓
Hang up your diploma|Treo bằng tốt nghiệp|pick|📜|living
# Khoa học và vũ trụ|🚀|lab
Look through the microscope|Nhìn qua kính hiển vi|look2|🔬
Look through the telescope|Nhìn qua kính thiên văn|look|🔭|night
Mix the colored water|Pha nước màu|stir|🧪
Heat the test tube|Đun nóng ống nghiệm|aimh|🧪
Wear a lab coat|Mặc áo choàng thí nghiệm|necks|🥼
Write down the results|Ghi lại kết quả|write|📋
Make a volcano erupt|Làm núi lửa phun trào|boom|🌋
Test the magnet|Thử nam châm|pull|🧲
Build a robot|Chế tạo một con rô-bốt|screw|🤖
Fly a drone|Lái máy bay không người lái|steer|🛸|sky
Launch the rocket|Phóng tên lửa|press|🚀|space
Fly to the moon|Bay lên mặt trăng|drive|🚀|space
Walk on the moon|Đi trên mặt trăng|moonw|🌕|space
Float in space|Lơ lửng trong không gian|float|🪐|space
Put on your space helmet|Đội mũ phi hành gia|wear|🪖|space
Plant a flag on Mars|Cắm cờ trên sao Hỏa|plantd|🚩|space
Count the stars|Đếm sao|lookup|⭐|night
Shake hands with an alien|Bắt tay người ngoài hành tinh|shakeh|👽|space
Study the planets|Tìm hiểu các hành tinh|read|🪐|space
Catch a falling star|Bắt một ngôi sao rơi|catch|🌟|space
Dig up a dinosaur bone|Đào xương khủng long|dig|🦴|desert
Discover a new fossil|Phát hiện hóa thạch mới|crouch|🐚|desert
Examine the leaf|Quan sát chiếc lá|look2|🍃|forest
Use a magnifying glass|Dùng kính lúp|look2|🔍
Measure the temperature|Đo nhiệt độ môi trường|look2|🌡️
Weigh the rock|Cân hòn đá|balance|🪨
Drop the ball to test gravity|Thả bóng để thử trọng lực|drop|🎾
Turn on the model train|Bật đoàn tàu mô hình|press|🚂
Connect the wires on the model|Nối dây của mô hình|nails|🔌
Watch the eclipse|Xem nhật thực|lookup|🌒|night
Invent a time machine|Phát minh cỗ máy thời gian|hammer|⏳
Travel back in time|Du hành về quá khứ|spinv|⏰|space
Clone yourself|Nhân bản chính mình|magic|🧬
Study the human brain|Nghiên cứu bộ não người|think|🧠
Grow a plant from a seed|Trồng cây từ hạt|plantd|🌱|garden
Make a paper airplane|Gấp máy bay giấy|fold|🛩️
Throw the paper airplane|Phóng máy bay giấy|toss|🛩️|sky
Make a rainbow with a prism|Tạo cầu vồng bằng lăng kính|show|🌈
Have a great idea|Nảy ra ý tưởng tuyệt vời|idea|💡
Win the science fair|Thắng hội thi khoa học|show|🏆
# Văn phòng và công nghệ|💻|office
Type an email|Gõ email|type|📧
Send the message|Gửi tin nhắn|press|📤
Answer the phone|Nghe điện thoại|phone|📞
Hang up the phone|Cúp máy|press|☎️
Text your best friend|Nhắn tin cho bạn thân|text|💬
Charge your phone|Sạc điện thoại|press|🔋|bedroom
Turn on the computer|Bật máy tính|press|🖥️
Restart your laptop|Khởi động lại máy tính xách tay|press|💻
Click the mouse|Nhấp chuột|press|🖱️
Print the document|In tài liệu|press|🖨️
Make a photocopy|Sao một bản photo|press|📄
Staple the papers together|Bấm ghim giấy lại|pound|📎
Sign the contract|Ký hợp đồng|write|🖋️
Stamp the letter|Đóng dấu lá thư|pound|✉️
Mail a letter|Gửi một lá thư|giveit|📮|city
Shake hands with your boss|Bắt tay sếp|shakeh|🤝
Join a video call|Tham gia cuộc gọi video|talk|🎥
Unmute your microphone|Bật lại micro|press|🎙️
Share your screen|Chia sẻ màn hình|point|🖥️
Type your full name|Gõ họ tên đầy đủ của bạn|type|⌨️
Back up your files|Sao lưu tập tin|press|💾
Delete the old files|Xóa tập tin cũ|press|🗑️
Search the internet|Tìm kiếm trên mạng|type|🔎
Write some code|Viết vài dòng mã|type|👨‍💻
Fix the bug|Sửa lỗi phần mềm|think|🐛
Take a coffee break|Nghỉ uống cà phê|drink|☕
Attend the meeting|Dự cuộc họp|sitn|📋
Take minutes at the meeting|Ghi biên bản cuộc họp|write|📋
Work overtime|Làm thêm giờ|type|🌙
Meet the deadline|Hoàn thành đúng hạn|cheer|📅
Check your calendar|Xem lịch|look2|📅
Set a reminder|Đặt lời nhắc|text|⏰
File the documents|Lưu hồ sơ giấy tờ|pick|🗂️
Shred the old papers|Hủy giấy tờ cũ|press|📃
Swivel in your office chair|Xoay ghế văn phòng|swivel|💺
Clean your desk|Dọn bàn làm việc|scrub|🧽
Put on your tie|Thắt cà vạt|tieh|👔
Interview for a job|Phỏng vấn xin việc|sitn|💼
Ask for a raise|Xin tăng lương|talk|💵
Get a promotion|Được thăng chức|cheer|📈
# Mua sắm và thành phố|🛍️|shop
Push the shopping cart|Đẩy xe mua hàng|pushw|🛒
Check the price tag|Xem nhãn giá|look2|🏷️
Compare the prices|So sánh giá cả|lookb|🏷️
Try on a new hat|Thử một chiếc mũ mới|wear|🎩
Try on some high heels|Thử giày cao gót|tightw|👠
Put your savings into your wallet|Cất tiền tiết kiệm vào ví của bạn|put|👛
Pay with cash|Trả bằng tiền mặt|giveit|💵
Pay by card|Trả bằng thẻ|press|💳
Ask for a discount|Xin giảm giá|talk|💸
Ask for the receipt|Xin hóa đơn|raise|🧾
Return the broken toaster|Trả lại máy nướng bánh hỏng|giveit|🍞
Carry the grocery bags|Xách túi đồ chợ|carry|🛍️
Smell the fresh bread|Ngửi bánh mì mới ra lò|sniff|🥖
Choose a birthday card|Chọn thiệp sinh nhật|look2|💌
Buy a bunch of flowers|Mua một bó hoa|giveit|💐
Window shop|Ngắm đồ qua cửa kính|walk|👗
Wait in line|Đứng chờ xếp hàng|bored|⏳
Save some coins in a jar|Để dành vài đồng xu trong lọ|sprink|🪙|city
Put a coin in the vending machine|Bỏ xu vào máy bán hàng|press|🪙|city
Order a coffee to go|Gọi cà phê mang đi|raise|☕|city
Read the menu|Đọc thực đơn|read|📋|city
Call the waiter|Gọi bồi bàn|raise|🛎️|city
Ask for the bill|Xin tính tiền|raise|🧾|city
Leave a tip|Để lại tiền boa|giveit|🪙|city
Buy a movie ticket|Mua vé xem phim|giveit|🎟️|city
Watch a funny movie|Xem một bộ phim hài|watch|🎬|city
Feed the pigeons in the square|Cho bồ câu ăn ở quảng trường|feed|🐦|city
Read the newspaper on a bench|Đọc báo trên ghế đá|sitread|📰|garden
Jog in the park|Chạy bộ trong công viên|run|👟|garden
Swing on the swing|Chơi xích đu|hangsw|🛝|garden
Slide down the slide|Trượt cầu trượt|slide|🛝|garden
Play on the seesaw|Chơi bập bênh|sitbounce|🛝|garden
Climb the monkey bars|Leo thang khỉ|hang|🐒|garden
Visit your neighbor|Sang thăm hàng xóm|knock|🏡|road
Knock on the door|Gõ cửa|knock|🚪|road
Ring the doorbell|Bấm chuông cửa|press|🔔|road
Help an old lady across the street|Giúp bà cụ qua đường|walk|👵|city
Pick up litter in the street|Nhặt rác trên phố|plantd|🥤|city
Wave to the police officer|Vẫy chào chú cảnh sát|wave|👮|city
Spray paint a mural|Phun sơn tranh tường|spray|🎨|city
# Nghề nghiệp|👷|city
Spray water with the fire hose|Phun nước bằng vòi cứu hỏa|spray|🚒
Slide down the fire pole|Trượt cột cứu hỏa|slidep|🚒
Rescue the people from the building|Cứu người khỏi tòa nhà|carry|🧯
Direct the traffic|Điều khiển giao thông|traffic|🚦
Help a lost child find the way|Giúp một em bé lạc tìm đường|walk|👦
Write a parking ticket|Viết vé phạt đỗ xe|write|🎫
Listen to the patient's heart|Nghe tim bệnh nhân|listen|🩺|clinic
Give the patient some water|Đưa nước cho bệnh nhân|giveit|🥛|clinic
Take the patient's pulse|Bắt mạch bệnh nhân|wrist|❤️|clinic
Push the wheelchair|Đẩy xe lăn|pushw|🦽|clinic
Bandage the arm|Băng bó cánh tay|wrap|🩹|clinic
Pull out the bad tooth|Nhổ chiếc răng sâu|pull|🦷|clinic
Deliver the mail|Giao thư|giveit|📬|road
Deliver a pizza|Giao bánh pizza|drive|🛵|road
Deliver the package|Giao gói hàng|carry|📦|road
Cut the customer's hair|Cắt tóc cho khách|snip|✂️|shop
Take the customer's order|Nhận gọi món của khách|write|📝
Carry a tray of drinks|Bưng khay nước|tray|🥤
Wait on the tables|Phục vụ bàn|tray|🍽️
Make a pizza|Làm bánh pizza|spinp|🍕|kitchen
Bake bread at dawn|Nướng bánh mì lúc bình minh|oven|🥖|kitchen
Teach the class|Dạy cả lớp|point|📐|class
Grade the papers|Chấm bài|write|💯|class
Read the news on TV|Đọc bản tin trên TV|talk|📺|office
Interview a famous singer|Phỏng vấn ca sĩ nổi tiếng|mich|🎤|stage
Film a movie|Quay một bộ phim|photo|🎥|stage
Direct the actors|Chỉ đạo diễn viên|shout|🎬|stage
Fly the passengers to Paris|Chở hành khách bay tới Paris|drive|✈️|sky
Mop the hospital floor|Lau sàn bệnh viện|sweep|🧹|clinic
Guard the museum|Canh gác bảo tàng|salute|🏛️
Sew a dress|May một chiếc váy|sewm|👗|studio
Design a house|Thiết kế một ngôi nhà|write|📐|office
Paint the fence|Sơn hàng rào|paintw|🖌️|garden
Drive the garbage truck|Lái xe rác|drive|🚛
Sell balloons|Bán bóng bay|kite|🎈|party
Sell ice cream|Bán kem|giveit|🍦|beach
Speak clearly in the meeting|Phát biểu rõ ràng trong cuộc họp|point|📊|office
Train the lions|Huấn luyện sư tử|petp|🦁|stage
Guide the tourists|Dẫn đoàn du khách|point|🚩|castle
Clean the skyscraper windows|Lau cửa kính nhà chọc trời|wipeh|🏙️
# Mỹ thuật và thủ công|🎨|studio
Paint a portrait|Vẽ một bức chân dung|paintw|🖼️
Sketch a landscape|Phác họa phong cảnh|write|🏞️
Color the picture|Tô màu bức tranh|spread|🖍️
Mix blue and yellow paint|Trộn màu xanh và vàng|stir|🎨
Draw a funny face|Vẽ một khuôn mặt hài hước|write|🤪
Draw a circle in the air|Vẽ vòng tròn trong không khí|windmill|⭕
Finger paint|Vẽ bằng ngón tay|paintw|🖐️
Sculpt a statue|Tạc một bức tượng|hammer|🗿
Shape the clay|Nặn đất sét|knead|🏺
Spin the pottery wheel|Xoay bàn gốm|keys|🏺
Cut out a paper heart|Cắt một trái tim giấy|cutp|💗
Fold an origami crane|Gấp hạc giấy|fold|🕊️
Glue the pieces together|Dán các mảnh lại với nhau|press|🧩
Knit a sweater|Đan áo len|knit|🧶
Crochet a scarf|Móc một chiếc khăn|knit|🧣
Thread the needle|Xỏ kim|nails|🪡
Sew on a button|Đơm cúc áo|sew|🧵
Embroider a flower|Thêu một bông hoa|sew|🌸
Weave a basket|Đan một cái giỏ|knit|🧺
Make a bracelet|Làm vòng tay|nails|📿
String the beads|Xâu hạt|nails|📿
Carve the wood|Khắc gỗ|saw|🪵
Carve a pumpkin|Khắc quả bí ngô|saw|🎃|night
Make a paper boat|Gấp thuyền giấy|fold|⛵
Make a birthday card|Làm thiệp sinh nhật|cutp|🎂
Tie dye a shirt|Nhuộm loang áo thun|squeeze|👕
Make a candle|Làm nến|pour|🕯️
Make soap at home|Làm xà phòng tại nhà|stir|🧼|kitchen
Decorate the Easter eggs|Trang trí trứng Phục sinh|nails|🥚
Make a mask|Làm mặt nạ|cutp|👺
Build a model airplane|Lắp mô hình máy bay|nails|✈️
Build a birdhouse|Đóng nhà cho chim|hammer|🏠|garden
Make a scrapbook|Làm sổ lưu niệm|press|📔
Take black and white photos|Chụp ảnh đen trắng|photo|📷
Develop the film|Rửa phim|dip|🎞️
Edit the video|Chỉnh sửa video|type|🎞️
Arrange the flowers|Cắm hoa|stack|💐
Make a paper lantern|Làm đèn lồng giấy|fold|🏮
Hang your painting in the gallery|Treo tranh của bạn trong phòng trưng bày|pick|🖼️
Step back and admire your work|Lùi lại ngắm tác phẩm của mình|think|🖼️
# Cảm xúc và cử chỉ|😊|sky
Smile from ear to ear|Cười toe toét|proud|😁
Laugh out loud|Cười thật to|laugh|😂
Cry like a baby|Khóc như em bé|cry|😭
Jump for joy|Nhảy cẫng lên vì vui|jump|🎉
Show an angry face|Làm mặt giận|angry|😡
Count to five to calm down|Đếm đến năm để bình tĩnh lại|breathe|🖐️
Cover your mouth in surprise|Che miệng vì bất ngờ|surprise|😲
Cover your eyes|Che mắt lại|covere|🙈
Cover your ears|Bịt tai lại|coverear|🙉
Hide your face in shame|Che mặt vì xấu hổ|covere|😳
Blush and look away|Đỏ mặt quay đi|shy|😊
Bite your nails|Cắn móng tay|eatn|😬
Tremble with fear|Run rẩy vì sợ|scared|😱
Sigh with relief|Thở phào nhẹ nhõm|sigh|😮‍💨
Blink your eyes|Chớp mắt|wink|👁️
Puff out your cheeks|Phồng má|chew|😋
Blow a kiss|Gửi một nụ hôn gió|kiss|😘
Hug your best friend|Ôm người bạn thân nhất|hugp|🤗
Pat yourself on the back|Tự vỗ vai khen mình|patb|👏
Give me a thumbs up|Giơ ngón cái cho tôi|thumb|👍
Give me a high five|Đập tay với tôi|high5|🖐️
Do a fist bump|Cụng nắm tay|bumpf|👊
Make a peace sign|Giơ hai ngón tay chữ V|raise|✌️
Cross your fingers for luck|Bắt chéo ngón tay cầu may|raise|🤞
Put your finger on your lips|Đặt ngón tay lên môi|whisper|🤫
Whisper a secret|Thì thầm một bí mật|whisper|👂
Shout for help|Hét lên cầu cứu|shout|🆘
Ask for another chance|Xin thêm một cơ hội|beg|🙏
Say sorry with flowers|Xin lỗi bằng hoa|giveit|💐
Forgive your friend|Tha thứ cho bạn mình|hugp|🕊️
Comfort a crying child|Dỗ dành một em bé đang khóc|pet|🧸
Wipe away your tears|Lau nước mắt|wipef|😢
Tap your chin|Gõ gõ vào cằm|think|🤔
Scratch your head|Gãi đầu|hairs|🤷
Wag your finger|Lắc ngón tay|nono|☝️
Put your hands on your hips|Chống tay lên hông|hips|💁
Hold your head high|Ngẩng cao đầu|proud|👑
Take a deep breath to stay calm|Hít sâu để giữ bình tĩnh|breathe|🍃
Wink at the camera|Nháy mắt với máy quay|wink|😉
Fall in love|Phải lòng ai đó|love|💘
# Trò chơi và tiệc tùng|🎉|party
Blow out the candles|Thổi nến|blow|🎂
Cut the birthday cake|Cắt bánh sinh nhật|chop|🎂
Open your birthday gifts|Mở quà sinh nhật|openg|🎁
Blow up the balloons|Thổi bóng bay|blow|🎈
Pop the balloon|Làm nổ quả bóng bay|popb|🎈
Wear a party hat|Đội mũ tiệc|wear|🥳
Throw confetti|Tung hoa giấy|confet|🎊
Hit the pinata|Đập piñata|swing|🪅
Send out the invitations|Gửi thiệp mời|giveit|💌
Say a few kind words|Nói vài lời tử tế|talk|🎤
Open the sparkling juice|Mở chai nước trái cây có ga|popb|🧃
Wave the glow sticks|Vẫy que phát sáng|windmill|✨|night
Start the light show|Bắt đầu màn trình diễn ánh sáng|press|💡|night
Play hide and seek|Chơi trốn tìm|hide|🙈|garden
Play tag|Chơi đuổi bắt|run|🏃|garden
Play hopscotch|Chơi lò cò|hopf|🔢|garden
Play tug of war|Chơi kéo co|tug|🪢|field
Play musical chairs|Chơi giành ghế theo nhạc|sitbounce|🪑
Play chess|Chơi cờ vua|sitpress|♟️|living
Roll the dice|Đổ xúc xắc|bowl|🎲|living
Do a jigsaw puzzle|Chơi xếp hình|sitpress|🧩|living
Stack the blocks|Xếp chồng các khối gỗ|stack|🧱|living
Rebuild the tower of blocks|Xếp lại tháp khối gỗ|stack|🧱|living
Play a video game|Chơi điện tử|game|🎮|living
Beat the high score|Phá kỷ lục điểm số|game|👾|living
Play rock paper scissors|Chơi oẳn tù tì|rps|✊
Flip a coin|Tung đồng xu|up|🪙
Toss the beanbag into the hole|Ném túi đậu vào lỗ|toss|👜
Throw a ring onto the pole|Ném vòng vào cọc|toss|⭕|field
Play pool|Chơi bi-a|putt|🎱|living
Play cards with your family|Chơi bài với gia đình|cards|🃏|living
Win the spelling contest|Thắng cuộc thi đánh vần|cheer|🏆
Spin the prize wheel|Quay vòng quay phần thưởng|windmill|🎡
Ride the merry go round|Đi đu quay ngựa gỗ|rideg|🎠
Ride the bumper cars|Chơi xe đụng|coaster|🚗
Win a teddy bear at the fair|Thắng gấu bông ở hội chợ|hugp|🧸
Eat cotton candy|Ăn kẹo bông|eat|🍭
Give out lucky money|Phát lì xì|giveit|🧧
Yell surprise|Hét lên bất ngờ|shout|🎁
Dance until midnight|Nhảy đến nửa đêm|dance|🕛
# Phép thuật và tưởng tượng|🧙|castle
Wave your magic wand|Vẫy đũa phép|magic|🪄
Cast a spell|Niệm thần chú|magic|✨
Brew a magic potion|Pha thuốc phép|stir|🧪
Fly on a broomstick|Bay trên chổi|flyon|🧹|night
Ride a flying carpet|Cưỡi thảm bay|flyon|🧞|night
Look into the crystal ball|Nhìn vào quả cầu pha lê|look2|🔮
Feed the friendly dragon|Cho chú rồng thân thiện ăn|feed|🐉
Polish your silver armor|Đánh bóng bộ giáp bạc|wipeh|🛡️
Wave the castle flag|Vẫy lá cờ lâu đài|kite|🚩
Rescue the princess|Giải cứu công chúa|climb|👸
Ride the dragon|Cưỡi rồng|flyon|🐉|sky
Kiss the frog|Hôn con ếch|kissp|🐸|river
Rub the magic lamp|Xoa cây đèn thần|wipeh|🪔|desert
Make three wishes|Ước ba điều|wish|🧞|desert
Open the treasure chest|Mở rương kho báu|openg|💰|beach
Follow the treasure map|Đi theo bản đồ kho báu|walk|🗺️|beach
Sail the wooden ship|Lái con tàu gỗ|steer|⛵|sea
Look through the captain's telescope|Nhìn qua kính viễn vọng của thuyền trưởng|look|🔭|sea
Talk to the mermaid|Nói chuyện với nàng tiên cá|talk|🧜|under
Dance with the fairies|Nhảy múa với các nàng tiên|ballet|🧚|forest
Tame the unicorn|Thuần hóa kỳ lân|petu|🦄|forest
Slide down the rainbow|Trượt xuống cầu vồng|slide|🌈|sky
Jump from cloud to cloud|Nhảy từ mây này sang mây khác|jump|☁️|sky
Eat a piece of the moon|Ăn một miếng mặt trăng|eat|🌙|space
Climb the beanstalk|Leo cây đậu thần|climb|🌱|sky
Shake hands with the giant|Bắt tay người khổng lồ|shakeh|👹
Become invisible|Trở nên vô hình|vanish|🫥
Shrink to the size of an ant|Thu nhỏ bằng con kiến|shrink|🐜|garden
Grow as tall as a tree|Lớn cao bằng cái cây|grow|🌳|forest
Walk through the magic door|Đi qua cánh cửa thần kỳ|vanishw|🚪
Control the weather|Điều khiển thời tiết|conduct|⛈️|rain
Freeze like a statue|Đông cứng như tượng|freeze|🗿
Walk like a sleepy bear|Đi như chú gấu buồn ngủ|zombie|🐻|night
Howl at the full moon|Hú dưới trăng tròn|howl|🐺|night
Turn the pumpkin into a carriage|Biến bí ngô thành cỗ xe|magic|🎃
Try on the glass slipper|Ướm thử chiếc giày thủy tinh|tie|👠
Sit on the throne|Ngồi lên ngai vàng|throne|👑
Put on your superhero cape|Khoác áo choàng siêu anh hùng|proud|🦸|city
Save the world|Giải cứu thế giới|heros|🌍|space
Live happily ever after|Sống hạnh phúc mãi mãi về sau|love|💖
`;
