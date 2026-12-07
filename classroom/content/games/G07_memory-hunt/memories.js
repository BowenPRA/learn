// content/games/G07_memory-hunt/memories.js
// The starting memories: what the hunt holds before anyone has saved a list in
// Edit memories. The first time the TV screen opens, this list is saved to the
// database with fresh codes, and from then on the saved list is the hunt.
//
// Every photo is one the Palm River Post has already published on pra.edu.vn
// (the newsletter's own storage), so nothing new goes public and nothing is
// copied into this repo. No student's name goes here: the repo is public. The
// Year 7 murder mystery's real title is typed in on the TV (Edit memories).
//
// English with a Vietnamese line for the parents. Students are "học viên".

export const POST = 'https://gpfycuxltrjeeyxnnktu.supabase.co/storage/v1/object/public/newsletter'
const photo = (week, id, alt) => ({ src: `${POST}/2026-27-q2-week-${week}/${id}-1600.jpg`, alt })
const issue = (week) => ({
  label: `Read it in the Palm River Post (Quarter 2, Week ${week})`,
  labelVn: `Đọc trên bản tin Palm River Post (Quý 2, Tuần ${week})`,
  url: `https://pra.edu.vn/newsletter/2026-27-q2-week-${week}/`,
})
const THANKSGIVING = {
  label: 'More photos and the story of the day',
  labelVn: 'Xem thêm ảnh và câu chuyện ngày hôm đó',
  url: 'https://pra.edu.vn/events/thanksgiving-2026/',
  urlVn: 'https://pra.edu.vn/vi/events/thanksgiving-2026/',
}

export const START_TITLE = 'Memory Hunt'
export const START_TITLE_VN = 'Săn ký ức'
export const START_FINISH = 'Show this screen at the front desk for your prize.'
export const START_FINISH_VN = 'Hãy đưa màn hình này cho quầy lễ tân để nhận quà nhé.'

export const MEMORIES = [
  {
    title: 'The Year 7 Murder Mystery',
    titleVn: 'Vụ án bí ẩn của Year 7',
    tag: 'Year 7',
    when: 'Halloween 2026',
    place: 'Year 7 classroom, where the body outline was',
    clue: 'Year 7 drew a body on their classroom floor. Go back to the scene of the crime!',
    clueVn: 'Year 7 vẽ một thi thể trên sàn lớp học. Hãy quay lại hiện trường vụ án!',
    story: 'For Halloween, Year 7 built a crime scene: a body on the floor, jars of “organs”, fingerprints and six suspects. The younger classes came in as detectives.',
    storyVn: 'Dịp Halloween, Year 7 dựng một hiện trường vụ án: thi thể trên sàn, những lọ “nội tạng”, dấu vân tay và sáu nghi phạm. Các bạn lớp nhỏ đến làm thám tử.',
    photos: [
      photo(3, 'r1-8e30ac3a3f5e', 'Younger students looking for clues at the Year 7 Halloween mystery room'),
      photo(3, 'r1-6185fbbc3b48', 'A Year 7 student in a skeleton costume playing the body in the mystery room'),
      photo(3, 'r1-19c4e3eba1a1', 'A Year 7 guide explaining the mystery to younger students as one laughs'),
      photo(3, 'r1-911763e0749e', 'Younger students fitting torn clue notes together at the Year 7 mystery'),
      photo(3, 'r1-94bb2b36c2df', 'Two students reading a clue card together in the Year 7 mystery room'),
    ],
    challenge: {
      kind: 'prints',
      q: 'The detectives found a fingerprint on the case file. Whose is it?',
      qVn: 'Thám tử tìm thấy một dấu vân tay trên hồ sơ vụ án. Đó là của ai?',
      culprit: 'Mr Bowen',
      culpritVn: 'Thầy Bowen',
      alibi: 'I was only here for the wifi.',
      alibiVn: 'Thầy chỉ đến đây để dùng wifi thôi.',
    },
    links: [issue(3)],
  },
  {
    title: 'Drop It!',
    titleVn: 'Thả rơi!',
    tag: 'Year 7 Science',
    when: '22 October 2026',
    place: 'The balcony rail above the courtyard, where the balls were dropped',
    clue: 'Year 7 dropped balls from up high and timed the fall. Where did they stand?',
    clueVn: 'Year 7 thả bóng từ trên cao và đo thời gian rơi. Các con đã đứng ở đâu?',
    story: 'Do heavy things fall faster? Year 7 timed balls dropped from 150 cm and from the balcony. First they found out how fast THEY are, with a falling ruler.',
    storyVn: 'Vật nặng có rơi nhanh hơn không? Year 7 đo thời gian bóng rơi từ độ cao 150 cm và từ ban công. Trước đó, các con thử xem mình nhanh cỡ nào bằng một cây thước rơi.',
    photos: [
      photo(2, 'r1-aa6b3e80e388', 'Year 7 students doing the ruler catch in the Drop It lab'),
      photo(2, 'r1-94312f9286c4', 'Year 7 students timing a drop from the balcony in the Drop It lab'),
      photo(2, 'r1-6f610487cd8f', 'A Year 7 student holding a ball at 150 cm before dropping it'),
      photo(2, 'r1-0798e365c92d', 'Year 7 students on the grass with laptops, pointing up at the balcony drop'),
    ],
    challenge: {
      kind: 'ruler',
      q: 'Ruler catch: who is faster, child or parent?',
      qVn: 'Bắt thước: con hay ba mẹ nhanh hơn?',
      after: 'Most people take 0.2 to 0.3 seconds to react. And heavy and light things fall together: drop a shoe and a sock and see!',
      afterVn: 'Phần lớn mọi người cần 0,2 đến 0,3 giây để phản ứng. Vật nặng và vật nhẹ rơi cùng lúc: thử thả một chiếc giày và một chiếc vớ xem!',
    },
    links: [
      { label: 'See the lesson: Designing a Lab', labelVn: 'Xem bài học: Thiết kế thí nghiệm', url: 'https://learn.pra.edu.vn/classroom/#/lesson/y7-science/U03_lab' },
      issue(2),
    ],
  },
  {
    title: 'The River Tide Pole',
    titleVn: 'Cây sào đo thủy triều',
    tag: 'Year 7 Science',
    when: '29 October to 12 November 2026',
    place: 'The gate to the river (not at the water’s edge)',
    clue: 'Twice a day, the water climbs a bamboo pole. Find the gate to the river.',
    clueVn: 'Mỗi ngày hai lần, nước dâng lên một cây sào tre. Hãy tìm cổng ra sông.',
    story: 'Rivers have tides too! Year 7 stood a bamboo pole in our river and read the water on it four times a day for two weeks: 44 readings.',
    storyVn: 'Sông cũng có thủy triều! Year 7 cắm một cây sào tre xuống sông và đọc mực nước bốn lần mỗi ngày trong hai tuần: 44 lần đo.',
    photos: [
      photo(3, 'r1-492ea1f79d2c', 'Year 7 students carrying their bamboo tide pole to the river through the palms'),
      photo(3, 'r1-d4ce8376851a', 'Year 7 students marking a bamboo tide pole against a tape measure'),
      photo(3, 'r1-733907c47425', 'A Year 7 student writing down the river’s water level beside the riverbank'),
      photo(4, 'r1-ac46cf905336', 'Year 7 students lying round one big sheet on the turf, drawing a class poster'),
    ],
    challenge: {
      kind: 'choice',
      q: 'Today the river is highest at 11:00. When is it highest tomorrow?',
      qVn: 'Hôm nay nước sông lên cao nhất lúc 11:00. Ngày mai là lúc mấy giờ?',
      options: [
        { t: 'At 11:00 again', tVn: 'Vẫn lúc 11:00' },
        { t: 'At about 11:50', tVn: 'Khoảng 11:50' },
        { t: 'At about 10:10', tVn: 'Khoảng 10:10' },
      ],
      answer: 1,
      after: 'High tide comes about 50 minutes later every day, because the Moon moves on a little each day.',
      afterVn: 'Mỗi ngày nước lên cao nhất trễ hơn khoảng 50 phút, vì Mặt Trăng di chuyển thêm một chút mỗi ngày.',
    },
    links: [
      { label: 'See the lesson: The River Tide Lab', labelVn: 'Xem bài học: Thí nghiệm thủy triều', url: 'https://learn.pra.edu.vn/classroom/#/lesson/y7-science/U03_tidelab' },
      issue(3),
    ],
  },
  {
    title: 'Thanksgiving: The Cooks',
    titleVn: 'Lễ Tạ ơn: Những đầu bếp',
    tag: 'Thanksgiving',
    when: '25 and 26 November 2026',
    place: 'The kitchen',
    clue: 'Who peeled the potatoes for 100 people? Find the kitchen.',
    clueVn: 'Ai đã gọt khoai tây cho 100 người? Hãy tìm nhà bếp.',
    story: 'Our older students helped cook the Thanksgiving lunch. On Wednesday they peeled potatoes and trimmed green beans. On Thursday, Upper Secondary finished the cooking and served the families.',
    storyVn: 'Các anh chị lớp lớn đã giúp nấu bữa trưa Lễ Tạ ơn. Thứ Tư, các con gọt khoai tây và nhặt đậu que. Thứ Năm, lớp Upper Secondary nấu nốt và phục vụ các gia đình.',
    photos: [
      photo(7, 'r1-2bdc278ee79b', 'Older students laughing as they peel potatoes for the Thanksgiving lunch'),
      photo(7, 'r1-42dbaceabafa', 'Older students trimming green beans for the Thanksgiving lunch with a teacher'),
      photo(7, 'r1-9415d104ae44', 'Two older students grating food onto a plate, getting ready for Thanksgiving'),
      photo(7, 'r1-80d3ac45160f', 'Staff and students serving rice and dishes at the Thanksgiving lunch'),
    ],
    challenge: {
      kind: 'choice',
      q: 'Which one was NOT on the Thanksgiving menu?',
      qVn: 'Món nào KHÔNG có trong thực đơn Lễ Tạ ơn?',
      options: [
        { t: 'Turkey', tVn: 'Gà tây' },
        { t: 'Mashed potatoes', tVn: 'Khoai tây nghiền' },
        { t: 'Pumpkin dessert', tVn: 'Món tráng miệng bí đỏ' },
        { t: 'Phở', tVn: 'Phở' },
      ],
      answer: 3,
      after: 'On the menu: turkey and chicken, mashed potatoes and gravy, green beans and a pumpkin dessert. No phở this time!',
      afterVn: 'Thực đơn có gà tây và gà, khoai tây nghiền với nước sốt, đậu que và món tráng miệng bí đỏ. Lần này không có phở!',
    },
    links: [THANKSGIVING],
  },
  {
    title: 'Thanksgiving Lunch',
    titleVn: 'Bữa trưa Lễ Tạ ơn',
    tag: 'Everyone',
    when: '26 November 2026',
    place: 'The courtyard grass',
    clue: 'Where did more than 100 people eat lunch together?',
    clueVn: 'Hơn 100 người đã cùng ăn trưa ở đâu?',
    story: 'Families came for an American-style Thanksgiving lunch at tables on the grass. Then we played The Price Is Right: the closest guess took home a basket of shopping.',
    storyVn: 'Các gia đình đến dự bữa trưa Lễ Tạ ơn kiểu Mỹ, ngồi bàn trên bãi cỏ. Sau đó cả nhà chơi “Hãy chọn giá đúng”: ai đoán gần nhất được mang giỏ hàng về nhà.',
    photos: [
      photo(7, 'r1-fc390b38b8d2', 'Families and children at Thanksgiving lunch on the courtyard grass, seen from above'),
      photo(7, 'r1-bef813460db8', 'Families and children eating Thanksgiving lunch together at tables on the courtyard grass'),
      photo(7, 'r1-fe74a89b4516', 'Families and children filling their plates along the Thanksgiving serving line'),
      photo(7, 'r1-3671390b0922', 'Children crowding round as an adult holds up a gift basket at Thanksgiving'),
    ],
    challenge: {
      kind: 'choice',
      q: 'How many people came to lunch?',
      qVn: 'Có bao nhiêu người đến dự bữa trưa?',
      options: [
        { t: 'About 30', tVn: 'Khoảng 30' },
        { t: 'About 60', tVn: 'Khoảng 60' },
        { t: 'More than 100', tVn: 'Hơn 100' },
      ],
      answer: 2,
      after: 'More than 100 people came: students, parents, little brothers and sisters, and staff.',
      afterVn: 'Hơn 100 người đã đến: học viên, ba mẹ, các em nhỏ và thầy cô.',
    },
    links: [THANKSGIVING, issue(7)],
  },
  {
    title: 'Year 1 Yoga',
    titleVn: 'Yoga của Year 1',
    tag: 'Year 1',
    when: 'November 2026',
    place: 'Year 1 classroom',
    clue: 'Which class stands on one leg like a tree? Find their room.',
    clueVn: 'Lớp nào đứng một chân như cái cây? Hãy tìm phòng học của lớp đó.',
    story: 'Year 1 do yoga in class. They copy the poses from a video: tree pose, triangle pose, and some upside down!',
    storyVn: 'Year 1 tập yoga trong lớp. Các con bắt chước các tư thế trong video: tư thế cái cây, tư thế tam giác, và có cả tư thế lộn ngược!',
    photos: [
      photo(6, 'r1-f47654bad300', 'Year 1 children balancing in tree pose during a yoga session in class'),
      photo(7, 'r1-79c1627d1ac6', 'Year 1 children copying a yoga pose from a video on the screen'),
      photo(4, 'r1-0426c28f9348', 'Year 1 children upside down in triangle pose during morning stretches'),
    ],
    challenge: {
      kind: 'pose',
      q: 'Tree pose together! Everyone stands on one leg with their hands up high. Can your family hold it for 10 seconds?',
      qVn: 'Cả nhà cùng tập tư thế cái cây! Mọi người đứng một chân, giơ tay lên cao. Cả nhà giữ được 10 giây không?',
      secs: 10,
      after: 'Great balance! Now try it with your eyes closed.',
      afterVn: 'Giữ thăng bằng giỏi lắm! Giờ thử nhắm mắt xem nào.',
    },
    links: [issue(6)],
  },
]
