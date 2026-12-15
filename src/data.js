export const navigation = [
  { label: "Home", to: "/" },
  { label: "Cybersimman things", to: "/cybersimman-things" },
  { label: "Experience", to: "/experience" },
  { label: "Books", to: "/books" },
  { label: "Series", to: "/series" },
  { label: "Lecturer", to: "/lecturer" },
  { label: "Seminars", to: "/seminars" },
  { label: "Interviews", to: "/interviews" },
  { label: "Platforms", to: "/platforms" },
  { label: "Contact", to: "/contact" },
];

export const contactEmail = "enarasimhan@gmail.com";
export const publicAsset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const profile = {
  name: "CyberSimman",
  title:
    "Independent Journalist · Technology Blogger · Columnist · Author · Guest Lecturer",
  tagline: "Chronicler of the web and AI.",
  introduction:
    "For over 25 years, the internet has been my journalistic beat. I write about the web, technology and artificial intelligence in Tamil—with curiosity, context and a critical eye.",
  skills: [
    "Blogging",
    "New Media",
    "Social Media",
    "History of Internet",
    "Feature Writing",
    "Reporting",
    "Copy editing",
  ],
};

export const principles = [
  "My literary interest brought me to journalism. I wanted to be a writer and a journalist; I have become a web writer, and now want to give my voice as an AI critic.",
  "Moving from literary interest to web technology was a major turning point, but I have not left literature behind. Its techniques, questions and social concern continue to shape how I write about technology.",
  "A literary and socially conscious approach helps me look beyond the technical surface—to the social, economic and philosophical forces around technology.",
  "I see it as part of my journalism to document services that bring technology to the public and the pioneers who make that possible.",
];

const bookEntries = [
  {
    title: "Computer Pengal",
    subtitle: "Women who shaped computing",
    image: publicAsset("images/computer%20pengal.jpg"),
    description: [
      "This book will leave you amazed and transform your perspective on the history of computing. While the history of computers and the achievements within the field are often presented primarily from a male-centric viewpoint, this book highlights the stories of remarkable women who played pivotal roles in the origin and development of computers.",
      "Beginning with Ada Lovelace, the world’s first programmer, the book explores the history of women who served as “human computers” long before the advent of electronic computing machines, and continues by introducing the women who made significant contributions to the creation of modern computers.",
      "It points out that these women are not as widely recognized as figures like Bill Gates or Steve Jobs, while detailing their indispensable contributions to the field.",
      "The history of the women behind the ENIAC computer reveals a sobering reality: despite their contributions being equal to those of their male counterparts, these women have often been relegated to mere footnotes in history. It is a profound tragedy that these female software pioneers, who were instrumental in the creation of the first electronic computer, were for a long time perceived merely as “models” posed in front of the machines.",
      "Beyond the ENIAC, women computer scientists also played major roles in the development of subsequent systems, including the UNIVAC. It was women who developed the foundational algorithms for internet search—the very precursors to what we now know as Google.",
      "While many in the tech world readily sing the praises of Bill Gates, few speak of Ada Lovelace or Ida Rhodes. Similarly, when discussing pioneers in software, names like Margaret Hamilton and Barbara Liskov are often left unmentioned.",
      "Furthermore, figures such as Karen Spärck Jones and Elizabeth Feinler remain largely unknown and unacknowledged. This book introduces these female pioneers who played pivotal roles in the development of computers and the internet.",
      "In these pages, you will learn about women like Margaret Hamilton, who created the software for the spacecraft that carried humans to the moon, and Elizabeth Feinler, a pioneer who paved the way for Google search, among many others.",
      "This may well be the first time that many of these women have been featured in articles written in Tamil. This book is a compilation of a series that originally appeared on the online portal YourStory Tamil.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/computer-pengal-%E0%AE%95%E0%AE%AE%E0%AF%8D%E0%AE%AA%E0%AF%8D%E0%AE%AF%E0%AF%82%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%B0%E0%AF%8D-%E0%AE%AA%E0%AF%86%E0%AE%A3%E0%AF%8D%E0%AE%95%E0%AE%B3%E0%AF%8D-cybersimman-%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D",
  },
  {
    title: "AI Oru Eliya Arimugam",
    subtitle: "An accessible introduction to artificial intelligence",
    image: publicAsset("images/AI%20oru%20eliya%20arimugam.jpg"),
    description: [
      "This book explores the origins and history of Artificial Intelligence (AI). It examines the impact and reach of AI technology by detailing its applications across diverse fields, including education, finance, law, policing, psychology, and sports.",
      "Beyond tracing the history of AI, the book discusses key milestones and the challenges encountered along its developmental path. Against this historical backdrop, it provides an accessible explanation of the primary types of AI, as well as subfields such as machine learning and deep learning.",
      "The book addresses a range of fundamental questions, from “What is AI?” to “Could AI pose a threat to the future of humanity?” It also explains the concept of algorithms.",
      "It highlights the contributions of numerous pioneers, starting with the creator of the first artificial neuron. A notable strength of the book is its ability to simplify complex technical concepts such as Markov chains that are essential for understanding AI.",
      "The text includes fascinating details, such as Alan Turing’s early work in drafting a chess-playing computer program on paper, and discusses the “Turing Test,” a foundational concept in the development of modern AI.",
      "The second part of this two-volume work explores the contributions of earlier thinkers, including the mathematical genius Leibniz, who offered philosophical insights that shaped the evolution of AI. It also examines the influence of AI technology across a wide spectrum of areas, ranging from archaeology to fundraising.",
      "Furthermore, the book raises critical questions regarding the role of AI in policing and highlights the potential risks associated with facial recognition technology. This book is a compilation of articles that originally appeared as a series in the digital editions of Dinamalar Pattam and Hindu Tamil Thisai.",
      "At a time when AI is a topic of discussion everywhere, this book helps in understanding its history and fundamental principles.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/ai-or-eliya-arimugam-%E0%AE%8F%E0%AE%90-%E0%AE%93%E0%AE%B0%E0%AF%8D-%E0%AE%8E%E0%AE%B3%E0%AE%BF%E0%AE%AF-%E0%AE%85%E0%AE%B1%E0%AE%BF%E0%AE%AE%E0%AF%81%E0%AE%95%E0%AE%AE%E0%AF%8D-cybersimman%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D-%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D",
  },
  {
    title: "ChatGPT Saritham",
    subtitle: "The story of chatbots and ChatGPT",
    image: publicAsset("images/chatgpt%20sarithiram.jpg"),
    description: [
      "As the title suggests, this book chronicles the history of the AI chatbot, ChatGPT. It covers not only ChatGPT but also its predecessors, starting with ELIZA, the very first chatbot, and explores the evolution of various other chatbots.",
      "The book explains how ChatGPT came to be capable of conversing in a remarkably human-like manner while delving into the underlying technology and its inherent limitations.",
      "It also discusses the parent company behind ChatGPT and posits that the chatbot is, in essence, a “stochastic parrot.” It highlights the tendency of such models to produce nonsensical or random output (“hallucinations”) and examines the various complex issues surrounding chatbots.",
      "Furthermore, the book covers competitors to ChatGPT and sheds light on Google’s research contributions—specifically the development of the “Transformer” architecture, which serves as the foundational technology for these systems.",
      "The second part of the book reveals that chatbots like ChatGPT did not emerge overnight; rather, they are the result of a long history and numerous pioneering efforts.",
      "Readers can learn about the origins of ELIZA, as well as various other types of chatbots, including voice-based and messaging-based bots. A unique feature of this book is its exploration of diverse chatbots, such as those designed for humanitarian aid to refugees.",
      "This book is a compilation of a series of articles originally published in the digital edition of Hindu Tamil Thisai and Tamil YourStory.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/chatgpt-saritham-%E0%AE%9A%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9C%E0%AE%BF%E0%AE%AA%E0%AE%BF%E0%AE%9F%E0%AE%BF-%E0%AE%9A%E0%AE%B0%E0%AE%BF%E0%AE%A4%E0%AE%AE%E0%AF%8D-cybersimman%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D-%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D",
  },
  {
    title: "Digital Panam",
    subtitle: "Mobile money and a cashless society",
    image: publicAsset("images/digital%20panam.jpg"),
    description: [
      "This book explores the rise of mobile money within the context of a cashless society.",
      "While mobile transactions such as those made via GPay have become commonplace today, this book focuses on the success story of M-Pesa in Kenya—a service that emerged during a time when the very feasibility of mobile transactions was in question.",
      "The book recounts the origins of M-Pesa, explaining how it was developed to address the specific needs of marginalized users.",
      "It also introduces similar mobile money initiatives undertaken in India.",
      "Beyond highlighting the viability and necessity of mobile transactions, the book discusses broader themes, including services for the poor and the expansion of universal banking access.",
      "It further examines global efforts to move away from cash, noting Sweden’s position at the forefront of this transition. Although the book is rooted in the discourse surrounding a cashless society—a topic that gained prominence following the demonetization initiative—it ultimately serves as a counter-narrative to that policy, by championing inclusive, people-centric digital financial systems.",
    ],
    purchase:
      "https://www.amazon.in/%E0%AE%9F%E0%AE%BF%E0%AE%9C%E0%AE%BF%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AE%B2%E0%AF%8D-%E0%AE%AA%E0%AE%A3%E0%AE%AE%E0%AF%8D-Digital-Panam-Tamil-ebook/dp/B077XZX1HG",
  },
  {
    title: "Mobile Journalism",
    subtitle: "A guide to journalism with mobile phones",
    image: publicAsset("images/mobile%20journalism.jpg"),
    description: [
      "A guidebook that explores “mobile journalism,” a new form of journalism that has emerged due to the impact of mobile phones.",
      "While the reach and influence of mobile phones are widely recognized, the origins of mobile journalism are not as well understood.",
      "Against this backdrop, a key highlight of this book is its detailed account of the history of mobile journalism.",
      "Beyond helping readers understand the rise of mobile phones from a journalistic perspective, the book also explains the fundamental techniques required for mobile journalism.",
      "Another notable feature of the book is its coverage of pioneering initiatives and global examples of mobile journalism.",
      "It also includes a list of useful applications (apps) for mobile journalists. This is the first-ever guidebook on mobile journalism in Tamil.",
    ],
    purchase:
      "https://www.amazon.in/%E0%AE%AE%E0%AF%8A%E0%AE%AA%E0%AF%88%E0%AE%B2%E0%AF%8D-%E0%AE%9C%E0%AE%B0%E0%AF%8D%E0%AE%A9%E0%AE%B2%E0%AE%BF%E0%AE%9A%E0%AE%AE%E0%AF%8D-Mobile-Journalism-Tamil-ebook/dp/B0BJVP2R4M",
  },
  {
    title: "Nam Kalathu Nayagargal",
    subtitle: "Pioneers and platforms of the Web 2.0 era",
    image: publicAsset("images/namkalathu%20nayagargal.jpg"),
    description: [
      "While this collection focuses on success stories from the startup world, it also serves to highlight key services and trends within the internet landscape.",
      "The book features articles that chronicle the journeys of the visionaries behind well-known platforms such as Facebook, Instagram, WhatsApp, YouTube, Reddit, and Skype.",
      "Additionally, it includes pieces on the origins of lesser-known yet noteworthy services like LibraryThing, SoundCloud, DuckDuckGo, and Airbnb.",
      "It presents a carefully curated selection of pioneering services alongside the success stories of the individuals who created them.",
      "It is worth noting that all the services featured here are representative of the “Web 2.0” era—the second wave of the internet.",
      "In this regard, it stands as the first book in Tamil dedicated to Web 2.0 platforms. It is a compilation of articles originally published in the magazine Puthiya Thalaimurai Kalvi.",
    ],
    purchase:
      "https://www.amazon.in/Nam-Kaalathu-Nayagargal-%E0%AE%95%E0%AE%BE%E0%AE%B2%E0%AE%A4%E0%AF%8D%E0%AE%A4%E0%AF%81-%E0%AE%A8%E0%AE%BE%E0%AE%AF%E0%AE%95%E0%AE%B0%E0%AF%8D%E0%AE%95%E0%AE%B3%E0%AF%8D/dp/9383986883",
  },
  {
    title: "Inayathal Inaivom",
    subtitle: "Let Us Connect via the Internet",
    image: publicAsset("images/Inayathal%20innaivom.jpg"),
    description: [
      "The first online guide in Tamil. It features in-depth articles introducing over a hundred carefully selected, landmark websites.",
      "For those accustomed to the typical four-line summaries of websites, this comprehensive guide will offer a fresh experience.",
      "It is also evident that the selection of these sites has been made with great care.",
      "You can explore a range of notable websites, including some of the very best from the early days of the internet.",
    ],
    publisher: "Vivek Enterprise",
    purchase: "https://www.udumalai.com/inaiyathal-inaivom.htm",
  },
  {
    title: "AI Kaala Inayathalam",
    subtitle: "Websites in the age of AI",
    image: publicAsset("images/ai-kaala-inayathalam.jpg"),
    description: [
      "In a context where AI creations have come to the forefront of debate, “AI Age Website” is a book that points out various aspects, questions, and problems that are at the center of this debate.",
      "This book can also be considered a preview of the AI Critique Archive. It is also an attempt to highlight the problems in fully accepting AI technology through the problems related to AI creations.",
      "I consider the highlight of this book to be that it presents the aspects to be considered and the problems to be discussed regarding AI, and presents a single website related to AI.",
      "Through that website, which has the ability to create fake human faces, the articles in it point out the nature of AI creations, the problems in them, the biases they inflate, and the discriminations they inflate.",
      "This book uses artificial creation of human faces to demonstrate that AI creations are not real, but false. A heartfelt thank you to Zero Degree Publishing.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/ai-kaala-inayathalam",
  },
  {
    title: "Inaya Pengal",
    subtitle: "Women who shaped the internet",
    image: publicAsset("images/inaya-pengal.webp"),
    description: [
      "If the book Computer Women was designed to introduce pioneering women who played a key role in the creation and development of computers, the book Internet Women introduces in detail the female achievers who have left their mark on the development of the Internet and whom we need to know.",
      "Although it mainly focuses on women who are pioneers in the startup industry, this book also describes women who are pioneers of the Internet. In that way, this book also has a thin thread that describes the history of the Internet from a women’s perspective.",
      "Starting with Donna Hoffman, known as Steve Jobs’ right-hand woman, this book introduces many people, such as Kathryn Fake, who created the Flickr service, and Rashmi, who created the SlideShare service. You can also learn about Kina, who created the Ning service, which allowed individuals to create their own social networking service, and Covensage, who created the employment network for women.",
      "This book also tells the stories of internet pioneers like Eva Bosco, who created the world’s first cybercab, and Judy Palmer, a librarian who wanted the internet to reach the masses. I believe many of the pioneers described here are being introduced in Tamil for the first time.",
      "I consider this book to be one of the important contributions to the journey of journalism as a book in the series titled “Startup Startups in the New Generation of Websites”. Published by Zero Degree Publishers.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/inaya-pengal-%E0%AE%87%E0%AE%A3%E0%AF%88%E0%AE%AF-%E0%AE%AA%E0%AF%86%E0%AE%A3%E0%AF%8D%E0%AE%95%E0%AE%B3%E0%AF%8D-cyber-simman-%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D-%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D",
  },
  {
    title: "Samuga Oodaga Varalaru",
    subtitle: "A history of social media",
    image: publicAsset("images/samooga-oodaga-varalaaru.webp"),
    description: [
      "While the reach and impact of social media are high in modern life, the book “History of Social Media” is designed to describe its origin and development.",
      "In an environment where most people think of social media as Facebook, Instagram, and Twitter, the basis of this book is that pioneering services that can be considered social media started before all these. Accordingly, it describes the beginning of social media services from a service called Community Center that appeared in 1971.",
      "It introduces pioneer social media services including PLATO, which was introduced as a pioneer service in the education sector, the bulletin board called PBS, its network called Bitnet, and the news discussion group Usenet.",
      "It also discusses the introduction of blogging services, Talkomatic, Aim, and IRC, which were the predecessors of WhatsApp, in detail. This book shows that the history of social media is rich, with Sweden’s Lunar Storm, introduced before Facebook, and South Korea’s Cyword.",
      "It is noteworthy that such a detailed introduction to Usenet and Bitnet services is available in Tamil. Describing services from 1971 to the late 1990s, this book is truly a prehistory of social media and an important way to understand its nature and development.",
    ],
    publisher: "Zero Degree Publishing",
    purchase:
      "https://www.zerodegreepublishing.com/products/samooga-oodaga-varalaaru-%E0%AE%9A%E0%AE%AE%E0%AF%82%E0%AE%95-%E0%AE%8A%E0%AE%9F%E0%AE%95-%E0%AE%B5%E0%AE%B0%E0%AE%B2%E0%AE%BE%E0%AE%B1%E0%AF%81-cybersimman-%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D",
  },
];

const fixTamilPublisherSlug = (url) =>
  url
    .replace("cybersimman%E0%AE%9A", "cybersimman-%E0%AE%9A")
    .replace("%E0%AF%8D-%E0%AE%9A", "%E0%AF%8D%E0%AE%9A");

export const books = bookEntries.map((book) => {
  if (book.title === "AI Oru Eliya Arimugam" || book.title === "ChatGPT Saritham") {
    return { ...book, purchase: fixTamilPublisherSlug(book.purchase) };
  }
  return book;
});

export const series = [
  {
    title: "History of Machines",
    publication: "Business Investment magazine",
    description: [
      "When I worked for the Business Investment magazine, I wrote the first series, ‘History of Machines’ in 1997. It contained articles describing the history of the creation of machines, starting with the invention of the wheel.",
    ],
  },
  {
    title: "World's Billionaires",
    publication: "Vanigamani magazine",
    description: [
      "In the Vanigamani magazine, the World’s Billionaires series. Articles describing the lives of pioneering entrepreneurs who left their mark in the business world. The articles focus on the businesses they created rather than the businessmen. In that way, the articles starting with Rockefeller describe how his company formed the basis for the modern petroleum industry.",
      "Similarly, we can also learn about the development of the industry through the success stories of giant commercial companies such as Ford and Nike. We can also learn about how well-known brands such as Horlicks and Colgate became one of the starting points for modern soap and toothpaste sectors. The specialty of these is that they are not just success stories but also have a historical perspective.",
    ],
  },
  {
    title: "Web Surfing",
    publication: "Chutti Vikatan",
    description: [
      "A series of articles introducing websites for children. Written in Vikatan Group's Chutti Vikatan. You can introduce many interesting websites, from a separate search engine for children to word games and geography games.",
    ],
  },
  {
    title: "The Story of the Wright Brothers",
    publication: "Maalai Chudar",
    description: [
      "A series describing the journey of the Wright brothers of America who invented the airplane. A collection of articles written on the occasion of the centenary of the invention of the airplane. You can also learn about important aviation-related events that occurred before and after the Wright brothers. Published as a daily column in Malaichudar newspaper. The website set up by PBS Media to celebrate the centenary of the Wright brothers is the basis for this.",
    ],
  },
  {
    title: "Book Introductions",
    publication: "Maalai Chudar",
    description: [
      "Introductions to books that attract attention from various fields. You can introduce important English books, including 'Man Meets Dog', which describes the historical path of the bond between man and dog. Not only non-fiction books, there are also articles introducing fiction including novels. Written in Malaichudar newspaper.",
    ],
  },
  {
    title: "Future Technologies",
    publication: "4TamilMedia",
    description: [
      "Articles describing important technologies that are under research in the world of technology. Articles that are included on many interesting topics, including cyborg humans who implant chips in their bodies. It can be seen that some of the technologies discussed in these have now come into practical use. Written in 4TamilMedia website.",
    ],
  },
  {
    title: "DNA Story",
    publication: "Maalai Chudar",
    description: [
      "Articles describing the discovery of the genome. Written in Malaichudar newspaper.",
    ],
  },
  {
    title: "Now Everything Is Internet",
    publication: "Vanigamani",
    description: [
      "A series introducing companies that have emerged based on the internet and explaining the internet concepts behind them. Written in Vanigamani.",
    ],
  },
  {
    title: "Startup World",
    publication: "Puthiya Thalaimurai Kalvi",
    description: [
      "A guide series written to arouse interest in starting startup companies among the youth.",
      "Starting with an explanation of what a startup is, it contains articles describing the methods of starting a startup company. Many famous startups at the domestic and international levels are cited as examples. Written in Puthiya Thalaimurai Kalvi magazine.",
    ],
  },
  {
    title: "Future Technology",
    publication: "Puthiya Thalaimurai Kalvi",
    description: [
      "A series explaining the basics of key technologies and concepts, starting with virtual reality and including augmented reality, hologram, P2P, and biomimicry. Written in Puthiya Thalaimurai Kalvi magazine.",
    ],
  },
  {
    title: "Ilamai.net",
    publication: "Hindu Tamil Thisai",
    description: [
      "A series introducing internet trends, internet events and attention-grabbing websites in detail. Written in Hindu Tamil Thisai.",
    ],
  },
  {
    title: "Digital Diary",
    publication: "Minnambalam",
    description: [
      "Articles analyzing important events and trends in the internet world. Written in online magazine Minnambalam.",
    ],
  },
  {
    title: "Netum Nadapum",
    publication: "Dinamani",
    description: [
      "A series of articles analyzing the trends of the Internet world. Written in Dinamani website.",
    ],
  },
  {
    title: "Digital Cocktail",
    publication: "Kumutham",
    description: [
      "A series summarizing new trends, gadgets, and internet services in the internet world. Written in Kumutham magazine.",
    ],
  },
  {
    title: "Let's Throw the Web",
    publication: "The Hindu Tamil Thisai",
    description: [
      "A series talking about the great alternative search engines and special and niche search engines that should be introduced to the Internet besides Google. Written on The Hindu Tamil Thisai website.",
    ],
  },
  {
    title: "Internet",
    publication: "Puthiya Thalaimurai",
    description: [
      "A series introducing pioneer websites and Internet services that you should know about. Written in Puthiya Thalaimurai magazine.",
    ],
  },
  {
    title: "Web 3.0",
    publication: "The Hindu Tamil Thisai",
    description: [
      "A series introducing branded websites that can be considered as pioneer services that created the Internet. Written in The Hindu Tamil Thisai.",
    ],
  },
  {
    title: "Social Media Rainbow",
    publication: "Kamadhenu Digital",
    description: [
      "A series introducing in detail the countless social networking sites operating in the social networking site category, in order to break the illusion that social media is only Facebook, Twitter and Instagram. Written in The Hindu Tamil Thisai's Kamadenu Digital magazine.",
    ],
  },
];

export const career = [
  { role: "Reporter", organisation: "Police Cheithy Investigative Weekly", period: "1993" },
  { role: "Journalist", organisation: "Swathesamithran Daily", period: "1995–1996" },
  { role: "Journalist", organisation: "Muthaleedu Business Magazine", period: "1996–1998" },
  {
    role: "Assistant News Editor",
    organisation: "Maalaisudar Daily",
    period: "1998–2012",
  },
  {
    role: "Associate Copy Editor",
    organisation: "India Today Tamil",
    period: "2013–2014",
  },
];

export const testimonialImages = [
  {
    title: "Android Workshop",
    image: publicAsset("images/Andriod%20Workshop.jpeg"),
    alt: "Android workshop",
  },
  {
    title: "Anna Adarsh College for Women",
    image: publicAsset("images/Anna%20adarsh%20college%20for%20women.jpeg"),
    alt: "Anna Adarsh College for Women",
  },
  {
    title: "Journalism Conclave",
    image: publicAsset("images/Journalism%20conclave.jpeg"),
    alt: "Journalism conclave",
  },
  {
    title: "Cyber Society of India",
    image: publicAsset("images/Cyber%20society%20of%20india.jpeg"),
    alt: "Cyber Society of India",
  },
];

export const platforms = [
  {
    name: "News Guide in Tamil",
    detail:
      "This is an online handbook that provides a detailed introduction to news platforms, resources, and tools essential for those interested in journalism—whether for following the news or gathering further information. It is a useful guide not only for journalists but for anyone with an interest in current affairs. Furthermore, it highlights the importance of staying informed about the news.",
    url: "https://avinashnarasimhan1.github.io/newsguide-tamil/",
  },
  {
    name: "Cybersimman Blog",
    detail: "Writing about the internet and technology since 2008.",
    url: "https://cybersimman.com/",
  },
  {
    name: "Cybersimman's Newsletter",
    detail: "A newsletter inspired in part by the early Yahoo web experience.",
    url: "https://cybersimman.substack.com/",
  },
  {
    name: "Cybersimman's YouTube Channel",
    detail: "Videos on websites, technology, internet history and AI.",
    url: "https://www.youtube.com/@Cybersimman",
  },
];

export const interviews = [
  {
    title: "Digital Tamil",
    description: [
      "Arul Valan, on behalf of News J Television, conducted an interview on the theme of Tamil development in the digital era.",
      "My interview is also included in the anthology book he wrote.",
    ],
    url: "https://www.youtube.com/watch?v=ggEa0F6OXXs",
  },
  {
    title: "My literary journey",
    description: [
      "Mutha journalist Sundaraputhan, on behalf of the Open Horizon YouTube channel, interviewed me about my journalism and literary journey. I talked about my first book and my interest in artificial intelligence.",
    ],
    url: "https://www.youtube.com/watch?v=G7LUulZ0TpM",
  },
  {
    title: "Introduction to AI",
    description: [
      "On behalf of Vasant Television, young journalist Manjula asked basic and important questions related to artificial intelligence. I shared my views. It is noteworthy that Manjula, who did the interview, is my former student in the Digital Journalism department of Loyola Kaushal Kendra. I feel honored that a student who trained me in the classroom interviewed me.",
    ],
    url: "https://youtu.be/Qd8QBg4eJ3c?si=UkXfYB5Q5s_WByXQ",
  },
  {
    title: "Aram Interview",
    description: [
      "For Aram online magazine, I interviewed and wrote extensively about Peter Durairaj, an independent journalist, about his passion for the internet, journalistic work, and the literary world. I shared everything about social media and open data.",
    ],
    url: "https://aramonline.in/tag/%E0%AE%9A%E0%AF%88%E0%AE%AA%E0%AE%B0%E0%AF%8D-%E0%AE%9A%E0%AE%BF%E0%AE%AE%E0%AF%8D%E0%AE%AE%E0%AE%A9%E0%AF%8D/",
  },
  {
    title: "NDTV Hindu Interview",
    description: [
      "My interview as a technology blogger was also featured in a television program related to Tamil blogging organized by the Hindu Group and NDTV.",
    ],
  },
  {
    title: "Kungumam Interview",
    description: [
      "Journalist Perachchi Kannan interviewed and wrote on behalf of Kungumam Weekly on social media and the Petiverse.",
    ],
  },
];

export const videoCallouts = [
  { title: "Simple and useful audio website", url: "https://www.youtube.com/watch?v=krilTm49ZE4" },
  { title: "Two websites to understand inflation", url: "https://www.youtube.com/watch?v=0VtWZWjKlXY" },
  { title: "Email for your future", url: "https://www.youtube.com/watch?v=RSQ8wZX6Tpw" },
  { title: "A Website Like No Other? The Site That Will Amaze You. The story of example.com.", url: "https://www.youtube.com/watch?v=B_DxSYf9nz0" },
  { title: "The legendry Hollywood actress who broke stereotype!", url: "https://www.youtube.com/watch?v=y5kOIXwVhBU" },
  { title: "Sabeer Bhatia and the Hotmail saga", url: "https://www.youtube.com/watch?v=P_FVBwEJIhs" },
  { title: "The Hero Created by Memes: Chuck Norris", url: "https://www.youtube.com/watch?v=QbjpOadFPXA" },
  { title: "The inspiring story of First programmer-Ada Lovlace", url: "https://www.youtube.com/watch?v=4Juoxd0nLzI" },
  { title: "Things We Believed as Kids! 😲 | An Interesting Website for Childhood Beliefs", url: "https://www.youtube.com/watch?v=zFEqBKSAPSk" },
  { title: "A fun website with a scientific purpose", url: "https://www.youtube.com/watch?v=1OvX7p1aPWE" },
  { title: "A website that helps track public representatives", url: "https://www.youtube.com/watch?v=tPvXfQX9t9M" },
  { title: "What are the websites you want to know? – Ask!", url: "https://www.youtube.com/watch?v=j250UOeltAE" },
];

export const seminars = [
  {
    title: "First classroom platform · 2012",
    description: [
      "Having never raised my voice anywhere except in private meetings, it was senior journalist and friend Aravindan who provided the first platform that brought about this change. Aravindan, who had the ability and talent to identify and encourage talents, invited me to give a class on Internet technology for the journalism classes conducted by Namma Chennai magazine. This was my first opportunity - my first experience speaking in front of students.",
      "This opportunity came in 2012 when I was working at the Malaichudar daily. Aravindan himself gave me the next opportunity to give a class on news articles. I spoke with a lot of preparation, notes, and inner tension. But these classes formed the foundation for many more platforms.",
    ],
  },
  {
    title: "Cybersecurity and privacy",
    description: [
      "I got the next opportunity to speak on cyber security. This opportunity came through the blog I had been writing about the Internet and technology in Tamil. On the recommendation of Sivakirthi, an educational consultant and a blog reader, I spoke at the annual event of the Internet Association of India.",
      "I explained the various dangers hidden in the Internet and shared the steps to be taken for security. Is it possible to speak so easily about complex information related to technology in Tamil? I still remember many people mentioning it after the speech.",
      "Similarly, I remember asking people on the street to show me their photo albums, emphasizing the importance of privacy in cyber security, and saying that we are doing this ourselves on Facebook.",
    ],
  },
  {
    title: "Journalism and social media",
    description: [
      "This first public platform I got at a time when I was working as a freelance journalist and web writer, leaving full-time journalism, was encouraging. Following this, I was invited to deliver a speech on the topic of ethics in journalism at the inaugural ceremony of the Digital Journalists Association held at IIT Chennai.",
      "In an environment where the impact of social media was starting to increase, I spoke about the way journalists should approach social media. Although users were freely expressing their opinions on social media, I also shared my views on the limits of sharing personal opinions when journalists use social media.",
    ],
  },
  {
    title: "Educational apps",
    description: [
      "At the annual function of the Corporate Secretariat Department at Anna Adarsh College, Chennai, I spoke about the use and creation of apps. This speech was designed to list the important apps to choose from and explain their importance.",
    ],
  },
  {
    title: "Mobile journalism",
    description: [
      "While conducting a mobile journalism lesson for the students of Loyola Kaushal Kendra, I felt excited that it was the future of journalism, which made me write a mobile journalism guidebook for students. During this time, ... I conducted a one-day workshop on mobile journalism for its volunteers on behalf of a voluntary organization. I introduced mobile journalism to the students of another college through the Internet.",
    ],
  },
  {
    title: "Teacher training and writing",
    description: [
      "When online teaching was introduced amidst the Covid environment, I gave a speech to teachers at a college in Medavakkam, Chennai, on the use of a learning management system called LLM. After explaining the history of online education known as e-learning in detail, I introduced services including Google Classroom.",
      "I got the opportunity to provide training on writing for journalism at a workshop organized by the Loyola College English Department. Pointing out the rise of AI services and emphasizing the importance of human creativity, my speech is still relevant today.",
    ],
  },
  {
    title: "Memes and digital tools",
    description: [
      "At the invitation of Irudayaraj, Head of Viscom Department of Loyola College, I introduced the meme trend to members of the voluntary organization and spoke about the strategy of creating and sharing memes for awareness regarding human rights.",
      "While I was a guest lecturer at Loyola College, I spoke about digital tools for teaching among the professors of the Teacher Training College belonging to the Loyola Education Group.",
    ],
  },
  {
    title: "Tamil journalism and AI",
    description: [
      "I participated in a panel discussion on Tamil journalism at the Journalism Karuntharang held at M.O.P. Vaishnava College and spoke about the need for local journalism. I spoke about approaching artificial intelligence from a critical perspective at a training course on AI organized by the Department of Journalism at the University of Chennai.",
      "I have been invited as a special speaker twice on behalf of the Tamil Development Department and have spoken about artificial intelligence.",
    ],
  },
];

export const lecturerContent = {
  journey: [
    "After stepping away from full-time employment to work as an independent journalist, I had been actively writing articles, series, and columns.",
    "I was presented with an opportunity in 2017 to teach Digital Journalism to students in the newly established “Kaushal Kendra” department at Loyola College. This proved to be not only a novel experience but also a deeply rewarding one.",
  ],
  process: [
    "I truly enjoyed teaching students, engaging in discussions with them, and exchanging ideas and insights. It was a process of mutual learning. I also learned alongside my students and for their benefit.",
    "Having worked across various domains in journalism, with a particular focus on the internet and technology, teaching a subject rooted in digital media felt both natural and fitting.",
    "The research I conducted for sourcing materials and reading texts to develop the curriculum further deepened my own understanding of digital technology and journalism.",
  ],
  experience:
    "I served as a guest lecturer in Digital Journalism for nearly seven years, with about four of those years functioning effectively as a full-time role. In 2020, during the COVID-19 pandemic, I took on a full-time teaching position conducted entirely online, which continued until 2024.",
  afterLoyola: [
    "As teaching began to take precedence, my writing work shifted to a part-time endeavor.",
    "I eventually stepped down from my lecturing position to refocus on my writing and the compilation of my work into books.",
    "Nevertheless, I find that I truly miss the students and the classroom environment.",
  ],
  nextTeachingOpportunity:
    "The following year, I had the opportunity to serve as a mentor and instructor for students specializing in Artificial Intelligence within a certificate program in Journalism, jointly conducted by Loyola College and the Government of Tamil Nadu.",
  takeaways: [
    "Even though those are not full-time roles, I gladly embrace every opportunity to teach—whether through lectures, workshops, or special events.",
    "Whenever I introduce myself, I always take pride and pleasure in mentioning that I am a guest lecturer.",
    "My gratitude goes to the students who made me a teacher.",
    "My experience at Loyola Kaushal Kendra opened doors for me to teach at several other colleges as well.",
    "I remain to this day always open to opportunities to teach and engage in discussions with students.",
  ],
  studentWishes: [
    "Generally, I have never particularly expected or felt especially excited by birthday wishes. However, during my time as a lecturer in Digital Journalism, receiving wishes from students on Teachers’ Day brought me a level of joy I had never experienced before. This affection from my students has been a deeply moving experience. It is truly memorable that, even years later, some of my former students still remember me and send greetings on Teachers’ Day.",
    "When I visit colleges for various events and happen to run into former students—now pursuing higher studies or working in professional environments—the joy I feel when they recognize me and call out, “That’s our ‘Sir’!” is simply incomparable.",
  ],
};

export const aiCourseCopy = [
  "Since the introduction of ChatGPD in 2022, I have been focusing on speaking and writing in a critical manner to raise awareness about artificial intelligence. Having already written about the history and development of artificial intelligence, I am driven by the belief that it is important to understand the fundamentals of AI technology amidst the hype created by the introduction of ChatGPD.",
  "In this context, I am delighted to have had the opportunity to conduct a one-year free certificate training course on AI techniques jointly offered by Loyola College and the Tamil Nadu Government Skill Development Corporation.",
  "I also had the opportunity to be a key member of the syllabus development team for this training program. While industry experts and journalists took special classes, I coordinated the classes for the students as the main mentor.",
  "I tried to create awareness among the students about the basic aspects of AI and constantly emphasized the need to critically examine AI tools and applications.",
  "The interest and engagement shown by the students in these classes was encouraging. It was heartening that most of the students acted on the idea of creating their own applications for various applications in the project that the students had to create for the curriculum.",
  "It was a very fulfilling experience for both the students and me. My heartfelt thanks to Loyola College and the Tamil Nadu Government Skill Development Corporation.",
];
