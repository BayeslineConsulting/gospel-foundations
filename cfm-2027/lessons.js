// Content for the 2027 class. Dates are the Sunday that ends each Come, Follow Me week.
// OFF: Sundays with no Sunday School. They stay on the schedule with only this label.
var OFF = {"2027-03-21": "Stake conference", "2027-03-28": "Easter", "2027-04-04": "General conference", "2027-09-19": "Stake conference", "2027-10-03": "General conference", "2027-12-19": "Sunday before Christmas"};
var FORMATS = {
 "stop": {
  "n": "Stop the story",
  "d": "You read a story and stop before the big part, and everybody guesses what happens.",
  "w": "Everybody can play, even if they didn’t read.",
  "b": "Good for stories"
 },
 "text": {
  "n": "Group text",
  "d": "You retell the chapter as a group text and the class fills in what people would say.",
  "w": "You have to know what’s going on to write the text.",
  "b": "Good when there are a lot of people in the story"
 },
 "fact": {
  "n": "Fact check",
  "d": "You put something up and the class decides if it’s really in the Bible.",
  "w": "People get surprised by what isn’t in there.",
  "b": "Good for stories everybody thinks they know"
 },
 "speed": {
  "n": "Speed rounds",
  "d": "Three quick conversations with three different people.",
  "w": "Everybody gets to talk, and they get to know each other.",
  "b": "Good for personal questions"
 },
 "sketch": {
  "n": "Sketch it",
  "d": "Somebody draws something from the verses and the class guesses what it is.",
  "w": "It’s funny, and you have to look at the verses closely.",
  "b": "Good for chapters with a lot of images"
 },
 "locks": {
  "n": "Four locks",
  "d": "The class looks in the verses for the word that opens each lock.",
  "w": "It gets everybody into the scriptures.",
  "b": "Good for longer chapters"
 },
 "seat": {
  "n": "Hot seat",
  "d": "Somebody plays a person from the chapter and the class asks them questions.",
  "w": "The class comes up with the questions, so they really have to think about it.",
  "b": "Good when the chapter is about one person"
 },
 "draft": {
  "n": "The draft",
  "d": "Everybody picks their favorite from a list and says why.",
  "w": "You learn a lot about people from what they pick.",
  "b": "Good for the Beatitudes, Romans 8 and Hebrews 11"
 },
 "shrink": {
  "n": "Shrink it",
  "d": "The class gets a passage down to twelve words, then six, then one.",
  "w": "They end up arguing about what matters most.",
  "b": "Good for sermons and letters"
 },
 "jury": {
  "n": "The jury",
  "d": "You put somebody from the story on trial, and the class votes.",
  "w": "There’s usually more to say for the other side than people think.",
  "b": "Good for people we judge pretty fast"
 },
 "there": {
  "n": "You are there",
  "d": "You stop at every decision and the class says what they’d do.",
  "w": "It’s easy to forget that they didn’t know how it was going to turn out.",
  "b": "Good for stories with a hard choice"
 },
 "line": {
  "n": "On the line",
  "d": "One wall is agree and the other is disagree, and people go stand where they want.",
  "w": "It gets people out of their chairs, and everybody has to have an opinion.",
  "b": "Good for questions people see differently"
 },
 "make": {
  "n": "Make one",
  "d": "The class makes something together, like a parable or a letter.",
  "w": "You understand it better once you’ve tried to make one.",
  "b": "Good for wrapping things up"
 },
 "quiet": {
  "n": "Quiet Sunday",
  "d": "There isn’t a game. You read slowly and let people talk.",
  "w": "Some weeks don’t need an activity.",
  "b": "Good for the Atonement, the Crucifixion and Christmas"
 },
 "watch": {
  "n": "Watch and talk",
  "d": "You play a couple of short clips and talk after each one.",
  "w": "Nobody has to sit through a fifteen minute video.",
  "b": "Good when somebody has already explained it really well"
 },
 "box": {
  "n": "Question box",
  "d": "People send in questions during the week and the class answers them.",
  "w": "People will ask things in writing that they won’t ask out loud.",
  "b": "Good for Paul’s letters"
 }
};
// What each Sunday is about. The close of the lesson before it says this, with the chapters.
var TOPIC = {"2027-01-10": "When Jesus was born, the shepherds and the wise men who came to find Him, and what Herod did about it.", "2027-01-17": "Who Jesus was before He was born, and the first people who followed Him.", "2027-01-24": "John the Baptist, and Jesus getting baptized.", "2027-01-31": "Satan tempts Jesus, and Jesus calls Peter, James and John.", "2027-02-07": "The wedding in Cana, Nicodemus, and the woman at the well.", "2027-02-14": "The first part of the Sermon on the Mount.", "2027-02-21": "The rest of the Sermon on the Mount, with the Lord’s Prayer.", "2027-02-28": "Jesus calms the storm, and a woman washes His feet.", "2027-03-07": "Jairus and his daughter, and Jesus sending out the Twelve.", "2027-03-14": "Jesus says to come to Him and He’ll give us rest.", "2027-04-11": "We’ll catch up on the weeks we missed: the parables, feeding the five thousand, and Peter saying “Thou art the Christ.”", "2027-04-18": "Forgiving people, and the good Samaritan.", "2027-04-25": "Jesus heals a man who was born blind, and He says He’s the good shepherd. He’s also at the feast of the dedication, and that’s Hanukkah.", "2027-05-02": "The prodigal son, and Jesus raising Lazarus.", "2027-05-09": "The rich young man, and the workers who all got paid the same.", "2027-05-16": "Jesus rides into Jerusalem, and people try to trap Him with questions.", "2027-05-23": "The signs of the Second Coming.", "2027-05-30": "The Last Supper, and Jesus washing the Apostles’ feet.", "2027-06-06": "What Jesus taught the Apostles the night before He died.", "2027-06-13": "Gethsemane, and Peter saying he didn’t know Him.", "2027-06-20": "Jesus dies on the cross.", "2027-06-27": "The Resurrection, and the people who saw Him.", "2027-07-04": "Jesus goes up to heaven, and the day of Pentecost.", "2027-07-11": "Stephen gets killed, and Saul sees Jesus on the road to Damascus.", "2027-07-18": "Peter and Cornelius, and the gospel going to the Gentiles.", "2027-07-25": "Paul’s missionary trips.", "2027-08-01": "Paul gets arrested, and the shipwreck.", "2027-08-08": "Faith, works and grace.", "2027-08-15": "Nothing can separate us from the love of God.", "2027-08-22": "The members in Corinth were fighting with each other, and Paul writes to them about it.", "2027-08-29": "Spiritual gifts, and charity.", "2027-09-05": "The Resurrection, and baptism for the dead.", "2027-09-12": "Getting right with God and with each other.", "2027-09-26": "Paul’s thorn in the flesh, and the fruit of the Spirit.", "2027-10-10": "The armor of God, and “I can do all things through Christ.”", "2027-10-17": "The falling away, and the Second Coming.", "2027-10-24": "Paul’s letters to Timothy, Titus and Philemon.", "2027-10-31": "How Jesus knows what we’re going through.", "2027-11-07": "The priesthood, and the people in Hebrews 11 who had faith.", "2027-11-14": "Asking God for wisdom, and doing what we say we believe.", "2027-11-21": "Being ready to say why you believe, and the gospel being preached to the dead.", "2027-11-28": "God is love.", "2027-12-05": "What John saw, and the letters to the seven churches.", "2027-12-12": "The war in heaven, and the angel in Revelation 14.", "2027-12-26": "The end of Revelation, and Christmas."};
var LESSONS = [
 {
  "date": "2027-01-03",
  "ch": "01",
  "read": "Matthew 1; Luke 1",
  "title": "Be it unto me according to thy word",
  "f": "stop",
  "q": "How do you trust God when something’s really hard?",
  "home": "Luke 1:26–56. It’s Mary’s whole story.",
  "bring": "Nothing. Just the TV and this page on your phone.",
  "text": "We’re starting the New Testament this week. On Sunday we’re talking about Mary, and how you trust God when something’s really hard. And I’ll show you who the angel Gabriel is, because most people have never heard it.",
  "steps": [
   {
    "t": "quiz",
    "m": 5,
    "h": "Story quiz",
    "say": [
     "Nobody needs to have read. The answers tell the story, so read those out loud too.",
     "If somebody walks in late, they can jump in on the next question.",
     "Slow down on the first one. The priests were split into 24 groups, and each group only worked in the temple two weeks a year, so his chance might never come again.",
     "Tell me more has extra on every question. Use it when people are into it.",
     "The last question is the theme for today."
    ],
    "qs": [
     [
      "Luke starts with an old priest named Zacharias. What was he doing in the temple when the angel came?",
      [
       "Teaching the scriptures",
       "Burning incense",
       "Sweeping the floor"
      ],
      1,
      "There were about 7,200 priests, and they drew lots to see who got to do this. Once you’d done it, you had to let everybody who hadn’t go first, so you pretty much got it once in your life. You could go your whole life and never get picked. Zacharias was old, so he’d probably lost that drawing for years. Today he finally gets it, and that’s the day the angel shows up.",
      {
       "t": [
        "They burned incense twice a day, morning and afternoon. Before the drawing, a man called out that it was only for priests who’d never done it.",
        "He’s in the room right in front of the veil, and everybody else is outside praying. Dr. Richard Holzapfel says the smoke stood for all of their prayers going up to heaven.",
        "It’s supposed to be quick, and people are wondering what’s taking so long. When he finally walks out, he can’t say a word."
       ],
       "s": [
        [
         "Lisle G. Brown, “Tamid: Zacharias and the Second Temple,” Interpreter",
         "https://scholarsarchive.byu.edu/interpreter/vol48/iss1/10"
        ],
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-1-104"
        ],
        [
         "followHIM, Dr. Richard Holzapfel, at 60:41",
         "https://www.youtube.com/watch?v=UtqnM7GmWn0&t=3641s"
        ]
       ],
       "r": "luke/1:8-11"
      }
     ],
     [
      "What had Zacharias and his wife Elisabeth been praying for?",
      [
       "A child",
       "A bigger house",
       "The Romans to leave"
      ],
      0,
      "They never had kids, and by now they were old. The angel tells him, “thy prayer is heard,” and that they’re going to have a son.",
      {
       "t": [
        "Luke says they’d both kept all the commandments that whole time, and they still didn’t have kids.",
        "Dr. Richard Holzapfel wonders if this was an old prayer, one Zacharias quit praying years ago, and God was still answering it. That’s what he thinks. Luke doesn’t say."
       ],
       "s": [
        [
         "followHIM, Dr. Richard Holzapfel, at 60:57",
         "https://www.youtube.com/watch?v=UtqnM7GmWn0&t=3657s"
        ]
       ],
       "r": "luke/1:13"
      }
     ],
     [
      "Their baby is named John. Who does he grow up to be?",
      [
       "The John who wrote the Gospel",
       "John the Baptist",
       "John Mark, who traveled with Paul"
      ],
      1,
      "He’s the one who baptizes Jesus. He gets killed, and then in 1829 he comes back and gives Joseph Smith and Oliver Cowdery the priesthood.",
      {
       "t": [
        "Joseph and Oliver were translating the Book of Mormon and read about baptism, so they went out in the woods to ask God about it. John the Baptist came down in a cloud of light, put his hands on them, and told them who he was."
       ],
       "s": [
        [
         "Joseph Smith—History 1:68–72",
         "https://www.churchofjesuschrist.org/study/scriptures/pgp/js-h/1?lang=eng&id=p68-p72#p68"
        ]
       ],
       "r": "dc/27:7-8"
      }
     ],
     [
      "Six months later the same angel visits Mary. Where does she live?",
      [
       "Jerusalem",
       "Bethlehem",
       "Nazareth"
      ],
      2,
      "It was a tiny place, maybe 200 to 400 people. So the angel’s first visit is to a priest in the temple, and his second is to a girl in a town hardly anybody cared about.",
      {
       "t": [
        "From what’s been dug up there, Nazareth didn’t even have a paved road. Later on, when Nathanael hears where Jesus is from, he says, “Can there any good thing come out of Nazareth?”"
       ],
       "s": [
        [
         "New Testament Student Manual, John 1",
         "https://www.churchofjesuschrist.org/study/manual/new-testament-student-manual/introduction-to-the-gospel-according-to-st-john/chapter-21-john-1?lang=eng"
        ]
       ],
       "r": "john/1:46"
      }
     ],
     [
      "Joseph finds out Mary is pregnant. What does he plan to do?",
      [
       "Marry her that week",
       "Break it off quietly",
       "Tell the whole town"
      ],
      1,
      "He didn’t want to embarrass her in front of everybody. Then an angel comes to him in a dream and tells him not to be afraid, and he marries her.",
      {
       "t": [
        "Being engaged was a much bigger deal back then. It was a contract, and once you made it, it was binding."
       ],
       "s": [
        [
         "Bible Dictionary, “Marriage”",
         "https://www.churchofjesuschrist.org/study/scriptures/bd/marriage?lang=eng"
        ]
       ],
       "r": "matt/1:18-20"
      }
     ],
     [
      "The angel tells Joseph to name the baby Jesus. What does that name mean?",
      [
       "God is with us",
       "Prince of Peace",
       "Savior"
      ],
      2,
      "It’s the Greek way of saying Joshua. The angel tells him why, too: “for he shall save his people from their sins.”",
      {
       "t": [
        "“God with us” is what Emmanuel means, and that’s two verses later. And Jesus was a pretty normal name back then. There were other kids named Jesus."
       ],
       "s": [
        [
         "Bible Dictionary, “Jesus”",
         "https://www.churchofjesuschrist.org/study/scriptures/bd/jesus?lang=eng"
        ]
       ],
       "r": "matt/1:21-23"
      }
     ],
     [
      "Mary asks the angel how any of this could happen. What’s the last thing he tells her?",
      [
       "With God nothing shall be impossible",
       "Be strong and of a good courage",
       "Ask, and it shall be given you"
      ],
      0,
      "All three are in the Bible, but this is the one he says to Mary. It’s what today is about.",
      {
       "t": [
        "He gives her a reason to believe it, too. He tells her that Elisabeth, who everybody said couldn’t have kids, is already six months along."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-1-104"
        ]
       ],
       "r": "luke/1:35-37"
      }
     ]
    ],
    "go": "You’ve done all seven, or it’s been five minutes."
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "How did Herod get to be king?",
    "m": 5,
    "say": [
     "This is about 330 years in five minutes, so keep it moving. It sets up the whole New Testament.",
     "Tell me more is there when somebody wants it. If the class is really into it, keep going and skip the video later.",
     "It ends with Zacharias walking into the temple, and that’s where the story picks up."
    ],
    "sc": [
     {
      "y": "The king who wasn’t royal",
      "x": "Luke starts out, “There was in the days of Herod, the king of Judæa.” Herod wasn’t from the royal family. Rome made him king. It takes about 300 years to get there, and it starts with a guy from Greece.",
      "cam": [
       8,
       26,
       42,
       46
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ],
       [
        "Rome",
        "l"
       ]
      ],
      "r": "luke/1:5",
      "s": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "333 BC: Alexander the Great",
      "x": "He comes out of Macedonia and takes over everything from Greece to the Indus River. That includes Jerusalem. Greek spreads all over the place, and that’s a big reason the New Testament is in Greek.",
      "cam": [
       14,
       20,
       76,
       47
      ],
      "ar": [
       [
        "alex",
        3,
        "Alexander’s empire",
        51,
        36.5,
        22.5,
        40.6
       ]
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Babylon",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         [
          22.52,
          40.76
         ],
         [
          26.3,
          40.0
         ],
         [
          30.5,
          38.6
         ],
         [
          36.0,
          36.8
         ],
         [
          35.3,
          32.4
         ],
         [
          31.3,
          30.1
         ],
         [
          35.6,
          33.0
         ],
         [
          39.5,
          35.9
         ],
         [
          43.2,
          36.3
         ],
         "Babylon",
         [
          52.9,
          30.0
         ],
         [
          62,
          32.5
         ],
         [
          71.5,
          31.5
         ]
        ],
        "n": "Alexander",
        "c": 3,
        "f": 3
       }
      ],
      "more": [
       "Josephus tells a story about when Alexander was marching on Jerusalem. The high priest came out to meet him in his robes, with a big crowd dressed in white. Alexander was so moved that he bowed to him, and then he went in and visited the city."
      ],
      "ms": [
       [
        "Bible Dictionary, “Alexander”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/alexander?lang=eng"
       ]
      ],
      "s": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ],
       [
        "Bible Dictionary, “Greece”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/greece?lang=eng"
       ]
      ]
     },
     {
      "y": "323 BC: the split",
      "x": "Alexander dies and his generals split it all up. One family gets Egypt, another one gets Syria, and Judea is stuck in the middle. Between the two of them they run it for almost 200 years.",
      "cam": [
       22,
       20,
       58,
       42
      ],
      "ar": [
       [
        "ptol",
        1,
        "Ptolemies",
        28.6,
        27,
        29.9,
        31.2
       ],
       [
        "sel",
        2,
        "Seleucids",
        48,
        33,
        36.2,
        36.2
       ]
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ]
      ],
      "more": [
       "Greek was the cool thing. The rich people in Judea spoke it, and there was even a gym in Jerusalem. Some of the Jews loved it and some of them hated it, and they fought about it for years.",
       "This is also when the Old Testament got translated into Greek, down in Alexandria, for the Jews who lived there and spoke Greek."
      ],
      "ms": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ],
       [
        "Bible Dictionary, “Septuagint”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/septuagint?lang=eng"
       ]
      ],
      "s": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "167 BC: the Maccabees and Hanukkah",
      "x": "One of those kings turns the Jews’ temple into a pagan shrine. An old priest named Mattathias and his five sons, the Maccabees, hide in the mountains and fight back. And they win. They dedicate the temple again, and that’s Hanukkah. The Bible calls it the feast of the dedication.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "bl": [
       [
        35.0,
        31.75,
        38,
        "Judea",
        2,
        "l"
       ]
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ]
      ],
      "r": "john/10:22-23",
      "more": [
       "The son who took over was Judas, and they called him Maccabaeus, “the hammerer.” The celebration lasted eight days, and they lit the place up, so it was also called the Feast of Lights.",
       "Jesus was at the temple for it. John 10 says it was winter, and it was the feast of the dedication."
      ],
      "ms": [
       [
        "Bible Dictionary, “Maccabees”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/maccabees?lang=eng"
       ],
       [
        "Bible Dictionary, “Feasts”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/feasts?lang=eng"
       ]
      ],
      "s": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ],
       [
        "Bible Dictionary, “Maccabees”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/maccabees?lang=eng"
       ]
      ]
     },
     {
      "y": "67 BC: two brothers",
      "x": "The Maccabees’ family ends up being the kings. Then the queen dies, and her two sons fight over the throne. One of them runs to Petra and comes back with an army. Then they both ask a Roman general named Pompey to pick.",
      "cam": [
       33.8,
       30.1,
       37.2,
       33.95
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Petra",
        "r"
       ],
       [
        "Damascus",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          35.5,
          31.84
         ],
         [
          35.72,
          31.72
         ],
         [
          35.78,
          31.3
         ],
         [
          35.66,
          30.75
         ],
         "Petra"
        ],
        "n": "Hyrcanus",
        "c": 2,
        "f": 1
       },
       {
        "p": [
         "Jerusalem",
         "Damascus"
        ],
        "n": "Both brothers",
        "c": 1,
        "f": 2
       }
      ],
      "more": [
       "The brothers were Hyrcanus and Aristobulus. Hyrcanus was the older one, and he told Pompey his brother stole it from him. Remember his advisor, a man named Antipater. That’s Herod’s dad."
      ],
      "ms": [
       [
        "Josephus, Antiquities 14.3.2",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 14.3.2",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "63 BC: Rome moves in",
      "x": "Rome doesn’t just settle the fight. Rome takes Jerusalem. Pompey walks right into the temple. Josephus says he saw all the gold in there and didn’t touch it. From then on, Rome is in charge.",
      "cam": [
       2,
       24,
       44,
       48
      ],
      "ar": [
       [
        "rep",
        0,
        "Rome, about 100 BC",
        12.6,
        45.2,
        12.5,
        41.9
       ]
      ],
      "pin": [
       [
        "Rome",
        "l"
       ],
       [
        "Damascus",
        "r"
       ],
       [
        "Jerusalem",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Damascus",
         "Jerusalem"
        ],
        "n": "Pompey",
        "c": 0,
        "f": 3
       }
      ],
      "more": [
       "Hyrcanus gets to be high priest, but he doesn’t get to be king. Rome took that title away."
      ],
      "ms": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 14.4.4",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Bible Dictionary, “Roman Empire”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/roman-empire?lang=eng"
       ]
      ]
     },
     {
      "y": "48 BC: Herod’s dad",
      "x": "Antipater is from Idumea, just south of Judea. He stays close to Hyrcanus, and Julius Caesar ends up making him governor. Then Antipater’s son gets a job too. That’s Herod.",
      "cam": [
       34.0,
       30.7,
       36.3,
       32.5
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ]
      ],
      "bl": [
       [
        34.95,
        31.38,
        24,
        "Idumea",
        3,
        "b"
       ]
      ],
      "more": [
       "About 80 years before this, one of the Maccabees took over Idumea and told the people they could stay if they became Jews. So Herod’s family was Jewish, but a lot of people never really counted them. One of his enemies said he wasn’t fit to be king because he was an Idumean."
      ],
      "ms": [
       [
        "Josephus, Antiquities 13.9.1",
        "https://penelope.uchicago.edu/josephus/ant-13.html"
       ],
       [
        "Josephus, Antiquities 14.15.2",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ],
      "s": [
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "40 BC: Herod runs",
      "x": "The old royal family gets help from Rome’s biggest enemy, the Parthians, and takes Jerusalem back. Herod sneaks out at night with his family. He leaves them at a fort called Masada and takes off for Rome, and he sails in the winter storms.",
      "cam": [
       10,
       28.5,
       38.5,
       43.5
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ],
       [
        "Masada",
        "r"
       ],
       [
        "Alexandria",
        "l"
       ],
       [
        "Rhodes",
        "t"
       ],
       [
        "Rome",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Masada"
        ],
        "n": "Herod’s family",
        "c": 0,
        "f": 3
       },
       {
        "p": [
         "Masada",
         [
          34.2,
          31.2
         ],
         [
          32.3,
          31.0
         ],
         "Alexandria"
        ],
        "n": "Herod",
        "c": 0,
        "f": 1
       },
       {
        "p": [
         "Alexandria",
         [
          29.0,
          34.0
         ],
         "Rhodes",
         [
          27.2,
          35.6
         ],
         [
          22,
          36.0
         ],
         [
          17.4,
          37.0
         ],
         [
          15.75,
          37.75
         ],
         [
          15.4,
          38.7
         ],
         [
          13.0,
          40.7
         ],
         "Rome"
        ],
        "n": "Herod",
        "c": 0,
        "k": "sea"
       }
      ],
      "more": [
       "He had to fight people off more than once on the way, and he left about 800 people at Masada. Then in Egypt, Cleopatra tried to get him to stay, and he left anyway.",
       "His brother didn’t make it out. The new king was named Antigonus, and he had old Hyrcanus’s ears cut off so he could never be high priest again."
      ],
      "ms": [
       [
        "Josephus, Antiquities 14.13.7–14.14.3",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 14.13.7–14.14.3",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "40 BC: king of the Jews",
      "x": "Herod gets to Rome and tells Mark Antony what happened. Josephus says he was going to ask them to make somebody from the royal family king, the brother of the girl he was engaged to. The Senate gives it to Herod instead. The problem is, somebody else is already king in Jerusalem.",
      "cam": [
       10,
       28.5,
       38.5,
       43.5
      ],
      "pin": [
       [
        "Rome",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ]
      ],
      "more": [
       "Josephus also says Herod offered Antony money. He walked out of the Senate with Antony on one side and Caesar on the other, and Antony threw him a big dinner that day. This Caesar is the one we call Augustus. He’s the Caesar in Luke 2, the one who wants everybody taxed."
      ],
      "ms": [
       [
        "Josephus, Antiquities 14.14.4–5",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 14.14.4–5",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "37 BC: he takes it",
      "x": "It takes him about three years. He gets his family out of Masada, and then he and the Romans surround Jerusalem. Right in the middle of all that he leaves to go get married, to a princess from the Maccabees’ family. Then he comes back and takes the city.",
      "cam": [
       34.0,
       31.05,
       36.3,
       32.6
      ],
      "pin": [
       [
        "Masada",
        "r"
       ],
       [
        "Samaria",
        "l"
       ],
       [
        "Jerusalem",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Samaria"
        ],
        "n": "To his wedding",
        "c": 2,
        "f": 1
       },
       {
        "p": [
         "Samaria",
         "Jerusalem"
        ],
        "n": "King Herod",
        "c": 0,
        "f": 3
       }
      ],
      "more": [
       "When the Roman soldiers started wrecking the place, Herod paid them out of his own pocket to stop. He said they’d leave him king of a desert.",
       "The other king, Antigonus, got killed. That was the end of the Maccabees running things."
      ],
      "ms": [
       [
        "Josephus, Antiquities 14.15–16",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 14.14–16",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "“In the days of Herod”",
      "x": "So that’s who’s king when Luke starts. Herod is rebuilding the temple to get people to like him. The main part is done, but they’ll keep working on the rest the whole time Jesus is alive. And one day an old priest named Zacharias walks in to burn the incense.",
      "cam": [
       34.6,
       31.3,
       35.9,
       32.3
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ]
      ],
      "bl": [
       [
        35.234,
        31.777,
        14,
        "Herod’s temple",
        3,
        "b"
       ]
      ],
      "r": "luke/1:5",
      "more": [
       "The biggest stone they’ve found in the temple walls is over 40 feet long, and they think it weighs more than 100 tons. The temple stood more than 200 feet above the platform."
      ],
      "ms": [
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Temple of Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/temple-of-herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where is Mary?",
    "m": 1,
    "say": [
     "Luke doesn’t say what town Elisabeth lived in, so the map just shows the area."
    ],
    "sc": [
     {
      "y": "One angel, two visits",
      "x": "First he comes to Zacharias at the temple in Jerusalem. Six months later he comes to Mary, way up north in Nazareth.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Nazareth",
        "l"
       ]
      ],
      "r": "luke/1:26-27",
      "tour": [
       "Jerusalem",
       "Nazareth"
      ]
     },
     {
      "y": "Mary goes to see Elisabeth",
      "x": "She hears Elisabeth is having a baby too, and she hurries to go see her. Luke just says the hill country of Judah, so we don’t know the exact town. She probably went with other people, because it wasn’t safe to go alone. She stayed about three months.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Nazareth",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ]
      ],
      "bl": [
       [
        35.08,
        31.62,
        34,
        "Hill country of Judah",
        0,
        "b"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         [
          35.49,
          32.5
         ],
         [
          35.56,
          32.15
         ],
         [
          35.47,
          31.88
         ],
         "Jerusalem",
         [
          35.08,
          31.62
         ]
        ],
        "n": "Mary",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Nazareth",
       "Jerusalem"
      ],
      "r": "luke/1:39-40",
      "road": [
       100,
       "Imagine walking from Layton to Nephi. That’s if she took the road through the Jordan Valley and walked 20 miles a day."
      ],
      "s": [
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-1-104"
       ]
      ]
     }
    ]
   },
   {
    "t": "stop",
    "m": 4,
    "h": "Zacharias and Mary",
    "ps": [
     {
      "h": "Zacharias",
      "x": "The angel tells Zacharias that he and Elisabeth are going to have a son. They’re both old, and he asks, “Whereby shall I know this?” So the angel tells him he won’t be able to talk until the baby’s born.",
      "r": "luke/1:18-20"
     },
     {
      "h": "Mary",
      "x": "Six months later the same angel tells Mary she’s going to have a baby, and He’s the Son of God. She asks, “How shall this be?” And the angel just tells her how.",
      "r": "luke/1:34-37"
     },
     {
      "h": "What Mary said",
      "x": "She’s engaged to Joseph, and he doesn’t know about any of this yet. She says yes anyway.",
      "v": "luke/1:38"
     },
     {
      "h": "What was the difference?",
      "ask": "They both asked how. Why does only Zacharias lose his voice?",
      "n": "He wanted proof. She believed it and wanted to know how it would happen.",
      "r": "luke/1:20"
     }
    ],
    "say": [
     "Just tell it. There’s nothing to answer until the last screen.",
     "Slow down on what Mary said. That’s the theme for today.",
     "Then ask the one question and give them time. The answer’s in verse 20, “because thou believest not my words.”"
    ],
    "hear": [
     "“She was younger.” That could be part of it, but the angel gives the reason in verse 20.",
     "“He should’ve known better.” Probably. He was a priest, and he was standing in the temple.",
     "“So we shouldn’t ask questions?” No, Mary asked one and it was fine."
    ],
    "go": "You’ve talked about why it was different for Mary."
   },
   {
    "t": "watch",
    "m": 2,
    "h": "Mary gets to Elisabeth’s house",
    "who": "The Chosen, from Dr. John Hilton III, BYU",
    "vid": "t9tp1pfzhVU",
    "ref": "luke/1:39-45",
    "cl": "The Chosen takes some editorial license. Some of these lines are right out of Luke, and some of them aren’t.",
    "say": [
     "The clip is 47 seconds, from The Chosen. Dr. John Hilton III teaches religion at BYU, and he puts these clips up for teachers.",
     "It stops by itself and the question comes up.",
     "Mary asks how she knew. Luke 1:41 says Elisabeth was filled with the Holy Ghost. That’s the whole point.",
     "Show them the verses at the end, so they know what’s in the Bible and what the show made up."
    ],
    "parts": [
     {
      "h": "Mary gets to Elisabeth’s house",
      "s": 55,
      "e": 102,
      "d": "Elisabeth knew before Mary told her. When has the Holy Ghost helped you know something?",
      "v": "luke/1:41-44",
      "add": "Mary’s question is from the show. In Luke she doesn’t have to ask. Elisabeth is filled with the Holy Ghost, and she just knows."
     }
    ],
    "hear": [
     "Don’t push for a big story. A small one is great.",
     "“I just felt like I should call her.” That’s it."
    ],
    "go": "One or two people have shared something. If the video doesn’t work, read verses 41 to 44 and ask the same question."
   },
   {
    "t": "watch",
    "m": 0,
    "h": "Waiting on an answer",
    "who": "Elder Jeffrey R. Holland, October 2020",
    "vid": "3DVpRFRFKME",
    "say": [
     "Everybody in the room is waiting on something, so just play it and let it land.",
     "He promises that God hears us and answers us. He says it might not be when we want or how we want.",
     "The manual uses this same quote. It’s from [“Waiting on the Lord.”](https://www.churchofjesuschrist.org/study/general-conference/2020/10/57holland?lang=eng)"
    ],
    "parts": [
     {
      "h": "Waiting on an answer",
      "s": 258,
      "e": 295,
      "d": "What’s helped you when you were waiting on an answer?"
     }
    ],
    "hear": [
     "“I kept praying.” Ask what kept them going.",
     "“I’m still waiting.” Thank them for saying it. You don’t have to fix it."
    ],
    "go": "Two or three people have answered. If the video doesn’t work, read the quote off the talk.",
    "cl": "Zacharias and Elisabeth got old without ever having a baby. Elder Holland talked about when the answer hasn’t come yet."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "So who is this angel?",
    "ol": "What other Christians believe",
    "o": "The Catholic Church teaches that angels are spirits who don’t have bodies.",
    "os": [
     [
      "Catechism of the Catholic Church, 328",
      "http://www.scborromeo.org/ccc/para/328.htm"
     ]
    ],
    "u": "The angels who come here are people who belong to this earth. Joseph Smith taught that Gabriel is Noah.",
    "v": "dc/130:5",
    "x": "not all angels are from the other side of the veil",
    "who": "Elder Jeffrey R. Holland",
    "tk": "“The Ministry of Angels,” October 2008",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2008/10/the-ministry-of-angels?lang=eng",
    "vid": "TGy3dY6Z7ks",
    "s": 454,
    "e": 483,
    "ask": "Why does it matter that angels are people who’ve lived here?",
    "say": [
     "Most people have never heard this one, so give them a second.",
     "Be nice about what other people believe. We agree with them on almost everything in this chapter.",
     "Presbyterians are just one Protestant church. They wrote it down the clearest."
    ],
    "p": "Presbyterians teach that God made the angels as spirits, and that they never die.",
    "ps": [
     [
      "Westminster Larger Catechism, question 16 (Presbyterian)",
      "https://ccel.org/creeds/westminster-larger-cat.html"
     ]
    ]
   },
   {
    "t": "doc",
    "m": 1,
    "h": "Can you find the name Gabriel?",
    "img": "gabriel.jpg",
    "alt": "Handwritten page that reads: He is Michael, the Archangel, spoken of in the Scriptures. Then to Noah who is Gabriel, he stands next in authority to Adam in the Priesthood",
    "x": "“Then to Noah who is Gabriel, he stands next in authority to Adam in the Priesthood.”",
    "src": "Joseph Smith, summer 1839, copied into Willard Richards’s notebook, page 63",
    "url": "https://www.josephsmithpapers.org/paper-summary/discourse-between-circa-26-june-and-circa-4-august-1839-a-as-reported-by-willard-richards/1",
    "ask": "So the angel who told Mary nothing’s impossible with God is the man who built the ark.",
    "say": [
     "Joseph Smith taught this in the summer of 1839, and Willard Richards copied it into a little notebook later, when he was in England. See if they can find the word Gabriel. It’s at the end of the second line.",
     "The Bible Dictionary says it too, if somebody asks. Look up Gabriel.",
     "Let the last line sit for a second. Luke doesn’t make that connection. We’re the ones putting the two together."
    ],
    "hear": [
     "“I’ve never heard that.” Most people haven’t."
    ],
    "go": "They’ve found it.",
    "cl": "Joseph Smith taught this in 1839, and Willard Richards copied it into his notebook."
   },
   {
    "t": "light",
    "m": 2,
    "h": "Read these two together",
    "a": [
     "Mary, in Luke 1:38",
     "“Be it unto me according to thy word.”"
    ],
    "b": [
     "Jesus, the night before He died",
     "“Not my will, but thine, be done.”"
    ],
    "v": "luke/22:42",
    "ask": "What does this tell you about Jesus?",
    "say": [
     "This is the part to take your time on.",
     "Mary’s verse is the theme in Come, Follow Me this week. Have somebody read it out loud, then show the other one.",
     "He asked if there was another way first. Then He did it anyway, for us."
    ],
    "hear": [
     "Let it be quiet for a little bit. Somebody will say something.",
     "If nobody does, tell them what it means to you."
    ],
    "go": "It feels right to move on.",
    "src": "Luke doesn’t say one came from the other. We’re just reading them side by side."
   },
   {
    "t": "close",
    "m": 1,
    "h": "Tell a friend",
    "inv": "A friend’s going through something hard and can’t see how it’s going to work out. Tell them about Mary.",
    "v": "luke/1:37",
    "say": [
     "Have somebody answer it out loud, like they’re talking to a friend at work.",
     "Then ask everybody to think of something that’s been hard, and pray about it this week with Mary in mind.",
     "Tell them what we’re reading next week."
    ],
    "hear": [
     "“Look at Mary.”",
     "“You don’t have to know how it works out before you say yes.”"
    ],
    "go": "They know what we’re reading next week.",
    "do": "This week: think about something that’s been hard for you. Pray about it every day, and think about Mary when you do."
   }
  ],
  "aims": [
   "Mary told God yes, and the night before He died, Jesus said the same kind of thing for us.",
   "The angel who tells Mary nothing’s impossible is Noah, and most people have never heard that.",
   "You can say yes to God before you know how it’s all going to work out.",
   "Think about something that’s been hard, and pray about it every day this week."
  ],
  "more": [
   [
    "The page from Willard Richards’s notebook, Joseph Smith Papers",
    "https://www.josephsmithpapers.org/paper-summary/discourse-between-circa-26-june-and-circa-4-august-1839-a-as-reported-by-willard-richards/1"
   ],
   [
    "“Tamid: Zacharias and the Second Temple,” Lisle G. Brown, Interpreter, 2021. This is where the once in a lifetime part comes from.",
    "https://scholarsarchive.byu.edu/interpreter/vol48/iss1/10"
   ],
   [
    "Dr. John Hilton III, BYU. Mary and Elisabeth, with clips from The Chosen.",
    "https://www.youtube.com/watch?v=t9tp1pfzhVU"
   ],
   [
    "followHIM, Dr. Richard Holzapfel. The part on Zacharias starts at 55:27.",
    "https://www.youtube.com/watch?v=UtqnM7GmWn0&t=3327s"
   ],
   [
    "followHIM, Dr. Richard Holzapfel. He thinks the angel was answering a prayer Zacharias quit praying years ago.",
    "https://www.youtube.com/watch?v=UtqnM7GmWn0&t=3657s"
   ],
   [
    "Alma 7:10–12. The Book of Mormon has Mary’s name in it about 80 years before this, and it says why her Son was coming.",
    "https://www.churchofjesuschrist.org/study/scriptures/bofm/alma/7?lang=eng&id=p10-p12#p10"
   ],
   [
    "Standard of Truth, season 1 episode 28. “Every Time A Bell Rings, An Angel Doesn’t Get Their Wings.”",
    "https://standardoftruth.podbean.com/e/episode-28-every-time-a-bell-rings-an-angel-doesn-t-get-their-wings"
   ]
  ],
  "asks": [
   [
    "Is it official that Gabriel is Noah?",
    "Joseph Smith taught it, and it’s in the Guide to the Scriptures and the Bible Dictionary. It isn’t in the scriptures themselves. D&C 128:21 mentions Gabriel but doesn’t say who he is."
   ],
   [
    "Why does D&C 27:7 call the angel Elias?",
    "Elias is a name, but it’s also a title for somebody who comes to prepare the way."
   ],
   [
    "Do Catholics and Protestants all agree about angels?",
    "Not on everything, but they generally see angels as separate from people. The Catholic catechism calls them purely spiritual creatures."
   ]
  ],
  "theme": "When God asks for something hard, we can trust Him like Mary did.",
  "clip": [
   "An Angel Foretells Christ’s Birth to Mary",
   "4:18"
  ]
 },
 {
  "date": "2027-01-10",
  "ch": "02",
  "read": "Matthew 2; Luke 2",
  "title": "The day before Bethlehem",
  "f": "stop",
  "q": "What was Jesus doing the day before He was born?",
  "home": "Simeon and Anna in Luke 2:25–38, and Jesus at twelve in Luke 2:40–52.",
  "bring": "Nothing. Just the TV and this page on your phone.",
  "text": "Everybody knows about the night Jesus was born. On Sunday we’re going to talk about what happened the day before, because a lot of people almost died.",
  "aims": [
   "Jesus kept His promise, and He answered one man’s prayer to do it.",
   "The Book of Mormon has a part of the Christmas story that isn’t in the Bible.",
   "What it’s like to keep believing when everybody says it isn’t going to happen.",
   "Read 3 Nephi 1 this week."
  ],
  "more": [
   [
    "“Samuel the Lamanite and Prophecies Fulfilled,” Frank F. Judd Jr., BYU Religious Studies Center",
    "https://rsc.byu.edu/samuel-lamanite/samuel-lamanite-prophecies-fulfilled"
   ],
   [
    "“Joseph Smith and the Gospel of Matthew,” Robert L. Millet, BYU Studies",
    "https://byustudies.byu.edu/article/joseph-smith-and-the-gospel-of-matthew"
   ],
   [
    "“Dating the Birth of Jesus Christ,” Jeffrey R. Chadwick, BYU Studies",
    "https://byustudies.byu.edu/article/dating-the-birth-of-christ/"
   ],
   [
    "“When Was Jesus Born?” Blumell and Wayment, BYU Studies",
    "https://byustudies.byu.edu/article/when-was-jesus-born-a-response-to-a-recent-proposal/"
   ],
   [
    "followHIM, Dr. Brad Wilcox. The wise men start at 22:33.",
    "https://www.youtube.com/watch?v=4MtyIq5I8KY&t=1353s"
   ],
   [
    "Standard of Truth, season 1 episode 16. “D&C 93 and the Nature of God Part 2.”",
    "https://standardoftruth.podbean.com/e/episode-16-dc-93-and-the-nature-of-god-part-2"
   ]
  ],
  "steps": [
   {
    "t": "quiz",
    "m": 5,
    "h": "Story quiz",
    "say": [
     "Nobody needs to have read. The answers tell the story, so read those out loud too.",
     "From the shepherds on, everybody in here comes looking for Jesus and finds Him. That’s the theme for today, so keep coming back to it.",
     "If you’re short on time, skip the first one.",
     "Tell me more has extra on every question."
    ],
    "qs": [
     [
      "Why did Mary and Joseph go to Bethlehem?",
      [
       "To visit Elisabeth",
       "To get away from Herod",
       "To be taxed"
      ],
      2,
      "Everybody had to go to their own city, and Joseph was from King David’s family. Bethlehem was David’s city.",
      {
       "t": [
        "Bethlehem is only about five miles from Jerusalem, up in the hills."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
        ]
       ],
       "r": "luke/2:1-5"
      }
     ],
     [
      "Where did Mary lay Jesus?",
      [
       "In a cradle",
       "In a manger",
       "In a basket"
      ],
      1,
      "A manger is what animals eat out of. And there’s no innkeeper in the Bible. It just says there wasn’t any room for them.",
      {
       "t": [
        "The word for “inn” could mean a place where travelers stopped with their animals, or it could mean the guest room in somebody’s house. People who study this still don’t agree on which one."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
        ]
       ],
       "r": "luke/2:7"
      }
     ],
     [
      "Who does the angel tell first?",
      [
       "Some shepherds",
       "The priests",
       "King Herod"
      ],
      0,
      "They were outside at night with their sheep. The angel tells them where to look, and they hurry over and find Him.",
      {
       "t": [
        "People looked down on shepherds back then. But King David was a shepherd too, right around there."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
        ]
       ],
       "r": "luke/2:8-12"
      }
     ],
     [
      "The Holy Ghost promised a man named Simeon something. What was it?",
      [
       "He’d get to be high priest",
       "He’d see the Savior before he died",
       "He’d live to be 100"
      ],
      1,
      "Mary and Joseph bring Jesus to the temple when He’s a baby, and the Spirit tells Simeon to go there. He picks Him up and thanks God that he got to see Him.",
      {
       "t": [
        "Mary and Joseph gave two birds as an offering that day. That’s what you brought when you couldn’t afford a lamb."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
        ]
       ],
       "r": "luke/2:25-30"
      }
     ],
     [
      "Then a widow named Anna walks up and sees Him too. Where did she spend all her time?",
      [
       "At the market",
       "With her grandkids",
       "At the temple"
      ],
      2,
      "She was there praying day and night. As soon as she sees Him, she goes and tells everybody who’d been waiting for Him.",
      {
       "t": [
        "She’d been married seven years when her husband died. Luke calls her a prophetess, and he says she was a widow of about 84 years, so she was really old."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
        ]
       ],
       "r": "luke/2:36-38"
      }
     ],
     [
      "How many wise men came?",
      [
       "It doesn’t say",
       "Two",
       "Three"
      ],
      0,
      "Matthew says there were three gifts: gold, frankincense and myrrh. So people figured there were three wise men.",
      {
       "t": [
        "Matthew just says they came from the east. He doesn’t say what country."
       ],
       "s": [],
       "r": "matt/2:1-2"
      }
     ],
     [
      "Where do the wise men find Jesus?",
      [
       "In a stable",
       "In a house",
       "In the temple"
      ],
      1,
      "Matthew says a house, and he calls Him a young child. So they probably weren’t there the same night as the shepherds.",
      {
       "t": [
        "Herod asks them when the star showed up, and later he goes after every child two and under. So it could’ve been a while."
       ],
       "s": [],
       "r": "matt/2:9-11"
      }
     ]
    ],
    "go": "You’ve done all seven, or it’s been five minutes."
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "What kind of king was Herod?",
    "m": 4,
    "say": [
     "Last week was how he got the job. This week is what he did with it.",
     "The point is Matthew 2. By the end they’ll see why Herod was so scared of a baby.",
     "The last one is hard. Say it plain and don’t stay on it. Then go to the map, because Jesus got out.",
     "Tell me more is there when somebody wants it."
    ],
    "sc": [
     {
      "y": "Rome gave it to him",
      "x": "Last week we talked about how Herod got to be king. He wasn’t from the royal family. The Senate in Rome voted for him, and then he had to fight about three years to get Jerusalem.",
      "cam": [
       10,
       28.5,
       38.5,
       43.5
      ],
      "pin": [
       [
        "Rome",
        "l"
       ],
       [
        "Jerusalem",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Rome",
         [
          13.0,
          40.5
         ],
         [
          15.5,
          38.7
         ],
         [
          15.85,
          37.6
         ],
         [
          17.4,
          36.9
         ],
         [
          21,
          35.4
         ],
         [
          28,
          33.6
         ],
         [
          33.9,
          32.2
         ],
         "Jerusalem"
        ],
        "n": "King Herod",
        "c": 3,
        "k": "sea"
       }
      ],
      "s": [
       [
        "Josephus, Antiquities 14.14.4–5",
        "https://penelope.uchicago.edu/josephus/ant-14.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "The builder",
      "x": "He loved to build things. One stone in his temple wall is over 40 feet long, and they think it weighs more than 100 tons. He built a whole city called Caesarea and named it after Caesar, with a harbor that went about 1,500 feet out into the sea. He had three palaces in Jericho.",
      "cam": [
       34.4,
       31.35,
       35.9,
       32.75
      ],
      "pin": [
       [
        "Caesarea",
        "l"
       ],
       [
        "Jericho",
        "r"
       ],
       [
        "Jerusalem",
        "l"
       ],
       [
        "Herodium",
        "r"
       ]
      ],
      "more": [
       "Caesarea took 10 to 12 years to build, and the water came in on a line about 12 miles long.",
       "He rebuilt the Jews’ temple, and he put up temples to other gods too."
      ],
      "ms": [
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ]
     },
     {
      "y": "The part people were scared of",
      "x": "He’d do just about anything to keep his throne. He had his own wife killed, the princess he’d married. Then he had their two sons killed. Later he had another one of his sons killed, the same year as the babies in Bethlehem.",
      "cam": [
       34.6,
       31.3,
       35.9,
       32.3
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Jericho",
        "r"
       ]
      ],
      "more": [
       "He had ten wives. The one he had killed was Mariamne, and the Bible Dictionary says he loved her. He was jealous.",
       "He kept switching out the high priest, too, so the priests would stay on his side."
      ],
      "ms": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     },
     {
      "y": "The golden eagle",
      "x": "Herod hung a big golden eagle over the temple gate. Two teachers told their students God’s law didn’t allow it. So when they hear Herod’s dead, the students go up in the middle of the day and chop it down with axes. But he wasn’t dead. He had them killed.",
      "cam": [
       35.05,
       31.62,
       35.45,
       31.92
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Jericho",
        "r"
       ]
      ],
      "more": [
       "They got about 40 of them. When Herod asked them why they did it, they said they did it for the law of Moses.",
       "He was really sick by then. He was lying on a couch when they brought them in."
      ],
      "ms": [
       [
        "Josephus, Antiquities 17.6.2–4",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.6.2–4",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Joshua M. Matson, “The History of Judea between the Testaments,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/between-testaments"
       ]
      ]
     },
     {
      "y": "The wrong question to ask Herod",
      "x": "Some wise men show up and ask, “Where is he that is born King of the Jews?” That’s his title. Rome gave it to him, and he fought for it. Matthew says he was troubled, and all Jerusalem with him. Now you know why the whole city was nervous.",
      "cam": [
       35.05,
       31.55,
       35.45,
       31.88
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ]
      ],
      "r": "matt/2:1-3",
      "s": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     },
     {
      "y": "Right next door",
      "x": "The priests tell him the Messiah is supposed to be born in Bethlehem. That’s about three miles from one of his forts, a round one up on top of a hill called Herodium. So he sends the wise men to go find the baby and tells them to come back and let him know.",
      "cam": [
       35.05,
       31.6,
       35.4,
       31.83
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Bethlehem",
        "t"
       ],
       [
        "Herodium",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Bethlehem"
        ],
        "n": "The wise men",
        "c": 1,
        "f": 3
       }
      ],
      "r": "matt/2:4-8",
      "more": [
       "Its tallest tower went about 150 feet above the hill, and they piled dirt up around it so the whole thing looked like a cone."
      ],
      "ms": [
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ],
      "s": [
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ]
     },
     {
      "y": "What Herod did",
      "x": "God warns the wise men in a dream, so they go home another way. When Herod finds out, he has all the children in Bethlehem two and under killed. But Jesus isn’t there. An angel already told Joseph to take Him and get out, and they left at night.",
      "cam": [
       35.05,
       31.6,
       35.4,
       31.83
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Bethlehem",
        "t"
       ],
       [
        "Herodium",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Bethlehem",
         [
          35.13,
          31.67
         ],
         [
          35.07,
          31.62
         ]
        ],
        "n": "The family",
        "c": 1,
        "f": 2
       }
      ],
      "r": "matt/2:12-16",
      "s": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Bethlehem, Egypt and back",
    "m": 1,
    "say": [
     "This picks up right where Herod left off. Jesus is safe, and He doesn’t come home until Herod’s dead."
    ],
    "sc": [
     {
      "y": "Going to Bethlehem",
      "x": "Caesar wants everybody taxed, so Joseph has to go to Bethlehem, because he’s from David’s family. Mary goes with him, and she’s about to have the baby.",
      "cam": [
       34.6,
       31.4,
       35.9,
       32.95
      ],
      "pin": [
       [
        "Nazareth",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ],
       [
        "Bethlehem",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         [
          35.49,
          32.5
         ],
         [
          35.56,
          32.15
         ],
         [
          35.47,
          31.88
         ],
         "Jerusalem",
         "Bethlehem"
        ],
        "n": "Joseph and Mary",
        "c": 1,
        "b": 1,
        "f": 2
       }
      ],
      "mi": [
       "Nazareth",
       "Bethlehem"
      ],
      "r": "luke/2:1-5",
      "s": [
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
       ]
      ],
      "road": [
       100,
       "That’s about how long the road was going through the Jordan Valley. We’re figuring 20 miles a day."
      ]
     },
     {
      "y": "And then Egypt",
      "x": "The angel tells Joseph to stay in Egypt until Herod dies. When they come back, Herod’s son Archelaus has Judea, and Joseph’s afraid to go there. So they go north to Nazareth, and that’s where Jesus grows up. Matthew doesn’t say where in Egypt they were.",
      "cam": [
       30.2,
       29.6,
       36.6,
       33.4
      ],
      "pin": [
       [
        "Bethlehem",
        "r"
       ],
       [
        "Nazareth",
        "r"
       ]
      ],
      "bl": [
       [
        31.2,
        30.4,
        75,
        "Egypt",
        2,
        "c"
       ]
      ],
      "rt": [
       {
        "p": [
         "Bethlehem",
         [
          34.3,
          31.35
         ],
         [
          33.2,
          31.0
         ],
         [
          31.9,
          30.55
         ]
        ],
        "n": "The family",
        "c": 1,
        "f": 2
       },
       {
        "p": [
         [
          31.9,
          30.55
         ],
         [
          33.2,
          31.08
         ],
         [
          34.3,
          31.6
         ],
         [
          34.85,
          32.45
         ],
         "Nazareth"
        ],
        "n": "The family",
        "c": 1,
        "f": 2
       }
      ],
      "r": "matt/2:13-23"
     }
    ]
   },
   {
    "t": "watch",
    "m": 0,
    "h": "On the way to Bethlehem",
    "who": "The Chosen",
    "vid": "ND6Uk2U_SIQ",
    "ref": "luke/2:4-5",
    "cl": "Go back to that trip to Bethlehem. The Bible doesn’t tell us what they said on the way, so The Chosen takes some editorial license here.",
    "say": [
     "This one’s 31 seconds, off The Chosen’s own YouTube page.",
     "It goes back to last week, when the angel told Mary nothing is impossible with God."
    ],
    "parts": [
     {
      "h": "On the way to Bethlehem",
      "s": 246,
      "e": 277,
      "d": "When has something God already told you helped you keep going?",
      "v": "luke/1:37",
      "add": "The show made this whole talk up. The part that’s in the Bible is what the angel told Mary."
     }
    ],
    "hear": [
     "Let them think about it for a second.",
     "“A blessing I got.” That’s a great one. Ask what they’re okay sharing."
    ],
    "go": "A couple of people have answered. Skip it if you’re running behind."
   },
   {
    "t": "stop",
    "m": 4,
    "h": "The day before",
    "ps": [
     {
      "h": "The other side of the world",
      "x": "This is in the Book of Mormon. Five years earlier a prophet named Samuel said there’d be a night when it didn’t get dark, and that’s how they’d know Jesus was about to be born.",
      "r": "hel/14:2-4"
     },
     {
      "h": "They set a day",
      "x": "It hadn’t happened yet, and people were saying it was too late. So the ones who didn’t believe it picked a day. If the sign didn’t come by then, they were going to kill everybody who did.",
      "r": "3-ne/1:5-9"
     },
     {
      "h": "Nephi prays",
      "x": "Nephi prays for them all day. Then he hears a voice, and it’s Jesus.",
      "v": "3-ne/1:13"
     },
     {
      "h": "That night",
      "x": "The sun goes down and it doesn’t get dark. It’s as light as the middle of the day. And the next day Jesus is born.",
      "r": "3-ne/1:15-19"
     },
     {
      "h": "Before any of that",
      "ask": "Everybody told them it was too late. How did they keep believing?",
      "n": "It says they kept watching for it. They were looking for Him, and He came.",
      "r": "3-ne/1:8"
     }
    ],
    "say": [
     "Just tell it. There’s nothing to answer until the last screen.",
     "Slow down on verse 13. That’s Jesus talking, the day before He was born.",
     "Then ask the one question and give them time."
    ],
    "hear": [
     "“They remembered what the prophets said.” Yes, and Samuel told them exactly what to look for.",
     "“They kept watching.” That’s verse 8.",
     "If somebody says how they’ve done it themselves, let them talk."
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "watch",
    "m": 2,
    "h": "The star",
    "who": "Dr. Brad Wilcox on followHIM, 2023",
    "vid": "4MtyIq5I8KY",
    "say": [
     "The wise men said they’d seen His star. The Book of Mormon has that star too.",
     "This is Brad Wilcox on the followHIM podcast."
    ],
    "parts": [
     {
      "h": "The star",
      "s": 1581,
      "e": 1614,
      "d": "Why would God give a sign to people on both sides of the world?"
     }
    ],
    "hear": [
     "If they ask where it is, Samuel says it in Helaman 14:5.",
     "“Isn’t there one in Numbers?” There’s a verse, Numbers 24:17, about a star coming out of Jacob, and a lot of Christians use it. He brings it up right before this clip."
    ],
    "go": "A couple of people have answered. If the video doesn’t work, just read Helaman 14:5.",
    "cl": "The wise men saw a star. So did the people in the Book of Mormon."
   },
   {
    "t": "light",
    "m": 1,
    "h": "What the wise men were looking for",
    "a": [
     "King James Version",
     "“Where is he that is born King of the Jews?”"
    ],
    "b": [
     "Joseph Smith’s translation",
     "“Where is the child that is born, the Messiah of the Jews?”"
    ],
    "v": "",
    "src": "Joseph Smith Translation, Matthew 3:2, in the footnote to Matthew 2:2",
    "ask": "What’s the difference between looking for a king and looking for the Messiah?",
    "say": [
     "This is a small change Joseph Smith made in Matthew 2:2.",
     "The way Joseph Smith has it, they knew who He was before they ever got there."
    ],
    "hear": [
     "“A king just runs the country.”",
     "“The Messiah is the one who saves you.”"
    ],
    "go": "Somebody gets to the idea that they knew who He was."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "Does God still have more to say?",
    "o": "The Catholic Church teaches that there won’t be any new public revelation before Jesus comes back.",
    "os": [
     [
      "Catechism of the Catholic Church, 66",
      "https://www.usccb.org/sites/default/files/flipbooks/catechism/25/index.html"
     ]
    ],
    "p": "Presbyterians teach that nothing ever gets added to the Bible.",
    "ps": [
     [
      "Westminster Confession, chapter 1 (Presbyterian)",
      "https://www.opc.org/wcf.html"
     ]
    ],
    "u": "God talked to people in other places too, and He had them write it down. That’s how we know what Jesus said the day before He was born.",
    "v": "2-ne/29:12",
    "x": "It is a companion scripture to the Holy Bible.",
    "who": "President Russell M. Nelson",
    "tk": "“The Book of Mormon: What Would Your Life Be Like without It?” October 2017",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2017/10/the-book-of-mormon-what-would-your-life-be-like-without-it?lang=eng",
    "ask": "What does the Book of Mormon tell us about Jesus that we wouldn’t know without it?",
    "say": [
     "Be nice about what other people believe. They love the Bible, and so do we.",
     "Presbyterians are just one Protestant church. They wrote it down the clearest.",
     "President Nelson said this to a tribal king in Ghana in 1986. The king knew his Bible really well, but he didn’t know Jesus had come to the Americas."
    ],
    "hear": [
     "“That He came here after He was resurrected.” Yes, 3 Nephi 11.",
     "“That He knew when He was going to be born.” That’s today."
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "light",
    "m": 2,
    "h": "The same day, two places",
    "a": [
     "In Luke 2",
     "Mary is about to have a baby."
    ],
    "b": [
     "In 3 Nephi 1",
     "That same Jesus is telling Nephi to be of good cheer."
    ],
    "v": "luke/2:10-11",
    "ask": "What does this tell you about Jesus?",
    "say": [
     "Every Christian loves the story in Luke 2, and we do too.",
     "We also know He was answering somebody’s prayer right before it happened."
    ],
    "hear": [
     "“He cares about one person.”",
     "“He knew people were scared.”",
     "“He does what He says He’ll do.”"
    ],
    "go": "Two or three people have answered. Then say in your own words what this tells you about Jesus."
   },
   {
    "t": "close",
    "m": 2,
    "h": "Tell a friend",
    "inv": "A friend says, “The Bible already has the Christmas story. Why do you need another book?” Tell them what happened to Nephi.",
    "v": "hel/14:5",
    "say": [
     "Have somebody answer it out loud.",
     "Ask everybody to read 3 Nephi 1 this week. It’s short.",
     "Tell them what we’re reading next week."
    ],
    "hear": [
     "“It tells you what was happening everywhere else.”",
     "“It has things Jesus said that aren’t in the Bible.”"
    ],
    "go": "They know what we’re reading next week.",
    "do": "This week: read 3 Nephi 1. It’s short."
   }
  ],
  "asks": [
   [
    "What about the tax in Luke 2?",
    "Luke says it was when Cyrenius was governor of Syria. The one historians know about was around A.D. 6, and Herod died about ten years before that. Scholars don’t agree on how it fits."
   ],
   [
    "So what year was Jesus born?",
    "Most people say a few years B.C. Two BYU Studies articles go back and forth on it, one by Jeffrey Chadwick and one by Lincoln Blumell and Thomas Wayment."
   ],
   [
    "Was it the same star in both places?",
    "We don’t know. Frank Judd at BYU says some people think so, but it isn’t certain."
   ]
  ],
  "theme": "All kinds of people came looking for Jesus when He was born, and they found Him. We can too."
 },
 {
  "date": "2027-01-17",
  "ch": "03",
  "home": "The names people call Jesus in John 1, and what verse 12 says you can become.",
  "read": "John 1",
  "title": "We have found the Messiah",
  "f": "stop",
  "q": "How do people really come to know Jesus?",
  "bring": "Nothing. Just the TV and this page on your phone.",
  "text": "On Sunday we’re doing John 1. A guy hears that the Messiah is from Nazareth, and he pretty much laughs at it. Come see what changes his mind.",
  "steps": [
   {
    "t": "quiz",
    "m": 5,
    "h": "Story quiz",
    "say": [
     "Nobody needs to have read. The answers tell the story, so read those out loud too.",
     "This is the first half of John 1, up to when people start following Jesus. The story after the maps picks it up from there.",
     "If you’re short on time, skip the second one.",
     "Tell me more has extra on every question."
    ],
    "go": "You’ve done all seven, or it’s been five minutes.",
    "qs": [
     [
      "Matthew starts his book with Jesus’s family tree. Where does John start?",
      [
       "With Mary and Joseph",
       "With the wise men",
       "Before the world was made"
      ],
      2,
      "“In the beginning was the Word.” The Word is Jesus. John wants you to know who He was before He was ever a baby.",
      {
       "t": [
        "Down in verse 14 it says, “The Word was made flesh, and dwelt among us.” That’s Jesus being born.",
        "“Dwelt” is the same word they’d use for putting up a tent. So it’s like He came and camped with us."
       ],
       "s": [
        [
         "“God Incarnate: The Word Made Flesh,” BYU Religious Studies Center",
         "https://rsc.byu.edu/thou-art-christ-son-living-god/god-incarnate-word-made-flesh"
        ]
       ],
       "r": "john/1:1-2"
      }
     ],
     [
      "What does John say Jesus made?",
      [
       "Everything",
       "Just the people",
       "Just the sun and the stars"
      ],
      0,
      "All of it. Then He came here, and John says “the world knew him not.”",
      {
       "t": [
        "Moses saw this too. God told him He’d made worlds without number, and that He made them by His Son."
       ],
       "s": [
        [
         "Moses 1:33",
         "https://www.churchofjesuschrist.org/study/scriptures/pgp/moses/1?lang=eng&id=p33#p33"
        ]
       ],
       "r": "john/1:3"
      }
     ],
     [
      "A lot of people didn’t want Him. What does John say He gave to the ones who did?",
      [
       "A long life",
       "A place at the temple",
       "Power to become the sons of God"
      ],
      2,
      "That’s sons and daughters. John says it’s for “as many as received him,” so anybody can have it.",
      {
       "t": [
        "Jesus said the same thing to a preacher named James Covel in 1831. “To as many as received me, gave I power to become my sons.”"
       ],
       "s": [
        [
         "Doctrine and Covenants 39:4",
         "https://www.churchofjesuschrist.org/study/scriptures/dc-testament/dc/39?lang=eng&id=p4#p4"
        ]
       ],
       "r": "john/1:12"
      }
     ],
     [
      "John the Baptist has big crowds coming. The priests in Jerusalem send some people down there. What’s the first thing they ask him?",
      [
       "Who gave you permission?",
       "Who are you?",
       "How many people have you baptized?"
      ],
      1,
      "They wanted to know if he was the Messiah. He told them no, he wasn’t.",
      {
       "t": [
        "They ask if he’s Elias, and he says no. They ask if he’s “that prophet,” and he says no. So they finally say, “What sayest thou of thyself?”",
        "He says he’s the voice Isaiah wrote about, telling people to get ready for the Lord."
       ],
       "s": [],
       "r": "john/1:19-23"
      }
     ],
     [
      "The next day John sees Jesus walking up. What does he call Him?",
      [
       "The King of Israel",
       "The good shepherd",
       "The Lamb of God"
      ],
      2,
      "For a long time they’d been giving lambs to God as an offering. John is saying this is the one it was all about.",
      {
       "t": [
        "Elder Holland said it goes all the way back to Adam and Eve. They offered a lamb, the first one born in the flock, with nothing wrong with it."
       ],
       "s": [
        [
         "Elder Jeffrey R. Holland, “Behold the Lamb of God,” April 2019",
         "https://www.churchofjesuschrist.org/study/general-conference/2019/04/28holland?lang=eng"
        ]
       ],
       "r": "john/1:29"
      }
     ],
     [
      "How did John know for sure it was Him?",
      [
       "He heard Him teach",
       "The Spirit came down on Him like a dove",
       "His mother told him"
      ],
      1,
      "God had already told John to watch for that. He saw it, and he told people, “This is the Son of God.”",
      {
       "t": [
        "Their moms were family. Luke calls Elisabeth Mary’s cousin. But John says he didn’t know Jesus was the one until he saw the sign."
       ],
       "s": [],
       "r": "john/1:32-34"
      }
     ],
     [
      "Then Jesus meets a fisherman named Simon and gives him a new name, Cephas. What does it mean?",
      [
       "A stone",
       "A friend",
       "A leader"
      ],
      0,
      "We say it the Greek way, and that’s Peter. So Jesus named him Rock the day they met.",
      {
       "t": [
        "Joseph Smith’s translation adds something. It says Cephas means “a seer, or a stone.”"
       ],
       "s": [
        [
         "“Peter, Stones, and Seers,” BYU Religious Studies Center",
         "https://rsc.byu.edu/ministry-peter-chief-apostle/peter-stones-seers"
        ]
       ],
       "r": "john/1:42"
      }
     ]
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "What were they waiting for?",
    "m": 4,
    "say": [
     "Last week was Herod. This week is what happened when he died.",
     "The point is the last one. Everybody was looking for a king, and then Jesus walks up and John calls Him a lamb.",
     "The one with the crosses is hard. Say it plain and keep going.",
     "Tell me more is there when somebody wants it."
    ],
    "sc": [
     {
      "y": "Herod dies",
      "x": "Last week we left off with Herod. When he dies, his sons go to Rome to see who gets to take over. While they’re gone, the whole country blows up.",
      "cam": [
       10,
       28.5,
       38.5,
       43.5
      ],
      "pin": [
       [
        "Rome",
        "l"
       ],
       [
        "Jerusalem",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          33.9,
          32.2
         ],
         [
          28,
          33.6
         ],
         [
          21,
          35.4
         ],
         [
          17.4,
          36.9
         ],
         [
          15.85,
          37.6
         ],
         [
          15.5,
          38.7
         ],
         [
          13,
          40.5
         ],
         "Rome"
        ],
        "n": "Herod’s sons",
        "c": 3,
        "k": "sea"
       }
      ],
      "more": [
       "Before he left, his son Archelaus sent soldiers into a crowd at Passover. Josephus says about 3,000 people died."
      ],
      "ms": [
       [
        "Josephus, Antiquities 17.9.3",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Michael R. Trotter, “Judea as a Roman Province, AD 6–66,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/judea-roman-province-ad-6-66"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.9.3–4",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Michael R. Trotter, “Judea as a Roman Province, AD 6–66,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/judea-roman-province-ad-6-66"
       ]
      ]
     },
     {
      "y": "Judas takes the palace",
      "x": "A man named Judas gets a bunch of people together and breaks into the king’s palace at Sepphoris. They take the weapons and the money. That’s only about three miles from Nazareth.",
      "cam": [
       35.0,
       32.55,
       35.65,
       32.95
      ],
      "pin": [
       [
        "Sepphoris",
        "t"
       ],
       [
        "Nazareth",
        "b"
       ],
       [
        "Cana",
        "r"
       ]
      ],
      "bl": [
       [
        35.2786,
        32.7525,
        5,
        "",
        0,
        "c"
       ]
      ],
      "more": [
       "This isn’t the Judas who turned Jesus in. That’s a different one, more than 30 years later."
      ],
      "ms": [
       [
        "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.10.5",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
       ],
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
       ]
      ]
     },
     {
      "y": "Simon puts on a crown",
      "x": "Down by Jericho there’s a man named Simon. He’d been one of Herod’s slaves. He puts a crown on his own head, says he’s the king, and burns down the palace. The Romans catch him and cut off his head.",
      "cam": [
       35.0,
       31.55,
       35.85,
       32.05
      ],
      "pin": [
       [
        "Jericho",
        "t"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "bl": [
       [
        35.4362,
        31.8519,
        6,
        "",
        0,
        "c"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.10.6",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
       ]
      ]
     },
     {
      "y": "The shepherd",
      "x": "Then there’s Athronges. He was just a shepherd. But he was really tall and strong, and he had four brothers who were too, so he puts on a crown and says he’s the king.",
      "cam": [
       34.5,
       31.2,
       35.9,
       32.3
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ]
      ],
      "bl": [
       [
        35.05,
        31.75,
        16,
        "Judea",
        0,
        "b"
       ]
      ],
      "more": [
       "That’s three people in a row who thought they’d be king. We don’t know if any of them said he was the Messiah. Josephus never says that."
      ],
      "ms": [
       [
        "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.10.7",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
       ]
      ]
     },
     {
      "y": "Rome comes back",
      "x": "A Roman named Varus brings his army down from Syria. They burn Sepphoris and make slaves out of the people who lived there. Then he has about 2,000 people crucified.",
      "cam": [
       34.3,
       31.4,
       36.9,
       36.6
      ],
      "pin": [
       [
        "Antioch",
        "l"
       ],
       [
        "Sepphoris",
        "r"
       ],
       [
        "Jerusalem",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Antioch",
         [
          35.85,
          35.4
         ],
         [
          35.75,
          34.4
         ],
         [
          35.3,
          33.3
         ],
         [
          35.09,
          32.93
         ],
         "Sepphoris"
        ],
        "n": "Varus",
        "c": 0,
        "f": 3
       }
      ],
      "more": [
       "They built Sepphoris back up while Jesus was growing up. Some people think Joseph might have worked there, but the Bible doesn’t say."
      ],
      "ms": [
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 17.10.9–10",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
       ]
      ]
     },
     {
      "y": "Then it’s just Rome",
      "x": "Caesar splits the country up between three of Herod’s sons. Archelaus gets Jerusalem, and he’s so bad that about ten years later Caesar sends him off to Gaul. That’s France now. After that they get a governor from Rome, and later on that’s Pontius Pilate.",
      "cam": [
       2,
       28.5,
       38.5,
       48
      ],
      "pin": [
       [
        "Rome",
        "b"
       ],
       [
        "Jerusalem",
        "t"
       ]
      ],
      "bl": [
       [
        4.9,
        45.5,
        150,
        "Gaul",
        3,
        "b"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          33.9,
          32.2
         ],
         [
          28,
          33.6
         ],
         [
          21,
          35.4
         ],
         [
          17.4,
          36.9
         ],
         [
          15.85,
          37.6
         ],
         [
          15.5,
          38.7
         ],
         [
          13,
          40.5
         ],
         [
          9.5,
          42.6
         ],
         [
          5.2,
          43.2
         ],
         [
          4.87,
          45.52
         ]
        ],
        "n": "Archelaus",
        "c": 3,
        "k": "sea"
       }
      ],
      "s": [
       [
        "Josephus, Antiquities 17.11.4, 17.13.2",
        "https://penelope.uchicago.edu/josephus/ant-17.html"
       ],
       [
        "Michael R. Trotter, “Judea as a Roman Province, AD 6–66,” BYU Religious Studies Center",
        "https://rsc.byu.edu/new-testament-history-culture-society/judea-roman-province-ad-6-66"
       ]
      ]
     },
     {
      "y": "So they go ask John",
      "x": "So people had been waiting a long time for the Messiah, and a lot of them just wanted Him to get rid of the Romans. Then John shows up at the river. The priests send somebody all the way down there to ask, “Who art thou?”",
      "cam": [
       35.0,
       31.55,
       35.85,
       32.05
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Jericho",
        "t"
       ],
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          35.4,
          31.83
         ],
         "Bethabara"
        ],
        "n": "The priests and Levites",
        "c": 1,
        "f": 3
       }
      ],
      "r": "john/1:19-20",
      "s": [
       [
        "Bible Dictionary, “Messiah”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/messiah?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "A long way from home",
    "m": 1,
    "say": [
     "Nathanael being from Cana is in John 21:2.",
     "We don’t know exactly where Bethabara was. The Bible Dictionary says people have always thought it was near Jericho."
    ],
    "sc": [
     {
      "y": "Going home to Galilee",
      "x": "Andrew and his brother Simon are from Bethsaida, up by the lake. So when they meet Jesus down here by the river, they’re a long way from home. The next day Jesus heads for Galilee.",
      "cam": [
       34.6,
       31.5,
       36.0,
       33.05
      ],
      "pin": [
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ],
       [
        "Bethsaida",
        "r"
       ],
       [
        "Cana",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Bethabara",
         [
          35.55,
          32.15
         ],
         [
          35.53,
          32.5
         ],
         [
          35.45,
          32.7
         ],
         "Cana"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Bethabara",
       "Cana"
      ],
      "r": "john/1:43-44",
      "s": [
       [
        "Bible Dictionary, “Bethabara”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/bethabara?lang=eng"
       ]
      ]
     },
     {
      "y": "Right down the road",
      "x": "Nathanael is from Cana. So when he hears “Nazareth” and says, “Can there any good thing come out of Nazareth?” he’s talking about a town right by his.",
      "cam": [
       35.05,
       32.6,
       35.75,
       33.0
      ],
      "pin": [
       [
        "Cana",
        "t"
       ],
       [
        "Nazareth",
        "b"
       ],
       [
        "Sepphoris",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         "Cana"
        ],
        "n": "",
        "c": 0,
        "f": 1
       }
      ],
      "mi": [
       "Nazareth",
       "Cana"
      ],
      "r": "john/1:45-46",
      "s": [
       [
        "John 21:2",
        "https://www.churchofjesuschrist.org/study/scriptures/nt/john/21?lang=eng&id=p2#p2"
       ]
      ]
     }
    ]
   },
   {
    "t": "stop",
    "m": 4,
    "h": "Come and see",
    "ps": [
     {
      "h": "John points Him out",
      "x": "John the Baptist is standing there with two of his own disciples, and Jesus walks by. John says, “Behold the Lamb of God!” And the two of them leave John and go after Jesus.",
      "r": "john/1:35-37"
     },
     {
      "h": "Jesus turns around",
      "x": "He sees them following Him and asks what they’re looking for. They ask Him where He’s staying. He says, “Come and see.” So they go with Him and stay the rest of the day.",
      "r": "john/1:38-39"
     },
     {
      "h": "Andrew gets his brother",
      "x": "One of the two is Andrew. The first thing he does is go find his brother Simon. He tells him, “We have found the Messias,” and he brings him to Jesus. That’s Peter.",
      "r": "john/1:40-42"
     },
     {
      "h": "Philip gets Nathanael",
      "x": "The next day Jesus finds Philip, and Philip goes and finds Nathanael. Philip tells him they found the one Moses wrote about, and He’s from Nazareth. Nathanael isn’t buying it.",
      "v": "john/1:46"
     },
     {
      "h": "Under the fig tree",
      "x": "So Nathanael goes. Jesus already knows what kind of man he is, and Nathanael wants to know how. Jesus tells him.",
      "v": "john/1:48-49"
     },
     {
      "h": "Go back to Philip",
      "ask": "Philip could’ve argued with him about Nazareth. Why didn’t he?",
      "n": "He didn’t need to. He got Nathanael to Jesus, and Jesus did the rest.",
      "r": "john/1:46-49"
     }
    ],
    "say": [
     "Just tell it. There’s nothing to answer until the last screen.",
     "We don’t know what Nathanael was doing under that fig tree. He knew, though, and so did Jesus. Say it that way and let it sit.",
     "Then ask the one question and give them time."
    ],
    "hear": [
     "“He knew it wouldn’t work.” Ask if they’ve ever seen arguing work.",
     "“He’d already met Him.” Yes. Philip had only just met Him.",
     "If somebody tells you who did this for them, let them talk."
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "watch",
    "m": 3,
    "h": "What it looks like now",
    "who": "The Church of Jesus Christ of Latter-day Saints",
    "vid": "FhMshDkJnsk",
    "cl": "Philip just said, “Come and see.” Here’s what that looks like for regular people.",
    "say": [
     "This is the Church’s own video, a minute and 17 seconds, and we play all of it.",
     "It’s just people inviting their friends to normal things.",
     "You go first on this one. Tell them who got you to come to something."
    ],
    "parts": [
     {
      "h": "What it looks like now",
      "s": 0,
      "e": 76,
      "d": "Who’s somebody that invited you to something, and you’re glad you went?"
     }
    ],
    "hear": [
     "It doesn’t have to be church. It could be a job or a softball team.",
     "“My friend invited me to seminary.” Ask what the friend said to get them there."
    ],
    "go": "Two or three people have shared one. If the video doesn’t work, just ask the question."
   },
   {
    "t": "watch",
    "m": 0,
    "h": "How do you know me?",
    "who": "Dr. Eric Huntsman on followHIM, 2023",
    "vid": "Ub9xPlRL6dg",
    "ref": "john/1:48",
    "cl": "Dr. Huntsman taught New Testament at BYU. He’s guessing about the fig tree here, and he says he is.",
    "say": [
     "It’s a little over a minute.",
     "He guesses Nathanael was praying under that tree. The Bible doesn’t say that, and he tells you he’s guessing.",
     "He compares it to Oliver Cowdery. That’s in Doctrine and Covenants 6:22–24.",
     "The times came off followHIM’s own transcript, so play it once before Sunday and make sure it starts and stops in the right spot."
    ],
    "parts": [
     {
      "h": "How do you know me?",
      "s": 1492,
      "e": 1561,
      "d": "When have you felt like God knew exactly what was going on with you?"
     }
    ],
    "hear": [
     "Give this one some quiet. It might take a minute.",
     "“It was something small.” Those are great."
    ],
    "go": "One or two people have shared. Skip it if you’re running behind."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "Did you exist before you were born?",
    "o": "Catholics believe Jesus was always there. But they believe God makes each person’s soul new, and it doesn’t come from your parents.",
    "os": [
     [
      "Catechism of the Catholic Church, 366",
      "http://www.scborromeo.org/ccc/para/366.htm"
     ],
     [
      "Catechism of the Catholic Church, 242",
      "http://www.scborromeo.org/ccc/para/242.htm"
     ]
    ],
    "p": "Baptists believe Jesus was always there too. Rob Phillips wrote about it for the Baptists in Missouri, and he says the rest of us started when we were conceived.",
    "ps": [
     [
      "Rob Phillips, “Does the Bible prove preexistence?” The Pathway (Baptist)",
      "https://mbcpathway.com/2014/04/16/bible-prove-preexistence/"
     ]
    ],
    "u": "Jesus was there in the beginning, and so were you. You lived with God as His son or daughter before you came here.",
    "v": "dc/93:21-23",
    "x": "…spirit sons and daughters knew and worshipped God as their Eternal Father",
    "who": "The First Presidency and the Quorum of the Twelve Apostles",
    "tk": "“The Family: A Proclamation to the World,” 1995",
    "url": "https://www.churchofjesuschrist.org/study/scriptures/the-family-a-proclamation-to-the-world/the-family-a-proclamation-to-the-world?lang=eng",
    "ask": "You knew Him before you ever got here. What does that change for you?",
    "say": [
     "Be nice about what other people believe. All of us believe Jesus was there in the beginning. The difference is about us.",
     "Baptists are just one Protestant church. This one said it the clearest.",
     "If somebody asks if that makes us the same as Jesus, it doesn’t. Verse 21 says He’s the Firstborn."
    ],
    "hear": [
     "“It means I’m not a stranger to Him.”",
     "“It’s more like remembering than finding out.”"
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "doc",
    "m": 1,
    "h": "John 1, copied by hand",
    "img": "p66.jpg",
    "alt": "A stack of old brown papyrus pages covered in Greek writing",
    "cl": "This is one of the oldest copies of John anybody has.",
    "x": "The page on top is John 1. It starts with “In the beginning was the Word.”",
    "src": "Papyrus 66, from around A.D. 200. It’s at the Bodmer Library by Geneva, Switzerland.",
    "url": "https://commons.wikimedia.org/wiki/File:Geneva,_Bodmer_Lab_Ms_Papyrus_66_(P.Bodmer_II_-_PB_2)_fol._1r.jpg",
    "ul": "See the photo",
    "by": [
     [
      "Lincoln H. Blumell, “The Greek New Testament Text of the King James Version,” BYU Religious Studies Center",
      "https://rsc.byu.edu/new-testament-history-culture-society/greek-new-testament-text-king-james-version"
     ]
    ],
    "ask": "Somebody sat down about 1,800 years ago and wrote the whole book of John out by hand.",
    "say": [
     "It’s in Greek, on papyrus, and that’s paper made out of a plant.",
     "There’s nothing to answer here. Let them look at it, then go to the next one."
    ],
    "hear": [
     "“How do they know how old it is?” Mostly from the handwriting. Most people say around A.D. 200, and a few say it’s later than that."
    ],
    "go": "They’ve had a good look."
   },
   {
    "t": "light",
    "m": 2,
    "h": "Six hundred years apart",
    "a": [
     "Lehi, in 1 Nephi 10",
     "A prophet will baptize the Messiah “in Bethabara, beyond Jordan,” and call Him “the Lamb of God, who should take away the sins of the world.”"
    ],
    "b": [
     "John the Baptist, in John 1",
     "“These things were done in Bethabara beyond Jordan.” “Behold the Lamb of God, which taketh away the sin of the world.”"
    ],
    "v": "1-ne/10:9-10",
    "ask": "What does this tell you about Jesus?",
    "say": [
     "Lehi said this about 600 years before Jesus was born. That’s what 1 Nephi 10:4 says.",
     "Read Lehi first, then John.",
     "If somebody brings up that old copies of John say Bethany, that’s in the hard questions below."
    ],
    "hear": [
     "“God had it planned.”",
     "“He tells us ahead of time so we’ll know Him when we see Him.”",
     "“He’s the same Jesus in both books.”"
    ],
    "go": "Two or three people have answered. Then say in your own words who Jesus is to you."
   },
   {
    "t": "close",
    "m": 1,
    "h": "Tell a friend",
    "inv": "A friend asks, “How do you know any of that’s real?” Tell them how you found out for yourself.",
    "v": "john/1:41",
    "say": [
     "Have somebody answer it out loud.",
     "Then ask everybody to think of one person and one thing they could invite them to. Dinner counts.",
     "Tell them what we’re reading next week."
    ],
    "hear": [
     "“I just tried it.” That’s pretty much “Come and see.”",
     "“I don’t know yet.” That’s okay. Tell them the same thing Philip said."
    ],
    "go": "They know what we’re reading next week.",
    "do": "This week: invite one person to one thing. It could be church, or it could be dinner."
   }
  ],
  "aims": [
   "Jesus was there before the world was, and He still knew who Nathanael was.",
   "A prophet in the Book of Mormon knew where Jesus would be baptized about 600 years before it happened.",
   "You don’t have to win an argument to help somebody find Jesus. You can just invite them.",
   "Invite one person to one thing this week."
  ],
  "theme": "You can come and know Jesus for yourself, and then you can say “Come and see” to somebody else.",
  "more": [
   [
    "Eric D. Huntsman, “The Gospel of John,” BYU Religious Studies Center",
    "https://rsc.byu.edu/new-testament-history-culture-society/gospel-john"
   ],
   [
    "Trevan G. Hatch, “Messianism and Jewish Messiahs in the New Testament Period,” BYU Religious Studies Center",
    "https://rsc.byu.edu/new-testament-history-culture-society/messianism-jewish-messiahs-new-testament-period"
   ],
   [
    "“Peter, Stones, and Seers,” BYU Religious Studies Center",
    "https://rsc.byu.edu/ministry-peter-chief-apostle/peter-stones-seers"
   ],
   [
    "“God Incarnate: The Word Made Flesh,” BYU Religious Studies Center",
    "https://rsc.byu.edu/thou-art-christ-son-living-god/god-incarnate-word-made-flesh"
   ],
   [
    "Elder Jeffrey R. Holland, “Behold the Lamb of God,” April 2019",
    "https://www.churchofjesuschrist.org/study/general-conference/2019/04/28holland?lang=eng"
   ],
   [
    "Elder Gary E. Stevenson, “Love, Share, Invite,” April 2022",
    "https://www.churchofjesuschrist.org/study/general-conference/2022/04/43stevenson?lang=eng"
   ],
   [
    "followHIM, Dr. Eric Huntsman on John 1, part 2. Andrew, Peter, Philip and Nathanael start around 20:16.",
    "https://www.youtube.com/watch?v=Ub9xPlRL6dg&t=1216s"
   ],
   [
    "Standard of Truth, season 1 episode 16. “D&C 93 and the Nature of God Part 2.” They read John 1 with D&C 93.",
    "https://standardoftruth.podbean.com/e/episode-16-dc-93-and-the-nature-of-god-part-2"
   ]
  ],
  "asks": [
   [
    "Didn’t the oldest copies of John say Bethany and not Bethabara?",
    "Most of them do, in John 1:28. It isn’t the Bethany by Jerusalem. Some other old copies say Bethabara, and a Christian teacher named Origen thought that was the right one back in the 200s. People who don’t believe the Book of Mormon bring this up because of 1 Nephi 10:9. We don’t have the page John wrote, so nobody can check it."
   ],
   [
    "Is Nathanael one of the Twelve?",
    "A lot of people think he’s the same man as Bartholomew, because Bartholomew’s name comes right after Philip’s in the lists. The Bible never says so."
   ],
   [
    "Who’s the other disciple with Andrew in verse 40?",
    "John doesn’t say. Some people think it’s John himself."
   ],
   [
    "If we were with God in the beginning too, are we the same as Jesus?",
    "No. Doctrine and Covenants 93:21 says He’s the Firstborn, and John 1 says He made everything. We were there as God’s children."
   ]
  ]
 },
 {
  "date": "2027-01-24",
  "ch": "04",
  "home": "2 Nephi 31:4–13. Nephi tells you why Jesus got baptized.",
  "read": "Matthew 3; Mark 1; Luke 3",
  "title": "Prepare ye the way of the Lord",
  "f": "stop",
  "q": "Jesus never did anything wrong. So why did He get baptized?",
  "bring": "Nothing. Just the TV and this page on your phone.",
  "text": "On Sunday we’re talking about Jesus getting baptized. He never sinned, so why’d He do it? Nephi answers that one, and it’s really good.",
  "steps": [
   {
    "t": "quiz",
    "m": 4,
    "h": "Story quiz",
    "say": [
     "There are only five this week, because there’s so much history.",
     "The answers tell the story, so read those out loud too.",
     "Tell me more has extra on every question."
    ],
    "go": "You’ve done all five, or it’s been four minutes.",
    "qs": [
     [
      "John the Baptist lived way out in the desert. What did he eat?",
      [
       "Bread and fish",
       "Locusts and wild honey",
       "Figs and goat cheese"
      ],
      1,
      "And he wore camel hair with a leather belt. He was a little different, and people came from all over to hear him.",
      {
       "t": [
        "The Bible says Elijah was a hairy man with a leather belt too. So people who knew their scriptures might have looked at John and thought of Elijah."
       ],
       "s": [
        [
         "2 Kings 1:8",
         "https://www.churchofjesuschrist.org/study/scriptures/ot/2-kgs/1?lang=eng&id=p8#p8"
        ]
       ],
       "r": "matt/3:4-5"
      }
     ],
     [
      "Some soldiers asked John what they should do. What did he tell them?",
      [
       "Quit the army",
       "Get rid of your swords",
       "Be happy with your pay"
      ],
      2,
      "He told them not to hurt people or lie about them either. He didn’t tell them to quit. He told them to be good at the job they had.",
      {
       "t": [
        "He told the tax collectors the same kind of thing. Don’t take more than you’re supposed to.",
        "And he told everybody that if you’ve got two coats, give one away."
       ],
       "s": [
        [
         "S. Kent Brown, The Testimony of Luke, chapter 3, BYU Studies",
         "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-3-104"
        ]
       ],
       "r": "luke/3:10-14"
      }
     ],
     [
      "People started wondering if John was the Messiah. What did he say he wasn’t good enough to do?",
      [
       "Untie Jesus’s shoes",
       "Eat with Him",
       "Carry His scriptures"
      ],
      0,
      "Then he says somebody way bigger than him is coming, and He’ll baptize you with the Holy Ghost and with fire.",
      {
       "t": [
        "Joseph Smith said John was so great because God trusted him with so much. “Who ever led the Son of God into the waters of baptism?”"
       ],
       "s": [
        [
         "Joseph Smith, January 29, 1843, Joseph Smith Papers",
         "https://www.josephsmithpapers.org/paper-summary/discourse-29-january-1843-as-reported-by-willard-richards-b/1"
        ]
       ],
       "r": "luke/3:15-16"
      }
     ],
     [
      "The Doctrine and Covenants says an angel did something for John when he was eight days old. What was it?",
      [
       "Named him",
       "Healed him",
       "Ordained him"
      ],
      2,
      "So John didn’t just decide to start baptizing people. God gave him the authority to do it when he was a baby.",
      {
       "t": [
        "It also says he got baptized while he was still a kid."
       ],
       "s": [
        [
         "RoseAnn Benson and Robert J. Matthews, “John the Baptist: The Miracle and the Mission,” BYU Religious Studies Center",
         "https://rsc.byu.edu/vol-10-no-2-2009/john-baptist-miracle-mission"
        ]
       ],
       "r": "dc/84:27-28"
      }
     ],
     [
      "Joseph Smith said the devil can’t copy one of these. Which one did he say?",
      [
       "An angel",
       "The sign of the dove",
       "A voice from heaven"
      ],
      1,
      "He said God set that sign up before the world was made. So when John saw it come down on Jesus, he knew.",
      {
       "t": [
        "Nephi saw the dove too, in a vision, about 600 years before it happened."
       ],
       "s": [
        [
         "Guide to the Scriptures, “Dove, Sign of the”",
         "https://www.churchofjesuschrist.org/study/scriptures/gs/dove-sign-of-the?lang=eng"
        ],
        [
         "1 Nephi 11:27",
         "https://www.churchofjesuschrist.org/study/scriptures/bofm/1-ne/11?lang=eng&id=p27#p27"
        ]
       ],
       "r": "matt/3:16-17"
      }
     ]
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "The water, the river and the jail",
    "m": 5,
    "say": [
     "There are three short stories here. The baths, the river, and how John ends up in jail.",
     "The jail part happens later. Tell them that, and then we go back to the river for the story.",
     "If you’re running behind, skip Elijah and Naaman."
    ],
    "sc": [
     {
      "y": "They were already doing it",
      "x": "Before John ever showed up, Jewish people were already going all the way under the water. They had special baths for it. They’ve dug up about 40 of them right by the temple, and about 60 more in the houses close by.",
      "cam": [
       35.05,
       31.66,
       35.45,
       31.9
      ],
      "pin": [
       [
        "Jerusalem",
        "t"
       ],
       [
        "Bethlehem",
        "b"
       ],
       [
        "Jericho",
        "t"
       ]
      ],
      "bl": [
       [
        35.2342,
        31.7767,
        4,
        "",
        0,
        "c"
       ]
      ],
      "more": [
       "The bath is called a mikvah. You’d walk down the steps, go under, and walk back out clean.",
       "When Zacharias was working at the temple, he would’ve washed in one first."
      ],
      "ms": [
       [
        "“Miqvaot: Ritual Immersion Baths in Second Temple Jewish History,” BYU Studies",
        "https://byustudies.byu.edu/article/miqvaot-ritual-immersion-baths-in-second-temple-intertestamental-jewish-history"
       ],
       [
        "“Tamid: Zacharias and the Second Temple,” Lisle G. Brown, Interpreter, 2021",
        "https://scholarsarchive.byu.edu/interpreter/vol48/iss1/10"
       ]
      ],
      "s": [
       [
        "“Miqvaot: Ritual Immersion Baths in Second Temple Jewish History,” BYU Studies",
        "https://byustudies.byu.edu/article/miqvaot-ritual-immersion-baths-in-second-temple-intertestamental-jewish-history"
       ]
      ]
     },
     {
      "y": "What John changed",
      "x": "You did that one yourself, and you did it again whenever you needed to. John baptized people himself, out in the river, and he told them they had to repent first.",
      "cam": [
       34.9,
       31.45,
       35.95,
       32.1
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Jericho",
        "t"
       ],
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          35.4,
          31.83
         ],
         "Bethabara"
        ],
        "n": "The crowds",
        "c": 1,
        "f": 3
       }
      ],
      "r": "luke/3:3",
      "s": [
       [
        "S. Kent Brown, The Testimony of Luke, chapter 3, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-3-104"
       ],
       [
        "“Miqvaot: Ritual Immersion Baths in Second Temple Jewish History,” BYU Studies",
        "https://byustudies.byu.edu/article/miqvaot-ritual-immersion-baths-in-second-temple-intertestamental-jewish-history"
       ]
      ]
     },
     {
      "y": "Joshua",
      "x": "Now the river. This is about where Joshua brought Israel across into the promised land. The priests stepped in carrying the ark, and the water stopped, and everybody walked across on dry ground.",
      "cam": [
       34.9,
       31.45,
       35.95,
       32.1
      ],
      "pin": [
       [
        "Jericho",
        "l"
       ],
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ]
      ],
      "rt": [
       {
        "p": [
         [
          35.72,
          31.84
         ],
         "Bethabara",
         "Jericho"
        ],
        "n": "Joshua and Israel",
        "c": 2,
        "f": 3
       }
      ],
      "s": [
       [
        "Joshua 3:14–17",
        "https://www.churchofjesuschrist.org/study/scriptures/ot/josh/3?lang=eng&id=p14-p17#p14"
       ],
       [
        "“The Jordan River,” For the Strength of Youth, January 2023",
        "https://www.churchofjesuschrist.org/study/ftsoy/2023/01/16-the-jordan-river?lang=eng"
       ]
      ]
     },
     {
      "y": "Elijah",
      "x": "Elijah came here too. He rolled up his coat and hit the water with it, and the river split. He and Elisha walked across, and then God took Elijah up to heaven.",
      "cam": [
       34.9,
       31.45,
       35.95,
       32.1
      ],
      "pin": [
       [
        "Jericho",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jericho",
         [
          35.55,
          31.85
         ],
         [
          35.68,
          31.87
         ]
        ],
        "n": "Elijah and Elisha",
        "c": 3,
        "f": 3
       }
      ],
      "s": [
       [
        "2 Kings 2:4–11",
        "https://www.churchofjesuschrist.org/study/scriptures/ot/2-kgs/2?lang=eng&id=p4-p11#p4"
       ]
      ]
     },
     {
      "y": "Naaman",
      "x": "And there was Naaman. He ran the Syrian army, and he had leprosy. Elisha told him to go wash in the Jordan seven times. He got mad about it and almost went home. Then he did it, and he was healed.",
      "cam": [
       34.4,
       31.5,
       36.9,
       33.8
      ],
      "pin": [
       [
        "Damascus",
        "r"
       ],
       [
        "Samaria",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Damascus",
         [
          35.7,
          32.9
         ],
         "Samaria",
         [
          35.55,
          32.2
         ]
        ],
        "n": "Naaman",
        "c": 0,
        "f": 3
       }
      ],
      "s": [
       [
        "2 Kings 5:9–14",
        "https://www.churchofjesuschrist.org/study/scriptures/ot/2-kgs/5?lang=eng&id=p9-p14#p9"
       ]
      ]
     },
     {
      "y": "Herod’s son gets married",
      "x": "Now the jail. Last week Herod’s son Antipas got Galilee, and he got this land across the river too. He falls in love with Herodias. She was already married to his brother, and he marries her anyway.",
      "cam": [
       34.2,
       31.05,
       36.3,
       33.3
      ],
      "bl": [
       [
        35.35,
        32.8,
        24,
        "Antipas",
        1,
        "c"
       ],
       [
        35.72,
        31.85,
        24,
        "Antipas",
        1,
        "c"
       ]
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ]
      ],
      "more": [
       "She was his niece too. Her grandpa was Herod the Great.",
       "Antipas already had a wife, and her dad was a king. She found out and went home to him, and her dad went to war over it."
      ],
      "ms": [
       [
        "Josephus, Antiquities 18.5.1",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 18.5.1",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ]
     },
     {
      "y": "John tells him it’s wrong",
      "x": "John says it right to him. “It is not lawful for thee to have her.” So Herod locks him up, way out here in a fort by the Dead Sea.",
      "cam": [
       34.9,
       31.25,
       36.1,
       32.1
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ],
       [
        "Machaerus",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Bethabara",
         [
          35.66,
          31.72
         ],
         "Machaerus"
        ],
        "n": "John",
        "c": 0,
        "f": 3
       }
      ],
      "r": "matt/14:3-4",
      "more": [
       "Josephus says Herod was scared too. So many people were listening to John that he thought they might turn on him."
      ],
      "ms": [
       [
        "Josephus, Antiquities 18.5.2",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "S. Kent Brown, The Testimony of Luke, chapter 3, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-3-104"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Machaerus”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/machaerus?lang=eng"
       ],
       [
        "RoseAnn Benson and Robert J. Matthews, “John the Baptist: The Miracle and the Mission,” BYU Religious Studies Center",
        "https://rsc.byu.edu/vol-10-no-2-2009/john-baptist-miracle-mission"
       ]
      ]
     },
     {
      "y": "The birthday party",
      "x": "Herodias hated John. So at Herod’s birthday, her daughter dances, and Herod says she can have anything she wants. Her mom tells her to ask for John’s head. And he does it.",
      "cam": [
       35.3,
       31.35,
       35.95,
       31.85
      ],
      "pin": [
       [
        "Machaerus",
        "t"
       ]
      ],
      "bl": [
       [
        35.6241,
        31.5674,
        4,
        "",
        0,
        "c"
       ]
      ],
      "r": "matt/14:6-10",
      "more": [
       "Later on Herod’s army got wiped out. Josephus says some of the Jews thought God did that because of what he did to John.",
       "Then Herodias talked him into asking Caesar for more. Caesar sent them both off to Gaul, same as his brother from last week."
      ],
      "ms": [
       [
        "Josephus, Antiquities 18.5.2",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "S. Kent Brown, The Testimony of Luke, chapter 3, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-3-104"
       ]
      ],
      "s": [
       [
        "RoseAnn Benson and Robert J. Matthews, “John the Baptist: The Miracle and the Mission,” BYU Religious Studies Center",
        "https://rsc.byu.edu/vol-10-no-2-2009/john-baptist-miracle-mission"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "How far He came",
    "m": 1,
    "say": [
     "So back up. John isn’t in jail yet. He’s at the river, and here comes Jesus.",
     "If somebody asks, we don’t know the exact spot."
    ],
    "sc": [
     {
      "y": "Jesus walks to the river",
      "x": "Jesus comes all the way down from Galilee to find John. In Hebrew, Jesus and Joshua are the same name. And President Nelson pointed out that this is pretty much the lowest fresh water on the earth.",
      "cam": [
       34.3,
       31.45,
       36.3,
       33.0
      ],
      "pin": [
       [
        "Nazareth",
        "l"
       ],
       [
        "Jerusalem",
        "l"
       ],
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         [
          35.5,
          32.55
         ],
         [
          35.54,
          32.2
         ],
         "Bethabara"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Nazareth",
       "Bethabara"
      ],
      "r": "matt/3:13",
      "s": [
       [
        "“The Jordan River,” For the Strength of Youth, January 2023",
        "https://www.churchofjesuschrist.org/study/ftsoy/2023/01/16-the-jordan-river?lang=eng"
       ],
       [
        "President Russell M. Nelson, in “Symbols in the New Testament,” Ensign, January 2019",
        "https://www.churchofjesuschrist.org/study/ensign/2019/01/symbols-in-the-new-testament?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "stop",
    "m": 3,
    "h": "John tries to talk Him out of it",
    "ps": [
     {
      "h": "Jesus shows up",
      "x": "John’s out in the river baptizing people who came to repent. Jesus walks up and asks John to baptize Him too.",
      "r": "matt/3:13"
     },
     {
      "h": "John says no",
      "x": "John doesn’t want to do it. He tells Jesus it ought to be the other way around.",
      "v": "matt/3:14"
     },
     {
      "h": "Jesus says yes",
      "x": "Jesus tells him to go ahead and do it. He says it’s part of doing everything God asked them to do. So John does it.",
      "v": "matt/3:15"
     },
     {
      "h": "So why did He do it?",
      "ask": "Jesus never sinned. Why did He get baptized?",
      "n": "Nephi asked the same question. He said Jesus was showing His Father that He’d obey Him, and He was showing us the way in.",
      "r": "2-ne/31:6-9"
     }
    ],
    "say": [
     "Just tell it. There’s nothing to answer until the last screen.",
     "Let them really try on this one before you show Nephi’s answer.",
     "Then tap the verse and read 2 Nephi 31:7 and 9 together. Not many people know that’s in there."
    ],
    "hear": [
     "“To be an example.” That’s right, and Nephi has more.",
     "“Because God asked Him to.” That’s it.",
     "“To get His sins forgiven.” Be nice about it. Nephi says He was holy."
    ],
    "go": "A few people have tried, and you’ve read what Nephi said."
   },
   {
    "t": "watch",
    "m": 2,
    "h": "The Father talks",
    "who": "The Church of Jesus Christ of Latter-day Saints",
    "vid": "9_dr9njVzKM",
    "ref": "matt/3:16-17",
    "cl": "This is the Church’s Bible video. We’re starting right when John baptizes Him.",
    "say": [
     "It’s about 50 seconds.",
     "Leave it quiet for a few seconds after it stops.",
     "I got the times off the Church’s website. YouTube might be a few seconds different, so play it once before Sunday."
    ],
    "parts": [
     {
      "h": "The Father talks",
      "s": 117,
      "e": 166,
      "d": "When have you felt like Heavenly Father was happy with you?"
     }
    ],
    "hear": [
     "It could be something little. That’s great.",
     "If nobody talks, go first."
    ],
    "go": "One or two people have shared. If the video doesn’t work, read Matthew 3:16–17 and ask it anyway."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "Do you have to be baptized?",
    "o": "Catholics believe you need it to be saved, if you’ve heard about it and you can ask for it. They also say God can save people without it.",
    "os": [
     [
      "Catechism of the Catholic Church, 1257",
      "http://www.scborromeo.org/ccc/para/1257.htm"
     ]
    ],
    "p": "Presbyterians believe it’s a big sin to skip it, but you can still be saved without it.",
    "ps": [
     [
      "Westminster Confession of Faith, chapter 28, part 5 (Presbyterian)",
      "https://opc.org/wcf.html"
     ]
    ],
    "u": "Everybody needs it. And if somebody never got the chance, we get baptized for them in the temple.",
    "v": "john/3:5",
    "x": "Our baptism and confirmation is the gateway into His kingdom.",
    "who": "Elder Robert D. Hales",
    "tk": "“The Covenant of Baptism: To Be in the Kingdom and of the Kingdom,” October 2000",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2000/10/the-covenant-of-baptism-to-be-in-the-kingdom-and-of-the-kingdom?lang=eng",
    "ask": "Who in your family would you want to do this for?",
    "say": [
     "This one can be tender. Somebody in there probably lost a person who was never baptized.",
     "We’re not saying those people are lost. That’s why we have temples.",
     "The temple part is in Doctrine and Covenants 128."
    ],
    "hear": [
     "Somebody might tell you about a grandma or a dad. Let them.",
     "“What if they don’t want it?” They still get to choose."
    ],
    "go": "One or two people have said somebody."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "Who can baptize you?",
    "o": "For Catholics it’s a bishop, a priest or a deacon. In an emergency anybody can do it, even somebody who was never baptized.",
    "os": [
     [
      "Catechism of the Catholic Church, 1256",
      "http://www.scborromeo.org/ccc/para/1256.htm"
     ]
    ],
    "p": "For Presbyterians it has to be a minister who’s been called to do it.",
    "ps": [
     [
      "Westminster Confession of Faith, chapter 28, part 2 (Presbyterian)",
      "https://opc.org/wcf.html"
     ]
    ],
    "u": "It has to be somebody with the priesthood from God. John had it. In 1829 he came back and gave it to Joseph Smith and Oliver Cowdery.",
    "v": "dc/13:1",
    "x": "…his name was John, the same that is called John the Baptist in the New Testament",
    "who": "Joseph Smith",
    "tk": "Joseph Smith—History 1:72",
    "url": "https://www.churchofjesuschrist.org/study/scriptures/pgp/js-h/1?lang=eng&id=p68-p72#p68",
    "ask": "Who baptized you, and what do you remember about it?",
    "say": [
     "This is the same John. The guy who baptized Jesus is the one who brought it back.",
     "That was May 15, 1829.",
     "If somebody in class hasn’t been baptized, ask about one they’ve been to."
    ],
    "hear": [
     "“My dad.” “The missionaries.” Ask what they remember.",
     "If somebody got baptized in another church, ask about that too. It mattered to them."
    ],
    "go": "Two or three people have shared."
   },
   {
    "t": "diff",
    "m": 2,
    "h": "Who was there that day?",
    "o": "Catholics believe the Father, the Son and the Holy Ghost are one God in three persons, and they’re all the same substance.",
    "os": [
     [
      "Catechism of the Catholic Church, 253",
      "http://www.scborromeo.org/ccc/para/253.htm"
     ],
     [
      "Catechism of the Catholic Church, 254",
      "http://www.scborromeo.org/ccc/para/254.htm"
     ]
    ],
    "p": "Presbyterians say it almost the same way. Three persons, “of one substance, power, and eternity.”",
    "ps": [
     [
      "Westminster Confession of Faith, chapter 2, part 3 (Presbyterian)",
      "https://opc.org/wcf.html"
     ]
    ],
    "u": "They’re three separate people who want the same thing. Jesus is in the water, the Holy Ghost comes down, and the Father talks from heaven.",
    "v": "matt/3:16-17",
    "x": "The Father has a body of flesh and bones as tangible as man’s",
    "who": "Joseph Smith",
    "tk": "Doctrine and Covenants 130:22",
    "url": "https://www.churchofjesuschrist.org/study/scriptures/dc-testament/dc/130?lang=eng&id=p22#p22",
    "ask": "When you pray, how does it help to know who you’re talking to?",
    "say": [
     "Be fair about this one. They don’t believe it’s one person with three names. They believe it’s three persons and one God.",
     "The difference is that we believe they’re three separate beings, and the Father and Jesus both have bodies."
    ],
    "hear": [
     "“He’s my real Father.”",
     "“He looks like us.”",
     "“So who do I pray to?” The Father, in the name of Jesus Christ."
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "diff",
    "m": 0,
    "h": "Should you baptize a baby?",
    "o": "Catholics baptize babies soon after they’re born. They believe we’re born with original sin, and baptism frees you from it.",
    "os": [
     [
      "Catechism of the Catholic Church, 1250",
      "http://www.scborromeo.org/ccc/para/1250.htm"
     ]
    ],
    "p": "Presbyterians baptize babies if the mom or dad believes. Baptists don’t. They wait until you believe it yourself.",
    "ps": [
     [
      "Westminster Confession of Faith, chapter 28, part 4 (Presbyterian)",
      "https://opc.org/wcf.html"
     ],
     [
      "The Baptist Faith and Message, article 7 (Baptist)",
      "https://mbcpathway.com/?p=44815"
     ]
    ],
    "u": "Little kids can’t sin, so they don’t need it yet. Jesus already took care of them. We wait until they’re eight.",
    "v": "moro/8:11-12",
    "x": "…their children shall be baptized for the remission of their sins when eight years old",
    "who": "The Lord, to Joseph Smith in 1831",
    "tk": "Doctrine and Covenants 68:27",
    "url": "https://www.churchofjesuschrist.org/study/scriptures/dc-testament/dc/68?lang=eng&id=p25-p28#p25",
    "ask": "What does it tell you about God, that little kids are already okay with Him?",
    "say": [
     "You can trade this one for any of the other three. They’re all about two minutes.",
     "Be really careful here. Somebody in the room may have lost a baby, and Moroni 8 is good news for them.",
     "Parents who baptize a baby love that baby. Don’t pick on them."
    ],
    "hear": [
     "“He’s fair.”",
     "“I don’t have to worry about them.”"
    ],
    "go": "A couple of people have answered."
   },
   {
    "t": "verse",
    "m": 1,
    "h": "What Jesus said about it",
    "v": "2-ne/31:12",
    "ask": "What’s something you’ve seen Jesus do that you’re trying to do too?",
    "say": [
     "Nephi heard Jesus say this himself.",
     "Read it slow. “Follow me, and do the things which ye have seen me do.”"
    ],
    "hear": [
     "“Be patient with people.”",
     "“Do what God asks, even when I don’t see why.” That’s what He did at the river."
    ],
    "go": "One or two people have answered. Then say in your own words what being baptized means to you."
   },
   {
    "t": "close",
    "m": 1,
    "h": "Tell a friend",
    "inv": "A friend says, “I got baptized when I was a baby. Why would I do it again?” Tell them what you’d say.",
    "v": "a-of-f/1:5",
    "say": [
     "Have somebody answer it out loud.",
     "Nobody’s saying the first one didn’t matter to their family. We’re talking about who has the authority to do it.",
     "Tell them what we’re reading next week."
    ],
    "hear": [
     "“I’d want it done the way Jesus did it.”",
     "“I’d just invite them to come see one.” That’s what Philip would do."
    ],
    "go": "They know what we’re reading next week.",
    "do": "This week: tell one person about the day you got baptized. Find a picture if you’ve got one."
   }
  ],
  "aims": [
   "Jesus got baptized to do what His Father asked, and to show us the way in.",
   "The Jordan River had a big history before Jesus ever walked up to it.",
   "You can say what we believe about baptism and be kind about what somebody else believes.",
   "Tell one person this week about the day you got baptized."
  ],
  "theme": "When you get baptized, you’re following Jesus into the water and promising to keep following Him.",
  "more": [
   [
    "Elder Robert D. Hales, “The Covenant of Baptism,” October 2000",
    "https://www.churchofjesuschrist.org/study/general-conference/2000/10/the-covenant-of-baptism-to-be-in-the-kingdom-and-of-the-kingdom?lang=eng"
   ],
   [
    "RoseAnn Benson and Robert J. Matthews, “John the Baptist: The Miracle and the Mission,” BYU Religious Studies Center",
    "https://rsc.byu.edu/vol-10-no-2-2009/john-baptist-miracle-mission"
   ],
   [
    "“Miqvaot: Ritual Immersion Baths in Second Temple Jewish History,” BYU Studies",
    "https://byustudies.byu.edu/article/miqvaot-ritual-immersion-baths-in-second-temple-intertestamental-jewish-history"
   ],
   [
    "S. Kent Brown, The Testimony of Luke, chapter 3, BYU Studies",
    "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-3-104"
   ],
   [
    "President Russell M. Nelson, in “Symbols in the New Testament,” Ensign, January 2019",
    "https://www.churchofjesuschrist.org/study/ensign/2019/01/symbols-in-the-new-testament?lang=eng"
   ],
   [
    "The Baptism of Jesus, the Church’s Bible video",
    "https://www.churchofjesuschrist.org/media/video/2011-10-0024-the-baptism-of-jesus?lang=eng"
   ]
  ],
  "asks": [
   [
    "Did Jesus need to be forgiven of something?",
    "No. 2 Nephi 31:7 says He was holy. He did it to obey His Father and to show us how."
   ],
   [
    "Was it a real dove?",
    "Joseph Smith said the Holy Ghost is a person and doesn’t turn into a dove. The dove was the sign, so John would know."
   ],
   [
    "Moroni 8 sounds really hard on people who baptize babies. Is that fair?",
    "It is hard. Mormon’s mad at the idea that God would turn a baby away. A mom and dad who baptize their baby love that baby. So say what we believe, and leave the parents out of it."
   ],
   [
    "What about people who never got the chance?",
    "That’s what baptisms in the temple are for. Paul brings it up in 1 Corinthians 15:29, and Doctrine and Covenants 128 explains it. They still get to choose."
   ]
  ]
 },
 {
  "date": "2027-01-31",
  "ch": "05",
  "home": "Fasting “to be with God,” and what Simon left on the beach in Luke 5:11.",
  "read": "Matthew 4; Luke 4–5",
  "title": "The Spirit of the Lord is upon me",
  "f": "locks",
  "q": "What does Jesus say when somebody questions who He is?",
  "clip": [
   "Jesus Declares He Is the Messiah",
   "3:24"
  ],
  "bring": "Have everybody get out their phone or their scriptures.",
  "text": "Matthew 4 and Luke 4 this week. We’re going to look at what Jesus says when Satan tempts Him.",
  "steps": [
   {
    "t": "verse",
    "m": 2,
    "h": "What He had just been told",
    "v": "luke/3:22",
    "ask": "He goes from this to forty days in the wilderness. What do you think gets attacked first?",
    "say": [
     "Don’t answer this one yet.",
     "They’re about to find it in the first lock."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "The brand new city",
    "m": 1,
    "say": [
     "This is just so they know Herod’s son is right there the whole time."
    ],
    "sc": [
     {
      "y": "Down the shore",
      "x": "Herod’s son Antipas built himself a new capital right on the same lake where Jesus is teaching. He named it Tiberias, after the emperor in Rome. So the guy who later kills John the Baptist lives right down the shore.",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Capernaum",
        "t"
       ],
       [
        "Tiberias",
        "l"
       ],
       [
        "Nazareth",
        "b"
       ]
      ],
      "s": [
       [
        "Josephus, Antiquities 18.2.3",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where He goes next",
    "m": 1,
    "say": [
     "This is all of Luke 4 on one map.",
     "We don’t know exactly where in the wilderness it was."
    ],
    "sc": [
     {
      "y": "Right after He’s baptized",
      "x": "He goes from the river out into the wilderness for forty days. Luke doesn’t say exactly where. Then He goes home to Nazareth and stands up to read in the synagogue where He grew up.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Bethabara",
        "r",
        "Bethabara, about here"
       ],
       [
        "Jerusalem",
        "l"
       ],
       [
        "Nazareth",
        "l"
       ]
      ],
      "bl": [
       [
        35.36,
        31.72,
        13,
        "Somewhere out here",
        2,
        "b"
       ]
      ],
      "rt": [
       {
        "p": [
         "Bethabara",
         [
          35.38,
          31.74
         ]
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       },
       {
        "p": [
         [
          35.38,
          31.74
         ],
         "Nazareth"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "r": "luke/4:14-16"
     },
     {
      "y": "Capernaum",
      "x": "The people He grew up with try to throw Him off a cliff. So He goes to Capernaum, by the lake. Matthew says He lived there after that, so a lot of what we read this year happens right around here.",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Nazareth",
        "b"
       ],
       [
        "Capernaum",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         "Capernaum"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Nazareth",
       "Capernaum"
      ],
      "r": "luke/4:28-31"
     }
    ]
   },
   {
    "t": "locks",
    "m": 6,
    "h": "Four locks",
    "locks": [
     {
      "c": "The devil offers bread first, but bread isn’t really what he’s after. Find the two-letter word he uses to start the attack.",
      "r": "luke/4:3",
      "a": [
       "if"
      ],
      "o": "“If thou be the Son of God.” The Father had just told Him He was. The temptation is to prove it."
     },
     {
      "c": "Three temptations and three answers. Find the three words Jesus uses in every one of them.",
      "r": "matt/4:3-10",
      "a": [
       "it is written"
      ],
      "o": "He quotes scripture every time, all three from Deuteronomy. He doesn’t debate."
     },
     {
      "c": "He goes home to Nazareth, reads Isaiah, closes the book and sits down. According to Him, when is that prophecy fulfilled? Two words.",
      "r": "luke/4:16-21",
      "a": [
       "this day"
      ],
      "o": "“This day is this scripture fulfilled in your ears.” By verse 29 they’re trying to throw Him off a cliff."
     },
     {
      "c": "Simon fished all night and caught nothing. Then a carpenter tells him how to fish. Find the one word that turns the story.",
      "r": "luke/5:4-7",
      "a": [
       "nevertheless"
      ],
      "o": "“Nevertheless at thy word I will let down the net.” He thought it was pointless and did it anyway."
     }
    ],
    "say": [
     "Do these together as a class and let people call out answers.",
     "Whoever gets it can tell everybody why they think it matters.",
     "If you’ve been stuck on one for a couple of minutes, just open it and keep going."
    ]
   },
   {
    "t": "talk",
    "m": 3,
    "h": "If. It is written. This day. Nevertheless.",
    "ask": "Where does the \"if\" show up for you?",
    "more": [
     "What do you have memorized for when it does?",
     "What have you done only because the Lord said to, and you were tired?"
    ],
    "say": [
     "[President McKay](https://www.churchofjesuschrist.org/study/manual/teachings-david-o-mckay/chapter-9?lang=eng) said every temptation comes in one of three forms: appetite, pride, and wanting money or power.",
     "You could ask which one is hardest at their age, but nobody has to answer that out loud."
    ],
    "pic": [
     "isaiah.jpg",
     "Hebrew writing on an old scroll",
     "This is Isaiah, copied before Jesus was born. He read from a scroll of Isaiah in Nazareth. This part is chapter 53.",
     "Great Isaiah Scroll, photo by Ardon Bar Hama. Public domain",
     "https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll_Ch53.jpg"
    ]
   },
   {
    "t": "diff",
    "m": 4,
    "say": [
     "God had just told Moses “thou art my son,” and then Satan showed up and called him “son of man.”",
     "He does the same thing to Jesus. He goes after who they are first."
    ],
    "h": "Does Satan go after who you are?",
    "o": "Satan says “If thou be the Son of God,” and Jesus answers with scripture. It’s in Matthew 4 and Luke 4.",
    "ol": "What the Bible tells us",
    "os": [],
    "u": "We also know Satan tried it on Moses. God had just told Moses he was His son, and then Satan called him “son of man.”",
    "v": "moses/1:12-14",
    "x": "you are literally spirit children of God",
    "who": "President Russell M. Nelson",
    "tk": "“Choices for Eternity,” May 2022",
    "url": "https://www.churchofjesuschrist.org/study/broadcasts/worldwide-devotional-for-young-adults/2022/05/12nelson?lang=eng",
    "ask": "When do you forget who you are?"
   },
   {
    "t": "quiz",
    "m": 4,
    "h": "January in five questions",
    "qs": [
     [
      "Who in Luke 1 has to ask for something to write on?",
      [
       "Joseph",
       "Zacharias",
       "Elisabeth"
      ],
      1,
      "He still couldn’t talk, so he wrote it down: “His name is John.”"
     ],
     [
      "Where does Matthew say the wise men found Jesus?",
      [
       "In a stable in Bethlehem",
       "In a house",
       "In the temple at Jerusalem"
      ],
      1,
      "“When they were come into the house.”"
     ],
     [
      "What did Philip say when Nathanael insulted Nazareth?",
      [
       "Come and see",
       "Thou shalt see greater things",
       "Behold the Lamb of God"
      ],
      0,
      "He didn’t argue about it. He just invited him."
     ],
     [
      "What did John tell the soldiers to be content with?",
      [
       "Their rations",
       "Their captains",
       "Their wages"
      ],
      2,
      "He didn’t tell them to quit. He told them how to do the job."
     ],
     [
      "How long had Simon been fishing when Jesus told him to try again?",
      [
       "Three days",
       "All night",
       "Since morning"
      ],
      1,
      "“We have toiled all the night, and have taken nothing.”"
     ]
    ],
    "say": [
     "This goes back over everything from January.",
     "Just have people call out answers."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Memorize one verse you can think of when you’re tempted.",
    "v": "luke/4:4",
    "say": [
     "Give them a minute to actually pick one.",
     "Luke 4:4 works if they can’t think of any."
    ]
   }
  ]
 },
 {
  "date": "2027-02-07",
  "ch": "06",
  "home": "Cana and the temple in John 2, and worship “in spirit and in truth” in John 4:20–24.",
  "read": "John 2–4",
  "title": "Ye must be born again",
  "f": "seat",
  "q": "What did Jesus say to Nicodemus, and what did He say to the woman at the well?",
  "clip": [
   "Jesus Teaches a Samaritan Woman",
   "4:10"
  ],
  "bring": "Two chairs in front. Text two volunteers by Friday: Nicodemus reads John 3:1–21, the woman at the well reads John 4:5–30.",
  "text": "John 3 and 4 on Sunday. Two people talk to Jesus, and it goes really differently.",
  "steps": [
   {
    "t": "poll",
    "m": 2,
    "h": "You get one private hour with the Savior. When?",
    "opts": [
     "Middle of the night, so nobody sees",
     "Broad daylight",
     "I’d keep rescheduling"
    ],
    "say": [
     "In John 3 a guy comes at night so nobody sees him.",
     "In John 4 a woman runs into Jesus at a well and has no idea who He is."
    ],
    "pic": [
     "well.jpg",
     "A stone well with a rope and a bucket inside a church",
     "This is Jacob’s Well today. There’s a church built over it.",
     "Photo by Granke, CC0",
     "https://commons.wikimedia.org/wiki/File:Jacob%27s_well.jpg"
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "Why didn’t they like each other?",
    "m": 1,
    "say": [
     "Do this one first so the woman at the well makes sense."
    ],
    "sc": [
     {
      "y": "Three areas",
      "x": "Galilee is up north, Judea is down south, and Samaria is in the middle. The Samaritans were part Israelite and part other nations. They wanted to help rebuild the temple in Jerusalem and got told no, so they built their own.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "bl": [
       [
        35.35,
        32.8,
        24,
        "Galilee",
        1,
        "c"
       ],
       [
        35.2,
        32.25,
        24,
        "Samaria",
        2,
        "c"
       ],
       [
        35.05,
        31.6,
        30,
        "Judea",
        0,
        "c"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Samaritans”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/samaritans?lang=eng"
       ]
      ]
     },
     {
      "y": "135 to 104 BC",
      "x": "Their temple was on Mount Gerizim. Then the Jewish high priest, John Hyrcanus, took over the area and destroyed it. He was one of the Maccabees. So that’s where the bad feelings come from.",
      "cam": [
       34.7,
       31.6,
       35.8,
       32.45
      ],
      "pin": [
       [
        "Mount Gerizim",
        "l"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Mount Gerizim"
        ],
        "n": "John Hyrcanus",
        "c": 3,
        "f": 3
       }
      ],
      "s": [
       [
        "Bible Dictionary, “Maccabees”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/maccabees?lang=eng"
       ],
       [
        "Josephus, Antiquities 13.9.1",
        "https://penelope.uchicago.edu/josephus/ant-13.html"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "The well and the mountain",
    "m": 1,
    "say": [
     "Most of the point is how close the mountain is."
    ],
    "sc": [
     {
      "y": "Jesus stops at the well",
      "x": "Jesus goes right through there and stops at the well by Sychar. So when she says “our fathers worshipped in this mountain,” she’s talking about Gerizim, and it’s only a mile or two away.",
      "cam": [
       34.7,
       31.6,
       35.8,
       32.45
      ],
      "pin": [
       [
        "Sychar",
        "r"
       ],
       [
        "Mount Gerizim",
        "l"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Sychar"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Mount Gerizim",
       "Sychar"
      ],
      "r": "john/4:20-21",
      "nt": 1
     }
    ]
   },
   {
    "t": "seat",
    "m": 7,
    "h": "Hot seat",
    "seats": [
     {
      "n": "Nicodemus",
      "r": "john/3:1-12",
      "qs": [
       "Why did you come at night?",
       "You’re the teacher. What didn’t you understand?",
       "What did you think He meant by born again?",
       "Did you believe Him when you left?"
      ]
     },
     {
      "n": "The woman at the well",
      "r": "john/4:6-29",
      "qs": [
       "Why were you there at noon?",
       "What was strange about Him talking to you?",
       "When did you figure out He wasn’t just thirsty?",
       "Why did you leave your waterpot?"
      ]
     }
    ],
    "say": [
     "The one rule is that if it isn’t in the verses, they have to say “it doesn’t say.”",
     "About five minutes each.",
     "If somebody gets stuck, let the class help them find the verse.",
     "And if anybody asks what happened to Nicodemus, he comes back in John 7 and John 19."
    ]
   },
   {
    "t": "compare",
    "m": 2,
    "h": "Side by side",
    "cols": [
     "Nicodemus",
     "The woman at the well"
    ],
    "rows": [
     [
      "When",
      "Night",
      "About the sixth hour, which is noon"
     ],
     [
      "Standing",
      "A ruler of the Jews",
      "A Samaritan, five husbands back"
     ],
     [
      "Name",
      "We know it",
      "Nobody wrote it down"
     ],
     [
      "Who went to whom",
      "He came to Jesus",
      "Jesus was already sitting there"
     ],
     [
      "Afterward",
      "“How can these things be?”",
      "Went and told the men of the city"
     ]
    ],
    "ask": "Which one are you more like right now?",
    "say": [
     "In verse 26 He just comes out and tells her He’s the Messiah.",
     "As far as we can tell from John, she’s the first person He said it to that plainly."
    ]
   },
   {
    "t": "watch",
    "m": 4,
    "h": "Lessons at the Well",
    "who": "Sister Susan H. Porter, April 2022",
    "vid": "mABxMmvt-AU",
    "parts": [
     {
      "h": "A picture in the mail",
      "s": 37,
      "e": 104,
      "a": "What had just happened to her when she saw the picture?",
      "d": "Has something ordinary ever told you what to do next?"
     },
     {
      "h": "The woman at the well",
      "s": 185,
      "e": 236,
      "a": "What does she say this woman’s past didn’t get to decide?",
      "d": "Is there something about yourself you think can’t change?"
     }
    ],
    "say": [
     "It’s about two minutes of video total.",
     "If you only have time for one, play the second one, because it’s the one about the woman at the well."
    ]
   },
   {
    "t": "diff",
    "m": 4,
    "say": [
     "Alma the Younger did have it happen all at once, so don’t tell people that isn’t real.",
     "It’s a good question when somebody asks it. Have a couple people practice answering out loud."
    ],
    "h": "Is being born again one moment?",
    "o": "Southern Baptists teach that being born again happens when you repent and put your faith in Jesus.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Baptist Faith and Message (Southern Baptist)",
      "https://bfm.sbc.net/bfm2000/"
     ]
    ],
    "u": "It usually takes a while, and it comes with baptism and the gift of the Holy Ghost. For Alma it happened fast, but for most of us it doesn’t.",
    "v": "mosiah/27:25-26",
    "x": "typically does not occur quickly or all at once",
    "who": "Elder David A. Bednar",
    "tk": "“Ye Must Be Born Again,” April 2007",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2007/04/ye-must-be-born-again?lang=eng",
    "ask": "If a friend asks whether you’ve been born again, what do you say?",
    "vid": "rw7pWdnNiTE",
    "s": 482,
    "e": 512
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "If you could ask Jesus one question in private, what would it be? Go ask Him.",
    "v": "john/3:16-17",
    "say": [
     "This one’s just for them.",
     "Nobody has to share."
    ]
   }
  ]
 },
 {
  "date": "2027-02-14",
  "ch": "07",
  "home": "Salt and light in Matthew 5:13–16, and Luke’s version in Luke 6.",
  "read": "Matthew 5; Luke 6",
  "title": "Blessed are ye",
  "f": "draft",
  "q": "What does Jesus mean by blessed?",
  "clip": [
   "Sermon on the Mount: The Beatitudes",
   "2:12"
  ],
  "bring": "Nothing.",
  "text": "Happy Valentine’s Day. We’re doing the Beatitudes on Sunday, so think about which one is your favorite.",
  "steps": [
   {
    "t": "talk",
    "m": 2,
    "h": "“I am so blessed.”",
    "ask": "When somebody posts that, what’s usually in the picture?",
    "more": [],
    "say": [
     "It’s usually a beach or a new truck.",
     "On Valentine’s Day it’s probably a ring.",
     "Then read them what Jesus says being blessed looks like."
    ],
    "pic": [
     "galilee.jpg",
     "Yellow flowers on a hill above the Sea of Galilee",
     "This is the view from the Mount of Beatitudes, the traditional place for this sermon.",
     "Photo by Obendorf, CC0",
     "https://commons.wikimedia.org/wiki/File:View_of_the_Sea_of_Galilee_from_the_Mount_of_the_Beatitudes.jpg"
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "What’s the Decapolis?",
    "m": 1,
    "say": [
     "It’s one of the places in Matthew 4:25."
    ],
    "sc": [
     {
      "y": "Ten cities",
      "x": "That’s what Decapolis means. The people there were a mix of Greeks, Syrians, Arabs and Jews, and mostly Greeks. So it’s not only Jewish people sitting there listening.",
      "cam": [
       34.9,
       32.1,
       36.4,
       33.1
      ],
      "pin": [
       [
        "Capernaum",
        "l"
       ],
       [
        "Gadara",
        "r"
       ],
       [
        "Gerasa",
        "r"
       ]
      ],
      "bl": [
       [
        35.95,
        32.5,
        38,
        "Decapolis",
        2,
        "t"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Decapolis”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/decapolis?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Who’s in the crowd?",
    "m": 1,
    "say": [
     "Matthew tells you where all these people came from right before the sermon starts.",
     "Matthew says He went up into a mountain, but he doesn’t say which one."
    ],
    "sc": [
     {
      "y": "They came from all over",
      "x": "He’s been healing people in Galilee and word gets out. They came from Galilee, the Decapolis, Jerusalem, Judea and across the Jordan. Those are the people He says “blessed are ye” to, and a lot of them came because they were sick.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Capernaum",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Capernaum"
        ],
        "n": "Jerusalem",
        "c": 0,
        "f": 2
       },
       {
        "p": [
         [
          35.08,
          31.62
         ],
         "Capernaum"
        ],
        "n": "Judea",
        "c": 3,
        "f": 2
       },
       {
        "p": [
         "Decapolis",
         "Capernaum"
        ],
        "n": "Decapolis",
        "c": 2,
        "f": 2
       },
       {
        "p": [
         [
          35.75,
          31.95
         ],
         "Capernaum"
        ],
        "n": "Across the Jordan",
        "c": 1,
        "f": 2
       }
      ],
      "mi": [
       "Jerusalem",
       "Capernaum"
      ],
      "r": "matt/4:23-25"
     }
    ]
   },
   {
    "t": "rank",
    "m": 6,
    "h": "The Beatitudes draft",
    "items": [
     [
      "Poor in spirit",
      "theirs is the kingdom of heaven",
      "matt/5:3"
     ],
     [
      "They that mourn",
      "they shall be comforted",
      "matt/5:4"
     ],
     [
      "The meek",
      "they shall inherit the earth",
      "matt/5:5"
     ],
     [
      "Hunger and thirst after righteousness",
      "they shall be filled",
      "matt/5:6"
     ],
     [
      "The merciful",
      "they shall obtain mercy",
      "matt/5:7"
     ],
     [
      "The pure in heart",
      "they shall see God",
      "matt/5:8"
     ],
     [
      "The peacemakers",
      "they shall be called the children of God",
      "matt/5:9"
     ],
     [
      "Persecuted for righteousness",
      "theirs is the kingdom of heaven",
      "matt/5:10"
     ]
    ],
    "say": [
     "Go around the room and have people pick the one they’d most want, and say why in a sentence.",
     "Once it’s picked, it’s gone.",
     "When you get to the end, ask why nobody wanted the last ones, because that usually turns into a good discussion."
    ]
   },
   {
    "t": "cards",
    "m": 3,
    "h": "The old law and the new one",
    "cards": [
     [
      "Don’t kill",
      "He goes after the anger instead.",
      "matt/5:21-22"
     ],
     [
      "Don’t commit adultery",
      "He goes after the look.",
      "matt/5:27-28"
     ],
     [
      "Eye for an eye",
      "“Turn to him the other also.”",
      "matt/5:38-39"
     ],
     [
      "Love your neighbor, hate your enemy",
      "“Love your enemies, bless them that curse you.”",
      "matt/5:43-44"
     ]
    ],
    "say": [
     "Ask what’s different between the two sides.",
     "The old law was about what you did.",
     "Jesus is talking about what’s going on inside.",
     "Then ask which one is easiest to make excuses for."
    ]
   },
   {
    "t": "watch",
    "m": 5,
    "h": "Be ye therefore perfect",
    "who": "President Jeffrey R. Holland, October 2017",
    "vid": "A4LiYbntP_g",
    "parts": [
     {
      "h": "I’m just not good enough",
      "s": 116,
      "e": 171,
      "a": "Who does he say he hears this from?",
      "d": "Where do you hear it? Is it coming from God, from people, or from you?"
     },
     {
      "h": "A billion dollars",
      "s": 481,
      "e": 567,
      "a": "How big does he say the debt is in today’s money?",
      "d": "So who do you need to forgive?"
     },
     {
      "h": "Hypocrites or human",
      "s": 843,
      "e": 864,
      "a": "What’s the difference, according to him?",
      "d": "What would you say to a friend who quit because they couldn’t keep up?"
     }
    ],
    "say": [
     "It’s about two and a half minutes of video.",
     "The title of his talk adds a word to the verse, “eventually.”",
     "Let them hear the first clip before you tell them that."
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "Read Matthew 5:48 again first, then read the 3 Nephi verse and see if they catch what’s different."
    ],
    "h": "Why did Jesus change “be ye therefore perfect”?",
    "o": "The Bible has it once, in Matthew. Jesus says to be perfect like our Father in Heaven.",
    "ol": "What the Bible tells us",
    "os": [],
    "u": "He gave the same sermon in the Americas after He was resurrected, and this time He included Himself.",
    "v": "3-ne/12:48",
    "x": "This time He listed Himself along with His Father as a perfected personage.",
    "who": "Elder Russell M. Nelson",
    "tk": "“Perfection Pending,” October 1995",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/1995/10/perfection-pending?lang=eng",
    "ask": "How do you feel about it if “perfect” is something that gets finished later?",
    "vid": "g2pGrRaI6iE",
    "s": 490,
    "e": 522
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Pray for somebody you don’t like, by name, every day this week.",
    "v": "matt/5:44-45",
    "say": [
     "Tell them it doesn’t have to be a big enemy.",
     "It can just be somebody who bugs them."
    ]
   }
  ]
 },
 {
  "date": "2027-02-21",
  "ch": "08",
  "home": "The whole Lord’s Prayer, and knowing prophets by their fruits in Matthew 7:15–20.",
  "read": "Matthew 6–7",
  "title": "He taught them as one having authority",
  "f": "shrink",
  "q": "If you had to pick one word for the whole sermon, what would it be?",
  "clip": [
   "Sermon on the Mount: The Lord’s Prayer",
   "2:19"
  ],
  "bring": "Nothing. You can do it all on the TV.",
  "text": "Matthew 6 and 7 on Sunday. If you had to pick one word for what Jesus is teaching there, what would it be?",
  "steps": [
   {
    "t": "talk",
    "m": 2,
    "h": "Finish the line",
    "ask": "“Consider the lilies of the …”",
    "more": [
     "“Judge not, that ye be not …”",
     "“Seek ye first the kingdom of …”"
    ],
    "say": [
     "They’ll probably get all three.",
     "Everybody can quote this sermon, so today we’re going to look at what it means."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "Who were the scribes?",
    "m": 1,
    "say": [
     "The last verse says He taught “as one having authority, and not as the scribes,” so they need to know who the scribes were."
    ],
    "sc": [
     {
      "y": "The scribes",
      "x": "They were the teachers of the law. They memorized what the wise men before them had said, and they taught that. They never taught on their own authority. And then Jesus gets up and says, “But I say unto you.”",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ]
      ],
      "r": "matt/7:28-29",
      "s": [
       [
        "Bible Dictionary, “Scribe”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/scribe?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where He is",
    "m": 1,
    "say": [
     "Quick one."
    ],
    "sc": [
     {
      "y": "Up here, not down there",
      "x": "The temple and the top religious court are in Jerusalem. Jesus is way up in Galilee, by the lake.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ],
       [
        "Capernaum",
        "r"
       ]
      ],
      "mi": [
       "Jerusalem",
       "Capernaum"
      ],
      "s": [
       [
        "Bible Dictionary, “Scribe”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/scribe?lang=eng"
       ]
      ],
      "nt": 1
     }
    ]
   },
   {
    "t": "shrink",
    "m": 6,
    "h": "Twelve words, then six, then one",
    "teams": [
     [
      "Giving",
      "matt/6:1-4"
     ],
     [
      "Treasure",
      "matt/6:19-21"
     ],
     [
      "Worry",
      "matt/6:31-34"
     ],
     [
      "Judging",
      "matt/7:1-5"
     ],
     [
      "Asking",
      "matt/7:7-11"
     ],
     [
      "Building",
      "matt/7:24-27"
     ]
    ],
    "say": [
     "Do these together on the TV.",
     "Get it down to twelve words, then six, then one.",
     "They’ll argue about the last word, and that’s the good part, so let them.",
     "Do as many as you have time for.",
     "At the end, ask what kind of person all of those words describe."
    ]
   },
   {
    "t": "cards",
    "m": 4,
    "h": "More light: what Joseph Smith changed",
    "cards": [
     [
      "“Lead us not into temptation”",
      "JST: “Suffer us not to be led into temptation.” God isn’t the one doing the leading.",
      "matt/6:13"
     ],
     [
      "“Judge not, that ye be not judged”",
      "JST: “Judge not unrighteously … but judge righteous judgment.”",
      "matt/7:1"
     ],
     [
      "“I never knew you”",
      "JST: “Ye never knew me.” The door wasn’t locked from His side.",
      "matt/7:23"
     ]
    ],
    "say": [
     "Show them the King James verse first and ask if anything about it bothers them.",
     "Then show what Joseph Smith changed.",
     "Spend the most time on the third one, because it changes who walked away from who.",
     "The Standard of Truth podcast did an episode on this, season 3 episode 9, if somebody wants more."
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "This is why Joseph Smith could change those verses in Matthew.",
     "Our Christian friends say this because they love the Bible, and Elder Holland says that in his talk too."
    ],
    "h": "Is God done talking?",
    "o": "The Westminster Confession says the old ways God used to reveal His will have stopped, and that’s why we need the Bible.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Westminster Confession, chapter 1 (Presbyterian)",
      "https://www.opc.org/wcf.html"
     ]
    ],
    "u": "He still talks to prophets. That’s how Joseph Smith could work through Matthew and make changes to it.",
    "v": "matt/7:7-8",
    "x": "God continues to speak His word and reveal His truth",
    "who": "Elder Jeffrey R. Holland",
    "tk": "“My Words Never Cease,” April 2008",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2008/04/my-words-never-cease?lang=eng",
    "ask": "What would you want to ask God if you knew He’d answer?",
    "vid": "CYshy3r_krg",
    "s": 127,
    "e": 160
   },
   {
    "t": "silence",
    "m": 3,
    "h": "Two minutes",
    "v": "matt/7:24-25",
    "sec": 120,
    "ask": "Which one is He asking you to actually do?",
    "say": [
     "Just let it be quiet.",
     "It’ll feel really long to you and not that long to them."
    ]
   },
   {
    "t": "close",
    "m": 3,
    "h": "This week",
    "inv": "Pick one of our words and put it where you’ll see it every morning.",
    "v": "matt/7:7-8",
    "say": [
     "Have somebody read the verse before the prayer."
    ]
   }
  ]
 },
 {
  "date": "2027-02-28",
  "ch": "09",
  "home": "The four questions in the storm, Mark 4:35–41, and the centurion in Matthew 8.",
  "read": "Matthew 8; Mark 2–4; Luke 7",
  "title": "Thy faith hath saved thee",
  "f": "jury",
  "q": "Who do we judge without knowing them?",
  "clip": [
   "Jesus Forgives Sins and Heals a Man Stricken with Palsy",
   "2:55"
  ],
  "bring": "Nothing. Seat the two sides across from each other.",
  "text": "Luke 7 this week. We’re putting somebody on trial and you get to vote.",
  "steps": [
   {
    "t": "sweep",
    "m": 2,
    "h": "The whole reading, fast",
    "items": [
     [
      "Four friends take a roof apart to get a man to Jesus.",
      "mark/2:3-5"
     ],
     [
      "He eats with tax collectors and gets criticized for it.",
      "mark/2:16-17"
     ],
     [
      "He sleeps through a storm and then ends it.",
      "mark/4:37-39"
     ],
     [
      "He stops a funeral.",
      "luke/7:12-15"
     ],
     [
      "He goes to dinner at a Pharisee’s house.",
      "luke/7:36"
     ]
    ],
    "say": [
     "Go through these fast.",
     "We’re going to spend most of our time on the dinner."
    ],
    "pic": [
     "capernaum.jpg",
     "Low black stone walls with the Sea of Galilee behind them",
     "This is Capernaum today. It’s where the four friends took the roof apart in Mark 2.",
     "Photo by zeevveez, CC BY 2.0",
     "https://commons.wikimedia.org/wiki/File:Capernaum_Synagogue_Ruins.jpg"
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "Why did everybody hate tax collectors?",
    "m": 1,
    "say": [
     "He eats with them in Mark 2, and people are mad about it."
    ],
    "sc": [
     {
      "y": "Publicans",
      "x": "They collected taxes for Rome, or around here for Herod. A Jew who took that job got excommunicated. And that’s who Jesus goes and has dinner with.",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ],
       [
        "Tiberias",
        "l"
       ]
      ],
      "r": "mark/2:14-16",
      "s": [
       [
        "Bible Dictionary, “Publicans”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/publicans?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Around the lake",
    "m": 1,
    "say": [
     "The Gospels call the other side the country of the Gadarenes or the Gergesenes, and nobody’s totally sure of the exact spot."
    ],
    "sc": [
     {
      "y": "The storm",
      "x": "They get in the boat to go to the other side, and that’s when the storm hits. It’s only a few miles across. Four of these guys fished on this lake for a living, and they were still scared.",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Capernaum",
        "t"
       ],
       [
        "Kursi",
        "r",
        "The other side"
       ]
      ],
      "rt": [
       {
        "p": [
         "Capernaum",
         [
          35.6,
          32.85
         ],
         "Kursi"
        ],
        "n": "",
        "c": 0,
        "k": "sea",
        "f": 1
       }
      ],
      "mi": [
       "Capernaum",
       "Kursi",
       "the other side"
      ],
      "r": "mark/4:35-37",
      "nt": 1
     },
     {
      "y": "Nain",
      "x": "He was in Capernaum, and the day after that He’s in a little town called Nain, and He runs into a funeral. That’s a long way to walk to be there right when that mom needed Him.",
      "cam": [
       34.95,
       32.5,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ],
       [
        "Nain",
        "b"
       ],
       [
        "Nazareth",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Capernaum",
         "Nain"
        ],
        "n": "Jesus",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Capernaum",
       "Nain"
      ],
      "r": "luke/7:11-13"
     }
    ]
   },
   {
    "t": "verse",
    "m": 2,
    "h": "The dinner",
    "v": "luke/7:36-39",
    "ask": "",
    "say": [
     "Have one person read it.",
     "Then tell them what we’re deciding: Simon had Jesus at his own table and didn’t get who He was.",
     "Half the room is going to argue he’s guilty and half is going to defend him."
    ]
   },
   {
    "t": "jury",
    "m": 6,
    "h": "The people v. Simon",
    "sides": [
     "Prosecution",
     "Defense"
    ],
    "ev": [
     [
      [
       "He decided what she was without a word to her.",
       "luke/7:39"
      ],
      [
       "No water for his guest’s feet.",
       "luke/7:44"
      ],
      [
       "No greeting.",
       "luke/7:45"
      ],
      [
       "No oil.",
       "luke/7:46"
      ]
     ],
     [
      [
       "He did invite Him, and plenty of Pharisees wouldn’t have.",
       "luke/7:36"
      ],
      [
       "He let her stay. Nobody threw her out.",
       "luke/7:38-39"
      ],
      [
       "He kept the thought to himself.",
       "luke/7:39"
      ],
      [
       "He called Him Master, listened, and got the question right.",
       "luke/7:40-43"
      ]
     ]
    ],
    "vote": [
     "Guilty",
     "Not guilty"
    ],
    "say": [
     "Give them a couple of minutes to look at the verses, then let each side make their case, then everybody votes.",
     "There’s usually more to say for Simon than people think.",
     "After the vote, read verse 44, where Jesus asks him, “Seest thou this woman?”"
    ]
   },
   {
    "t": "pairs",
    "m": 2,
    "h": "Now it’s about us",
    "sec": 55,
    "ps": [
     "Who have you already decided about?",
     "When has somebody seen you the way He saw her?"
    ],
    "say": [
     "They can just turn to the person next to them.",
     "If you have time, read Mark 2:17: “I came not to call the righteous, but sinners to repentance.”"
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "Verse 43 says how you know somebody has repented: they confess it and they stop doing it.",
     "We’re the ones who usually keep bringing it up, a lot of times about ourselves."
    ],
    "h": "How do you get forgiven?",
    "o": "Catholics confess serious sins to a priest. The Westminster Confession tells people to confess to God.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Catechism of the Catholic Church, 1456",
      "http://www.scborromeo.org/ccc/para/1456.htm"
     ],
     [
      "Westminster Confession, chapter 15 (Presbyterian)",
      "https://www.opc.org/wcf.html"
     ]
    ],
    "u": "You repent to the Lord, and for serious things you also talk to your bishop. Then the Lord says He doesn’t remember it anymore.",
    "v": "dc/58:42-43",
    "x": "God did not promise that we would not remember our sins.",
    "who": "Elder Dieter F. Uchtdorf",
    "tk": "“Point of Safe Return,” April 2007",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2007/04/point-of-safe-return?lang=eng",
    "ask": "If He doesn’t remember it, why do we?",
    "vid": "DM-6rChLgpo",
    "s": 658,
    "e": 688
   },
   {
    "t": "quiz",
    "m": 4,
    "h": "February in five questions",
    "qs": [
     [
      "When did Nicodemus come to see Jesus?",
      [
       "By night",
       "On the Sabbath",
       "During the wedding"
      ],
      0,
      "John brings it up again later, in chapter 19. People remembered."
     ],
     [
      "What did the woman leave at the well?",
      [
       "Her veil",
       "Her waterpot",
       "Five shekels"
      ],
      1,
      "She came for water and forgot about it."
     ],
     [
      "Who shall be called the children of God?",
      [
       "The poor in spirit",
       "The merciful",
       "The peacemakers"
      ],
      2,
      "Matthew 5:9."
     ],
     [
      "In the wise man’s house, what does the storm do?",
      [
       "Passes by it",
       "Beats on it",
       "Misses it by a mile"
      ],
      1,
      "Both houses get the storm. Only one is still there afterward."
     ],
     [
      "What did Simon fail to give his guest?",
      [
       "Water for his feet",
       "A seat at the table",
       "Something to drink"
      ],
      0,
      "And no kiss, and no oil. She did all three."
     ]
    ],
    "say": [
     "Same thing we did in January.",
     "No phones, just call it out."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Learn the name of somebody you’ve never really talked to.",
    "v": "luke/7:47-48",
    "say": [
     "It could be somebody in the ward, or at work, or at school."
    ]
   }
  ]
 },
 {
  "date": "2027-03-07",
  "ch": "10",
  "home": "His full instructions to the Twelve in Matthew 10.",
  "read": "Matthew 9–10; Mark 5; Luke 9",
  "title": "These twelve Jesus sent forth",
  "f": "there",
  "q": "What do you do when somebody else gets the miracle you were asking for?",
  "clip": [
   "Jesus Raises the Daughter of Jairus",
   "3:30"
  ],
  "bring": "Nothing. This one works best with the lights down a little.",
  "text": "Mark 5 on Sunday. A dad is trying to get Jesus to his house before his daughter dies, and Jesus stops to talk to somebody.",
  "steps": [
   {
    "t": "poll",
    "m": 2,
    "h": "You’re late, and the person ahead of you is chatting with the cashier",
    "opts": [
     "Patient",
     "Fake patient",
     "Audible sigh"
    ],
    "say": [
     "Just a quick laugh to start.",
     "In a minute they’re going to be a dad whose daughter is dying, and Jesus stops to talk to somebody else."
    ]
   },
   {
    "t": "path",
    "m": 8,
    "h": "You are Jairus",
    "scenes": [
     {
      "s": "You run the synagogue. The people you work with don’t trust this teacher. Your daughter is twelve, and she’s dying.",
      "ch": [
       "Send a servant to ask",
       "Go yourself and ask quietly",
       "Go yourself and fall at His feet"
      ],
      "o": "He fell at His feet, in front of everybody, and begged. “And Jesus went with him.”",
      "r": "mark/5:22-24"
     },
     {
      "s": "The street is packed and you’re barely moving. Then He stops and asks who touched Him. His own disciples think it’s a strange question.",
      "ch": [
       "Pull on His sleeve",
       "Say nothing",
       "Tell the woman to hurry up"
      ],
      "o": "Mark doesn’t record a word from Jairus. He stands there while she tells Him “all the truth.” She had been sick for twelve years, as long as his daughter had been alive.",
      "r": "mark/5:30-34"
     },
     {
      "s": "Somebody comes from your house. “Thy daughter is dead: why troublest thou the Master any further?”",
      "ch": [
       "Go home",
       "Ask why He stopped",
       "Keep walking with Him"
      ],
      "o": "Jesus answers before Jairus can. “Be not afraid, only believe.” They keep walking.",
      "r": "mark/5:35-36"
     },
     {
      "s": "The mourners are already at the house. He tells them she’s asleep, and they laugh at Him.",
      "ch": [
       "Be embarrassed",
       "Laugh too",
       "Open the door"
      ],
      "o": "He put them all out and took the father and the mother in with Him. “Damsel, I say unto thee, arise.” Then He told them to get her something to eat.",
      "r": "mark/5:38-43"
     }
    ],
    "say": [
     "Read each part and have the room pick before you show what happened.",
     "Take your time on the second one.",
     "Jairus is in a hurry, and Jesus stops to help a woman, and he just has to stand there."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "Herod hears about it",
    "m": 1,
    "say": [
     "This is Antipas, the son of the Herod from Christmas."
    ],
    "sc": [
     {
      "y": "The other Herod",
      "x": "The Twelve are out teaching, and Herod hears about it. This is the son, the one who had John the Baptist killed. People are telling him John is back from the dead, and he wants to see Jesus.",
      "cam": [
       35.2,
       32.55,
       35.85,
       33.05
      ],
      "pin": [
       [
        "Tiberias",
        "l"
       ],
       [
        "Capernaum",
        "r"
       ]
      ],
      "r": "luke/9:7-9",
      "s": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where He sent them",
    "m": 1,
    "say": [
     "Point out where He told them not to go. That changes later."
    ],
    "sc": [
     {
      "y": "The first time",
      "x": "He sends the Twelve out, and He tells them to stay away from the Gentiles and the Samaritans. Just go to the house of Israel.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "bl": [
       [
        35.35,
        32.8,
        24,
        "Go here",
        2,
        "b"
       ],
       [
        35.2,
        32.25,
        24,
        "Not Samaria",
        0,
        "c"
       ],
       [
        35.95,
        32.35,
        34,
        "Not the Gentiles",
        0,
        "c"
       ]
      ],
      "r": "matt/10:5-6"
     },
     {
      "y": "The second time",
      "x": "After He’s resurrected He sends them out again, and this time it’s to all the world. By the end of Acts, Paul is in Rome.",
      "cam": [
       8,
       29,
       40,
       45
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ],
       [
        "Rome",
        "l"
       ],
       [
        "Antioch",
        "r"
       ],
       [
        "Ephesus",
        "r"
       ],
       [
        "Corinth",
        "l"
       ],
       [
        "Alexandria",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Antioch"
        ],
        "n": "",
        "c": 1,
        "f": 1
       },
       {
        "p": [
         "Jerusalem",
         [
          33,
          33.5
         ],
         [
          28,
          35
         ],
         [
          21,
          36
         ],
         [
          16.2,
          37.6
         ],
         [
          15.4,
          38.7
         ],
         [
          13,
          40.6
         ],
         "Rome"
        ],
        "n": "",
        "c": 0,
        "k": "sea",
        "f": 1
       }
      ],
      "r": "mark/16:15"
     }
    ]
   },
   {
    "t": "watch",
    "m": 4,
    "h": "Drawing the power of Jesus Christ",
    "who": "President Russell M. Nelson, April 2017",
    "vid": "K2-pxkWURKQ",
    "parts": [
     {
      "h": "She had to reach",
      "s": 691,
      "e": 723,
      "a": "What does he say her stretching stood for?",
      "d": "When have you had to really work for something spiritually?"
     },
     {
      "h": "Like somebody drowning",
      "s": 746,
      "e": 798,
      "a": "How badly does he say you have to want it?",
      "d": "What would that look like for you this week?"
     }
    ],
    "say": [
     "It’s about a minute and a half of video.",
     "We’ve been talking about Jairus, and this is about the woman who made Jesus stop."
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "Section 107 calls them “special witnesses of the name of Christ in all the world.”",
     "Elder Holland is welcoming two brand new Apostles in this clip, Elder Uchtdorf and Elder Bednar."
    ],
    "h": "Are there still Apostles?",
    "o": "Catholics believe the bishops are the successors of the Apostles. Southern Baptists have pastors and deacons.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Catechism of the Catholic Church, 860",
      "http://www.scborromeo.org/ccc/para/860.htm"
     ],
     [
      "Baptist Faith and Message (Southern Baptist)",
      "https://bfm.sbc.net/bfm2000/"
     ]
    ],
    "u": "There are Apostles right now, and they have the same calling Jesus gave the Twelve in Matthew 10.",
    "v": "dc/107:23",
    "x": "may I be the first to welcome Elders Dieter Uchtdorf and David Bednar",
    "who": "Elder Jeffrey R. Holland",
    "tk": "“Prophets, Seers, and Revelators,” October 2004",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2004/10/prophets-seers-and-revelators?lang=eng",
    "ask": "Has anybody met an Apostle? What do you remember?",
    "vid": "-iALHlmJIpw",
    "s": 0,
    "e": 24
   },
   {
    "t": "talk",
    "m": 2,
    "h": "Why He called her Daughter",
    "ask": "He called the woman “Daughter.” Why say that in front of Jairus?",
    "more": [],
    "say": [
     "There isn’t a right answer here.",
     "But Jairus is standing right there worried about his own daughter when He says it."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "When somebody interrupts you this week, stop and help them.",
    "v": "mark/5:36",
    "say": [
     "See if anybody has a story about this happening to them."
    ]
   }
  ]
 },
 {
  "date": "2027-03-14",
  "ch": "11",
  "home": "What our words say about our hearts, Matthew 12:34–37, and the teaching on prayer in Luke 11:1–13. Matthew 13 falls on stake conference, so ask them to read the parables on their own, and then Matthew 21 to 28 for Holy Week.",
  "read": "Matthew 11–12; Luke 11",
  "title": "I will give you rest",
  "f": "line",
  "q": "If His yoke is easy, why does it feel so hard sometimes?",
  "clip": [
   "Bearing Our Burdens with Hope",
   "8:45"
  ],
  "bring": "An empty backpack and ten hymnbooks.",
  "text": "Matthew 11 this week. Think about what’s stressing you out right now, because we’re going to use it.",
  "steps": [
   {
    "t": "load",
    "m": 4,
    "h": "The backpack",
    "items": [
     "School",
     "Money",
     "Family",
     "Being good enough",
     "What comes next",
     "Comparing"
    ],
    "say": [
     "Have somebody wear the backpack.",
     "Ask the class what people their age are stressed about, and put a hymnbook in for every answer.",
     "Then just leave it on him and keep going."
    ]
   },
   {
    "t": "watch",
    "m": 5,
    "h": "Jesus Christ is relief",
    "who": "President Camille N. Johnson, April 2023",
    "vid": "0yZ103m1KgE",
    "parts": [
     {
      "h": "Three kinds of rocks",
      "s": 164,
      "e": 215,
      "a": "What are the three kinds?",
      "d": "Look at the backpack. Which kind did we mostly put in there?"
     },
     {
      "h": "Why we won’t hand it over",
      "s": 293,
      "e": 358,
      "a": "She says why she does it. What’s her reason?",
      "d": "What’s yours?"
     }
    ],
    "say": [
     "It’s about two minutes of video, and she uses a backpack too.",
     "Don’t tell them that ahead of time."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "John’s in prison",
    "m": 1,
    "say": [
     "The Bible doesn’t say where the prison was. Josephus does. He was a Jewish historian who wrote later in the same century."
    ],
    "sc": [
     {
      "y": "Machaerus",
      "x": "John the Baptist is in prison, and he sends two guys to find Jesus. Josephus says the prison was a fort called Machaerus, up above the Dead Sea. They asked, “Art thou he that should come?” and Jesus told them to go tell John what they’d seen.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Machaerus",
        "r"
       ],
       [
        "Capernaum",
        "r"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Machaerus",
         "Capernaum"
        ],
        "n": "John’s disciples",
        "c": 1,
        "f": 2
       }
      ],
      "mi": [
       "Machaerus",
       "Capernaum"
      ],
      "r": "matt/11:2-5",
      "s": [
       [
        "Josephus, Antiquities 18.5.2",
        "https://penelope.uchicago.edu/josephus/ant-18.html"
       ],
       [
        "“Herod the Great’s Building Program,” BYU Studies",
        "https://byustudies.byu.edu/article/herod-the-greats-building-program"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Three little towns",
    "m": 1,
    "say": [
     "Look how close they are."
    ],
    "sc": [
     {
      "y": "Chorazin, Bethsaida and Capernaum",
      "x": "Most of His miracles happened in these three little towns, and they’re only a few miles apart. They saw more than anybody, and they still didn’t change. Right after that He says, “Come unto me.”",
      "cam": [
       35.42,
       32.8,
       35.76,
       32.98
      ],
      "pin": [
       [
        "Chorazin",
        "t"
       ],
       [
        "Bethsaida",
        "t"
       ],
       [
        "Capernaum",
        "b"
       ]
      ],
      "mi": [
       "Capernaum",
       "Bethsaida"
      ],
      "r": "matt/11:20-24",
      "nt": 1
     }
    ]
   },
   {
    "t": "line",
    "m": 4,
    "h": "Agree or disagree",
    "st": [
     "Doing homework on Sunday is fine if the test is Monday.",
     "If church wears you out, you’re doing it wrong.",
     "A rule that keeps you from helping somebody is a bad rule.",
     "Most of the pressure I feel at church comes from people, not from God."
    ],
    "say": [
     "One wall is agree and the other is disagree.",
     "The middle is okay, but they have to say why.",
     "Hear from a couple people on each side and go to the next one.",
     "After the third one, read Matthew 12:10–13, where Jesus heals a man’s hand on the Sabbath and people want to kill Him for it."
    ]
   },
   {
    "t": "verse",
    "m": 3,
    "h": "The offer",
    "v": "matt/11:28-30",
    "ask": "A yoke is built for two. What does that change?",
    "say": [
     "Go back to whoever has the backpack and have somebody else grab a strap and help lift it.",
     "All the books are still in there, but it’s a lot easier.",
     "That’s pretty much what He’s offering."
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "This is Alma’s people when Amulon had them as slaves.",
     "The Lord did get them out eventually, but first He made them strong enough to handle it."
    ],
    "h": "Did Jesus suffer for more than sins?",
    "o": "Christians everywhere believe Jesus died for our sins, and so do we.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Baptist Faith and Message (Southern Baptist)",
      "https://bfm.sbc.net/bfm2000/"
     ]
    ],
    "u": "The Book of Mormon says He also felt our pain and our sicknesses, so He’d know how to help us. When Alma’s people were slaves, He made them strong enough that they couldn’t feel the load.",
    "v": "mosiah/24:13-15",
    "x": "the Savior has suffered not just for our sins and iniquities",
    "who": "Elder David A. Bednar",
    "tk": "“Bear Up Their Burdens with Ease,” April 2014",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2014/04/bear-up-their-burdens-with-ease?lang=eng",
    "ask": "Would you rather have the load lifted, or have a stronger back?",
    "vid": "dEs8YNs1m7k",
    "s": 675,
    "e": 715
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Pick one thing that’s weighing on you. Pray about it, and tell one person.",
    "v": "matt/11:28",
    "say": [
     "Let whoever has the backpack take it off now."
    ]
   }
  ]
 },
 {
  "date": "2027-04-11",
  "ch": "15",
  "chs": [
   [
    "12",
    "Matthew 13"
   ],
   [
    "13",
    "Matthew 14; John 5–6"
   ],
   [
    "14",
    "Easter"
   ],
   [
    "15",
    "Matthew 15–17"
   ]
  ],
  "home": "The man at the pool in John 5, clean hands and unclean hearts in Matthew 15, and the father who said “help thou mine unbelief” in Mark 9.",
  "read": "Matthew 13–17; Mark 6–9; Luke 8; 13; John 5–6; Easter",
  "title": "Thou art the Christ",
  "f": "there",
  "q": "How can Peter be so right and so wrong in the same chapter?",
  "clip": [
   "Wherefore Didst Thou Doubt?",
   "2:10"
  ],
  "bring": "Nothing. This one covers four weeks, so start on time and keep the first part moving.",
  "text": "We’re back this week, and we have a lot to cover. If you only read one thing, read Matthew 16.",
  "steps": [
   {
    "t": "sweep",
    "m": 2,
    "h": "Four weeks in three minutes",
    "items": [
     [
      "He starts teaching in parables. The kingdom of heaven is like a seed, some leaven, a treasure, a net.",
      "matt/13:31-33"
     ],
     [
      "He feeds five thousand men, plus women and children, with five loaves and two fishes. There are leftovers.",
      "matt/14:19-21"
     ],
     [
      "He calls Himself the bread of life, and a lot of people quit following Him over it.",
      "john/6:35"
     ],
     [
      "He takes three of them up a mountain, and they see who He is.",
      "matt/17:1-2"
     ],
     [
      "And it was Easter. The tomb is empty.",
      "mark/16:6"
     ]
    ],
    "say": [
     "We haven’t had class since March 14, so there’s a lot to cover.",
     "Go fast.",
     "The question for the whole day is who they think Jesus is."
    ]
   },
   {
    "t": "cards",
    "m": 3,
    "h": "Four kinds of ground",
    "cards": [
     [
      "The path",
      "Birds get it before it goes in.",
      "matt/13:4"
     ],
     [
      "Stony places",
      "Comes up fast. No root.",
      "matt/13:5-6"
     ],
     [
      "Thorns",
      "It grows, and something else grows faster.",
      "matt/13:7"
     ],
     [
      "Good ground",
      "A hundredfold, sixtyfold, thirtyfold.",
      "matt/13:8"
     ]
    ],
    "say": [
     "Ask which one of these they’ve been the last few weeks.",
     "It changes, and it’s different from asking what kind of person they are.",
     "Then tell them to watch Peter, because he does all four today."
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where He takes them",
    "m": 2,
    "say": [
     "He keeps taking the Twelve out of town, away from everybody."
    ],
    "sc": [
     {
      "y": "Tyre and Sidon",
      "x": "He takes them up by Tyre and Sidon, which is Gentile country. That’s where the mom begs Him to heal her daughter, and He says, “Great is thy faith.”",
      "cam": [
       34.7,
       32.6,
       36.3,
       33.7
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ],
       [
        "Tyre",
        "l"
       ],
       [
        "Sidon",
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Capernaum",
         "Tyre"
        ],
        "n": "Jesus and the Twelve",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Capernaum",
       "Tyre"
      ],
      "r": "matt/15:21-28"
     },
     {
      "y": "Easter morning",
      "x": "And after He’s resurrected, the angel says to tell Peter He’s going ahead of them into Galilee. He sends them back to where it started.",
      "cam": [
       34.0,
       31.05,
       36.3,
       33.35
      ],
      "pin": [
       [
        "Jerusalem",
        "l"
       ]
      ],
      "bl": [
       [
        35.35,
        32.8,
        24,
        "Galilee",
        1,
        "l"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         [
          35.4,
          32.78
         ]
        ],
        "n": "Into Galilee",
        "c": 0,
        "f": 1
       }
      ],
      "r": "mark/16:7"
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "A city with Caesar’s name on it",
    "m": 1,
    "say": [
     "Do this one last, right before you go to Peter."
    ],
    "sc": [
     {
      "y": "Caesarea Philippi",
      "x": "He takes them up north to a city with Caesar’s name on it. Herod’s son Philip built it up and made it his capital. That’s where Jesus asks, “Whom say ye that I am?” and Peter says, “Thou art the Christ.”",
      "cam": [
       34.7,
       32.6,
       36.3,
       33.7
      ],
      "pin": [
       [
        "Capernaum",
        "r"
       ],
       [
        "Caesarea Philippi",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Capernaum",
         "Caesarea Philippi"
        ],
        "n": "Jesus and the Twelve",
        "c": 0,
        "f": 3
       }
      ],
      "mi": [
       "Capernaum",
       "Caesarea Philippi"
      ],
      "r": "matt/16:13-16",
      "s": [
       [
        "Bible Dictionary, “Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "path",
    "m": 6,
    "h": "You are Peter",
    "scenes": [
     {
      "s": "It’s almost morning and still dark, the wind is against you, and somebody is walking toward the boat on the water.",
      "ch": [
       "Stay in the boat",
       "Yell",
       "Ask if you can come"
      ],
      "o": "They all cried out first. Then Peter asked, got out, and walked. He saw the wind and started to sink. “And immediately Jesus stretched forth his hand, and caught him.”",
      "r": "matt/14:25-31"
     },
     {
      "s": "He says something hard, and the crowd goes home. He turns to the twelve and asks if you’re leaving too.",
      "ch": [
       "Leave",
       "Ask Him to explain it",
       "Stay, even though you do not get it"
      ],
      "o": "“Lord, to whom shall we go? thou hast the words of eternal life.” He doesn’t claim to understand it. He just knows there’s nowhere else.",
      "r": "john/6:66-69"
     },
     {
      "s": "“But whom say ye that I am?”",
      "ch": [
       "A prophet",
       "A good teacher",
       "The Christ"
      ],
      "o": "“Thou art the Christ, the Son of the living God.” Jesus tells him nobody taught him that but the Father, and promises him the keys of the kingdom.",
      "r": "matt/16:15-19"
     },
     {
      "s": "Then He tells you He’s going to Jerusalem to be killed.",
      "ch": [
       "Say nothing",
       "Ask why",
       "Tell Him He is wrong"
      ],
      "o": "Peter took Him aside and rebuked Him. That’s six verses after the best answer of his life. “Get thee behind me, Satan.”",
      "r": "matt/16:21-23"
     },
     {
      "s": "Six days later you’re on a mountain. His face shines like the sun, and Moses and Elias are standing there.",
      "ch": [
       "Kneel",
       "Say nothing",
       "Offer to build something"
      ],
      "o": "He offered to build three tabernacles. The Father interrupted him. “This is my beloved Son, in whom I am well pleased; hear ye him.”",
      "r": "matt/17:1-5"
     }
    ],
    "say": [
     "Keep it under two minutes for each one, and have them pick before you show it.",
     "When you get to the keys, just say that’s why we have a prophet.",
     "And then it’s pretty funny that Peter gets called Satan a few verses later."
    ],
    "pic": [
     "boat.jpg",
     "The wooden hull of an old boat on a metal stand",
     "This is a real fishing boat from the first century. They found it at the Sea of Galilee.",
     "Photo by Prof. Yong Woo Park, CC0",
     "https://commons.wikimedia.org/wiki/File:Ancient_Sea_of_Galilee_Boat_1st_Century_AD_at_Yigal_Allon_Centre_Ginosar_Israel.jpg"
    ]
   },
   {
    "t": "diff",
    "m": 4,
    "say": [
     "It’s a fair question to ask what happened to the keys, and Catholics have an answer for it too.",
     "This is the same Peter we’ve been talking about all day."
    ],
    "h": "What happened to the keys Jesus gave Peter?",
    "o": "Catholics believe the pope is Peter’s successor and has that authority today.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Catechism of the Catholic Church, 882",
      "http://www.scborromeo.org/ccc/para/882.htm"
     ]
    ],
    "u": "The keys were lost for a long time, and then Peter came back himself. He came with James and John and gave them to Joseph Smith and Oliver Cowdery.",
    "v": "dc/27:12-13",
    "x": "The restored priesthood authority and these keys had been lost for centuries.",
    "who": "Elder Gary E. Stevenson",
    "tk": "“Where Are the Keys and Authority of the Priesthood?” April 2016",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2016/04/where-are-the-keys-and-authority-of-the-priesthood?lang=eng",
    "ask": "Why does it matter who has the keys?",
    "vid": "iFLGI8JJV8k",
    "s": 166,
    "e": 201
   },
   {
    "t": "verse",
    "m": 3,
    "h": "What the angel said",
    "v": "mark/16:6-7",
    "ask": "Why does he say Peter’s name?",
    "say": [
     "This is the Easter part.",
     "The last time we saw Peter he was saying he didn’t know Jesus.",
     "Then the angel tells the women to go tell the disciples, “and Peter.”",
     "Ask them why he’d say that, and give them some time to think about it."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Write down your own answer. Who do you say Jesus is?",
    "v": "matt/16:15-16",
    "say": [
     "If there’s time, have them write it on their phones right now."
    ]
   }
  ]
 },
 {
  "date": "2027-09-26",
  "ch": "39",
  "chs": [
   [
    "38",
    "2 Corinthians 8–13"
   ],
   [
    "39",
    "Galatians"
   ]
  ],
  "home": "“The simplicity that is in Christ” in 2 Corinthians 11, being an heir in Galatians 4, and bearing one another’s burdens in Galatians 6.",
  "read": "2 Corinthians 8–13; Galatians",
  "title": "Walk in the Spirit",
  "f": "text",
  "q": "Can you be right and still be kind about it?",
  "bring": "A twenty dollar bill you’re willing to hold up. You don’t have to give it away, but they’ll ask.",
  "text": "Galatians 2 on Sunday. Two Apostles get in an argument over lunch, and I want to know whose side you’re on.",
  "steps": [
   {
    "t": "poll",
    "m": 2,
    "h": "Somebody hands you a hundred dollars in the parking lot",
    "opts": [
     "Gas",
     "Food",
     "I’d give it away",
     "I’d tell you I gave it away"
    ],
    "say": [
     "Hold up the twenty while you ask.",
     "The last answer usually gets a laugh, and it’s also kind of what Paul is talking about."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "Remember Alexander?",
    "m": 1,
    "say": [
     "It’s a callback to January 10."
    ],
    "sc": [
     {
      "y": "Macedonia",
      "x": "Remember Alexander the Great from January. He was from here. He’s the one who spread Greek all over the place. So almost 400 years later, Paul can walk into Macedonia and talk to pretty much anybody in Greek.",
      "cam": [
       14,
       24,
       60,
       46
      ],
      "ar": [
       [
        "alex",
        3,
        "Alexander’s empire",
        47,
        36,
        22.5,
        40.6
       ]
      ],
      "pin": [
       [
        "Philippi",
        "t"
       ],
       [
        "Jerusalem",
        "l"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Alexander”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/alexander?lang=eng"
       ],
       [
        "Bible Dictionary, “Roman Empire”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/roman-empire?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Where is Paul?",
    "m": 1,
    "say": [
     "Paul is collecting money for poor members in Jerusalem, and most of the people giving it have never been there."
    ],
    "sc": [
     {
      "y": "Paul is in Macedonia",
      "x": "He’s up north, probably around here. He sends Titus down to Corinth ahead of him to help them get their donation ready.",
      "cam": [
       20.5,
       35.5,
       31,
       42
      ],
      "pin": [
       [
        "Philippi",
        "t"
       ],
       [
        "Thessalonica",
        "l"
       ],
       [
        "Corinth",
        "l"
       ],
       [
        "Ephesus",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Thessalonica",
         "Corinth"
        ],
        "n": "Titus",
        "c": 1,
        "f": 1
       }
      ],
      "r": "2-cor/8:16-18",
      "s": [
       [
        "Bible Dictionary, “Pauline Epistles”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/pauline-epistles?lang=eng"
       ]
      ]
     },
     {
      "y": "Jerusalem",
      "x": "The money is for the poor members in Jerusalem. The people in Macedonia didn’t have much either, and Paul says they begged him to take it.",
      "cam": [
       19,
       29.5,
       38,
       42.5
      ],
      "pin": [
       [
        "Thessalonica",
        "l"
       ],
       [
        "Corinth",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Thessalonica",
         "Corinth",
         [
          23.4,
          36.1
         ],
         [
          28,
          34.5
         ],
         [
          34.2,
          32.4
         ],
         "Jerusalem"
        ],
        "n": "The donation",
        "c": 0,
        "k": "sea",
        "f": 1
       }
      ],
      "mi": [
       "Corinth",
       "Jerusalem"
      ],
      "r": "2-cor/8:1-4",
      "s": [
       [
        "Romans 15:25–26",
        "https://www.churchofjesuschrist.org/study/scriptures/nt/rom/15?lang=eng&id=p25-p26#p25"
       ]
      ],
      "nt": 1
     }
    ]
   },
   {
    "t": "cards",
    "m": 3,
    "h": "Paul asks for money",
    "cards": [
     [
      "Who gave the most?",
      "The Saints in Macedonia, who were in “deep poverty.” They had to talk Paul into taking it.",
      "2-cor/8:1-4"
     ],
     [
      "How much?",
      "He never gives a number. He says it counts by what you have, not by what you don’t have.",
      "2-cor/8:12"
     ],
     [
      "What kind of giver?",
      "“Not grudgingly, or of necessity: for God loveth a cheerful giver.”",
      "2-cor/9:7"
     ],
     [
      "Why?",
      "“Though he was rich, yet for your sakes he became poor.”",
      "2-cor/8:9"
     ]
    ],
    "say": [
     "Ask the question first and let them guess.",
     "Then ask what else they could give besides money.",
     "At their age it’s usually time."
    ]
   },
   {
    "t": "verse",
    "m": 3,
    "h": "He asked three times",
    "v": "2-cor/12:7-10",
    "ask": "What do you do when the answer is no?",
    "say": [
     "Nobody knows what the thorn was, and people have been guessing for two thousand years, so don’t spend too long on it.",
     "He asked God three times to take it away, and what he got back was “My grace is sufficient for thee.”",
     "The Lord told Moroni the same thing in Ether 12:27, and He added that He’d make weak things strong."
    ],
    "pic": [
     "p46.jpg",
     "A papyrus page with Greek writing",
     "This is one of the oldest copies of Paul’s letters, and it’s this exact chapter. “Third heaven” is on the eighth line.",
     "Papyrus 46. Public domain",
     "https://commons.wikimedia.org/wiki/File:P46.jpg"
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "This is in the reading. It’s in 2 Corinthians 12:2.",
     "Joseph Smith and Sidney Rigdon’s vision is in section 76."
    ],
    "h": "Is it only heaven or hell?",
    "o": "Southern Baptists teach that everybody ends up in heaven or hell. In 2 Corinthians 12 Paul says he knew a man who was caught up to the “third heaven.”",
    "ol": "What other Christians believe",
    "os": [
     [
      "Baptist Faith and Message (Southern Baptist)",
      "https://bfm.sbc.net/bfm2000/"
     ]
    ],
    "u": "There are three kingdoms, and even the lowest one is better than we can imagine. Joseph Smith and Sidney Rigdon saw them in 1832.",
    "v": "dc/76:89",
    "x": "He wants us all to live in a kingdom of glory forever",
    "who": "President Dallin H. Oaks",
    "tk": "“Kingdoms of Glory,” October 2023",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2023/10/17oaks?lang=eng",
    "ask": "What does that tell you about how God feels about people?",
    "vid": "o-Ts8kOpipQ",
    "s": 21,
    "e": 43
   },
   {
    "t": "chat",
    "m": 5,
    "h": "Lunch at Antioch",
    "me": "Paul",
    "msgs": [
     {
      "w": "Peter",
      "x": "Saving seats. Everybody is welcome, Gentiles too.",
      "r": "gal/2:12"
     },
     {
      "w": "Barnabas",
      "x": "On my way."
     },
     {
      "w": "Barnabas",
      "x": "Heads up. Some men from James just got here from Jerusalem.",
      "r": "gal/2:12"
     },
     {
      "w": "Peter",
      "p": "He gets up and moves away from the Gentile Saints. What does he text the people he just left?",
      "r": "gal/2:12"
     },
     {
      "w": "Barnabas",
      "x": "I moved too. I feel terrible.",
      "r": "gal/2:13"
     },
     {
      "w": "Paul",
      "p": "He saw all of it. What does he send? And does it go to Peter, or to the whole group?",
      "r": "gal/2:11-14"
     }
    ],
    "say": [
     "The texts are made up but the story is in Galatians 2.",
     "Have the room come up with what Peter would say and what Paul would say.",
     "Paul called him out in front of everybody, so ask if they think that was okay.",
     "And in fairness to Peter, they both stayed Apostles and the Church was fine."
    ]
   },
   {
    "t": "verse",
    "m": 3,
    "h": "How to tell",
    "v": "gal/5:22-23",
    "ask": "Which one would your roommate say you’re short on?",
    "say": [
     "Have everybody pick one in their head.",
     "They don’t have to say it."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Give something away this week and don’t tell anybody.",
    "v": "2-cor/9:7",
    "say": [
     "Remind them the second half is the hard part."
    ]
   }
  ]
 },
 {
  "date": "2027-10-10",
  "ch": "41",
  "chs": [
   [
    "40",
    "Ephesians"
   ],
   [
    "41",
    "Philippians; Colossians"
   ]
  ],
  "home": "Families in Ephesians 5 and 6, the six pieces of armor in Ephesians 6, and being “rooted” in Christ in Colossians 2.",
  "read": "Ephesians; Philippians; Colossians",
  "title": "I can do all things through Christ",
  "f": "locks",
  "q": "How is Paul so happy when he’s locked up?",
  "clip": [
   "The Armor of God",
   "2:06"
  ],
  "bring": "Have everybody get out their phone or their scriptures.",
  "text": "Philippians 4 this week. It’s one page, and Paul wrote it while he was locked up.",
  "steps": [
   {
    "t": "talk",
    "m": 2,
    "h": "You’re locked up and you get one letter",
    "ask": "Who does it go to, and what’s the first line?",
    "more": [],
    "say": [
     "Get three or four answers.",
     "Most people are going to ask for something.",
     "Then tell them Paul wrote these letters while he was locked up."
    ]
   },
   {
    "t": "sweep",
    "m": 2,
    "h": "Three letters, fast",
    "items": [
     [
      "Ephesians: God is going to gather everything together in Christ, in the last dispensation. That’s ours.",
      "eph/1:10"
     ],
     [
      "The Church is built on apostles and prophets, with Jesus Christ as the corner stone.",
      "eph/2:19-20"
     ],
     [
      "Philippians: he says being locked up has helped the work along.",
      "philip/1:12-14"
     ],
     [
      "Colossians: take off the old man, put on the new one.",
      "col/3:9-10"
     ]
    ],
    "say": [
     "If anybody ever asks why we have apostles and prophets, Ephesians 2:20 is a good verse to know."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "What happened to Paul",
    "m": 1,
    "say": [
     "Tell them this before the letters, because it changes how they sound."
    ],
    "sc": [
     {
      "y": "AD 64",
      "x": "Paul lived in Rome for two years with a soldier guarding him, and then they let him go. In AD 64 there was a huge fire in Rome, and Nero blamed the Christians. Peter and Paul were both killed during that.",
      "cam": [
       8,
       37.5,
       19,
       45
      ],
      "pin": [
       [
        "Rome",
        "l"
       ]
      ],
      "r": "acts/28:30-31",
      "s": [
       [
        "Bible Dictionary, “Paul”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/paul?lang=eng"
       ],
       [
        "Bible Dictionary, “Roman Empire”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/roman-empire?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "Letters from prison",
    "m": 1,
    "say": [
     "All three of these letters come from the same place, and Paul can’t leave."
    ],
    "sc": [
     {
      "y": "Rome",
      "x": "Paul is a prisoner in Rome. These letters go out from there to Philippi, Ephesus and Colossae.",
      "cam": [
       10,
       34,
       32,
       44
      ],
      "pin": [
       [
        "Rome",
        "t"
       ],
       [
        "Philippi",
        "t"
       ],
       [
        "Ephesus",
        "l"
       ],
       [
        "Colossae",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Rome",
         "Philippi"
        ],
        "n": "Philippians",
        "c": 0,
        "keep": 1,
        "f": 1
       },
       {
        "p": [
         "Rome",
         [
          18.5,
          39.0
         ],
         [
          21.5,
          36.2
         ],
         [
          25.5,
          37.3
         ],
         "Ephesus"
        ],
        "n": "Ephesians",
        "c": 1,
        "keep": 1,
        "b": 1,
        "f": 1
       },
       {
        "p": [
         "Rome",
         [
          18.5,
          38.6
         ],
         [
          21.8,
          35.9
         ],
         [
          27,
          36.4
         ],
         "Colossae"
        ],
        "n": "Colossians",
        "c": 2,
        "f": 1
       }
      ],
      "r": "philip/1:12-14",
      "s": [
       [
        "Bible Dictionary, “Pauline Epistles”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/pauline-epistles?lang=eng"
       ]
      ]
     },
     {
      "y": "Epaphroditus",
      "x": "The members in Philippi hear he’s in prison, so they send a guy named Epaphroditus with some help. He went all that way to help one guy. Paul says he’s got everything he needs now, and that’s the same chapter as “I can do all things through Christ.”",
      "cam": [
       10,
       35,
       28,
       44
      ],
      "pin": [
       [
        "Philippi",
        "t"
       ],
       [
        "Rome",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Philippi",
         "Rome"
        ],
        "n": "Epaphroditus",
        "c": 3,
        "f": 1
       }
      ],
      "mi": [
       "Philippi",
       "Rome"
      ],
      "r": "philip/4:16-18",
      "nt": 1
     }
    ]
   },
   {
    "t": "locks",
    "m": 6,
    "h": "Four locks",
    "sum": "Stand. Humbled. Rejoice. Content.",
    "locks": [
     {
      "c": "He describes a full set of armor. You’d expect him to say attack. Find the one word he tells them to do instead. It’s in verses 11, 13 and 14.",
      "r": "eph/6:11-14",
      "a": [
       "stand"
      ],
      "o": "Not charge. Hold the ground you already have. In verse 20 he mentions that he’s in chains while he writes it."
     },
     {
      "c": "Jesus was in the form of God and took the form of a servant. Find the word for what He did to Himself.",
      "r": "philip/2:5-8",
      "a": [
       "humbled",
       "humbled himself"
      ],
      "o": "“He humbled himself.” Nobody did it to Him. Paul says to have the same mind."
     },
     {
      "c": "Paul gives the same command twice in one verse, in case they missed it the first time.",
      "r": "philip/4:4",
      "a": [
       "rejoice"
      ],
      "o": "“Rejoice in the Lord alway: and again I say, Rejoice.” He’s a prisoner telling free people to cheer up."
     },
     {
      "c": "He says he had to learn this one. In whatever state he’s in, he has learned to be what?",
      "r": "philip/4:11",
      "a": [
       "content"
      ],
      "o": "Learned. It didn’t come with the calling."
     }
    ],
    "say": [
     "Do these together and let people call it out.",
     "If it’s taking more than a couple of minutes, open it and keep going."
    ]
   },
   {
    "t": "verse",
    "m": 3,
    "h": "The verse on everybody’s gym shirt",
    "v": "philip/4:11-13",
    "ask": "Read the verses in front of it. What are the “all things”?",
    "say": [
     "People put this one on shoes and gym walls.",
     "But if you read the verses before it, he’s talking about being hungry and broke and being okay anyway."
    ],
    "pic": [
     "philippians.jpg",
     "A papyrus page with Greek writing",
     "This is one of the oldest copies of Philippians. This page starts right after the verse you just read.",
     "Papyrus 46, Chester Beatty, Dublin. Public domain",
     "https://commons.wikimedia.org/wiki/File:Bifolio_from_Paul%27s_Letter_to_the_Romans,_the_end_of_Paul%27s_Letter_to_the_Philippians_and_the_beginning_of_Paul%27s_Letter_to_the_Colossians.jpg"
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "We call this foreordination. God gives you something to do, and you still choose.",
     "The first verse is Ephesians 1:4, which is what everybody argues about."
    ],
    "h": "Did God already decide who gets saved?",
    "o": "The Westminster Confession says yes. It says God chose some people before the world was made. Other Christians don’t agree with that.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Westminster Confession, chapter 3 (Presbyterian)",
      "https://www.opc.org/wcf.html"
     ]
    ],
    "u": "Paul says God chose us before the world was made. We believe He gave you things to do here, and you still get to choose.",
    "v": "eph/1:4",
    "x": "chosen by Him to come to earth at this precise time",
    "who": "Elder Russell M. Nelson",
    "tk": "“Decisions for Eternity,” October 2013",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2013/10/decisions-for-eternity?lang=eng",
    "ask": "What do you think you were sent here to do?",
    "vid": "2sz8LE73Yd0",
    "s": 399,
    "e": 427
   },
   {
    "t": "light",
    "m": 3,
    "h": "More light",
    "a": [
     "What Paul wrote",
     "A list of what to fill your mind with, from custody."
    ],
    "b": [
     "What we did with it",
     "Joseph Smith ended the Articles of Faith with it, and gave Paul the credit."
    ],
    "v": "a-of-f/1:13",
    "ask": "Which one on that list have you been seeking lately? Which one have you not?",
    "say": [
     "Read Philippians 4:8 first and see if anybody recognizes it.",
     "It’s in the thirteenth Article of Faith, where it says “We follow the admonition of Paul.”",
     "Most of them have had that memorized since Primary."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "This week",
    "inv": "Write somebody a real letter this week, and don’t ask them for anything.",
    "v": "philip/4:4-7",
    "say": [
     "An actual letter, on paper, with a stamp."
    ]
   }
  ]
 },
 {
  "date": "2027-12-26",
  "ch": "52",
  "chs": [
   [
    "51",
    "Revelation 15–22"
   ],
   [
    "52",
    "Christmas"
   ]
  ],
  "home": "Babylon and the holy city in Revelation 17, 18 and 21, and the books in Revelation 20:12.",
  "read": "Revelation 15–22; Luke 2",
  "title": "Good tidings of great joy",
  "f": "quiet",
  "q": "What did you learn about Jesus this year?",
  "clip": [
   "Wise Men Still Seek Him",
   "3:31"
  ],
  "bring": "A nativity set if you have one. If not, don’t worry about it.",
  "text": "This is our last class of the year. Come with one thing you learned about Jesus this year.",
  "steps": [
   {
    "t": "verse",
    "m": 4,
    "h": "Same verses as January",
    "v": "luke/2:10-14",
    "ask": "What do you hear now that you didn’t hear in January?",
    "say": [
     "Have somebody read it slowly.",
     "We aren’t doing a quiz today.",
     "Give them some time to answer."
    ]
   },
   {
    "t": "map",
    "h": "Fun with History",
    "sub": "What the world was like by then",
    "m": 1,
    "say": [
     "This is the end of the history we started in January."
    ],
    "sc": [
     {
      "y": "AD 64 to 95",
      "x": "In AD 64 Nero blamed the Christians for the fire in Rome. In AD 70 the temple in Jerusalem was destroyed, the one Zacharias was in back in January. Then in AD 95 another emperor went after the Christians. That’s the world these people were living in when they were told Jesus wins.",
      "cam": [
       8,
       27,
       40,
       45
      ],
      "ar": [
       [
        "rome",
        0,
        "Roman Empire",
        26,
        46.2,
        12.5,
        41.9
       ]
      ],
      "pin": [
       [
        "Rome",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ],
       [
        "Patmos",
        "b"
       ]
      ],
      "s": [
       [
        "Bible Dictionary, “Roman Empire”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/roman-empire?lang=eng"
       ],
       [
        "Bible Dictionary, “Temple of Herod”",
        "https://www.churchofjesuschrist.org/study/scriptures/bd/temple-of-herod?lang=eng"
       ]
      ]
     }
    ]
   },
   {
    "t": "map",
    "h": "Fun with Maps",
    "sub": "The whole year on one map",
    "m": 1,
    "say": [
     "This is the last class of the year, so it’s fun to see how far it went."
    ],
    "sc": [
     {
      "y": "Where we started",
      "x": "Back in January, Joseph and Mary were on their way to Bethlehem.",
      "cam": [
       34.6,
       31.4,
       35.9,
       32.95
      ],
      "pin": [
       [
        "Nazareth",
        "l"
       ],
       [
        "Bethlehem",
        "l"
       ],
       [
        "Jerusalem",
        "r"
       ]
      ],
      "rt": [
       {
        "p": [
         "Nazareth",
         [
          35.49,
          32.5
         ],
         [
          35.56,
          32.15
         ],
         [
          35.47,
          31.88
         ],
         "Jerusalem",
         "Bethlehem"
        ],
        "n": "Joseph and Mary",
        "c": 1,
        "b": 1,
        "f": 2
       }
      ],
      "r": "luke/2:4-7",
      "mi": [
       "Nazareth",
       "Bethlehem"
      ],
      "road": [
       100,
       "That’s about how long the road was going through the Jordan Valley. We’re figuring 20 miles a day."
      ],
      "s": [
       [
        "S. Kent Brown, The Testimony of Luke, BYU Studies",
        "https://byustudies.byu.edu/online-book/the-testimony-of-luke/luke-chapter-2-104"
       ]
      ]
     },
     {
      "y": "Where it ended up",
      "x": "When He was teaching, Jesus never got very far from home. By the end of the book there were members in Antioch, Ephesus, Philippi, Corinth, Rome and a bunch of other places. And John is writing Revelation from a little island in the middle of it.",
      "cam": [
       10,
       29.5,
       40,
       43.5
      ],
      "pin": [
       [
        "Jerusalem",
        "r"
       ],
       [
        "Antioch",
        "r"
       ],
       [
        "Damascus",
        "r"
       ],
       [
        "Ephesus",
        "r"
       ],
       [
        "Corinth",
        "l"
       ],
       [
        "Philippi",
        "t"
       ],
       [
        "Rome",
        "l"
       ],
       [
        "Patmos",
        "b"
       ],
       [
        "Lystra",
        "t"
       ]
      ],
      "rt": [
       {
        "p": [
         "Jerusalem",
         "Antioch",
         "Lystra",
         [
          29.0,
          39.6
         ],
         "Troas",
         "Philippi",
         "Thessalonica",
         "Corinth",
         [
          24.6,
          37.3
         ],
         "Ephesus"
        ],
        "n": "The gospel",
        "c": 0,
        "f": 1
       },
       {
        "p": [
         "Corinth",
         [
          21.2,
          38.1
         ],
         [
          18.2,
          39.3
         ],
         [
          16,
          38.0
         ],
         [
          15.4,
          38.6
         ],
         [
          13,
          40.6
         ],
         "Rome"
        ],
        "n": "The gospel",
        "c": 1,
        "f": 1
       }
      ],
      "r": "rev/1:9"
     }
    ]
   },
   {
    "t": "verse",
    "m": 2,
    "h": "The next time He comes",
    "v": "rev/19:11-13",
    "ask": "",
    "say": [
     "Read this right after Luke 2.",
     "You don’t need to explain it."
    ]
   },
   {
    "t": "compare",
    "m": 3,
    "h": "Two arrivals",
    "cols": [
     "Bethlehem",
     "The Second Coming"
    ],
    "rows": [
     [
      "How He comes",
      "A baby in a manger",
      "On a white horse"
     ],
     [
      "Who sees it",
      "Some shepherds",
      "“Every eye shall see him”"
     ],
     [
      "What they call Him",
      "“A Saviour, which is Christ the Lord”",
      "“King of Kings, and Lord of Lords”"
     ],
     [
      "Is there room",
      "None in the inn",
      "“The tabernacle of God is with men”"
     ]
    ],
    "ask": "Which one is easier for you to picture?",
    "say": [
     "The verses on the right are Revelation 19:11, 1:7, 19:16 and 21:3.",
     "Spend your time on the last one.",
     "When He was born there wasn’t any room for Him, and at the end He comes to live with us."
    ]
   },
   {
    "t": "verse",
    "m": 4,
    "h": "How it ends",
    "v": "rev/21:1-5",
    "ask": "Do you know somebody who needs verse 4 this year?",
    "say": [
     "They don’t have to say who.",
     "For some of them it’ll be themselves."
    ],
    "pic": [
     "earthrise.jpg",
     "The earth rising over the moon",
     "This is the picture the astronauts on Apollo 8 took on Christmas Eve in 1968.",
     "NASA, Bill Anders. Public domain",
     "https://commons.wikimedia.org/wiki/File:NASA-Apollo8-Dec24-Earthrise.jpg"
    ]
   },
   {
    "t": "diff",
    "m": 3,
    "say": [
     "In Revelation 21 the holy city comes down here.",
     "Section 88 says the earth was made for this."
    ],
    "h": "What happens to the earth?",
    "o": "Southern Baptists say the righteous will live forever in heaven with the Lord. Catholics believe the whole universe gets made new.",
    "ol": "What other Christians believe",
    "os": [
     [
      "Baptist Faith and Message (Southern Baptist)",
      "https://bfm.sbc.net/bfm2000/"
     ],
     [
      "Catechism of the Catholic Church, 1047",
      "http://www.scborromeo.org/ccc/para/1047.htm"
     ]
    ],
    "u": "This earth becomes the celestial kingdom. We get to live here, with Him.",
    "v": "dc/88:18-20",
    "x": "There will be a new heaven and a new earth.",
    "who": "Elder Russell M. Nelson",
    "tk": "“The Creation,” April 2000",
    "url": "https://www.churchofjesuschrist.org/study/general-conference/2000/04/the-creation?lang=eng",
    "ask": "What do you hope is still here?",
    "vid": "yWKvQkAJXyU",
    "s": 797,
    "e": 829
   },
   {
    "t": "silence",
    "m": 3,
    "h": "One year",
    "v": "rev/22:16-17",
    "sec": 90,
    "ask": "What did you learn about Jesus this year?",
    "say": [
     "In verse 16 He calls Himself “the bright and morning star.”",
     "Give them ninety seconds, then ask.",
     "If people start bearing testimony, that’s great, just let them."
    ]
   },
   {
    "t": "close",
    "m": 2,
    "h": "Thank you for the year",
    "inv": "Tell one person what you just told us.",
    "v": "rev/22:20-21",
    "next": "Merry Christmas.",
    "say": [
     "Thank them for coming this year."
    ]
   }
  ]
 }
];
var REST = [["2027-04-18", "16", "Matthew 18; Luke 10", "What shall I do to inherit eternal life?", "jury", "Put the priest and the Levite on trial for walking past the guy on the road.", "Who do we walk past, and what’s our excuse?", ["dc/64:9-10", "The Lord says He gets to choose who He forgives, but we have to forgive everybody."], {"h": "Do little children need to be baptized?", "o": "Catholics baptize babies because they believe everybody is born with original sin.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1250", "http://www.scborromeo.org/ccc/para/1250.htm"]], "u": "Little kids don’t need it. Jesus already took care of them, and we baptize at eight when they can choose.", "v": "moro/8:11-12", "x": "little children need no repentance, neither baptism", "who": "Mormon", "tk": "Moroni 8:11", "url": "https://www.churchofjesuschrist.org/study/scriptures/bofm/moro/8?lang=eng&id=p11#p11", "ask": "In Matthew 18 Jesus says to become like a little child. What do kids have that we lose?"}, null, [{"t": "map", "h": "Fun with Maps", "sub": "The road to Jericho", "m": 2, "sc": [{"y": "Jerusalem to Jericho", "x": "Jesus says a man “went down from Jerusalem to Jericho.” He really did go down. Jerusalem is up in the hills, and Jericho is 800 feet lower than the ocean.", "cam": [35.05, 31.6, 35.65, 32.0], "pin": [["Jerusalem", "l"], ["Jericho", "t"], ["Bethany", "b"]], "rt": [{"p": ["Jerusalem", "Jericho"], "n": "The man on the road", "c": 0, "f": 1}], "mi": ["Jerusalem", "Jericho"], "r": "luke/10:30-33", "s": [["Bible Dictionary, “Jericho”", "https://www.churchofjesuschrist.org/study/scriptures/bd/jericho?lang=eng"]]}]}]], ["2027-04-25", "17", "John 7–10", "I am the good shepherd", "text", "Jesus heals a man who was born blind, and everybody argues about it. We’ll do it as a group text.", "What’s one thing you know for sure?", ["3-ne/15:21", "Jesus told the Nephites they were the “other sheep” from John 10."], {"h": "Who are the “other sheep”?", "o": "Jesus says it in John 10:16, and the Bible doesn’t say who they were. In 3 Nephi He says even His disciples in Jerusalem didn’t get it. They thought He meant the Gentiles.", "ol": "What the Bible tells us", "os": [], "u": "He told the Nephites it was them.", "v": "3-ne/15:21", "x": "He also ministered among His “other sheep”", "who": "The First Presidency and the Twelve", "tk": "“The Living Christ,” 2000", "url": "https://www.churchofjesuschrist.org/study/scriptures/the-living-christ-the-testimony-of-the-apostles/the-living-christ-the-testimony-of-the-apostles?lang=eng", "ask": "What does it tell you about Jesus that He went to them too?"}, ["john8.jpg", "A papyrus page with Greek writing", "This is one of the oldest copies of John we have. This page has “I am the light of the world.”", "Papyrus 66. Public domain", "https://commons.wikimedia.org/wiki/File:Papyrus66.jpg"], null], ["2027-05-02", "18", "Luke 12–17; John 11", "Rejoice with me", "seat", "The dad and his two sons each take questions from the class.", "Which son had the bigger problem?", ["dc/18:10-13", "How the Lord feels about one person who comes back."], {"h": "Where do you go right after you die?", "o": "The Westminster Confession says righteous people go straight to heaven and wicked people go to hell, and they wait there for the judgment.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 32 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "Everybody goes to the spirit world first. Righteous people go to paradise, which is a place of rest, and nobody’s final judgment has happened yet.", "v": "alma/40:11-12", "x": "The first station in postmortal life is named paradise.", "who": "Elder Russell M. Nelson", "tk": "“Doors of Death,” April 1992", "url": "https://www.churchofjesuschrist.org/study/general-conference/1992/04/doors-of-death?lang=eng", "ask": "Lazarus was dead for four days. What would you want to ask him?", "vid": "A3pR1eFEhZc", "s": 430, "e": 462}, null, [{"t": "map", "h": "Fun with Maps", "sub": "Getting to Lazarus", "m": 2, "sc": [{"y": "To Bethany", "x": "Lazarus is sick, and Jesus is across the Jordan where John used to baptize. He waits two days before He leaves. When He gets there, Lazarus has been dead four days. The disciples didn’t want Him to go, because people there had just tried to stone Him.", "cam": [35.05, 31.62, 35.7, 32.0], "pin": [["Bethabara", "t", "Bethabara, about here"], ["Bethany", "b"], ["Jerusalem", "t"]], "rt": [{"p": ["Bethabara", "Bethany"], "n": "Jesus", "c": 0, "f": 3}], "mi": ["Bethabara", "Bethany"], "r": "john/11:6-8", "s": [["John 10:40", "https://www.churchofjesuschrist.org/study/scriptures/nt/john/10?lang=eng&id=p40#p40"]]}]}]], ["2027-05-09", "19", "Matthew 19–20; Mark 10; Luke 18", "What lack I yet?", "line", "Some people worked all day and some worked an hour, and they all got paid the same. Was that fair?", "Do we want God to be fair, or do we want Him to be good?", ["alma/22:18", "King Lamoni’s father says he’d give away all his sins to know God."], {"h": "Does marriage end when you die?", "o": "The Catholic Catechism says marriage is part of this life, and that it’s passing away.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1619", "http://www.scborromeo.org/ccc/para/1619.htm"]], "u": "It doesn’t have to. A husband and wife can be sealed in the temple, and they stay married after they die.", "v": "dc/132:46", "x": "salvation is an individual matter, exaltation is a family matter", "who": "Elder Russell M. Nelson", "tk": "“Celestial Marriage,” October 2008", "url": "https://www.churchofjesuschrist.org/study/general-conference/2008/10/celestial-marriage?lang=eng", "ask": "Jesus says “What therefore God hath joined together.” What’s different if God’s the one who does it?"}, null, null], ["2027-05-16", "20", "Matthew 21–23; Mark 11; Luke 19–20; John 12", "Behold, thy King cometh", "locks", "People keep trying to trap Jesus with questions. The class finds how He gets out of each one.", "What question do we ask when we don’t want the real answer?", ["dc/132:15-17", "They ask Him about marriage in heaven. This has a lot more on it."], {"h": "Do we still need temples?", "o": "The Catholic Catechism says Jesus Himself is where God lives with people, and that the end of the temple showed a new age had come.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 586", "http://www.scborromeo.org/ccc/para/586.htm"]], "u": "Jesus called the temple “my house,” and we think He still wants one. The Lord told Joseph Smith to build them again.", "v": "dc/124:39", "x": "The temple lies at the center of strengthening our faith and spiritual fortitude", "who": "President Russell M. Nelson", "tk": "“The Temple and Your Spiritual Foundation,” October 2021", "url": "https://www.churchofjesuschrist.org/study/general-conference/2021/10/47nelson?lang=eng", "ask": "What’s different about how you feel in the temple?", "vid": "_ZiNnsmxr4Y", "s": 258, "e": 284}, null, [{"t": "map", "h": "Fun with History", "sub": "Who’s trying to trap Him?", "m": 2, "sc": [{"y": "Two groups", "x": "The biggest thing they argued about was the Resurrection. The Pharisees believed in it, and in angels, and in a lot of extra rules. The Sadducees were the rich families of priests, and they didn’t believe in any of that. This week they’re all trying to get Jesus.", "cam": [34.6, 31.4, 35.9, 32.3], "pin": [["Jerusalem", "l"]], "s": [["Bible Dictionary, “Pharisees”", "https://www.churchofjesuschrist.org/study/scriptures/bd/pharisees?lang=eng"], ["Bible Dictionary, “Sadducees”", "https://www.churchofjesuschrist.org/study/scriptures/bd/sadducees?lang=eng"]]}]}, {"t": "map", "h": "Fun with Maps", "sub": "The way into Jerusalem", "m": 2, "sc": [{"y": "Up from Jericho", "x": "He comes up the road from Jericho. It’s the same road as the good Samaritan.", "cam": [35.05, 31.6, 35.65, 32.0], "pin": [["Jericho", "t"], ["Bethany", "b"], ["Jerusalem", "l"]], "rt": [{"p": ["Jericho", "Bethany"], "n": "Jesus", "c": 0, "f": 3}], "mi": ["Jericho", "Bethany"], "r": "luke/19:28-29"}, {"y": "Over the Mount of Olives", "x": "He comes over the Mount of Olives on the colt and everybody’s cheering. Then He sees the city, and He cries over it.", "cam": [35.222, 31.764, 35.264, 31.79], "pin": [["Bethany", "b"], ["Bethphage", "r"], ["Mount of Olives", "b"], ["Jerusalem", "l"]], "rt": [{"p": ["Bethany", "Bethphage", "Mount of Olives", "Jerusalem"], "n": "Jesus", "c": 0, "f": 3}], "r": "luke/19:37-41"}]}]], ["2027-05-23", "21", "Joseph Smith—Matthew; Matthew 24–25; Mark 12–13; Luke 21", "The Son of Man shall come", "fact", "Signs of the Second Coming. Is it in the Bible, or did somebody make it up?", "How do you get ready without being scared?", ["js-m/1:4", "Joseph Smith’s translation makes this chapter a lot easier to follow."], {"h": "What do we know about the Second Coming?", "o": "The Assemblies of God teach that the Second Coming includes the rapture, and then Jesus comes back where everybody can see Him.", "ol": "What other Christians believe", "os": [["Assemblies of God, Statement of Fundamental Truths", "https://ag.org/beliefs/statement-of-fundamental-truths"]], "u": "We also believe that Israel gets gathered again and that a city called the New Jerusalem gets built in the Americas.", "v": "a-of-f/1:10", "x": "What if the day of His coming were tomorrow?", "who": "Elder Dallin H. Oaks", "tk": "“Preparation for the Second Coming,” April 2004", "url": "https://www.churchofjesuschrist.org/study/general-conference/2004/04/preparation-for-the-second-coming?lang=eng", "ask": "So what if it was tomorrow? What would you do today?", "vid": "Jnj2USUG_qQ", "s": 606, "e": 635}, null, null], ["2027-05-30", "22", "Matthew 26; Mark 14; John 13", "In remembrance", "speed", "Three short conversations about the sacrament.", "What do you really think about during the sacrament?", ["3-ne/18:6-7", "Jesus did the sacrament again with the Nephites and explained what it’s for."], {"h": "Does the bread turn into Jesus’s body?", "o": "Catholics believe it really becomes His body and blood. Southern Baptists believe it’s a symbol that helps them remember Him.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1376", "http://www.scborromeo.org/ccc/para/1376.htm"], ["Baptist Faith and Message (Southern Baptist)", "https://bfm.sbc.net/bfm2000/"]], "u": "The bread and water are symbols, and we also make a promise when we take them. He promises we’ll always have His Spirit with us.", "v": "3-ne/18:6-7", "x": "The bread and water represent the flesh and blood", "who": "Elder D. Todd Christofferson", "tk": "“The Living Bread Which Came Down from Heaven,” October 2017", "url": "https://www.churchofjesuschrist.org/study/general-conference/2017/10/the-living-bread-which-came-down-from-heaven?lang=eng", "ask": "What are you really promising when you take it?", "vid": "lhzAO0AJCTU", "s": 234, "e": 265}, null, null], ["2027-06-06", "23", "John 14–17", "Continue ye in my love", "shrink", "This is the last long talk Jesus gave the Apostles. We’ll get it down to one word.", "What did He want them to remember after He was gone?", ["dc/130:22", "Jesus prays that they’ll be one like He and the Father are. This verse explains how They’re separate."], {"h": "Does God have a body?", "o": "The Westminster Confession says God doesn’t have a body. The Catholic Catechism calls Him pure spirit.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 2 (Presbyterian)", "https://www.opc.org/wcf.html"], ["Catechism of the Catholic Church, 370", "http://www.scborromeo.org/ccc/para/370.htm"]], "u": "The Father has a body of flesh and bones, and so does Jesus. When we say we’re made in His image, we mean it.", "v": "dc/130:22", "x": "He is personal. He is real. He is individual.", "who": "President Gordon B. Hinckley", "tk": "“The Father, Son, and Holy Ghost,” October 1986", "url": "https://www.churchofjesuschrist.org/study/general-conference/1986/10/the-father-son-and-holy-ghost?lang=eng", "ask": "Jesus says eternal life is knowing God. Is He easier to know if He looks like us?"}, null, null], ["2027-06-13", "24", "Luke 22; John 18", "Not my will, but thine, be done", "there", "You’re Peter, the night Jesus gets arrested.", "What do you do after you’ve let Him down?", ["dc/19:16-19", "Jesus describes Gethsemane Himself."], {"h": "What happened in Gethsemane?", "o": "The Catholic Catechism talks about the cross as the place where Jesus paid for our sins. We believe in the cross too.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 617", "http://www.scborromeo.org/ccc/para/617.htm"]], "u": "It started in the garden. Jesus told Joseph Smith what it was like, and He said He bled from every pore.", "v": "dc/19:16-19", "x": "all the infinite agonies and merciless pains of Gethsemane recurred", "who": "Elder Bruce R. McConkie", "tk": "“The Purifying Power of Gethsemane,” April 1985", "url": "https://www.churchofjesuschrist.org/study/general-conference/1985/04/the-purifying-power-of-gethsemane?lang=eng", "ask": "What does it mean to you that He told us about it Himself?", "vid": "w6X425gT4DQ", "s": 467, "e": 492}, ["gethsemane.jpg", "Very old olive trees in a garden", "These are very old olive trees in the Garden of Gethsemane.", "Photo by Beko, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%D0%9Eld_Olive_trees_in_the_Garden_of_Gethsemane,_01.jpg"], null], ["2027-06-20", "25", "Matthew 27; Mark 15; Luke 23; John 19", "It is finished", "quiet", "We don’t have a game this week. We read it slowly and people say what stands out to them.", "What did you notice that you never noticed before?", ["dc/138:18", "What Jesus was doing while His body was in the tomb."], {"h": "Why don’t we have crosses on our churches?", "o": "A lot of Christians use the cross to show they love Jesus. The Catechism even quotes a hymn to it.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 617", "http://www.scborromeo.org/ccc/para/617.htm"]], "u": "We love what He did there. We talk a lot about Him being alive now, and President Hinckley taught that our lives are supposed to be the symbol.", "v": "3-ne/27:14", "x": "our deep respect and profound admiration for the faith-filled motives and devoted lives", "who": "Elder Jeffrey R. Holland", "tk": "“Lifted Up upon the Cross,” October 2022", "url": "https://www.churchofjesuschrist.org/study/general-conference/2022/10/41holland?lang=eng", "ask": "What would people know about Jesus just from watching you?", "vid": "U01sQ2tEVhY", "s": 167, "e": 196}, ["pilate.jpg", "A broken stone with Latin letters carved in it", "This has Pilate’s name on it, on the second line. They found the stone at Caesarea.", "Photo by Marion Doss, CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Pilate_Inscription.JPG"], [{"t": "map", "h": "Fun with History", "sub": "Who was Pilate?", "m": 2, "sc": [{"y": "AD 26 to 36", "x": "Pilate was the Roman governor. He lived over in Caesarea and came to Jerusalem for the big feasts, and that’s why he’s there. The Jewish court couldn’t put anybody to death without Rome, so they needed him. He tried to hand it off to Herod Antipas, and Herod sent Jesus right back.", "cam": [34.4, 31.4, 35.8, 32.8], "pin": [["Caesarea", "l"], ["Jerusalem", "r"]], "rt": [{"p": ["Caesarea", "Jerusalem"], "n": "Pilate", "c": 3, "f": 1}], "s": [["Bible Dictionary, “Pilate”", "https://www.churchofjesuschrist.org/study/scriptures/bd/pilate?lang=eng"]]}]}]], ["2027-06-27", "26", "Matthew 28; Mark 16; Luke 24; John 20–21", "He is risen", "jury", "Four Gospels and a lot of witnesses. What do they all agree on?", "Whose story would you believe the most, and why?", ["3-ne/11:14-15", "About 2,500 more people saw Him in the Book of Mormon, and each one got to touch His hands."], {"h": "Who saw Jesus after He was resurrected?", "o": "The New Testament has Mary Magdalene, Peter, two men on the road to Emmaus, the Apostles and others.", "ol": "What the Bible tells us", "os": [], "u": "We know about around 2,500 more people in the Americas, and they each got to touch His hands.", "v": "3-ne/11:14-15", "x": "come forward one by one until they had all gone forth", "who": "Elder D. Todd Christofferson", "tk": "“The Resurrection of Jesus Christ,” April 2014", "url": "https://www.churchofjesuschrist.org/study/general-conference/2014/04/the-resurrection-of-jesus-christ?lang=eng", "ask": "Why do you think He did it one at a time?", "vid": "OlQcl_CWops", "s": 304, "e": 325}, null, [{"t": "map", "h": "Fun with Maps", "sub": "The road to Emmaus", "m": 2, "sc": [{"y": "There and back", "x": "Two disciples are walking home on Easter and Jesus starts walking with them, and they don’t know it’s Him. When they figure it out, they turn around and go all the way back to Jerusalem that same night. Luke says it’s about sixty furlongs, so around seven miles each way. Nobody’s sure exactly where Emmaus was, so the map is a good guess.", "cam": [35.0, 31.68, 35.4, 31.9], "pin": [["Jerusalem", "r"], ["Emmaus", "l", "Emmaus, maybe here"]], "rt": [{"p": ["Jerusalem", "Emmaus"], "n": "Two disciples", "c": 1, "f": 2}, {"p": ["Emmaus", "Jerusalem"], "n": "Two disciples", "c": 0, "f": 2}], "r": "luke/24:29-33"}]}]], ["2027-07-04", "27", "Acts 1–5", "Ye shall be witnesses unto me", "locks", "The Apostles get arrested, and an angel lets them out. The class finds the clues.", "What would it take to get you to stop talking about Jesus?", ["js-h/1:40", "Moroni quoted Acts 3 to Joseph Smith the first night he came."], {"h": "What do you do when an Apostle dies?", "o": "Catholics believe the Apostles picked bishops to take their place.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 860", "http://www.scborromeo.org/ccc/para/860.htm"]], "u": "In Acts 1 they called a new Apostle to take the place of Judas. We do the same thing today.", "v": "dc/107:23", "x": "Jesus Christ has once again called Apostles", "who": "The First Presidency and the Twelve", "tk": "Restoration Proclamation, 2020", "url": "https://www.churchofjesuschrist.org/study/scriptures/the-restoration-of-the-fulness-of-the-gospel-of-jesus-christ/a-bicentennial-proclamation-to-the-world?lang=eng", "ask": "How did they know who God wanted?", "vid": "p_tRLiMRJuc", "s": 434, "e": 470}, null, null], ["2027-07-11", "28", "Acts 6–9", "What wilt thou have me to do?", "text", "God tells Ananias to go visit Saul, and Ananias isn’t so sure about it. We’ll do it as a group text.", "Is there somebody you’ve given up on?", ["js-h/1:17", "Stephen saw the Father and the Son, and so did Joseph Smith."], {"h": "Has anybody else seen what Stephen saw?", "o": "Stephen saw Jesus standing on the right hand of God. The Catholic Catechism says not to expect any new public revelation before Jesus comes back.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 66", "http://www.scborromeo.org/ccc/para/66.htm"]], "u": "Joseph Smith saw both of Them in 1820. People were mean to him about it, and he never took it back.", "v": "js-h/1:17", "x": "I knew it, and I knew that God knew it", "who": "Joseph Smith", "tk": "Joseph Smith—History 1:25", "url": "https://www.churchofjesuschrist.org/study/scriptures/pgp/js-h/1?lang=eng&id=p25#p25", "ask": "Have you ever known something and had people not believe you?"}, null, [{"t": "map", "h": "Fun with Maps", "sub": "The road to Damascus", "m": 2, "sc": [{"y": "Jerusalem to Damascus", "x": "Saul gets letters so he can go to Damascus and arrest members of the Church. He was almost there when he saw the light. He walked into Damascus blind, with somebody holding his hand.", "cam": [34.0, 31.2, 37.2, 33.9], "pin": [["Jerusalem", "l"], ["Damascus", "r"]], "rt": [{"p": ["Jerusalem", [36.16, 33.35]], "n": "Saul", "c": 3, "f": 1, "d": 1}, {"p": [[36.16, 33.35], "Damascus"], "n": "Led by the hand", "c": 0, "f": 2}], "mi": ["Jerusalem", "Damascus"], "r": "acts/9:1-8"}]}]], ["2027-07-18", "29", "Acts 10–15", "The word of God grew and multiplied", "line", "Should Gentiles have to keep the law of Moses? The class argues it before we read what happened.", "How does the Church change something like that?", ["od/2:1", "Peter learned the gospel is for everybody, and then it happened again in 1978."], {"h": "How does the Church change something big?", "o": "The Westminster Confession says nothing gets added to the Bible by new revelation. In Acts 15 the Apostles meet, talk about it and make a decision.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 1 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "It still works like Acts 15. In 1978 President Kimball got a revelation that every worthy man could have the priesthood.", "v": "od/2:1", "x": "how willing the Lord is to reveal His mind and will", "who": "President Russell M. Nelson", "tk": "“Revelation for the Church, Revelation for Our Lives,” April 2018", "url": "https://www.churchofjesuschrist.org/study/general-conference/2018/04/revelation-for-the-church-revelation-for-our-lives?lang=eng", "ask": "Has God ever changed your mind about something?", "vid": "a6iINV_p-8E", "s": 459, "e": 481}, null, [{"t": "map", "h": "Fun with Maps", "sub": "Caesarea, Joppa, and then the world", "m": 2, "sc": [{"y": "Caesarea and Joppa", "x": "Cornelius is a Roman soldier. An angel tells him to send for Peter and where he’s staying, so he sends three men to go get him. Peter had his own vision while they were on their way.", "cam": [34.3, 31.6, 35.5, 32.7], "pin": [["Caesarea", "l"], ["Joppa", "l"], ["Jerusalem", "r"]], "rt": [{"p": ["Caesarea", [34.9, 32.28], "Joppa"], "n": "Three men", "c": 1, "f": 3}, {"p": ["Joppa", [34.92, 32.28], "Caesarea"], "n": "Peter", "c": 0, "f": 1}], "mi": ["Caesarea", "Joppa"], "r": "acts/10:3-8"}, {"y": "Paul’s first mission", "x": "Then the Church in Antioch sends out Paul and Barnabas. In Lystra people throw rocks at Paul until they think he’s dead. The next day he gets up and goes to the next town, and later he goes back through Lystra again.", "cam": [29.5, 33.9, 37.2, 38.8], "pin": [["Antioch", "r"], ["Salamis", "b"], ["Paphos", "b"], ["Perga", "l"], ["Antioch 2", "l", "Antioch in Pisidia"], ["Iconium", "t"], ["Lystra", "b"], ["Derbe", "r"]], "rt": [{"p": ["Antioch", "Seleucia", "Salamis", "Paphos", [31.1, 35.9], "Perga", "Antioch 2", "Iconium", "Lystra", "Derbe"], "n": "Paul and Barnabas", "c": 0, "f": 2}, {"p": ["Derbe", "Lystra", "Iconium", "Antioch 2", "Perga", "Attalia", [31.5, 36.1], [34.6, 35.95], "Antioch"], "n": "Going back", "c": 1, "f": 1}], "r": "acts/14:19-21"}]}]], ["2027-07-25", "30", "Acts 16–21", "Called to preach the gospel", "there", "Paul’s missionary trips. You pick where he goes and then find out what happened.", "What do you do when things don’t work out the way you planned?", ["dc/22:1-4", "Paul baptized some people again in Acts 19. In 1830 people wanted to know if they had to get baptized again to join the Church, and this is the answer."], {"h": "How do you get the Holy Ghost?", "o": "Southern Baptists teach that the Holy Spirit comes when you’re born again. Catholics have confirmation, where somebody lays hands on you.", "ol": "What other Christians believe", "os": [["Baptist Faith and Message (Southern Baptist)", "https://bfm.sbc.net/bfm2000/"], ["Catechism of the Catholic Church, 1288", "http://www.scborromeo.org/ccc/para/1288.htm"]], "u": "In Acts 19 Paul puts his hands on people and they receive the Holy Ghost. We still do it that way, and He can be with you all the time.", "v": "dc/33:15", "x": "we differed in mode of baptism, and the gift of the Holy Ghost", "who": "Joseph Smith, when the US president asked how we’re different", "tk": "quoted by Elder David A. Bednar, “Receive the Holy Ghost,” October 2010", "url": "https://www.churchofjesuschrist.org/study/general-conference/2010/10/receive-the-holy-ghost?lang=eng", "ask": "When have you felt Him the most?", "vid": "QtOzMDY4Iow", "s": 16, "e": 59}, ["ephesus.jpg", "A huge stone theater built into a hill", "This is the theater in Ephesus. In Acts 19 a mob rushed into it because of Paul.", "Photo by Bernard Gagnon, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Ephesus_-_Ancient_Greek_theatre.jpg"], [{"t": "map", "h": "Fun with Maps", "sub": "Paul’s second mission", "m": 2, "sc": [{"y": "He keeps going", "x": "Paul wants to go preach in Asia and the Spirit says no. He tries Bithynia and the Spirit says no again. So he gets to Troas, and then he has a vision of a man asking him to come to Macedonia. That’s where he goes.", "cam": [22, 35.3, 37.5, 42.5], "pin": [["Antioch", "r"], ["Derbe", "b"], ["Lystra", "t"], ["Troas", "l"], ["Philippi", "t"]], "rt": [{"p": ["Antioch", "Tarsus", "Derbe", "Lystra", [30.5, 38.9], [29.0, 39.6], "Troas"], "n": "Paul and Silas", "c": 0, "f": 2}, {"p": ["Troas", [25.55, 40.45], "Neapolis", "Philippi"], "n": "To Macedonia", "c": 1, "f": 1}], "r": "acts/16:6-12"}, {"y": "Through Greece and home", "x": "He gets beaten and thrown in jail in Philippi, run out of Thessalonica, and followed to Berea. Then he goes to Athens, and he stays in Corinth for a year and a half.", "cam": [20.5, 31.2, 38, 42.3], "pin": [["Philippi", "r"], ["Thessalonica", "b"], ["Berea", "l"], ["Athens", "r"], ["Corinth", "l"], ["Ephesus", "r"], ["Caesarea", "r"], ["Antioch", "r"]], "rt": [{"p": ["Philippi", "Thessalonica", "Berea", [22.75, 40.1], [23.6, 39.0], [24.2, 37.8], "Athens", "Corinth"], "n": "Paul", "c": 0, "f": 1}, {"p": ["Corinth", "Cenchreae", [24.6, 37.4], [26.6, 37.8], "Ephesus", [27.0, 36.9], [28.2, 35.7], [32, 34.2], "Caesarea"], "n": "Sailing home", "c": 1, "k": "sea", "f": 1}, {"p": ["Caesarea", "Antioch"], "n": "Paul", "c": 1, "f": 1}], "r": "acts/18:9-11"}]}]], ["2027-08-01", "31", "Acts 22–28", "Be of good cheer", "seat", "Paul is in chains and the king wants to hear his story. The class asks him questions.", "King Agrippa was “almost” a Christian. What does that mean?", ["js-h/1:24-25", "Joseph Smith said he felt a lot like Paul here."], {"h": "Do you have to be baptized to be saved?", "o": "Catholics say yes, like we do. Southern Baptists say it’s an act of obedience that shows you already believe.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1277", "http://www.scborromeo.org/ccc/para/1277.htm"], ["Baptist Faith and Message (Southern Baptist)", "https://bfm.sbc.net/bfm2000/"]], "u": "In Acts 22 Paul gets told to be baptized and wash away his sins. We believe it’s how you get in, and that everybody old enough to choose needs it.", "v": "2-ne/31:17", "x": "Our baptism and confirmation is the gateway into His kingdom.", "who": "Elder Robert D. Hales", "tk": "“The Covenant of Baptism,” October 2000", "url": "https://www.churchofjesuschrist.org/study/general-conference/2000/10/the-covenant-of-baptism-to-be-in-the-kingdom-and-of-the-kingdom?lang=eng", "ask": "What do you remember about your baptism?", "vid": "w4E8Y7DioEM", "s": 927, "e": 955}, null, [{"t": "map", "h": "Fun with Maps", "sub": "Paul’s trip to Rome", "m": 2, "sc": [{"y": "The shipwreck", "x": "Paul is a prisoner on a ship, and he tells them if they keep going they’re going to wreck. They didn’t listen. They got blown around for two weeks and wrecked on Malta, and all 276 people lived.", "cam": [12, 30.5, 37.5, 41], "pin": [["Caesarea", "r"], ["Sidon", "r"], ["Myra", "t"], ["Fair Havens", "b"], ["Malta", "l"]], "rt": [{"p": ["Caesarea", "Sidon", [35.0, 35.0], [34.9, 36.0], [32.3, 36.2], "Myra", [28.1, 36.4], [27.2, 35.9], [26.5, 35.0], "Fair Havens"], "n": "", "c": 1, "k": "sea", "f": 1}, {"p": ["Fair Havens", [23.4, 34.5], [19.5, 34.6], "Malta"], "n": "The storm", "c": 0, "k": "sea", "f": 1}], "r": "acts/27:9-11", "s": [["Acts 27", "https://www.churchofjesuschrist.org/study/scriptures/nt/acts/27?lang=eng"]]}, {"y": "Rome", "x": "Three months later they get on another ship. When Paul gets close to Rome, members come out to meet him, and he thanks God.", "cam": [10, 35, 18.5, 43], "pin": [["Malta", "r"], ["Syracuse", "r"], ["Rhegium", "r"], ["Puteoli", "r"], ["Rome", "l"]], "rt": [{"p": ["Malta", "Syracuse", [15.5, 37.7], "Rhegium", [15.55, 38.4], [14.6, 39.9], "Puteoli"], "n": "", "c": 1, "k": "sea", "f": 1}, {"p": ["Puteoli", "Rome"], "n": "Paul", "c": 0, "f": 1}], "r": "acts/28:11-16"}]}]], ["2027-08-08", "32", "Romans 1–6", "The power of God unto salvation", "shrink", "Paul explains faith, grace and works. We’ll get it down to one sentence.", "How would you explain grace to your roommate?", ["2-ne/25:23", "This is the verse everybody quotes about grace."], {"h": "Are we saved by grace or by what we do?", "o": "The Westminster Confession says it’s faith alone, and that real faith always comes with other good things too. It’s closer to what we believe than people think.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 11 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "We can’t save ourselves. It’s Jesus who saves us, and we keep the commandments because we love Him and want to be like Him.", "v": "2-ne/25:23", "x": "The grace of God is our great and everlasting hope.", "who": "President Dieter F. Uchtdorf", "tk": "“The Gift of Grace,” April 2015", "url": "https://www.churchofjesuschrist.org/study/general-conference/2015/04/the-gift-of-grace?lang=eng", "ask": "How would you explain grace to your roommate?", "vid": "hbypUwECb8E", "s": 315, "e": 347}, null, [{"t": "map", "h": "Fun with Maps", "sub": "A letter to people he hadn’t visited yet", "m": 2, "sc": [{"y": "Corinth to Rome", "x": "Paul had never been to Rome when he wrote this, but there were already members there. He wrote it from Corinth, and he wanted to come see them after he took the donation to Jerusalem.", "cam": [10, 29.5, 38, 44], "pin": [["Corinth", "r"], ["Rome", "l"], ["Jerusalem", "r"]], "rt": [{"p": ["Corinth", [21.2, 38.1], [18.2, 39.3], [16, 38.0], [15.4, 38.6], [13, 40.6], "Rome"], "n": "The letter", "c": 0, "k": "sea", "keep": 1, "f": 1}, {"p": ["Corinth", [23.4, 36.1], [28, 34.5], [34.2, 32.4], "Jerusalem"], "n": "Paul", "c": 1, "k": "sea", "f": 1}], "r": "rom/15:25-28", "s": [["Bible Dictionary, “Pauline Epistles”", "https://www.churchofjesuschrist.org/study/scriptures/bd/pauline-epistles?lang=eng"]]}]}]], ["2027-08-15", "33", "Romans 7–16", "Overcome evil with good", "draft", "Romans 8 has a list of things that can’t separate us from God’s love. Pick the one you needed to hear.", "What have you worried might separate you from Him?", ["dc/84:37-38", "Paul says we’re “joint-heirs with Christ.” The Lord explains what that means."], {"h": "Can we really become like God?", "o": "The Catholic Catechism quotes early Christians who said Jesus became a man so that we could become like God.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 460", "http://www.scborromeo.org/ccc/para/460.htm"]], "u": "We think Paul meant it when he said we’re joint-heirs with Christ. If we’re His kids, we can grow up to be like Him.", "v": "dc/84:37-38", "x": "prepare us to realize our destiny as sons and daughters of God", "who": "Elder Dallin H. Oaks", "tk": "“Apostasy and Restoration,” April 1995", "url": "https://www.churchofjesuschrist.org/study/general-conference/1995/04/apostasy-and-restoration?lang=eng", "ask": "What do you want to be like Him in first?", "vid": "-65gxCawxEA", "s": 621, "e": 652}, null, null], ["2027-08-22", "34", "1 Corinthians 1–7", "Be perfectly joined together", "box", "The Saints in Corinth sent Paul their questions, and he answered them. Send us yours by Friday.", "What do people at church argue about that doesn’t matter?", ["dc/38:27", "The Lord says if we aren’t one, we aren’t His."], {"h": "Is your body a good thing?", "o": "The Westminster Confession says everybody’s body will be raised up at the last day, and we agree.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 32 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "We go a little further. Getting a body is one of the big reasons we came here, and the Lord says your spirit and your body together are your soul.", "v": "dc/88:15", "x": "a physical body is so central to the Father’s plan of happiness", "who": "Elder David A. Bednar", "tk": "“We Believe in Being Chaste,” April 2013", "url": "https://www.churchofjesuschrist.org/study/general-conference/2013/04/we-believe-in-being-chaste?lang=eng", "ask": "Paul calls your body a temple. How would you treat it differently if you believed that?"}, null, [{"t": "map", "h": "Fun with Maps", "sub": "Where he wrote it", "m": 2, "sc": [{"y": "Ephesus to Corinth", "x": "The members in Corinth were fighting with each other. Paul’s across the water in Ephesus, so he writes them a letter.", "cam": [20.5, 35.5, 31, 42], "pin": [["Ephesus", "r"], ["Corinth", "l"], ["Athens", "t"]], "rt": [{"p": ["Ephesus", [26.6, 37.8], [24.6, 37.4], "Cenchreae", "Corinth"], "n": "The letter", "c": 0, "k": "sea", "f": 1}], "mi": ["Ephesus", "Corinth"], "r": "1-cor/16:8-9", "s": [["Bible Dictionary, “Pauline Epistles”", "https://www.churchofjesuschrist.org/study/scriptures/bd/pauline-epistles?lang=eng"]], "nt": 1}]}]], ["2027-08-29", "35", "1 Corinthians 8–13", "Ye are the body of Christ", "sketch", "Somebody draws charity from chapter 13, and they can’t use hearts.", "If the Church is a body, what part are you?", ["moro/7:45-48", "Mormon talks about charity too, and he says how to get it."], {"h": "Do people still get spiritual gifts?", "o": "The Catholic Catechism says yes, and so do the Assemblies of God. Presbyterians say God’s old ways of revealing things have stopped.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 800", "http://www.scborromeo.org/ccc/para/800.htm"], ["Assemblies of God, Statement of Fundamental Truths", "https://ag.org/beliefs/statement-of-fundamental-truths"], ["Westminster Confession, chapter 1 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "We say yes too, and that you’ve got at least one. Lots of them are quiet, like being able to believe.", "v": "dc/46:11-12", "x": "Faith is a spiritual gift. So is personal revelation.", "who": "Elder Dallin H. Oaks", "tk": "“Spiritual Gifts,” Ensign, September 1986", "url": "https://www.churchofjesuschrist.org/study/ensign/1986/09/spiritual-gifts?lang=eng", "ask": "What gift do you see in the person next to you?"}, null, null], ["2027-09-05", "36", "1 Corinthians 14–16", "In Christ shall all be made alive", "fact", "Baptism for the dead and the Resurrection. What did Paul really say?", "What’s different if the Resurrection is literally true?", ["dc/128:15-18", "Paul mentions baptism for the dead once. Joseph Smith explains it."], {"h": "What about people who never heard of Jesus?", "o": "The Catholic Catechism says death is the end of the time when you can accept Him or turn Him down.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1021", "http://www.scborromeo.org/ccc/para/1021.htm"]], "u": "They get to hear about Him in the spirit world, and we get baptized for them. Paul mentions it in 1 Corinthians 15:29.", "v": "dc/128:15", "x": "We are baptized for the dead because we know that they will rise.", "who": "Elder D. Todd Christofferson", "tk": "“The Redemption of the Dead and the Testimony of Jesus,” October 2000", "url": "https://www.churchofjesuschrist.org/study/general-conference/2000/10/the-redemption-of-the-dead-and-the-testimony-of-jesus?lang=eng", "ask": "Who in your family would you want to do that for?", "vid": "fvQ-gI4ihKc", "s": 222, "e": 250}, null, null], ["2027-09-12", "37", "2 Corinthians 1–7", "Be ye reconciled to God", "speed", "Three short conversations about fixing things with people.", "Is there somebody you need to talk to first?", ["2-ne/10:24", "Jacob talks about getting right with God and what saves us."], {"h": "What does God look at when He judges us?", "o": "The Westminster Confession says people get judged and go to heaven or hell. Paul says we’ll all stand in front of Christ.", "ol": "What other Christians believe", "os": [["Westminster Confession, chapter 33 (Presbyterian)", "https://www.opc.org/wcf.html"]], "u": "It’s about who you’ve turned into. The Lord says people get what they’re willing to receive.", "v": "dc/88:32", "x": "the gospel of Jesus Christ challenges us to become something", "who": "Elder Dallin H. Oaks", "tk": "“The Challenge to Become,” October 2000", "url": "https://www.churchofjesuschrist.org/study/general-conference/2000/10/the-challenge-to-become?lang=eng", "ask": "What are you turning into?", "vid": "-6l-G12fumg", "s": 22, "e": 53}, null, null], ["2027-10-17", "42", "1 and 2 Thessalonians", "Perfect that which is lacking", "fact", "What Paul told them about the falling away and the Second Coming, and what people get wrong about it.", "If you knew Jesus was coming back soon, what would you do this week?", ["js-h/1:19", "Paul said there’d be a falling away first. This is what Jesus told Joseph Smith about it."], {"h": "Did the Church Jesus started get lost?", "o": "The Catholic Catechism says His Church can’t be destroyed and that it’s still here through the pope and the bishops.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 869", "http://www.scborromeo.org/ccc/para/869.htm"]], "u": "Paul said there’d be a falling away first. We believe the authority was gone and had to be brought back, and there were still a lot of good Christians that whole time.", "v": "js-h/1:19", "x": "the time was ripe for the restoration of the gospel", "who": "President Gordon B. Hinckley", "tk": "“At the Summit of the Ages,” October 1999", "url": "https://www.churchofjesuschrist.org/study/general-conference/1999/10/at-the-summit-of-the-ages?lang=eng", "ask": "Who are some good Christians from back then that you’re thankful for?", "vid": "pE0BokXXGmQ", "s": 509, "e": 537}, null, [{"t": "map", "h": "Fun with Maps", "sub": "He couldn’t go back", "m": 2, "sc": [{"y": "Corinth to Thessalonica", "x": "Paul got run out of Thessalonica after a few weeks, and the members there were brand new. He wanted to go back and couldn’t, so he wrote to them from Corinth.", "cam": [20, 36.8, 26.5, 41.8], "pin": [["Thessalonica", "t"], ["Berea", "l"], ["Athens", "r"], ["Corinth", "l"]], "rt": [{"p": ["Thessalonica", "Berea", [22.75, 40.1], [23.6, 39.0], [24.2, 37.8], "Athens", "Corinth"], "n": "Paul", "c": 1, "f": 1}, {"p": ["Corinth", "Thessalonica"], "n": "The letters", "c": 0, "f": 1}], "mi": ["Corinth", "Thessalonica"], "r": "acts/17:1-10", "s": [["Bible Dictionary, “Pauline Epistles”", "https://www.churchofjesuschrist.org/study/scriptures/bd/pauline-epistles?lang=eng"]]}]}]], ["2027-10-24", "43", "1 and 2 Timothy; Titus; Philemon", "Be thou an example of the believers", "jury", "Philemon’s servant ran away, and now he’s back with a letter from Paul. The class decides what he should do.", "What do you do when somebody who hurt you comes back?", ["a-of-f/1:5", "This is how people get called in the Church, and it’s how Timothy got called too."], {"h": "Why doesn’t our bishop get paid?", "o": "Catholic priests in the Latin Church usually don’t marry, and it’s their whole life. That’s a big sacrifice.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1579", "http://www.scborromeo.org/ccc/para/1579.htm"]], "u": "Our bishop has a regular job. Somebody with authority calls you and lays their hands on you, the way it worked with Timothy.", "v": "a-of-f/1:5", "x": "The Church has no professional clergy.", "who": "President Boyd K. Packer", "tk": "“The Weak and the Simple of the Church,” October 2007", "url": "https://www.churchofjesuschrist.org/study/general-conference/2007/10/the-weak-and-the-simple-of-the-church?lang=eng", "ask": "What calling scared you the most?", "vid": "BWW1nhHs6JA", "s": 207, "e": 233}, null, null], ["2027-10-31", "44", "Hebrews 1–6", "Come boldly unto the throne of grace", "shrink", "Jesus knows what it’s like to be tempted. We’ll get that down to one word.", "Why does Paul say we can come to Him boldly?", ["alma/7:11-13", "This is how Jesus knows how to help us."], {"h": "Did God make other worlds?", "o": "Hebrews 1 says God made the “worlds” through Jesus. The Bible doesn’t really say any more about it.", "ol": "What the Bible tells us", "os": [], "u": "God showed Moses that He made so many worlds they can’t be counted, and He made them through His Son.", "v": "moses/1:33", "x": "God Himself said we are the reason He created the universe!", "who": "President Dieter F. Uchtdorf", "tk": "“You Matter to Him,” October 2011", "url": "https://www.churchofjesuschrist.org/study/general-conference/2011/10/you-matter-to-him?lang=eng", "ask": "With all those worlds, how does it feel that He knows your name?", "vid": "tkbCl4lpOIs", "s": 232, "e": 263}, null, null], ["2027-11-07", "45", "Hebrews 7–13", "An high priest of good things to come", "draft", "Hebrews 11 is a list of people with faith. Pick the one you’d want to be like.", "Whose faith do you need right now?", ["dc/107:2-4", "Why we call it the Melchizedek Priesthood."], {"h": "Who gets to have the priesthood?", "o": "The Catholic Catechism says Christ is the only true priest, and their priests are His ministers.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 1545", "http://www.scborromeo.org/ccc/para/1545.htm"]], "u": "It’s His priesthood, and He shares it. Any worthy man can have it, and women use His power and authority too in the temple and in their callings.", "v": "dc/107:2-4", "x": "These senior Apostles received that authority from the Savior Himself.", "who": "President Dallin H. Oaks", "tk": "“The Melchizedek Priesthood and the Keys,” April 2020", "url": "https://www.churchofjesuschrist.org/study/general-conference/2020/04/36oaks?lang=eng", "ask": "When has a priesthood blessing helped you?", "vid": "odw3lrqxZCs", "s": 146, "e": 176}, null, null], ["2027-11-14", "46", "James", "Be ye doers of the word", "line", "Agree or disagree: faith, works, and what we say about people.", "What do you believe that you aren’t really doing?", ["js-h/1:11-13", "James 1:5, and what happened when Joseph Smith tried it."], {"h": "Can you ask God and really get an answer?", "o": "James says if you need wisdom, ask God, and He’ll give it to you.", "ol": "What the Bible tells us", "os": [], "u": "A 14-year-old read that verse and tried it, and he saw the Father and the Son. We believe God will answer you too.", "v": "js-h/1:13", "x": "God gives us the pattern for success, happiness, and joy", "who": "President Russell M. Nelson", "tk": "“Hear Him,” April 2020", "url": "https://www.churchofjesuschrist.org/study/general-conference/2020/04/45nelson?lang=eng", "ask": "How do you know when it’s Him?", "vid": "tMRm1NfpQYQ", "s": 496, "e": 527}, null, null], ["2027-11-21", "47", "1 and 2 Peter", "Joy unspeakable and full of glory", "speed", "Peter says to always be ready to explain why you believe. Everybody gets three tries.", "Why do you believe?", ["dc/138:5-11", "Joseph F. Smith was reading 1 Peter when he had his vision of the spirit world."], {"h": "What was Jesus doing while His body was in the tomb?", "o": "Peter says He preached to the spirits in prison. The Catholic Catechism says He went to the dead and freed the righteous people who’d been waiting for Him.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 633", "http://www.scborromeo.org/ccc/para/633.htm"]], "u": "President Joseph F. Smith was reading Peter in 1918 when he saw it. Jesus got the righteous spirits organized and sent them to teach everybody else.", "v": "dc/138:29-30", "x": "How grateful I am to know where my precious Barbara is", "who": "President M. Russell Ballard", "tk": "“The Vision of the Redemption of the Dead,” October 2018", "url": "https://www.churchofjesuschrist.org/study/general-conference/2018/10/the-vision-of-the-redemption-of-the-dead?lang=eng", "ask": "Who do you hope is over there teaching right now?", "vid": "gVB-zDlY53I", "s": 857, "e": 895}, null, null], ["2027-11-28", "48", "1–3 John; Jude", "God is love", "make", "We write a short letter to somebody who needs one, and then we send it.", "Who needs to hear that you love them?", ["moro/7:48", "John and Mormon both say we’ll be like Jesus when He comes."], {"h": "Do we have a Mother in Heaven?", "o": "The Catholic Catechism says God isn’t a man or a woman, but that both of them show us something about Him.", "ol": "What other Christians believe", "os": [["Catechism of the Catholic Church, 370", "http://www.scborromeo.org/ccc/para/370.htm"]], "u": "We have heavenly parents, a Father and a Mother. We don’t know a lot about Her, and we pray to our Father the way Jesus did.", "v": "", "x": "The doctrine of a Heavenly Mother comes by revelation", "who": "Elder Dale G. Renlund", "tk": "“Your Divine Nature and Eternal Destiny,” April 2022", "url": "https://www.churchofjesuschrist.org/study/general-conference/2022/04/36renlund?lang=eng", "ask": "John says we’ll be like Him when He comes. What does it mean to you that you have parents there?", "vid": "ygSipBAqL_E", "s": 147, "e": 171}, null, null], ["2027-12-05", "49", "Revelation 1–5", "Glory, and power, be unto the Lamb", "sketch", "John describes what he saw, and somebody has to draw it.", "What did John want those people to know?", ["dc/77:1-2", "Joseph Smith asked what the symbols mean, and these are the answers he got."], {"h": "Are there animals in heaven?", "o": "John saw four beasts in heaven. In Joseph Smith’s day a lot of Christians said the beasts in Revelation stood for kingdoms.", "ol": "What other Christians believe", "os": [["Joseph Smith Papers, introduction to the April 8, 1843 discourse", "https://www.josephsmithpapers.org/paper-summary/discourse-8-april-1843-as-reported-by-william-clayton/1"]], "u": "Section 77 says the beasts are there to show us that people and animals are both happy in heaven. In 1843 Joseph Smith also said John really saw animals there, praising God.", "v": "dc/77:3", "x": "John saw curious looking beasts in heaven", "who": "Joseph Smith", "tk": "April 8, 1843, written down by William Clayton", "url": "https://www.josephsmithpapers.org/paper-summary/discourse-8-april-1843-as-reported-by-william-clayton/2", "ask": "What pet do you hope is there?"}, null, [{"t": "map", "h": "Fun with Maps", "sub": "Seven churches", "m": 2, "sc": [{"y": "Patmos", "x": "John is on a little island called Patmos when he sees all this.", "cam": [19, 31, 38, 42], "pin": [["Patmos", "l"], ["Jerusalem", "r"]], "r": "rev/1:9", "s": [["Bible Dictionary, “Patmos”", "https://www.churchofjesuschrist.org/study/scriptures/bd/patmos?lang=eng"]]}, {"y": "Seven churches", "x": "He’s told to send it to seven churches. The Lord names them in this order, and on a map it pretty much makes a loop.", "cam": [26.0, 37.0, 29.9, 39.6], "pin": [["Patmos", "r"], ["Ephesus", "l"], ["Smyrna", "l"], ["Pergamum", "r"], ["Thyatira", "r"], ["Sardis", "r"], ["Philadelphia", "r"], ["Laodicea", "b"]], "rt": [{"p": ["Patmos", "Ephesus", "Smyrna", "Pergamum", "Thyatira", "Sardis", "Philadelphia", "Laodicea"], "n": "John’s letter", "c": 0, "f": 1}], "r": "rev/1:10-11"}]}]], ["2027-12-12", "50", "Revelation 6–14", "They overcame by the blood of the Lamb", "locks", "The class figures out the symbols in Revelation, using section 77.", "Who wins, and how?", ["dc/133:36", "The Lord says the angel in Revelation 14 has already come."], {"h": "Who’s the angel in Revelation 14?", "o": "John saw an angel flying through heaven with the gospel for everybody. He doesn’t say who it is.", "ol": "What the Bible tells us", "os": [], "u": "The Lord says that angel has already come. That’s the gold angel on top of a lot of our temples.", "v": "dc/133:36", "x": "That angel has come. His name is Moroni.", "who": "President Gordon B. Hinckley", "tk": "“Stay the Course, Keep the Faith,” October 1995", "url": "https://www.churchofjesuschrist.org/study/general-conference/1995/10/stay-the-course-keep-the-faith?lang=eng", "ask": "The angel had it for “every nation.” Who do you know that hasn’t heard it yet?"}, null, null]];
