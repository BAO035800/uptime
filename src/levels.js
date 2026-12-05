
const CAST = {
  linh:{name:'Chị Linh, CEO', av:''},
  bao: {name:'Anh Bảo, Senior Engineer', av:''},
  you: {name:'Bạn', av:''},
  sys: {name:'Hệ thống giám sát', av:''},
  msg: {name:'Tin nhắn từ anh Bảo', av:''},
};
const ramp=(t,a,b,v0,v1)=> t<=a?v0 : t>=b?v1 : v0+(v1-v0)*(t-a)/(b-a);
function busiest(s,type){let best=null;for(const n of s.nodes) if(n.type===type && s.alive(n) && (!best||n.util>best.util)) best=n;return best}

const LEVELS = [
{
  id:1, chapter:'Chương 1', title:'Ngày đầu đi làm',
  blurb:'Server và database đã có, nhưng... chưa ai nối chúng lại với nhau.',
  duration:45, budget:200, star3:140, goalErr:0.02, goalP99:300,
  palette:['server'],
  rate:t=>30+t*0.6, write:()=>0.1,
  preset:{nodes:[['users',110,240,1],['server',420,240,1],['db',720,240,1]], edges:[]},
  phases:[{t:20,text:'Người dùng bắt đầu rủ nhau vào xem...'}],
  intro:[
    ['linh','Chào em, chào mừng tới VéXịn! Mai bọn chị launch rồi, hôm nay em làm quen hệ thống nhé.'],
    ['bao','Chào em. Anh dựng sẵn <b>App Server</b> và <b>Database</b> rồi, nhưng chưa nối gì cả. Không có đường đi thì request của người dùng rơi hết.'],
    ['bao','Cách nối: chọn <b>Cáp mạng</b> trên thanh đồ (phím 7), bấm vào máy nguồn rồi bấm vào máy đích. Nối <em>Người dùng → Server → Database</em>.'],
    ['bao','Xong thì ra <b>bàn trực</b> cạnh cửa phòng máy, đứng gần và bấm <b>E</b> để vào ca trực. Mục tiêu: lỗi dưới 2%, p99 dưới 300ms, trụ được 45 giây.'],
  ],
  win:[
    ['linh','30 khách đầu tiên!!! Mẹ chị cũng vừa đặt vé xem cải lương qua app mình đấy '],
    ['bao','Ổn. Nhớ đọc mấy chấm sáng: <span style="color:#6ea8ff">xanh</span> là request đọc, <span style="color:#ff9f43">cam</span> là ghi. Node chuyển đỏ là đang quá tải.'],
  ],
  lose:[['bao','Request rơi nhiều quá. Kiểm tra xem đã nối đủ <em>Người dùng → Server → Database</em> chưa nhé.']],
  hint:[['bao','Chọn Cáp mạng (phím 7). Bấm "Người dùng" rồi bấm Server. Sau đó bấm Server rồi bấm Database. Chỉ vậy thôi.']],
},
{
  id:2, chapter:'Chương 2', title:'Lên báo',
  blurb:'Một bài review lên trang nhất. Traffic sắp tăng gấp 10 lần.',
  duration:70, budget:300, star3:230, goalErr:0.02, goalP99:300,
  palette:['server','lb'],
  rate:t=> t<15?50 : ramp(t,15,28,50,520), write:()=>0.1,
  preset:{nodes:[['users',110,240,1],['server',420,240,0],['db',740,240,1]], edges:[[0,1],[1,2]]},
  phases:[{t:15,text:'Bài báo vừa lên trang nhất! Traffic đang dồn vào...'}],
  intro:[
    ['linh','Tin cực vui!!! Một tờ báo công nghệ lớn vừa viết bài review VéXịn. 15 giây nữa bài lên trang nhất!'],
    ['bao','Một App Server chỉ chịu khoảng <b>300 req/s</b>. Dự kiến traffic lên hơn 500.'],
    ['bao','Thêm server thôi chưa đủ đâu: người dùng cần một "cửa" duy nhất để vào. Đó là việc của <b>Load Balancer</b>: nó chia đều request cho các server phía sau.'],
    ['you','Vậy là Người dùng → Load Balancer → nhiều Server → Database.'],
    ['bao','Đúng. Chọn máy trên thanh đồ rồi bấm vào ô trống trong phòng máy để lắp. Muốn cắt dây hay gỡ máy thì dùng <b>Kìm</b> (phím 8).'],
  ],
  win:[
    ['linh','Bài báo được 40 nghìn lượt đọc mà app không chết! Nhà đầu tư nhắn tin cho chị rồi '],
    ['bao','Đây gọi là <b>scale ngang</b>: thêm máy thay vì mua máy to hơn. Nhưng để ý cái Database nhé... nó vẫn chỉ có một.'],
  ],
  lose:[['bao','Server đỏ rực là quá tải. Cần Load Balancer đứng trước và ít nhất 2 Server phía sau.']],
  hint:[['bao','Dùng Kìm cắt dây Người dùng → Server. Thêm Load Balancer, nối Người dùng → LB. Thêm 1 Server nữa. Nối LB → cả 2 Server, và cả 2 Server → Database.']],
},
{
  id:3, chapter:'Chương 3', title:'Database nghẹt thở',
  blurb:'Ai cũng lướt xem sự kiện. Database bắt đầu thở không ra hơi.',
  duration:75, budget:540, star3:470, goalErr:0.02, goalP99:300,
  palette:['server','lb','cache','replica'],
  rate:t=> ramp(t,12,32,300,1200), write:()=>0.05,
  preset:{nodes:[['users',90,240,1],['lb',250,240,1],['server',430,170,0],['server',430,310,0],['db',760,240,1]], edges:[[0,1],[1,2],[1,3],[2,4],[3,4]]},
  phases:[{t:12,text:'Line-up lễ hội âm nhạc vừa công bố. Mọi người đổ vào xem!'}],
  intro:[
    ['linh','Lễ hội âm nhạc mùa đông chọn VéXịn làm đối tác! Line-up công bố trong ít phút nữa.'],
    ['bao','Lần này <b>95% là đọc</b>: mọi người lướt xem nghệ sĩ, lịch diễn, sơ đồ chỗ ngồi. Database chỉ chịu ~800 đơn vị tải/s, mà traffic sẽ lên 1200.'],
    ['bao','Để ý: người ta xem đi xem lại <em>vài sự kiện hot</em>. Dữ liệu nóng mà ngày nào cũng hỏi DB thì phí lắm.'],
    ['bao','Có 2 cách: <b>Cache</b> (giữ dữ liệu nóng trong RAM, rẻ, nhanh) hoặc <b>Read Replica</b> (bản sao DB để chia tải đọc, đắt hơn). Server cũng cần thêm nữa đấy.'],
  ],
  win:[
    ['bao','Thấy tỉ lệ cache hit chưa? Vài trăm key nóng gánh gần hết traffic. Đó là <b>phân phối Zipf</b>: số ít dữ liệu nhận phần lớn lượt truy cập.'],
    ['linh','Bên lễ hội khen app mình nhanh hơn trang chính thức của họ '],
  ],
  lose:[['bao','Nhìn xem node nào đỏ. Nếu là Database thì đặt Cache giữa Server và DB. Nếu là Server thì thêm Server.']],
  hint:[['bao','Traffic lên 1.200 req/s mà mỗi Server chỉ chịu 300, nên cần tổng cộng 5 Server (4 là vừa khít, sẽ nghẽn). Thêm 1 Cache, nối mọi Server → Cache, Cache → Database, và giữ dây Server → Database cho lệnh ghi. Replica là tùy chọn, đắt hơn.']],
},
{
  id:4, chapter:'Chương 4', title:'20h, mở bán concert',
  blurb:'Concert lớn nhất năm. Một nghìn rưỡi người bấm "Đặt vé" cùng một giây.',
  duration:80, budget:640, star3:570, goalErr:0.03, goalP99:400,
  palette:['server','cache','replica','queue'],
  rate:t=> t<25?400 : t<50?1500 : 600,
  write:t=> t<25?0.1 : t<50?0.6 : 0.2,
  preset:{nodes:[['users',80,240,1],['lb',230,240,1],['server',410,130,0],['server',410,240,0],['server',410,350,0],['cache',620,140,0],['db',790,280,1]],
    edges:[[0,1],[1,2],[1,3],[1,4],[2,5],[3,5],[4,5],[5,6],[2,6],[3,6],[4,6]]},
  phases:[{t:20,text:'Còn 5 giây nữa mở bán...'},{t:25,text:'MỞ BÁN! Hàng nghìn người bấm "Đặt vé" cùng lúc!'},{t:50,text:'Đợt mở bán đã qua. Còn lại khách vào xem đơn.'}],
  intro:[
    ['linh','Chị ký được hợp đồng bán vé <b>concert lớn nhất năm</b>!!! 20h tối nay mở bán. Chị hứa với bên tổ chức là không sập rồi '],
    ['bao','...Chị lại hứa trước khi hỏi bọn em.'],
    ['bao','Vấn đề lần này là <b>ghi</b>. Đặt vé là ghi, mà ghi tốn DB gấp 3 lần đọc. Cache không giúp được ghi.'],
    ['bao','Dùng <b>Queue</b>: Server nhét đơn vào hàng đợi, trả lời "đang xử lý đơn của bạn" ngay. DB xử lý dần khi có sức. Người dùng không phải chờ, DB không bị dồn chết.'],
    ['bao','À... đây là dự án cuối của anh ở VéXịn. Tuần sau anh chuyển công ty. Làm cho đẹp nhé.'],
  ],
  win:[
    ['sys','Đơn đặt vé đã được xử lý hết từ hàng đợi. Không mất đơn nào.'],
    ['linh','HẾT VÉ TRONG 4 PHÚT!!! Mà không ai bị lỗi! Em là số một!!!'],
    ['bao','Queue biến một cơn bão thành một dòng chảy đều. Đánh đổi là đơn được xác nhận <em>chậm hơn</em> một chút, gọi là <b>xử lý bất đồng bộ</b>. Anh yên tâm giao lại rồi.'],
  ],
  lose:[['bao','Nếu Database đỏ đúng lúc mở bán thì đó là do ghi. Thêm Queue, nối Server → Queue → Database. Server sẽ tự đẩy lệnh ghi vào Queue.']],
  hint:[['bao','Thêm 1 Queue. Nối từng Server → Queue, và Queue → Database. Thêm 2–3 Server, nối LB tới chúng, và nối chúng tới Cache + Queue.']],
},
{
  id:5, chapter:'Chương 5', title:'Đêm định mệnh',
  blurb:'Anh Bảo đã nghỉ. Flash sale cả đêm. Và mọi thứ có thể hỏng sẽ hỏng.',
  duration:100, budget:780, star3:700, goalErr:0.03, goalP99:400,
  palette:['server','lb','cache','replica','queue'],
  rate:t=> t<70?900 : t<85?1400 : 900,
  write:t=> t<70?0.15 : t<85?0.3 : 0.15,
  preset:{nodes:[['users',70,240,1],['lb',210,240,1],['server',390,90,0],['server',390,190,0],['server',390,290,0],['server',390,390,0],['cache',610,150,0],['queue',610,340,0],['db',800,240,1]],
    edges:[[0,1],[1,2],[1,3],[1,4],[1,5],[2,6],[3,6],[4,6],[5,6],[2,7],[3,7],[4,7],[5,7],[6,8],[7,8]]},
  events:[
    {t:20, run(s){const v=busiest(s,'server'); if(v){v.down=true;v.downUntil=s.t+30; s.msgs.push({text:`Server ${v.id} cháy ổ cứng! Chạy tới đó và bấm E để khởi động lại.`,kind:'bad'})}}},
    {t:42, run(s){for(const n of s.nodes) if(n.cache) n.cache.clear(); s.msgs.push({text:'Cache vừa bị restart, mất sạch dữ liệu! Mọi request đổ thẳng xuống Database...',kind:'bad'})}},
    {t:58, run(s){const v=busiest(s,'server'); if(v){v.down=true;v.downUntil=s.t+25; s.msgs.push({text:`Server ${v.id} sập vì hết RAM!`,kind:'bad'})}}},
    {t:88, run(s){const v=busiest(s,'replica')||busiest(s,'cache'); if(v){v.down=true;v.downUntil=s.t+15; s.msgs.push({text:`${DEF[v.type].name} ${v.id} mất kết nối mạng!`,kind:'bad'})}}},
  ],
  phases:[{t:70,text:'FLASH SALE 0đ phí dịch vụ! Traffic tăng vọt!'}],
  intro:[
    ['linh','Anh Bảo nghỉ rồi... Từ giờ hạ tầng là của em đấy. Chị tin em.'],
    ['linh','Đêm nay chạy <b>flash sale cả đêm</b>. Bên marketing nói khoảng giữa đêm sẽ có đợt cao điểm.'],
    ['msg','"Anh nhắn chút: hệ thống tốt không phải hệ thống không bao giờ hỏng, mà là hệ thống <b>vẫn chạy khi một phần đã hỏng</b>. Luôn dư ra ít nhất một con. Chúc em may mắn."'],
    ['sys','Mẹo: máy bị sập sẽ bốc khói đỏ. <b>Chạy tới cạnh máy và bấm E</b> để khởi động lại, mất 3 giây để boot. Mỗi lần sửa tốn năng lượng, ghé máy pha cà phê để hồi. Bạn có thể thêm/bớt node cả khi đang chạy.'],
  ],
  win:[
    ['sys','06:00. Uptime đêm qua: đạt yêu cầu. 4 sự cố, 0 lần sập toàn hệ thống.'],
    ['linh','Em đã giữ VéXịn sống qua đêm khó nhất. Sáng nay chị có cuộc hẹn gọi vốn vòng A... nhờ cái dashboard đêm qua đấy.'],
    ['msg','"Anh xem dashboard rồi. Giỏi lắm. Giờ em là người cầm hạ tầng thật rồi đấy."'],
    ['sys','Bạn đã hoàn thành cốt truyện! Chế độ <b>Sandbox</b> đã mở khóa: tự chỉnh traffic, không giới hạn ngân sách.'],
  ],
  lose:[['msg','"Bình tĩnh. Server chết thì phải có server dự phòng gánh. Cache chết thì DB phải chịu được, hoặc có Replica chia tải đọc. Thử lại đi."']],
  hint:[['bao','Thêm 2 Server dự phòng (N+1, N+2). Thêm 1 Read Replica, nối Cache → Replica để khi cache trống, tải đọc được chia cho 2 nơi. Nối thêm vài Server → Database trực tiếp làm đường dự phòng khi Cache chết. Khi có node sập, bấm khởi động lại ngay.']],
},
{
  id:6, chapter:'Sandbox', title:'Phòng thí nghiệm', sandbox:true,
  blurb:'Không cốt truyện, không giới hạn. Tự chỉnh traffic và thử mọi kiến trúc.',
  duration:0, budget:Infinity, star3:0, goalErr:0.02, goalP99:300,
  palette:['server','lb','cache','replica','queue'],
  rate:()=>SANDBOX.rate, write:()=>SANDBOX.write,
  preset:{nodes:[['users',90,240,1],['server',400,240,0],['db',740,240,0]], edges:[[0,1],[1,2]]},
  intro:[['sys','Sandbox: kéo thanh trượt ở bảng giám sát để chỉnh traffic và tỷ lệ ghi. Ngân sách không giới hạn. Thử xem kiến trúc của bạn chịu được bao nhiêu req/s!']],
  win:[],lose:[],hint:[['sys','Thử: 3000 req/s, 30% ghi. Cần bao nhiêu Server? Cache giúp được bao nhiêu? Queue thay đổi gì?']],
},
];
const SANDBOX={rate:500, write:0.15};

/* ================== SENIOR RA TAY: lời giải chuẩn cho từng màn ==================
   Toạ độ add dùng cùng khung 880x480 với preset. Chỉ số node: preset trước, rồi tới các node add theo thứ tự. */
const SOLUTIONS={
  1:{edges:[[0,1],[1,2]],
     explain:[['bao','Nhìn anh làm nhé: <b>Người dùng → Server → Database</b>. Request cần một đường đi trọn vẹn từ người dùng tới dữ liệu, thiếu một đoạn là rơi hết.']]},
  2:{cut:[[0,1]], add:[['lb',260,240],['server',420,380]],
     edges:[[0,3],[3,1],[3,4],[4,2]],
     explain:[['bao','Anh cắt dây Người dùng → Server, đặt <b>Load Balancer</b> làm cửa vào duy nhất, rồi thêm 1 Server phía sau.'],
              ['bao','2 server × 300 = 600 req/s, dư cho đỉnh 520. Thêm máy thay vì mua máy to hơn, đó là <em>scale ngang</em>.']]},
  3:{add:[['server',430,60],['server',430,440],['server',560,240],['cache',640,120]],
     edges:[[1,5],[1,6],[1,7],[2,8],[3,8],[5,8],[6,8],[7,8],[5,4],[6,4],[7,4],[8,4]],
     explain:[['bao','Đỉnh là 1.200 req/s, mỗi server chịu 300, nên cần <b>5 server</b>. 4 là vừa khít, chỉ cần traffic nhích lên là nghẽn.'],
              ['bao','Anh đặt <b>Cache</b> giữa Server và Database: dữ liệu nóng nằm sẵn trong RAM, DB chỉ nhận phần miss. Server vẫn nối thẳng DB để <em>ghi</em>.']]},
  4:{add:[['server',410,40],['server',410,450],['server',530,300],['queue',640,400]],
     edges:[[1,7],[1,8],[1,9],[2,10],[3,10],[4,10],[7,10],[8,10],[9,10],[10,6],[7,5],[8,5],[9,5],[7,6],[8,6],[9,6]],
     explain:[['bao','Lúc mở bán 60% là lệnh <b>ghi</b>, mà ghi tốn DB gấp 3 lần đọc. Cache không cứu được ghi.'],
              ['bao','Anh đặt <b>Queue</b>: mọi server đẩy lệnh ghi vào Queue rồi trả lời khách ngay, Queue xả dần xuống DB khi DB rảnh. Thêm 3 server cho đủ 1.500 req/s.']]},
  5:{add:[['server',860,120],['server',860,420],['replica',700,60]],
     edges:[[1,9],[1,10],[9,6],[10,6],[9,7],[10,7],[6,11],[2,8],[3,8],[4,8],[5,8],[9,8],[10,8]],
     explain:[['msg','"Alo, anh Bảo đây. Anh thêm <b>2 server dự phòng</b>: một con chết thì những con còn lại vẫn gánh được."'],
              ['msg','"Thêm <b>Replica</b> sau Cache để lúc Cache restart thì tải đọc chia đôi. Nối thẳng Server → Database làm đường lui khi Cache chết. Máy nào sập thì em vẫn phải chạy ra khởi động lại nhé."']]},
};
function applySolution(sim,L,addFn){
  const S=SOLUTIONS[L.id]; if(!S) return false;
  const ns=sim.nodes.slice();
  for(const [a,b] of S.cut||[]) sim.edges=sim.edges.filter(e=>!(e.a===ns[a]&&e.b===ns[b]));
  for(const [t,x,y] of S.add||[]) ns.push(addFn(t,x,y));
  for(const [a,b] of S.edges) if(ns[a]&&ns[b]) sim.connect(ns[a],ns[b]);
  return true;
}
