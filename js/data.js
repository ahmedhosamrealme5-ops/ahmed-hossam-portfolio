/* ===== EDIT YOUR CONTENT HERE =====  Every text has en + ar. Images live in img/. */
window.SITE = {
  email: "ahmedhosam869@gmail.com",
  phone: "+20 121 093 3569",
  linkedin: "https://www.linkedin.com/in/ahmed-hossam-2b8972377",
  cv: "cv/Ahmed_Hossam_CV.pdf",
  formEndpoint: "https://formsubmit.co/ajax/ahmedhosam869@gmail.com",
  youtube: "", // optional: paste your YouTube channel URL to show a link
  categories: [
    {id:"urban", en:"Urban & Networks", ar:"العمران والشبكات"},
    {id:"remote", en:"Remote Sensing", ar:"الاستشعار عن بعد"},
    {id:"terrain", en:"Terrain Analysis", ar:"تحليل التضاريس"},
    {id:"thematic", en:"Thematic Mapping", ar:"الخرائط الموضوعية"},
    {id:"webgis", en:"Web GIS & Dashboards", ar:"الويب جي آي إس ولوحات المعلومات"},
    {id:"data", en:"Data & Research", ar:"البيانات والأبحاث"}
  ],
  projects: [
  {
    slug:"riyadh-al-fayha", cat:"urban", n:1,
    title:{en:"Urban GIS Analysis – Al-Fayha District, Riyadh", ar:"تحليل نظم المعلومات الجغرافية العمراني – حي الفيحاء، الرياض"},
    location:{en:"Al-Fayha District, Riyadh, Saudi Arabia", ar:"حي الفيحاء، الرياض، السعودية"},
    date:{en:"August 2025", ar:"أغسطس 2025"},
    tools:["ArcGIS Pro","ArcGIS Online"],
    cover:"riyadh-routes",
    overview:{en:"Complete 2D and 3D digitizing of an urban neighborhood, followed by network analysis, service areas and a series of professionally designed maps.", ar:"رقمنة ثنائية وثلاثية الأبعاد كاملة لحي سكني، تلتها تحليلات الشبكات ومناطق الخدمة وسلسلة من الخرائط المصممة باحترافية."},
    method:{en:["Digitized buildings, roads, parcels, green areas, schools and mosques in 2D and 3D.","Applied topology validation to the digitized layers.","Designed a water geometric network including pipes, pumps, tanks, valves and fire hydrants.","Ran network analysis to find optimal routes."], ar:["رقمنة المباني والطرق والقطع والمساحات الخضراء والمدارس والمساجد بصورة ثنائية وثلاثية الأبعاد.","تطبيق التحقق من الطوبولوجيا على الطبقات المرقمنة.","تصميم شبكة هندسية للمياه تشمل الأنابيب والمضخات والخزانات والصمامات وطفايات الحريق.","تنفيذ تحليل الشبكات لإيجاد المسارات المثلى."]},
    analyses:{en:["Optimal route finding","1-minute and 2-minute service area analysis","Traffic obstacles and barriers analysis","Mosque proximity analysis"], ar:["إيجاد المسار الأمثل","تحليل مناطق الخدمة لمدة دقيقة ودقيقتين","تحليل العوائق والحواجز المرورية","تحليل القرب من المساجد"]},
    outputs:{en:["Professional maps for route optimization, service areas and mosque proximity","2D and 3D digitized neighborhood","Water geometric network","3D fly-through animation (video not yet published on this site)"], ar:["خرائط احترافية لتحسين المسارات ومناطق الخدمة والقرب من المساجد","حي مرقمن ثنائي وثلاثي الأبعاد","شبكة مياه هندسية","رسوم متحركة (Fly-through) ثلاثية الأبعاد (الفيديو لم يُنشر بعد في الموقع)"]},
    gallery:[
      {img:"riyadh-2d",en:"2D digitizing of part of Riyadh",ar:"الرقمنة ثنائية الأبعاد لجزء من الرياض"},
      {img:"riyadh-3d-map",en:"3D digitizing map",ar:"خريطة الرقمنة ثلاثية الأبعاد"},
      {img:"riyadh-3d-scene",en:"3D scene",ar:"مشهد ثلاثي الأبعاد"},
      {img:"riyadh-satellite",en:"Digitizing over satellite imagery",ar:"الرقمنة فوق صورة القمر الصناعي"},
      {img:"riyadh-network-nodes",en:"Digitized road network and nodes",ar:"شبكة الطرق المرقمنة والعقد"},
      {img:"riyadh-water-network",en:"Water geometric network",ar:"شبكة المياه الهندسية"},
      {img:"riyadh-routes",en:"Best routes to move around",ar:"أفضل المسارات للتنقل"},
      {img:"riyadh-mosque-route",en:"Best route from home to mosque",ar:"أفضل مسار من المنزل إلى المسجد"},
      {img:"riyadh-mosque-proximity",en:"Mosque proximity to residential homes",ar:"القرب من المساجد للمنازل السكنية"},
      {img:"riyadh-service-area",en:"Service area of commercial shops",ar:"منطقة خدمة المحلات التجارية"},
      {img:"riyadh-obstacles",en:"Traffic routes and obstacles",ar:"المسارات المرورية والعوائق"}
    ],
    video:{src:"video/riyadh-web-app.mp4", poster:"riyadh-web-app-poster", en:"Screen recording of the interactive ArcGIS Online web app for Al-Fayha District", ar:"تسجيل شاشة لتطبيق الويب التفاعلي على ArcGIS Online لحي الفيحاء"},
    geo:{lat:24.681,lng:46.806, en:"Al-Fayha, Riyadh", ar:"الفيحاء، الرياض", approx:false}
  },
  {
    slug:"damanhour-land-use", cat:"remote", n:2,
    title:{en:"Land Use Change Detection – Damanhour, Beheira, Egypt", ar:"رصد التغير في استخدامات الأرض – دمنهور، البحيرة، مصر"},
    location:{en:"Damanhour, Beheira, Egypt", ar:"دمنهور، البحيرة، مصر"},
    date:{en:"August 2025", ar:"أغسطس 2025"},
    tools:["ArcGIS Pro","USGS Satellite Imagery"],
    cover:"damanhour-change",
    overview:{en:"Comparison of satellite imagery from 2011 and 2025 to measure urban expansion over agricultural land in Damanhour center.", ar:"مقارنة صور الأقمار الصناعية بين عامي 2011 و2025 لقياس التوسع العمراني على الأراضي الزراعية في مركز دمنهور."},
    method:{en:["Classified agricultural and urban (building) areas.","Analyzed USGS satellite imagery from 2011 and 2025.","Detected urban expansion over agricultural land.","Quantified land-use changes over 14 years."], ar:["تصنيف المناطق الزراعية والعمرانية (المباني).","تحليل صور الأقمار الصناعية من USGS لعامي 2011 و2025.","رصد التوسع العمراني على الأراضي الزراعية.","قياس التغيرات في استخدام الأرض على مدى 14 عامًا."]},
    analyses:{en:["Land use / land cover classification","Change detection 2011–2025"], ar:["تصنيف استخدامات الأرض / الغطاء الأرضي","رصد التغير 2011–2025"]},
    outputs:{en:["Comparative thematic maps","Statistical charts of land-use change"], ar:["خرائط موضوعية مقارنة","رسوم بيانية إحصائية لتغير استخدام الأرض"]},
    gallery:[
      {img:"damanhour-change",en:"Land use change in Damanhour center (2011–2025)",ar:"تغير استخدام الأرض في مركز دمنهور (2011–2025)"},
      {img:"damanhour-landcover",en:"Land cover of Damanhour center",ar:"الغطاء الأرضي لمركز دمنهور"}
    ],
    compare:{before:"damanhour-2011", after:"damanhour-2025"},
    geo:{lat:31.03,lng:30.47, en:"Damanhour", ar:"دمنهور", approx:false}
  },
  {
    slug:"abu-el-matamir-surface", cat:"terrain", n:3,
    title:{en:"Surface Analysis – Abu El-Matamir, Beheira, Egypt", ar:"تحليل السطح – أبو المطامير، البحيرة، مصر"},
    location:{en:"Abu El-Matamir, Beheira, Egypt", ar:"أبو المطامير، البحيرة، مصر"},
    date:{en:"August 2025", ar:"أغسطس 2025"},
    tools:["ArcGIS Pro","USGS DEM"],
    cover:"matamir-surface",
    overview:{en:"Surface analysis of Abu El-Matamir from Digital Elevation Model data, presented in a multi-panel cartographic layout.", ar:"تحليل سطح منطقة أبو المطامير من بيانات نموذج الارتفاع الرقمي، معروض في تخطيط كارتوجرافي متعدد اللوحات."},
    method:{en:["Processed Digital Elevation Model (DEM) data.","Generated contour maps.","Created slope and aspect maps.","Designed a professional multi-panel layout with a locator map."], ar:["معالجة بيانات نموذج الارتفاع الرقمي (DEM).","إنتاج خرائط الكنتور.","إنشاء خرائط الانحدار والاتجاه.","تصميم تخطيط احترافي متعدد اللوحات مع خريطة موقع."]},
    analyses:{en:["DEM processing","Contour generation","Slope and aspect analysis"], ar:["معالجة DEM","توليد خطوط الكنتور","تحليل الانحدار والاتجاه"]},
    outputs:{en:["Multi-panel cartographic layout","Locator map showing the study area in Egypt"], ar:["تخطيط كارتوجرافي متعدد اللوحات","خريطة موقع توضح منطقة الدراسة في مصر"]},
    gallery:[{img:"matamir-surface",en:"Surface analysis of Abu El-Matamir",ar:"تحليل سطح أبو المطامير"}],
    geo:{lat:30.88,lng:30.17, en:"Abu El-Matamir (approximate)", ar:"أبو المطامير (تقريبي)", approx:true}
  },
  {
    slug:"california-georgia-income", cat:"thematic", n:4,
    title:{en:"Socioeconomic Mapping – California & Georgia, USA", ar:"الخرائط الاجتماعية والاقتصادية – كاليفورنيا وجورجيا، الولايات المتحدة"},
    location:{en:"California & Georgia, USA", ar:"كاليفورنيا وجورجيا، الولايات المتحدة"},
    date:{en:"July 2025", ar:"يوليو 2025"},
    tools:["ArcGIS Pro","ESRI Data"],
    cover:"california-income",
    overview:{en:"County-level choropleth maps of median household income for two US states.", ar:"خرائط كوروبليث على مستوى المقاطعات لمتوسط دخل الأسرة في ولايتين أمريكيتين."},
    method:{en:["Created county-level choropleth maps.","Visualized Median Household Income.","Applied Natural Breaks classification.","Designed thematic maps with locator insets."], ar:["إنشاء خرائط كوروبليث على مستوى المقاطعات.","تمثيل متوسط دخل الأسرة.","تطبيق تصنيف الفواصل الطبيعية (Natural Breaks).","تصميم خرائط موضوعية مع خرائط موقع مصغرة."]},
    analyses:{en:["Choropleth mapping","Natural Breaks classification"], ar:["رسم خرائط الكوروبليث","تصنيف الفواصل الطبيعية"]},
    outputs:{en:["Median household income map – California","Median household income map – Georgia"], ar:["خريطة متوسط دخل الأسرة – كاليفورنيا","خريطة متوسط دخل الأسرة – جورجيا"]},
    gallery:[
      {img:"california-income",en:"Median household income – California",ar:"متوسط دخل الأسرة – كاليفورنيا"},
      {img:"georgia-income",en:"Median household income – Georgia",ar:"متوسط دخل الأسرة – جورجيا"}
    ],
    geo:{lat:35.0,lng:-100.0, en:"California & Georgia (state-level)", ar:"كاليفورنيا وجورجيا (على مستوى الولاية)", approx:true, multi:[[37.2,-119.5,"California"],[32.7,-83.4,"Georgia"]]}
  },
  {
    slug:"louisiana-heat-map", cat:"thematic", n:5,
    title:{en:"Population Density Heat Map – Louisiana, USA", ar:"خريطة حرارية للكثافة السكانية – لويزيانا، الولايات المتحدة"},
    location:{en:"Louisiana, USA", ar:"لويزيانا، الولايات المتحدة"},
    date:{en:"July 2025", ar:"يوليو 2025"},
    tools:["ArcGIS Pro","ESRI Data"],
    cover:"louisiana-heat",
    overview:{en:"Kernel density analysis of population distribution in Louisiana, plus a map of industrial facilities along the Mississippi River corridor.", ar:"تحليل كثافة النواة للتوزيع السكاني في لويزيانا، مع خريطة للمنشآت الصناعية على امتداد ممر نهر المسيسيبي."},
    method:{en:["Applied Kernel Density analysis.","Visualized population distribution.","Created a dark-themed heat map.","Mapped industrial facilities along the Mississippi River corridor."], ar:["تطبيق تحليل كثافة النواة.","تمثيل التوزيع السكاني.","إنتاج خريطة حرارية بتصميم داكن.","رسم المنشآت الصناعية على امتداد ممر نهر المسيسيبي."]},
    analyses:{en:["Kernel Density","Heat maps"], ar:["كثافة النواة","الخرائط الحرارية"]},
    outputs:{en:["Population density heat map","Facilities map along the river"], ar:["خريطة حرارية للكثافة السكانية","خريطة المنشآت على امتداد النهر"]},
    gallery:[
      {img:"louisiana-heat",en:"Population density in Louisiana",ar:"الكثافة السكانية في لويزيانا"},
      {img:"louisiana-facilities",en:"Facilities along the river",ar:"المنشآت على امتداد النهر"}
    ],
    geo:{lat:31.0,lng:-92.0, en:"Louisiana (state-level)", ar:"لويزيانا (على مستوى الولاية)", approx:true}
  },
  {
    slug:"covid-19-dashboard", cat:"webgis", n:6,
    title:{en:"COVID-19 Interactive Dashboard & Story Map", ar:"لوحة معلومات تفاعلية وخريطة قصصية لكوفيد-19"},
    location:{en:"Global", ar:"عالمي"},
    date:{en:"June 2025", ar:"يونيو 2025"},
    tools:["ArcGIS Online"],
    cover:"covid-confirmed",
    overview:{en:"An interactive global COVID-19 dashboard on ArcGIS Online with a complementary ArcGIS StoryMap.", ar:"لوحة معلومات عالمية تفاعلية لكوفيد-19 على ArcGIS Online مع ArcGIS StoryMap مكمّلة."},
    method:{en:["Developed an interactive global dashboard.","Displayed confirmed cases and deaths.","Integrated interactive world maps.","Created bar charts and pie charts by continent.","Added gauge indicators and searchable country lists.","Developed a complementary ArcGIS StoryMap with multimedia storytelling."], ar:["تطوير لوحة معلومات عالمية تفاعلية.","عرض الحالات المؤكدة والوفيات.","دمج خرائط عالمية تفاعلية.","إنشاء رسوم أعمدة ودوائر حسب القارة.","إضافة مؤشرات قياس وقوائم دول قابلة للبحث.","تطوير ArcGIS StoryMap مكمّلة بسرد متعدد الوسائط."]},
    analyses:{en:["Interactive dashboards","ArcGIS StoryMaps"], ar:["لوحات المعلومات التفاعلية","ArcGIS StoryMaps"]},
    outputs:{en:["Interactive dashboard (confirmed, deaths and world views)","ArcGIS StoryMap"], ar:["لوحة معلومات تفاعلية (المؤكدة والوفيات والعالم)","ArcGIS StoryMap"]},
    gallery:[
      {img:"covid-confirmed",en:"Dashboard – confirmed cases",ar:"اللوحة – الحالات المؤكدة"},
      {img:"covid-deaths",en:"Dashboard – deaths",ar:"اللوحة – الوفيات"},
      {img:"covid-world",en:"Dashboard – world view",ar:"اللوحة – عرض العالم"}
    ],
    video:{src:"video/covid-dashboard.mp4", poster:"covid-dashboard-poster", en:"Screen recording of the COVID-19 dashboard", ar:"تسجيل شاشة للوحة معلومات كوفيد-19"},
    geo:null
  },
  {
    slug:"egypt-admin-database", cat:"data", n:7,
    title:{en:"Egypt Administrative GIS Database", ar:"قاعدة بيانات إدارية جغرافية لمصر"},
    location:{en:"Egypt", ar:"مصر"},
    date:{en:"2025", ar:"2025"},
    tools:["ArcGIS Pro"],
    cover:null,
    overview:{en:"A GIS database of Egyptian administrative boundaries, structured by governorate and district/markaz.", ar:"قاعدة بيانات جغرافية للحدود الإدارية المصرية، منظمة حسب المحافظات والمراكز/الأقسام."},
    method:{en:["Digitized Egyptian administrative boundaries.","Structured governorates and districts/markazes.","Created Arabic attribute tables.","Performed spatial queries and attribute analysis across 357 administrative units."], ar:["رقمنة الحدود الإدارية المصرية.","هيكلة المحافظات والمراكز/الأقسام.","إنشاء جداول بيانات وصفية باللغة العربية.","تنفيذ استعلامات مكانية وتحليل للجداول عبر 357 وحدة إدارية."]},
    analyses:{en:["Spatial queries","Attribute analysis"], ar:["الاستعلامات المكانية","تحليل البيانات الوصفية"]},
    outputs:{en:["Administrative boundary database with Arabic attributes"], ar:["قاعدة بيانات للحدود الإدارية بجداول وصفية عربية"]},
    gallery:[], placeholder:true,
    geo:{lat:26.8,lng:30.8, en:"Egypt (national scope)", ar:"مصر (نطاق وطني)", approx:true}
  },
  {
    slug:"el-libbeny-field-study", cat:"data", n:8,
    title:{en:"Graduation Project – El-Libbeny Street Field Study", ar:"مشروع التخرج – دراسة ميدانية لشارع اللبيني"},
    location:{en:"El-Libbeny Street", ar:"شارع اللبيني"},
    institution:{en:"Cairo University, Faculty of Arts, Geography Department", ar:"جامعة القاهرة، كلية الآداب، قسم الجغرافيا"},
    date:{en:"2026", ar:"2026"},
    tools:["Fieldwork","GIS"],
    cover:null,
    overview:{en:"Graduation research based on on-site geographic fieldwork, integrating field observations with GIS mapping.", ar:"بحث التخرج القائم على عمل ميداني جغرافي، يدمج الملاحظات الميدانية مع تقنيات الخرائط في نظم المعلومات الجغرافية."},
    method:{en:["Conducted on-site geographic fieldwork.","Collected spatial and socioeconomic data.","Documented land use, infrastructure and human activity patterns.","Integrated field observations with GIS mapping techniques."], ar:["تنفيذ عمل ميداني جغرافي في الموقع.","جمع بيانات مكانية واجتماعية واقتصادية.","توثيق استخدام الأرض والبنية التحتية وأنماط النشاط البشري.","دمج الملاحظات الميدانية مع تقنيات رسم الخرائط."]},
    analyses:{en:["Land use documentation","Infrastructure and human activity patterns"], ar:["توثيق استخدام الأرض","البنية التحتية وأنماط النشاط البشري"]},
    outputs:{en:["Geographic research and spatial visualization"], ar:["بحث جغرافي وتصور مكاني"]},
    gallery:[], placeholder:true, geo:null
  }
  ],
  extraGallery:[
    {img:"arcgis-tables",en:"ArcGIS Pro: hospitals, doctors and patients tables",ar:"ArcGIS Pro: جداول المستشفيات والأطباء والمرضى"},
    {img:"model-geodatabase",en:"ModelBuilder: geodatabase and subtypes",ar:"ModelBuilder: قاعدة البيانات الجغرافية والأنواع الفرعية"},
    {img:"model-raster",en:"ModelBuilder: raster workflow (composite, mosaic, clip, Iso Cluster)",ar:"ModelBuilder: مسار معالجة الراستر (دمج، فسيفساء، قص، Iso Cluster)"},
    {img:"model-xy",en:"ModelBuilder: Excel to XY points",ar:"ModelBuilder: من Excel إلى نقاط XY"},
    {img:"us-bar-chart",en:"US states: bar chart symbology",ar:"ولايات أمريكا: رموز الأعمدة البيانية"},
    {img:"us-3d-chart",en:"US states: 3D chart symbology",ar:"ولايات أمريكا: رموز المخططات ثلاثية الأبعاد"},
    {img:"us-pie-chart",en:"US states: pie chart symbology",ar:"ولايات أمريكا: رموز المخططات الدائرية"}
  ],
  skills:[
    {id:"sw",icon:"◈",title:{en:"GIS Software & Platforms",ar:"برامج ومنصات GIS"},items:{en:["ArcGIS Pro","ArcGIS Online","QGIS (Basic)","Google Earth Pro","ENVI (Remote Sensing)"],ar:["ArcGIS Pro","ArcGIS Online","QGIS (أساسي)","Google Earth Pro","ENVI (الاستشعار عن بعد)"]}},
    {id:"data",icon:"▤",title:{en:"Spatial Data Management",ar:"إدارة البيانات المكانية"},items:{en:["2D & 3D Digitizing","Spatial Data Editing","Geodatabase Management","Topology Validation","Spatial Data Quality Control","Attribute Tables Management"],ar:["الرقمنة ثنائية وثلاثية الأبعاد","تحرير البيانات المكانية","إدارة قواعد البيانات الجغرافية","التحقق من الطوبولوجيا","مراقبة جودة البيانات المكانية","إدارة الجداول الوصفية"]}},
    {id:"an",icon:"◎",title:{en:"Spatial Analysis",ar:"التحليل المكاني"},items:{en:["Network Analysis","Route Optimization","Service Area Analysis","OD Cost Matrix","Geometric Networks","Utility Networks","DEM Processing","Contour Generation","Slope & Aspect Analysis","Kernel Density","Heat Maps","Land Use / Land Cover Classification","Change Detection","ModelBuilder Automation"],ar:["تحليل الشبكات","تحسين المسارات","تحليل مناطق الخدمة","مصفوفة تكلفة OD","الشبكات الهندسية","شبكات المرافق","معالجة DEM","توليد الكنتور","تحليل الانحدار والاتجاه","كثافة النواة","الخرائط الحرارية","تصنيف استخدام الأرض / الغطاء الأرضي","رصد التغير","أتمتة ModelBuilder"]}},
    {id:"viz",icon:"◇",title:{en:"GIS Visualization",ar:"التمثيل المرئي في GIS"},items:{en:["Thematic Cartography","Choropleth Mapping","3D Scene Visualization","GIS Animations","Interactive Dashboards","ArcGIS StoryMaps","Professional Map Layout Design"],ar:["الكارتوجرافيا الموضوعية","خرائط الكوروبليث","تمثيل المشاهد ثلاثية الأبعاد","رسوم GIS المتحركة","لوحات المعلومات التفاعلية","ArcGIS StoryMaps","تصميم تخطيط الخرائط الاحترافي"]}},
    {id:"other",icon:"✦",title:{en:"Other Professional Skills",ar:"مهارات مهنية أخرى"},items:{en:["Microsoft Excel","Microsoft Word","Microsoft PowerPoint","Client Coordination","Project Scheduling","Field Reporting","Digital Content Creation","Audience Engagement"],ar:["Microsoft Excel","Microsoft Word","Microsoft PowerPoint","التنسيق مع العملاء","جدولة المشاريع","التقارير الميدانية","إنشاء المحتوى الرقمي","التفاعل مع الجمهور"]}}
  ],
  experience:[
    {role:{en:"Merchandising & Product Display Specialist",ar:"أخصائي Merchandising وعرض المنتجات"},
     orgs:[{en:"Zeina Company | 2024 – Present",ar:"شركة زينة | 2024 – الآن"},{en:"Americana | 2022 – 2024",ar:"أمريكانا | 2022 – 2024"}],
     items:{en:["Product coordination and merchandising.","Product display and arrangement.","Client coordination.","Scheduling and field reporting.","Working with deadlines and operational requirements.","Cross-team coordination."],ar:["تنسيق المنتجات والعرض التجاري.","عرض المنتجات وترتيبها.","التنسيق مع العملاء.","الجدولة والتقارير الميدانية.","العمل وفق المواعيد النهائية والمتطلبات التشغيلية.","التنسيق بين الفرق."]}},
    {role:{en:"Founder & Host – Technology Review YouTube Channel",ar:"مؤسس ومقدم – قناة يوتيوب لمراجعات التقنية"},
     orgs:[{en:"Self-Employed | 2015 – 2019",ar:"عمل حر | 2015 – 2019"}],
     items:{en:["Created and managed a technology-focused YouTube channel.","Produced technology review content.","Developed audience engagement skills.","Managed digital content publishing.","Built experience in content creation and digital communication."],ar:["إنشاء وإدارة قناة يوتيوب متخصصة في التقنية.","إنتاج محتوى مراجعات تقنية.","تطوير مهارات التفاعل مع الجمهور.","إدارة نشر المحتوى الرقمي.","اكتساب خبرة في صناعة المحتوى والتواصل الرقمي."]}}
  ],
  certs:[
    {t:{en:"GIS & Remote Sensing Introductory Course",ar:"دورة مقدمة في نظم المعلومات الجغرافية والاستشعار عن بعد"},o:{en:"Globe Imagine for Geoinformatics (GIG)",ar:"Globe Imagine for Geoinformatics (GIG)"},d:{en:"July – August 2025",ar:"يوليو – أغسطس 2025"}},
    {t:{en:"ArcGIS Pro Advanced Course",ar:"دورة ArcGIS Pro المتقدمة"},o:{en:"GIS Bloggers",ar:"GIS Bloggers"},d:{en:"2025",ar:"2025"}},
    {t:{en:"GIS Fundamentals & Principles",ar:"أساسيات ومبادئ نظم المعلومات الجغرافية"},o:{en:"Esri",ar:"Esri"},d:{en:"2025",ar:"2025"}},
    {t:{en:"Summer Training – Surveying Works",ar:"تدريب صيفي – أعمال المساحة"},o:{en:"Egyptian General Survey Authority, Ministry of Water Resources and Irrigation",ar:"الهيئة المصرية العامة للمساحة، وزارة الموارد المائية والري"},d:{en:"September 2023",ar:"سبتمبر 2023"}}
  ],
  services:{en:["Arabic Content Writing","SEO Article Writing","Arabic Editing and Proofreading","English-to-Arabic Translation and Localization","E-commerce Product Descriptions","Digital Content Creation","Marketing Content Development"],ar:["كتابة المحتوى العربي","كتابة مقالات السيو (SEO)","التحرير والتدقيق اللغوي العربي","الترجمة من الإنجليزية إلى العربية والتوطين","كتابة أوصاف منتجات التجارة الإلكترونية","إنشاء المحتوى الرقمي","تطوير المحتوى التسويقي"]}
};
