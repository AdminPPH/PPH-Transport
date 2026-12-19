(()=>{
 const words={
 'เที่ยวระยอง':['Explore Rayong','游览罗勇'],'เที่ยวพระนครศรีอยุธยา':['Explore Ayutthaya','游览大城'],
 'ค้นหาสถานที่':['Search places','搜索景点'],'ไม่พบสถานที่':['No places found','未找到地点'],
 'ข้อมูลสถานที่ ↗':['Place information ↗','地点信息 ↗'],'ยังไม่มีภาพ':['Photo unavailable','暂无图片'],
 'หน้าหลัก':['Home','首页'],'บริการ':['Services','服务'],'รถของเรา':['Our fleet','车队'],'โปรโมชั่น':['Offers','优惠'],'ท่องเที่ยว':['Destinations','旅游景点'],'จองรถ':['Book a ride','预约用车'],'ติดต่อ':['Contact','联系我们'],
 'ทุกการเดินทาง':['Every journey','每一段旅程'],'เหนือระดับ':['Elevated','尊享非凡'],'รถรับส่งสนามบินและบริการเหมาวัน เลือก MG4 หรือ MAXUS9 ได้ตามต้องการ':['Airport transfers and private day hire. Choose MG4 or MAXUS9.','提供机场接送和包车服务，可选择 MG4 或 MAXUS9。'],
 'บริการของเรา':['Our services','我们的服务'],'รถรับส่งสนามบินและบริการเหมาวัน':['Airport transfers and private day hire','机场接送和包车服务'],'เลือกรถที่เหมาะกับคุณ':['Choose your vehicle','选择适合您的车型'],
 'โปรโมชั่นล่าสุด':['Latest offers','最新优惠'],'ดูข้อเสนอและรายละเอียดก่อนส่งคำขอจอง':['Explore offers before requesting a booking.','预约前查看优惠及详情。'],
 'แนะนำแหล่งท่องเที่ยว':['Explore destinations','探索旅游景点'],'เลือกจังหวัดเพื่อดูภาพและรายละเอียดสถานที่':['Choose a province to view places and photos.','选择府查看景点图片和介绍。'],
 'เที่ยวกรุงเทพฯ':['Explore Bangkok','游览曼谷'],'เที่ยวชลบุรี':['Explore Chonburi','游览春武里'],'ขอจองรถ':['Request a ride','预约用车'],'กรอกแบบฟอร์มออนไลน์เพื่อส่งรายละเอียดการเดินทาง':['Submit your journey details using the online form.','通过在线表单提交行程详情。'],
 'ติดต่อ PPH Transports':['Contact PPH Transports','联系 PPH Transports'],'รถรับส่งสนามบิน':['Airport transfer','机场接送'],'แจ้งจุดรับ จุดส่ง และเวลาเดินทางเพื่อให้ทีมงานตรวจสอบคิว':['Share your pickup, destination and time so our team can check availability.','请提供接送地点和时间，以便我们查询空车。'],
 'รถเหมาวัน':['Private day hire','全天包车'],'แจ้งแผนการเดินทางและสถานที่ที่ต้องการแวะ':['Tell us your itinerary and planned stops.','请告知行程及计划停留的地点。'],
 'รถไฟฟ้าดีไซน์สปอร์ต คล่องตัวสำหรับการเดินทางในเมือง':['A sporty electric car suited to city journeys.','运动型电动车，适合城市出行。'],
 'รถตู้พรีเมียม ห้องโดยสารกว้างขวาง เดินทางสบายทั้งกลุ่ม':['A premium spacious van for comfortable group travel.','宽敞的豪华商务车，舒适出行。'],
 'ทีมงานจะตรวจสอบคิวและติดต่อกลับเพื่อยืนยันราคาและการจอง':['Our team will check availability and contact you to confirm the price and booking.','我们会查询空车并与您联系，确认价格和预约。'],
 'PPH Transports • กรุณารอการยืนยันคิวรถก่อนเดินทาง':['PPH Transports • Please wait for booking confirmation before travelling.','PPH Transports • 出行前请等待预约确认。'],
 'คุณเอก':['Khun Ek','Ek 先生'],'คุณแนน':['Khun Nan','Nan 女士'],'LINE คุณแนน':['LINE · Nan','LINE · Nan'],
 'เมนูหลัก':['Main navigation','主导航'],'เมนู ☰':['Menu ☰','菜单 ☰'],'☀ โหมดสว่าง':['☀ Light','☀ 浅色'],'☾ โหมดมืด':['☾ Dark','☾ 深色'],'สลับธีมสี':['Switch color theme','切换主题'],
 'ขอจองรถ →':['Request a ride →','预约用车 →'],'ดูรถของเรา':['View our fleet','查看车队'],'จุดหมายปลายทางแนะนำ':['Featured destinations','推荐景点'],'สำรวจสถานที่ →':['Explore places →','探索景点 →'],
 'สำรวจบริการ':['Explore our services','探索我们的服务'],'ดูรายละเอียด →':['View details →','查看详情 →'],'กรุงเทพฯ':['Bangkok','曼谷'],'ชลบุรี':['Chonburi','春武里'],
 'ดูสถานที่ →':['View places →','查看景点 →'],'← กลับหน้าแนะนำแหล่งท่องเที่ยว':['← Back to destinations','← 返回旅游景点'],
 'ดูแผนที่ ↗':['View map ↗','查看地图 ↗'],'เปิดแบบฟอร์มจองรถ ↗':['Open booking form ↗','打开预约表单 ↗'],'ไปที่หน้าจองรถ →':['Go to booking →','前往预约 →'],
 'ยังไม่มีโปรโมชั่นให้แสดง':['No offers available yet.','暂无优惠。'],'แหล่งภาพ':['Image source','图片来源'],'เงื่อนไขการใช้ภาพ':['Image license','图片许可'],'ภาพ':['Photo','图片'],'โลโก้':['Logo','标志'],'ภาษา':['Language','语言']
 };
 const places=[
 ['Wat Arun','郑王庙','See the riverside prang on the Chao Phraya.','欣赏湄南河畔的郑王庙尖塔。'],
 ['The Grand Palace','大皇宫','Explore the historic palace architecture.','欣赏历史悠久的宫殿建筑。'],
 ['Wat Pho','卧佛寺','See the Reclining Buddha and Thai art.','欣赏卧佛和泰国艺术。'],
 ['Wat Phra Kaew','玉佛寺','Visit the important temple within the Grand Palace.','参观大皇宫内的重要寺庙。'],
 ['Wat Saket','金山寺','Climb the Golden Mount for old-town views.','登上金山，俯瞰老城区。'],
 ['Wat Suthat','苏泰寺','See the main hall and Thai murals.','欣赏主殿和泰式壁画。'],
 ['Wat Traimit','金佛寺','See the golden Buddha near Chinatown.','在唐人街附近欣赏金佛。'],
 ['Loha Prasat','金属城堡','Admire the distinctive metal spires.','欣赏独特的金属尖塔。'],
 ['Jim Thompson House','金汤普森之家','Explore Thai houses and art.','参观泰式住宅和艺术品。'],
 ['Bangkok National Museum','曼谷国家博物馆','Discover Thai history and artifacts.','了解泰国历史和文物。'],
 ['Museum Siam','暹罗博物馆','Explore exhibitions on Thai identity.','探索泰国文化主题展览。'],
 ['Bangkok Art and Culture Centre','曼谷艺术文化中心','See contemporary art in the city centre.','在市中心欣赏当代艺术。'],
 ['Lumphini Park','伦披尼公园','Relax and walk through a city park.','在城市公园散步休憩。'],
 ['Benjakitti Park','班哲琦蒂公园','Walk through the park and enjoy the skyline.','漫步公园，欣赏城市天际线。'],
 ['Chatuchak Weekend Market','乍都乍周末市场','Browse the weekend market.','逛周末市场。'],
 ['Asiatique','河滨夜市','Walk and dine by the river.','在河畔散步用餐。'],
 ['ICONSIAM','暹罗天地','Shop and enjoy Chao Phraya views.','购物并欣赏湄南河景色。'],
 ['King Power Mahanakhon','王权大厦','Enjoy Bangkok views from the tower.','从高楼欣赏曼谷景色。'],
 ['Yaowarat','唐人街','Explore street food and Chinatown streets.','品尝街头美食，游览唐人街。'],
 ['Talat Noi','达叻仔','Explore the old community and street art.','游览老社区和街头艺术。'],
 ['Pattaya Beach','芭提雅海滩','Relax on the central Pattaya beachfront.','在芭提雅市中心海滩放松。'],
 ['Jomtien Beach','宗天海滩','Walk along the beach and enjoy the sea views.','沿海滩散步，欣赏海景。'],
 ['Sanctuary of Truth','真理寺','See the carved wooden sanctuary by the sea.','欣赏海边的木雕建筑。'],
 ['Nong Nooch Garden','东芭乐园','Explore tropical botanical gardens.','游览热带植物园。'],
 ['Khao Chi Chan','拷奇灿佛山','View the Buddha image on the mountainside.','欣赏山崖上的佛像。'],
 ['Wat Yansangwararam','仁印寺','Explore the peaceful temple grounds.','游览宁静的寺院。'],
 ['Pattaya Floating Market','芭提雅四方水上市场','Explore the floating market.','游览水上市场。'],
 ['Koh Larn','珊瑚岛','Visit the island and enjoy the coast.','游览海岛，欣赏海岸。'],
 ['Tawaen Beach','达汶海滩','Relax on Koh Larn’s sandy beach.','在珊瑚岛的沙滩放松。'],
 ['Art in Paradise Pattaya','芭提雅幻觉艺术馆','Explore interactive optical art.','体验互动错视艺术。'],
 ['Mini Siam','小人国','See miniature landmarks.','欣赏地标建筑模型。'],
 ['Khao Phra Tamnak Viewpoint','帕达纳山观景台','Enjoy the view over Pattaya Bay.','俯瞰芭提雅海湾。'],
 ['Bang Saen Beach','邦盛海滩','Walk and relax by the sea.','在海边散步休憩。'],
 ['Khao Sam Muk','三穆克山','Enjoy coastal views and hillside paths.','欣赏海景和山间步道。'],
 ['Si Racha','诗拉差','Explore the seaside town.','游览海滨小镇。'],
 ['Ko Loi Si Racha','诗拉差水牛岛','Walk by the sea at Si Racha.','在诗拉差海边散步。'],
 ['Ang Sila Old Market','安西拉老市场','Browse the community market and seafood.','逛社区市场，品味海鲜。'],
 ['Khao Kheow Open Zoo','考凯开放动物园','See wildlife and greenery at the zoo.','观赏动物和园区绿意。'],
 ['Wat Yai Intharam','雅因塔拉寺','Explore the historic temple and its art.','欣赏历史寺庙和艺术。'],
 ['Koh Sichang','西昌岛','Visit the island and enjoy coastal views.','游览海岛，欣赏海岸景色。'],
 ['Phra Chudadhuj Palace','朱达突宫','Explore historic buildings and seaside gardens.','参观历史建筑和海滨花园。']
 ];
 const names=['วัดอรุณราชวราราม','พระบรมมหาราชวัง','วัดโพธิ์','วัดพระแก้ว','วัดสระเกศ','วัดสุทัศนเทพวราราม','วัดไตรมิตร','โลหะปราสาท','บ้านจิม ทอมป์สัน','พิพิธภัณฑสถานแห่งชาติ พระนคร','มิวเซียมสยาม','หอศิลปวัฒนธรรมแห่งกรุงเทพมหานคร','สวนลุมพินี','สวนเบญจกิติ','ตลาดนัดจตุจักร','เอเชียทีค','ไอคอนสยาม','คิง เพาเวอร์ มหานคร','เยาวราช','ตลาดน้อย','หาดพัทยา','หาดจอมเทียน','ปราสาทสัจธรรม','สวนนงนุช','เขาชีจรรย์','วัดญาณสังวราราม','ตลาดน้ำสี่ภาค พัทยา','เกาะล้าน','หาดตาแหวน','อาร์ต อิน พาราไดซ์ พัทยา','มินิสยาม','จุดชมวิวเขาพระตำหนัก','หาดบางแสน','เขาสามมุข','เมืองศรีราชา','เกาะลอย ศรีราชา','ตลาดเก่าอ่างศิลา','สวนสัตว์เปิดเขาเขียว','วัดใหญ่อินทาราม','เกาะสีชัง','พระจุฑาธุชราชฐาน'];
 names.forEach((n,i)=>{words[n]=places[i].slice(0,2);});
 const kickers={
 'PREMIUM TRANSFER':['บริการรับส่งพรีเมียม','尊享接送'],'OUR SERVICES':['บริการของเรา','我们的服务'],
 'OUR FLEET':['รถของเรา','我们的车队'],'SPECIAL OFFERS':['ข้อเสนอพิเศษ','特别优惠'],
 'TRAVEL DESTINATIONS':['แหล่งท่องเที่ยว','旅游景点'],'BOOK YOUR RIDE':['จองรถของคุณ','预约您的行程'],
 'CONTACT US':['ติดต่อเรา','联系我们'],'TRAVEL HIGHLIGHTS':['สถานที่แนะนำ','精选景点'],'EXPLORE':['สำรวจ','探索']
 };
 function translate(value,lang){
  if(typeof value!=='string')return value;
  if(kickers[value])return lang==='th'?kickers[value][0]:lang==='zh'?kickers[value][1]:value;
  if(lang==='th')return value;
  const col=lang==='en'?0:1;
  const found=words[value];if(found)return found[col]||value;
  const i=window.PPH_LANG?.descriptions?.indexOf(value)??-1;
  return i>=0?places[i][2+col]||value:value;
 }
 words['วัดพระใหญ่ พัทยา']=['Big Buddha Temple Pattaya','芭提雅大佛寺'];
 window.PPH_LANG={words,places,names,translate};
})();

window.PPH_LANG.descriptions=["ชมพระปรางค์ริมแม่น้ำเจ้าพระยา","ชมสถาปัตยกรรมและพระราชวังในย่านเก่า","ชมพระพุทธไสยาสน์และศิลปะไทย","ชมวัดสำคัญในเขตพระบรมมหาราชวัง","ขึ้นภูเขาทองชมวิวเมืองเก่า","ชมพระวิหารและจิตรกรรมไทย","ชมพระพุทธรูปทองคำย่านเยาวราช","ชมสถาปัตยกรรมยอดปราสาทโลหะ","ชมเรือนไทยและงานศิลปะ","เรียนรู้ประวัติศาสตร์และศิลปวัตถุไทย","สำรวจนิทรรศการเรื่องราวความเป็นไทย","ชมงานศิลปะร่วมสมัยใจกลางเมือง","พักผ่อนและเดินเล่นในสวนกลางเมือง","เดินชมสวนและวิวเส้นขอบฟ้า","เลือกซื้อของและเดินชมตลาดสุดสัปดาห์","เดินเล่นและรับประทานอาหารริมแม่น้ำ","ช้อปปิงและชมวิวริมเจ้าพระยา","ชมวิวกรุงเทพฯ จากอาคารสูง","เดินชิมอาหารและชมบรรยากาศไชน่าทาวน์","เดินชมชุมชนเก่าและงานศิลปะริมถนน","พักผ่อนริมชายหาดใจกลางพัทยา","เดินเล่นและชมวิวชายทะเล","ชมปราสาทไม้แกะสลักริมทะเล","เดินชมสวนพฤกษศาสตร์เขตร้อน","ชมพระพุทธรูปแกะสลักบนหน้าผา","ชมวัดและบรรยากาศสงบ","ชมบรรยากาศตลาดน้ำและร้านค้า","เที่ยวเกาะและพักผ่อนริมทะเล","ชมชายหาดและน้ำทะเลใส","ถ่ายภาพกับงานศิลปะสามมิติ","ชมแบบจำลองสถานที่สำคัญในสวน","ชมพระพุทธรูปองค์ใหญ่บนเขาพระตำหนัก","พักผ่อนริมชายหาดใกล้ตัวเมืองชลบุรี","ชมวิวทะเลและเส้นทางรอบเขา","เดินเล่นชมบรรยากาศเมืองชายทะเลศรีราชา","เดินเล่นชมวิวริมทะเลศรีราชา","เดินชมตลาดชุมชนและอาหารทะเล","ชมสัตว์และธรรมชาติในสวนสัตว์เปิด","ชมพระอารามและศิลปกรรมในเมืองชลบุรี","เที่ยวเกาะและชมวิวชายทะเล","ชมอาคารประวัติศาสตร์และสวนริมทะเล"];
