/* Pothrekha — free video courses, matched to each path's phases (phase key → videos).
   Every session also gets YouTube search buttons (Bangla + English) built from its title.
   id = YouTube video id. All are free, full-length beginner courses. */
(function(){
const V={
  net:{id:"qiQR5rTSshw",t:"Computer Networking Course (Network+ prep)",by:"freeCodeCamp",len:"৯ ঘণ্টা"},
  linux:{id:"sWbUDq4S6Y8",t:"Introduction to Linux – Full Course for Beginners",by:"freeCodeCamp",len:"৬ ঘণ্টা"},
  hack:{id:"fNzpcB7ODxQ",t:"Ethical Hacking in 12 Hours – Full Course",by:"TCM Security · freeCodeCamp",len:"১২ ঘণ্টা"},
  python:{id:"rfscVS0vtbw",t:"Learn Python – Full Course for Beginners",by:"freeCodeCamp",len:"৪.৫ ঘণ্টা"},
  sql:{id:"HXV3zeQKqGY",t:"SQL Tutorial – Full Database Course for Beginners",by:"freeCodeCamp",len:"৪ ঘণ্টা"},
  git:{id:"RGOj5yH7evk",t:"Git and GitHub for Beginners – Crash Course",by:"freeCodeCamp",len:"১ ঘণ্টা"},
  aws:{id:"SOTamWNgDKc",t:"AWS Certified Cloud Practitioner – Full Course",by:"freeCodeCamp · Andrew Brown",len:"১৩ ঘণ্টা"},
  docker:{id:"3c-iBn73dDE",t:"Docker Tutorial for Beginners – Full Course",by:"TechWorld with Nana",len:"৩ ঘণ্টা"},
  k8s:{id:"X48VuDVv0do",t:"Kubernetes Tutorial for Beginners – Full Course",by:"TechWorld with Nana",len:"৪ ঘণ্টা"},
  da:{id:"PSNXoAs2FtQ",t:"Data Analyst Bootcamp for Beginners",by:"Alex The Analyst · freeCodeCamp",len:"২০ ঘণ্টা"},
  pyda:{id:"r-uOLxNrNk8",t:"Data Analysis with Python (NumPy, Pandas, Seaborn)",by:"freeCodeCamp",len:"৪.৫ ঘণ্টা"},
  ml1:{id:"i_LwzRVP7bg",t:"Machine Learning for Everybody – Full Course",by:"freeCodeCamp",len:"৪ ঘণ্টা"},
  sk:{id:"hDKCxebp88A",t:"Machine Learning with Python and Scikit-Learn",by:"freeCodeCamp",len:"১৮ ঘণ্টা"},
  nn:{id:"aircAruvnKk",t:"But what is a neural network?",by:"3Blue1Brown",len:"২০ মিনিট"},
  micro:{id:"VMj-3S1tku0",t:"Neural networks & backpropagation: building micrograd",by:"Andrej Karpathy",len:"২.৫ ঘণ্টা"},
  gpt:{id:"kCc8FmEb1nY",t:"Let's build GPT: from scratch, in code",by:"Andrej Karpathy",len:"২ ঘণ্টা"},
  html:{id:"G3e-cpL7ofc",t:"HTML & CSS Full Course – Beginner to Pro",by:"SuperSimpleDev",len:"৬.৫ ঘণ্টা"},
  js:{id:"EerdGm-ehJQ",t:"JavaScript Full Course – Beginner to Pro",by:"SuperSimpleDev",len:"২২ ঘণ্টা"},
  react:{id:"bMknfKXIFA8",t:"React Course – Beginner's Tutorial",by:"freeCodeCamp",len:"১২ ঘণ্টা"}
};
window.VIDEOS={
  cyber:{P0:[V.net],P1:[V.linux],P2:[V.hack],P3:[V.hack],P4:[V.hack],P8:[V.net],P9:[V.python,V.git],P11:[V.hack,V.linux],P14:[V.aws]},
  ml:{MA:[V.nn],MB:[V.python],MC:[V.ml1,V.sk],MD:[V.nn,V.micro],ME:[V.gpt]},
  ds:{DA:[V.da],DB:[V.sql],DC:[V.pyda],DD:[V.da],DF:[V.ml1,V.sk],DG:[V.sql]},
  web:{WA:[V.html],WB:[V.html],WC:[V.js],WD:[V.git,V.react],WF:[V.react]},
  devops:{OA:[V.linux],OB:[V.net],OC:[V.git,V.python],OD:[V.docker],OE:[V.aws,V.k8s]}
};
})();
