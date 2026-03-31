'use strict';

/* ════════════════════════════════════════════
   ZODIAC / RASHI DATA
════════════════════════════════════════════ */
const ZODIAC = [
  { emoji:'♈', hi:'मेष (Mesha)',        en:'Aries',       date:'' },
  { emoji:'♉', hi:'वृषभ (Vrishabha)',   en:'Taurus',      date:''  },
  { emoji:'♊', hi:'मिथुन (Mithuna)',    en:'Gemini',      date:''  },
  { emoji:'♋', hi:'कर्क (Karka)',       en:'Cancer',      date:''  },
  { emoji:'♌', hi:'सिंह (Simha)',       en:'Leo',         date:''  },
  { emoji:'♍', hi:'कन्या (Kanya)',      en:'Virgo',       date:'' },
  { emoji:'♎', hi:'तुला (Tula)',        en:'Libra',       date:''  },
  { emoji:'♏', hi:'वृश्चिक (Vrischika)',en:'Scorpio',     date:'' },
  { emoji:'♐', hi:'धनु (Dhanu)',        en:'Sagittarius', date:''  },
  { emoji:'♑', hi:'मकर (Makara)',       en:'Capricorn',   date:''  },
  { emoji:'♒', hi:'कुंभ (Kumbha)',      en:'Aquarius',    date:'' },
  { emoji:'♓', hi:'मीन (Meena)',        en:'Pisces',      date:'' },
];

/* ════════════════════════════════════════════
   INDIA STATE → DISTRICT → CITY DATA
════════════════════════════════════════════ */
const INDIA = {
  'Andhra Pradesh': {
    'Guntur':          ['Guntur','Tenali','Narasaraopet','Mangalagiri','Sattenapalle'],
    'Krishna':         ['Vijayawada','Machilipatnam','Gudivada','Nuzvid','Jaggayyapeta'],
    'Visakhapatnam':   ['Visakhapatnam','Bheemunipatnam','Anakapalli','Gajuwaka'],
    'Kurnool':         ['Kurnool','Nandyal','Adoni','Dhone'],
    'Kadapa':          ['Kadapa','Proddatur','Badvel','Rajampet','Jammalamadugu'],
    'Chittoor':        ['Tirupati','Chittoor','Madanapalle','Srikalahasti','Puttur'],
    'East Godavari':   ['Kakinada','Rajahmundry','Amalapuram','Peddapuram'],
    'West Godavari':   ['Eluru','Bhimavaram','Palakole','Tanuku','Narasapuram'],
    'Nellore':         ['Nellore','Kavali','Gudur','Atmakur'],
    'Srikakulam':      ['Srikakulam','Narasannapeta','Palasa','Amadalavalasa'],
    'Vizianagaram':    ['Vizianagaram','Bobbili','Parvathipuram'],
    'Prakasam':        ['Ongole','Markapur','Kandukuru','Chirala'],
  },
  'Arunachal Pradesh': {
    'East Kameng':     ['Seppa','Bana'],
    'Itanagar Capital Region':['Itanagar','Naharlagun','Nirjuli'],
    'Tawang':          ['Tawang','Lumla'],
    'West Kameng':     ['Bomdila','Dirang','Kalaktang'],
    'Upper Siang':     ['Yingkiong','Boleng'],
    'Papum Pare':      ['Yupia','Banderdewa'],
  },
  'Assam': {
    'Kamrup Metropolitan':['Guwahati','Dispur','Jalukbari','Azara'],
    'Dibrugarh':       ['Dibrugarh','Naharkatia','Duliajan','Chabua'],
    'Jorhat':          ['Jorhat','Majuli','Titabor'],
    'Sonitpur':        ['Tezpur','Rangapara','Biswanath Chariali'],
    'Cachar':          ['Silchar','Sonai','Lakhipur'],
    'Nagaon':          ['Nagaon','Hojai','Lumding','Doboka'],
    'Barpeta':         ['Barpeta','Pathsala','Bajali'],
    'Lakhimpur':       ['North Lakhimpur','Bihpuria','Dhakuakhana'],
    'Sivasagar':       ['Sivasagar','Nazira','Sonari'],
    'Golaghat':        ['Golaghat','Sarupathar'],
  },
  'Bihar': {
    'Patna':           ['Patna','Danapur','Hajipur','Phulwari Sharif','Bihta'],
    'Gaya':            ['Gaya','Bodh Gaya','Aurangabad','Nawada'],
    'Muzaffarpur':     ['Muzaffarpur','Sitamarhi','Sheohar','Motihari'],
    'Bhagalpur':       ['Bhagalpur','Banka','Kahalgaon'],
    'Purnia':          ['Purnia','Katihar','Kishanganj','Araria'],
    'Darbhanga':       ['Darbhanga','Madhubani','Samastipur'],
    'Rohtas':          ['Sasaram','Dehri','Bhabua'],
    'Nalanda':         ['Bihar Sharif','Rajgir','Hilsa','Sarmera'],
    'Vaishali':        ['Hajipur','Lalganj','Mahnar Bazar'],
    'Begusarai':       ['Begusarai','Barauni','Teghra'],
  },
  'Chhattisgarh': {
    'Raipur':          ['Raipur','Arang','Abhanpur','Tilda'],
    'Bilaspur':        ['Bilaspur','Korba','Raigarh','Champa'],
    'Durg':            ['Durg','Bhilai','Rajnandgaon','Dhamtari'],
    'Bastar':          ['Jagdalpur','Kondagaon','Narayanpur'],
    'Surguja':         ['Ambikapur','Surajpur','Baikunthpur'],
    'Janjgir-Champa':  ['Janjgir','Champa','Sakti'],
    'Raigarh':         ['Raigarh','Sarangarh','Gharghoda'],
  },
  'Goa': {
    'North Goa':       ['Panaji','Mapusa','Calangute','Pernem','Bicholim'],
    'South Goa':       ['Margao','Ponda','Vasco da Gama','Canacona','Sanguem'],
  },
  'Gujarat': {
    'Ahmedabad':       ['Ahmedabad','Gandhinagar','Sanand','Dholka','Dhandhuka'],
    'Surat':           ['Surat','Bardoli','Navsari','Valsad','Vyara'],
    'Vadodara':        ['Vadodara','Anand','Karjan','Padra','Dabhoi'],
    'Rajkot':          ['Rajkot','Gondal','Jetpur','Morbi','Wankaner'],
    'Bhavnagar':       ['Bhavnagar','Palitana','Mahuva','Gariadhar'],
    'Jamnagar':        ['Jamnagar','Dwarka','Khambhalia','Sikka'],
    'Junagadh':        ['Junagadh','Veraval','Porbandar','Keshod'],
    'Kutch':           ['Bhuj','Gandhidham','Mandvi','Mundra','Anjar'],
    'Mehsana':         ['Mehsana','Unjha','Visnagar','Kadi','Patan'],
    'Banaskantha':     ['Palanpur','Deesa','Dhanera','Tharad'],
    'Amreli':          ['Amreli','Savarkundla','Rajula','Dhari'],
    'Anand':           ['Anand','Vallabh Vidyanagar','Kheda','Nadiad'],
    'Surendranagar':   ['Surendranagar','Wadhwan','Dhrangadhra','Halvad'],
  },
  'Haryana': {
    'Gurugram':        ['Gurugram','Sohna','Manesar','Pataudi'],
    'Faridabad':       ['Faridabad','Ballabhgarh','Palwal','Hathin'],
    'Ambala':          ['Ambala','Ambala Cantonment','Naraingarh','Mulana'],
    'Hisar':           ['Hisar','Hansi','Fatehabad','Tohana'],
    'Rohtak':          ['Rohtak','Bahadurgarh','Jhajjar','Meham'],
    'Sonipat':         ['Sonipat','Gohana','Kharkhoda','Rai'],
    'Panipat':         ['Panipat','Samalkha','Israna'],
    'Karnal':          ['Karnal','Kaithal','Kurukshetra','Thanesar'],
    'Sirsa':           ['Sirsa','Ellenabad','Dabwali','Rania'],
    'Bhiwani':         ['Bhiwani','Loharu','Dadri','Tosham'],
    'Yamuna Nagar':    ['Yamuna Nagar','Jagadhri','Sadaura'],
    'Rewari':          ['Rewari','Dharuhera','Bawal','Kosli'],
    'Nuh':             ['Nuh','Ferozepur Jhirka','Punhana'],
  },
  'Himachal Pradesh': {
    'Shimla':          ['Shimla','Solan','Kasauli','Parwanoo'],
    'Kangra':          ['Dharamsala','Palampur','Nurpur','Dehra'],
    'Mandi':           ['Mandi','Sundernagar','Rewalsar'],
    'Kullu':           ['Kullu','Manali','Banjar','Anni'],
    'Sirmaur':         ['Nahan','Paonta Sahib','Rajgarh'],
    'Una':             ['Una','Amb','Haroli'],
    'Hamirpur':        ['Hamirpur','Nadaun','Barsar'],
    'Bilaspur':        ['Bilaspur','Ghuma','Ghumarwin'],
  },
  'Jharkhand': {
    'Ranchi':          ['Ranchi','Hatia','Namkum','Bundu'],
    'East Singhbhum':  ['Jamshedpur','Chaibasa','Ghatsila'],
    'Dhanbad':         ['Dhanbad','Bokaro','Sindri'],
    'Hazaribagh':      ['Hazaribagh','Ramgarh','Koderma','Chatra'],
    'Deoghar':         ['Deoghar','Jasidih','Sarwan'],
    'Giridih':         ['Giridih','Dumka','Pakur'],
    'Gumla':           ['Gumla','Lohardaga','Simdega'],
  },
  'Karnataka': {
    'Bengaluru Urban': ['Bengaluru','Yelahanka','Whitefield','Electronic City'],
    'Bengaluru Rural': ['Hosakote','Devanahalli','Doddaballapura'],
    'Mysuru':          ['Mysuru','Nanjangud','Hunsur','Chamrajanagar'],
    'Dharwad':         ['Dharwad','Hubballi','Kalghatgi','Kundgol'],
    'Belagavi':        ['Belagavi','Gokak','Nippani','Bailhongal'],
    'Kalaburagi':      ['Kalaburagi','Bidar','Yadgir','Wadi'],
    'Dakshina Kannada':['Mangaluru','Puttur','Bantwal','Belthangady'],
    'Udupi':           ['Udupi','Manipal','Karkala','Kundapur'],
    'Tumakuru':        ['Tumakuru','Tiptur','Pavagada','Sira'],
    'Shivamogga':      ['Shivamogga','Bhadravati','Sagar','Tirthahalli'],
    'Vijayapura':      ['Vijayapura','Muddebihal','Bagalkot','Jamkhandi'],
    'Raichur':         ['Raichur','Sindhanur','Lingsugur','Manvi'],
    'Hassan':          ['Hassan','Sakleshpur','Arsikere','Channarayapatna'],
    'Chikkamagaluru':  ['Chikkamagaluru','Kadur','Tarikere'],
    'Ballari':         ['Ballari','Hospet','Sandur'],
    'Mandya':          ['Mandya','Srirangapatna','Maddur','Nagamangala'],
    'Gadag':           ['Gadag','Betgeri','Ron','Shirhatti'],
  },
  'Kerala': {
    'Thiruvananthapuram':['Thiruvananthapuram','Neyyattinkara','Varkala','Attingal'],
    'Ernakulam':       ['Kochi','Aluva','Perumbavoor','Muvattupuzha','Angamaly'],
    'Kozhikode':       ['Kozhikode','Vadakara','Koyilandy','Ramanattukara'],
    'Thrissur':        ['Thrissur','Chalakudy','Irinjalakuda','Kodungallur'],
    'Palakkad':        ['Palakkad','Ottapalam','Shoranur','Chittur'],
    'Malappuram':      ['Malappuram','Tirur','Perinthalmanna','Manjeri'],
    'Kollam':          ['Kollam','Karunagappally','Kottarakkara','Punalur'],
    'Alappuzha':       ['Alappuzha','Cherthala','Kayamkulam','Mavelikkara'],
    'Kottayam':        ['Kottayam','Pala','Changanassery','Vaikom'],
    'Kannur':          ['Kannur','Thalassery','Iritty','Payyannur'],
    'Kasaragod':       ['Kasaragod','Kanhangad','Manjeshwaram'],
    'Pathanamthitta':  ['Pathanamthitta','Adoor','Tiruvalla','Ranni'],
    'Idukki':          ['Thodupuzha','Munnar','Kattappana','Nedumkandam'],
    'Wayanad':         ['Kalpetta','Mananthavady','Sulthan Bathery'],
  },
  'Madhya Pradesh': {
    'Bhopal':          ['Bhopal','Berasia','Sehore','Obaidullahganj'],
    'Indore':          ['Indore','Mhow','Sanwer','Depalpur','Rau'],
    'Gwalior':         ['Gwalior','Dabra','Bhind','Antri'],
    'Jabalpur':        ['Jabalpur','Katni','Narsinghpur','Sihora'],
    'Ujjain':          ['Ujjain','Nagda','Mahidpur','Tarana','Barnagar'],
    'Ratlam':          ['Ratlam','Jaora','Sailana','Alote'],
    'Mandsaur':        ['Mandsaur','Neemuch','Sitamau','Garoth'],
    'Neemuch':         ['Neemuch','Manasa','Jawad','Singoli','Sawa'],
    'Dhar':            ['Dhar','Manawar','Kukshi','Badnawar','Sardarpur','Pithampur','Dhamnod'],
    'Dewas':           ['Dewas','Sonkatch','Kannod','Bagli'],
    'Khandwa':         ['Khandwa','Harsud','Burhanpur','Pandhana'],
    'Khargone':        ['Khargone','Barwaha','Bhikangaon','Sendhwa','Maheshwar'],
    'Jhabua':          ['Jhabua','Alirajpur','Petlawad','Thandla'],
    'Barwani':         ['Barwani','Rajpur','Pati'],
    'Sagar':           ['Sagar','Damoh','Rehli','Khurai'],
    'Satna':           ['Satna','Maihar','Rewa','Nagod'],
    'Shahdol':         ['Shahdol','Umaria','Anuppur','Pushprajgarh'],
    'Chhindwara':      ['Chhindwara','Sausar','Amarwara','Pandurna'],
    'Hoshangabad':     ['Hoshangabad','Itarsi','Pipariya','Seoni-Malwa'],
    'Raisen':          ['Raisen','Mandideep','Sanchi','Begamganj'],
    'Vidisha':         ['Vidisha','Ganj Basoda','Sironj','Kurwai'],
    'Shivpuri':        ['Shivpuri','Pichhore','Kolaras','Karera'],
    'Morena':          ['Morena','Ambah','Sabalgarh','Joura'],
    'Tikamgarh':       ['Tikamgarh','Niwari','Prithvipur','Jatara'],
    'Chhatarpur':      ['Chhatarpur','Nowgong','Panna','Bijawar'],
    'Balaghat':        ['Balaghat','Waraseoni','Katangi','Baihar'],
    'Betul':           ['Betul','Multai','Amla','Bhainsdehi'],
    'Seoni':           ['Seoni','Lakhnadaon','Chhapara','Keolari'],
    'Datia':           ['Datia','Indergarh','Bhander'],
    'Guna':            ['Guna','Ashok Nagar','Mungaoli'],
    'Rajgarh':         ['Rajgarh','Biaora','Sarangpur'],
    'Shajapur':        ['Shajapur','Agar','Shujalpur'],
    'Harda':           ['Harda','Timarni','Khirkiya'],
  },
  'Maharashtra': {
    'Mumbai City':     ['Colaba','Fort','Byculla','Dharavi','Mahim'],
    'Mumbai Suburban': ['Andheri','Bandra','Borivali','Kandivali','Malad','Goregaon'],
    'Pune':            ['Pune','Pimpri-Chinchwad','Lonavala','Khadki','Talegaon'],
    'Nagpur':          ['Nagpur','Wardha','Yavatmal','Hingna','Butibori'],
    'Nashik':          ['Nashik','Sinnar','Igatpuri','Malegaon','Manmad'],
    'Aurangabad':      ['Aurangabad','Jalna','Paithan','Gangapur'],
    'Solapur':         ['Solapur','Pandharpur','Barshi','Mangalvedhe'],
    'Kolhapur':        ['Kolhapur','Ichalkaranji','Sangli','Miraj'],
    'Thane':           ['Thane','Navi Mumbai','Kalyan','Dombivali','Ulhasnagar','Bhiwandi'],
    'Raigad':          ['Alibag','Panvel','Uran','Pen','Khopoli'],
    'Satara':          ['Satara','Karad','Phaltan','Wai'],
    'Ahmednagar':      ['Ahmednagar','Shirdi','Shrirampur','Kopargaon'],
    'Jalgaon':         ['Jalgaon','Bhusawal','Pachora','Amalner'],
    'Amravati':        ['Amravati','Akola','Washim','Shegaon'],
    'Chandrapur':      ['Chandrapur','Ballarpur','Gadchiroli','Warora'],
    'Dhule':           ['Dhule','Shirpur','Sakri'],
    'Latur':           ['Latur','Osmanabad','Nanded','Udgir'],
    'Beed':            ['Beed','Ambejogai','Georai'],
    'Osmanabad':       ['Osmanabad','Tuljapur','Paranda'],
  },
  'Manipur': {
    'Imphal West':     ['Imphal','Lamphel','Lamshang'],
    'Imphal East':     ['Heingang','Porompat','Lilong'],
    'Thoubal':         ['Thoubal','Kakching','Wangbal'],
    'Bishnupur':       ['Bishnupur','Moirang','Nambol'],
    'Senapati':        ['Senapati','Mao','Tadubi'],
  },
  'Meghalaya': {
    'East Khasi Hills':['Shillong','Cherrapunji','Mawlynnong','Smit'],
    'West Khasi Hills':['Nongstoin','Mairang'],
    'Ri Bhoi':         ['Nongpoh','Byrnihat'],
    'East Jaintia Hills':['Jowai','Khliehriat'],
    'West Garo Hills': ['Tura','Dalu'],
    'East Garo Hills': ['Williamnagar','Resubelpara'],
  },
  'Mizoram': {
    'Aizawl':          ['Aizawl','Durtlang','Zemabawk'],
    'Lunglei':         ['Lunglei','Tlabung'],
    'Champhai':        ['Champhai','Khawzawl'],
    'Kolasib':         ['Kolasib','Bilkhawthlir'],
  },
  'Nagaland': {
    'Kohima':          ['Kohima','Chumukedima'],
    'Dimapur':         ['Dimapur','Nagarjan'],
    'Mokokchung':      ['Mokokchung','Ungma'],
    'Wokha':           ['Wokha','Bhandari'],
    'Tuensang':        ['Tuensang','Mon'],
  },
  'Odisha': {
    'Khordha':         ['Bhubaneswar','Puri','Khordha','Jatni'],
    'Cuttack':         ['Cuttack','Choudwar','Jagatsinghpur','Kendrapara'],
    'Ganjam':          ['Berhampur','Aska','Chhatrapur','Bhanjanagar'],
    'Sundargarh':      ['Rourkela','Sundargarh','Bondamunda','Rajgangpur'],
    'Sambalpur':       ['Sambalpur','Jharsuguda','Bargarh','Brajrajnagar'],
    'Balasore':        ['Balasore','Bhadrak','Jaleswar','Baripada'],
    'Mayurbhanj':      ['Baripada','Rairangpur','Karanjia'],
    'Kendujhar':       ['Kendujhar','Barbil','Anandapur'],
    'Dhenkanal':       ['Dhenkanal','Kamakhyanagar','Hindol'],
    'Puri':            ['Puri','Nimbapada','Brahmagiri'],
  },
  'Punjab': {
    'Ludhiana':        ['Ludhiana','Khanna','Samrala','Doraha'],
    'Amritsar':        ['Amritsar','Tarn Taran','Attari','Jandiala Guru'],
    'Jalandhar':       ['Jalandhar','Nakodar','Phagwara','Adampur'],
    'Patiala':         ['Patiala','Rajpura','Nabha','Fatehgarh Sahib'],
    'Mohali (SAS Nagar)':['Mohali','Kharar','Dera Bassi','Zirakpur'],
    'Bathinda':        ['Bathinda','Mansa','Rampura Phul','Sardulgarh'],
    'Gurdaspur':       ['Gurdaspur','Pathankot','Batala','Dinanagar'],
    'Hoshiarpur':      ['Hoshiarpur','Mukerian','Dasuya','Garhshankar'],
    'Ferozepur':       ['Ferozepur','Fazilka','Jalalabad','Zira'],
    'Sangrur':         ['Sangrur','Barnala','Sunam','Malerkotla'],
    'Fatehgarh Sahib': ['Fatehgarh Sahib','Amloh','Mandi Gobindgarh'],
    'Rupnagar':        ['Rupnagar','Morinda','Anandpur Sahib'],
    'Kapurthala':      ['Kapurthala','Phagwara','Sultanpur Lodhi'],
    'Moga':            ['Moga','Nihal Singh Wala','Baghapurana'],
  },
  'Rajasthan': {
    'Jaipur':          ['Jaipur','Amber','Sanganer','Bagru','Chomu'],
    'Jodhpur':         ['Jodhpur','Pali','Barmer','Bilara'],
    'Udaipur':         ['Udaipur','Chittorgarh','Rajsamand','Nathdwara'],
    'Kota':            ['Kota','Bundi','Baran','Sangod'],
    'Ajmer':           ['Ajmer','Beawar','Kishangarh','Pushkar','Nasirabad'],
    'Bikaner':         ['Bikaner','Nokha','Lunkaransar','Deshnoke'],
    'Alwar':           ['Alwar','Bharatpur','Behror','Rajgarh','Tijara'],
    'Sikar':           ['Sikar','Fatehpur','Laxmangarh','Khandela','Neem ka Thana'],
    'Nagaur':          ['Nagaur','Makrana','Didwana','Merta City','Kuchaman City'],
    'Bhilwara':        ['Bhilwara','Shahpura','Gulabpura','Mandal','Asind'],
    'Jaisalmer':       ['Jaisalmer','Sam','Pokhran','Ramgarh'],
    'Dungarpur':       ['Dungarpur','Sagwara','Banswara','Kushalgarh'],
    'Tonk':            ['Tonk','Malpura','Uniara','Peeplu'],
    'Sawai Madhopur':  ['Sawai Madhopur','Gangapur City','Wazirpur','Bonli'],
    'Ganganagar':      ['Sri Ganganagar','Hanumangarh','Suratgarh','Anupgarh'],
    'Churu':           ['Churu','Ratangarh','Sardarshahar','Rajgarh'],
    'Jhunjhunu':       ['Jhunjhunu','Pilani','Nawalgarh','Chirawa','Bissau'],
    'Dausa':           ['Dausa','Bandikui','Lalsot','Mahuwa'],
    'Sirohi':          ['Sirohi','Abu Road','Mount Abu','Pindwara'],
    'Jalore':          ['Jalore','Sanchore','Bhinmal','Ahore'],
    'Baran':           ['Baran','Chhipabarod','Shahabad','Anta'],
    'Karauli':         ['Karauli','Hindaun City','Sapotra'],
    'Dholpur':         ['Dholpur','Bari','Rajakhera'],
    'Pratapgarh':      ['Pratapgarh','Arnod','Peepalkhunt'],
    'Rajsamand':       ['Rajsamand','Nathdwara','Bhim','Railmagra'],
    'Barmer':          ['Barmer','Balotra','Pachpadra','Sindhari'],
  },
  'Sikkim': {
    'East Sikkim':     ['Gangtok','Rangpo','Singtam'],
    'West Sikkim':     ['Gyalshing','Pelling','Jorethang'],
    'North Sikkim':    ['Mangan','Lachen','Lachung'],
    'South Sikkim':    ['Namchi','Ravangla','Melli'],
  },
  'Tamil Nadu': {
    'Chennai':         ['Chennai','Tambaram','Avadi','Ambattur','Pallavaram'],
    'Coimbatore':      ['Coimbatore','Tiruppur','Pollachi','Mettupalayam'],
    'Madurai':         ['Madurai','Dindigul','Theni','Melur'],
    'Salem':           ['Salem','Namakkal','Rasipuram','Tiruchengode'],
    'Tiruchirappalli': ['Tiruchirappalli','Thanjavur','Kumbakonam','Karur'],
    'Tirunelveli':     ['Tirunelveli','Thoothukudi','Nagercoil','Kovilpatti'],
    'Erode':           ['Erode','Gobichettipalayam','Bhavani','Sathyamangalam'],
    'Vellore':         ['Vellore','Ranipet','Ambur','Tirupattur'],
    'Kancheepuram':    ['Kancheepuram','Chengalpattu','Tambaram'],
    'Villupuram':      ['Villupuram','Cuddalore','Pondicherry area','Tindivanam'],
    'Krishnagiri':     ['Krishnagiri','Hosur','Dharmapuri','Harur'],
    'Tiruvannamalai':  ['Tiruvannamalai','Vandavasi','Polur'],
    'Pudukkottai':     ['Pudukkottai','Karaikudi','Aranthangi'],
    'Virudhunagar':    ['Virudhunagar','Sivakasi','Aruppukkottai'],
    'Tenkasi':         ['Tenkasi','Alangulam','Kadayanallur'],
  },
  'Telangana': {
    'Hyderabad':       ['Hyderabad','Secunderabad','Kukatpally','LB Nagar','Uppal'],
    'Rangareddy':      ['Mahabubnagar','Shadnagar','Sangareddy','Shamshabad'],
    'Medchal-Malkajgiri':['Medchal','Keesara','Malkajgiri','Kompally'],
    'Warangal Urban':  ['Warangal','Hanamkonda','Kazipet'],
    'Karimnagar':      ['Karimnagar','Ramagundam','Peddapalli','Jagtial'],
    'Nizamabad':       ['Nizamabad','Armoor','Bodhan','Kamareddy'],
    'Khammam':         ['Khammam','Kothagudem','Bhadrachalam','Yellandu'],
    'Nalgonda':        ['Nalgonda','Miryalaguda','Suryapet','Bhongir'],
    'Adilabad':        ['Adilabad','Mancherial','Nirmal','Bellampalli'],
    'Mahabubabad':     ['Mahabubabad','Narsampet','Dornakal'],
  },
  'Tripura': {
    'West Tripura':    ['Agartala','Mohanpur','Bishalgarh'],
    'Gomati':          ['Udaipur','Amarpur'],
    'Sepahijala':      ['Sonamura','Bishalgarh'],
    'North Tripura':   ['Dharmanagar','Kailashahar'],
  },
  'Uttar Pradesh': {
    'Lucknow':         ['Lucknow','Barabanki','Unnao','Malihabad'],
    'Agra':            ['Agra','Mathura','Firozabad','Hathras','Tundla'],
    'Kanpur':          ['Kanpur','Kanpur Dehat','Bilhaur','Ghatampur'],
    'Varanasi':        ['Varanasi','Jaunpur','Chandauli','Mirzapur'],
    'Prayagraj':       ['Prayagraj','Naini','Phulpur','Shankargarh'],
    'Meerut':          ['Meerut','Hapur','Ghaziabad','Modi Nagar'],
    'Gautam Buddha Nagar':['Noida','Greater Noida','Dadri','Jewar'],
    'Bareilly':        ['Bareilly','Badaun','Shahjahanpur','Aonla'],
    'Moradabad':       ['Moradabad','Amroha','Sambhal','Rampur'],
    'Gorakhpur':       ['Gorakhpur','Basti','Deoria','Kushinagar'],
    'Aligarh':         ['Aligarh','Hathras','Khair','Iglas'],
    'Muzaffarnagar':   ['Muzaffarnagar','Shamli','Saharanpur','Deoband'],
    'Bulandshahr':     ['Bulandshahr','Khurja','Anupshahr'],
    'Sitapur':         ['Sitapur','Hardoi','Lakhimpur Kheri','Mishrikh'],
    'Azamgarh':        ['Azamgarh','Mau','Ballia','Ghosi'],
    'Ayodhya':         ['Ayodhya','Faizabad','Tanda','Milkipur'],
    'Sultanpur':       ['Sultanpur','Amethi','Gauriganj'],
    'Bahraich':        ['Bahraich','Shravasti','Gonda','Nanpara'],
    'Mathura':         ['Mathura','Vrindavan','Govardhan','Barsana'],
    'Allahabad':       ['Prayagraj','Naini','Phulpur'],
    'Agra (Rural)':    ['Fatehabad','Etah','Firozabad'],
  },
  'Uttarakhand': {
    'Dehradun':        ['Dehradun','Rishikesh','Mussoorie','Doiwala','Vikasnagar'],
    'Haridwar':        ['Haridwar','Roorkee','Laksar','Manglaur'],
    'Nainital':        ['Nainital','Haldwani','Ramnagar','Bhimtal'],
    'Udham Singh Nagar':['Rudrapur','Kashipur','Jaspur','Kichha'],
    'Almora':          ['Almora','Ranikhet','Bageshwar','Chaukori'],
    'Pauri Garhwal':   ['Pauri','Kotdwar','Srinagar Garhwal','Lansdowne'],
    'Tehri Garhwal':   ['Tehri','Chamba','Uttarkashi','Narendra Nagar'],
    'Pithoragarh':     ['Pithoragarh','Champawat','Lohaghat'],
  },
  'West Bengal': {
    'Kolkata':         ['Kolkata','Howrah','Salt Lake','Dum Dum','Behala'],
    'North 24 Parganas':['Barasat','Barrackpore','Kalyani','Basirhat','Habra'],
    'South 24 Parganas':['Diamond Harbour','Baruipur','Budge Budge','Kakdwip'],
    'Bardhaman':       ['Asansol','Durgapur','Bardhaman','Kalna'],
    'Hooghly':         ['Hooghly','Chandannagar','Chinsurah','Serampore','Arambagh'],
    'Nadia':           ['Krishnanagar','Nabadwip','Kalyani','Ranaghat'],
    'Murshidabad':     ['Murshidabad','Behrampore','Jangipur','Jiaganj'],
    'Malda':           ['Malda','English Bazar','Old Malda','Gajole'],
    'Jalpaiguri':      ['Jalpaiguri','Dhupguri','Malbazar','Alipurduar'],
    'Darjeeling':      ['Darjeeling','Siliguri','Kurseong','Kalimpong'],
    'Bankura':         ['Bankura','Bishnupur','Sonamukhi','Khatra'],
    'Purulia':         ['Purulia','Jhalda','Raghunathpur','Manbazar'],
    'Paschim Medinipur':['Midnapore','Kharagpur','Jhargram','Ghatal'],
    'Birbhum':         ['Suri','Bolpur','Rampurhat','Sriniketan'],
    'Cooch Behar':     ['Cooch Behar','Dinhata','Tufanganj','Mekhliganj'],
    'North Dinajpur':  ['Raiganj','Islampur','Dalkhola'],
    'South Dinajpur':  ['Balurghat','Gangarampur','Tapan'],
  },

  // — Union Territories —
  'Delhi': {
    'Central Delhi':   ['Paharganj','Karol Bagh','Daryaganj','Sadar Bazar'],
    'South Delhi':     ['Hauz Khas','Lajpat Nagar','Mehrauli','Saket','Kalkaji'],
    'North Delhi':     ['Civil Lines','Rohini','Pitampura','Model Town'],
    'East Delhi':      ['Laxmi Nagar','Preet Vihar','Shahdara','Vivek Vihar'],
    'West Delhi':      ['Janakpuri','Dwarka','Uttam Nagar','Tilak Nagar'],
    'New Delhi':       ['New Delhi','Connaught Place','RK Puram','Chanakyapuri'],
    'North West Delhi':['Shalimar Bagh','Ashok Vihar','Peera Garhi'],
    'South West Delhi':['Palam','Vasant Kunj','Vasant Vihar','Kapashera'],
    'North East Delhi':['Seelampur','Welcome','Johripur'],
  },
  'Chandigarh': {
    'Chandigarh':      ['Sector 17','Sector 22','Sector 35','Manimajra','Panchkula border'],
  },
  'Jammu & Kashmir': {
    'Jammu':           ['Jammu','Udhampur','Samba','Rajouri','Kathua'],
    'Srinagar':        ['Srinagar','Baramulla','Sopore','Budgam'],
    'Anantnag':        ['Anantnag','Pulwama','Kulgam','Shopian'],
    'Kupwara':         ['Kupwara','Handwara','Sogam'],
    'Doda':            ['Doda','Kishtwar','Ramban','Banihal'],
    'Poonch':          ['Poonch','Surankote','Mandi'],
  },
  'Ladakh': {
    'Leh':             ['Leh','Nubra','Pangong','Diskit'],
    'Kargil':          ['Kargil','Zanskar','Drass'],
  },
  'Puducherry': {
    'Puducherry':      ['Puducherry','Villianur','Ariyankuppam','Oulgaret'],
    'Karaikal':        ['Karaikal','Thirunallar'],
    'Mahe':            ['Mahe'],
    'Yanam':           ['Yanam'],
  },
  'Andaman & Nicobar Islands': {
    'South Andaman':   ['Port Blair','Garacharma','Bambooflat'],
    'North & Middle Andaman':['Mayabunder','Rangat','Diglipur'],
    'Nicobar':         ['Car Nicobar','Campbell Bay'],
  },
  'Lakshadweep': {
    'Lakshadweep':     ['Kavaratti','Agatti','Minicoy','Andrott'],
  },
  'Dadra & Nagar Haveli and Daman & Diu': {
    'Dadra & Nagar Haveli':['Silvassa','Amli','Naroli'],
    'Daman':           ['Daman','Nani Daman','Moti Daman'],
    'Diu':             ['Diu','Ghoghla'],
  },
};

/* ════════════════════════════════════════════
   CITY COORDINATES (for map)
   [lat, lng]
════════════════════════════════════════════ */
const CITY_COORDS = {
  // Madhya Pradesh
  'neemuch':          [24.4716, 74.8639],
  'dhar':             [22.5985, 75.3008],
  'bhopal':           [23.2599, 77.4126],
  'indore':           [22.7196, 75.8577],
  'gwalior':          [26.2183, 78.1828],
  'jabalpur':         [23.1815, 79.9864],
  'ujjain':           [23.1765, 75.7885],
  'ratlam':           [23.3315, 74.6943],
  'mandsaur':         [24.0762, 75.0690],
  'dewas':            [22.9676, 76.0534],
  'khandwa':          [21.8277, 76.3519],
  'khargone':         [21.8234, 75.6121],
  'jhabua':           [22.7669, 74.5953],
  'sagar':            [23.8388, 78.7378],
  'satna':            [24.5794, 80.8317],
  'rewa':             [24.5363, 81.3033],
  'shahdol':          [23.3038, 81.3581],
  'chhindwara':       [22.0569, 78.9391],
  'hoshangabad':      [22.7517, 77.7239],
  'raisen':           [23.3319, 77.7881],
  'vidisha':          [23.5251, 77.8162],
  'shivpuri':         [25.4294, 77.6659],
  'morena':           [26.5058, 77.9988],
  'tikamgarh':        [24.7438, 78.8315],
  'chhatarpur':       [24.9171, 79.5955],
  'balaghat':         [21.8135, 80.1853],
  'betul':            [21.9133, 77.9009],
  'seoni':            [22.0870, 79.5444],
  'datia':            [25.6675, 78.4611],
  'guna':             [24.6474, 77.3152],
  'pithampur':        [22.6108, 75.6956],
  'mhow':             [22.5586, 75.7570],
  'itarsi':           [22.6141, 77.7626],
  'mandideep':        [23.1023, 77.5316],
  // Rajasthan
  'jaipur':           [26.9124, 75.7873],
  'jodhpur':          [26.2389, 73.0243],
  'udaipur':          [24.5854, 73.7125],
  'kota':             [25.2138, 75.8648],
  'ajmer':            [26.4499, 74.6399],
  'bikaner':          [28.0229, 73.3119],
  'alwar':            [27.5530, 76.6346],
  'sikar':            [27.6095, 75.1398],
  'nagaur':           [27.2019, 73.7337],
  'bhilwara':         [25.3462, 74.6313],
  'jaisalmer':        [26.9157, 70.9083],
  'churu':            [28.2983, 74.9673],
  'jhunjhunu':        [28.1323, 75.3990],
  'bharatpur':        [27.2152, 77.4939],
  'dausa':            [26.8835, 76.3356],
  'tonk':             [26.1669, 75.7879],
  'sawai madhopur':   [25.9920, 76.3614],
  'barmer':           [25.7463, 71.3825],
  'pali':             [25.7711, 73.3234],
  'pushkar':          [26.4897, 74.5516],
  // Maharashtra
  'mumbai':           [19.0760, 72.8777],
  'pune':             [18.5204, 73.8567],
  'nagpur':           [21.1458, 79.0882],
  'nashik':           [20.0112, 73.7908],
  'aurangabad':       [19.8762, 75.3433],
  'solapur':          [17.6599, 75.9064],
  'kolhapur':         [16.7050, 74.2433],
  'thane':            [19.2183, 72.9781],
  'navi mumbai':      [19.0330, 73.0297],
  'amravati':         [20.9374, 77.7796],
  'akola':            [20.7059, 77.0083],
  'latur':            [18.4088, 76.5604],
  'nanded':           [19.1383, 77.3210],
  // Gujarat
  'ahmedabad':        [23.0225, 72.5714],
  'surat':            [21.1702, 72.8311],
  'vadodara':         [22.3072, 73.1812],
  'rajkot':           [22.3039, 70.8022],
  'bhavnagar':        [21.7645, 72.1519],
  'jamnagar':         [22.4707, 70.0577],
  'junagadh':         [21.5222, 70.4579],
  'gandhinagar':      [23.2156, 72.6369],
  'bhuj':             [23.2420, 69.6669],
  'anand':            [22.5645, 72.9289],
  'mehsana':          [23.5880, 72.3693],
  'palanpur':         [24.1722, 72.4383],
  'gandhidham':       [23.0753, 70.1337],
  // Karnataka
  'bengaluru':        [12.9716, 77.5946],
  'mysuru':           [12.2958, 76.6394],
  'dharwad':          [15.4589, 75.0078],
  'hubballi':         [15.3647, 75.1240],
  'belagavi':         [15.8497, 74.4977],
  'kalaburagi':       [17.3297, 76.8343],
  'mangaluru':        [12.9141, 74.8560],
  'tumakuru':         [13.3379, 77.1173],
  'shivamogga':       [13.9299, 75.5681],
  'ballari':          [15.1394, 76.9214],
  'bidar':            [17.9104, 77.5199],
  'udupi':            [13.3409, 74.7421],
  // Tamil Nadu
  'chennai':          [13.0827, 80.2707],
  'coimbatore':       [11.0168, 76.9558],
  'madurai':          [9.9252, 78.1198],
  'salem':            [11.6643, 78.1460],
  'tiruchirappalli':  [10.7905, 78.7047],
  'tirunelveli':      [8.7139, 77.7567],
  'erode':            [11.3410, 77.7172],
  'vellore':          [12.9165, 79.1325],
  'tiruppur':         [11.1085, 77.3411],
  'thanjavur':        [10.7870, 79.1378],
  'kancheepuram':     [12.8342, 79.7036],
  // Andhra Pradesh
  'visakhapatnam':    [17.6868, 83.2185],
  'vijayawada':       [16.5062, 80.6480],
  'guntur':           [16.3067, 80.4365],
  'tirupati':         [13.6288, 79.4192],
  'kakinada':         [16.9891, 82.2475],
  'rajahmundry':      [17.0005, 81.8040],
  'nellore':          [14.4426, 79.9865],
  'kurnool':          [15.8281, 78.0373],
  // Telangana
  'hyderabad':        [17.3850, 78.4867],
  'warangal':         [17.9784, 79.5941],
  'nizamabad':        [18.6726, 78.0940],
  'karimnagar':       [18.4386, 79.1288],
  'khammam':          [17.2473, 80.1514],
  'ramagundam':       [18.7573, 79.4742],
  // UP
  'lucknow':          [26.8467, 80.9462],
  'agra':             [27.1767, 78.0081],
  'kanpur':           [26.4499, 80.3319],
  'varanasi':         [25.3176, 82.9739],
  'prayagraj':        [25.4358, 81.8463],
  'meerut':           [28.9845, 77.7064],
  'noida':            [28.5355, 77.3910],
  'ghaziabad':        [28.6692, 77.4538],
  'bareilly':         [28.3670, 79.4304],
  'mathura':          [27.4924, 77.6737],
  'vrindavan':        [27.5796, 77.6965],
  'ayodhya':          [26.7922, 82.1998],
  'gorakhpur':        [26.7606, 83.3732],
  'aligarh':          [27.8974, 78.0880],
  'muzaffarnagar':    [29.4727, 77.7085],
  'saharanpur':       [29.9640, 77.5460],
  // Bihar
  'patna':            [25.5941, 85.1376],
  'gaya':             [24.7955, 85.0002],
  'muzaffarpur':      [26.1209, 85.3647],
  'bhagalpur':        [25.2425, 87.0097],
  'purnia':           [25.7771, 87.4753],
  'darbhanga':        [26.1542, 85.8918],
  'bodh gaya':        [24.6952, 84.9918],
  // West Bengal
  'kolkata':          [22.5726, 88.3639],
  'howrah':           [22.5958, 88.2636],
  'asansol':          [23.6833, 86.9833],
  'durgapur':         [23.5204, 87.3119],
  'siliguri':         [26.7271, 88.3953],
  'darjeeling':       [27.0360, 88.2627],
  'bardhaman':        [23.2324, 87.8615],
  // Punjab
  'ludhiana':         [30.9010, 75.8573],
  'amritsar':         [31.6340, 74.8723],
  'jalandhar':        [31.3260, 75.5762],
  'patiala':          [30.3398, 76.3869],
  'mohali':           [30.7046, 76.7179],
  'bathinda':         [30.2110, 74.9455],
  'gurdaspur':        [32.0413, 75.4056],
  'pathankot':        [32.2643, 75.6421],
  // Haryana
  'gurugram':         [28.4595, 77.0266],
  'faridabad':        [28.4089, 77.3178],
  'ambala':           [30.3752, 76.7821],
  'hisar':            [29.1492, 75.7217],
  'rohtak':           [28.8955, 76.6066],
  'karnal':           [29.6857, 76.9905],
  'panipat':          [29.3909, 76.9635],
  'sonipat':          [28.9931, 77.0151],
  // Himachal Pradesh
  'shimla':           [31.1048, 77.1734],
  'dharamsala':       [32.2190, 76.3234],
  'manali':           [32.2432, 77.1892],
  'kullu':            [31.9580, 77.1095],
  'solan':            [30.9045, 77.0967],
  // Uttarakhand
  'dehradun':         [30.3165, 78.0322],
  'haridwar':         [29.9457, 78.1642],
  'rishikesh':        [30.0869, 78.2676],
  'nainital':         [29.3803, 79.4636],
  'haldwani':         [29.2183, 79.5130],
  'rudrapur':         [28.9800, 79.4000],
  'mussoorie':        [30.4598, 78.0644],
  // Delhi
  'delhi':            [28.7041, 77.1025],
  'new delhi':        [28.6139, 77.2090],
  // Odisha
  'bhubaneswar':      [20.2961, 85.8245],
  'cuttack':          [20.4625, 85.8830],
  'rourkela':         [22.2270, 84.8686],
  'berhampur':        [19.3150, 84.7941],
  'sambalpur':        [21.4669, 83.9756],
  // Jharkhand
  'ranchi':           [23.3441, 85.3096],
  'jamshedpur':       [22.8046, 86.2029],
  'dhanbad':          [23.7957, 86.4304],
  'bokaro':           [23.7896, 85.9644],
  'hazaribagh':       [23.9925, 85.3595],
  // Chhattisgarh
  'raipur':           [21.2514, 81.6296],
  'bilaspur':         [22.0796, 82.1391],
  'bhilai':           [21.2140, 81.3785],
  'korba':            [22.3595, 82.7501],
  // Assam
  'guwahati':         [26.1445, 91.7362],
  'dibrugarh':        [27.4728, 94.9120],
  'jorhat':           [26.7465, 94.2026],
  'silchar':          [24.8333, 92.7789],
  // Kerala
  'thiruvananthapuram':[8.5241, 76.9366],
  'kochi':            [9.9312, 76.2673],
  'kozhikode':        [11.2588, 75.7804],
  'thrissur':         [10.5276, 76.2144],
  'kollam':           [8.8932, 76.6141],
  'palakkad':         [10.7867, 76.6548],
  'alappuzha':        [9.4981, 76.3388],
  'kottayam':         [9.5916, 76.5222],
  'kannur':           [11.8745, 75.3704],
  // Goa
  'panaji':           [15.4909, 73.8278],
  'margao':           [15.2832, 73.9862],
  'vasco da gama':    [15.3981, 73.8119],
  // Chandigarh
  'chandigarh':       [30.7333, 76.7794],
  // J&K
  'jammu':            [32.7266, 74.8570],
  'srinagar':         [34.0837, 74.7973],
  // Ladakh
  'leh':              [34.1526, 77.5771],
  'kargil':           [34.5539, 76.1349],
  // Puducherry
  'puducherry':       [11.9416, 79.8083],
};

/* ════════════════════════════════════════════
   SAMPLE DATA
════════════════════════════════════════════ */
const SAMPLE_DATA = {
  name:           'Aishwarya Rai',
  dob:            '1973-11-01',
  tob:            '04:47 AM',
  pobState:       'Karnataka',
  pobDistrict:    'Dakshina Kannada',
  pobCity:        'Mangaluru',
  height:         "5'7\"",
  complexion:     'Fair',
  religious:      'Hindu',
  caste:          'Bunt',
  rashi:          '♏ वृश्चिक (Vrischika) — Scorpio ',
  manglik:        'No',
  gotra:          'Kashyapa',
  dadiGotra:      '',
  motherGotra:    'Bharadwaja',
  education:      'B.Arch, Rachana Sansad Mumbai',
  occupation:     'Actress & UNICEF Goodwill Ambassador',
  income:         '₹15,00,00,000 per annum',
  fatherName:     'Mr. Krishnaraj Rai',
  fatherOcc:      'Naval Commander (Retd.)',
  motherName:     'Mrs. Vrinda Rai',
  motherOcc:      'Homemaker',
  sisters:        '0',
  brothers:       '1 (Aditya Rai)',
  homeState:      'Maharashtra',
  homeDistrict:   'Mumbai Suburban',
  homeCity:       'Andheri',
  addressDetail:  'Juhu',
  mobile:         '+91 98200 XXXXX',
};

/* ════════════════════════════════════════════
   IMPROVED GANESH JI SVG
════════════════════════════════════════════ */
const GANESH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="60" height="76">
  <!-- Halo / Prabhamandal -->
  <circle cx="50" cy="54" r="42" fill="none" stroke="#C9A84C" stroke-width="2.5" opacity="0.7"/>
  <circle cx="50" cy="54" r="38" fill="none" stroke="#C9A84C" stroke-width="1" opacity="0.4"/>
  <!-- Lotus petals on halo -->
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(0,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(45,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(90,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(135,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(180,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(225,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(270,50,54)"/>
  <ellipse cx="50" cy="12" rx="4" ry="7" fill="#C9A84C" opacity="0.5" transform="rotate(315,50,54)"/>

  <!-- Mukut (Crown) — 5 pointed peaks -->
  <polygon points="50,3 43,17 47,15 50,8 53,15 57,17" fill="#C9A84C"/>
  <polygon points="37,15 30,11 33,19 38,20" fill="#C9A84C"/>
  <polygon points="63,15 70,11 67,19 62,20" fill="#C9A84C"/>
  <!-- Crown band -->
  <rect x="29" y="18" width="42" height="10" rx="3" fill="#8B0000"/>
  <rect x="31" y="19.5" width="38" height="7" rx="2" fill="#C9A84C" opacity="0.6"/>
  <!-- Crown gems -->
  <circle cx="50" cy="23" r="3.5" fill="#C0392B"/>
  <circle cx="38" cy="22" r="2"   fill="#2471A3"/>
  <circle cx="62" cy="22" r="2"   fill="#1E8449"/>
  <circle cx="33" cy="23" r="1.5" fill="#FFD700"/>
  <circle cx="67" cy="23" r="1.5" fill="#FFD700"/>

  <!-- Ears -->
  <ellipse cx="12" cy="60" rx="14" ry="19" fill="#E8824A"/>
  <ellipse cx="88" cy="60" rx="14" ry="19" fill="#E8824A"/>
  <ellipse cx="12" cy="60" rx="9"  ry="13" fill="#F5A87A"/>
  <ellipse cx="88" cy="60" rx="9"  ry="13" fill="#F5A87A"/>
  <!-- Ear veins -->
  <path d="M8,55 Q10,60 8,67" fill="none" stroke="#D4703A" stroke-width="0.8" opacity="0.6"/>
  <!-- Ear ornament -->
  <circle cx="5"  cy="60" r="3.5" fill="#C9A84C"/>
  <circle cx="95" cy="60" r="3.5" fill="#C9A84C"/>
  <circle cx="5"  cy="60" r="1.5" fill="#8B0000"/>
  <circle cx="95" cy="60" r="1.5" fill="#8B0000"/>

  <!-- Head -->
  <ellipse cx="50" cy="57" rx="30" ry="33" fill="#E8824A"/>
  <!-- Head highlight -->
  <ellipse cx="42" cy="46" rx="12" ry="14" fill="#F5A87A" opacity="0.45"/>

  <!-- Forehead tilak / bindi -->
  <ellipse cx="50" cy="40" rx="5" ry="6"   fill="#8B0000"/>
  <line x1="50" y1="34" x2="50" y2="29"    stroke="#8B0000" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="45" y1="36" x2="40" y2="33"    stroke="#8B0000" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="55" y1="36" x2="60" y2="33"    stroke="#8B0000" stroke-width="1.5" stroke-linecap="round"/>

  <!-- Third eye (Trinetra) -->
  <ellipse cx="50" cy="47" rx="5.5" ry="3.5" fill="white"  stroke="#8B0000" stroke-width="0.8"/>
  <ellipse cx="50" cy="47" rx="2.8" ry="1.8" fill="#8B0000"/>
  <circle  cx="50" cy="47" r="1"              fill="#FFD700"/>

  <!-- Eyes -->
  <ellipse cx="37" cy="57" rx="6.5" ry="5.5" fill="white"  stroke="#2C1810" stroke-width="1.2"/>
  <ellipse cx="63" cy="57" rx="6.5" ry="5.5" fill="white"  stroke="#2C1810" stroke-width="1.2"/>
  <circle  cx="37" cy="57" r="3.5"            fill="#1A0A00"/>
  <circle  cx="63" cy="57" r="3.5"            fill="#1A0A00"/>
  <circle  cx="38.5" cy="55.5" r="1.2"        fill="white"/>
  <circle  cx="64.5" cy="55.5" r="1.2"        fill="white"/>

  <!-- Eyebrows -->
  <path d="M30,51 Q37,47 44,51" fill="none" stroke="#2C1810" stroke-width="2"   stroke-linecap="round"/>
  <path d="M56,51 Q63,47 70,51" fill="none" stroke="#2C1810" stroke-width="2"   stroke-linecap="round"/>

  <!-- Cheeks (rosy) -->
  <ellipse cx="25" cy="65" rx="8" ry="5.5" fill="#F08050" opacity="0.3"/>
  <ellipse cx="75" cy="65" rx="8" ry="5.5" fill="#F08050" opacity="0.3"/>

  <!-- Nose -->
  <ellipse cx="50" cy="66" rx="5.5" ry="4.5" fill="#D4703A"/>
  <circle  cx="47.5" cy="65.5" r="1.8" fill="#B05030" opacity="0.7"/>
  <circle  cx="52.5" cy="65.5" r="1.8" fill="#B05030" opacity="0.7"/>

  <!-- Left tusk (full) -->
  <path d="M38,77 L25,98 L30,99 L43,77 Z" fill="#FFFDE7" stroke="#C9A84C" stroke-width="1"/>
  <!-- Right tusk (broken — Ekdanta) -->
  <path d="M62,77 L71,91 L67,92 L58,77 Z" fill="#FFFDE7" stroke="#C9A84C" stroke-width="1"/>
  <!-- Tusk crack -->
  <line x1="69" y1="89" x2="73" y2="94" stroke="#C9A84C" stroke-width="1.5" stroke-linecap="round"/>

  <!-- Trunk curling left (Vamavarta — auspicious) -->
  <path d="M44,72 Q33,85 28,98 Q25,107 34,110 Q42,113 44,106"
        fill="none" stroke="#E8824A" stroke-width="9" stroke-linecap="round"/>
  <path d="M44,72 Q33,85 28,98 Q25,107 34,110 Q42,113 44,106"
        fill="none" stroke="#D4703A" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M44,72 Q33,85 28,98 Q25,107 34,110 Q42,113 44,106"
        fill="none" stroke="#F5A87A" stroke-width="1.8" stroke-linecap="round"/>
  <!-- Trunk tip lines -->
  <path d="M42,104 Q36,107 34,110" fill="none" stroke="#D4703A" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M44,100 Q38,103 36,107" fill="none" stroke="#D4703A" stroke-width="1"   stroke-linecap="round"/>

  <!-- Necklace -->
  <path d="M22,78 Q50,92 78,78"
        fill="none" stroke="#C9A84C" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="50" cy="89" r="4"   fill="#C9A84C"/>
  <circle cx="50" cy="89" r="1.8" fill="#8B0000"/>
  <circle cx="38" cy="84" r="2.8" fill="#C0392B"/>
  <circle cx="62" cy="84" r="2.8" fill="#C0392B"/>
  <circle cx="44" cy="87" r="1.8" fill="#C9A84C"/>
  <circle cx="56" cy="87" r="1.8" fill="#C9A84C"/>
  <circle cx="31" cy="81" r="2"   fill="#C9A84C"/>
  <circle cx="69" cy="81" r="2"   fill="#C9A84C"/>
</svg>`;

/* ════════════════════════════════════════════
   SWASTIK SVG
════════════════════════════════════════════ */
function makeSwastik(size = 36) {
  const t = size / 3;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
    <path fill="#C9A84C" d="
      M ${t},0 L ${2*t},0 L ${2*t},${t}
      L ${size},${t} L ${size},${2*t}
      L ${2*t},${2*t} L ${2*t},${size}
      L ${t},${size} L ${t},${2*t}
      L 0,${2*t} L 0,${t} L ${t},${t} Z
    "/>
    <rect x="${2*t}" y="0"      width="${t}" height="${t}" fill="#C9A84C"/>
    <rect x="${2*t}" y="${2*t}" width="${t}" height="${t}" fill="#C9A84C"/>
    <rect x="0"      y="${2*t}" width="${t}" height="${t}" fill="#C9A84C"/>
    <rect x="0"      y="0"      width="${t}" height="${t}" fill="#C9A84C"/>
  </svg>`;
}

/* ════════════════════════════════════════════
   ORNAMENT DIVIDER
════════════════════════════════════════════ */
function makeOrnament() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 16" width="100%" height="14" preserveAspectRatio="none">
    <line x1="0"   y1="8" x2="198" y2="8" stroke="#C9A84C" stroke-width="1.5"/>
    <line x1="342" y1="8" x2="540" y2="8" stroke="#C9A84C" stroke-width="1.5"/>
    <rect x="192"  y="5"  width="6" height="6" transform="rotate(45,195,8)" fill="#C9A84C"/>
    <rect x="342"  y="5"  width="6" height="6" transform="rotate(45,345,8)" fill="#C9A84C"/>
    <ellipse cx="270" cy="5"  rx="12" ry="7" fill="#C0392B"/>
    <ellipse cx="270" cy="11" rx="12" ry="7" fill="#C0392B"/>
    <circle  cx="270" cy="8"  r="4.5" fill="#C9A84C"/>
    <circle  cx="270" cy="8"  r="2"   fill="#8B0000"/>
    <circle cx="160" cy="8"  r="2.5" fill="#C9A84C"/>
    <circle cx="380" cy="8"  r="2.5" fill="#C9A84C"/>
    <circle cx="120" cy="8"  r="1.8" fill="#C9A84C" opacity="0.6"/>
    <circle cx="420" cy="8"  r="1.8" fill="#C9A84C" opacity="0.6"/>
  </svg>`;
}

/* ════════════════════════════════════════════
   MAP ORNAMENT (small)
════════════════════════════════════════════ */
function makeSmallOrnament() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 10" width="40" height="8">
    <line x1="0" y1="5" x2="20" y2="5" stroke="#C9A84C" stroke-width="1"/>
    <line x1="40" y1="5" x2="60" y2="5" stroke="#C9A84C" stroke-width="1"/>
    <circle cx="30" cy="5" r="4" fill="#C9A84C" opacity="0.8"/>
  </svg>`;
}

/* ════════════════════════════════════════════
   INJECT SVGs
════════════════════════════════════════════ */
function injectSVGs() {
  // Corner swastikas
  ['swastik-tl','swastik-tr','swastik-bl','swastik-br'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = makeSwastik(36);
  });

  // Ganesh images — use the base64 PNG if loaded, otherwise keep as-is
  document.querySelectorAll('.ganesh-img').forEach(img => {
    if (typeof GANESH_IMG_SRC !== 'undefined') img.src = GANESH_IMG_SRC;
  });

  // Ornament dividers
  const oTop  = document.getElementById('ornament-top');
  const oBot  = document.getElementById('ornament-bottom');
  const oMap1 = document.getElementById('map-heading-ornament');
  const oMap2 = document.getElementById('map-heading-ornament2');
  if (oTop)  oTop.innerHTML  = makeOrnament();
  if (oBot)  oBot.innerHTML  = makeOrnament();
  if (oMap1) oMap1.innerHTML = makeSmallOrnament();
  if (oMap2) oMap2.innerHTML = makeSmallOrnament();
}

/* ════════════════════════════════════════════
   ZODIAC DROPDOWN
════════════════════════════════════════════ */
function initZodiacDropdown() {
  const sel = document.getElementById('f-rashi');
  ZODIAC.forEach(z => {
    const opt = document.createElement('option');
    const val = `${z.emoji} ${z.hi} — ${z.en} `;
    opt.value = val;
    opt.textContent = val;
    sel.appendChild(opt);
  });
}

/* ════════════════════════════════════════════
   CASCADING LOCATION DROPDOWNS
════════════════════════════════════════════ */
function populateStateDropdown(selId) {
  const sel = document.getElementById(selId);
  Object.keys(INDIA).sort().forEach(state => {
    const opt = document.createElement('option');
    opt.value = state;
    opt.textContent = state;
    sel.appendChild(opt);
  });
}

function populateDistrictDropdown(districtSelId, citySelId, stateName) {
  const dSel = document.getElementById(districtSelId);
  const cSel = document.getElementById(citySelId);
  dSel.innerHTML = '<option value="">— District —</option>';
  cSel.innerHTML = '<option value="">— City —</option>';
  cSel.disabled  = true;
  if (!stateName || !INDIA[stateName]) { dSel.disabled = true; return; }
  Object.keys(INDIA[stateName]).sort().forEach(district => {
    const opt = document.createElement('option');
    opt.value = district;
    opt.textContent = district;
    dSel.appendChild(opt);
  });
  dSel.disabled = false;
}

function populateCityDropdown(citySelId, stateName, districtName) {
  const cSel = document.getElementById(citySelId);
  cSel.innerHTML = '<option value="">— City —</option>';
  if (!stateName || !districtName || !INDIA[stateName] || !INDIA[stateName][districtName]) {
    cSel.disabled = true; return;
  }
  INDIA[stateName][districtName].forEach(city => {
    const opt = document.createElement('option');
    opt.value = city;
    opt.textContent = city;
    cSel.appendChild(opt);
  });
  cSel.disabled = false;
}

function setSelectValue(selId, value) {
  const sel = document.getElementById(selId);
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === value) { sel.selectedIndex = i; return; }
  }
}

function initLocationDropdowns() {
  // Populate all 4 state dropdowns
  populateStateDropdown('f-pob-state');
  populateStateDropdown('f-home-state');

  // Place of Birth cascade
  document.getElementById('f-pob-state').addEventListener('change', e => {
    populateDistrictDropdown('f-pob-district', 'f-pob-city', e.target.value);
    updatePOBPreview();
    updateMapMarker('pob');
  });
  document.getElementById('f-pob-district').addEventListener('change', e => {
    const state = document.getElementById('f-pob-state').value;
    populateCityDropdown('f-pob-city', state, e.target.value);
    updatePOBPreview();
    updateMapMarker('pob');
  });
  document.getElementById('f-pob-city').addEventListener('change', () => {
    updatePOBPreview();
    updateMapMarker('pob');
  });

  // Hometown/Address cascade
  document.getElementById('f-home-state').addEventListener('change', e => {
    populateDistrictDropdown('f-home-district', 'f-home-city', e.target.value);
    updateAddressPreview();
    updateMapMarker('home');
  });
  document.getElementById('f-home-district').addEventListener('change', e => {
    const state = document.getElementById('f-home-state').value;
    populateCityDropdown('f-home-city', state, e.target.value);
    updateAddressPreview();
    updateMapMarker('home');
  });
  document.getElementById('f-home-city').addEventListener('change', () => {
    updateAddressPreview();
    updateMapMarker('home');
  });

  document.getElementById('f-address-detail').addEventListener('input', updateAddressPreview);
}

function updatePOBPreview() {
  const city    = document.getElementById('f-pob-city').value;
  const state   = document.getElementById('f-pob-state').value;
  const preview = document.getElementById('p-pob');
  if (city && state) preview.textContent = `${city}, ${state}`;
  else if (city)     preview.textContent = city;
  else if (state)    preview.textContent = state;
  else               preview.textContent = '—';
}

function updateAddressPreview() {
  const city   = document.getElementById('f-home-city').value;
  const state  = document.getElementById('f-home-state').value;
  const detail = document.getElementById('f-address-detail').value.trim();
  let addr = '';
  if (detail) addr += detail + ', ';
  if (city)   addr += city;
  if (city && state) addr += ', ' + state;
  else if (state) addr += state;
  document.getElementById('p-address').textContent = addr || '—';
}

/* ════════════════════════════════════════════
   TIME OF BIRTH DROPDOWNS
════════════════════════════════════════════ */
function updateTOBPreview() {
  const h = document.getElementById('f-tob-hour').value;
  const m = document.getElementById('f-tob-min').value;
  const p = document.getElementById('f-tob-period').value;
  const preview = document.getElementById('p-tob');
  if (h && m) preview.textContent = `${h}:${m} ${p}`;
  else preview.textContent = '—';
}

function initTimeDropdowns() {
  const hourSel = document.getElementById('f-tob-hour');
  const minSel  = document.getElementById('f-tob-min');

  for (let h = 1; h <= 12; h++) {
    const opt = document.createElement('option');
    opt.value = String(h).padStart(2, '0');
    opt.textContent = String(h).padStart(2, '0');
    hourSel.appendChild(opt);
  }
  for (let m = 0; m < 60; m++) {
    const opt = document.createElement('option');
    opt.value = String(m).padStart(2, '0');
    opt.textContent = String(m).padStart(2, '0');
    minSel.appendChild(opt);
  }

  hourSel.addEventListener('change', updateTOBPreview);
  minSel.addEventListener('change',  updateTOBPreview);
  document.getElementById('f-tob-period').addEventListener('change', updateTOBPreview);
}

/* ════════════════════════════════════════════
   SIMPLE FIELD BINDINGS (non-location fields)
════════════════════════════════════════════ */
const FIELD_MAP = {
  'f-name':        'p-name',
  'f-dob':         'p-dob',
  'f-height':      'p-height',
  'f-complexion':  'p-complexion',
  'f-religious':   'p-religious',
  'f-caste':       'p-caste',
  'f-rashi':       'p-rashi',
  'f-manglik':     'p-manglik',
  'f-gotra':       'p-gotra',
  'f-dadi-gotra':  'p-dadi-gotra',
  'f-mother-gotra':'p-mother-gotra',
  'f-education':   'p-education',
  'f-occupation':  'p-occupation',
  'f-income':      'p-income',
  'f-father-name': 'p-father-name',
  'f-father-occ':  'p-father-occ',
  'f-mother-name': 'p-mother-name',
  'f-mother-occ':  'p-mother-occ',
  'f-sisters':     'p-sisters',
  'f-brothers':    'p-brothers',
  'f-mobile':      'p-mobile',
};

function formatDateForPreview(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function bindLivePreview() {
  Object.entries(FIELD_MAP).forEach(([inputId, previewId]) => {
    const el      = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (!el || !preview) return;
    el.addEventListener('input', () => {
      if (inputId === 'f-dob') {
        preview.textContent = formatDateForPreview(el.value) || '—';
      } else {
        preview.textContent = el.value.trim() || '—';
      }
      if (inputId === 'f-name') {
        document.getElementById('preview-photo-name').textContent = el.value.trim() || 'Name';
      }
    });
  });
}

/* ════════════════════════════════════════════
   PHOTO UPLOAD
════════════════════════════════════════════ */
// Use Ganesh Ji as default profile placeholder if available
const PLACEHOLDER = (typeof GANESH_IMG_SRC !== 'undefined')
  ? GANESH_IMG_SRC
  : 'data:image/svg+xml;base64,' + btoa(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 200">
        <rect width="150" height="200" fill="#E8D5C4"/>
        <circle cx="75" cy="75" r="38" fill="#C4A89A"/>
        <ellipse cx="75" cy="175" rx="58" ry="48" fill="#C4A89A"/>
        <text x="75" y="110" text-anchor="middle" font-size="10" fill="#8B6050" font-family="sans-serif">Upload Photo</text>
      </svg>`
    );

function initPhotoUpload() {
  const fileInput  = document.getElementById('photo-input');
  const dropZone   = document.getElementById('photo-drop-zone');
  const previewImg = document.getElementById('preview-photo');
  const thumbImg   = document.getElementById('photo-thumb');
  const clearBtn   = document.getElementById('clear-photo-btn');

  previewImg.src = PLACEHOLDER;
  thumbImg.src   = PLACEHOLDER;

  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) loadPhoto(e.target.files[0]);
  });
  dropZone.addEventListener('dragover',  e => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) loadPhoto(f);
  });
  clearBtn.addEventListener('click', () => {
    previewImg.src  = PLACEHOLDER;
    thumbImg.src    = PLACEHOLDER;
    fileInput.value = '';
  });
}

function loadPhoto(file) {
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('preview-photo').src = e.target.result;
    document.getElementById('photo-thumb').src   = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* ════════════════════════════════════════════
   PHOTO PLACEMENT TOGGLE
════════════════════════════════════════════ */
function initPhotoPlacement() {
  document.querySelectorAll('input[name="photo-pos"]').forEach(r => {
    r.addEventListener('change', e => {
      const card = document.getElementById('biodata-card');
      card.classList.remove('photo-right', 'photo-center');
      card.classList.add('photo-' + e.target.value);
    });
  });
}

/* ════════════════════════════════════════════
   MAP
════════════════════════════════════════════ */
let leafletMap   = null;
let pobMarker    = null;
let homeMarker   = null;

const POB_ICON = L.divIcon({
  html: `<div style="background:#C0392B;color:white;border-radius:50% 50% 50% 0;width:28px;height:28px;
         display:flex;align-items:center;justify-content:center;font-size:14px;
         border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4);
         transform:rotate(-45deg)"><span style="transform:rotate(45deg)">📍</span></div>`,
  className: '',
  iconSize:   [28, 28],
  iconAnchor: [14, 28],
  popupAnchor:[0, -30],
});
const HOME_ICON = L.divIcon({
  html: `<div style="background:#1565C0;color:white;border-radius:50% 50% 50% 0;width:28px;height:28px;
         display:flex;align-items:center;justify-content:center;font-size:14px;
         border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4);
         transform:rotate(-45deg)"><span style="transform:rotate(45deg)">🏠</span></div>`,
  className: '',
  iconSize:   [28, 28],
  iconAnchor: [14, 28],
  popupAnchor:[0, -30],
});

function initMap() {
  if (leafletMap) return;
  leafletMap = L.map('leaflet-map', {
    center: [22.5, 78.5],
    zoom:   5,
    zoomControl: true,
    scrollWheelZoom: false,
  });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap',
    maxZoom: 18,
  }).addTo(leafletMap);

  // Add India outline boundary layer via color-coded tiles
  setTimeout(() => leafletMap.invalidateSize(), 200);
}

function getCoords(cityName, stateName) {
  if (!cityName) return null;
  const key = cityName.toLowerCase().trim();
  if (CITY_COORDS[key]) return CITY_COORDS[key];

  // Try state capital as fallback
  const stateCapitals = {
    'Madhya Pradesh':'bhopal','Rajasthan':'jaipur','Maharashtra':'mumbai',
    'Gujarat':'ahmedabad','Uttar Pradesh':'lucknow','Karnataka':'bengaluru',
    'Tamil Nadu':'chennai','Andhra Pradesh':'visakhapatnam','Telangana':'hyderabad',
    'West Bengal':'kolkata','Bihar':'patna','Punjab':'chandigarh',
    'Haryana':'chandigarh','Odisha':'bhubaneswar','Kerala':'thiruvananthapuram',
    'Jharkhand':'ranchi','Chhattisgarh':'raipur','Assam':'guwahati',
    'Himachal Pradesh':'shimla','Uttarakhand':'dehradun','Delhi':'new delhi',
    'Goa':'panaji','Sikkim':'gangtok',
  };
  if (stateName && stateCapitals[stateName]) {
    return CITY_COORDS[stateCapitals[stateName]] || null;
  }
  return null;
}

async function updateMapMarker(type) {
  if (!leafletMap) return;

  const isHome = type === 'home';
  const citySelId  = isHome ? 'f-home-city'  : 'f-pob-city';
  const stateSelId = isHome ? 'f-home-state' : 'f-pob-state';
  const cityName   = document.getElementById(citySelId).value;
  const stateName  = document.getElementById(stateSelId).value;

  if (!cityName) {
    if (isHome && homeMarker) { homeMarker.remove(); homeMarker = null; }
    if (!isHome && pobMarker) { pobMarker.remove();  pobMarker  = null; }
    return;
  }

  let coords = getCoords(cityName, stateName);

  // Nominatim geocoding fallback (online)
  if (!coords) {
    try {
      const q    = encodeURIComponent(`${cityName}, ${stateName}, India`);
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1&countrycodes=in`, {
        headers: { 'Accept-Language': 'en' }
      });
      const data = await resp.json();
      if (data && data.length > 0) {
        coords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
        CITY_COORDS[cityName.toLowerCase()] = coords; // cache
      }
    } catch (e) { /* offline or failed */ }
  }

  if (!coords) return;

  if (isHome) {
    if (homeMarker) homeMarker.remove();
    homeMarker = L.marker(coords, { icon: HOME_ICON }).addTo(leafletMap)
      .bindPopup(`<b>🏠 ${cityName}</b><br>${stateName}<br><small style="color:#1565C0">Hometown</small>`);
  } else {
    if (pobMarker) pobMarker.remove();
    pobMarker = L.marker(coords, { icon: POB_ICON }).addTo(leafletMap)
      .bindPopup(`<b>📍 ${cityName}</b><br>${stateName}<br><small style="color:#C0392B">Place of Birth</small>`);
  }

  fitMapBounds();
}

function fitMapBounds() {
  const markers = [pobMarker, homeMarker].filter(Boolean);
  if (markers.length === 0) return;
  if (markers.length === 1) {
    leafletMap.setView(markers[0].getLatLng(), 9);
    return;
  }
  const group = L.featureGroup(markers);
  leafletMap.fitBounds(group.getBounds().pad(0.3));
}

/* ════════════════════════════════════════════
   MAP TOGGLE
════════════════════════════════════════════ */
function initMapToggle() {
  document.getElementById('toggle-map').addEventListener('change', e => {
    const section = document.getElementById('map-section');
    if (e.target.checked) {
      section.classList.add('visible');
      // Init map lazily on first show
      setTimeout(() => {
        initMap();
        // Place markers for current selections
        updateMapMarker('pob');
        updateMapMarker('home');
      }, 100);
    } else {
      section.classList.remove('visible');
    }
  });
}

/* ════════════════════════════════════════════
   POPULATE FROM DATA
════════════════════════════════════════════ */
async function populateFromData(data) {
  // Simple fields
  Object.entries(FIELD_MAP).forEach(([inputId]) => {
    const dataKey = inputIdToDataKey(inputId);
    if (!dataKey || data[dataKey] === undefined) return;
    const el = document.getElementById(inputId);
    if (!el) return;
    el.value = data[dataKey];
    el.dispatchEvent(new Event('input'));
  });

  // Rashi — find matching zodiac option
  if (data.rashi) {
    const sel = document.getElementById('f-rashi');
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === data.rashi) {
        sel.selectedIndex = i; break;
      }
    }
    document.getElementById('p-rashi').textContent = data.rashi || '—';
  }

  // Place of Birth cascade
  if (data.pobState) {
    setSelectValue('f-pob-state', data.pobState);
    populateDistrictDropdown('f-pob-district', 'f-pob-city', data.pobState);
    if (data.pobDistrict) {
      setSelectValue('f-pob-district', data.pobDistrict);
      populateCityDropdown('f-pob-city', data.pobState, data.pobDistrict);
      if (data.pobCity) setSelectValue('f-pob-city', data.pobCity);
    }
  }
  updatePOBPreview();

  // Hometown cascade
  if (data.homeState) {
    setSelectValue('f-home-state', data.homeState);
    populateDistrictDropdown('f-home-district', 'f-home-city', data.homeState);
    if (data.homeDistrict) {
      setSelectValue('f-home-district', data.homeDistrict);
      populateCityDropdown('f-home-city', data.homeState, data.homeDistrict);
      if (data.homeCity) setSelectValue('f-home-city', data.homeCity);
    }
  }
  if (data.addressDetail !== undefined) {
    document.getElementById('f-address-detail').value = data.addressDetail;
  }
  updateAddressPreview();

  // Time of Birth — parse "HH:MM AM/PM" and set the three selects
  if (data.tob) {
    const tobMatch = data.tob.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (tobMatch) {
      setSelectValue('f-tob-hour',   String(parseInt(tobMatch[1])).padStart(2, '0'));
      setSelectValue('f-tob-min',    tobMatch[2]);
      setSelectValue('f-tob-period', tobMatch[3].toUpperCase());
    }
    updateTOBPreview();
  }
}

function inputIdToDataKey(id) {
  const map = {
    'f-name': 'name', 'f-dob': 'dob',
    'f-height': 'height', 'f-complexion': 'complexion',
    'f-religious': 'religious', 'f-caste': 'caste',
    'f-rashi': 'rashi', 'f-manglik': 'manglik',
    'f-gotra': 'gotra', 'f-dadi-gotra': 'dadiGotra', 'f-mother-gotra': 'motherGotra',
    'f-education': 'education', 'f-occupation': 'occupation', 'f-income': 'income',
    'f-father-name': 'fatherName', 'f-father-occ': 'fatherOcc',
    'f-mother-name': 'motherName', 'f-mother-occ': 'motherOcc',
    'f-sisters': 'sisters', 'f-brothers': 'brothers',
    'f-mobile': 'mobile',
  };
  return map[id] || null;
}

/* ════════════════════════════════════════════
   PRINT & PDF
════════════════════════════════════════════ */
async function downloadPDF() {
  const btn = document.getElementById('btn-pdf');
  btn.textContent = '⏳ Generating…';
  btn.disabled = true;

  const card = document.getElementById('biodata-card');
  const origShadow   = card.style.boxShadow;
  const origOverflow = card.style.overflow;
  card.style.boxShadow = 'none';
  card.style.overflow  = 'visible';

  await document.fonts.ready;

  try {
    const canvas = await html2canvas(card, {
      scale: 2, useCORS: true, allowTaint: true, logging: false,
      backgroundColor: '#ffffff',
      width:  card.scrollWidth,
      height: card.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pdfW  = pdf.internal.pageSize.getWidth();
    const pdfH  = pdf.internal.pageSize.getHeight();
    const imgH  = (canvas.height * pdfW) / canvas.width;

    if (imgH <= pdfH) {
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, imgH);
    } else {
      let y = 0; let page = 0;
      const pageHPx = (pdfH * canvas.width) / pdfW;
      while (y < canvas.height) {
        if (page > 0) pdf.addPage();
        const sliceH  = Math.min(pageHPx, canvas.height - y);
        const sc      = document.createElement('canvas');
        sc.width  = canvas.width;
        sc.height = sliceH;
        sc.getContext('2d').drawImage(canvas, 0, -y);
        pdf.addImage(sc.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, pdfW, (sliceH * pdfW) / canvas.width);
        y += pageHPx; page++;
      }
    }

    const name = (document.getElementById('f-name').value || 'Biodata').replace(/\s+/g, '_');
    pdf.save(`Marriage_Biodata_${name}.pdf`);

  } catch (err) {
    alert('PDF generation failed. Try the Print button instead.');
    console.error(err);
  } finally {
    card.style.boxShadow = origShadow;
    card.style.overflow  = origOverflow;
    btn.textContent = '⬇ Download PDF';
    btn.disabled    = false;
  }
}

/* ════════════════════════════════════════════
   COLLAPSIBLE FORM SECTIONS
════════════════════════════════════════════ */
function initCollapsibleSections() {
  const isMobile = window.innerWidth < 768;

  document.querySelectorAll('.form-section').forEach((section, idx) => {
    const h3 = section.querySelector('h3');
    if (!h3) return;

    // Wrap all siblings of h3 into a .section-body div
    const body = document.createElement('div');
    body.className = 'section-body';
    [...section.children].forEach(child => {
      if (child !== h3) body.appendChild(child);
    });
    section.appendChild(body);

    // Collapse all sections except the first on mobile
    const startCollapsed = isMobile && idx > 0;
    if (startCollapsed) {
      body.style.maxHeight = '0';
      section.classList.add('collapsed');
    } else {
      body.style.maxHeight = body.scrollHeight + 'px';
      // After initial render, lift the constraint so dropdowns can expand freely
      setTimeout(() => {
        if (!section.classList.contains('collapsed')) body.style.maxHeight = 'none';
      }, 400);
    }

    h3.addEventListener('click', () => {
      if (section.classList.contains('collapsed')) {
        // Expanding
        section.classList.remove('collapsed');
        body.style.maxHeight = body.scrollHeight + 'px';
        body.addEventListener('transitionend', () => {
          if (!section.classList.contains('collapsed')) body.style.maxHeight = 'none';
        }, { once: true });
      } else {
        // Collapsing — force a numeric maxHeight first so transition fires
        body.style.maxHeight = body.scrollHeight + 'px';
        body.getBoundingClientRect(); // flush layout
        body.style.maxHeight = '0';
        section.classList.add('collapsed');
      }
    });
  });
}

/* ════════════════════════════════════════════
   SCALE BIODATA CARD FOR MOBILE
════════════════════════════════════════════ */
function scaleBiodataCard() {
  const card  = document.getElementById('biodata-card');
  const panel = document.getElementById('preview-panel');
  if (!card || !panel) return;

  if (window.innerWidth >= 768) {
    card.style.zoom = '';
    return;
  }
  // 210mm ≈ 794px at 96dpi; leave 16px breathing room
  const availW  = panel.clientWidth - 16;
  const nominalW = 794;
  const scale   = Math.min(1, availW / nominalW);
  card.style.zoom = scale;
}

window.addEventListener('resize', scaleBiodataCard);

/* ════════════════════════════════════════════
   MOBILE TAB SWITCHING
════════════════════════════════════════════ */
function initMobileTabs() {
  const tabs    = document.querySelectorAll('.m-tab');
  const editor  = document.getElementById('editor-panel');
  const preview = document.getElementById('preview-panel');

  function switchTo(view) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.view === view));
    if (view === 'edit') {
      editor.classList.add('panel-active');
      preview.classList.remove('panel-active');
    } else {
      editor.classList.remove('panel-active');
      preview.classList.add('panel-active');
      requestAnimationFrame(scaleBiodataCard);
    }
  }

  tabs.forEach(tab => tab.addEventListener('click', () => switchTo(tab.dataset.view)));

  // On mobile start with Edit panel visible
  if (window.innerWidth < 768) switchTo('edit');
}

/* ════════════════════════════════════════════
   INIT
════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', async () => {
  injectSVGs();
  initZodiacDropdown();
  initTimeDropdowns();
  initLocationDropdowns();
  bindLivePreview();
  initPhotoUpload();
  initPhotoPlacement();
  initMapToggle();
  initCollapsibleSections();
  initMobileTabs();

  await populateFromData(SAMPLE_DATA);
  // Re-open all sections after data loads (dynamic content may need more height)
  document.querySelectorAll('.form-section:not(.collapsed) .section-body').forEach(b => {
    b.style.maxHeight = 'none';
  });

  document.getElementById('btn-print').addEventListener('click', () => window.print());
  document.getElementById('btn-pdf').addEventListener('click', downloadPDF);
  document.getElementById('btn-reset').addEventListener('click', async () => {
    if (confirm('Reset all fields to sample data?')) {
      await populateFromData(SAMPLE_DATA);
      document.getElementById('preview-photo').src = PLACEHOLDER;
      document.getElementById('photo-thumb').src   = PLACEHOLDER;
      document.getElementById('photo-input').value = '';
    }
  });
});
