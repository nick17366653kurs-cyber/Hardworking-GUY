"use strict";
// Draft batch 1. Historical question and answer keys remain authoritative.
const BANK_EXPLANATIONS = {
  "ex-trust-58-law-1": {
    text:"宣言信託是法人為了公益，經決議後對外宣言，由自己擔任委託人及受託人，並邀公眾加入；所以題目問的兩個身分是提供財產與管理財產的人。委託人與受益人相同是在說誰享有利益，那是自益信託的分法，不是宣言信託的意思。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=71",sourceLabel:"信託法第71條"
  },
  "ex-trust-58-law-2": {
    text:"題目問的是能否向發行公司主張這筆公司債屬於信託。要讓發行公司受這個安排拘束，就須通知發行公司；只通知保證銀行不能替代。沒通知的後果是不能對抗發行公司，不等於當事人間的信託一律無效。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",sourceLabel:"信託法第4條第3項"
  },
  "ex-trust-58-law-4": {
    text:"法律已禁止這個人取得某項財產權，也不允許改用信託讓他成為同一項財產權的受益人。這是法律直接規定的無效，不必等誰去撤銷。別和信託損害委託人債權人權利時，債權人可以請法院撤銷的情形混在一起。",
    source:"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",sourceLabel:"信託法第5條第4款、第6條"
  },
  "ex-trust-58-law-7": {
    text:"先看第三人代辦是否合法。題幹明說受託人違反親自處理的義務，因此受託人要像自己做的一樣負責，第三人也與他負連帶責任。『只對選任和監督負責』說的是依規定可以交由第三人處理的另一種情形。",
    source:"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",sourceLabel:"信託法第25至27條"
  },
  "ex-trust-58-law-15": {
    text:"公益信託結束時，要分開看誰承認結算、誰接收申報。受託人作成結算書和報告書，先取得信託監察人承認，再向目的事業主管機關申報。題目問前一步，所以不是法院或委託人。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=81",sourceLabel:"信託法第81條（參照第68條）"
  },
  "ex-trust-58-law-20": {
    text:"這一棟房屋已移入信託，而且信託還在存續，房屋稅就向受託人乙課徵。丙雖然日後會得到出售房屋所帶來的利益，卻不是持有這棟信託房屋時的納稅義務人；題目問的也不是將來的所得稅。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340102&flno=4",sourceLabel:"房屋稅條例第4條"
  },
  "ex-trust-58-law-22": {
    text:"這題的關鍵是銀行『兼營信託業務』，而不是銀行只要辦理存放款就成為信託業。法律把依法兼營信託業務的銀行納入信託業的範圍。反過來，其他機構名稱有『信託』兩個字，不等於就屬於本法的信託業。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=3",sourceLabel:"信託業法第3條第1項（合讀第2條）"
  },

  "ex-control-45-1-7": {
    text:"總經理負責日常經營，而總稽核要查核經營團隊所負責的業務，因此不能把聘任權理解成總經理個人決定。就題目給的四個選項，應選董（理）事會；實際聘任還須依適用版本完成其他審議及報核程序。",
    source:"https://law.banking.gov.tw/Chi/FLAW/PrintFLAW02.aspx?lno=12%2C15.1%2C20%2C21%2C27%2C38.1%2C46&lsid=FL053396",sourceLabel:"銀行局：內控制度實施辦法第27條（民國115年修正條號）"
  },
  "ex-control-45-1-8": {
    text:"此題考的是舊版簽署名單：總經理、總稽核和總機構法令遵循主管都在名單裡；監察人有監督職責，卻不需要聯名簽署。別套用民國115年修正後的一般規定：新條文的聯名名單已不再列總機構法令遵循主管。",
    source:"https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg027180/ch04/type1/gov36/num5/Eg.htm",sourceLabel:"行政院公報：內控制度實施辦法舊第27條（民國110年）"
  },
  "ex-control-45-1-10": {
    text:"題目同時限定『資訊單位自己查』和『專案自行查核』，因此原則上是每月一次。每半年至少一次是一般自行查核，不是專案的頻率。題幹已排除該月另有一般查核等例外，不用再套用免辦規定。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",sourceLabel:"內控制度實施辦法第14條（民國115年修正條號）"
  },
  "ex-control-45-1-11": {
    text:"『法令遵循單位隸屬誰』和『誰能當法令遵循長』是兩個問題。單位隸屬總經理；法令遵循長可以由副總經理以上或職責相當的人擔任，因此不能看到副總經理也在條文裡，就把它當作隸屬對象。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=16",sourceLabel:"內控制度實施辦法第16條（民國115年修正條號）"
  },
  "ex-control-45-1-12": {
    text:"先辨認執行者是銀行的內部稽核單位，不是海外分行自行查核。對國外營業單位，題目問的最低要求是每年一次一般查核；『一般加專案各一次』是適用於題目未問到的部分國內單位的要求。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=32",sourceLabel:"內控制度實施辦法第32條（民國115年修正條號）"
  },
  "ex-control-45-1-16": {
    text:"不能只看到逾期超過一年就認定收不回來；還要看擔保。題目限定的是『經評估有足額擔保的部分』，所以是可望收回。即使是同一筆借款，未受擔保保障的部分也不能直接照這個類別處理。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=3",sourceLabel:"銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第3條"
  },
  "ex-control-45-1-30": {
    text:"這題在分『核准』和『維持』。按巴塞爾委員會這份指引，董事會核准組織架構與重大政策，並定可承擔的風險水準；每天要讓分工、授權和回報路線真正運作，是高階管理階層的責任。所以題目問非董事會負責的項目，選維持架構。",
    source:"https://www.bis.org/publ/bcbsc131.pdf#page=8",sourceLabel:"巴塞爾銀行監理委員會：銀行內控架構原則1、2（1998）"
  },

  "ex-credit-44-1-7": {
    text:"質權並不是只限定看得見、摸得到的東西：動產可以設質，可讓與的債權等權利也可以。建築物本身是不動產，若拿建物本身作擔保，應辨認為抵押，不是質權。別因股票是權利憑證就排除它。",
    source:"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",sourceLabel:"民法第860、884、900條"
  },
  "ex-credit-44-1-8": {
    text:"銀行要處理的是財產遭處分後可能使其收不到錢，因此考的是請法院撤銷有害債權的行為，不是拿彼此的債務來抵銷。無償處分須有害債權；若是有償，還要看債務人與受益人是否知情。題目的答案是能主張哪種權利，不是只要財產交給親友就一定撤銷成功。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=244",sourceLabel:"民法第244條"
  },
  "ex-credit-44-1-9": {
    text:"兩個條件都要看到：替將來連續發生的債務作保，而且沒約定保證期間。這時保證人可以隨時通知債權人終止，不必提前一個月；但只有通知到達債權人後新發生的債務才不再擔保，已發生的債務不會因此免責。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=754",sourceLabel:"民法第754條"
  },
  "ex-credit-44-1-10": {
    text:"概括委任不是什麼都能替人決定。替人把不動產拿去設定抵押，法律要求有特別授權；出租不動產則是租期超過兩年才屬此條所列的特別授權情形。題目給的只是一年租期，不是要找的選項。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=534",sourceLabel:"民法第534條"
  },
  "ex-credit-44-1-11": {
    text:"沒做變更登記，重點是公司不能拿還沒登記的變動去主張對第三人有效；不是說公司內部已依法完成的變動一律無效。法條此處寫的是『第三人』，不是只限於選項所說的『善意第三人』。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=12",sourceLabel:"公司法第12條"
  },
  "ex-credit-44-1-12": {
    text:"在股份有限公司，判斷這個選項要看有沒有擔任董事，而不是有沒有出資。一般股東只因持股，不會當然成為公司負責人。至於經理人等其他角色，則要在他們依法執行職務的範圍內另作判斷。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=8",sourceLabel:"公司法第8條"
  },
  "ex-credit-44-1-13": {
    text:"票據權利因時效或手續欠缺消滅，不表示還能對所有原本的票據債務人請款。法律留下的是向發票人或承兌人請求返還其實際取得利益的途徑；不是照票面金額再向任何背書人或保證人追索。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",sourceLabel:"票據法第22條"
  },
  "ex-credit-44-1-16": {
    text:"先分開買賣和票據。乙沒交貨是甲、乙之間的買賣爭議，甲不能拿它來拒付已由乙背書轉讓、且非惡意取得支票的丙。若題目改成丙惡意取得，才須另看票據法所定例外。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=13",sourceLabel:"票據法第13條"
  },
  "ex-credit-44-1-18": {
    text:"有執行名義後才發生足以使債權人不能再請求的事情，例如債務已還清，債務人可在執行終結前向執行法院對債權人提起異議之訴。單說『停止執行』只是暫時停止程序，不能代替針對債權是否還能請求的訴訟。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=14",sourceLabel:"強制執行法第14條（停止執行參照第18條）"
  },
  "ex-credit-44-1-20": {
    text:"題目問的是能否從某一件特定財產優先取償。破產前已取得的質權，屬於法律列出的別除權；權利人可就該質物行使，不必就這部分與普通債權人一起分配。抵銷則是用互負的債務相抵，不是對特定財產的別除權。",
    source:"https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=108",sourceLabel:"破產法第108條"
  }
};

// Draft batch 2. Each note addresses the clue and distractor in this exam item.
{
  const law=(code,article)=>"https://law.moj.gov.tw/LawClass/"+(article?"LawSingle.aspx?pcode="+code+"&flno="+article:"LawAll.aspx?pcode="+code);
  const t="I0020024",b="G0310027",u="G0380218",c="B0000001",r="G0380169",f="G0380001";
  function note(id,text,code,article,sourceLabel){BANK_EXPLANATIONS[id]={text,source:law(code,article),sourceLabel}}
  note("ex-trust-62-law-1","先分財產類型：房地產是須登記的權利，股票和公債則是有價證券，涉及標示信託財產等公示方式。這題問交付時無須辦信託登記的，是金錢；不必登記不代表可和受託人的錢混在一起，仍要分別管理，金錢可分別記帳。",t,null,"信託法第4、24條");
  note("ex-trust-62-law-2","契約信託是委託人和受託人會同；改成遺囑信託時，原則上是先辦完繼承登記，再由繼承人會同受託人。若遺囑另指定執行人，則由執行人依規定會同。不能只因資產要交給受託人，就認為他可以單獨申請。","D0060003",126,"土地登記規則第126條（比較第125條）");
  note("ex-trust-62-law-5","信託公示不是一律到同一地方登記。土地權利要辦信託登記；有價證券按規定在證券或權利文件上載明，股票還有通知發行公司的要求。『一律到臺灣證券交易所登記』把不同的公示方式混成同一項程序。",t,4,"信託法第4條");
  note("ex-trust-62-law-7","受託人為處理信託事務墊費，合於信託目的時，原則上可以自信託財產取償。但法條讓他優先的是無擔保債權人，並未讓他排在擔保債權人之前。這題問錯誤選項，先看『有沒有擔保』，不要只記受託人有優先權。",t,39,"信託法第39條");
  note("ex-trust-62-law-8","題目是他益信託，且沒有特別約定保留權利：成立後，委託人不能任意換受益人、終止信託或處分受益人的權利。但若有人違規執行信託財產，委託人仍可在執行終結前提異議之訴；這是保護財產，不是重寫信託。",t,null,"信託法第3、12條");
  note("ex-trust-62-law-10","『原受託人不能再做這份工作』和『信託本身終止』是兩件事。受託人本人死亡、受破產或監護宣告等，原則上使他的任務終了；委託人死亡並非原受託人的任務終了原因。題幹也沒有另作約定。",t,null,"信託法第8、45條");
  note("ex-trust-62-law-13","王五只有十六歲，題目要他管理信託財產、擔任受託人，不只是自己簽一般契約。信託法直接禁止未成年人擔任受託人，所以此題選無效；不能把它理解成等法定代理人同意就可以補正的一般情況。",t,21,"信託法第21條");
  note("ex-trust-62-law-24","法定業務清單是『哪些業務有機會申請』，不是每一家都獲准辦理的清單。信託業要按自己要辦的業務種類報核，變更也要再報，涉及外匯還須中央銀行同意。因此不能用概括核定一次取得所有權限。",b,18,"信託業法第18條（業務清單參照第16、17條）");
  note("ex-trust-62-law-30","信託契約要寫清楚信託要做什麼、放入哪些財產、何時簽訂，也會寫受託人應做哪些事。受益人是享有利益的一方，法定清單並沒有把『受益人之責任』列為必備事項；別把受託人和受益人看成同一角色。",b,19,"信託業法第19條");
  note("ex-trust-62-law-36","委託人沒指定怎麼投資，只是由信託業在法定範圍內決定，不等於授權它什麼都能買。法律對這類金錢信託列出運用範圍，因此『完全沒有限制』和『只限不動產及上市櫃股票』都不合題意。",b,32,"信託業法第32條");
  note("ex-trust-62-law-38","看『募集』的對象：共同信託基金是對不特定多數人募集，並替這些人運用資金；『僅能向特定人私募』剛好顛倒了定義。至於受益證券讓與後是否能對抗信託業，是另一個關於通知的問題。",b,8,"信託業法第8條");
  note("ex-trust-62-practice-38","不動產資產信託問的是委託人起初能移入信託的資產，例如已有穩定收入的不動產及相關權利。依條例發行的受益證券，是另一端用來表彰受益權的證券，並不是這題所問的法定移轉標的。",r,30,"不動產證券化條例第30條");
  note("ex-trust-62-practice-43","封閉型是原則，但不是絕對禁止開放型。受託機構若要讓投資人能依規定請求買回，必須經主管機關核准，而且可設買回時間、數量等限制。選『僅封閉型』漏掉例外，『自行決定』則漏掉核准。",r,16,"不動產證券化條例第16條");
  note("ex-trust-62-practice-44","題目問不動產投資信託依信託契約出租，適用的是證券化條例的特別規定，不照民法一般的二十年上限。這不等於沒有期限：最長只能到這份信託契約存續期間結束。",r,24,"不動產證券化條例第24條");
  note("ex-trust-62-practice-47","題目問的是特殊目的信託年終的財務和管理書表，不是公告或一般信託的例行報告。受託機構要在四個月內編妥，向信託監察人報告、並通知各受益人；別把『報告給誰』和『通知給誰』互換。","G0380122",36,"金融資產證券化條例第36條");
  note("ex-trust-62-practice-70","信託監察人負責替受益人監督信託，不是受益人本人。未成年人可以在不同條件下享有利益，但信託法明定不能擔任信託監察人。此題問錯誤敘述，關鍵是『能不能任職』，不是『能不能受益』。",t,53,"信託法第53條");

  note("ex-control-49-1-10","法令遵循自行評估和專案自行查核是不同作業，但規定讓當月做過前者的營業單位免再做後者。這項例外不是取消半年的一般自行查核，更不是免掉由內部稽核單位負責的查核。",u,14,"內控制度實施辦法第14條（民國115年修正條號）");
  note("ex-control-49-1-15","銀行把開票這一步交別人做，並沒有把自己對客戶的責任移走。若受託機構的故意或過失損害客戶權益，銀行仍須依法對客戶負責。受託機構可能也有責任，但不能用它來替代銀行。","G0380200",7,"金融機構作業委外辦法第7條（同一責任）");
  note("ex-control-49-1-32","金融商品契約不是業者說了算：締約須公平、平等互惠且誠信。條款顯失公平時，依法是該部分無效，不是所有條款一起失效；有疑義時，也不是一律向業者有利的方向解釋。","G0380226",7,"金融消費者保護法第7條");
  note("ex-control-49-2-2","這裡問的是誰在銀行內部做控制。一般員工執行日常流程，管理階層建立並維護制度，內部稽核獨立檢查是否落實。主管機關能從外部監督銀行，但不是替銀行執行內部控制的人。",u,null,"內控制度實施辦法第4、7至9、26條（民國115年修正條號）");
  note("ex-control-49-2-4","總稽核的工作之一，是獨立檢查法令遵循制度有沒有落實。如果總稽核也統籌被稽核的法遵工作，就等於同一人做完再查自己，會有職務衝突。因此錯的是可兼任，不是說總稽核不必經董事會審議。",u,27,"內控制度實施辦法第27條（民國115年修正條號）");
  note("ex-control-49-2-5","認關鍵字『一般』或『專案』。主管機關或內部稽核單位辦過一般檢查才是部分免辦情形；題目選項寫的是專案，不能當成一般檢查。不過，營業單位當月做了法令遵循自行評估，確實可以免一次專案自行查核。",u,14,"內控制度實施辦法第14條（民國115年修正條號）");
  note("ex-control-49-2-6","題目問的是稽核單位向治理機關報告的頻率，不是營業單位多久自查。內部稽核單位至少每半年向董事會及監察人等依法指定的監督機關報告；選每十二個月會把法定最低頻率降成一年一次。",u,27,"內控制度實施辦法第27條（民國115年修正條號）");
  note("ex-control-49-2-7","這一題同時指定營業單位、一般自行查核，最低頻率是每半年。每月聽起來也像常見規定，但那是營業單位專案自行查核的原則，兩種作業不能只看『自行查核』四個字就混在一起。",u,14,"內控制度實施辦法第14條（民國115年修正條號）");
  note("ex-control-49-2-25","本金是原借出的錢，沒有特別規定時才適用一般十五年。利息是借款期間按期發生的給付，民法對每期利息另定五年的時效，所以把利息也寫成十五年是錯的。",c,null,"民法第125、126條");
  note("ex-control-49-2-27","這題問的是依借據請求尚未給的利息，不是借款本金。每期利息各有自己的到期日和五年時效；看到本金的一般十五年，不可直接拿來套用在利息上。",c,126,"民法第126條");
  note("ex-control-49-2-30","解題先把資產分成有足額擔保和沒受擔保的部分。這題要分類的是足額擔保部分，卻已逾期超過十二個月，列第三類『可望收回』；不能因為一年沒繳就跳到第四類或第五類。","G0380019",3,"銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第3條");
  note("ex-control-49-2-31","執行名義是讓法院可以依法開始強制執行的依據，例如確定判決或依法可執行的公證書。存證信函可以證明寄了哪些內容，但它本身不是法院或法律認可可直接執行的文書。","B0010004",4,"強制執行法第4條");

  note("ex-credit-48-1-2","這題問的是商業銀行『中期放款』的整體餘額。法律拿銀行所收的定期存款總餘額當上限，不用活期存款，也不是先把金融債券和全部存款加起來再乘比例。",f,72,"銀行法第72條");
  note("ex-credit-48-1-4","『金融機構』在這裡只能依金融控股公司法的明文範圍判斷，不是看到會辦存放款就算。依該法的分類，票券金融公司及依法設立的保險業等可包含在內，但農漁會信用部不在這題所考的範圍。","G0380112",4,"金融控股公司法第4條");
  note("ex-credit-48-1-20","房屋由法院或行政執行分署拍定後，要把拍定價額通知當地稅捐機關，好讓稅款依法核課。法定通知期限是拍定後五日內；這不是買受人繳價款或辦過戶的期限。","G0340001",6,"稅捐稽徵法第6條");
  note("ex-credit-48-1-21","題目是在法院不免責或撤銷免責已確定後，再繼續清償的情形。每一位普通債權人收到的金額，都要達到其個別債權額的至少兩成；不能把所有債權合起來算。達到門檻仍要由債務人聲請，法院才可能裁定免責。","B0010042",142,"消費者債務清理條例第142條");
  note("ex-credit-48-1-22","題目不是說公司合併，而是同一市場階段的競爭者彼此取得共識，一起約束原應獨立決定的價格、數量或交易對象，並足以影響市場。這叫聯合行為；『結合』判斷的則是合併、取得控制等結構上的變化。","J0150002",14,"公平交易法第14條（結合參照第10條）");
  note("ex-credit-48-1-41","這題找提列比例錯誤的一項。第四類『收回困難』的法定最低提列是五成，第五類『收回無望』才是一百趴。不能只看到不良授信，就把第四類和第五類都當成完全收不回來。","G0380019",5,"銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第5條");
  note("ex-credit-48-2-20","銀行把未到期的承兌匯票拿來貼現，最直接要問到期誰承諾付款。承兌人在票上承諾到期支付，所以主要看承兌人的信用；發票人只是簽發票據，不能和承兌人互換。","G0380028",52,"票據法第52條（承兌人付款責任）");
}

// Sourced individual explanations, second published collection: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-law-5": {
    "text": "這題是按交付的財產分類，不是按最後發行的商品分類。把貸款等可以收款的債權連同相應擔保權利交付信託，符合金錢債權及其擔保物權信託；不能因為後續發行證券，就選有價證券信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-58-law-6": {
    "text": "受託人代管的信託財產，不是他自己的財產。他死亡時，這些財產不進入他的遺產，也不因此交給國庫或變成委託人的遺產。要分開看：受託人的任務終了，不等於整個信託消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=10",
    "sourceLabel": "信託法第10條"
  },
  "ex-trust-58-law-8": {
    "text": "受託人先墊繳處理信託事務的稅費，再用信託財產填補這筆支出，題目把這叫「抵充」。報酬是受託人的工作費；拒絕交付是費用權利尚未獲滿足時暫不交付，兩者都不是題幹所問的直接扣抵。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=39",
    "sourceLabel": "信託法第39條"
  },
  "ex-trust-58-law-9": {
    "text": "原本可以對信託財產強制執行的債權，不因更換受託人就要重新取得執行名義。債權人沿用原來的執行名義，但程序中的債務人換成新受託人，不再列原受託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=49",
    "sourceLabel": "信託法第49條"
  },
  "ex-trust-58-law-10": {
    "text": "這一題限定「受託人因信託行為對受益人所負的債務」；原則上只從信託財產履行，不足也不用受託人以私人財產墊付。若考的是受託人管理不當造成損害，則是另一種責任，不能直接套這條。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=30",
    "sourceLabel": "信託法第30條"
  },
  "ex-trust-58-law-11": {
    "text": "甲死亡，結束的是他個人的受託任務。信託財產由其餘受託人乙、丙繼續公同共有；甲的繼承人既不繼承這份信託財產，也不因繼承就變成共同受託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=47",
    "sourceLabel": "信託法第47條"
  },
  "ex-trust-58-law-12": {
    "text": "分管是原則，分帳是金錢信託的例外作法：不同來源的金錢，可以用各自帳目記清楚。金錢債權是將來可以請求他人付款的權利，不是手上的錢，不能因名稱有「金錢」就套此例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=24",
    "sourceLabel": "信託法第24條"
  },
  "ex-trust-58-law-13": {
    "text": "多名監察人執行一般職務，原則上須過半數同意；但先採取措施防止信託財產受損，是「保存行為」，一人就能做。不必等其他人同意或先取得法院許可。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=55",
    "sourceLabel": "信託法第55條"
  },
  "ex-trust-58-law-14": {
    "text": "信託已消滅，但財產還沒交到最後有權取得的人手上，法律為了交接暫時把信託視為仍存在。這時視為受益人的是「歸屬權利人」，不一定是原委託人，更不是監督的人或機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=66",
    "sourceLabel": "信託法第66條"
  },
  "ex-trust-58-law-16": {
    "text": "本題找不屬於主管機關的權限。受託人違反信託目的處分財產，受益人是向法院聲請撤銷這筆處分。主管機關對公益信託可以查核、許可受託人辭任或依法解除其職務，但這和撤銷一筆交易是不同的事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=18",
    "sourceLabel": "信託法第18條"
  },
  "ex-trust-58-law-17": {
    "text": "信託本身沒另外規定時，監察人可向法院請求報酬；法院看工作難易與信託財產狀況，決定是否從信託財產支付合理金額。受託人管財產，但不是決定監察人報酬的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=56",
    "sourceLabel": "信託法第56條"
  },
  "ex-trust-58-law-18": {
    "text": "評審委員會每三個月評審信託財產，結果是報告董事會，不是依法對外公告。別和半年資產負債表、重要契約或符合條件的人事異動混淆，那些有另外的公告規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-trust-58-law-19": {
    "text": "信託土地上的果樹產出水果，賣掉後的價金仍屬於信託財產：財產形式從水果變成現金，不等於脫離信託。另一個容易誤選的敘述，是以為換受託人就洗掉原先占有的瑕疵；信託法第33條明定仍承繼該瑕疵。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=9",
    "sourceLabel": "信託法第9條"
  },
  "ex-trust-58-law-21": {
    "text": "信託公司依法應為公開發行公司。設立時的出資限現金，不能拿不動產代替；所以即使它日後可承作不動產信託，「可受託管理不動產」也不等於「股東可用不動產出資」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=3",
    "sourceLabel": "信託業設立標準第3條"
  },
  "ex-trust-58-law-23": {
    "text": "一般信託公司的最低實收資本額是新臺幣二十億元。題幹特別說可以辦理金錢信託，不要套用只做不動產資產信託的較低資本額；後者依同一條文為三億元。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=3",
    "sourceLabel": "信託業設立標準第3條"
  },
  "ex-trust-58-law-24": {
    "text": "本題考的是信託業法列舉的附屬業務。代保管、出租保管箱和擔任證券發行簽證人都在其中；承銷是協助銷售發行的證券，與簽證不是一回事，並未列在這幾項中。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=17",
    "sourceLabel": "信託業法第17條"
  },
  "ex-trust-58-law-26": {
    "text": "關鍵是銀行有沒有替客戶決定投資標的的權力。有決定權時，不可用信託錢買自家的不動產；這是第25條的利害關係交易。至於買銀行部門「經紀」的證券是另一類交易，第27條另有契約約定或事先告知並取得書面同意的規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=25",
    "sourceLabel": "信託業法第25條"
  },
  "ex-trust-58-law-27": {
    "text": "信託財產評審委員會委員負責督導評審，因此列在督導人員。經理、副理、襄理若負責管理信託業務，在這套分類是管理人員；名稱聽起來像主管，不等於法規所稱的督導人員。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310037&flno=13",
    "sourceLabel": "信託業負責人及經營管理人員資格準則第13條"
  },
  "ex-trust-58-law-28": {
    "text": "信託業原則上不能以信託財產借錢。例外須是以開發為目的的土地信託，依契約約定，並經全體受益人同意或受益人會議依法決議。題目問的是將承擔開發風險的受益人，不是全體委託人或法院。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=26",
    "sourceLabel": "信託業法第26條"
  },
  "ex-trust-58-law-29": {
    "text": "把題目拆成兩問。「只投國內上市股票」畫出可投資的範圍，所以是指定營運範圍；「把不同人的信託資金合在一起運用」則是集合管理。不要因為他的契約是單獨簽的，就把後續資金運用也判成單獨。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310028",
    "sourceLabel": "信託業法施行細則第6、7條"
  },
  "ex-trust-58-law-30": {
    "text": "法條明定領到營業執照後一個月內，須以現金或政府債券向中央銀行繳存，委託人或受益人享有優先受償權。金額由主管機關依規定分別訂定並公告，並非一律至少三億元，所以只選前三項。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=34",
    "sourceLabel": "信託業法第34條"
  },
  "ex-trust-58-law-31": {
    "text": "機關不是只能先勸告。依違規情節，可以糾正並限期改善、解除或停止負責人職務、停止部分或全部業務，嚴重時也可以廢止營業許可。四項都是可採取的措施，不表示每件違規都得用同一套。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=44",
    "sourceLabel": "信託業法第44條"
  },
  "ex-trust-58-law-32": {
    "text": "設立信託財產評審委員會是信託業本來就要做的事，不是每家另報主管機關核准後才設立。章程變更、增設分支機構、募集共同信託基金，則分別有第11、13、29條的事前許可或核准要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-trust-58-law-33": {
    "text": "沒拿到主管機關核准就募集共同信託基金，違反第29條第1項，第49條明定可追究行為負責人的刑事責任。不要只看哪項「也違規」：本題要找的是法律明定有刑罰的行為，不是所有違規一律構成犯罪。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=49",
    "sourceLabel": "信託業法第49條"
  },
  "ex-trust-58-law-35": {
    "text": "這題問信託業的信託契約，不能只靠口頭：約定要寫下來。受託人責任、信託期間，以及委託人、受託人、受益人的身分及住所，都屬應記載事項。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-58-law-36": {
    "text": "這題的上限是自用不動產購買總額不能超過信託業淨值，也就是以淨值全額為上限。百分之三十是同條對某些有價證券投資的另一項總額限制，不能搬來算自用不動產。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=40",
    "sourceLabel": "信託業法第40條"
  },
  "ex-trust-58-law-37": {
    "text": "如果信託財產已付不出處理信託事務的費用，屬應快速申報的重大情事。要從事情發生的次日起算，期限是兩個「營業日」，不是兩個日曆日，也不用等到例行報告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=41",
    "sourceLabel": "信託業法第41條"
  },
  "ex-trust-58-law-42": {
    "text": "集合管理是把已各自簽約交付的信託資金集中運用，不是向不特定公眾募集一筆新資金。共同信託基金或依法發行的證券化受益證券則有自己的公開募集規則；不能只因兩者都把資金放在一起，就當成同一件事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=28",
    "sourceLabel": "信託業法第28條"
  },
  "ex-trust-58-law-43": {
    "text": "共同信託基金是信託業為不特定多數人的利益投資的信託資金，不是一般委任。如果用證券發行，信託業法稱「受益證券」；名稱相近的「受益憑證」不是本題所指。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=8",
    "sourceLabel": "信託業法第8條"
  },
  "ex-trust-58-law-44": {
    "text": "信託業的定期會計報告送委託人、受益人，約定有監察人也要送給他；另外信託法第31條有每年至少一次的財產目錄與收支表。三個月一次的信託財產評審，依信託業法第21條是報董事會，不是每季把評審結果發給客戶。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-58-law-45": {
    "text": "多人的金錢集中投資，仍要留有適當流動性，也就是保有一定變現能力，以便有資金需求時應付。集合管理須依契約辦理，也不是銀行想設帳戶就設；帳戶依投資人類別有申請核准或申報備查等程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=36",
    "sourceLabel": "信託業法第36條"
  },
  "ex-trust-58-law-46": {
    "text": "稅法所說的形式移轉，是為了設立、交接或按信託約定交付所做的特定移轉。例如更換受託人，財產只是換人管理；監察人負責監督，不是這些法定移轉的對象。這不表示受託人向受益人的移轉在任何情況都免稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=5-2",
    "sourceLabel": "遺產及贈與稅法第5-2條"
  },
  "ex-trust-58-law-47": {
    "text": "公益信託取得房屋，要直接拿來辦公益活動才符合這一項免稅條件，例如用作公益服務場地。只有登記在受託人名下，或沒有拿來營業，並不能證明房屋實際用於公益活動。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340102&flno=15",
    "sourceLabel": "房屋稅條例第15條"
  },
  "ex-trust-58-law-48": {
    "text": "財產捐給被繼承人死亡時已成立的公益信託，還要符合三個條件：受託人是信託業、不能給特定人特殊利益（必要辦事費用除外）、終止等情形的財產歸屬須事先約定給法定對象。條文沒有要求由目的事業主管機關親自擔任監察人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=16-1",
    "sourceLabel": "遺產及贈與稅法第16-1條"
  },
  "ex-trust-58-law-49": {
    "text": "他益信託給別人享有利益，原則由委託人負贈與稅；題目同時給了逾繳納期限未繳及在國內無財產可執行兩個條件。此時信託贈與有特別規定，改由受託人負責，不照一般贈與例外那樣由受贈人負責。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=5-1",
    "sourceLabel": "遺產及贈與稅法第5-1條"
  },
  "ex-trust-58-law-50": {
    "text": "公司設立他益信託但受益人還不能確定時，由受託人依規定就信託利益的權利價值（或增加部分），以百分之二十的扣繳率申報。這裡問的是不特定受益人的所得稅規則，不是一般贈與稅的級距。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340028&flno=7",
    "sourceLabel": "各類所得扣繳率標準第7條"
  }
});

// Sourced individual explanations, second published collection: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-47-1-5": {
    "text": "這一題問一家銀行投資「所有非金融相關事業」的總額，拿銀行投資當時的淨值來算，上限是10%。40%是該條適用投資的全部總額，不是非金融部分自己可用的額度；單一被投資公司的比率又是另一個限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=74",
    "sourceLabel": "銀行法第74條第3項第1款"
  },
  "ex-control-47-1-7": {
    "text": "三年是向前查核人員紀錄的期間，不是要先當滿三年才有資格。原則上這段期間不能有記過等級以上的不良紀錄；因他人的違規而連帶受處分、且已功過相抵，另有例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=29",
    "sourceLabel": "內控制度實施辦法第29條（115年修正條號）"
  },
  "ex-control-47-1-10": {
    "text": "國際內部稽核師證書是專業能力的證明，但在這條資格路徑裡還要加上金融業務經驗，不能只拿證書就算合格。相對地，兩年金融檢查經驗本身是另一條可獨立成立的資格路徑。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=29",
    "sourceLabel": "內控制度實施辦法第29條（115年修正條號）"
  },
  "ex-control-47-1-13": {
    "text": "呆帳轉銷要先沖抵銀行此前已為這種損失提列的準備，不夠才把差額列為當年度損失。逾期不等於立刻轉銷，也不能跳過既有準備把整筆全算成當年新損失。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=13",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第13條"
  },
  "ex-control-47-1-16": {
    "text": "這題不是問所有受金管會監理的機構，而是問「這一部辦法」列出的適用對象。銀行、信用合作社和信用卡業務機構都有列入，證券公司即使也是金融業，也不是這個名單的一員。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380200&flno=2",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第2條"
  },
  "ex-control-47-1-32": {
    "text": "30天是金融業者收到申訴後處理的期限；題目問的是消費者已收到結果、但不接受時，下一步多久內可以向爭議處理機構申請評議。這是另一個時計，從收到結果起算60天。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=13",
    "sourceLabel": "金融消費者保護法第13條"
  },
  "ex-control-47-1-33": {
    "text": "規範要避免的是用廣告內容誤導、掩蓋風險或損害金融業信譽。使用自己合法註冊的商標只是標明誰在提供服務，並不因為出現在促銷廣告，就屬於被禁止的行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380227",
    "sourceLabel": "金融服務業從事廣告業務招攬及營業促銷活動辦法"
  },
  "ex-control-47-2-2": {
    "text": "本題沿用舊版的制度分類：日常由各單位自行查核，法遵管理法律風險，風險管理評估風險，內部稽核獨立再查。會計師從外部提供查核，不能算進這四個內部制度。新版另把資訊安全明列於三道模型。",
    "source": "https://law.fsc.gov.tw/LawContentHistory.aspx?hid=1354&id=FL049894",
    "sourceLabel": "金管會：內控制度實施辦法（民國110年版）"
  },
  "ex-control-47-2-3": {
    "text": "會計師須就報給主管機關的資料、內控與法遵的執行、以及呆帳準備提列政策是否妥適表示意見。銀行整體要把錢放給哪些客戶、採哪些授信策略，不是這一規定列名的查核項目；不要把授信與授信損失準備當成同一件事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=44",
    "sourceLabel": "內控制度實施辦法第44條（115年修正條號）"
  },
  "ex-control-47-2-19": {
    "text": "銀行在此是被命令凍結客戶存款的第三人。如果銀行實際欠存戶的金額不足，便對命令金額有爭議，應在收受命令後十日內向執行法院書面說明。期限不是從銀行自行清點完存款那天重算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=119",
    "sourceLabel": "強制執行法第119條"
  },
  "ex-control-47-2-46": {
    "text": "題目問信託業評審委員會定期評審財產的頻率，不是受託人多久送一次年度信託帳表。委員會每三個月要評審，結果要報董事會；把它當半年或一年一次會漏掉中間的監督節點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-control-47-2-58": {
    "text": "基金近期賺得多，不代表它適合不願承擔損失的人。理專要先知道客戶能承受多少風險，再檢查商品特性是否相符；本題沒有交代理專想為自己拿獎金，不能只因推介不當就選利益衝突。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=9",
    "sourceLabel": "金融消費者保護法第9條（商品適合度）"
  },
  "ex-control-47-2-69": {
    "text": "先抓兩個基準：是否逾繳款期限，以及依「全部墊款金額」算。逾期一個月至三個月時提列2%，不是用沒繳的最低應繳額乘2%；50%要到超過三個月、未逾六個月的下一段才用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=32",
    "sourceLabel": "信用卡業務機構管理辦法第32條"
  },
  "ex-control-48-1-1": {
    "text": "自然人同一關係人包含配偶、二親等以內的血親，以及依法列入的關係企業。舅舅和外甥屬三親等，不因為有血緣就自動算入；配偶及甲或配偶擔任董事長的公司則符合題目所列關係。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=4",
    "sourceLabel": "金融控股公司法第4條"
  },
  "ex-control-48-1-5": {
    "text": "這題在問「每一」非金融事業，所以分母是那家被投資公司的實收資本或已發行股份總數，上限5%。若問所有這類投資加起來，才會拿投資銀行自身淨值和10%作比較。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=74",
    "sourceLabel": "銀行法第74條第3項第3款"
  },
  "ex-control-48-1-7": {
    "text": "會計師在這項審查中要看資料是否正確、制度是否落實和準備金政策是否妥適。營運計畫或專案有沒有達成目標，例如業績是否達標，不是這條要求會計師表示意見的項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=44",
    "sourceLabel": "內控制度實施辦法第44條（115年修正條號）"
  },
  "ex-control-48-1-10": {
    "text": "年度財報找會計師簽證時，還要由會計師審查銀行的內部控制制度。自行查核和內部稽核是銀行自己維持制度的手段；題目不是把銀行既有的自行查核委託會計師執行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=44",
    "sourceLabel": "內控制度實施辦法第44條（115年修正條號）"
  },
  "ex-control-48-1-16": {
    "text": "鑑價、代客開票和催收在可委外清單。內部稽核也不是一概禁止委外，但不能交給本來就替這家銀行簽證財務報表的會計師；本題錯在選了不符合獨立性要求的受託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380200&flno=3",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第3條"
  },
  "ex-control-48-1-22": {
    "text": "信用卡公司依法是以股份有限公司組織、專業經營信用卡業務的機構。選項寫成「有限公司」且「兼營」，兩點都和定義不同。代理收付特約商店的帳款則是收單業務，不是發卡。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-control-48-1-30": {
    "text": "持股超過10%的股東實際知悉足以影響股價的重大消息時，從消息已明確到公開後18小時，都不得買賣受規範的股票。公開當下並不是立即解禁；限定這段時間是為了讓消息有時間在市場傳開。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=157-1",
    "sourceLabel": "證券交易法第157條之1"
  },
  "ex-control-48-1-35": {
    "text": "本題問的是這部辦法「投資型金融商品或服務」的範圍，不是問期貨信託基金有沒有投資風險。受託買賣集中市場的期貨信託基金被排除在所問定義之外；共同信託基金及銀行承作的結構型商品不能照此排除。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380229&flno=5",
    "sourceLabel": "金融服務業確保金融商品或服務適合金融消費者辦法第5條"
  },
  "ex-control-48-1-36": {
    "text": "董事會負責決定並核准方向，高階管理階層則要把已核准的策略變成規章、流程和日常管理。題目特別用「執行」，所以選高階管理階層，不是原本負責核准的董事會。",
    "source": "https://www.bis.org/publ/bcbsc131.pdf#page=9",
    "sourceLabel": "巴塞爾銀行監理委員會：銀行內控架構原則1、2（1998）"
  },
  "ex-control-48-2-25": {
    "text": "達一定金額的利害關係人擔保授信，先看出席是否有全體董事三分之二，再看出席者中是否有四分之三同意。錯誤選項把這兩個比率互換；即使門檻通過，也仍須有十足擔保且條件不能優於同類授信對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33",
    "sourceLabel": "銀行法第33條"
  },
  "ex-control-48-2-28": {
    "text": "題目說的是支票背書人已被追索後再向前手追索，不是支票持有人第一次追索。背書人的期間是自清償或被起訴之日起兩個月；持票人向前手追索則通常從作成拒絕證書起算四個月，起點也不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-control-48-2-33": {
    "text": "在四個選項中，支票執票人向前手行使追索權是四個月；匯票或本票的背書人向前手追索是六個月，本票執票人向前手則是一年。別把這題的支票執票人誤讀成支票背書人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-control-48-2-68": {
    "text": "題目特別排除已向債務人訴追或處分擔保品的例外，剩下的判斷就是本金或利息是否超過清償期三個月。若已經訴追或處分擔保品，即使還沒滿三個月也可能屬逾期放款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第7條"
  },
  "ex-control-49-1-23": {
    "text": "題目把未領居留證的外國自然人放在非居住民情形考。這類匯款並非不能結匯；每筆不超過等值十萬美元，可照規定逕辦。門檻按「每一筆」而非一年累計計算，且不是免除其他申報或證明要求。",
    "source": "https://www.law.cbc.gov.tw/Law/ArticleContentShowPrint?LawID=LA04B001012&SerialNumber=True",
    "sourceLabel": "中央銀行：外匯收支或交易申報辦法（非居住民每筆結匯）"
  },
  "ex-control-49-1-31": {
    "text": "異動後要登記，負責申報的是任職的票券商，受理的是票券商公會；法定期限為二十日。這和部分負責人選任後十日內向主管機關報請認可，是不同的人與程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380156&flno=15",
    "sourceLabel": "票券商負責人及業務人員管理規則第15條"
  },
  "ex-control-49-1-41": {
    "text": "最低應繳金額至少要納入當期一般消費的10%。這10%只是最低應繳的其中一項；不能把它當成整張帳單只繳一般消費的10%就一定符合規定。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=900&datatype=etype&recordNo=637",
    "sourceLabel": "銀行局：信用卡最低應繳金額核釋（當期一般消費）"
  },
  "ex-control-49-1-49": {
    "text": "本題問的是銀行法第12條之1所稱的特定自用住宅放款，不是所有人能不能向銀行申請房貸。依考題引用的核釋，申請人須是具有完全行為能力、目前沒有自用住宅的中華民國國民，且為購置自住住宅；所以「外國人皆可」不是此定義的一部分。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000370&media=print",
    "sourceLabel": "金管會：銀行法第12條之1及第12條之2核釋（民國100年）"
  },
  "ex-control-49-1-50": {
    "text": "借款人、保證人或提供擔保物的人，都直接牽涉出售中的債權，規定把他們排除在議價或投標之外。一般資產管理公司若無這些排除情形，並非因身分而一律禁止參與。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL045387&media=print",
    "sourceLabel": "金管會：金融機構出售不良債權應注意事項（民國104年版）"
  },
  "ex-control-49-2-47": {
    "text": "這是受託人對委託人、受益人交代信託財產狀況，不是銀行內部定期評審。財產目錄整理有什麼、收支表整理進了多少與出了多少，至少每年編一次並送交兩方。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=31",
    "sourceLabel": "信託法第31條"
  },
  "ex-control-49-2-48": {
    "text": "委託人沒有指定投資範圍和方法時，受託人不是什麼都能投。條文明列現金、銀行存款、公債、公司債、金融債券和短期票券等範圍；題目列的上市、上櫃、興櫃股票不在這個法定清單。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=32",
    "sourceLabel": "信託業法第32條"
  },
  "ex-control-49-2-59": {
    "text": "主管機關同意銀行辦此項業務，和政府保證商品不會虧錢，是兩件完全不同的事。銀行要讓風險和報酬一樣清楚，不能把核准或備查拿來暗示政府會賠客戶的損失。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380247&flno=25",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第25條"
  },
  "ex-control-49-2-78": {
    "text": "這是看銀行本身最近一季底的逾放比率，不是看交易客戶是否有逾期。比率高於3%時，承作衍生性金融商品限於避險；不是等到5%才限制，也不是所有避險交易一律禁止。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380247&flno=12",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第12條"
  }
});

// Sourced individual explanations, second published collection: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-45-1-1": {
    "text": "看清題目的分子是中期放款總餘額，分母只看商業銀行收受的定期存款。活期、支票存款雖也是銀行資金來源，在這個法定上限不併入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=72",
    "sourceLabel": "銀行法第72條"
  },
  "ex-credit-45-1-2": {
    "text": "先抓「無自用住宅」及「購買自用住宅」兩個條件，符合才跳出三十年的一般上限。歷屆選項的「無期限限制」是指本條不設三十年上限，不表示銀行必須接受任意貸款年限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=38",
    "sourceLabel": "銀行法第38條"
  },
  "ex-credit-45-1-3": {
    "text": "伯父是三親等旁系血親，超過這裡的二親等門檻。配偶本身要算；本人或配偶任董事長或總經理的企業，也要按規定合併看。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=25-1",
    "sourceLabel": "銀行法第25-1條"
  },
  "ex-credit-45-1-33": {
    "text": "買住宅是住宅放款，不因借款人是個人就算消費性貸款。修繕房屋、購車及支付學費，才落在這題所問的消費性放款類別。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000370",
    "sourceLabel": "金管會金管銀法字第10010008650號令"
  },
  "ex-credit-45-1-35": {
    "text": "題目問「同一關係人」整組的授信總餘額，所以用銀行淨值的四成。若只問這組的無擔保授信，要改用一成；兩個門檻不可互換，公營事業授信另不併計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-45-1-37": {
    "text": "這裡的授信條件是銀行給借款人的借款條件，例如利率、擔保品估價、要不要保證人、期限和本息怎麼還。資金用途可以是授信審查的內容，但不是本辦法列的這一組條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-45-2-3": {
    "text": "耐久消費品這一項只能對應中期放款；也可貼現買受人簽發、承銷商背書的本票。建造住宅則是另外一類，可以辦理中、長期放款，不能把建築放款規則套到耐久消費品。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=39",
    "sourceLabel": "銀行法第39條"
  },
  "ex-credit-45-2-7": {
    "text": "外國銀行要先經主管機關認許，取得在臺設立分行的資格，再依法領照營業。題目在問開業前的核准門檻，並不是單純把資料登記或送主管機關備查。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=117",
    "sourceLabel": "銀行法第117條"
  },
  "ex-credit-46-1-1": {
    "text": "這條以配偶及二親等內血親為親屬範圍，不能用「三親等姻親」取代。負責人配偶主導的企業，則另依其在企業擔任負責人或總經理的身分判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=25-1",
    "sourceLabel": "銀行法第25-1條"
  },
  "ex-credit-46-1-2": {
    "text": "主要股東的持股合併看本人、配偶和未成年子女；甲父不在這一組。不要用「同一關係人」的二親等血親範圍，套到本題的主要股東持股歸戶。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=32",
    "sourceLabel": "銀行法第32條"
  },
  "ex-credit-46-1-3": {
    "text": "商業銀行並非一律不能融通證券業資金：對證券發行與買賣，可以對相關證券商或證券金融公司融通。先分清「可受規範辦理」和「法條一律禁止」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=73",
    "sourceLabel": "銀行法第73條"
  },
  "ex-credit-46-1-35": {
    "text": "這題看的是利害關係人授信的「排除計入」清單。政府機關授信、公債擔保和經主管機關專案核准的政策授信在清單內；以授信銀行的股票作擔保，不能因此排除。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-46-1-37": {
    "text": "例外列的是本行金融債券，不是所有銀行發行的金融債券。題目只問哪項一定要計入；對公營事業的授信另有本身的限額，且在同一關係人或同一關係企業計算時不併計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-46-2-5": {
    "text": "先分對象，再分總授信和無擔保：150 億元的一般法人總額上限是 22.5 億元，所以 16 億元可行；自然人無擔保上限是 1.5 億元，同一關係人無擔保上限是 15 億元，其他金額都超過。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-46-2-13": {
    "text": "題幹問「原則上」，所以先套建築放款三十年上限。只有無自用住宅者購買自用住宅，才排除本條上限；不是每一筆自用住宅放款都自動適用例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=38",
    "sourceLabel": "銀行法第38條"
  },
  "ex-credit-46-2-14": {
    "text": "徵信、對保、撥款或記帳是過程中的分工。這條所稱辦理授信的職員，看的是誰有權最後決定該筆授信，而不是誰曾經經手。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL003743",
    "sourceLabel": "金管會利害關係人授信解釋令"
  },
  "ex-credit-47-1-2": {
    "text": "三十年上限出自住宅或企業用建築的中、長期放款條文。法律明列的排除情形是「本來沒有自用住宅的人買自用住宅」，不是以設備、計畫或消費用品的名稱來判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=38",
    "sourceLabel": "銀行法第38條"
  },
  "ex-credit-47-1-3": {
    "text": "同一關係人把本人、配偶與二親等內的血親連在一起，也納入符合條件的企業及財團法人。選項把親屬改寫成三親等內的姻親，已換掉法定條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=25-1",
    "sourceLabel": "銀行法第25-1條"
  },
  "ex-credit-47-1-34": {
    "text": "本題把台電當作單一公營事業。一般同一法人上限雖是銀行淨值的 15%，同一公營事業另訂上限為銀行淨值全額，不適用那個比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-47-1-35": {
    "text": "利害關係人擔保授信應查自己的限額規則：同一自然人上限為銀行淨值 2%，不是 1%；全體利害關係人的授信總餘額才用淨值 1.5 倍。不要把一般自然人無擔保授信的 1% 套進來。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-47-1-37": {
    "text": "足額擔保已到位，銀行不得再要求保證人，也不能用誘導方式規避。借款人確為加強自身信用而主動提出保證人，和銀行先施壓要求，是兩件不同的事。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000370",
    "sourceLabel": "金管會金管銀法字第10010008650號令"
  },
  "ex-credit-47-1-38": {
    "text": "這裡的五個比較項目是定價、擔保物及估價、有無保證人、期限，以及本息怎麼還。授信額度、資金用途與還款來源雖是審查用語，不能拿來替換這個法定清單。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-47-2-5": {
    "text": "考的是全體利害關係人的合計，而不是單筆或同一借款人的上限。這項合計以銀行淨值乘 1.5 為上限；不要套一般同一關係人四成的限額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-47-2-7": {
    "text": "題目已說不併公營事業，又問整組的授信總餘額，適用淨值 40%；120 億元乘以 0.4 得 48 億元。若改問這組的無擔保金額，就不是這個比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-47-2-8": {
    "text": "前三類處理的是抵押、質權與營業交易產生的應收票據；第四類則看提供保證的機構身分。一般董監事連保、普通應收帳款或企業承諾，本身都不是第 12 條的第四類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-47-2-12": {
    "text": "住宅與企業建築放款的總額上限，原則上以放款當時「所收存款總餘額加金融債券發售額」乘 30%。這和中期放款總餘額只看定期存款的規則不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=72-2",
    "sourceLabel": "銀行法第72-2條"
  },
  "ex-credit-48-1-1": {
    "text": "循環信用、票據貼現及支票存款透支都會提供客戶信用或資金。替債券發行簽證是銀行可經營的另外一項業務，但不是這裡所問的授信。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5-2",
    "sourceLabel": "銀行法第5-2條"
  },
  "ex-credit-48-1-3": {
    "text": "先看銀行在借款企業實收資本中的持股，達 5% 就進入這類利害關係擔保授信規則。本題的十足擔保和條件不得比同類對象更優，才是達門檻後要一起檢查的要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33",
    "sourceLabel": "銀行法第33條"
  },
  "ex-credit-48-1-34": {
    "text": "第 12 條之 1 把自用住宅放款和消費性放款並列，不把兩者當成同一類。修繕、汽車與信用卡循環信用在主管機關所指的消費性放款範圍；自用住宅貸款是另一類。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000370",
    "sourceLabel": "金管會金管銀法字第10010008650號令"
  },
  "ex-credit-48-1-36": {
    "text": "信用保證基金只保一部分時，未保的比例還缺擔保。借款人把這部分另提足夠擔保，才符合這題可視為擔保授信的情形；不能把基金部分保證直接當成整筆已足額。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL003743",
    "sourceLabel": "金管會利害關係人授信解釋令"
  },
  "ex-credit-48-1-37": {
    "text": "本題是在辨認法定授信條件。利率、擔保品與估價、本息如何償還都列在辦法裡；火險或地震險即使出現在實務契約，也不是這個條文列的項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=2",
    "sourceLabel": "銀行法第33條授權辦法第2條"
  },
  "ex-credit-48-2-5": {
    "text": "本人與配偶，以及本人或配偶擔任負責人的企業，都納入同一關係人。血親只到二親等，因此不能再把三親等血親併進題目的 40% 額度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=25-1",
    "sourceLabel": "銀行法第25-1條"
  },
  "ex-credit-48-2-9": {
    "text": "權利質權是法律明列的擔保之一。反面承諾不是質權，而應收票據也要是借款人營業交易所生；不是所有拿來給銀行的票據都符合這一類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-48-2-10": {
    "text": "同一法人要同時分清兩道數字：全部授信最多是銀行淨值的 15%，其中無擔保最多是 5%。題目只問後者，不是同一自然人的 1%。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380217&flno=2",
    "sourceLabel": "銀行法第33條之3授權辦法第2條"
  },
  "ex-credit-48-2-12": {
    "text": "工業、輸出入與中小企業信用都列在專業信用類別中，因此辦理這些業務的法律類型屬專業銀行。商業銀行也可發行約定受償順序較後的金融債券，不能用「不得」判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=88",
    "sourceLabel": "銀行法第88條"
  }
});

// Sourced individual explanations, third published collection: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-59-law-1": {
    "text": "信託財產交給受託人，對外是由受託人以自己的名義，依信託目的管理或處分。他不是委託人的代理人；即使受益人可以享有收益，也不因此取得對外處分信託財產的地位。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-59-law-2": {
    "text": "題目問有害債權的推定：信託成立後六個月內，委託人受破產宣告，推定這項信託有害債權。推定不等於信託當然無效；債權人仍可依法聲請法院撤銷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=6",
    "sourceLabel": "信託法第6條"
  },
  "ex-trust-59-law-3": {
    "text": "法人決議後，對外宣告自己同時是委託人與受託人，為公益而做，這是宣言信託。「自益」看的是委託人是不是受益人，不是委託人有沒有同時擔任受託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=71",
    "sourceLabel": "信託法第71條"
  },
  "ex-trust-59-law-5": {
    "text": "約定一年，一年期滿就是契約預先訂好的消滅事由。與此不同，委託人或受託人死亡、喪失行為能力，依第8條原則上不使信託消滅，除非信託行為另有約定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=62",
    "sourceLabel": "信託法第62條"
  },
  "ex-trust-59-law-6": {
    "text": "房屋是原信託財產，因房屋燒毀取得的理賠金接替了它的財產價值，仍屬信託財產。房屋滅失不等於目的必然不能完成，也不會讓理賠金變成委託人一般債權人可直接查封的財產。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=9",
    "sourceLabel": "信託法第9條"
  },
  "ex-trust-59-law-7": {
    "text": "他益信託中，交付財產的人、管理財產的人和享有利益的人可能各不相同。依法律的一般同意途徑，三方都要同意才能變更管理方法；只找其中兩方不夠。若情事變更導致原方法不合受益人利益，另有聲請法院變更的途徑。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=15",
    "sourceLabel": "信託法第15條"
  },
  "ex-trust-59-law-8": {
    "text": "受託人負責管理，原則上不能把信託利益拿來自己享受；與他人同為受益人是例外。依法請報酬、補償管理損害或在法定情形下留置財產，是管理人的權利，不等於分到受益人的信託利益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=34",
    "sourceLabel": "信託法第34條"
  },
  "ex-trust-59-law-9": {
    "text": "「連帶」說的是多位受託人之間如何負清償責任，並沒有把可拿來履行的財產擴大。這題特指因信託行為對受益人負的債務，仍以信託財產為限，不能改成以受託人的自有財產負責。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=30",
    "sourceLabel": "信託法第30條"
  },
  "ex-trust-59-law-10": {
    "text": "先分辨這筆錢是為信託事務花的，還是受託人因自己領報酬而負擔的。處理信託事務所支出的稅、費用或負擔的債務，才是本題抵充範圍；受託人就自己報酬所繳的稅費不在其中。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=39",
    "sourceLabel": "信託法第39條"
  },
  "ex-trust-59-law-11": {
    "text": "信託契約既已允許第三人代辦，原受託人就這項委託須負責選對人，也須監督對方工作，不是只做其中一項。若是違規把事務交他人，才要另外看第27條較重的責任，不能混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=26",
    "sourceLabel": "信託法第26條"
  },
  "ex-trust-59-law-12": {
    "text": "受託人想把原本替他人管理的財產買給自己，這條例外要求受益人書面同意、而且按市價取得。單靠委託人或監察人同意不能代替；涉及信託業時，還須區分信託業法的利害關係交易限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=35",
    "sourceLabel": "信託法第35條"
  },
  "ex-trust-59-law-13": {
    "text": "一般信託中，受託人違背職務，通常是法院依聲請解任；公益信託改由主管該公益目的的機關行使這項權限。關鍵是「公益信託」，不是看哪個機關有調查權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=76",
    "sourceLabel": "信託法第76條"
  },
  "ex-trust-59-law-14": {
    "text": "公益信託可用契約或遺囑設立，法人也可以依法用宣言方式成立。法院可以依法處理某些信託爭議，但法院命令不是題目所列的公益信託設立方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=71",
    "sourceLabel": "信託法第71條"
  },
  "ex-trust-59-law-15": {
    "text": "信託若有害委託人債權人的權利，債權人可向法院聲請撤銷信託行為。不是自己宣布無效，也不是代委託人行使某項權利；本題要選具體的救濟方式「撤銷權」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=6",
    "sourceLabel": "信託法第6條"
  },
  "ex-trust-59-law-16": {
    "text": "監察人會在受益人不特定、不存在，或有其他需要保護其利益時設置。他要保護的是最終享有信託利益的人，不是替委託人保留財產控制權，也不是替債權人追債。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=52",
    "sourceLabel": "信託法第52條"
  },
  "ex-trust-59-law-18": {
    "text": "宣言信託是為公益而設，依公益信託的規則由目的事業主管機關監督，不是法院。法院一般監督的是營業、公益信託以外的信託；題目的陷阱是把「宣言」誤當另一類私益信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=72",
    "sourceLabel": "信託法第72條"
  },
  "ex-trust-59-law-19": {
    "text": "兩筆貸款是在信託成立、公示之後才發生，題目也沒有說是處理信託事務所生的債務。乙銀行不能把信託股票當作胡小姐的一般財產查封；執行程序結束前，胡小姐可起異議之訴，受託銀行也不是不得異議。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=12",
    "sourceLabel": "信託法第12條"
  },
  "ex-trust-59-law-20": {
    "text": "信託財產應依約管理，但方法不是永遠不能改。原則上三方可同意變更；若事後情事變更、舊方法不符合受益人利益，還可依第16條聲請法院變更。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=15",
    "sourceLabel": "信託法第15條"
  },
  "ex-trust-59-law-21": {
    "text": "公司組織須是股份有限公司；「上市」是股票在交易所交易的身分，不是這條所要求的公司種類。主管機關許可兼營信託的機構，則不受這項組織限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=10",
    "sourceLabel": "信託業法第10條"
  },
  "ex-trust-59-law-22": {
    "text": "題目在分「兼營機構是否只適用特定條次」。本條把經許可兼營信託業務的銀行納入信託業範圍；證券投信、投顧與證券商依法只可辦理特定項目，適用的是本條列出的部分規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=3",
    "sourceLabel": "信託業法第3條"
  },
  "ex-trust-59-law-24": {
    "text": "把信託財產賣給信託業自己或利害關係人，是第25條的禁止交易，不能只憑全體受益人書面同意就放行。第27條另管透過銀行部門經紀證券或辦理存款等交易；那裡的契約或書面同意程序，不能套回第25條。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=25",
    "sourceLabel": "信託業法第25條"
  },
  "ex-trust-59-law-25": {
    "text": "代理發放證券紅利、擔任重整監督人及辦理信託相關的不動產買賣租賃居間，都是條文明列的附屬業務。「辦理保證」不是所列項目，不要因銀行可能提供其他服務，就把那些都算成信託業附屬業務。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=17",
    "sourceLabel": "信託業法第17條"
  },
  "ex-trust-59-law-26": {
    "text": "信託不是承諾返還本金與固定收益的存款。信託業不得承諾擔保本金或最低收益率，所以依題目用語選「不保本不保息」；不是說任何信託都不可能有利息，而是不能保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-59-law-27": {
    "text": "信託種類看最初交付的財產。甲交付的是公司債，屬有價證券；到期收回的現金仍是信託財產，但這個轉換不把原來的信託重新分類為金錢信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=5",
    "sourceLabel": "信託業法施行細則第5條"
  },
  "ex-trust-59-law-28": {
    "text": "信託業經營的業務種類，一般須報主管機關核定；若涉及經營外匯，還要中央銀行同意。公會不是核准外匯業務的機關，題目也不是問一般信託業主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=18",
    "sourceLabel": "信託業法第18條"
  },
  "ex-trust-59-law-29": {
    "text": "自己能決定信託財產買什麼的人，不得同時經營其他業務。這是在切斷不同業務利益影響投資決策的可能，不是請委託人或受益人簽同意書就能兼任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=24",
    "sourceLabel": "信託業法第24條"
  },
  "ex-trust-59-law-31": {
    "text": "因違法或其他可歸責事由造成受益人損害時，應負責的董事或主管和信託業要負連帶賠償責任。不是讓其中一方單獨負責，也不是說只要有董事身分就不問其是否應負責。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=35",
    "sourceLabel": "信託業法第35條"
  },
  "ex-trust-59-law-33": {
    "text": "題目問的是每日滯納金，不是罰鍰本身的金額。依第59期考查的信託業法規定，限期繳納而逾期未繳，自逾期之日起每日加收百分之一。這是這部法律的特別規定，不應套用到所有罰鍰。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=58",
    "sourceLabel": "信託業法第58條"
  },
  "ex-trust-59-law-35": {
    "text": "信託業財務或業務已嚴重惡化，主管機關可命它把信託契約及財產一併交給主管機關指定的另一家信託業。重點是維持原信託的管理，不是逕行提前終止，也不是由原業者或公會挑接手人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=43",
    "sourceLabel": "信託業法第43條"
  },
  "ex-trust-59-law-36": {
    "text": "更換總經理屬須申報的人事變動。從事實發生的次日起算，兩個「營業日」內申報；不是發生當天起算，也不是固定兩個日曆日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=41",
    "sourceLabel": "信託業法第41條"
  },
  "ex-trust-59-law-37": {
    "text": "負責人資格是由主管機關訂定的規範，不是由同業公會自訂。信託業法也明定本法主管機關為金融監督管理委員會；中央銀行的外匯權限不能搬來當作人員資格權限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=6",
    "sourceLabel": "信託業法第6條"
  },
  "ex-trust-59-law-38": {
    "text": "六個月是從核發營業執照後起算，不是送出申請或拿到設立許可時就起算。沒有正當理由獲准展延，滿六個月還沒開業，主管機關應廢止設立許可。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=18",
    "sourceLabel": "信託業設立標準第18條"
  },
  "ex-trust-59-law-39": {
    "text": "委託人未指定運用範圍時，信託業仍只能在法定範圍運用，包括銀行存款、金融債券和短期票券等。受益憑證並非列舉的基本範圍；其他業務要另經主管機關核准。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=32",
    "sourceLabel": "信託業法第32條"
  },
  "ex-trust-59-law-41": {
    "text": "訂出信託業會計處理原則後，應由信託業同業公會報請主管機關核定。題目只把報送者偷偷換成銀行公會；即使有銀行兼營信託，這項法定分工仍不變。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=37",
    "sourceLabel": "信託業法第37條"
  },
  "ex-trust-59-law-42": {
    "text": "信託業須每半個營業年度編製營業報告及財務報告，並依法公告資產負債表；題目把週期改成每年一次，所以錯。對客戶通知及定期提供管理報告另外有其規定，不等同對外公告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=39",
    "sourceLabel": "信託業法第39條"
  },
  "ex-trust-59-law-44": {
    "text": "如果對委託人或受益人虛偽、詐欺或誤導，觸犯第23條的禁止規定，第49條對行為負責人的刑度是一年以上七年以下，或科或併科新臺幣一千萬元以下罰金。不要把其他違規的刑度套用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=49",
    "sourceLabel": "信託業法第49條"
  },
  "ex-trust-59-law-45": {
    "text": "設立、撤銷或更換受託人時的某些移轉，只是改由誰持有或管理，依法不課土地增值稅。受託人把原本信託土地轉成自己的土地則不同，這項轉換是法律明定的課稅情形。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340096&flno=31-1",
    "sourceLabel": "土地稅法第31-1條"
  },
  "ex-trust-59-law-46": {
    "text": "「導管」可理解成信託只是讓收益流向真正享有它的人。一般情況下，受託人負責計算，所得由受益人納入申報，不因受託人手中持有財產就把他當最終收益人；不特定受益人另有特例。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-59-law-47": {
    "text": "題目要找的是計算漲價時的起算基準。遺囑信託於成立時就以土地為信託財產，符合後續應課稅的情形時，認定遺囑人死亡日當期的公告土地現值，不選立遺囑或受益人收到土地的時間。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340096&flno=31-1",
    "sourceLabel": "土地稅法第31-1條"
  },
  "ex-trust-59-law-48": {
    "text": "法律對經核准的共同信託基金、證券投資信託基金等，採實際分配時課稅。集合管理運用帳戶不是該項基金例外，應回到一般信託在所得發生年度計算的規則，不能以資金是否合在一起判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-59-law-49": {
    "text": "這題問信託財產自己產生的收入，例如利息，不是成立信託時受益人取得的權利價值。受益人不特定時，由受託人於所得發生年度按百分之二十申報；涉及房地合一等另有特別規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340028&flno=8",
    "sourceLabel": "各類所得扣繳率標準第8條"
  },
  "ex-trust-59-law-50": {
    "text": "甲剛將房屋交給受託人時，是設立信託的移轉，依法不課契稅；期滿卻把房屋交給不同於委託人的乙，不能用自益信託期滿的例外。屆時應由取得房屋的乙依法申報繳納，不是由甲代繳。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340105&flno=14-1",
    "sourceLabel": "契稅條例第14-1條"
  }
});

// Sourced individual explanations, third published collection: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-5": {
    "text": "自行查核是業務等單位自己檢查，但主管須挑非原經辦人員，避免自己查自己。內部稽核單位可以查這個制度有沒有落實，不能因此被認成替每一單位執行自行查核的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-45-1-6": {
    "text": "如果外聘會計師已被發現不能勝任，主管機關可要求銀行換人重做這一份查核。只等下一年度換人會放任當期報告失去可信度；法條也不是說改由主管機關自己聘會計師。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=45",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第45條（115年修正條號）"
  },
  "ex-control-45-1-9": {
    "text": "對內部稽核單位自身的人事，先由最了解稽核工作與人選的總稽核簽報，再由董（理）事長核定。決定人選的報請人和核定人不是同一層級，也不能把營運部門的總經理直接代入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第27條（115年修正條號）"
  },
  "ex-control-45-2-4": {
    "text": "內部稽核查到營業單位有重大缺失，可以指出失職人員並提出懲處建議；提出建議不代表由稽核單位自行作出處分。法務和資訊單位的職能與這項稽核權限不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=31",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第31條（115年修正條號）"
  },
  "ex-control-45-2-5": {
    "text": "題目點名各營業、財務保管和資訊單位，考的是一般性自查的起碼頻率：半年一次。每月一次是原則上的專案自行查核，不能只看到「自行查核」就選每月。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-45-2-8": {
    "text": "不是有任何外部或獨立查核就能免做專案自查。其他幾個選項都屬規定可免辦的情形；只有內稽單位當月來做「專案」查核，不能取代作為免辦條件的「一般」業務查核。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-45-2-33": {
    "text": "轉銷涉及把一筆債權的損失從帳上處理掉，不是總經理可以自行核准的日常經辦作業。原則由董（理）事會決議，再通知監察人等監督機關；通知對象不等於決議層級。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=12",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第12條"
  },
  "ex-control-46-1-9": {
    "text": "列入立即通報的是銀行資產不足抵負債，或財務已明顯惡化這類嚴重情況。沒按某個頻率辦稽核也可能有缺失，但不能單憑該敘述，就套用會計師這一條的即時通報責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=46",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第46條（115年修正條號）"
  },
  "ex-control-46-1-10": {
    "text": "內稽可協助管理階層改善，但制度要求它向董事會及監察人等治理機關報告，才能獨立檢查經營團隊。把「與管理階層互動」誤當成這條規定的定期報告對象，就會選錯。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第27條（115年修正條號）"
  },
  "ex-control-46-1-11": {
    "text": "單位主管要另外指定人員檢查原經辦人做的事，重點是把執行和檢查分開。法遵專責單位可督導程序，內稽可複核；兩者不是這道題所問的指定人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-46-1-12": {
    "text": "這筆呆帳轉銷時已有準備可用，先把準備沖掉，再看差額。差額可以列入本年度損失，而不是等明年增提後再認列；題目考的是不足那一段如何入帳。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=13",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第13條"
  },
  "ex-control-46-1-35": {
    "text": "向金融業者提出申訴後，業者從收到申訴起有三十日處理並回覆。題目還沒走到評議，所以不是收到回覆或業者逾期不處理後、消費者另行申請評議的六十日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=13",
    "sourceLabel": "金融消費者保護法第13條"
  },
  "ex-control-46-2-2": {
    "text": "內控是銀行原本就要建立的流程和責任分工，內稽則是其中一環，用來查這些安排有沒有落實。稽核結果可以協助日後檢討和改進，但不能反過來說內部稽核就是整套內控制度的依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=26",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第26條（115年修正條號）"
  },
  "ex-control-46-2-4": {
    "text": "做完法令遵循自行評估的那個月，可以省一次專案自行查核。選項裡的專案金融檢查不是同一件事，不能把它當成條文所說的一般業務檢查。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-46-2-5": {
    "text": "查核範圍寫成一般，最低是每半年一次；名稱改成專案時，原則上才是每月。辦理者即使同樣是營業、財務等單位，也不能混用兩組頻率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-46-2-6": {
    "text": "題目問銀行的內稽部門多久回報董事會及監察人，不是在問分行多久自行檢查。規定至少半年一次；若只做每年一次報告，就沒有達到這題的最低頻率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第27條（115年修正條號）"
  },
  "ex-control-46-2-72": {
    "text": "拍賣幾次都沒人買，還要再看銀行有沒有承受那項財產。法條列的情形包括無人應買且銀行也無承受實益；題目說銀行已承受，不能只憑「多次流標」這一點就按該款轉銷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=11",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第11條"
  },
  "ex-control-47-1-6": {
    "text": "這一題找不屬於「會計師須立即通報」清單的項目。法遵制度遲未建立仍是問題，但不能直接等同財務嚴重惡化、重大帳冊缺漏或已出現重大淨資產減損風險這三種即報情形。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=46",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第46條（115年修正條號）"
  },
  "ex-control-47-1-8": {
    "text": "監理機關發現該會計師不勝任，可要求銀行改委託合適會計師，把本次專案審查重做。不是只換明年的查核人選，也不必把重作查核和專業懲戒混成同一程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=45",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第45條（115年修正條號）"
  },
  "ex-control-47-1-9": {
    "text": "找規定錯在哪個單位：財務單位的一般自行查核至少每半年一次，寫「每年一次」太少。資訊與營業單位的專案查核原則為每月一次，所以兩個每月的選項不能因為頻率看起來較密就排除。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-47-2-7": {
    "text": "只挑特定業務、財務或電子資料項目查，這裡是專案自行查核，不是半年的一般自行查核。除有法定免辦等情形，最低是每月一次。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-47-2-68": {
    "text": "第三類的名稱是可望收回，不是完全收不回。以同類債權餘額乘的最低比例是10%；2%是第二類、50%是第四類，不是把逾期多久直接換成同樣數字的比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=5",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第5條"
  },
  "ex-control-48-1-6": {
    "text": "不只查核結論要留，能說明怎麼得到結論的工作底稿也要留。至少五年是讓後面覆查的人還能比對原始證據，不是做完年度稽核後一年就可以清掉。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=35",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第35條（115年修正條號）"
  },
  "ex-control-48-1-8": {
    "text": "題目問總稽核解聘或調職要「先」向誰報核。這是重要獨立職務的異動，主管機關核准是事前要求，不是改完才備查；銀行公會也不是核准者。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第27條（115年修正條號）"
  },
  "ex-control-48-1-9": {
    "text": "法令遵循單位規劃各單位怎麼遵守規定，屬於總經理下的管理機制。隸屬董事會並獨立檢查制度的，是內部稽核；兩者都和控制有關，但不能把兩條報告線互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=16",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第16條（115年修正條號）"
  },
  "ex-control-48-1-37": {
    "text": "仍在同一營業單位內，但應請不是原本經手這筆作業的人來查，才能看出經辦人容易漏掉的問題。叫會計師或稽核人員去做，會把自行查核誤成外部審查或內部稽核。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-48-2-1": {
    "text": "直接要求銀行建立內控與稽核制度的是銀行法。相關實施辦法是把法律要求落成細節；審計準則或公司治理守則雖也涉及控制，不是這題所問的法律依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=45-1",
    "sourceLabel": "銀行法第45-1條"
  },
  "ex-control-48-2-4": {
    "text": "重大缺失和弊端不能只讓發生問題的單位自行處理。內部稽核單位可以在獨立查核後提懲處建議，並在報告中把失職的責任說清楚；這和最後由誰依法核定懲處不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=31",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第31條（115年修正條號）"
  },
  "ex-control-48-2-5": {
    "text": "選項是依「一般自行查核」比較，不是用問題嚴重程度猜頻率。營業、財務保管與資訊單位依這項規定至少每半年一次，題目中的每月屬原則上的專案頻率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第14條（115年修正條號）"
  },
  "ex-control-48-2-6": {
    "text": "本題換成銀行內稽單位查國內營業、財務、資產保管和資訊單位，也就不是這些單位自己查。每年至少各一次一般與專案查核；不能把兩次都當同一種，或套用國外營業單位的最低要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=32",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第32條（115年修正條號）"
  },
  "ex-control-48-2-47": {
    "text": "法定的年度財產目錄和收支計算表，實際應交給委託人及受益人兩方。這一組選項只列到其中的委託人，故應選它；並非法律只要求交委託人、受益人不用收。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=31",
    "sourceLabel": "信託法第31條"
  },
  "ex-control-48-2-67": {
    "text": "最低付款金額已逾原繳款期限超過三個月至六個月時，銀行要對全部墊款先提列50%的備抵。不是只針對沒繳的最低款部分；逾期尚在一至三個月才用2%的級距。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=32",
    "sourceLabel": "信用卡業務機構管理辦法第32條"
  },
  "ex-control-49-1-6": {
    "text": "稽核報告讓人看到結果，工作底稿讓人重看抽查項目和證據，兩種資料都不得只留一兩年。這題問最低留存期間，依法是五年，不是銀行不能基於其他理由留得更久。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=35",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第35條（115年修正條號）"
  },
  "ex-control-49-1-7": {
    "text": "內部稽核要檢查營運過程，也可能查到管理階層的缺失，因此組織上隸屬董（理）事會，而不是負責日常營運的總經理。會向監察人報告，也不代表內稽單位改隸監察人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第27條（115年修正條號）"
  },
  "ex-control-49-1-8": {
    "text": "法遵單位訂出如何評估，再督導各單位按設計自評。題目問的是法遵自行評估，至少半年一次；每月常見於營業等單位的專案自行查核，不是這個制度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=17",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第17條（115年修正條號）"
  },
  "ex-control-49-1-9": {
    "text": "先抓起算點：不是這一年度結束，也不是主管看到報告那天，而是該次查核結束日。除非主管機關另有規定，從那天起算兩個月內要報主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=36",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第36條（115年修正條號）"
  },
  "ex-control-49-1-11": {
    "text": "曾真正辦理內部稽核滿一年的經理和靠其他資格路徑首次就任的經理，要求不同。後者必須參與至少四次的查核實習，實際做過不同查核項目，不能用一次觀摩抵掉全部實習。115年修正條文也明列實習可於就任前或就任後半年內辦理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=41",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第41條（115年修正條號）"
  },
  "ex-control-49-1-21": {
    "text": "兩件事不要混：下一年度計畫要於當年度終了前送出；執行結果要等當年度結束後才能統整，並於終了後兩個月內備查。題目問後面那項，不是內控制度聲明書的期限。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001282",
    "sourceLabel": "金管會：信用卡業務機構內部控制及稽核制度應注意事項"
  },
  "ex-control-49-1-35": {
    "text": "這裡的主詞是金融服務業者。從收受消費者申訴起，業者應在三十日內處理並回覆；消費者如果不接受結果，才另外進入申請評議的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=13",
    "sourceLabel": "金融消費者保護法第13條"
  },
  "ex-control-49-2-1": {
    "text": "風控單位要能挑戰業務部門所承擔的風險，若反由被督導的業務部門管它，就可能無法獨立指出問題。規定採總經理之下的風險管理專責單位，而不是為了溝通方便把它附在前線業務部門。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=21",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第21條（115年修正條號）"
  },
  "ex-control-49-2-67": {
    "text": "這題是現金卡，不是信用卡。依題目沿用的舊規，過了原應繳日六個月後，再有三個月完成呆帳轉銷；六個月不是轉銷可再等的期間。新版第22點仍採三個月，但轉銷標的改以「債權餘額」表述。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000058132",
    "sourceLabel": "銀行局：現金卡業務應注意事項舊第27點（修正對照表）"
  },
  "ex-control-49-2-71": {
    "text": "擔保品多次拍賣沒人買，本身不足以直接套用這款轉銷理由：還要銀行也無承受實益。題目反而說銀行已承受財產，和該款條件不同；債務人逃匿、不敷執行成本等情形另有條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=11",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第11條"
  }
});

// Sourced individual explanations, third published collection: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-46-1-13": {
    "text": "背書沒寫日期，法律先推定是在到期前作成，不是到期後。這個區別有實際後果：若確實是到期日後才背書，就只有一般債權轉讓的效力。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=41",
    "sourceLabel": "票據法第41條"
  },
  "ex-credit-46-1-14": {
    "text": "支票晚提示，失去的是向發票人以外前手追索的票據權利。發票人並不因這一次遲延就免責，但仍要另查對發票人的時效等要件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=132",
    "sourceLabel": "票據法第132條"
  },
  "ex-credit-46-1-15": {
    "text": "發票人在記名支票上寫明禁止背書轉讓，可避免受款人再以背書讓第三人取得票據權利而改變其抗辯處境。畫平行線管的是付款方式，保付管的是誰承諾付款，都不能達到這個目的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=30",
    "sourceLabel": "票據法第30條"
  },
  "ex-credit-46-1-16": {
    "text": "提示期限要看的是發票地與付款地是否同一省（市）區，不是同一縣。宜蘭與澎湖都屬臺灣省，雖然跨縣又隔海，依第 130 條第一款仍是發票日後七日內。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=130",
    "sourceLabel": "票據法第130條"
  },
  "ex-credit-46-1-39": {
    "text": "12 月 31 日是彙整上一年資料的截止點，不是要等到年底才公開。達揭露門檻的資料應在次年 4 月 30 日前揭露；公開欄位和會計師查核仍各有規定。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE217127",
    "sourceLabel": "金管會銀行轉銷呆帳揭露規定"
  },
  "ex-credit-46-1-40": {
    "text": "原本是中長期借款，但剩餘期限已沒有，或剩餘期限加倍後仍不到五年，才用延到五年的特別安排；這時原則上每年要還至少一成的本息。一般中長期案件的三成規定是另一個條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-46-1-42": {
    "text": "從清償期看，催收滿足逾二年仍收不回的條件時，應先扣除估計收得回的部分，再轉銷呆帳。這只是轉銷事由之一，主管機關或金融檢查機關要求轉銷時，不能等到兩年。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估等處理辦法第11、12條"
  },
  "ex-credit-46-1-43": {
    "text": "無擔保部分逾十二個月已屬「收回無望」，不是第四類的「收回困難」。題目另一項雖同樣寫超過十二個月，但有足額擔保，仍可能列在「可望收回」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=4",
    "sourceLabel": "銀行資產評估等處理辦法第4條"
  },
  "ex-credit-46-2-73": {
    "text": "本票裁定是法律給執票人的簡便執行程序，第 123 條只讓執票人對本票發票人聲請。乙和丙可能另外負票據責任，但不能因此當作同一個本票裁定的相對人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=123",
    "sourceLabel": "票據法第123條"
  },
  "ex-credit-46-2-78": {
    "text": "對本票發票人追索時，可依票據法先向法院聲請裁定，再據以聲請強制執行。背書人或保證人就算也可能應負清償責任，也不是這個特別程序的對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=123",
    "sourceLabel": "票據法第123條"
  },
  "ex-credit-46-2-79": {
    "text": "承兌人是匯票的主要付款義務人，對他的票據權利從到期日開始計算，通常是三年。提示日或拒絕證書日是其他票據或追索規則可能用到的起點，不適用這一問。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-47-1-13": {
    "text": "法律沒有規定的記載，不會因為寫上去就成為票據權利或義務；被排除的是這項記載的票據效力。只要其他必要要件具備，並不因此把整張票據變成無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=12",
    "sourceLabel": "票據法第12條"
  },
  "ex-credit-47-1-14": {
    "text": "拿掉被塗銷的字樣後，前後背書仍能接起來，就當那一筆沒記載。若塗銷反而會使權利移轉的順序斷掉，判斷背書連續時才視同未塗銷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=37",
    "sourceLabel": "票據法第37條"
  },
  "ex-credit-47-1-15": {
    "text": "付款銀行簽名承諾保付，就從原本替發票人付款的角色，成為直接負付款義務的一方。這與匯票承兌人的地位相當，而不是等主債務人不付才負責的背書人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=138",
    "sourceLabel": "票據法第138條"
  },
  "ex-credit-47-1-16": {
    "text": "甲是發票人，乙是背書人。逾期提示後，銀行不能再向乙追索；甲仍是可以追索的對象，但還要符合對發票人的時效等條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=132",
    "sourceLabel": "票據法第132條"
  },
  "ex-credit-47-1-39": {
    "text": "從第二類到第五類，資產的收回可能性逐步降低，最低提列比率依序是 2%、10%、50%、100%。常見錯點是把第四類寫成兩成或三成；題目並未要把第一類也算進序列。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=5",
    "sourceLabel": "銀行資產評估等處理辦法第5條"
  },
  "ex-credit-47-1-40": {
    "text": "其他債權人去執行擔保品，不等於這家銀行已主張貸款提前到期。要先看銀行有沒有依契約通知提前到期，再判斷是否已逾清償期三個月或已有法定訴追、處分等情形。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE220686",
    "sourceLabel": "金管會逾期放款與清償期起算函"
  },
  "ex-credit-47-1-41": {
    "text": "協議簽了不等於可免列報。原先是短期放款的方案，原則上每年償還至少 10% 本息，期限最多五年；履約時間與利率仍要另外符合規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-47-1-42": {
    "text": "先把原剩餘年限加倍，再拿結果與三十年比較，以較短者為一般上限。同一條還要求在原剩餘年限內至少償還積欠本息三成，不能把最低還款比例誤讀成二成。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-47-2-72": {
    "text": "這題對象是支票發票人，不是背書人。對發票人的票據權利從發票日起算一年；晚一點拿去提示，不會把起算日移到提示日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-47-2-79": {
    "text": "先看有沒有擔保，再用逾期長短分類。無擔保部分超過六個月至十二個月，是第四類「收回困難」，所需最低提列為債權餘額的 50%，不是第三類的 10%。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估等處理辦法第4、5條"
  },
  "ex-credit-48-1-7": {
    "text": "概括委任能處理一般事務，但租不動產逾兩年會讓委任人長期受契約拘束，法律要求另外明確授權。關鍵是「超過」兩年；兩年整不因這一款而必須特別授權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=534",
    "sourceLabel": "民法第534條"
  },
  "ex-credit-48-1-8": {
    "text": "抵押權附在不動產上，不會隨所有權移轉消失。受讓人取得的是帶有抵押權的所有權，抵押權人仍可依法就標的物受償。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=867",
    "sourceLabel": "民法第867條"
  },
  "ex-credit-48-1-9": {
    "text": "賣的是蓋在租用基地上的房屋，不是基地本身。因為房屋得繼續使用該基地，法律讓土地租賃契約對房屋受讓人繼續存在，不要求受讓人先與地主另簽約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=425-1",
    "sourceLabel": "民法第425-1條"
  },
  "ex-credit-48-1-10": {
    "text": "先確認這筆債務本來就應付利息，再看有沒有約定利率或其他法律規定。兩者都沒有才用法定年息 5%；這不是約定利率的上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=203",
    "sourceLabel": "民法第203條"
  },
  "ex-credit-48-1-13": {
    "text": "支票發票人的時效是從票面發票日算一年，實際何時提示不是這一項的起點。三年則常用於對匯票承兌人或本票發票人的權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-48-1-14": {
    "text": "四天從拒絕證書作成後算，動作是把被拒絕的事由通知票據上的債務人。它不是提示付款的期限，也不是訴訟或追索權的時效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=89",
    "sourceLabel": "票據法第89條"
  },
  "ex-credit-48-1-15": {
    "text": "票據權利因時效或手續欠缺消失後，還可能另請求返還利益；對象是發票人或承兌人。可請求的上限是該人實際受益，不是票面金額一律全額返還。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-48-1-16": {
    "text": "看到「發票人自己付」就先分出本票；匯票是發票人請另一個付款人付，支票則向付款金融業者提示。三者不只名字不同，付款義務的安排也不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=120",
    "sourceLabel": "票據法第120條"
  },
  "ex-credit-48-1-39": {
    "text": "協議分期後要至少依條件履行六個月，不能簽約就停止列報。另外還要符合分期條件，並確認協議利率不低於原利率或銀行新承作同類風險放款的利率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-48-1-40": {
    "text": "積欠本金或利息超過清償期三個月是通常門檻；若已向主、從債務人訴追或處分擔保品，就不必等超過三個月。六個月常出現在轉入催收款或協議履行條件，不是這題的通常門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-48-1-42": {
    "text": "銀行可以按授權額度由有權者核准和解，但後續要向常務董（理）事會備查。先核准和事後備查是兩個動作，不能把批准和解的人當成備查對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=9",
    "sourceLabel": "銀行資產評估等處理辦法第9條"
  },
  "ex-credit-48-1-43": {
    "text": "公開項目是借戶名稱、按規定遮蔽後四碼的證號或統編、以及轉銷金額。這是揭露特定呆帳，不是公布借款人和哪些銀行往來。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE217127",
    "sourceLabel": "金管會銀行轉銷呆帳揭露規定"
  },
  "ex-credit-48-2-11": {
    "text": "要看追索的人是執票人還是背書人。支票背書人向自己的前手追索只有兩個月，不是三個月；匯票和本票的相應背書人期限則是六個月。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-48-2-13": {
    "text": "這是沒有約定期間、會繼續發生債務的保證；保證人可以通知債權人終止。通知到達後才新發生的債務不再保證，先前已發生的債務不因通知直接免除。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=754",
    "sourceLabel": "民法第754條"
  },
  "ex-credit-48-2-73": {
    "text": "題目考通常的時間判斷：本金或利息超過清償期三個月。如銀行已啟動法定訴追或處分擔保品，即使未逾三個月也可能列為逾期放款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  },
  "ex-credit-48-2-75": {
    "text": "支票執票人對前手是四個月，不是向發票人請求的一年。起算通常要看拒絕證書；免作成拒絕證書時，從提示日起算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-48-2-76": {
    "text": "原十年已經繳了五年，剩下五年；協議分期的一般上限是原剩餘年限的兩倍，也不得超過三十年。因此這題的上限是十年，不是把原十年再乘二。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條"
  }
});

// Sourced individual explanations, fourth published collection: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-60-law-1": {
    "text": "宣言信託的特殊之處是法人自己交付財產、也自己擔任受託人。這種方式是為了增進公共利益，仍須符合許可等規定；即使公司想妥善管理財產或增加資本，也不能僅憑這些目的成立題目所問的宣言信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=71",
    "sourceLabel": "信託法第71條"
  },
  "ex-trust-60-law-2": {
    "text": "禁止強制執行是原則，不是任何情況都不能執行。像是信託成立以前就存在於該財產上的權利，或者處理信託事務所生的權利，仍有法定例外。不要把「不是受託人個人遺產」推成「所有債權都不能追」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=12",
    "sourceLabel": "信託法第12條"
  },
  "ex-trust-60-law-3": {
    "text": "只把財產登記在別人名下，不足以成立信託。還要由受託人依信託目的管理或處分；對方既沒有被賦予這些權限，不能單憑名義與實際出資人不同，就說有信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-60-law-5": {
    "text": "原信託已消滅，但財產還在交接，法律暫時視為信託繼續。這一段延續由法律直接規定，才叫「法定」；不表示當事人此時另簽了一份契約，也不是再立一份遺囑。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=66",
    "sourceLabel": "信託法第66條"
  },
  "ex-trust-60-law-6": {
    "text": "做為標的的是可交付管理的財產權，例如建物權利、向別人請款的債權或著作財產權。題目說的「純債務」是自己負有給付義務，不是享有財產權；切勿把債權與債務當成同一件事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-60-law-7": {
    "text": "受益比例先看信託約定；題目沒有約定可依，而且沒有其他分配依據時，依民法關於權利共有的規則，比例不明推定相等，也就是按受益人數分配。不是交給受託人自行決定。",
    "source": "https://mojlaw.moj.gov.tw/LawContentExShow.aspx?etype=etype5&id=FE238281&type=E",
    "sourceLabel": "法務部法律字第0999039141號函"
  },
  "ex-trust-60-law-9": {
    "text": "親自處理信託事務原則上是受託人的責任，而非委託人的責任。委託人的基本角色是交付財產；報酬或任意終止的賠償，則依是否有相應約定及法定條件處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=25",
    "sourceLabel": "信託法第25條"
  },
  "ex-trust-60-law-10": {
    "text": "拋棄信託利益，是享有該利益的人才能做的事。受託人通常負責管理，並不因能請求自己的工作報酬或管理費用補償，就同時有受益人的地位。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=34",
    "sourceLabel": "信託法第34條"
  },
  "ex-trust-60-law-11": {
    "text": "從受益人知道撤銷原因算起，一年內不行使即消滅；從處分本身算起，也有十年的外限。題幹問的是「知道」之後多久，所以十年雖然出現在同一條，也不是這題的答案。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=19",
    "sourceLabel": "信託法第19條"
  },
  "ex-trust-60-law-12": {
    "text": "受託人原則上不得享有信託利益，唯一符合這一條明文例外的選項，是他與他人同為受益人。信託業的身分、主管機關或監察人同意，都不是這條的替代條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=34",
    "sourceLabel": "信託法第34條"
  },
  "ex-trust-60-law-13": {
    "text": "公益信託的受託人要有正當理由，並經辦理該公益事項的主管機關許可，才可以辭任。不要直接套用一般私益信託由委託人及受益人同意，或因不得已聲請法院許可的規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=74",
    "sourceLabel": "信託法第74條"
  },
  "ex-trust-60-law-14": {
    "text": "題目是受託人妨礙法院依法進行的信託檢查，法定罰鍰為新臺幣一萬元以上、十萬元以下。不要把起點改成兩萬，也不要把其他違規的罰鍰上限套進來。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=61",
    "sourceLabel": "信託法第61條"
  },
  "ex-trust-60-law-15": {
    "text": "公益信託消滅而未約定財產歸誰時，主管機關可以為類似公益目的使信託延續，或把財產交給目的相近的公益法人或公益信託。不是隨意挑一間公司或自然人接收。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=79",
    "sourceLabel": "信託法第79條"
  },
  "ex-trust-60-law-16": {
    "text": "信託目的不能實現是消滅事由，因為這時信託本身已無法達成任務。人的死亡則不同：委託人或受託人死亡原則上不使信託消滅，監察人死亡也不是這條列的事由。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=62",
    "sourceLabel": "信託法第62條"
  },
  "ex-trust-60-law-17": {
    "text": "公益信託結束，先由受託人整理結算書、報告書，取得信託監察人承認，再向目的事業主管機關申報。監察人負責先看帳與報告；主管機關是申報對象，不能把兩步互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=81",
    "sourceLabel": "信託法第81條"
  },
  "ex-trust-60-law-18": {
    "text": "公益信託辭任要有正當理由並取得目的事業主管機關許可。選項把私益信託較常見的約定及當事人同意途徑套給公益信託，因此錯；監督機關不同，程序也跟著不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=74",
    "sourceLabel": "信託法第74條"
  },
  "ex-trust-60-law-19": {
    "text": "辨別契約信託和遺囑信託，要看信託由哪個法律行為直接設立，而不是何時起效。生前和銀行簽的仍是契約；遺囑只請執行人日後另行交付信託，也不同於遺囑本身已指定受託人並設立信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=2",
    "sourceLabel": "信託法第2條"
  },
  "ex-trust-60-law-20": {
    "text": "題目區分耕地的所有權與耕地產出的利益。把法律限制取得的耕地所有權利益透過信託給不得取得的私法人，是本題的無效情形；僅將耕地孳息給付，不等同取得耕地所有權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=5",
    "sourceLabel": "信託法第5條"
  },
  "ex-trust-60-law-21": {
    "text": "專營信託業的公司組織須是股份有限公司，不是只要有法人資格就可以。條文但書另外排除經主管機關許可兼營信託的機構，不能反過來拿兼營者的組織作為專營通例。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=10",
    "sourceLabel": "信託業法第10條"
  },
  "ex-trust-60-law-22": {
    "text": "特定金錢信託是把錢交給受託人依約管理，屬金錢信託。吸收存款和授信放款是另一套銀行業務，自營買賣證券也不同於替受益人按信託目的管理財產。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-60-law-23": {
    "text": "經許可兼營的銀行在辦理信託業務時，屬信託業法所稱的信託業，辦這項業務先看其專門規範。不是說銀行完全不適用銀行法，而是不能只因機構名稱是銀行，就優先套一般銀行業務規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=3",
    "sourceLabel": "信託業法第3條"
  },
  "ex-trust-60-law-24": {
    "text": "開發土地的信託原則上也不能用信託財產借錢；例外須沿契約約定，並由全體受益人同意或依法由受益人會議決議。選項中符合的是全體受益人，不是監察人或法院。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=26",
    "sourceLabel": "信託業法第26條"
  },
  "ex-trust-60-law-25": {
    "text": "有運用決定權時，信託業不能以受託客戶的財產買自己或利害關係人「承銷」的股票。別把承銷和「經紀」混在一起：銀行業務部門經紀的證券，另依第27條辨別能否交易。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=25",
    "sourceLabel": "信託業法第25條"
  },
  "ex-trust-60-law-26": {
    "text": "判斷持股要看方向與比率。信託業持股超過百分之五的企業才落入題目的這一款，持股百分之三不夠；而百分之十的大股東、負責人、有運用決定權者則另在列舉範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=7",
    "sourceLabel": "信託業法第7條"
  },
  "ex-trust-60-law-27": {
    "text": "前三項是按受託財產種類分類的信託本業；投資、財務管理或不動產開發的顧問服務不是把該財產直接交付信託，因此列為附屬業務。讀題先看問的是信託本身還是附帶服務。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=17",
    "sourceLabel": "信託業法第17條"
  },
  "ex-trust-60-law-29": {
    "text": "共同信託基金向不特定多數人募集的是資金，再依約投資，所以按原始交付財產分類屬金錢信託。即使它投資證券，或者對外發行受益證券，也不會改成有價證券信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=8",
    "sourceLabel": "信託業法第8條"
  },
  "ex-trust-60-law-30": {
    "text": "銀行或信託業辦公點開始做信託業務，不是開張後補報就好。總機構須完成設立並取得營業執照；增設分支機構則依規定申請許可和營業執照，兩者都有事前程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=13",
    "sourceLabel": "信託業法第13條"
  },
  "ex-trust-60-law-31": {
    "text": "這題的自用不動產購置總額上限是信託業淨值全額，也就是百分之百。百分之三十或百分之五是同條另列的部分有價證券投資限額，不能搬來算自用不動產。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=40",
    "sourceLabel": "信託業法第40條"
  },
  "ex-trust-60-law-33": {
    "text": "一般是主張受害的一方先提出損害成立的證據，例如實際損失，而不是由受託人替原告證明受害。這是舉證分配，不代表業者就免除賠償；法規特別規定或依一般規則顯失公平時，仍可能例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=277",
    "sourceLabel": "民事訴訟法第277條"
  },
  "ex-trust-60-law-34": {
    "text": "信託業承諾擔保本金或最低收益率，違反第31條；法定直接後果是主管機關得依法裁處罰鍰，屬行政處罰。不能把「受主管機關處罰」誤解成一定構成刑事犯罪。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=54",
    "sourceLabel": "信託業法第54條"
  },
  "ex-trust-60-law-35": {
    "text": "信託業可以自行全權決定投資標的，並運用於法定有價證券或期貨時，符合一定條件要另申請兼營證券投資顧問業務。不要只見到「信託投資」四字，就選證券投資信託業務。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=18",
    "sourceLabel": "信託業法第18條"
  },
  "ex-trust-60-law-36": {
    "text": "信託公司不是領照後就能自由增加信託業務種類。經營哪些種類及後續變更都要報主管機關核定；同業公會不是作核定決定的機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=18",
    "sourceLabel": "信託業法第18條"
  },
  "ex-trust-60-law-37": {
    "text": "分類的起點是委託人一開始交付的財產。例如交付的是公司債，就屬有價證券信託；以後出售換成現金，不會因最後交給受益人的是現金而改變原分類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=5",
    "sourceLabel": "信託業法施行細則第5條"
  },
  "ex-trust-60-law-38": {
    "text": "虧損超過資本三分之一時，法規的順序是先報主管機關並限期補足資本。限期過後仍未補足，才進一步接管或勒令停業；題幹的「首先」是分辨先後的線索。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=64",
    "sourceLabel": "銀行法第64條"
  },
  "ex-trust-60-law-39": {
    "text": "股票或公司債作為信託財產，須讓發行公司知道信託關係。依信託業法，信託業依規定表彰為信託財產並辦信託過戶登記，也視為已通知發行公司；不是通知主管機關就能替代。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20",
    "sourceLabel": "信託業法第20條"
  },
  "ex-trust-60-law-41": {
    "text": "信託業受託管理政黨或政治團體財產，公告期限從每屆營業年度終了起算四個月。公告內容包括委託人及信託財產資料；不要和一般信託業半年財務公告的週期混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310030&flno=4",
    "sourceLabel": "信託業辦理政黨政治團體財產信託公告辦法第4條"
  },
  "ex-trust-60-law-42": {
    "text": "先確認契約及法律允許受益權轉讓。適用這條一般限制時，接手的人須為專業投資人，並有分割金額、總人數及先經信託業同意等限制。題目錯在把專業投資人條件取消，不是說任何情況都能轉讓。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380204&flno=19",
    "sourceLabel": "信託業營運範圍受益權轉讓限制風險揭露及行銷訂約管理辦法第19條"
  },
  "ex-trust-60-law-43": {
    "text": "共同遵循的會計處理原則，由信託業同業公會報主管機關核定。信託業務可能由銀行兼營，但這項分工沒有變成銀行公會；也不是各信託業自行核定自己的原則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=37",
    "sourceLabel": "信託業法第37條"
  },
  "ex-trust-60-law-45": {
    "text": "共同信託基金發行受益證券時應採記名式，也就是表彰特定受益人。最低收益率不能由業者保證；管理辦法是主管機關洽商中央銀行後訂定，不是中央銀行單獨訂。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=30",
    "sourceLabel": "信託業法第30條"
  },
  "ex-trust-60-law-46": {
    "text": "受益人在信託期間死亡，尚未領到的信託利益權利仍有財產價值，依法應計入課稅。此處不是再把已領取的部分當作「未領受信託利益」重算；已領取後留下的財產，另按一般遺產規則判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=3-2",
    "sourceLabel": "遺產及贈與稅法第3-2條"
  },
  "ex-trust-60-law-48": {
    "text": "土地原則上和委託人在同一轄區的土地合併；要改與受益人的土地合併，必須同時符合受益人已確定並享有全部利益、委託人未保留變更受益人權利。只符合一項還不能改。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340096&flno=3-1",
    "sourceLabel": "土地稅法第3-1條"
  },
  "ex-trust-60-law-49": {
    "text": "每年固定給一筆的信託利益，不能直接把未來每年金額原數相加。贈與估價要用贈與時郵政一年期定期儲金固定利率，逐年複利折算成現值後加總；不是用臺銀放款或活存利率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=10-2",
    "sourceLabel": "遺產及贈與稅法第10-2條"
  },
  "ex-trust-60-law-50": {
    "text": "自然人委託人在信託期間加放財產，若使其他人享有的信託利益權利增加，稅法把增加部分視為贈與。課稅事件在追加時，問的是贈與稅，不必等到受益人實際領到收益或委託人死亡。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=5-1",
    "sourceLabel": "遺產及贈與稅法第5-1條"
  }
});

// Sourced individual explanations, fourth published collection: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-2": {
    "text": "銀行法說的授信，是銀行替客戶提供信用，例如先給錢的放款與透支，或替客戶負擔付款風險的保證。證券經紀只是受託撮合或執行買賣，不會因為由銀行辦理就變成授信。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5-2",
    "sourceLabel": "銀行法第5-2條"
  },
  "ex-control-45-1-3": {
    "text": "三十年是購買或建造住宅、企業用建築放款的一般上限。「沒有自用住宅、為購買自用住宅」是這條明列的例外，所以題目選不限三十年；這不表示個別銀行不能按授信條件約定期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=38",
    "sourceLabel": "銀行法第38條"
  },
  "ex-control-45-1-4": {
    "text": "題目問的是「無擔保」授信。銀行持有企業實收資本到3%就進入此款限制，不能等到5%才適用；5%屬銀行法另一條對擔保授信的適用對象門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=32",
    "sourceLabel": "銀行法第32條"
  },
  "ex-control-45-1-18": {
    "text": "發卡機構合併而重新發卡，必須先依法通知持卡人。等通知所定期限過了，持卡人沒表示異議，才「得」視為同意；不是合併當天就自動同意，也不會因為沒回覆而必然終止契約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=39",
    "sourceLabel": "信用卡業務機構管理辦法第39條"
  },
  "ex-control-45-1-20": {
    "text": "要增加持卡人可能負擔時，應留一段時間讓他看清新條件再決定是否繼續使用。六十日是變更前的通知期間，不是帳單繳款期限；只把新負擔藏在一般通知裡，也不符合顯著揭露要求。浮動指標利率調高等條文明列情形則須另看例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=41",
    "sourceLabel": "信用卡業務機構管理辦法第41條"
  },
  "ex-control-45-1-22": {
    "text": "從持卡人收到所申請的信用卡那天起算七日，不從銀行核卡日或寄卡日開始。未使用信用卡、並在期間內通知解除，發卡機構不得要求持卡人負擔費用；已使用者則不適用這項免負擔規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=43",
    "sourceLabel": "信用卡業務機構管理辦法第43條"
  },
  "ex-control-45-1-24": {
    "text": "不要只看本次新申請金額，要先確認企業總授信金額。達到三千萬元，銀行就要徵提會計師財務報表查核報告。題目問的是核驗財務資料的門檻，不是三千萬元以上銀行才可以核貸。",
    "source": "https://www.ba.org.tw/Upload/Important/1f6bec92-e6c0-4747-b896-5821d0372aab/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871040402.pdf#page=6",
    "sourceLabel": "銀行公會會員徵信準則（民國104年版，企業財報查核）"
  },
  "ex-control-45-1-25": {
    "text": "附追索權時，授信焦點仍在出售帳款的客戶，銀行提列呆帳準備看實際尚未償還的融資餘額。承購餘額反映銀行買下多少帳款，規定把它用在無追索權的類型，不可拿來替代。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=1216",
    "sourceLabel": "金管會：應收帳款承購授信與呆帳提列函令（民國98年）"
  },
  "ex-control-45-1-27": {
    "text": "先算銀行吸收存款和發售金融債券的合計，再取四分之一作題目所問的整體限額。題幹明列的政府債券和央行工具不列入這一上限；不要混用以「銀行淨值」或「核算基數」作分母的其他投資限制。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券之種類及限額規定第3點"
  },
  "ex-control-45-1-48": {
    "text": "這一題不是一般企業授信比例，而是銀行法第33條對利害關係人辦理擔保授信的特別限制。對同一法人的總餘額，以上限10%乘銀行淨值；不是乘該借款公司本身的資本。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第3條"
  },
  "ex-control-45-2-31": {
    "text": "執行名義讓法院有依據強制執行；確定判決、依法作成的和解或調解等可以列入。買賣契約雖能證明雙方約好什麼，但單憑一般買賣契約不等於有執行名義。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條"
  },
  "ex-control-45-2-36": {
    "text": "聲請假扣押裁定是先請法院決定可否保全財產；有了裁定之後，才會進入實際的執行。拍賣、變賣或強制管理都是執行手段，不能把「聲請裁定」和「依裁定執行」當成同一步。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-control-45-2-44": {
    "text": "此題問銀行投資其他事業合起來的總額，基準是銀行投資時的淨值，上限40%。不要和非金融相關事業另有的10%小上限，或單一非金融事業的5%上限混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=74",
    "sourceLabel": "銀行法第74條"
  },
  "ex-control-45-2-50": {
    "text": "共同信託基金是向不特定的人募集，並替加入基金的受益人運用資金。錯誤選項是「特定多數人」；即使人很多，只要對象被限定，仍不同於這部法所說的公開募集範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=8",
    "sourceLabel": "信託業法第8條"
  },
  "ex-control-45-2-53": {
    "text": "這是銀行沒落實內控時的行政罰上限，不是客戶可以拿到多少損害賠償，也不是每次違反都固定罰同一金額。依此題適用的第129條，最高可到五千萬元。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=129",
    "sourceLabel": "銀行法第129條"
  },
  "ex-control-45-2-59": {
    "text": "證券承銷商把所承銷的證券賣給投資人時，須代發行人提供公開說明書。這份文件用來揭露發行與投資資訊；單給公司自己用的營業計畫，不等於完成法定交付。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=79",
    "sourceLabel": "證券交易法第79條（參照第31條）"
  },
  "ex-control-46-1-1": {
    "text": "依期限分類就好，不因貸款是消費用或分幾次還就改類別。三年超過一年而沒有超過七年，所以是中期信用；超過七年才進入長期。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5",
    "sourceLabel": "銀行法第5條"
  },
  "ex-control-46-1-2": {
    "text": "銀行法把資本等級分成充足、不足、顯著不足和嚴重不足。資本再多仍屬法定的「資本充足」等級，並沒有另列「十分充足」；題目問的是法定名稱，不是形容程度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=44",
    "sourceLabel": "銀行法第44條"
  },
  "ex-control-46-1-5": {
    "text": "金融相關和非金融相關事業加總，整體上限以投資時銀行淨值的40%計。題目沒有只問非金融投資這一部分，因此不能用它自己的10%限制代替總上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=74",
    "sourceLabel": "銀行法第74條"
  },
  "ex-control-46-1-7": {
    "text": "事務所專業不等於永遠沒有利益衝突。銀行至少一年要重新評估會計師是否獨立、適任；這是檢查能否繼續聘任，不代表每年必須更換會計師。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=business%2F202210171047110.pdf&filedisplay=1111003%E9%8A%80%E8%A1%8C%E6%A5%AD%E5%85%AC%E5%8F%B8%E6%B2%BB%E7%90%86%E5%AF%A6%E5%8B%99%E5%AE%88%E5%89%87%E5%85%A8%E6%96%87.pdf&flag=doc#page=11",
    "sourceLabel": "金管會：銀行業公司治理實務守則（民國111年版）"
  },
  "ex-control-46-1-23": {
    "text": "持卡人向發卡機構預借現金，銀行是對自己的持卡人動用信用額度，所以屬於發卡。簽約特約商店或替商店收付款，服務對象主要是商店，則屬收單那一側。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-control-46-1-25": {
    "text": "即使已向企業拿到自編或報稅用的財務資料，總授信金額達三千萬元時，仍有徵提會計師財務報表查核報告的要求。三千萬元是查核文件門檻，不是這家公司每筆借款各自計算。",
    "source": "https://www.ba.org.tw/Upload/Important/1f6bec92-e6c0-4747-b896-5821d0372aab/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871040402.pdf#page=6",
    "sourceLabel": "銀行公會會員徵信準則（民國104年版，企業財報查核）"
  },
  "ex-control-46-1-31": {
    "text": "附賣回買入短期票券或債券，和買入後長期持有的投資曝險不同；這類餘額按規定不計入題目所問的投資有價證券限額。錯在選項說「應計入」，不能把一般買入的規則套過來。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券之種類及限額規定第3點"
  },
  "ex-control-46-1-34": {
    "text": "證券商可派業務人員做融資融券、分析或衍生性商品操作等列明的工作。這題把一般受託買賣換成可以替客戶自己決定怎麼買賣的「全權委託」；兩者授權不同，後者不能由本條所列的一般職務取得授權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400020&flno=2",
    "sourceLabel": "證券商負責人與業務人員管理規則第2條"
  },
  "ex-control-46-2-29": {
    "text": "有價證券作擔保，題目講的是質押：應確認權利憑證真實並依法完成設質。把有價證券當不動產去做抵押權登記，就用錯擔保方式了；建築物等不動產才是典型抵押標的。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法第860、884、900條"
  },
  "ex-control-46-2-32": {
    "text": "這項中期放款餘額上限用銀行所收定期存款的總餘額衡量。活期和支票存款雖也是存款，但不是這條指定的基準；不要把所有存款相加。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=72",
    "sourceLabel": "銀行法第72條"
  },
  "ex-control-46-2-43": {
    "text": "題目已指定在證交所掛牌，並由交易所的市場撮合，這正是集中市場。店頭市場也可以交易債券，但不是題目所指的交易場所；不能只看到公司債就一概當作店頭交易。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=12",
    "sourceLabel": "證券交易法第12條"
  },
  "ex-control-46-2-44": {
    "text": "銀行負責人同時是發行公司的董監事，原則上銀行不能投資該公司發行的有價證券，避免把銀行資金用來照顧關係人。規定另列金融債券等例外；股票或權利證書不是因為同公司發行就跟著豁免。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=5&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券之種類及限額規定第5點"
  },
  "ex-control-46-2-45": {
    "text": "信託財產是替委託人或受益人管理的，相關收入、費用應進信託帳，和銀行的自有帳各自獨立。把它合進銀行自有帳，會使銀行資產與客戶的信託財產無法分清，正是錯誤選項。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006640",
    "sourceLabel": "金管會：銀行經營信託或證券業務之營運範圍及風險管理準則"
  },
  "ex-control-46-2-46": {
    "text": "簽到重要契約或有重要業務計畫變更時，依法要及時報主管機關。我們從事實發生「翌日」起算兩個營業日；不是隔二個日曆日，也不是把事實發生當日當成第一日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=39",
    "sourceLabel": "信託業法第39條"
  },
  "ex-control-46-2-48": {
    "text": "信託業可辦的是主管機關核准的業務種類，不能自行超出執照上的範圍。銀行分支機構兼營信託仍須申請；銀行想停辦兼營業務，也不能只靠內部董事會核准就結案。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=18",
    "sourceLabel": "信託業法第18條"
  },
  "ex-control-46-2-74": {
    "text": "這題有兩層限制：全職學生最多向三家發卡機構申請，每一家給的信用額度不得超過兩萬元。不能把兩萬元當成三家公司共同分一個額度，也不能只管每家額度而不管機構家數。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=23",
    "sourceLabel": "信用卡業務機構管理辦法第23條"
  },
  "ex-control-47-1-27": {
    "text": "銀行負責人同時任某公司董事時，題目要找的是投資該公司股票所產生的利益衝突。一般可投資的金融債券或其他銀行可轉讓定存單，不會因為這位負責人的職務而一併被禁止。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=5&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券之種類及限額規定第5點"
  },
  "ex-control-47-2-41": {
    "text": "銀行整批境內外有價證券投資上限的基準，是所收存款總餘額加金融債券發售額，上限25%。這和集中特定市場股票的成本限額不是同一件事，即使規範中也出現30%不能互換。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券之種類及限額規定第3點"
  },
  "ex-control-48-1-25": {
    "text": "承作附追索權的帳款承購時，客戶到期可被銀行追索，提列準備便看銀行尚未收回的融資餘額，而不是最早核撥的融資總額。融資已有償還時，用原始金額會高估仍在承擔的餘額。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=1216",
    "sourceLabel": "金管會：應收帳款承購授信與呆帳提列函令（民國98年）"
  },
  "ex-control-48-1-49": {
    "text": "一般法人授信有較低的比率上限，但此題問同一公營事業，規範另有例外。它仍有不得超過該銀行淨值的絕對上限；不能因為不受一般比率限制，就以為無上限。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049891",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法：同一公營事業"
  },
  "ex-control-48-2-27": {
    "text": "沒有追索權，表示不能因買方未付款就按一般信用風險回頭找賣方清償。因此授信對象看本來就負付款義務的買方，而不是把帳款讓給銀行的賣方；兩人所處角色不同。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=1216",
    "sourceLabel": "金管會：應收帳款承購授信與呆帳提列函令（民國98年）"
  },
  "ex-control-48-2-56": {
    "text": "題目問的是依銀行法對未落實內控的罰鍰最高值，在法定範圍內可到五千萬元。它不是投資損失發生就一律罰五千萬元，也不等於主管機關直接替客戶決定賠償金額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=129",
    "sourceLabel": "銀行法第129條"
  },
  "ex-control-48-2-60": {
    "text": "逐筆交易紀錄用來追溯何時、哪位客戶、交易什麼和成交多少；這些都是原交易的資訊。「損益」則是從交易或帳務計算出的結果，不在這條逐筆應記項目中。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380146&flno=22",
    "sourceLabel": "票券金融管理法第22條"
  },
  "ex-control-48-2-61": {
    "text": "業務人員能不能開始執行票券業務，要先在對應的票券商公會完成登記。銀行公會和證券商公會是不同業別的團體，不能代替票券金融商業同業公會。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380156",
    "sourceLabel": "票券商負責人及業務人員管理規則：辦理業務前的登記"
  },
  "ex-control-49-1-46": {
    "text": "政府、公營事業及中央銀行配合政策專案轉融通等項目有規定的排除。公司債可作擔保，不等於成為排除的政府公債；所以題目中的公司債擔保授信仍計入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第3條"
  },
  "ex-control-49-2-63": {
    "text": "四句要按角色一一辨認：自營是交易商為自己買賣，經紀是以行紀或居間為客戶促成交易，承銷負責發行時的包銷或代銷。短期票券又受一年內期限所限，不是因為承銷或經紀才成為短期，所以四項都對。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380146&flno=4",
    "sourceLabel": "票券金融管理法第4條"
  }
});

// Sourced individual explanations, fourth published collection: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-46-1-27": {
    "text": "警告或申誡不是一律拒收。自處分日起一年內，銀行若仍採用這位會計師的查核報告，要寫明理由並審慎評估；停止業務或除名則有不同的禁用規則。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-46-1-31": {
    "text": "他行定存單和本行定存單不能直接視為同一種徵信例外。即使他行存單足額，題目的規則仍要求徵信；不能只憑「十足擔保」四個字就跳過。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-46-2-2": {
    "text": "開信用狀時，銀行先給的是付款信用，而不是立刻把貸款撥給客戶。即使沒有立即出資，銀行已承擔文件相符時付款的風險，所以是間接授信。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-46-2-3": {
    "text": "用銷貨淨額比較整體資產，問的是這些資產帶來多少營收，屬總資產週轉率。做跨期財報分析時，公開資訊觀測站用平均資產總額，不只取期末時點。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-46-2-10": {
    "text": "5P 都要審查，但決定能否照約收回本息的核心，是客戶正常營運產生的還款資金。擔保品可以在違約時降低損失，不能替代正常的還款財源。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-46-2-16": {
    "text": "借款人與保證人要能留一份有法律文字可供核對的契約，不是只給口頭摘要。如同意以影本交付，須是可確認和正本一致的副本。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000938",
    "sourceLabel": "金管會消費性無擔保貸款定型化契約應記載事項"
  },
  "ex-credit-46-2-22": {
    "text": "短期借款是募得資金的一種，將本金還回去會減少借款，因此列為籌資現金流出。這筆錢即使原本拿來進貨，還本金本身也不是營業活動。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-46-2-23": {
    "text": "流動資產是短期可動用的資源，先扣除短期要還的流動負債，剩下的才是淨營運資金。它是金額的差，不是把兩者相除的流動比率。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-46-2-29": {
    "text": "保障倍數是在問稅息前有多少獲利可支應當期利息。分母應理解為題目所指的利息費用；不能把所得稅、本金或與利息無關的成本都算進去。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-46-2-36": {
    "text": "企業短期授信仍要看財務、營運和往來等資料，但題目所稱「分期償還能力分析」列在其他中長期授信的加查內容，不是每筆短期案的基本範圍。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-46-2-30": {
    "text": "匯票經承兌後，承兌人依票據負到期付款義務。銀行判斷票款能不能收到，主要是在看承兌人是否有能力付款，不是只看簽發或轉讓它的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=52",
    "sourceLabel": "票據法第52條"
  },
  "ex-credit-46-2-46": {
    "text": "聯貸是多家銀行共同提供授信、分攤風險的安排，不是按年限定義的貸款種類。中長期計畫可能採用，但不能因為其他類型授信期限較短就排除聯貸。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-47-1-28": {
    "text": "個人授信戶原本可用資料估算年收入；在各金融機構的總授信達 2,000 萬元時，要再拿最近年度的稅務資料或扣繳憑單核對。題目問的是跨機構總額，不是本行單筆額度。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-47-1-29": {
    "text": "達新臺幣 3,000 萬元，是要特別徵提會計師查核資料的門檻，不是可免財報的門檻。借款企業是否為銀行利害關係人，不能顛倒這條徵信規則。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-47-1-31": {
    "text": "提前解除拒絕往來，不等於資訊當天消失。票交所仍自提前解除日留供查詢六個月，期滿才不提供；不要把這段期間和一般三年退票資料範圍混為一談。",
    "source": "https://www.twnch.org.tw/banklist/service/inqService05.html",
    "sourceLabel": "台灣票據交換所：票據信用查詢"
  },
  "ex-credit-47-1-32": {
    "text": "透支的典型情形是支票存款戶開票後，存款不足，銀行依約先補足付款差額。關鍵不是客戶能隨時取用任何帳戶，而是銀行先墊支票付款資金。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-47-1-33": {
    "text": "廣告只列利率，不能讓人看出手續費等會增加多少成本。法規要求揭示所有應付總費用的年百分率，讓不同貸款能依同一口徑比較。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=22-1",
    "sourceLabel": "消費者保護法第22條之1"
  },
  "ex-credit-47-1-36": {
    "text": "貼現是銀行在票據尚未到期時先扣收利息，支付剩下的金額給持票人，再等票到期收取票款。這和銀行只承諾到期付款、現在不先給資金的承兌不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條"
  },
  "ex-credit-47-2-2": {
    "text": "前四項依序問「誰借、錢用在哪、怎麼還、還不了怎麼保障」。最後還要把目光放到往後的營運與產業變化，這就是授信展望。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-47-2-4": {
    "text": "急著還短債時，存貨還要賣掉、預付款也不能直接拿來付錢，所以速動比率會把這些較難迅速變現的項目從流動資產中扣除，再除以流動負債。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-47-2-6": {
    "text": "題目給的線索是市場變化、營業區域和競爭者利率，意思是以外部成交條件出發，屬市場價格訂價。實際放款仍要兼顧自家成本和預期風險，不能只照抄同業利率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1"
  },
  "ex-credit-47-2-15": {
    "text": "拿一段期間的營收去比股東投入與累積的淨值，問的是同樣一份自有資本能帶來多少生意。這是經營效率的訊號，不能單靠這個比率說獲利有多高。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-47-2-23": {
    "text": "承包商過去能否完成類似工程，以及工程費有無可控的上限，直接影響能否如期、按預算完工。這不是完工後才會發生的銷售不足或營運風險。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-47-2-30": {
    "text": "中長期案件的還款會跨好幾年，銀行要估未來各期可產生的現金能否覆蓋本息。短期有沒有存貨、應收款或現有擔保，不能代替這份預測。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-47-2-32": {
    "text": "資本支出案仰賴投資後的營運現金支應本息。帳上盈餘已扣折舊，但折舊當期不付現，所以常用盈餘加回折舊作初步估算，另要再看收款及實際資金變化。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-47-2-33": {
    "text": "折舊可以讓帳面盈餘變成虧損，卻不會在認列那一刻再付現。在其他條件合理時，營運可能仍有現金可還債；判斷時仍要看收款、其他支出與到期額。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-47-2-35": {
    "text": "短期週轉的常態回款，主要靠存貨賣出和應收款收回。折舊只是帳上的非現金費用，不是貨款，也不會獨立帶來一筆可還款的現金。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-47-2-37": {
    "text": "增加現金股利會把現金支付給股東，反而減少留下來維持營運的資金。要改善短債支應長資產的錯配，應補長期資金而不是額外分配現金。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-48-1-29": {
    "text": "會計師被停業時，準則是依受處分的停業期間不採其查核報告，不是從處分日起一律五年。這和警告、申誡可附理由評估採用，以及除名不採用的情形不同。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-48-1-30": {
    "text": "短期授信的基本資料是用來看企業現有及過去的營運財務。預估財務報表不是企業短期授信的一律基本項，其用途更偏向評估未來營運或中長期還本能力。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（可核對全文）"
  },
  "ex-credit-48-1-33": {
    "text": "主管機關把交付分為一次撥付、循環動用，以及撥到借款人指定的受款廠商帳戶。要辨認的是金融機構怎麼把借款交付，不是客戶最後有沒有把錢領成現金。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000938",
    "sourceLabel": "金管會消費性無擔保貸款定型化契約應記載事項"
  },
  "ex-credit-48-1-38": {
    "text": "核貸不只看還款數字，借款戶的環保、誠信經營與社會責任也可能影響能否持續營運。規則用「宜審酌」而非一律禁止，因此三項都要納入判斷。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-2": {
    "text": "速動比率刻意把存貨、預付款等較不容易立刻變成現金的流動資產排除。只用完整流動資產去和流動負債比較，是範圍較寬的流動比率。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-48-2-3": {
    "text": "題幹列的是銀行自己辦授信的基本原則，還要補上收益性與成長性；不要誤套用於審查借款戶的五項 5P 原則。兩組都是五項，對象卻不同。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-4": {
    "text": "淨值週轉率的方向是用營收衡量自有資本運用的效率，屬經營效能。若要量每單位自有資本創造的利潤，分子要換成獲利，才是權益報酬率的概念。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-48-2-8": {
    "text": "第一類先提供票信摘要，第二類在此之上再提供一定期間的退票與清償註記明細。差別在資料粒度，不代表第二類會附個人信用評分。",
    "source": "https://www.twnch.org.tw/banklist/service/inqService05.html",
    "sourceLabel": "台灣票據交換所：票據信用查詢"
  },
  "ex-credit-48-2-15": {
    "text": "保證人是在借款戶以外承擔清償責任的一方，所以徵提保證人屬外部保障。企業本身財務健全或能穩定產生還款現金，才是來自借款戶內部的保障。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-16": {
    "text": "銷貨淨額和資產比較，得到的是總資產週轉的概念。它看資產能帶來多少營收，不是看資產由負債還是自有資本出資，因此不是財務結構比率。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-48-2-18": {
    "text": "中長期還款跨越多個營業年度，重點是經營管理能否讓盈餘轉成持續可用的現金，而非某一筆交易回款。因此考的是現金流量型授信。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-30": {
    "text": "應收帳款增加，代表部分本期認列的營收尚未收到現金；間接法會把增加額從營業現金流中扣掉。這是營業現金流量的減項，不是一定真的把現金付給客戶。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-48-2-31": {
    "text": "銀行先對客戶的債權人承諾履行，等客戶不能履約才依約負責，這是保證。它先承擔的是信用風險，不是像一般放款那樣先把借款撥出去。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-34": {
    "text": "要看一段期間的錢實際從何處進出，就用現金流量表。資產負債表只拍某一日的餘額，損益表還可能認列尚未收付現金的收入與費用。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-48-2-35": {
    "text": "經營正常的企業應先用日常營業現金流入扣掉營運支出後的剩餘現金還債。臨時出售財產或再借一筆錢只是可能的備案，不能當作中長期授信的正常財源。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  },
  "ex-credit-48-2-39": {
    "text": "題目說的是營運中一直要維持的最低現金、存貨及應收款水位，缺口並不隨旺季結束而消失。因此屬經常性週轉金，不是應付某一季突然增加的臨時週轉金。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會會員授信準則（民國112年11月修訂）"
  }
});

// Sourced individual explanations, fifth published collection: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-61-law-1": {
    "text": "信託的帳和受託人自己的帳不能混算。屬於這項信託的債權，不能拿來抵銷不屬於它的債務；受託人死亡或破產時，信託財產也不因此成為他的私人遺產或破產財團。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=13",
    "sourceLabel": "信託法第13條"
  },
  "ex-trust-61-law-2": {
    "text": "遺囑沒指定執行人時，先辦繼承登記，再由繼承人會同受託人申請信託登記。不是只請受託人一人去辦；若有遺囑執行人，才走執行人會同受託人的途徑。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0060003&flno=126",
    "sourceLabel": "土地登記規則第126條"
  },
  "ex-trust-61-law-3": {
    "text": "對外處理財產的是受託人乙。甲負責交付財產，丙享受信託利益，丁負責監督；這三種角色不會因為參與信託，就各自取得出售或管理信託財產的權限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-61-law-4": {
    "text": "如果某人依法不得取得這種財產權，委託人不能藉信託指定他為該財產權的受益人，繞過原有禁令。法定效果是無效，不是先有效、等當事人撤銷才失效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=5",
    "sourceLabel": "信託法第5條"
  },
  "ex-trust-61-law-5": {
    "text": "股票或公司債除了依規定表彰為信託財產，還要讓發行公司知道，才能對抗該公司。這題問的是發行公司的法律地位，並不是向主管機關或證交所做一般通報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-61-law-6": {
    "text": "遺囑只指示繼承人日後怎麼做；真正設立信託的是死亡後繼承人和受託人簽的契約。不要只看有沒有遺囑，而要看遺囑本身是否已直接設立信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=2",
    "sourceLabel": "信託法第2條"
  },
  "ex-trust-61-law-7": {
    "text": "受託人違反信託目的處分財產時，受益人可以依法向法院聲請撤銷；有數名受益人時，其中一人就能提出。這不是要求全體受益人一致，也不是在問委託人能否另行追究責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=18",
    "sourceLabel": "信託法第18條"
  },
  "ex-trust-61-law-9": {
    "text": "受託人有裁量，不等於可以依個人偏好處理財產；仍須照信託目的盡善良管理人的注意，並隔開私人利益。題目說「照自己的意思」漏掉這些限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=22",
    "sourceLabel": "信託法第22條"
  },
  "ex-trust-61-law-10": {
    "text": "法律明定受監護或輔助宣告之人不得為受託人，未成年人及破產人也在排除範圍。它不是禁止所有法人擔任，適格信託業或依法兼營的銀行仍可承作。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=21",
    "sourceLabel": "信託法第21條"
  },
  "ex-trust-61-law-11": {
    "text": "受託人為信託事務墊付必要費用或負擔債務，可依法拿信託財產填補，這叫抵充。它不是撤回信託，也不是代替受益人對外行使其權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=39",
    "sourceLabel": "信託法第39條"
  },
  "ex-trust-61-law-12": {
    "text": "有不得已事由而合法請人代辦，原受託人還是要負責選任及監督；並非完全免責。若是違反規定擅自委託，才用第27條較嚴格的責任，不要混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=26",
    "sourceLabel": "信託法第26條"
  },
  "ex-trust-61-law-13": {
    "text": "監察人可以有一人或多名，信託行為也可以約定人選或選任方式。法律並沒有把職位一概限於自然人；未成年人、受監護或輔助宣告之人及破產人則另有法定限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=52",
    "sourceLabel": "信託法第52條"
  },
  "ex-trust-61-law-14": {
    "text": "設監察人主要是替受益人維護其權益，例如受益人尚未存在時，也有人能為其利益作適當行動。這個職位不是替委託人拿回管理權，也不以保護交易對手為主。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=52",
    "sourceLabel": "信託法第52條"
  },
  "ex-trust-61-law-15": {
    "text": "委託人死亡只是人的狀態改變，未約定例外時不會讓信託自動結束。反之，成立時約定的消滅事由發生，或信託目的完成、不能完成，會涉及整個信託關係的消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=8",
    "sourceLabel": "信託法第8條"
  },
  "ex-trust-61-law-16": {
    "text": "無正當理由停止活動，條文門檻是連續三年，不是兩年。違反設立條件、違反監督命令或作出有害公益的行為，則是其他可以撤銷許可或依法處置的事由。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=77",
    "sourceLabel": "信託法第77條"
  },
  "ex-trust-61-law-17": {
    "text": "公益信託受託人不能只取得委託人或監察人的同意就離任；有正當理由，仍要經目的事業主管機關許可。法院許可是在一般私益信託特定情形下的途徑，不是本題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=74",
    "sourceLabel": "信託法第74條"
  },
  "ex-trust-61-law-18": {
    "text": "共同信託基金的受益證券應為記名式，可以由受益人背書轉讓；要對辦理基金的信託業主張已轉讓，還須通知受讓人的姓名或名稱。不要誤讀成不得轉讓。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=30",
    "sourceLabel": "信託業法第30條"
  },
  "ex-trust-61-law-19": {
    "text": "他益信託的利益不是全部由委託人享有。沒有另外約定時，委託人不能單獨隨時終止，應與受益人共同終止；即使受託人同意，也不能拿他的同意代替受益人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=64",
    "sourceLabel": "信託法第64條"
  },
  "ex-trust-61-law-20": {
    "text": "這題考「有效」與「能對抗第三人」的差別。需登記財產的信託登記，功用是讓第三人也受該信託拘束；條文沒有說只要尚未信託登記，當事人之間的信託就一概無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-61-law-21": {
    "text": "營業信託由金融監督管理委員會依法主管。不要一看「信託」就選法院：法院一般監督的是營業信託及公益信託以外的信託；公益則另由目的事業主管機關監督。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=4",
    "sourceLabel": "信託業法第4條"
  },
  "ex-trust-61-law-22": {
    "text": "信託業法明文禁止政黨或其他政治團體投資或經營信託業。政黨在其他規則下可把財產交付信託，和自己投資或開辦信託業不是同一件事，不能因此選銀行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=9",
    "sourceLabel": "信託業法第9條"
  },
  "ex-trust-61-law-23": {
    "text": "發起時確實要一次認足發行股份總額，但規定的首次繳款至少是百分之二十，不是五十。至於股東出資須是現金，和第一次已繳多少，是不同的限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=4",
    "sourceLabel": "信託業設立標準第4條"
  },
  "ex-trust-61-law-24": {
    "text": "關鍵字是「自行決定」加上「承銷」。有運用決定權時不能拿客戶信託財產買自家承銷的證券；選項中的經紀或存款則屬第27條另外規範的交易，可能依約定或特定告知同意程序辦理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=25",
    "sourceLabel": "信託業法第25條"
  },
  "ex-trust-61-law-25": {
    "text": "忠實義務要受託人以受益人的利益為出發點，不把自己的好處放進決策，並避免讓兩者利益互相衝突。這三項是同一原則的不同面向，不是只有任選其中兩項。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=22",
    "sourceLabel": "信託業法第22條"
  },
  "ex-trust-61-law-26": {
    "text": "「特定」指委託人保留決定權，自己或由指示人具體指定買什麼、買多少等條件。只限定範圍，例如「只買某類債券」，仍可由受託人在範圍內挑標的，不等於委託人保留個別投資決定權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-61-law-27": {
    "text": "不得用信託財產辦銀行法的授信業務，放款就在其中。不要用「只借給非關係人」或「受益人同意」放行；同條為開發土地所設的例外，是用信託財產借入、不是對外放款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=26",
    "sourceLabel": "信託業法第26條"
  },
  "ex-trust-61-law-28": {
    "text": "甲交出去的是房貸債權和擔保它的物權，乙才是受託人。分類看原來交付的東西，不看後來為了籌資發行何種證券，因此屬金錢債權及其擔保物權信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-61-law-29": {
    "text": "這題從外部股東看進來：一個人持有信託業已發行股份或資本額達百分之五，就符合這一款。別讀反成信託業對外持股，那是同條另一款「超過百分之五」的判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=7",
    "sourceLabel": "信託業法第7條"
  },
  "ex-trust-61-law-32": {
    "text": "賠償準備金須用現金或政府債券繳存中央銀行，所以選 A、C。金融債券、公司債雖都屬債券，但發行主體不同，不是這條所指的政府債券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=34",
    "sourceLabel": "信託業法第34條"
  },
  "ex-trust-61-law-33": {
    "text": "是否有運用決定權，看誰對信託財產的運用作最後核定，而非只看職稱是不是主管。兼營信託的機構，應從信託專責部門內辨認這些有最後核定權的主管及人員。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=2",
    "sourceLabel": "信託業法施行細則第2條"
  },
  "ex-trust-61-law-34": {
    "text": "此處問的是對應負責董事與主管的連帶賠償請求；以各人卸任之日為起點，兩年內未行使即消滅。不是用信託停止營業日或受益人知道損害日代替。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=35",
    "sourceLabel": "信託業法第35條"
  },
  "ex-trust-61-law-35": {
    "text": "董事或理事變動達三分之一，是既要申報又要公告的重大事項。期間從事實發生的次日起算兩個營業日；不是等到年底或以兩個日曆日一概計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=41",
    "sourceLabel": "信託業法第41條"
  },
  "ex-trust-61-law-37": {
    "text": "信託業契約明文應記載受託人的責任、信託目的、期間和財產管理方法等。選項把「受託人」換成「委託人」；雙方都可能在契約中有義務，但法定列舉並不是那樣寫。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-61-law-38": {
    "text": "限制的對象是監察人配偶、二親等內血親和一親等姻親；題目的配偶、兄弟姊妹與岳父都落在其中。法人股東不是上述自然人親屬，這條本身不禁止它擔任；仍須符合其他任職規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310037&flno=6",
    "sourceLabel": "信託業負責人及經營管理人員資格準則第6條"
  },
  "ex-trust-61-law-39": {
    "text": "營業信託對外要把財產辨識為該信託業管理的信託財產，不能混作自有財產。受益人拿到的是信託利益，監察人負責監督，都不能拿自己的名字來代替受託人的財產表彰。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20",
    "sourceLabel": "信託業法第20條"
  },
  "ex-trust-61-law-41": {
    "text": "用哪本帳，先問「在記自己的錢，還是代管的錢？」代客戶管理、投資和處分信託財產的紀錄進信託帳；信託業自己的資產或營運收支不是同一本帳。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020540",
    "sourceLabel": "金管會《信託業會計處理原則》"
  },
  "ex-trust-61-law-42": {
    "text": "分公司增設獲許可或遷址獲核准後，一年內須申請核發或換發營業執照，並開始營業。不是在一年內只送出申請就算完成；屆期仍沒開始營業會廢止許可或核准。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310032&flno=8",
    "sourceLabel": "信託公司增設遷移或裁撤國內分公司管理辦法第8條"
  },
  "ex-trust-61-law-43": {
    "text": "稽核是獨立檢查營運與內部控制，信託公司應設置隸屬董事會的稽核單位。不是讓被查核執行面的總經理直接主管這個單位，也不是由評審信託財產的委員會代替。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=27",
    "sourceLabel": "金融控股公司及銀行業內控內稽實施辦法第27條"
  },
  "ex-trust-61-law-44": {
    "text": "乙不是另外跟信託交易取得抵押權，而是因繼承概括承受。信託法第35條對這種情形另有規定，並準用第14條，所以抵押權不因和信託財產的所有權落在同一人名下就消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=35",
    "sourceLabel": "信託法第35條"
  },
  "ex-trust-61-law-45": {
    "text": "先看兩件事：王蓮保留決定權並指定特定基金，所以是「特定」；契約又把相同範圍的信託資金合在一起運用，因此是「集合」。禁止轉讓受益權，並不把集合改成單獨，也不是題目所問的分類依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=6",
    "sourceLabel": "信託業法施行細則第6條"
  },
  "ex-trust-61-law-46": {
    "text": "一般信託所得由受託人算出，再由有權享受所得的受益人納稅；信託財產本身並未成為獨立的納稅主體。即使受益人還不明而改由受託人報稅，也不是把財產當作一個人課稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-61-law-47": {
    "text": "信託財產有收入時，受託人先依法扣除成本費用等並計算各受益人的所得額；通常由已確定的個人受益人併入同一年度申報。受託人負責計算，不表示他就是所得人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-61-law-49": {
    "text": "公司設立他益信託，若受益人尚未存在或無法確定，稅法指定受託人就該年度的信託利益權利價值申報。不是因找不到受益人就完全不課；本題問的是成立時的權利價值，不是以後財產投資所得。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-2",
    "sourceLabel": "所得稅法第3-2條"
  },
  "ex-trust-61-law-50": {
    "text": "財產權在信託中歸受託人為達成信託目的持有；受益人取得的是信託利益，不必然是原財產的所有權。這題問持有財產的角色，不是問誰就實際收到的利益報所得稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=9",
    "sourceLabel": "信託法第9條"
  }
});

// Sourced individual explanations, fifth published collection: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-29": {
    "text": "董事會負責核准整體營運方向，高階管理階層負責把它落實成作業流程、權責和監控。稽核委員會與監理機關可以檢視執行情形，但不是替銀行執行董事會核准策略的人。",
    "source": "https://www.bis.org/publ/bcbsc131.pdf",
    "sourceLabel": "巴塞爾銀行監理委員會：銀行內控架構原則（1998）"
  },
  "ex-control-45-2-2": {
    "text": "五個構成要素叫控制環境、風險評估、控制活動、資訊與溝通、監督作業。內部稽核可以幫忙評估控制有沒有發揮作用，但「稽核功能評估」不是框架獨立列出的第六項。",
    "source": "https://www.coso.org/internal-control",
    "sourceLabel": "COSO：Internal Control–Integrated Framework（2013）"
  },
  "ex-control-45-2-7": {
    "text": "法令遵循主管綜理法遵，由法遵單位建立資訊與諮詢機制、審查新業務並推動全行規劃。按法規向董（理）事會及監察人等報告，不是固定向負責獨立查核的總稽核報告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=16",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第16條（115年修正條號）"
  },
  "ex-control-45-2-24": {
    "text": "票據權利人通知止付後，依票據法是五日內向付款人提出已聲請公示催告的證明。選項把日數擴成「五個營業日」不合條文。若未按時補證明，止付本身可能失去效力。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=18",
    "sourceLabel": "票據法第18條"
  },
  "ex-control-45-2-48": {
    "text": "這裡考管理人員取得資格的「信託訓練課程」途徑，完成一定的訓練並拿證明，需要累計十八小時。它不是在職後的定期回訓時數；也不能把這一條資格途徑當成所有人只有同一入門方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310037",
    "sourceLabel": "信託業經營與管理人員資格準則：初任課程與回訓"
  },
  "ex-control-46-1-28": {
    "text": "提領外匯存款後換成新臺幣，是一筆外匯結售，不只是把外幣領出。達新臺幣五十萬元等值時，用的是外匯收支或交易申報書；「大額結匯資料」是銀行申報作業的另一個概念，不是要求客戶改填該選項。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA03A001028&LawIDRelate=LA04B001012",
    "sourceLabel": "中央銀行：外匯收支或交易申報辦法"
  },
  "ex-control-46-2-1": {
    "text": "法規列的是整體內控架構：控制環境、風險評估、控制作業、資訊與溝通及監督作業。核對會計紀錄固然可以是控制作業的一例，但不等於另有一項正式要素叫「會計控制」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=10",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第10條（115年修正條號）"
  },
  "ex-control-46-2-20": {
    "text": "票據已作掛失止付，戶內存款不足時，先在可用餘額內止付。之後若又有存款，仍須在原止付票據金額的限度內接續處理，不能以第一次餘額不夠為由就不再止付。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380029",
    "sourceLabel": "票據法施行細則：止付金額不足時的處理"
  },
  "ex-control-46-2-38": {
    "text": "在我國境內銀行要取得指定辦理外匯的資格，依法向中央銀行申請。一般銀行業務由金管會監理，和外匯業務須由哪個機關指定是不同問題；題目的財政部、經濟部也不是指定機關。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C007012",
    "sourceLabel": "中央銀行：銀行業辦理外匯業務管理辦法"
  },
  "ex-control-46-2-50": {
    "text": "保密義務的核心是把客戶資料妥善保管，不當共享或挪去別處使用都不可以。這題問的是行為在職業倫理上的名稱，重點是資料使用界線，不是理專是否勤快回覆。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=48",
    "sourceLabel": "銀行法第48條"
  },
  "ex-control-47-1-3": {
    "text": "這題估的是抵押品或質物本身能支持多少放款，所以要看現在值多少、日後折舊多少和需要處分時好不好賣。擔保品提供人信用可能影響別的授信判斷，但不是此處三項估值依據之一。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=37",
    "sourceLabel": "銀行法第37條"
  },
  "ex-control-47-1-21": {
    "text": "兩個前提要一起看：從收到信用卡起七日內通知解除，而且尚未使用卡片。這在保護剛收到卡片的人，不是從第一次帳單日開始的另一個冷靜期。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=43",
    "sourceLabel": "信用卡業務機構管理辦法第43條"
  },
  "ex-control-47-1-23": {
    "text": "用新臺幣結購外幣辦匯出，未達新臺幣五十萬元等值不填這張申報書；達到五十萬元才進入題目所問的申報門檻。不是每次匯出都免填，也不表示銀行可以不做身分確認。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA03A001028&LawIDRelate=LA04B001012",
    "sourceLabel": "中央銀行：外匯收支或交易申報辦法"
  },
  "ex-control-47-1-34": {
    "text": "為了判斷商品適不適合，先看客戶是誰、能承擔哪種風險、以前有沒有投資經驗。家庭資料在其他必要情形可能會蒐集；這題所問的基本適合度審查並沒有把家人背景列成同樣的必備項目。",
    "source": "https://law.fsc.gov.tw/LawContentHistory.aspx?hid=264&id=GL000328",
    "sourceLabel": "金管會：金融服務業確保金融商品或服務適合金融消費者辦法（歷史版）"
  },
  "ex-control-47-1-36": {
    "text": "維持清楚的報告線，是把人怎麼分工、誰有權核准、遇事向誰反映落實在平常工作裡。董事會核准架構和監督成效，真正把分工與授權運作起來的是高階管理階層。",
    "source": "https://www.bis.org/publ/bcbsc131.pdf",
    "sourceLabel": "巴塞爾銀行監理委員會：銀行內控架構原則（1998）"
  },
  "ex-control-47-1-41": {
    "text": "刷超過信用額度的交易，列入最低應繳的不是50%，而是超額使用金額全數。分期本金利息和舊的逾期未繳款也各有列入規則，不要把一般消費的部分提列比例套在超額交易上。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=900&datatype=etype&recordNo=637",
    "sourceLabel": "銀行局：信用卡最低應繳金額核釋"
  },
  "ex-control-47-2-5": {
    "text": "法令遵循制度的工作是讓各單位先知道規定、能詢問疑義，並把業務改成符合法規的做法。查舞弊和檢查財報雖也重要，但不是這套制度的主要目的；業績更不能取代守法。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380218&flno=17",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第17條（115年修正條號）"
  },
  "ex-control-47-2-15": {
    "text": "空白本票還不是已完整作成、能主張一定付款權利的票據。受益憑證、股權權利證書或已成立的承兌匯票都有對應權利；不能只憑紙張上印了「本票」兩字就認定已有票據權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=120",
    "sourceLabel": "票據法第120條"
  },
  "ex-control-47-2-20": {
    "text": "五日是從提出止付通知之後算，不是從找到遺失物或法院作裁定時才算。要補的是已向法院聲請公示催告的證明；這是證明已提出聲請，並非要求五日之內法院完成全部程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=18",
    "sourceLabel": "票據法第18條"
  },
  "ex-control-47-2-29": {
    "text": "確定判決、依法成立的調解／和解、假扣押等裁判有法定執行依據。一般買賣契約可以證明約定內容，卻不因為雙方有簽名就可以直接請法院查封，仍須先取得適當的執行名義。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條"
  },
  "ex-control-47-2-34": {
    "text": "延期交割不是沿用舊條件把日曆往後挪，因為延長期間本身會多出匯率風險。准予展期時按展期當時市場匯率重訂，不是原成交匯率，也不是任選前幾天的平均。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAllPrint?LawID=LA04C007009",
    "sourceLabel": "中央銀行：銀行業辦理外匯業務管理辦法（考題相關歷史版本）"
  },
  "ex-control-47-2-53": {
    "text": "銀行的財富管理以資產配置或財務規劃諮詢為中心，按其取得的許可可搭配銀行、信託及保險、證券相關業務。題目不是說銀行一開財富管理部門就自動取得所有執照；它問服務範圍可以涵蓋什麼。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "金管會：銀行辦理財富管理業務應注意事項"
  },
  "ex-control-47-2-67": {
    "text": "正卡與附卡是兩種申請身分。依年齡條件，正卡須滿十八歲，附卡須滿十五歲；正卡的年齡條件不等於一定核卡，發卡機構仍須審核其他資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-control-48-1-17": {
    "text": "存提款頻繁不等於直接認定犯罪；題目已說經判斷有洗錢嫌疑，因此要走洗錢防制的法定申報管道，向調查局申報。個資法仍會影響資料管理，卻不是這個申報義務的來源。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380131&flno=13",
    "sourceLabel": "洗錢防制法第13條（113年修法條號）"
  },
  "ex-control-48-1-21": {
    "text": "給持卡人多少信用額度，由承擔這個人的消費還款風險的發卡機構核准。收單機構主要服務特約商店，例如簽約、處理請款；有處理帳款爭議不代表它就能替發卡機構定額度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-control-48-1-26": {
    "text": "入境款項由受款人在國內收受並結售成新臺幣，達等值五十萬元時，申報人是這筆資金的受款人。替他解款的銀行是經手機構，境外匯款人也不是此一境內結售交易的申報義務人。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA03A001028&LawIDRelate=LA04B001012",
    "sourceLabel": "中央銀行：外匯收支或交易申報辦法"
  },
  "ex-control-48-1-34": {
    "text": "訂約前，金融業者先認識的是「客戶」以及相對應的商品特性，並依不同商品做審查。這題問買商品前的適合度，不是一般業者經營查核，所以「充分瞭解業者營運資料」不屬於題目要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=9",
    "sourceLabel": "金融消費者保護法第9條"
  },
  "ex-control-48-1-47": {
    "text": "一點五倍是把法定利害關係對象的擔保授信總餘額合計後，拿銀行淨值比較。這是「整組合計」的上限，不是每一個法人都可做到一點五倍；同一法人的限額另外計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第3條"
  },
  "ex-control-48-2-3": {
    "text": "內部稽核雖會檢查風險與控制，但不是 COSO 另外列出的構成要素。以整個制度來看，控制環境、風險評估、控制活動、資訊與溝通和監督，才是五個同層次的類別。",
    "source": "https://www.coso.org/internal-control",
    "sourceLabel": "COSO：Internal Control–Integrated Framework（2013）"
  },
  "ex-control-48-2-30": {
    "text": "貼現是把未到期且符合規定的商業票據交給銀行，銀行先扣掉到期前的利息，再提前給付餘款，日後向付款義務人收票款。其關鍵是票據尚未到期且先扣利息，不是替客戶再簽一張承兌匯票。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條"
  },
  "ex-control-48-2-34": {
    "text": "這一題是在問銀行整體可承擔多少新臺幣／外幣交易部位，不是哪位交易員可自己決定的金額。因此須先有董事會同意文件，再向央行外匯局報辦；財務部可以擬定，不能作最後同意者。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAllPrint?LawID=LA04C007009",
    "sourceLabel": "中央銀行：銀行業辦理外匯業務管理辦法（考題相關歷史版本）"
  },
  "ex-control-48-2-40": {
    "text": "銀行不能等簽了遠期契約才第一次查證客戶是否真有外匯收支需求，訂約時就應查核，交割時照規定也要查核。選項寫「訂約後、交割前」漏掉了成立契約之前／當下的必要程序。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAllPrint?LawID=LA04C007009",
    "sourceLabel": "中央銀行：銀行業辦理外匯業務管理辦法（考題相關歷史版本）"
  },
  "ex-control-48-2-48": {
    "text": "委託人沒指定用途，不代表他把所有投資權限都交給信託業。法律列有現金、存款、公司債和短期票券等法定運用範圍；上市上櫃股票不在這個通常清單，另經主管機關核准的情形另論。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=32",
    "sourceLabel": "信託業法第32條"
  },
  "ex-control-49-1-3": {
    "text": "銀行法的貼現以遠期匯票或本票這類合格商業票據為標的，才能先扣從現在到到期的利息再把餘款交給客戶。即期支票不是這題所說遠期匯票、本票的一類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條"
  },
  "ex-control-49-1-22": {
    "text": "題目考資本警訊的即時通報：淨值低於專撥營運資金的三分之二時，應把財報和虧損原因報主管機關，不能等跌到三分之一才報。專撥營運資金是這個選項的比較基準，不可和累積虧損另一款混算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=35",
    "sourceLabel": "信用卡業務機構管理辦法第35條"
  },
  "ex-control-49-1-34": {
    "text": "銀行在上架前要讓商品審查小組審查，並把客戶風險承受程度和商品風險等級作比對。專責法令諮詢小組不是這條點名的上架審查組織，不能因為商品也涉及法律，就把兩種任務混在一起。",
    "source": "https://law.fsc.gov.tw/LawContentHistory.aspx?hid=264&id=GL000328",
    "sourceLabel": "金管會：金融服務業確保金融商品或服務適合金融消費者辦法（歷史版）"
  },
  "ex-control-49-1-36": {
    "text": "兩件工作要能互相檢查，就不能全部交同一人。讓員工兼掌相衝突的職責，容易發生他自己核准、又自己檢查的情況；資訊共享與辨識風險則是框架鼓勵的內控建設。",
    "source": "https://www.bis.org/publ/bcbsc131.pdf",
    "sourceLabel": "巴塞爾銀行監理委員會：銀行內控架構原則（1998）"
  },
  "ex-control-49-2-3": {
    "text": "看選項是不是 COSO 框架的正式構成，而不是只看它是否對內控有幫助。風險評估、控制活動和資訊溝通都是正式要素；內部稽核可參與監督，但「稽核功能評估」本身並不是同層的要素。",
    "source": "https://www.coso.org/internal-control",
    "sourceLabel": "COSO：Internal Control–Integrated Framework（2013）"
  },
  "ex-control-49-2-26": {
    "text": "本金超過約定的清償期三個月又沒有清償，通常進入逾期放款定義。題目考一般時間門檻；如果銀行更早就訴追或處分擔保品，也不能因還沒滿三個月就一律不列。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第7條"
  },
  "ex-control-49-2-29": {
    "text": "本票的「發票年月日」是應記載事項，不是可任由經辦人員省略的欄位。題目寫的是完全沒有填寫，不能拿沒填到期日有時可視為見票即付的規定來補發票日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=120",
    "sourceLabel": "票據法第120條"
  },
  "ex-control-49-2-34": {
    "text": "「指定銀行」是外匯業務資格，不是金融機構只向同業公會登記會員就有的身分。依外匯業務管理辦法是向中央銀行申請，而不是財政部或內政部。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C007012",
    "sourceLabel": "中央銀行：銀行業辦理外匯業務管理辦法"
  },
  "ex-control-49-2-42": {
    "text": "題目問的是投資總額限制的計入對象。政府發行的公債與國庫券、央行可轉讓定存單在規定裡是排除項目；一般金融債券則要計入，不能只看到都有「債券」就把它當公債。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006590",
    "sourceLabel": "銀行局：商業銀行投資有價證券種類及限額規定第3點"
  },
  "ex-control-49-2-46": {
    "text": "事實發生後的下一天開始算，留兩個營業日向主管機關申報。信用卡的通知期限、信託財務報告的申報期都不是本題；這裡針對的是重要契約或業務計畫重要內容的變更。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=39",
    "sourceLabel": "信託業法第39條"
  },
  "ex-control-49-2-57": {
    "text": "財富管理的出發點是替客戶理解整體資產和負債，再按需求提供規劃和建議。產品銷售可以是服務的一部分，但如果把替本行其他部門推產品當成主要目的，就和題目所問的客戶本位角色不同。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "金管會：銀行辦理財富管理業務應注意事項"
  },
  "ex-control-49-2-62": {
    "text": "證券經紀是為客戶完成買賣，所以本法分類包括買賣的行紀、居間與代理。託管是代保管資產的功能，不能只因它也碰到有價證券，就列為這題問的證券經紀行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=15",
    "sourceLabel": "證券交易法第15條"
  }
});

// Sourced individual explanations, fifth published collection: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-45-1-7": {
    "text": "承攬人對這棟不動產有工程報酬債權，可以請定作人辦理抵押權登記來擔保；不是工程款一到期，承攬人就能逕自把房屋過戶或拍賣。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=513",
    "sourceLabel": "民法第513條"
  },
  "ex-credit-45-1-10": {
    "text": "從繼承開始日往回算兩年，繼承人從被繼承人取得的贈與，清償繼承債務時原則上視為所得遺產。該物已移轉或滅失時，也不必然歸零，要依法以贈與時價值計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=1148-1",
    "sourceLabel": "民法第1148-1條"
  },
  "ex-credit-45-1-18": {
    "text": "兩次減價拍賣仍未拍定且無債權人承受，法院應在第二次減價拍賣期日終結後十日內公告。題目問的是公告之後，買方有三個月可依原條件表示應買。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-45-1-19": {
    "text": "要和其他債權人分配，通常須在拍賣或變賣終結，或依法交債權人承受的前一日以前，以書狀聲明。逾期不是一律喪失債權，通常只能就依規定分配後的餘額受償。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=32",
    "sourceLabel": "強制執行法第32條"
  },
  "ex-credit-45-2-9": {
    "text": "房貸把銀行撥交的金錢交由借款人使用，未來返還相同數額的錢，屬消費借貸。房屋是另外設定的擔保，不是銀行把房屋借給客戶使用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=474",
    "sourceLabel": "民法第474條"
  },
  "ex-credit-45-2-12": {
    "text": "持續發生、又未定期間的債務，仍可成立有效保證。法律給保證人的是通知債權人終止的權利，終止後的新債不再保證，不是讓整份保證從開始就無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=754",
    "sourceLabel": "民法第754條"
  },
  "ex-credit-45-2-70": {
    "text": "拿本票裁定聲請執行後，若債務人沒有可執行財產，或執行後仍有未清償部分，法院可依規定發給債權憑證。它記載尚未受償，並非保證立刻收得到錢。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=27",
    "sourceLabel": "強制執行法第27條"
  },
  "ex-credit-45-2-73": {
    "text": "要先確定不動產已查封，再鑑定價值並讓債權人、債務人對底價表示意見，才由法院核定底價並安排拍賣。鑑價是底價的參考，不等於拍賣條件已決定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法第77、80條"
  },
  "ex-credit-45-2-74": {
    "text": "法院對已登記的不動產要通知登記機關做查封登記。若通知先到登記機關，即使現場程序還沒做，仍可先發生查封效力，並非一定要等到張貼封條。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=76",
    "sourceLabel": "強制執行法第76條"
  },
  "ex-credit-45-2-79": {
    "text": "特別拍賣期內沒有應買或承受，債權人也沒有及時聲請另估或減價再拍，法律視為撤回對該不動產的執行。撤回的是這項執行，不代表債務跟著消失。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-45-2-80": {
    "text": "主債務人的債務與保證責任有單向連動：對主債務人的時效中斷，會及於保證人；只有對保證人為中斷行為，不會反過來使主債務人的時效中斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=747",
    "sourceLabel": "民法第747條"
  },
  "ex-credit-46-1-7": {
    "text": "原則上租賃物已交付且承租人仍占有，所有權移轉後租約仍可對受讓人主張。例外是未公證的不動產租約逾五年或沒訂期限，這兩種才不適用該原則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=425",
    "sourceLabel": "民法第425條"
  },
  "ex-credit-46-1-8": {
    "text": "抵押設定後才在土地上蓋房，法院在必要時可把土地和房屋一起拍賣。但銀行原來抵押的是土地，優先從土地價金受償；房屋併拍不等於房屋也被抵押。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=877",
    "sourceLabel": "民法第877條"
  },
  "ex-credit-46-1-9": {
    "text": "解除契約和賠償損害不是二選一。解除主要處理契約關係及已受領給付如何返還；若另外符合損害賠償要件，不能僅因契約已解除就拒絕請求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=260",
    "sourceLabel": "民法第260條"
  },
  "ex-credit-46-1-10": {
    "text": "保證原來有固定的清償到期日，銀行不能未經保證人同意，自己延長主債務期限後仍要求他承擔同樣責任。這題的前提是定期債務加上保證人未同意延期。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=755",
    "sourceLabel": "民法第755條"
  },
  "ex-credit-46-1-17": {
    "text": "當務之急是阻止拆除抵押物，保全的是要求別做某項行為，而不是立即把錢扣下來。此類非金錢請求用假處分；假扣押通常保全日後的金錢執行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=532",
    "sourceLabel": "民事訴訟法第532條"
  },
  "ex-credit-46-1-18": {
    "text": "一般查封動產在法院認為適當等情況，可暫由債務人保管；但有價證券和貴重物品被排除。不能把一般保管例外套到題目的證券上。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=59",
    "sourceLabel": "強制執行法第59條"
  },
  "ex-credit-46-1-19": {
    "text": "只有普通債權不會自動有資格參與分配；一般須另有執行名義並附上。對執行標的物有擔保物權或優先受償權者，可依法用權利證明文件聲明，不能把這例外套到普通債權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=34",
    "sourceLabel": "強制執行法第34條"
  },
  "ex-credit-46-1-41": {
    "text": "付款不足以清償全部債務時，民法明定先抵費用，再抵利息，最後才抵本金。這條沒有明文把違約金排進這個順序，作答不能擅自把它當成利息或費用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=323",
    "sourceLabel": "民法第323條"
  },
  "ex-credit-46-2-15": {
    "text": "拿動產作擔保，並把占有交給債權人，債權人才能就該動產價金優先受償，這是動產質權。只說要用某物作保、卻沒有移交占有，不符合這種設立方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法第884、885條"
  },
  "ex-credit-46-2-69": {
    "text": "法院准許拍賣特定抵押物或質物的裁定，效力只及於裁定所指的擔保物。即使拍賣價金不足，也不能用同一份裁定扣押債務人的其他財產。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法第4、6條"
  },
  "ex-credit-46-2-71": {
    "text": "銀行想保全的是將來收回一筆錢，所以用假扣押，先避免財產被移轉而使金錢判決難以執行。它不是最後清償，仍須有後續本案或執行程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=522",
    "sourceLabel": "民事訴訟法第522條"
  },
  "ex-credit-46-2-72": {
    "text": "簡易程序的第一審裁判，上訴或抗告是由管轄地方法院的合議庭審理。不能只照一般民事案件的印象，把「第二審」直接等同於高等法院。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-1",
    "sourceLabel": "民事訴訟法第436-1條"
  },
  "ex-credit-46-2-74": {
    "text": "初次拍賣加兩次減價拍賣都未拍定，又沒有債權人承受，便進入公告應買的特別拍賣，不是直接無限次再降價，也不是立刻把債務消掉。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-46-2-75": {
    "text": "銀行起訴時主張借款存在，這是對銀行有利的事實，原則上由銀行提出借貸契約、撥款紀錄等證據。債務人只是否認借款，不能使銀行免除舉證責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=277",
    "sourceLabel": "民事訴訟法第277條"
  },
  "ex-credit-46-2-76": {
    "text": "私下簽和解契約，就算雙方受到契約拘束，也不能直接拿它查封。法院依法成立的和解、調解，或另外符合可執行要件的公證文書，才屬不同情況。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條"
  },
  "ex-credit-47-1-7": {
    "text": "如租金等法定孳息，須是抵押物遭扣押後且抵押人仍可收取的部分，才可能被抵押權效力涵蓋。扣押前可收取的租金不在內；對付租金的人主張時還有通知要件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=864",
    "sourceLabel": "民法第864條"
  },
  "ex-credit-47-1-8": {
    "text": "若主債務是因當事人欠缺行為能力而無效，保證人若明知仍願意保證，法律讓該保證例外有效。不能擴張成知道任何無效原因都能成立保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=743",
    "sourceLabel": "民法第743條"
  },
  "ex-credit-47-1-9": {
    "text": "法律對租金、利息等按年或更短期間反覆到期的債權，採每期五年時效。重點是分別從各期可以請求時起算，不是等所有期數累積後才一次算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=126",
    "sourceLabel": "民法第126條"
  },
  "ex-credit-47-1-10": {
    "text": "抵銷要的是彼此互負債務。若其中一方本來約好要向第三人給付，不能拿這筆應付第三人的債務去抵另一方欠自己的錢，否則會改變第三人原本可得到的給付。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=341",
    "sourceLabel": "民法第341條"
  },
  "ex-credit-47-1-17": {
    "text": "小額程序法院依被告意願准許分期或緩期時，可以同時寫明逾期未履行的加給金額。原判應給金額或價額的三分之一只是上限，不是逾期一律加三分之一。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-22",
    "sourceLabel": "民事訴訟法第436-22條"
  },
  "ex-credit-47-1-18": {
    "text": "拍定或付清價金並非取得所有權的時間點。依強制執行法，買受人領到法院給的權利移轉證書當天取得不動產所有權，債權人承受亦同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=98",
    "sourceLabel": "強制執行法第98條"
  },
  "ex-credit-47-1-19": {
    "text": "債權人要另估或減價再拍，應在特別拍賣期限內、還沒有人應買前提出。這樣法院才能在尚無買受表示時改走別的拍賣條件，不能等期間結束再補救。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-47-2-69": {
    "text": "二十天從支付命令依法送達後算；不在期限內提出異議，支付命令可以作為執行名義。能執行不等於它和確定判決有完全一樣的效力。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法第516、521條"
  },
  "ex-credit-47-2-71": {
    "text": "一般財產權訴訟在五十萬元以下，包括剛好五十萬元，適用簡易程序。請求清償票款屬條文另外列的類型，不必先用五十萬元這個一般門檻判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=427",
    "sourceLabel": "民事訴訟法第427條"
  },
  "ex-credit-47-2-73": {
    "text": "繼承人原則上承受被繼承人的財產權利義務，但清償債務原則上只以繼承所得遺產為限。這是「承受範圍」與「清償責任上限」兩回事，不是只拿財產、不承受債務。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=1148",
    "sourceLabel": "民法第1148條"
  },
  "ex-credit-47-2-74": {
    "text": "單純的私人和解契約有契約效力，不當然有執行名義；債務人不履行，通常要另取得可執行文件。法院和解筆錄或具有逕受強制執行約款的合格公證書是不同情形。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條"
  },
  "ex-credit-47-2-75": {
    "text": "可以把效力想成從主債務往保證延伸：對主債務人的中斷行為會及於保證人。光催保證人或對他做中斷行為，不能反過來保住對主債務人的時效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=747",
    "sourceLabel": "民法第747條"
  },
  "ex-credit-47-2-76": {
    "text": "原告到庭、被告經合法通知仍無正當理由未到，原告可聲請一造辯論判決。法院仍要檢查法定障礙並審理證據，並非被告缺席銀行就自動勝訴。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法第385、386條"
  },
  "ex-credit-47-2-77": {
    "text": "這一不動產公告的特別拍賣期間內無人應買或承受，債權人也未及時要求另估或減價再拍，視為撤回對這件不動產的執行，不是法院判定原債權不存在。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-48-1-17": {
    "text": "本題問一般財產權案件，不是另外列明無論金額都適用簡易程序的類型。因此用訴訟標的金額或價額五十萬元以下的門檻，不用小額程序的金額門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=427",
    "sourceLabel": "民事訴訟法第427條"
  },
  "ex-credit-48-1-18": {
    "text": "第一次拍賣沒有人買或承受，再行拍賣的期日須距公告日至少十日、最多三十日。不要把第一次拍賣公告通常至少十四日的規定套到再拍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=93",
    "sourceLabel": "強制執行法第93條"
  },
  "ex-credit-48-1-19": {
    "text": "銀行存款對存戶來說是對銀行的金錢債權，不是存戶擁有金庫裡的某疊鈔票。因此法院對銀行發扣押命令處理第三人債權，不走查封現金等動產程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=115",
    "sourceLabel": "強制執行法第115條"
  },
  "ex-credit-48-2-69": {
    "text": "在第二次減價拍賣仍未拍定、也沒有債權人承受後，法院公告接受按原條件應買。買方有三個月提出表示；這段時間從公告日起算，不是從第一次流標起算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-48-2-71": {
    "text": "依法在法院成立的訴訟上和解或調解，具和確定判決相同的效力。重點是法院程序中依法成立並記明於筆錄，私人寫下的和解不能直接比照。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法第380、416條"
  },
  "ex-credit-48-2-74": {
    "text": "銀行聲請的是許可拍賣特定抵押物，依法由拍賣物所在地法院管轄。房地在臺中，就向臺中地方法院聲請，不看銀行總行或借款人、保證人的住所。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010008&flno=72",
    "sourceLabel": "非訟事件法第72條"
  }
});

// Sourced individual explanations, sixth published collection: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-59-law-32": {
    "text": "信託財產用於合格存款時，不能一律說不在存款保險範圍。依法獨立辨識與歸戶的信託存款，和銀行把自己的資金存起來不同；投資基金等非存款標的，則不能只因透過銀行辦理就當成存款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380040&flno=5",
    "sourceLabel": "存款保險條例施行細則第5條"
  },
  "ex-trust-59-law-43": {
    "text": "證券商依法須換照、完成指定網站的營業項目登錄、備妥賠償準備金及信託公會同意入會等證明後，才能開辦。題目把入會對象寫成銀行公會；證券商兼營的是信託業務，這裡應是信託公會。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380205&flno=6",
    "sourceLabel": "投信、投顧及證券商兼營信託業務管理辦法第6條"
  },
  "ex-trust-60-law-32": {
    "text": "主管機關函令規定，銀行兼營信託所指撥的營運資金，可以充當信託業法上的賠償準備金；作用是為受託責任提供保障，不等同中央銀行對銀行吸收存款另要求的存款準備金。",
    "source": "https://acc.trust.org.tw/law/view/5746",
    "sourceLabel": "財政部台財融（四）第90743323號函"
  },
  "ex-trust-61-law-30": {
    "text": "銀行兼營信託，須指撥一筆專款的營運資金；主管機關函令所定至少新臺幣五千萬元。不要把銀行兼營的專款，和專營信託公司的整體實收資本額混在一起。",
    "source": "https://acc.trust.org.tw/law/view/5746",
    "sourceLabel": "財政部台財融（四）第90743323號函"
  },
  "ex-trust-61-law-40": {
    "text": "證券商這項兼營業務若因業務或財務嚴重惡化而不能清償債務，主管機關可依本條廢止許可。其他選項就算可能違反某些信託規則，也不是題幹所問的這一條所列事由。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380205&flno=12",
    "sourceLabel": "投信、投顧及證券商兼營信託業務管理辦法第12條"
  },
  "ex-trust-62-law-3": {
    "text": "意定信託是以當事人的意思設立，例如締約、立遺囑或依法作公益宣言；法定信託則是法律直接賦予效果。例如信託已消滅但財產未交接，法律暫時視為存續，不表示當事人新成立了一個信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=66",
    "sourceLabel": "信託法第66條"
  },
  "ex-trust-62-law-4": {
    "text": "信託成立時要交付的是有財產價值、可依法移轉或處分的權利。債權是可向別人請求給付的權利；純債務是自己欠別人，不能反過來當成一項交給受託人管理的財產權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-62-law-6": {
    "text": "債權人應向法院聲請撤銷有害其權利的信託行為。信託並不因有害債權就當然無效，法院撤銷也不等於將信託財產直接判歸該債權人所有。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=6",
    "sourceLabel": "信託法第6條"
  },
  "ex-trust-62-law-9": {
    "text": "能例外享有利益的情形，是受託人與他人同為受益人。一起管理財產的共同受託人、一起交付財產的共同委託人，都不是題目所問的共同受益關係。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=34",
    "sourceLabel": "信託法第34條"
  },
  "ex-trust-62-law-11": {
    "text": "撤銷權有兩個不同起點：受益人知道撤銷原因後一年，以及處分發生後十年外限。這題四個選項都從處分時算，所以要選十年，不是套用「知道後的一年」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=19",
    "sourceLabel": "信託法第19條"
  },
  "ex-trust-62-law-12": {
    "text": "法律容許的情形包括受益人書面同意並依市價取得、在集中市場競價取得，或有不得已事由而經法院許可。只拿委託人的書面同意，不符合第一種例外，也不能替代受益人的同意。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=35",
    "sourceLabel": "信託法第35條"
  },
  "ex-trust-62-law-14": {
    "text": "公益信託由主管該公益目的的機關監督，例如教育公益由相應教育機關處理。不能因所有信託都涉及信託法，就把公益信託監督一概交給法院或金融主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=72",
    "sourceLabel": "信託法第72條"
  },
  "ex-trust-62-law-15": {
    "text": "主管機關看的是信託要推動的公益事項。若以推展教育領域的學術研究為目的，本題應向教育部申請設立與受託人許可；涉及信託並不表示一律要向法務部申請。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0010004&flno=2",
    "sourceLabel": "教育業務公益信託許可及監督辦法第2條"
  },
  "ex-trust-62-law-17": {
    "text": "沒有另行約定時，先找享有全部信託利益的受益人；下一順位才是委託人或他的繼承人。不是先把財產給國庫，也不是直接把第二順位換成受益人的繼承人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=65",
    "sourceLabel": "信託法第65條"
  },
  "ex-trust-62-law-18": {
    "text": "受託人更換時，原受託人整理結算與報告，會同受益人或信託監察人把財產交給新受託人。監察人參與交接，不表示財產歸他；每期編信託財產目錄與收支表也是受託人的工作。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=50",
    "sourceLabel": "信託法第50條"
  },
  "ex-trust-62-law-19": {
    "text": "這筆房地信託須完成所有權移轉登記；只交鑰匙或移轉占有不夠。移轉後應由受託銀行依信託目的對外出租及收租，原所有人或享有收益的配偶都不能只靠原本身分對外處分。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-62-law-20": {
    "text": "遺囑信託是透過立遺囑成立，須符合民法遺囑能力規定，未滿十六歲不能立遺囑。生前與人簽約、只約定死亡時才生效，仍是契約信託，不因生效時間就變成遺囑。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=1186",
    "sourceLabel": "民法第1186條"
  },
  "ex-trust-62-law-21": {
    "text": "條文對專營信託業要求的是股份有限公司，不是有限公司或無限公司。取得主管機關許可兼營信託的機構，才是這項組織形式要求的例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=10",
    "sourceLabel": "信託業法第10條"
  },
  "ex-trust-62-law-22": {
    "text": "設立信託公司時，發起人和股東的出資以現金為限。公司正式開業後可以依准許項目管理股票或公債，和設立時能不能用股票或公債繳股款，是兩個問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=3",
    "sourceLabel": "信託業設立標準第3條"
  },
  "ex-trust-62-law-23": {
    "text": "原則上同一人或同一關係人持股，不得超過該信託公司已發行股份的百分之二十五。題目問一般上限，不能把法規對特定發起人或股東的放寬條件當作每個人都適用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=6",
    "sourceLabel": "信託業設立標準第6條"
  },
  "ex-trust-62-law-25": {
    "text": "信託業執行受託事務時，須忠於受益人的利益；銀行自己的獲利、人員權益或其他業務拓展，不是這一信託的決策目標。這是在區分忠實義務與銀行一般的經營目標。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=22",
    "sourceLabel": "信託業法第22條"
  },
  "ex-trust-62-law-26": {
    "text": "原則上不能以信託財產購買利害關係人發行的股票，避免受託人拿客戶財產照顧自己人。契約約定沒有運用決定權者有另外的例外及告知義務；放款、保本保息也不能因題幹未詳述就當作允許。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=25",
    "sourceLabel": "信託業法第25條"
  },
  "ex-trust-62-law-27": {
    "text": "只有以開發為目的的土地信託，才有題目所問的借款例外：依契約約定，經全體受益人同意，或依法由受益人會議作成決議。一般為投資、管理或處分財產而設的信託不能套用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=26",
    "sourceLabel": "信託業法第26條"
  },
  "ex-trust-62-law-28": {
    "text": "甲持有乙百分之六股份，達百分之五門檻，屬乙的利害關係人。所以乙把信託錢存在甲處，不是毫無限制；依約定或事先告知受益人並取得其書面同意等法定程序，才可能辦理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=27",
    "sourceLabel": "信託業法第27條"
  },
  "ex-trust-62-law-29": {
    "text": "董事長是銀行的負責人，依法屬利害關係人。只持有銀行百分之三股份，未達百分之五的門檻，銀行對外持股百分之三也不合另一款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=7",
    "sourceLabel": "信託業法第7條"
  },
  "ex-trust-62-law-31": {
    "text": "信託業的盈餘公積準用銀行法：稅後先依法提列三成，法定盈餘公積未達資本總額時，現金盈餘分配才有不得超過資本總額百分之十五的限制。達到資本總額後，條文並未改成百分之三十的分配上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=50",
    "sourceLabel": "銀行法第50條"
  },
  "ex-trust-62-law-32": {
    "text": "銀行兼營信託時，應另外指撥營運資金，依主管機關函令不得低於新臺幣五千萬元。這是銀行兼營業務的指撥額，不是新設專營信託公司的最低實收資本額。",
    "source": "https://acc.trust.org.tw/law/view/5746",
    "sourceLabel": "財政部台財融（四）第90743323號函"
  },
  "ex-trust-62-law-33": {
    "text": "現金或政府債券的形式都正確，錯在繳存對象：賠償準備金是繳存中央銀行，不是財政部。委託人或受益人依法對該筆準備金有優先受償權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=34",
    "sourceLabel": "信託業法第34條"
  },
  "ex-trust-62-law-34": {
    "text": "禁止對委託人或受益人詐欺、虛偽或誤導，違法時由行為負責人依法負刑責。本題對應一年以上七年以下有期徒刑，或科或併科一千萬元以下罰金；不能選其他違規行為的刑度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=49",
    "sourceLabel": "信託業法第49條"
  },
  "ex-trust-62-law-35": {
    "text": "每三個月一次的信託財產評審，結果報給董事會。這不同於依契約對委託人或受益人提交的定期會計報告，也不是向股東會公開每筆財產評審結果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-trust-62-law-37": {
    "text": "主管機關不只能查信託業本身，也能在必要範圍依法查關係人或相關人；「限於信託業本身」把可查範圍縮得太窄。信託業依信託業法第42條準用銀行法的檢查和提報規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=45",
    "sourceLabel": "銀行法第45條"
  },
  "ex-trust-62-law-39": {
    "text": "風險揭露及營運範圍等管理辦法由主管機關制定或依法核定，不是信託公會可以自行定案。公會即使擬訂部分自律或作業規範，也不會變成法規授權的主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=18-1",
    "sourceLabel": "信託業法第18-1條"
  },
  "ex-trust-62-law-40": {
    "text": "信託業沒有運用決定權時，會計原則讓信託資產後續評價可以按原入帳成本處理。「最高價」「最低價」是用市價挑高低，並不是這項成本例外；題目用「得」也不是說一概只能用成本。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020540",
    "sourceLabel": "金管會《信託業會計處理原則》"
  },
  "ex-trust-62-law-41": {
    "text": "公會的自律處置包括糾正、停止會員的部分或全部權益，也可以呈報主管機關。違約金的規定是新臺幣二萬元以上、一百萬元以下，所以把最低額寫成二十萬元就錯了。",
    "source": "https://acc.trust.org.tw/disciplinefiles/10840389000004.pdf#page=3",
    "sourceLabel": "信託業商業同業公會會員自律公約第16條"
  },
  "ex-trust-62-law-42": {
    "text": "一般須依主管機關許可後的期限換照並辦理登錄。有正當理由仍須在期限到來前提出展延，核准得延六個月，以一次為限；不是逾期後自動延長。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380205&flno=6",
    "sourceLabel": "投信、投顧及證券商兼營信託業務管理辦法第6條"
  },
  "ex-trust-62-law-43": {
    "text": "簽約後十日內公告的是委託人資料、受託財產的種類及數量，以及收益如何計算、分給誰、何時及如何分配等。政黨歷史或背景介紹不在這批法定公告事項，與年度終了後的公告也不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310030&flno=3",
    "sourceLabel": "信託業辦理政黨政治團體財產信託公告辦法第3條"
  },
  "ex-trust-62-law-44": {
    "text": "甲生前已與銀行簽約，信託成立方式來自雙方契約，所以是契約信託。約定甲死亡時才生效，只改變生效時間；女兒是約定受益人，也不是甲本人享有利益的自益信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=2",
    "sourceLabel": "信託法第2條"
  },
  "ex-trust-62-law-45": {
    "text": "起初交付有價證券，不代表中途必須永遠保留證券形態。受託人依約出售證券換得現金，只要是管理或處分信託財產所取得，這筆現金仍可留在信託內。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=9",
    "sourceLabel": "信託法第9條"
  },
  "ex-trust-62-law-46": {
    "text": "受託人把收入依類別扣掉成本、必要費用及損耗，再計算受益人的所得額；通常由受益人併入所得發生年度申報。替別人算，不表示受託人一定是該筆所得的納稅義務人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-62-law-47": {
    "text": "個人捐贈或加入符合法規的公益信託，捐贈額可列舉扣除，但這題的上限是綜合所得總額百分之二十。不能把捐款對象帶有「公益」的名義，直接當成每筆捐贈都可以全數扣除。",
    "source": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/deduction/2PENnej",
    "sourceLabel": "財政部稅務入口網：綜合所得稅捐贈扣除"
  },
  "ex-trust-62-law-48": {
    "text": "把錢設成信託但只用來照顧自己的退休生活，沒有把信託利益送給別人。若原先屬自益、後來改給父母，或加錢使子女的信託利益增加，就要另依他益贈與判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=5-1",
    "sourceLabel": "遺產及贈與稅法第5-1條"
  },
  "ex-trust-62-law-49": {
    "text": "房屋作為信託財產，在信託關係存續期間由受託人負房屋稅納稅義務。受益人可能拿到租金，但享有租金利益不會把房屋稅的法定納稅人改成受益人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340102&flno=4",
    "sourceLabel": "房屋稅條例第4條"
  },
  "ex-trust-62-law-50": {
    "text": "題目問的是後續計算土地漲價時的原地價。遺囑信託一開始就把土地列為信託財產，依規定採遺囑人死亡日當期的公告土地現值，不是後來何時辦繼承、信託登記或交付土地的數值。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340096&flno=31-1",
    "sourceLabel": "土地稅法第31-1條"
  }
});

// Sourced individual explanations, sixth published collection: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-1": {
    "text": "期限以一年、七年作分界：一年整仍是短期，八年已超過七年，屬長期，不是中期。履約保證不用先把錢撥給客戶，但銀行承擔代償風險，仍是授信。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=5",
    "sourceLabel": "銀行法第 5 條"
  },
  "ex-control-45-1-21": {
    "text": "小額中小企業的短期徵信本來就會看保證人信用及產銷、損益。改辦中長期時，要多看企業未來如何營運，例如建廠或擴充計畫，不能只看既有業績。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 22 條（106 年版）"
  },
  "ex-control-45-2-3": {
    "text": "自行查核讓單位平常就能檢視業務流程，例如由非原經辦人複核交易。它和獨立內稽並行，但不能等內稽來時才發現平日作業缺失。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL053396&lno=14",
    "sourceLabel": "金融控股公司及銀行業內部控制及稽核制度實施辦法第 14 條"
  },
  "ex-control-45-2-29": {
    "text": "進口押匯時，銀行先墊付貨款，進口商再向銀行清償，因此屬於直接授信。只開出信用狀、替本票保證或擔任承兌人時，則是先承諾付款而非先撥款。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10、12、15 條（112 年版）"
  },
  "ex-control-45-2-30": {
    "text": "企業中長期授信的考點是看未來能否還款。總授信達 2 億元時，徵信除既有資料，還要看預估現金流等資料；過去獲利不等於往後每期都有現金還貸。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16、22 條（106 年版）"
  },
  "ex-control-45-2-68": {
    "text": "正常是第一類，其後依收回難度依序是「應予注意」「可望收回」「收回困難」「收回無望」；所以可望收回是第三類，不是看第 4 條條列順序誤選第二類。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=3",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 3、4 條"
  },
  "ex-control-46-1-4": {
    "text": "「每日 1%」從主管機關所給期限屆滿後起算，不是從處罰作成日開始。逾期到三十日仍未繳，是移送強制執行的節點，不是到那時才開始計滯納金。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=66",
    "sourceLabel": "金融控股公司法第 66 條"
  },
  "ex-control-46-1-26": {
    "text": "週轉貸款、透支、出口押匯會動用銀行資金。開發國外信用狀只是銀行先承諾在條件符合時付款，並非開狀當下就把款貸給進口商。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 11、12、15 條（112 年版）"
  },
  "ex-control-46-1-46": {
    "text": "換人或變更股權都可能立刻改變借款人是否是利害關係人，因此兩種變動均須隨時更新。不是每季才整理；授信查詢結果也應記在書表供核准人查核。",
    "source": "https://law.banking.gov.tw/chi/NewsContent.aspx?msgid=1376",
    "sourceLabel": "金融監督管理委員會函釋：銀行業利害關係人授信管理"
  },
  "ex-control-46-1-48": {
    "text": "排除規則是列舉的：公營事業、以公債或國庫券作擔保、主管機關核准的政策專案都在其中。利害關係人合夥事業的遠期進口押匯，不會僅因是貿易融資就免計。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL074100&lno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第 3 條"
  },
  "ex-control-46-1-49": {
    "text": "合併後超限不等於銀行可自動增加額度。先有主管機關就資金計畫出具意見，銀行再作風險評估；符合條件才可自合併基準日起五年內沿用原總額度。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL052067&lno=3",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法第 3 條"
  },
  "ex-control-46-2-25": {
    "text": "開發信用狀的第一步是替客戶向受益人承諾有條件付款，不是直接發放資金；貼現是先買入未到期票據並付出款項，和出口押匯、週轉金貸款一樣屬直接授信。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 11、12、15 條（112 年版）"
  },
  "ex-control-46-2-30": {
    "text": "辦理消費性放款已有足額擔保時，銀行不能再把找連帶保證人當成核貸條件。規定看的是已有無足額保障，而不是銀行能否再多找一個還款人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=12-1",
    "sourceLabel": "銀行法第 12-1 條"
  },
  "ex-control-46-2-31": {
    "text": "這題以個人在金融機構的總授信衡量，不是單筆新增借款。達新臺幣 2,000 萬元要用最近年度所得稅或準則允許的所得證明核對，而不是只採申貸人自填收入。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 25 條（106 年版）"
  },
  "ex-control-46-2-68": {
    "text": "先辨識題目是沒有擔保的部分，再看已過清償期多久。超過六個月至十二個月屬「收回困難」（第四類）；可望收回通常對應無擔保逾期超過三個月至六個月。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=3",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 3、4 條"
  },
  "ex-control-46-2-71": {
    "text": "題目問的是最低提存標準，不是某家銀行實際提存數字。第二類最低 2%，不是 5%；第三到第五類分別為 10%、50%、100%，隨回收難度上升。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=5",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 5 條"
  },
  "ex-control-47-1-1": {
    "text": "「折扣後買入未到期票據」是貼現：客戶先拿到扣除利息後的金額，銀行日後收票面金額。承兌則是答應到期付款，不等於買入票據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=15",
    "sourceLabel": "銀行法第 15 條"
  },
  "ex-control-47-1-2": {
    "text": "這裡是計算自然人主要股東的持股，不是一般授信的同一關係人範圍。此條只把配偶、未成年子女的持股併入，父親不因是直系血親就併計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=32",
    "sourceLabel": "銀行法第 32 條"
  },
  "ex-control-47-1-4": {
    "text": "應把各子公司對同一法人的交易加總，達申報門檻後於每一季終了後三十日內申報並揭露。只算單一子公司或只在半年、年底申報，都會漏掉監理要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=46",
    "sourceLabel": "金融控股公司法第 46 條"
  },
  "ex-control-47-1-25": {
    "text": "徵信用的總授信金額不是把每種業務都照原額相加。準則允許扣除出口押匯等特定類別；貼現、透支及墊付國內應收帳款雖同屬週轉融資，並非此處列的扣除項。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16 條（106 年版）"
  },
  "ex-control-47-1-46": {
    "text": "找的是擔保授信用來比較有無優惠的「給款條件」。利率、擔保品及估值、保證人、期限和還本付息方式都列入；匯率不是這條列舉的條件。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL074100&lno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第 3 條"
  },
  "ex-control-47-1-47": {
    "text": "不是所有質借都可以從授信限額排除。一般存款擔保要看是不是授信銀行自己的存款；別家銀行的普通存單不能比照本行存款排除，央行可轉讓定存單則另有明文。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL074100&lno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第 3 條"
  },
  "ex-control-47-1-48": {
    "text": "本題只問無擔保授信額度如何核算。一般出口押匯可不納入；遠期進口押匯、貨物未實際進口的三角貿易信用狀，及未取貨物單據設質的進口押匯，是函釋點名的例外。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=11&datatype=etype&eadmin=1&edate=20040931&recordNo=3&sdate=20040901",
    "sourceLabel": "金管會 93 年進出口押匯授信函釋"
  },
  "ex-control-47-1-49": {
    "text": "足額要比較授信餘額與覈實估定的擔保價值。銀行能參考外部估價，但不能把它當成唯一判準；時價、折舊與變現難度仍要依規定審查。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=37",
    "sourceLabel": "銀行法第 37 條"
  },
  "ex-control-47-2-23": {
    "text": "貸週轉金、消費貸款或允許客戶透支時，銀行會動用資金。開信用狀是在符合條件時才承擔付款，因而是間接授信，而不是沒有承擔信用風險。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10、11、15 條（112 年版）"
  },
  "ex-control-47-2-28": {
    "text": "兩千萬元看的是個人在金融機構合計的授信金額。達門檻時，收入不能只看本人填報；要與報稅資料或準則所列其他所得證明核對。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 25 條（106 年版）"
  },
  "ex-control-47-2-30": {
    "text": "中長期週轉不是只估下一筆營收，而是要看較長期間的償債能力。總授信至少 2 億元時，企業應加送現金流量預估表等資料，供銀行檢查將來現金入帳是否足以應付還款。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16、22 條（106 年版）"
  },
  "ex-control-47-2-32": {
    "text": "沒有特別規定時，墊款返還請求權適用十五年一般時效。借款本金並非一律十年；利息是定期給付，各期有五年短期時效，不能和本金混在一起算。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法第 125、126 條"
  },
  "ex-control-48-1-2": {
    "text": "放款和透支是給客戶資金；保證雖不一定立即付款，仍使銀行承擔信用風險，所以也在授信定義中。證券經紀是代客買賣證券，不在這個法定列舉中。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=5-2",
    "sourceLabel": "銀行法第 5-2 條"
  },
  "ex-control-48-1-3": {
    "text": "題目問本法為金控監理所定義的金融機構，不是所有實際辦理金融業務的單位。證券金融公司、股份有限公司組織的保險業與票券金融公司均有納入，農漁會信用部不在此列。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=4",
    "sourceLabel": "金融控股公司法第 4 條"
  },
  "ex-control-48-1-4": {
    "text": "自用住宅及消費性貸款的保證契約，原則上自成立起最長十五年。除非保證人另有書面同意，不能只因貸款本身的期限較長，就把保證期間一併拉長。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=12-1",
    "sourceLabel": "銀行法第 12-1 條"
  },
  "ex-control-48-1-23": {
    "text": "三種貸款都有直接撥款；開國外信用狀則是銀行先給商家一項符合條件便會付款的承諾。先承諾、未直接撥貸，是本題分類關鍵。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10、15 條（112 年版）"
  },
  "ex-control-48-1-24": {
    "text": "先看聯徵中心已歸戶的未償餘額，再加本次申貸金額，才反映新案後的總授信。尚未動用的「額度」不等於未償「餘額」；特定授信另有可扣除規定。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16 條（106 年版）"
  },
  "ex-control-48-1-46": {
    "text": "容易混淆的是「匯率」與「利率」：法定授信條件列的是貸款利率，再加擔保和估值、保證人、貸款期限、還款方式，沒有把外匯匯率列進去。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL074100&lno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第 3 條"
  },
  "ex-control-48-1-48": {
    "text": "本題是同一「法人」且屬利害關係人的擔保授信，限額是該銀行淨值的 10%。2% 也是同條的數字，卻是同一自然人的限額，不適用於公司。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL074100&lno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第 3 條"
  },
  "ex-control-48-2-26": {
    "text": "透支讓客戶實際動用銀行的錢，所以即使不是一般撥款形式，仍是直接授信。保證、承兌和開發信用狀則是先提供支付承諾。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10、12、15 條（112 年版）"
  },
  "ex-control-48-2-31": {
    "text": "原則上，企業總授信達新臺幣 3,000 萬元，就要有會計師財務報表查核報告，不能只交自編報表。準則對新設企業有特定替代規定，題目問的是一般門檻。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 18 條（106 年版）"
  },
  "ex-control-49-1-1": {
    "text": "配偶、二親等內血親，以及配偶擔任負責人的企業，都能被併為同一關係人。三親等姻親不是「二親等內血親」，不能因同為親屬就套入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=33-3",
    "sourceLabel": "銀行法第 33-3 條"
  },
  "ex-control-49-1-2": {
    "text": "主管機關給的期限已過仍未繳，滯納金從逾期日起每日 1%。不是每隔兩天才收一次，也不是等到三十天移送強制執行才開始累計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=66",
    "sourceLabel": "金融控股公司法第 66 條"
  },
  "ex-control-49-1-4": {
    "text": "營業交易所生的應收商業票據可作為法定擔保。母公司出具的保證函看似也是一種保障，但不能直接視同銀行法列舉的銀行或經認可信用保證機構之保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=12",
    "sourceLabel": "銀行法第 12 條"
  },
  "ex-control-49-1-5": {
    "text": "「金融機構轉換為金控時」的申報點是有表決權股份超過 10%。不要套用金控設立後的 5% 申報門檻，也別和設立後擬跨越特定門檻時的事前核准混淆。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=16",
    "sourceLabel": "金融控股公司法第 16 條"
  },
  "ex-control-49-1-24": {
    "text": "有追索權表示買方若不付款，銀行仍可向讓與帳款的賣方追索，授信對象因此是賣方。買方是帳款債務人，但不因應付貨款就成為本題的借款對象。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 12、16 條（112 年版）"
  },
  "ex-control-49-1-25": {
    "text": "中長期融資達總授信 2 億元，要多看營運計畫與預估報表，例如未來的資金來源、去路及盈餘，目的是檢驗未來還款能力，不是只認列既有財務資料。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16 條（106 年版）"
  },
  "ex-control-49-1-26": {
    "text": "一般小額中小企業總授信在 600 萬元以下時，可簡化徵信範圍，但不是不用徵信。另有「1,500 萬元以下且十足擔保」這一有額外條件的路徑，不能和本題的無附帶條件門檻混為一談。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 22 條（106 年版）"
  },
  "ex-control-49-1-39": {
    "text": "A 到 C 是風險訊號，例如交易量暴增或有異常交易；D、E 也不能漏，還要確認銀行有沒有查核理專的機制、理專有沒有遵守員工行為準則。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623#page=9",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 12 條（銀行局條文對照表）"
  },
  "ex-control-49-2-23": {
    "text": "這不是所有新貸款都必須附表，而是企業中長期授信達總授信 2 億元的加強要求。現金流量預估表用來驗證何時有錢還款，不能只看帳面盈餘。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 16、22 條（106 年版）"
  },
  "ex-control-49-2-24": {
    "text": "達新臺幣 2,000 萬元的個人授信，銀行要用最近年度報稅或準則所列所得資料來查核收入；門檻按總授信，不按某筆借款或單一銀行額度。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則第 25 條（106 年版）"
  },
  "ex-control-49-2-68": {
    "text": "購屋、週轉房貸與現金卡是個人融資。墊付國內票款是企業把應收款項先變成可用資金，屬企業營運週轉，不是消費者貸款。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 12、14 條（112 年版）"
  }
});

// Sourced individual explanations, sixth published collection: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-45-1-4": {
    "text": "本題問的是「其他公司」成為金控子公司的過半數門檻：已發行有表決權股份或資本總額須超過五成。正好五成不夠，也不能把前面金融業依控制性持股認定的規則直接套過來。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=4",
    "sourceLabel": "金融控股公司法第4條"
  },
  "ex-credit-45-1-5": {
    "text": "金融機構把不良債權讓與後，原已對債務人或保證人取得的執行名義，可以由受讓人接續主張。這不會憑空創造新執行名義；原先對誰有、涵蓋哪些債權，仍要看原文件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380098&flno=11",
    "sourceLabel": "金融機構合併法第11條"
  },
  "ex-credit-45-1-11": {
    "text": "公司股份原則上可以轉讓，不能一般性地靠章程禁止或限制。依法另有特別限制時要另判斷，例如閉鎖性股份有限公司的設計，不用該例外反推普通公司的原則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=163",
    "sourceLabel": "公司法第163條"
  },
  "ex-credit-45-1-12": {
    "text": "重整計畫處理的是對公司的債權。公司重整完成，不等於保證人或共同債務人一併免責；債權人對這些第三人的權利不能只因公司完成重整就宣告全部消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法：公司重整章"
  },
  "ex-credit-45-1-20": {
    "text": "從法院收到破產聲請日起，一般應在七日內用裁定決定宣告或駁回。七日是法院處理這項聲請的法定期間，不是債務人宣告後繳清債務的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=63",
    "sourceLabel": "破產法第63條"
  },
  "ex-credit-45-1-22": {
    "text": "在缺少明文協議時，可用市場狀況、商品特性、成本利潤或事業行為在經濟上是否合理等跡象推斷合意。這些都要能說明是否共同限制競爭，不是對業者的行為做道德評價。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0150002&flno=14",
    "sourceLabel": "公平交易法第14條"
  },
  "ex-credit-45-1-23": {
    "text": "評議機構原則上看書面資料，也須給當事人合理期間陳述意見。書面為主不代表完全不准當面說明；是否有必要另行查詢或請人到場，由機構依規定處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=26",
    "sourceLabel": "金融消費者保護法第26條"
  },
  "ex-credit-45-1-24": {
    "text": "若已走其他法律的調處或調解但不成立，本題的六十日從不成立當天起算。這條規則和一般接到金融業申訴處理結果後的期間，起算事件不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=23",
    "sourceLabel": "金融消費者保護法第23條"
  },
  "ex-credit-45-1-25": {
    "text": "第一次取得客戶個人資料，不論用紙本、網路或其他方式，都屬蒐集。拿已取得的資料建檔、排序屬處理；把資料拿去實現某項用途，才要區分利用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=2",
    "sourceLabel": "個人資料保護法第2條"
  },
  "ex-credit-45-1-30": {
    "text": "是資產和營業收入各自都未達控制公司對應項目的 10% 才可免揭露。若只是一項低、另一項已達門檻，仍不能用這個例外；也不是用兩項平均去比。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400052",
    "sourceLabel": "關係企業報告書編製準則"
  },
  "ex-credit-45-1-36": {
    "text": "已依法登記的事業，實收資本額或出資額一億元以下，或經常僱用員工未滿二百，都可能符合中小企業認定。重點是「或」，不是兩項都必須同時符合。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0140003&flno=2",
    "sourceLabel": "中小企業認定標準第2條"
  },
  "ex-credit-45-2-18": {
    "text": "先用全部資產扣除全部負債，再對餘額乘二分之一，才是本題公開發行股票公司無擔保公司債的上限。不能直接拿資產總額的一半，也不等於公司債的全部上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=247",
    "sourceLabel": "公司法第247條"
  },
  "ex-credit-46-1-4": {
    "text": "金控法的「轉換」不只看股份如何移轉，也包括營業讓與。股份轉換只是其中一種方式，所以把整個法定名詞限縮成只有股份轉換是錯的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=4",
    "sourceLabel": "金融控股公司法第4條"
  },
  "ex-credit-46-1-5": {
    "text": "同業合併後若是不符一般法令，未延長的調整期限原則最多兩年。題目已排除特定授信規定，不能把那些案件的五年特例套到一般項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380098&flno=7",
    "sourceLabel": "金融機構合併法第7條"
  },
  "ex-credit-46-1-11": {
    "text": "公司不是股東的私人錢包；原則上不得把公司資金借給股東或他人。業務往來或短期資金融通是列明的例外；短期融通還要核對貸出公司淨值四成的上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=15",
    "sourceLabel": "公司法第15條"
  },
  "ex-credit-46-1-12": {
    "text": "裁定送達公司後，由重整人接手經營和管理、處分財產。重整人負責具體執行，重整監督人則有監督職責，兩個角色不能互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法：公司重整章"
  },
  "ex-credit-46-1-20": {
    "text": "別除權著眼的是特定財產上的擔保權。具備法定別除權的債權人，可以就該財產依法行使權利，不必和所有一般債權一起等破產分配。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=108",
    "sourceLabel": "破產法第108條"
  },
  "ex-credit-46-1-22": {
    "text": "題目要找的是同一產銷階段互相競爭的業者，例如競爭者共同約好價格。還必須足以影響市場供需；不是只要合作或上下游之間有契約就一定成立聯合行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0150002&flno=14",
    "sourceLabel": "公平交易法第14條"
  },
  "ex-credit-46-1-23": {
    "text": "期貨業原則上屬法規涵蓋範圍，但期貨交易所是法律特別排除的機構。題目是在分辨交易所與實際向客戶提供期貨服務的業者，不能看到「期貨」就一律選入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=3",
    "sourceLabel": "金融消費者保護法第3條"
  },
  "ex-credit-46-1-24": {
    "text": "申訴後接到金融服務業回覆，若不接受，從收到結果起六十日內申請評議。三十日則是金融服務業辦理申訴的期間，並非消費者收到回覆後的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=13",
    "sourceLabel": "金融消費者保護法第13條"
  },
  "ex-credit-46-1-25": {
    "text": "把資料交給子公司做另一項行銷活動，已經是把資料另作使用，不是只在原檔案中編輯、分類或儲存。屬於利用之後，還要另問是否有合法依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=2",
    "sourceLabel": "個人資料保護法第2條"
  },
  "ex-credit-46-1-26": {
    "text": "題庫選相對人同意。現行法若相對人沒有先同意，也須先合理告知並給他反對的機會；經告知仍不反對時可推定同意。文件能完整呈現並能日後查驗，也不能省略這層程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080037&flno=5",
    "sourceLabel": "電子簽章法第5條"
  },
  "ex-credit-46-1-30": {
    "text": "這份報告重點是控制公司和從屬公司彼此的關係、交易、背書保證及其他重大影響。一般銀行往來不因是一筆金融業務往來就成為這個報告的獨立必列項。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400052",
    "sourceLabel": "關係企業報告書編製準則"
  },
  "ex-credit-46-1-34": {
    "text": "員工人數不像看戶籍那樣取一個日點；依標準，用最近十二個月平均月投保人數反映經常僱用規模。不能把十二個月的人數直接累加，或只拿申請當月數字。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0140003&flno=5",
    "sourceLabel": "中小企業認定標準第5條"
  },
  "ex-credit-46-2-6": {
    "text": "非公務機關違法致個資權益受損時，須由機關自己證明沒有故意或過失，才可依但書免責。因此是推定過失，不是受害者要先證明行員的主觀過失，也不是無過失責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=29",
    "sourceLabel": "個人資料保護法第29條"
  },
  "ex-credit-46-2-70": {
    "text": "留置權、質權或抵押權所對應的是特定財產上的別除權。抵銷也可能不依破產分配，但理由是雙方互負債務而相抵，法源和別除權不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010006",
    "sourceLabel": "破產法第108、113條"
  },
  "ex-credit-46-2-77": {
    "text": "法院裁定重整後，相關財產爭議和執行依法當然停止，讓債權按重整程序處理。單是有人提出重整聲請不等於已裁定重整，不能把這兩個時點混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法：公司重整章"
  },
  "ex-credit-47-1-4": {
    "text": "同類對象的交易條件是比較基準，不能對金控的相關公司給更有利條件。本題的兩個數字各管一件事：全體董事三分之二以上出席，出席董事四分之三以上同意。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=45",
    "sourceLabel": "金融控股公司法第45條"
  },
  "ex-credit-47-1-5": {
    "text": "即使兩家金融機構是同一業別，只要合併後不符的是法條列舉的關係人等授信規定，就用五年的調整上限。兩年是同業合併通常適用的上限，本題並未問延長。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380098&flno=7",
    "sourceLabel": "金融機構合併法第7條"
  },
  "ex-credit-47-1-11": {
    "text": "重整人、發起人及監察人在執行各自法定職務的範圍內，視為公司負責人。只持有股票並不必然執行這些職務，所以單純股東不能一概算入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=8",
    "sourceLabel": "公司法第8條"
  },
  "ex-credit-47-1-12": {
    "text": "財務困難不是任何公司都能走這一套。公司先要公開發行股票或公司債，再看是否已停業或有停業之虞、且仍有重建可能，才能由公司或利害關係人聲請。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=282",
    "sourceLabel": "公司法第282條"
  },
  "ex-credit-47-1-20": {
    "text": "破產宣告不是債權人一送件就發生。法院原則上從收到聲請日起七日內以裁定決定准駁；這是法院處理聲請的期間，不是債務人提出異議的期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=63",
    "sourceLabel": "破產法第63條"
  },
  "ex-credit-47-1-21": {
    "text": "提供擔保的原因已消滅，才開始算返還期限；從翌日起有十年聲請。逾期提存物原則上歸國庫，不能從最早繳交擔保品的當天起算十年。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010012&flno=18",
    "sourceLabel": "提存法第18條"
  },
  "ex-credit-47-1-22": {
    "text": "簽定型化契約前應有合理期間讀完條款，法條將期間表述為三十日以內，不是所有行業、商品都一律給滿三十日；還應看主管機關對該類契約的特別規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=11-1",
    "sourceLabel": "消費者保護法第11-1條"
  },
  "ex-credit-47-1-23": {
    "text": "先向金融服務業申訴，業者須從收到申訴起三十日內處理並回覆。等收到不接受的結果，或期限內未處理，消費者才進入評議的六十日規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=13",
    "sourceLabel": "金融消費者保護法第13條"
  },
  "ex-credit-47-1-24": {
    "text": "說明的重點在消費者簽約要承擔什麼，例如交易成本、重要契約內容與可能風險。金融商品怎麼操作的學理不是本條要求一定揭露的法定項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=10",
    "sourceLabel": "金融消費者保護法第10條"
  },
  "ex-credit-47-1-25": {
    "text": "原有特定目的以外的利用要符合列舉條件，例如取得同意或有利於資料當事人。僅說這樣比較方便公司、對公司有利，不能把「有利於當事人」改成「有利於業者」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=20",
    "sourceLabel": "個人資料保護法第20條"
  },
  "ex-credit-47-1-26": {
    "text": "這題的身分是現任或曾任公務員，秘密又是因職務知悉或持有的工商秘密。無故洩漏時，法條所列有期徒刑上限為兩年；不能套一般業務保密義務的較短上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=318",
    "sourceLabel": "中華民國刑法第318條"
  },
  "ex-credit-47-2-80": {
    "text": "重整裁定前成立的對公司債權，和重整進行中為公司繼續經營、運作程序所生的重整債務不同。後者可依法優先清償，不必和先前的重整債權一起排。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=312",
    "sourceLabel": "公司法第312條"
  },
  "ex-credit-48-1-5": {
    "text": "先決定合併後原應用哪一種調整期限；如確有必要，再依法申請延長。延長只能一次、最多兩年，不是原期限到了就自動重算一次。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380098&flno=7",
    "sourceLabel": "金融機構合併法第7條"
  },
  "ex-credit-48-1-12": {
    "text": "沒辦變更登記的結果是不能用未登記的變更對抗第三人，不是所有內部行為一律無效。題目要分「變更在內部是否成立」和「能不能拿它拘束外人」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=12",
    "sourceLabel": "公司法第12條"
  },
  "ex-credit-48-1-23": {
    "text": "評議不能只口頭告訴當事人；應作成評議書並依法送達。題目問的是送達程序，準用民事訴訟法，而不是把整個評議程序變成民事訴訟。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=28",
    "sourceLabel": "金融消費者保護法第28條"
  },
  "ex-credit-48-1-24": {
    "text": "提供證券交易服務的業者和制定交易場所規則的交易所是不同機構。法條明確將證券交易所排除，因此不能因其名稱有證券就當成同一範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=3",
    "sourceLabel": "金融消費者保護法第3條"
  },
  "ex-credit-48-1-25": {
    "text": "境外做不等於排除臺灣個資法。法條把境外蒐集、處理或利用中華民國人民個資的情況納入；海外分行還可能同時要遵守當地規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=51",
    "sourceLabel": "個人資料保護法第51條"
  },
  "ex-credit-48-2-17": {
    "text": "分子看最近三年、未滿三年則看開業年度的稅後平均淨利，分母看擬發公司債每年要付的利息。若平均淨利連利息的 1.5 倍都不到，原則上不得發行無擔保公司債；私募另有規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=249",
    "sourceLabel": "公司法第249條"
  },
  "ex-credit-48-2-29": {
    "text": "這題的二分之一是以公開發行股票公司的全部資產扣除全部負債後的餘額為基礎，不是資產的一半。原題概稱公司，應注意本條寫明的適用對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=247",
    "sourceLabel": "公司法第247條"
  },
  "ex-credit-48-2-70": {
    "text": "別除權以抵押、質權或留置等作用於特定財產的擔保權為中心。抵銷是用自己對對方的債權抵掉原本要付的款項，並不因此取得特定財產上的別除權。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010006",
    "sourceLabel": "破產法第108、113條"
  },
  "ex-credit-48-2-79": {
    "text": "留置權可以讓已合法占有標的的債權人，在符合要件時就該標的依法行使權利。破產宣告前已成立的留置權，是法律列明可不依一般破產分配程序行使的類型。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=108",
    "sourceLabel": "破產法第108條"
  }
});

// Individually verified explanations, round 7: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-3": {
    "text": "銀行和客戶簽的是信託契約，依法須寫明受託銀行的責任。信託存續期間也須寫下，但本條沒有規定每案至少一個月；投資標的的報酬也不是受託人的責任或報酬。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-58-practice-4": {
    "text": "二十億美元門檻看的是基金管理機構所管理、以公開募集方式投資證券的基金總資產淨值，不是單看臺灣客戶要買的其中一檔基金。題目問的是管理機構資格，不是投資人的最低投入金額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=24",
    "sourceLabel": "境外基金管理辦法第24條"
  },
  "ex-trust-58-practice-6": {
    "text": "境外基金在國內募集銷售的條件，原則上包括基金成立滿一年。要看的是這檔基金自身成立多久，不是銀行兼營信託或基金管理公司成立多久。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=23",
    "sourceLabel": "境外基金管理辦法第23條"
  },
  "ex-trust-58-practice-7": {
    "text": "先找誰拿錢交付、誰依信託契約代他管理：王五出資，是委託人；A銀行依約投資，是受託人。投顧公司可能提供意見，但不是這份信託契約負責管理財產的銀行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-58-practice-9": {
    "text": "「特定」就是投資標的、數量等由委託人或其委任的第三人具體指定，銀行按指示執行。只給銀行一個大方向、讓它自行選標的，則不是這題所問的特定金錢信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-58-practice-10": {
    "text": "信託業提存賠償準備金，依法繳存中央銀行。不要因為投資標的可能是外國基金，就把責任機關改成財政部；客戶的信託契約通常也是和受託銀行簽，不是和監察人簽。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=34",
    "sourceLabel": "信託業法第34條"
  },
  "ex-trust-58-practice-12": {
    "text": "銀行負責依指示下單、提供約定及法規要求的報告，並在依法或約定應交付時處理信託財產。此處不是銀行募集自己的基金，所以不用向客戶發行一張基金受益憑證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-58-practice-13": {
    "text": "先分「支付時扣繳」和「受益人年度申報」。所得是信託財產產生、由給付人支付時，扣繳義務人先以受託人為納稅義務人辦扣繳；這不表示受託人最後必定要把所得算進自己的收入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=89-1",
    "sourceLabel": "所得稅法第89-1條"
  },
  "ex-trust-58-practice-17": {
    "text": "王太太是銀行的信託客戶，銀行依契約及法規向她提供對帳或定期報告。基金下單通常經由受託銀行，不能把她視為直接持有基金公司發出的實體受益憑證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-58-practice-18": {
    "text": "銀行和客戶之間才是本題的信託契約；銀行另同境外基金公司約定申購、贖回等作業，不能把那份銷售或作業契約再叫成客戶的信託契約。受託銀行辦理這些作業仍須維護客戶權益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-58-practice-19": {
    "text": "信託種類看最初交付的財產。替客戶以錢投資國內外基金或購買股票，可從金錢信託出發；交付的是原先已存在的金錢債權及相應擔保物權，就屬另一類信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-58-practice-20": {
    "text": "非專業機構投資人使用特定金錢信託投資境外基金時，題目考的是基金得在國內募集銷售的程序，主管機關是金管會。中央銀行管相關外匯事項，但不是替這檔基金核准募集銷售。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=22",
    "sourceLabel": "境外基金管理辦法第22條"
  },
  "ex-trust-58-practice-22": {
    "text": "有條件的保本保息承諾來自商品發行機構，客戶還須看條款及發行人履約能力。銀行若只是受託銷售，不會因賣了這項商品就變成保證人；信託業本身亦不得承諾擔保本金或最低收益率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-58-practice-23": {
    "text": "員工持股信託通常由參加的員工享有收益，他在架構中是委託人兼受益人。銀行負責計算歸屬，但股利所得終究由享有利益的員工申報，不是由專戶或持股會繳自己的綜合所得稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-58-practice-27": {
    "text": "每月固定投入3,600元，依序買到200、180、160股，一共投入10,800元、取得540股，所以每股平均成本是20元。不能把三個月的股價直接平均，因為每個月買到的股數不同。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-58-practice-28": {
    "text": "員工持股信託需要有資格承作信託業務的受託人；選項中是經許可兼營信託的銀行。投信、投顧可能提供其他依法許可的服務，但不能單靠原有業別就承作這項員工持股信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=3",
    "sourceLabel": "信託業法第3條"
  },
  "ex-trust-58-practice-29": {
    "text": "同樣的投入金額，股價高時買到的股數較少，並不會讓已持有的股票總市值因此自動下降。平均成本也不保證低過任何一筆單筆投資；本題直接錯的是把買得較少推成總市值減少。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-58-practice-31": {
    "text": "管理型、運用型、處分型可以都以同一種股票為標的；差別在交給受託人做什麼。例如只收股息、依約運用投資、或依約出售，分的是目的和權限，不是股票品種。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-58-practice-32": {
    "text": "股票交付信託後，對外行使股東權利的是受託信託業，仍須照信託契約約定辦理。董事長的原身分、公司總經理或集保機構，不會因此取得這批股票的股東表決權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20-1",
    "sourceLabel": "信託業法第20-1條"
  },
  "ex-trust-58-practice-33": {
    "text": "委託目的只是管理、收息，也不會讓證券免除必要的信託公示。股票或公司債還涉及向發行公司通知；不能把「沒有授權自由交易」誤當成「不用讓第三人知道是信託財產」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-58-practice-34": {
    "text": "持股移轉事前申報的身分包括董事、監察人、經理人，以及持股超過百分之十的股東。若只是持股百分之五而沒有其他內部人身分，就不是本條要求事前申報的對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=22-2",
    "sourceLabel": "證券交易法第22-2條"
  },
  "ex-trust-58-practice-35": {
    "text": "把證券借給他人，通常是為收取借券費用，而不是自己賣股後賺買賣價差。借券規則把出借與交易處分分開；若題目只說保管或行使議決權，也不是這個運用目的。",
    "source": "https://www.twse.com.tw/zh/products/sbl/qa.html",
    "sourceLabel": "臺灣證券交易所：有價證券借貸問答"
  },
  "ex-trust-58-practice-37": {
    "text": "有價證券信託的標的是具證券性質的權利，例如公債、認股權證或受益憑證。商家折價券只供兌換或折抵消費，不因為有面額、可以轉交，就成為本題的有價證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=6",
    "sourceLabel": "證券交易法第6條"
  },
  "ex-trust-58-practice-39": {
    "text": "不動產證券化的受益證券由管理信託並依法募集或私募的受託機構發行。承銷商可以協助銷售，安排機構可協助規畫，但都不能因此取代發行人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-58-practice-40": {
    "text": "閒置資金不等於可以任意投資。條文把銀行存款、政府債券及國庫券等列在可運用項目；公司發行的公司債不是政府債券，也不在這題所問的基本列舉。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=18",
    "sourceLabel": "不動產證券化條例第18條"
  },
  "ex-trust-58-practice-41": {
    "text": "題目問私募對象的法定業別，銀行、證券、保險業等在明文列舉的機構內，建築業不是以其業別直接取得資格。符合其他條件的自然人或法人，有另外的第二類私募資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=13",
    "sourceLabel": "不動產證券化條例第13條"
  },
  "ex-trust-58-practice-42": {
    "text": "投資決策要先有研究分析及理由，執行後要留下決定與執行紀錄。定期檢討報告依規定是向董事會提出，而非選項所寫的總稽核；別把稽核角色和投資業務的報告線互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=23",
    "sourceLabel": "不動產證券化條例第23條"
  },
  "ex-trust-58-practice-43": {
    "text": "私募給符合主管機關條件的自然人、法人或基金，條文限制這一類應募人不得超過三十五人。這是在設上限，不是要求先找滿三十五人，也不要與公開募集混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=13",
    "sourceLabel": "不動產證券化條例第13條"
  },
  "ex-trust-58-practice-44": {
    "text": "質權不是這題所問的不動產物權：民法上的質權以動產或可讓與權利為典型標的。抵押權可設在不動產，典權和題目舊稱的地役權（現稱不動產役權）也都以不動產為標的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=884",
    "sourceLabel": "民法第884條"
  },
  "ex-trust-58-practice-45": {
    "text": "同一特殊目的公司可依證券化計畫，發行不同種類和到期期間的資產基礎證券。這讓不同投資人依計畫享有不同權利及清償順序；發行也不限公開招募。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-58-practice-46": {
    "text": "條例著眼於把不動產及相關權利變成可投資的證券，拓展資金來源並促進專業經營。「報酬極大化」既不是條例列的立法目的，也不是主管機關對投資人的報酬保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-58-practice-47": {
    "text": "這題的受益證券利息，依法在實際分配時按規定分離課稅，不再併入受益人的綜合所得額。要把這種利息所得的扣繳課稅，和地價稅、受益證券買賣時的稅分開看。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=50",
    "sourceLabel": "不動產證券化條例第50條"
  },
  "ex-trust-58-practice-48": {
    "text": "把房貸等金融資產移出並交付信託的一方叫創始機構，在特殊目的信託中就是委託人。投資人是買受益證券的人；服務機構則可負責後續收款等作業，兩者都不是交付資產的起點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-58-practice-50": {
    "text": "特殊目的公司不是一律不得借錢；在符合法定程序、取得全體董事同意且依證券化計畫限定用途時，可以借入款項。一般要用來按計畫配發或償還相關給付，不是拿去任意擴大其他營業。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=88",
    "sourceLabel": "金融資產證券化條例第88條"
  },
  "ex-trust-58-practice-51": {
    "text": "題目限定經核准或申報生效的證券化計畫，依計畫辦理的資產移轉有專門的印花稅、營業稅及契稅減免。受託機構處分不動產所生契稅是題目已保留的例外，不能把減免擴張到每一種後續交易。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-58-practice-52": {
    "text": "監察人要能獨立保護受益人。創始機構本身、受託機構的職員或受僱人，都不能用這些身分出任；沒有這些利害關係、並符合條件的獨立法人，才是選項中的適格對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-58-practice-53": {
    "text": "受託機構為辦理信託事務所花的必要費用，或非可歸責於自己的損害，可按規定以信託財產負擔。但若損害是由自己應負責的事由造成，不能反過來從受益人的信託財產補償自己。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=32",
    "sourceLabel": "金融資產證券化條例第32條"
  },
  "ex-trust-58-practice-54": {
    "text": "甲銀行把自己的房貸債權交去證券化，是創始機構，這類交易要求受託機構與創始機構分開，不能由甲同時擔任受託機構。提供後續收款服務與受託持有資產則是不同角色。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-58-practice-55": {
    "text": "特殊目的信託的利息所得實際分配時，由受託機構依法辦理扣繳。創始機構交付原始資產、服務機構可能代收款，但這些工作不會讓它們成為本題的法定扣繳義務人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=41",
    "sourceLabel": "金融資產證券化條例第41條"
  },
  "ex-trust-58-practice-60": {
    "text": "投信公司作投資決定，基金的資產則由符合法定資格的基金保管機構保管，通常為銀行或信託公司。不能因為投信負責管理基金，就把投信自己當成基金資產的獨立保管機構。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032788",
    "sourceLabel": "金管會《證券投資信託基金管理辦法》"
  },
  "ex-trust-58-practice-63": {
    "text": "若依規定發行實體受益憑證，須由投信與基金保管機構共同簽署。金管會負責監理，不是替基金投信簽名的發行人；投信或保管銀行單獨簽署，也不是這種憑證的規定程序。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032788",
    "sourceLabel": "金管會《證券投資信託基金管理辦法》"
  },
  "ex-trust-58-practice-68": {
    "text": "會計年度結束後，信託業有四個月編製各集合管理帳戶的年度決算，並依規定會計師查核、送交相關對象。這是年報期限，不能套用每月另編月報的較短期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=25",
    "sourceLabel": "信託資金集合管理運用管理辦法第25條"
  },
  "ex-trust-58-practice-71": {
    "text": "沒有在約定條款另外訂頻率時，每一營業日都要算每一信託受益權的淨資產價值。這是為了定期反映帳戶資產及負債，不是只在每週或每月結束時估算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=22",
    "sourceLabel": "信託資金集合管理運用管理辦法第22條"
  },
  "ex-trust-58-practice-72": {
    "text": "完成清算後兩個月內，信託業須把結果函報主管機關備查並通知受益人。這兩個月從清算程序終結算，不是從帳戶終止日就開始，也不是編年度決算的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=26",
    "sourceLabel": "信託資金集合管理運用管理辦法第26條"
  },
  "ex-trust-58-practice-73": {
    "text": "基金更換保管機構可以經受益人大會決議，這是為了保護資產安全和受益人的權益。原保管銀行不能自行指定接班人，中央銀行或財政部也不是題目所問的法定選任機關。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032793",
    "sourceLabel": "金管會《證券投資信託基金受益人會議準則》"
  },
  "ex-trust-58-practice-77": {
    "text": "許先生交付一百萬元，對銀行而言是信託資金；銀行依指示買進境外基金後，基金單位仍是信託財產。銀行面對基金公司是在受託身分下申購，不會再成為另一個信託的委託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-58-practice-78": {
    "text": "境外基金投資人須知更新時，經指定資訊傳輸系統辦理公告的責任，在臺灣是由總代理人負責。代銷銀行只是負責銷售的一環，證交所或集保機構即使有基礎設施，也不是公告義務主體。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=39",
    "sourceLabel": "境外基金管理辦法第39條"
  },
  "ex-trust-58-practice-80": {
    "text": "員工投入的是金錢，再由信託業依約購買服務公司的股票；分類看前者，仍是金錢信託。把投資標的「是股票」直接當作最初交付「是股票」，才是這個選項的錯誤。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  }
});

// Individually verified explanations, round 7: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-13": {
    "text": "ATM 要保障輸入與交易隱私，但不是要把機器藏在偏僻處。選點要考量監督與安全，行外機優先設在有保全或警衛巡守的地方，並配合監視及警報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL038132&lno=6",
    "sourceLabel": "金融機構安全維護管理辦法第 6 條"
  },
  "ex-control-45-1-15": {
    "text": "規定是在每天下班前由專人檢查，以免行員離開後才發現有人滯留、留置可疑物，或行舍已有異常。日間營業或每週巡查不能代替收班前確認。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006450&lno=11",
    "sourceLabel": "金融機構辦理出租保管箱業務安全維護工作應行注意事項第 11 點（86 年）"
  },
  "ex-control-45-1-41": {
    "text": "運鈔是有專門安全控管的作業，不應為省錢以一般公務車替代。選項中的應變演練屬防護措施；成本也不能凌駕規定的運送安全。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL038132&lno=6",
    "sourceLabel": "金融機構安全維護管理辦法第 6 條"
  },
  "ex-control-45-1-42": {
    "text": "外包的是工作，不是銀行的身分。受託公司不可冒用銀行名義辦理、以銀行招牌混淆身分，辦理貸款行銷也不能向消費者另收顧問費。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL040528&lno=10",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第 10 條"
  },
  "ex-control-45-1-49": {
    "text": "關係人買到不良債權後，出售方還需要了解實際回收情況，才能檢視當初是否有不合理定價。規定是每半年回報各戶、各類回收金額，並非只等年底。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL045387&lno=7",
    "sourceLabel": "金融機構出售不良債權應注意事項第 7 點（104 年版）"
  },
  "ex-control-45-2-54": {
    "text": "及時回應客戶、持續注意案件進度，是做事勤勉。忠實誠信問的是有沒有誠實、公正，並不特指是否主動跟進、適時說明。",
    "source": "https://www.selaw.com.tw/Chinese/LawDetail/LawArticleReference?lawDataid=6504826",
    "sourceLabel": "投信投顧公會證券投資顧問事業從業人員行為準則第 3 條（歷史版）"
  },
  "ex-control-46-1-14": {
    "text": "題目將「營業時間外」誤換成「營業時間內」。定時密碼鎖的這項要求是管控非營業時段進出，不是用它取代白天的例行人員管理。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006450&lno=1",
    "sourceLabel": "金融機構辦理出租保管箱業務安全維護工作應行注意事項第 1 點（86 年）"
  },
  "ex-control-46-1-15": {
    "text": "輸入資料、保管文件、鑑價可提供作業支援；是否核准一筆貸款卻是銀行承擔風險的決策，不得把授信准駁一併交給受託者。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL040528&lno=3",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第 3 條"
  },
  "ex-control-46-1-16": {
    "text": "受託者的過失或違法若損害客戶，銀行不能請客戶先向外包公司求償，也不能等銀行自己求償完再負責。對客戶的法定責任不會隨作業外包移轉。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL040528&lno=7",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第 7 條"
  },
  "ex-control-46-1-17": {
    "text": "此處的分類看的是客戶端和金融機構之間用什麼網路交易。加值網路、網際網路或金融機構專屬網路皆在規範內；機構內部網路不因此成為客戶傳輸途徑。",
    "source": "https://www.ba.org.tw/Upload/99537959-bc87-4d24-bcb7-83c8e7767e65/081b800d-2289-452c-9f3f-eaaa79fb3b75/%E5%AE%89%E6%8E%A7%E5%9F%BA%E6%BA%96940428draft-940613.pdf",
    "sourceLabel": "銀行公會電子銀行業務安全控管作業基準（歷史版）"
  },
  "ex-control-46-1-22": {
    "text": "調高年費會增加既有持卡人的負擔，必須在調整六十日前以書面或事先約定的電子文件通知；不能只在新一期帳單上首次告知。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006433&lno=41",
    "sourceLabel": "信用卡業務機構管理辦法第 41 條"
  },
  "ex-control-46-1-29": {
    "text": "交易部位價格會隨市場變動，原則上即時或每日按市價評估；銀行本身業務的避險部位則至少每月一次。題目把後者最低頻率寫成每週，混淆了要求。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380247",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法"
  },
  "ex-control-46-1-30": {
    "text": "申請文件用來證明商品、營運規劃及授權合規，包括法遵聲明、營業計畫、決議或授權文件。過去三年的外匯業務績效不是題目所指的檢送清單。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380247",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法"
  },
  "ex-control-46-1-42": {
    "text": "資產管理公司接收的是含個資的債權資料，必須避免外洩、不當利用並建立保護措施；函釋不是以信用評等 AA 作為衡量資料保護的條件。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=12&datatype=etype&eadmin=1&edate=20040731&recordNo=4&sdate=20040701",
    "sourceLabel": "金管會 93 年關於轉讓不良債權與資料保護的函釋"
  },
  "ex-control-46-1-50": {
    "text": "這裡的「金融機構」是出售不良債權的一方，規範列入信用合作社、票券金融公司與信用卡業務機構等；資產管理公司可能是買方，不是此點所稱的出售機構。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL045387&lno=1",
    "sourceLabel": "金融機構出售不良債權應注意事項第 1 點（104 年版）"
  },
  "ex-control-46-2-49": {
    "text": "要不要換商品看的是客戶扣掉解約費與交易成本後有沒有實質利益，以及新商品是否適合。理專的銷售數字即使能因此達標，也不是客戶收益。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380229",
    "sourceLabel": "金融服務業確保金融商品或服務適合金融消費者辦法"
  },
  "ex-control-46-2-51": {
    "text": "法令遵循不能交給被檢查的銷售或作業部門獨自負責；要讓檢查與顧問、銷售相互獨立，並讓法遵意見可不經業務單位直接向管理階層呈報。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 6 點（歷史規範，101 年廢止）"
  },
  "ex-control-46-2-58": {
    "text": "適合度要把「人」和「產品」分開看：投資多久、能承受多少損失、過去的經驗是客戶面；有沒有保本則是商品契約本身的條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380229",
    "sourceLabel": "金融服務業確保金融商品或服務適合金融消費者辦法"
  },
  "ex-control-47-1-12": {
    "text": "租用行舍原則上不辦保管箱業務，不是優先選在租處。監視設備是另一個問題：要能照顧保管室安全，但不得把客戶整理財物的隱私區一併納入。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006450&lno=5",
    "sourceLabel": "金融機構辦理出租保管箱業務安全維護工作應行注意事項第 5 點（86 年）"
  },
  "ex-control-47-1-14": {
    "text": "歷史函釋的平時保存期是至少六個月，但涉及交易糾紛或案件就要保留至結案；不是六月一到即可例行覆寫。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=20&datatype=etype&edate=20041231&recordNo=4&sdate=20041201",
    "sourceLabel": "銀行局 93 年銀局（一）字第 0931000716 號函"
  },
  "ex-control-47-1-42": {
    "text": "債權讓與不是把借款人相關資料整包移交。對債務履行沒有法律義務的第三人，資料不能提供給買方；紙本或電子格式都不能用來規避。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=12&datatype=etype&eadmin=1&edate=20040731&recordNo=4&sdate=20040701",
    "sourceLabel": "金管會 93 年關於轉讓不良債權與資料保護的函釋"
  },
  "ex-control-47-1-50": {
    "text": "公告到領取資料截止，至少要留七個工作日，讓買方有機會取得資料。不要拿另一段「資料截止到決標」的期間作答。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL045387&lno=5",
    "sourceLabel": "金融機構出售不良債權應注意事項第 5 點（104 年版）"
  },
  "ex-control-47-1-35": {
    "text": "四個選項中，考點是存續期須再加三個月，不是商品到期便可銷毀。現行第 9 條另外要求：合計未滿五年仍至少保存五年；發生金融消費爭議須保存至爭議終結。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380228&FLNO=9",
    "sourceLabel": "金融服務業提供金融商品或服務前說明契約重要內容及揭露風險辦法第 9 條"
  },
  "ex-control-47-2-51": {
    "text": "銷售人員可以配合提供紀錄，但不能用業務部門的自我認定取代獨立法遵檢視。獨立呈報管道能讓主管知道銷售過程是否有問題。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 6 點（歷史規範，101 年廢止）"
  },
  "ex-control-47-2-52": {
    "text": "客訴不是交給原本被申訴的銷售人員自己處理即可。集中受理、訂定處理步驟與留存紀錄，才能讓獨立單位還原經過並判斷如何補救。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 10 點（歷史規範，101 年廢止）"
  },
  "ex-control-47-2-55": {
    "text": "妥善保管資料、不任意利用或外洩，直接保障的是客戶資訊的保密性。即使理專資歷專業或服務勤勉，也不表示已履行資料保密義務。",
    "source": "https://www.selaw.com.tw/Chinese/LawDetail/LawArticleReference?lawDataid=6504826",
    "sourceLabel": "投信投顧公會證券投資顧問事業從業人員行為準則第 3 條（歷史版）"
  },
  "ex-control-47-2-56": {
    "text": "禁止用未公開資訊交易，屬人員不得做的職業倫理行為。薪酬、任職資格、稽核制度分別是人事管理或組織控制，不能代替對個人交易行為的限制。",
    "source": "https://www.selaw.com.tw/Chinese/LawDetail/LawArticleReference?lawDataid=6504826",
    "sourceLabel": "投信投顧公會證券投資顧問事業從業人員行為準則第 3 條（歷史版）"
  },
  "ex-control-47-2-64": {
    "text": "用錢對象與用途才是分界。個人買車、持卡消費或拿證券質押理財，可能屬消費金融；企業借錢備貨、等帳款收回，是企業週轉。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10、12、14 條"
  },
  "ex-control-48-1-12": {
    "text": "正確的安全管理重在保密及不讓流程變得可預測。事前廣泛通知、以主管座車代替專用運鈔車，都不能取代機構應有的運鈔安全措施。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL038132&lno=6",
    "sourceLabel": "金融機構安全維護管理辦法第 6 條"
  },
  "ex-control-48-1-14": {
    "text": "催收業者向第三人聯絡，只為取得聯繫債務人的資訊時，應說明自己身分和目的，且不能順帶揭露不必要的債務資訊。也不能因有委託就自稱銀行。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL040528&lno=14",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第 14 條"
  },
  "ex-control-48-1-15": {
    "text": "題目不是問銀行有沒有內網，而是問客戶用電子設備向銀行傳送交易的網路。內網是行內系統用途，不在這題的客戶端傳輸途徑分類中。",
    "source": "https://www.ba.org.tw/Upload/99537959-bc87-4d24-bcb7-83c8e7767e65/081b800d-2289-452c-9f3f-eaaa79fb3b75/%E5%AE%89%E6%8E%A7%E5%9F%BA%E6%BA%96940428draft-940613.pdf",
    "sourceLabel": "銀行公會電子銀行業務安全控管作業基準（歷史版）"
  },
  "ex-control-48-1-50": {
    "text": "禁止投標的是借款人、保證人、擔保物提供人、估定底價之外部專家及部分關係法人等。純粹承租擔保物的人不是其中一項，不因使用該物就成為擔保人。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL045387&lno=5",
    "sourceLabel": "金融機構出售不良債權應注意事項第 5 點（104 年版）"
  },
  "ex-control-48-1-27": {
    "text": "作業準則要讓交易可執行、可檢查及可正確入帳，所以包括流程、內部控制、會計處理。人員獎酬雖另有監管要求，不是這條的作業準則列舉項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380247",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法"
  },
  "ex-control-48-1-32": {
    "text": "金融廣告的判準是誠實、符合一般道德並保護消費者。營利是銀行可以追求的結果，但不能把它列為優先原則而因此誤導或省略資訊。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380227",
    "sourceLabel": "金融服務業從事廣告業務招攬及營業促銷活動辦法"
  },
  "ex-control-48-1-33": {
    "text": "揭露重點是讓客戶知道權利如何行使、變更、終止，及可能實際支付的費用、違約金怎麼算。「可減免之費用」不是題目所指的法定列舉項。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380228&FLNO=5",
    "sourceLabel": "金融服務業提供金融商品或服務前說明契約重要內容及揭露風險辦法第 5 條"
  },
  "ex-control-48-2-49": {
    "text": "應比較轉換後對客戶是否適合、會否多付解約及交易費用，是否真的得到相應利益。銀行因賣出新商品而增加的佣金，不是客戶獲得的利益。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380229",
    "sourceLabel": "金融服務業確保金融商品或服務適合金融消費者辦法"
  },
  "ex-control-48-2-50": {
    "text": "理專提供建議時，應先看這個方案是否符合客戶目標、期間和風險承受度，而不是先看能替理專或銀行賺多少。需賺取報酬也不能因此犧牲適合度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380226&FLNO=7",
    "sourceLabel": "金融消費者保護法第 7 條"
  },
  "ex-control-48-2-51": {
    "text": "「個人類型」是在認識客戶本人，包含知識、經驗、目標和可接受的波動；商品是否保本須另外看條款，不會因換一個客戶而改變。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380229",
    "sourceLabel": "金融服務業確保金融商品或服務適合金融消費者辦法"
  },
  "ex-control-49-1-12": {
    "text": "這個要求是營業時間外的進出管制。午休不是條文單列的時點，定時密碼鎖在此是用來控制非營業時段的人員進出。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006450&lno=1",
    "sourceLabel": "金融機構辦理出租保管箱業務安全維護工作應行注意事項第 1 點（86 年）"
  },
  "ex-control-49-1-14": {
    "text": "受託機構實際是另一家公司，不能掛銀行招牌或讓員工假稱銀行人員。這是避免客戶誤認受託者在直接代表這家銀行執行工作。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL040528&lno=10",
    "sourceLabel": "金融機構作業委託他人處理內部作業制度及程序辦法第 10 條"
  },
  "ex-control-49-1-27": {
    "text": "交易部位要更快反映市價，以即時或每日為原則；銀行本身為降低風險所做的避險交易，至少每月評價一次，不是兩個月一次。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380247",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法"
  },
  "ex-control-49-1-33": {
    "text": "若廣告會說報酬，也要讓人同樣容易看見風險。衡平不只是有寫，還要求足夠明顯；突出最高獲利而把損失藏在小字，不能算符合原則。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380227",
    "sourceLabel": "金融服務業從事廣告業務招攬及營業促銷活動辦法"
  },
  "ex-control-49-2-50": {
    "text": "只按佣金發薪，業務人員就可能推對自己最有利、卻不適合客戶的產品。歷史規範要求在利益衝突管理上兼顧其他因素，而非把佣金當唯一依據。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 11 點（歷史規範，101 年廢止）"
  },
  "ex-control-49-2-51": {
    "text": "財富管理是在說明與配置不同金融工具，不是銀行承諾全部產品都有最低收益。可疑交易通報及客戶資料保密是另外的責任，不能和收益承諾混為一談。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 10 點（歷史規範，101 年廢止）"
  },
  "ex-control-49-2-52": {
    "text": "財富管理以顧問建議為中心，但會用到銀行、兼營信託及其他相關金融服務，如保險或證券。不是只能做存放款，也不是因此就能經營未獲許可的業務。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 2 點（歷史規範，101 年廢止）"
  },
  "ex-control-49-2-55": {
    "text": "題幹問的是追蹤自己的工作、客戶有疑問時適時回應，對應勤勉。專業主要是知識和能力，忠實誠信主要是誠實、公正，考的是不同層次。",
    "source": "https://www.selaw.com.tw/Chinese/LawDetail/LawArticleReference?lawDataid=6504826",
    "sourceLabel": "投信投顧公會證券投資顧問事業從業人員行為準則第 3 條（歷史版）"
  },
  "ex-control-46-2-55": {
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL034062&lno=7",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 7 點（歷史規範）",
    "text": "人事管理管的是理專如何任用、訓練、考核、支薪和遵循職業道德。投資風險分類則在評估產品或客戶能承擔的風險，是另一套作業。"
  },
  "ex-control-48-2-59": {
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL034062&lno=7",
    "sourceLabel": "銀行辦理財富管理業務應注意事項第 7 點（歷史規範）",
    "text": "專業資格、職業倫理和獎酬都在規範理專本人；投資風險評級的對象是商品與客戶，不屬理專的聘任與考核。"
  }
});

// Individually verified explanations, round 7: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-47": {
    "text": "附卡關係以法規列舉為準：正卡持卡人的配偶、父母、子女、兄弟姊妹或配偶父母。姪子是兄弟姊妹的子女，不是正卡持卡人的子女，不能直接套進名單。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-credit-42-1-48": {
    "text": "刷卡分期只是把還款時間拉長，原交易仍用到卡片原有的信用額度。發卡機構不能把分期當成與原額度無關的另一筆額度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=50",
    "sourceLabel": "信用卡業務機構管理辦法第50條"
  },
  "ex-credit-43-1-21": {
    "text": "更生門檻看的是無擔保或無優先權的本金與利息總額，未逾一千二百萬元才符合這項金額條件。也要在法院開始清算或宣告破產前提出，這不是所有債務的總額上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010042&flno=42",
    "sourceLabel": "消費者債務清理條例第42條"
  },
  "ex-credit-43-1-46": {
    "text": "收到申請的信用卡後，七日內通知解除，且還沒用過卡，才適用這條不得收費的保障。起點是收卡日，不是申請日或核卡日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=43",
    "sourceLabel": "信用卡業務機構管理辦法第43條"
  },
  "ex-credit-43-1-48": {
    "text": "申請時要讓客戶了解這張卡會如何收費、使用或計帳，以及相關的權益義務。發卡機構未來分割或合併的調整方式，不屬這份申請告知清單。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380055",
    "sourceLabel": "信用卡業務機構管理辦法"
  },
  "ex-credit-43-1-50": {
    "text": "附卡申請的年齡門檻是十五歲；正卡適用成年人門檻。依現行民法，成年為十八歲。看到較早版本寫二十歲時，要先確認試題適用的時點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-credit-44-1-21": {
    "text": "裁定開始更生後，通常不得對債務人開始或繼續訴訟或強制執行；但有擔保或有優先權的債權是本條的例外。不能把普通債權受的程序限制一概套給擔保債權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010042&flno=48",
    "sourceLabel": "消費者債務清理條例第48條"
  },
  "ex-credit-44-1-46": {
    "text": "判斷標準是祖孫關係本身，不是同住、扶養或同一家族。法規列了父母及配偶的父母，沒有把正卡持卡人的祖父母列入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-credit-44-1-48": {
    "text": "最低應繳金額超過指定期限一個月至三個月，備抵呆帳是全部墊款金額的 2%，不是 25%。起算看指定繳款期限，提列基礎也不是只有那期最低應繳額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=32",
    "sourceLabel": "信用卡業務機構管理辦法第32條"
  },
  "ex-credit-44-1-49": {
    "text": "核新卡時承諾的優惠，不能只因銀行改了方案就中途更動。符合變更條件時，還須提前六十日用書面或約定的電子文件通知，不能只在網頁改字。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380055",
    "sourceLabel": "信用卡業務機構管理辦法"
  },
  "ex-credit-45-1-21": {
    "text": "這裡的消費者是自然人，要檢查過去五年沒做生意或只從事小規模營業。不是只要手上有消費性貸款就符合，也不是一做過小生意就不能適用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010042&flno=2",
    "sourceLabel": "消費者債務清理條例第2條"
  },
  "ex-credit-45-1-46": {
    "text": "信用卡分期的規則同時管額度和期間：要在原信用額度內，分期最長二年六個月。題目只問期限，不要和一般信用貸款的契約年限混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=50",
    "sourceLabel": "信用卡業務機構管理辦法第50條"
  },
  "ex-credit-45-1-47": {
    "text": "發卡機構面向持卡人，處理核卡、額度及持卡帳款；和商店簽約、接收商店請款則是收單業務。兩者可能由同一家機構兼做，但業務分工不變。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-credit-45-1-48": {
    "text": "逾期一個月至三個月適用的比例是 2%，不是題目列的 10%。計算時用全部墊款金額乘比率；不能改成最低應繳款乘比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=32",
    "sourceLabel": "信用卡業務機構管理辦法第32條"
  },
  "ex-credit-45-1-50": {
    "text": "信用卡解約不收費的這一條，不是收到後十天內都適用。要在收卡日起七日內通知，而且持卡人已使用的情況不在這項保障內。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=43",
    "sourceLabel": "信用卡業務機構管理辦法第43條"
  },
  "ex-credit-46-1-46": {
    "text": "應先看原信用額度還能負擔多少，再辦理分期。分期改變每月要繳的金額，並不把那筆授信移出原信用額度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=50",
    "sourceLabel": "信用卡業務機構管理辦法第50條"
  },
  "ex-credit-46-1-48": {
    "text": "循環利率、費用、帳款怎麼算、遺失如何處理等，關係到申請人的成本和責任。贈品與積點方式不在這條申請時強制告知的清單，不等於另有促銷規範也能省略。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380055",
    "sourceLabel": "信用卡業務機構管理辦法"
  },
  "ex-credit-46-1-49": {
    "text": "先辨認統計範圍是信用卡，再用近期有無刷卡判斷是否為有效卡。轉帳卡消費扣的是本人存款，即使近期有交易，也不應因此混入信用卡有效卡統計。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000376",
    "sourceLabel": "金管會信用卡重要業務及財務資訊揭露標準"
  },
  "ex-credit-46-1-50": {
    "text": "信用卡不是用來繳銀行原有放款本息的工具，發卡機構不能同意這麼做。刷卡購買商品後正常繳卡費，和以刷卡墊付舊貸款是不同的資金流。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=25",
    "sourceLabel": "信用卡業務機構管理辦法第25條"
  },
  "ex-credit-46-2-55": {
    "text": "以客戶如何感受產品價值、願付多少作為訂價起點，就是需求導向。若從銀行資金成本、管理費及報酬往上加，才是成本導向。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1（授信訂價）"
  },
  "ex-credit-46-2-56": {
    "text": "整段房貸期間使用同一個利率，就不會隨指標利率升降而變動，這是固定利率。只固定最初一兩年、之後跟指標變動的方案不算全期固定。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-46-2-59": {
    "text": "火險要補的是承保建物受損後修復或重建的成本，題目已給一千萬元。房地市場價還含土地價值，借款額反映融資，兩者都不是本題設定建物火險的基礎。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%9D%E9%9A%AA%E6%B3%95%E5%8F%8A%E7%9B%B8%E9%97%9C%E6%B3%95%E8%A6%8F_111%E5%B9%B412%E6%9C%88%E7%89%88.pdf#page=1462",
    "sourceLabel": "金管會保險局住宅火災保險參考條款"
  },
  "ex-credit-46-2-63": {
    "text": "審核借款人的正常償債能力，先看他自己可驗證的收入減去必要支出。保證人是借款人還不出時的保障，不能把保證人收入直接灌到借款人的日常還款能力。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112年11月版）"
  },
  "ex-credit-46-2-64": {
    "text": "自用住宅放款不能要求借款人找連帶保證人；若銀行已取得足額擔保，也不能再要求一般保證人。不能只因銀行有風險顧慮，就把兩項法定限制跳過。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12-1",
    "sourceLabel": "銀行法第12條之1"
  },
  "ex-credit-46-2-67": {
    "text": "法院拍賣土地不是直接用一般市場行情報稅。原則以拍定日當期的公告土地現值為準，拍定價額更低時則改用拍定價額；要把土地稅基和房地市場估值分清楚。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340096&flno=30",
    "sourceLabel": "土地稅法第30條"
  },
  "ex-credit-47-1-46": {
    "text": "學生正卡的二萬元限制是每一家發卡機構分別計算，不是所有發卡機構合計只能二萬元。全職學生可申請的發卡機構數，另有最多三家的規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=23",
    "sourceLabel": "信用卡業務機構管理辦法第23條"
  },
  "ex-credit-47-1-48": {
    "text": "擴展信用卡業務要交代新增業務怎麼經營、管控與配置人力。現有市場占有率不能替代這些必載事項，也不在這條所列的營業計畫項目內。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=15",
    "sourceLabel": "信用卡業務機構管理辦法第15條"
  },
  "ex-credit-47-1-49": {
    "text": "這個監理比率以逾期六個月以上的信用卡帳款當分子，分母是應收帳款餘額並包含催收款。拿逾期案件數來除，或把所有逾期都列入分子，會算出不同指標。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000376",
    "sourceLabel": "金管會信用卡重要業務及財務資訊揭露標準"
  },
  "ex-credit-47-1-50": {
    "text": "銀行核發信用卡後還要持續覆審，法規規定至少每半年辦一次。說「每年覆審一次」比要求更寬鬆，不能達到本題頻率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=24",
    "sourceLabel": "信用卡業務機構管理辦法第24條"
  },
  "ex-credit-47-2-55": {
    "text": "同一筆欠款、利率與還款日固定時，起息越早，計息天數越多，銀行墊款日通常就是題目選項中較早的起點。但實際仍按契約，且不得早於實際撥款日。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049932",
    "sourceLabel": "金管會信用卡定型化契約範本"
  },
  "ex-credit-47-2-57": {
    "text": "錢要匯到不是借款人的帳戶，要先核對是不是借款人指定並取得他的同意，避免把撥款當成客戶已受領。收款人願意接受並不能代替借款人的指示。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000938",
    "sourceLabel": "金管會消費性無擔保貸款定型化契約應記載事項"
  },
  "ex-credit-47-2-60": {
    "text": "先算銀行資金及管理等成本，再加預期報酬率，是從供應成本推回售價的成本導向。依客戶感受或市場同業多少來定，是不同的出發點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1（授信訂價）"
  },
  "ex-credit-47-2-62": {
    "text": "銀行看擔保品，除了估價也要看需要處分時是否有人買。其他條件相同時，需求較旺有利於變現；不是看到需求較大就必然准貸或忽略其他條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=37",
    "sourceLabel": "銀行法第37條（擔保品放款值）"
  },
  "ex-credit-47-2-63": {
    "text": "特約商店依約向收單機構送出請款，再由支付網路與發卡機構結算。發卡機構負責對持卡人列帳，不等於每家商店直接向持卡人的發卡銀行請款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=26",
    "sourceLabel": "信用卡業務機構管理辦法第26條"
  },
  "ex-credit-47-2-64": {
    "text": "銀行可以用標準流程審核很多消費案件，但標準化不代表每一位借款人的風險、額度和定價一樣。授信仍要依個別風險與還款情況評估。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1（授信訂價）"
  },
  "ex-credit-47-2-67": {
    "text": "全職學生的額度要看每家發卡機構，單一家不得超過二萬元。另有最多三家機構的限制，所以不能把二萬元誤讀成跨行合計總額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=23",
    "sourceLabel": "信用卡業務機構管理辦法第23條"
  },
  "ex-credit-48-1-48": {
    "text": "在現行法下正卡申請人要成年，也就是十八歲；附卡申請人年滿十五歲即可符合年齡門檻。達到年齡只是條件之一，不代表一定會被核發。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-credit-48-1-50": {
    "text": "「虧損逾三分之一」觸發專營機構的立即通報義務。報的是財報、虧損原因及改善計畫，不是只等下一次年度申報才交一份虧損數字。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=35",
    "sourceLabel": "信用卡業務機構管理辦法第35條"
  },
  "ex-credit-48-2-55": {
    "text": "按題目的信用評分慣例，分數愈高代表風險愈低，預期損失不會跟著愈高。解讀實務模型仍要先看分數方向，不能把信用評分和「風險分數」名稱混用。",
    "source": "https://www.jcic.org.tw/main_ch/docDetail.aspx?docid=630&pid=1556&uid=1556",
    "sourceLabel": "財團法人金融聯合徵信中心：個人信用評分判讀"
  },
  "ex-credit-48-2-56": {
    "text": "自償性授信的典型還款會跟某筆交易的貨款流入連在一起。一般消費者貸款多仰賴薪資或其他可支配所得，不會因購買的商品本身賣掉就自動清償。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112年11月版）"
  },
  "ex-credit-48-2-57": {
    "text": "前兩年利率固定，第三年開始才隨基本放款利率和約定加碼計息，故是前固定、後機動的組合。不是全程固定，也不是從一開始就隨指標變。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-48-2-58": {
    "text": "車輛是動產，借款人仍需使用車輛時，可讓銀行取得不移轉占有的動產抵押權。這與通常須交付占有的動產質權，以及適用不動產的普通抵押不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380024",
    "sourceLabel": "動產擔保交易法（動產抵押）"
  },
  "ex-credit-48-2-60": {
    "text": "本題用的是消費金融產品的廣義分類，所以個人購屋貸款也可列入。若題目改問銀行法第12條之1，主管機關把自用住宅放款與狹義消費性放款分列，必須換口徑。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112年11月版）"
  },
  "ex-credit-48-2-62": {
    "text": "還款日和利率不變時，較早起息會讓消費者多算利息；題目用銀行墊款日作為較早的基準。不能因此認為銀行可早於實際撥款起息，仍須看合法的契約約定。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049932",
    "sourceLabel": "金管會信用卡定型化契約範本"
  },
  "ex-credit-48-2-66": {
    "text": "實價登錄反映的是交易價，可能把土地、區位一起算進去。住宅火險評估的是受保建物修復或重建成本，不能把交易價直接當作火險保額。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%9D%E9%9A%AA%E6%B3%95%E5%8F%8A%E7%9B%B8%E9%97%9C%E6%B3%95%E8%A6%8F_111%E5%B9%B412%E6%9C%88%E7%89%88.pdf#page=1462",
    "sourceLabel": "金管會保險局住宅火災保險參考條款"
  },
  "ex-credit-48-2-67": {
    "text": "交叉確認要查的是送件身份、聯繫資料和財力資料能不能對上。若是有人拿他人資料冒名申請，這些來源間的不一致有機會及早攔下；這和真持卡人事後卡片遭盜刷不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=21",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  }
});

// Individually verified explanations, round 8: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-2": {
    "text": "這是為「增加投資效率」的未沖銷部位限制，題目所用上限為基金淨資產價值的百分之四十。避險用空頭部位要與其所對應的證券市值比較，不能把兩種規則互換。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029237/ch04/type3/gov36/num11/images/Eg01.pdf#page=11",
    "sourceLabel": "金管會境外基金管理辦法112年12月修正附表：衍生性商品部位限制"
  },
  "ex-trust-58-practice-62": {
    "text": "信託業兼營全權委託投資，法律允許自行保管信託財產，且須指定專責人員辦理。本條沒有說只要自行保管就必須把資產操作委外，故只選 A、C。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400121&flno=62",
    "sourceLabel": "證券投資信託及顧問法第62條"
  },
  "ex-trust-58-practice-66": {
    "text": "採委任關係做全權委託，保管機構由出資的客戶指定，而不是由替客戶決策投資的經理單位決定。指定保管銀行和委任投資經理是不同的安排。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=11",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第11條"
  },
  "ex-trust-59-practice-2": {
    "text": "銀行作為基金銷售機構，可以用特定金錢信託契約接受投資人的資金並依指示申購。不能說一律只能簽銷售契約，或銀行在任何情況都不能以自己的受託名義代客申購。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400076",
    "sourceLabel": "證券投資信託事業募集證券投資信託基金處理準則"
  },
  "ex-trust-59-practice-4": {
    "text": "「特定」是由委託人保留運用決定權，並自行或委由第三人為具體指示。受託銀行照指示執行；若銀行能在概括範圍內自行挑投資標的，就不是題目所問的這種模式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-59-practice-5": {
    "text": "境外基金可依規定以衍生商品避險或增加投資效率，並不僅限於期貨一種。允許使用的種類和風險部位上限須分開看；股票指數型基金也可能另有規則。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029237/ch04/type3/gov36/num11/images/Eg01.pdf#page=11",
    "sourceLabel": "金管會境外基金管理辦法112年12月修正附表：衍生性商品部位限制"
  },
  "ex-trust-59-practice-6": {
    "text": "管理機構受審查的重點包括管理規模、經營時間及過往受監理處分情形。不能把在臺灣設置獨立分支機構當成境外管理機構的必要門檻；在臺窗口另有總代理人制度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=24",
    "sourceLabel": "境外基金管理辦法第24條"
  },
  "ex-trust-59-practice-9": {
    "text": "境外基金得依法投資美國集中市場交易的股票；不動產、黃金或商品現貨不屬題目所問的一般准許投資標的。直接持有商品現貨和依法透過合格商品金融工具，也不要混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=23",
    "sourceLabel": "境外基金管理辦法第23條"
  },
  "ex-trust-59-practice-11": {
    "text": "銀行是替投資人照指示申購基金的受託人，不會另發自己的基金受益憑證給客戶。客戶得到的銀行對帳或定期報告，是用來核對信託投資情形，也不是本金或收益的保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-59-practice-13": {
    "text": "信託契約可以寫資金投向、受託人報酬，並依法揭露自交易對手取得的利益；不能約定由受託銀行保證委託人每年拿到某個收益。這題把必要揭露和收益承諾混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-59-practice-14": {
    "text": "總機構在臺灣的公司，原則上須合併申報境內外的營利事業所得。委託銀行買外國債券而取得利息，不會因使用信託或投資在國外就全部免稅；另有外國已納稅額扣抵制度。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3",
    "sourceLabel": "所得稅法第3條"
  },
  "ex-trust-59-practice-17": {
    "text": "納稅身分看享有信託收益的是誰。這題是總機構在臺灣的營利事業，所以國外證券投資收益須依規定納入營利事業所得稅，不適用個人的綜合所得稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3",
    "sourceLabel": "所得稅法第3條"
  },
  "ex-trust-59-practice-18": {
    "text": "非專業投資人購買境外結構型商品前，必須有至少七日閱讀相關契約，方便先看清楚費用和本金風險。其他類客戶的較短審閱期限，不能拿來套用在這題的非專業投資人。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380212",
    "sourceLabel": "境外結構型商品管理規則"
  },
  "ex-trust-59-practice-20": {
    "text": "銀行可依契約訂明信託手續費標準、計算及支付方式；能收費不等於可以保本保息或省略賠償準備金。非專業投資人的投資標的同樣受限制，不是任何外國證券都可自由選。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-59-practice-22": {
    "text": "評審委員會定期檢視已運用的信託財產是否符合規範，再向董事會報告。因此是事後審查，不是每筆投資下單前都要先取得評審委員會同意，也不是資料送上去不審的備查。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-trust-59-practice-23": {
    "text": "進入員工持股信託後，由持股會代表人代理參加員工簽訂信託契約；不必每位員工都各自到銀行簽同一種契約。代理簽約和員工本人享有利益，是兩個不同角色。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-24": {
    "text": "員工持股計畫通常是定期定額買入服務公司的股票，用長期累積與平均成本的方法操作。選項卻說有意「買高賣低」，既不是定期定額的目的，也不是累積持股的操作原則。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-25": {
    "text": "信託財產與受託人的私人財產分開，委託人和受託人的一般債權人原則上不能直接拿它執行，但另有明文例外。受益人的債權人若依法對「受益權」執行，標的不是信託本身的財產，不能一律禁止。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=12",
    "sourceLabel": "信託法第12條"
  },
  "ex-trust-59-practice-26": {
    "text": "員工持股信託通常以參加員工本人為受益人；本金及投資收益均歸本人依約享受，所以在題目的架構下兩者都是自益信託。不是只要信託款項可能含公司提撥，就必然變成他益。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-28": {
    "text": "持股會把多位員工提撥的錢集中買股票，節省逐人下單的作業；同時要按各員工的出資、股數及收益分別記錄。集合作業不等於每個人的持分不再區分。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-30": {
    "text": "信託契約的實質當事人是參加員工與受託銀行。持股會代表人可以代理員工簽約，公司也可能提供行政協助或獎助，但不因此取代參加員工的委託人地位。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-31": {
    "text": "最初交付信託的是員工定期提撥的金錢，即使後續只能投資服務公司的股票，仍按交付的財產分類為金錢信託。題目錯在用「買了什麼」代替「一開始交付什麼」。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-59-practice-33": {
    "text": "成立有價證券信託時，委託人要交付的是證券；這不要求信託存續中永遠維持證券形態。合法出售後所得現金仍可屬於信託財產，終止時也不一定只能返還證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=9",
    "sourceLabel": "信託法第9條"
  },
  "ex-trust-59-practice-34": {
    "text": "股票或公司債設定信託，依規定表彰之外，須通知發行公司，才能對該公司主張信託。通知委託人或受益人不能取代這一步，因為須辨別信託身分的是發行公司。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-59-practice-36": {
    "text": "管理型有價證券信託對外由受託人以信託財產名義行使股東權利，並依契約辦理。單純保管的服務重點是按照保管契約持有財產，不能把那種安排帶回信託、讓委託人仍以自己名義表決。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20-1",
    "sourceLabel": "信託業法第20-1條"
  },
  "ex-trust-59-practice-37": {
    "text": "證券信託原則上應依目的事業主管機關的規定，在證券或其他權利文件表彰它屬信託財產，才可對抗第三人。條文不是把每件信託都改成要先報主管機關核備登載。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-59-practice-38": {
    "text": "閒置資金的用途主要是保留流動性，法定標的包括銀行存款、金融債券、銀行可轉讓定期存單等。上市公司股票即便評等不差，也不會因此自動列入題目的可運用範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=18",
    "sourceLabel": "不動產證券化條例第18條"
  },
  "ex-trust-59-practice-39": {
    "text": "不動產投資信託（REIT）是由投資人先出錢，再由受託機構用基金去投資不動產；原來交付的不是某棟建築物。不動產資產信託則通常由資產所有人先把特定不動產交付信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-59-practice-40": {
    "text": "受託機構為了管理與運用基金，依法可用信託財產支付相關必要費用和稅捐。這和投資人收到分配後的所得課稅是兩回事；不能把分配一律當作受益人自己的不動產交易所得。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380169",
    "sourceLabel": "不動產證券化條例"
  },
  "ex-trust-59-practice-41": {
    "text": "兩位估價者同日估價差距達百分之二十，不能直接取平均作交易價，應照不動產估價師法相關規則處理。三億元以上須兩位以上估價者、價格日期期限與獨立性，則都是另外要遵守的條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=22",
    "sourceLabel": "不動產證券化條例第22條"
  },
  "ex-trust-59-practice-42": {
    "text": "不動產資產信託原則要避免利害關係人的交易。委託人有數人時，考的是有關聯者的財產持分連同擔保物權持分合計是否未達百分之二十，不能只看某一位的個別持分或直接用一半。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=35",
    "sourceLabel": "不動產證券化條例第35條"
  },
  "ex-trust-59-practice-43": {
    "text": "證券化是把原本較難小額買賣的權益分割成可投資的受益權單位，讓人不必買整棟樓才能參與。所以「不可分割」和這個特點相反；資訊揭露和專業營運才是常見設計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-59-practice-44": {
    "text": "不動產投資信託基金分給受益人的所得，依法以利息所得方式分離課稅，依題目規定是百分之十。不是由個人自行選綜合所得稅或分離課稅；也不要把基金稅和不動產交易稅混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=50",
    "sourceLabel": "不動產證券化條例第50條"
  },
  "ex-trust-59-practice-45": {
    "text": "開發型不動產投資不是受託機構看好什麼就能買；法規列有經核定的都市更新土地或建築等範圍。核准標的不是由不動產管理機構自行決定，也不是一律要等取得使用執照才可動用資金。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=17",
    "sourceLabel": "不動產證券化條例第17條"
  },
  "ex-trust-59-practice-46": {
    "text": "條例規範的是基金何時能「借入」款項及借入上限，以控制槓桿，不是「借出」的上限。這組選項故意把借的方向倒過來；利害關係交易和政府監督則另有規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=19",
    "sourceLabel": "不動產證券化條例第19條"
  },
  "ex-trust-59-practice-47": {
    "text": "特殊目的公司可以受讓證券化計畫中的特定資產、管理或處分資產，並發行資產基礎證券。它不是一般公司，不能因為完成設立，就兼營與資產證券化無關的各種事業。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-59-practice-48": {
    "text": "證券化讓原本較不容易出售的金融資產轉成可投資證券，可能拓寬資金來源與投資選擇。但把既有貸款的現金流證券化，並不等於能讓金融機構過去不當的授信政策自動改善。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=1",
    "sourceLabel": "金融資產證券化條例第1條"
  },
  "ex-trust-59-practice-49": {
    "text": "受託機構依特殊目的信託計畫發出的證券，表彰的是投資人對信託資產的本金、孳息和其他收益享有的受益權，法定名稱是受益證券。特殊目的公司發的才叫資產基礎證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-59-practice-50": {
    "text": "實體受益證券遺失時，可依法向法院聲請公示催告，保障其權利。不能把遺失救濟理解成不用記名、不須簽證或不能用帳簿劃撥；這些是不同的發行和交付規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-59-practice-51": {
    "text": "金融機構提供保證，是由資產池外的第三方加入承擔風險，屬外部信用增強。利差或現金準備帳戶則是在證券化安排內留出緩衝，不能因同樣是信用增強就算外部。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-59-practice-52": {
    "text": "讓資產移轉可以對抗債務人，原則須依法通知、寄送公告證明等；原創始機構依條件續作服務機構並完成公告，則有例外。僅在契約寫「不另通知」並非這條准許的替代方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=5",
    "sourceLabel": "金融資產證券化條例第5條"
  },
  "ex-trust-59-practice-53": {
    "text": "投資人的收益依賴特定資產池的現金流，因此信用評估重點在資產品質、現金流及增強安排，不能說只按創始機構自身信用評等。創始機構把資產移轉出去，正是要把兩者分開考量。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-59-practice-54": {
    "text": "特殊目的公司採股份有限公司組織，不是有限公司、兩合公司或無限公司。名稱雖叫特殊目的，仍有法律明定的組織形式及與證券化相關的營業限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-59-practice-55": {
    "text": "主管機關檢查執行證券化計畫的機構，例如提供資產的創始機構、受託機構和經辦收款的服務機構。單純買入證券的私募受益人不是執行計畫的一方，並未因持有受益權就列為檢查對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-59-practice-56": {
    "text": "全權委託若採委任關係，出資的委任人指定保管機構。受任人負責決定如何投資，但原則上不是自己再選擇替客戶持有財產的機構，藉以維持管理與保管分工。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=11",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第11條"
  },
  "ex-trust-59-practice-67": {
    "text": "起算點是主管機關核准清算之後，原則上三個月內完成基金清算。信託契約終止、核准開始清算與完成清算是不同時間，不能把期限從投資人交回憑證時算。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-59-practice-71": {
    "text": "每個集合管理運用帳戶都須留有最低流動性，按該帳戶的淨資產價值計算，不低於百分之五。這是帳戶整體比例，不是要求每一種流動資產都各占百分之五。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310040&flno=3",
    "sourceLabel": "集合管理運用金錢信託流動性資產範圍及比率準則第3條"
  },
  "ex-trust-59-practice-72": {
    "text": "除條款另有約定，信託業每個營業日都要分帳戶算每一受益權單位的淨值，為申購及分配等作業提供參考。不是每兩個營業日或每週做一次。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=22",
    "sourceLabel": "信託資金集合管理運用管理辦法第22條"
  },
  "ex-trust-59-practice-73": {
    "text": "集合管理帳戶可依法存款，但存放的金融機構須符合適用的評等條件。這不表示任何公司債都可買，也不能拿集合帳戶去辦放款、提供擔保或一概從事證券信用交易。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310034",
    "sourceLabel": "信託資金集合管理運用管理辦法"
  },
  "ex-trust-59-practice-74": {
    "text": "主管機關有依法命令終止的權力；契約約定等途徑也可能使帳戶終止。信託公會負責部分自律、代收報送或審查協助，不是有權自行命令帳戶終止的主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310034",
    "sourceLabel": "信託資金集合管理運用管理辦法"
  },
  "ex-trust-59-practice-75": {
    "text": "流動性準備列有現金、銀行存款、公債、短期票券等，是為了因應資金需要。上市股票即使能在交易所買賣，也不是這條列舉的流動性資產，其他標的須依法另認定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310040&flno=2",
    "sourceLabel": "集合管理運用金錢信託流動性資產範圍及比率準則第2條"
  },
  "ex-trust-59-practice-76": {
    "text": "客戶甲把錢交給乙銀行管理並指示買丙的基金，甲和乙才是這份特定金錢信託的當事人；丙是投資標的的基金機構，不因客戶選了該基金就和客戶另簽一份信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-59-practice-79": {
    "text": "不動產資產信託以特定不動產或相關權利交付信託，不是先向投資人收一筆錢再買不動產。後一種才是不動產投資信託；最低資本額及發行方式要按業務類別分開看。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-59-practice-80": {
    "text": "此處比較的是衍生性商品未沖銷空頭部位，與基金持有的相對應證券市值；上限是相對應市值全額，也就是百分之百。它不是用整檔基金淨值作分母，也不是增加投資效率的另一個比率。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029237/ch04/type3/gov36/num11/images/Eg01.pdf#page=11",
    "sourceLabel": "金管會境外基金管理辦法112年12月修正附表：衍生性商品部位限制"
  }
});

// Individually verified explanations, round 8: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-19": {
    "text": "分支機構第一站是自家總管理機構，並非直接通知其他銀行。通報不以財物確實損失為前提，因為即使未得逞，同一手法仍可能轉向別的分行。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-45-1-26": {
    "text": "看的是單一發行公司已發行股份作分母；股票、新股權利證書與債券換股權利證書所代表的股份要一併看。對同一公司上限 5%，不是按銀行核算基數計。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?fileid=0000189259#page=5",
    "sourceLabel": "商業銀行投資有價證券之種類及限額規定第 3 點（105 年修正對照）"
  },
  "ex-control-45-1-28": {
    "text": "票券已由機構保管或登錄後，交割時變更的是集中保管帳簿上的權利歸屬。換手不用把原紙券寄給買方，持有紀錄也不是由一通電話代替。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=26",
    "sourceLabel": "票券金融管理法第 26 條"
  },
  "ex-control-45-1-31": {
    "text": "依題引版本，現金和轉帳都從新臺幣 3 萬元起適用；50 萬元不含在本題所述現金區間，高額現金交易另有防制洗錢規定。不能把轉帳門檻換成 2 萬元。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=356",
    "sourceLabel": "金融機構辦理國內匯款作業確認客戶身分原則第 3、4 點（98 年）"
  },
  "ex-control-45-1-45": {
    "text": "資料庫可用於管理金控已投資的子公司和彙整監理資料，不是為了買新公司或轉交外部公司就可以任意蒐集。用途與保密措施仍受規範。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=2688",
    "sourceLabel": "金管會金管銀法字第 11102253601 號令（112 年重申並取代 93 年令）"
  },
  "ex-control-45-1-46": {
    "text": "警示帳戶與衍生管制帳戶不同。衍生帳戶的疑點若經銀行查明已消失，應由銀行解除相關限制，不必專案報金管會同意；原警示帳戶則按司法通報或期限處理。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC04.aspx?ldate=20140820&lsid=FL039015&lno=10",
    "sourceLabel": "存款帳戶及其疑似不法或顯屬異常交易管理辦法第 10 條（103 年版）"
  },
  "ex-control-45-2-42": {
    "text": "這是舊制上櫃股票部位占「銀行核算基數」的 5%，不是持有一家發行公司股數的 5%。同一比率可能對應兩種限制，先分清分母；後續上櫃股票另有改制。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000104224",
    "sourceLabel": "商業銀行投資有價證券之種類及限額規定第 3 點（修正前後對照）"
  },
  "ex-control-45-2-43": {
    "text": "短期資金僅能放在條文列舉或主管機關核准的項目。普通金融債券和政府債券在清單中，不能因可轉換公司債名稱上也是「債券」便視為同類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380112&FLNO=39",
    "sourceLabel": "金融控股公司法第 39 條"
  },
  "ex-control-45-2-49": {
    "text": "判斷重點在這張紙是否充作「已收手續費」的憑證。以信託申請書代替收據，不會因抬頭不是銀錢收據而免稅；它也不是委託人取得所得所生的扣繳。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0340091",
    "sourceLabel": "印花稅法第 5、9、13 條"
  },
  "ex-control-46-1-3": {
    "text": "同一業別的金融相關轉投資原則上一家。題幹已有例外條件：配合政府政策且經主管機關核准時，才可不受一般家數限制，並非銀行自行認定就可投第二家。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=74",
    "sourceLabel": "銀行法第 74 條"
  },
  "ex-control-46-1-18": {
    "text": "題目問特定的金融同業通報制度：銀行察覺詐騙後能讓其他機構也提高警覺。安全設備規定是在防護行舍，公司治理守則關注經營監督，都不是同業詐騙通報依據。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=1",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 1 點（92 年版）"
  },
  "ex-control-46-1-19": {
    "text": "聯徵中心彙整非警示帳戶的同業詐騙案件、開放查詢的產品，依此要點揭露五年。不要把它和個別警示帳戶的解除、揭露期間混作同一個計時。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=6",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 6 點（92 年版）"
  },
  "ex-control-46-1-32": {
    "text": "題目算單一企業公司債的集中度，分子是原始買進成本，不是現在的債券市價；分母是票券金融公司自身淨值，上限 5%。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006701&lno=8",
    "sourceLabel": "票券金融公司投資債券及股權商品管理辦法第 8 條"
  },
  "ex-control-46-1-33": {
    "text": "票券商負責人的資格規則由法定主管機關訂定，並非中央銀行。不要把央行參與票券交易與貨幣管理，和擔任機構負責人的資格主管權限混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=11",
    "sourceLabel": "票券金融管理法第 11 條"
  },
  "ex-control-46-1-39": {
    "text": "客戶和理專用同一裝置或連線交易，可能是理專掌握客戶網銀資料後代為操作。它是異常查核線索，不是看到相同 IP 就直接認定舞弊，也不是主要用來查假對帳單。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 8 條（官方對照表）"
  },
  "ex-control-46-1-40": {
    "text": "準則列入的是交易量異常「增加」、內控缺失較多與理專交易異常。交易量減少可以另行管理，但不是這條明列的專案查核情形。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 12 條（官方對照表）"
  },
  "ex-control-46-1-45": {
    "text": "銀行派員到證券商是為了收付客戶的證券交易款，並以活期性存款方式處理。這個據點不因此成為一般銀行分行，不能辦定存或全面受理其他存款業務。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL021982&lno=3",
    "sourceLabel": "金融機構派員赴證券商辦理收付款項業務相關規範第 3 點"
  },
  "ex-control-46-2-42": {
    "text": "對單一非金融事業的上限是該被投資事業的實收資本總額或已發行股份總數的 5%。銀行整體投資比率另有以銀行淨值為分母的規定，不適用本題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=74",
    "sourceLabel": "銀行法第 74 條"
  },
  "ex-control-46-2-63": {
    "text": "變更交易方法的有價證券屬預收款券的類型，目的是在申報前先控制交割風險。原鍵在辨識交易類型；現行規定也有一定成數及專戶等例外，不宜背成所有交易一律預收足額。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL007067&FLNO=1",
    "sourceLabel": "證券交易所證券經紀商受託買賣預收款券作業應行注意事項第 1 點"
  },
  "ex-control-47-1-18": {
    "text": "偽票、偽變造信用卡或貸款詐騙都有欺騙手法供同業辨識；單純火災或天災是重大偶發事故，不因此成為這個同業系統所稱的詐騙案件。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=2",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 2 點（92 年版）"
  },
  "ex-control-47-1-19": {
    "text": "兩個關鍵是「得逞與否都報」及「先走內部通報」。分行即使識破，也要立即告知所屬總管理機構；不是等損失出現才向外部單位通報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-47-1-20": {
    "text": "會員機構依規走網路，非會員依舊制用專用書面通報單傳真。題目的「書面」指傳真該表，不是等快遞或掛號寄出實體文件。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-47-1-29": {
    "text": "證照或資格只是條件之一；開始執行票券商業務前，還要完成在票券金融商業同業公會的登記。金管會是監理機關，不是本題所問的登記受理處。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=12",
    "sourceLabel": "票券金融管理法第 12 條"
  },
  "ex-control-47-1-30": {
    "text": "本票的承銷、保證與背書通常要先查發行人與還款來源。例外要同時符合「這筆是承銷」及「本票有其他金融機構保證」，不是只因發行人是公營機構就免徵信。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=29",
    "sourceLabel": "票券金融管理法第 29 條"
  },
  "ex-control-47-1-37": {
    "text": "活期存款按約定可轉到本行或其他金融機構帳戶，轉入後也應有對帳通知。規定禁止的是概括授權轉入支票存款帳戶，不是禁止跨行。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=21&datatype=etype&eadmin=1&edate=20041131&recordNo=1&sdate=20041101",
    "sourceLabel": "金管會 93 年活期存款約定轉帳函釋"
  },
  "ex-control-47-1-40": {
    "text": "簽好名的空白交易單，金額與交易內容還沒由客戶確認，理專不能代為留置。禁止空白留單和保管客戶存摺，不能靠事後報備就消除風險。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 9 條（官方對照表）"
  },
  "ex-control-47-1-44": {
    "text": "警示帳戶剩餘款項可能牽涉數名被害人，需有人督導核對發還程序。規定指定一名副總經理或同等層級主管，不是經理或協理即可。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC04.aspx?ldate=20140820&lsid=FL039015&lno=11",
    "sourceLabel": "存款帳戶及其疑似不法或顯屬異常交易管理辦法第 11 條（103 年版）"
  },
  "ex-control-47-1-45": {
    "text": "證券款項收付可以用活期存款或活期儲蓄存款；定期存款是另一種有期限的業務，不屬派駐在證券商的服務範圍。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL021982&lno=3",
    "sourceLabel": "金融機構派員赴證券商辦理收付款項業務相關規範第 3 點"
  },
  "ex-control-47-2-44": {
    "text": "自用不動產看實際的營業需求，非營業用途的倉庫不能套用營業用倉庫待遇。近期確有自用需求的預購，或就地重建且主要自用，則是法律列出的情形。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=75",
    "sourceLabel": "銀行法第 75 條"
  },
  "ex-control-47-2-47": {
    "text": "一般員工退出時，依信託契約可領股票，或將股票處分後領取現金，不是一律只能領其中一種。公開發行公司內部人另受股權轉讓與申報限制，該函釋要求不得直接領現金。",
    "source": "https://acc.trust.org.tw/law/view/6176",
    "sourceLabel": "金管會員工持股信託領回股票或現金函釋（信託公會收錄）"
  },
  "ex-control-47-2-48": {
    "text": "此題不是問信託本金什麼時候要課稅，而是用申請書代替已收手續費的收入憑證。既然履行收款證明功能，仍應依銀錢收據的規定處理印花稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0340091",
    "sourceLabel": "印花稅法第 5、9、13 條"
  },
  "ex-control-47-2-60": {
    "text": "五十萬元門檻看的是交割付出的「現金」，不是債券面額或交易報價。達新臺幣 50 萬元（含等值外幣）要確認投資人身分並留存紀錄。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAW02.aspx?lsid=FL085298",
    "sourceLabel": "金融機構防制洗錢辦法：大額通貨交易"
  },
  "ex-control-47-2-62": {
    "text": "承銷商如何配售給市場投資人，和公司依法保留股份給員工認購，是兩個不同環節。競價拍賣、詢價圈購及公開申購是配售類型；員工認購不算承銷商的配售方式。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=fl007541&FLNO=4",
    "sourceLabel": "證券商承銷或再行銷售有價證券處理辦法第 4 條"
  },
  "ex-control-47-2-63": {
    "text": "包銷下承銷商承擔未售出部位的風險，報酬上限按包銷總額的 10%；代銷重在代售，手續費上限是代銷總額的 5%。不是兩種都用同一上限。",
    "source": "https://twse-regulation.twse.com.tw/TW/int/DAT01_print.aspx?FLCODE=FE065563",
    "sourceLabel": "證期會：證券承銷商包銷報酬或代銷手續費比率上限"
  },
  "ex-control-48-1-18": {
    "text": "通報的價值是讓其他金融機構能比對異常，而不是各家獨立處理相同手法。要點的目的因此是發揮同業互助、維護信用交易。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=1",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 1 點（92 年版）"
  },
  "ex-control-48-1-19": {
    "text": "發現詐騙的分行即使阻止交易，也要先把案件交給本機構的總管理機構，讓總機構統一對外聯繫；不是分行先報聯徵中心或其他分行。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-48-1-20": {
    "text": "非聯徵中心會員在本題的制度版本以專用單「傳真」通報；不是所有機構都採會員網路，也不能用掛號郵寄的到件時程代替即時通報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-48-1-29": {
    "text": "買賣的是已集中登錄或保管的票券，交割時由帳簿改記所屬帳戶。不必再交紙本票券，電話確認交易也不能取代劃撥。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=26",
    "sourceLabel": "票券金融管理法第 26 條"
  },
  "ex-control-48-1-31": {
    "text": "這題以同一企業為一組，合計為買進其公司債付出的成本，再和票券公司淨值相比。5% 限制個別發行人的集中風險，並非整組債券投資只能做 5%。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006701&lno=8",
    "sourceLabel": "票券金融公司投資債券及股權商品管理辦法第 8 條"
  },
  "ex-control-48-1-40": {
    "text": "網銀密碼原則上應由客戶控制、自行設定，理專不能代為改密碼。若實務涉及交付流程，需有受控機制；這不等於應從一開始排除客戶自己設定。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 8 條（官方對照表）"
  },
  "ex-control-48-1-43": {
    "text": "衍生管制帳戶是開戶人其他帳戶，先限制提款卡、語音、網路等電子交易，並非一律結清。別把偽冒開戶的結清處理套到另一個帳戶類型。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC04.aspx?ldate=20140820&lsid=FL039015&lno=5",
    "sourceLabel": "存款帳戶及其疑似不法或顯屬異常交易管理辦法第 5 條（103 年版）"
  },
  "ex-control-48-1-44": {
    "text": "因為款項發還需核對被害人匯入與帳戶餘額，應由副總經理或相當層級的主管督導；不是規定每件都要交董事會決定。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC04.aspx?ldate=20140820&lsid=FL039015&lno=11",
    "sourceLabel": "存款帳戶及其疑似不法或顯屬異常交易管理辦法第 11 條（103 年版）"
  },
  "ex-control-48-1-45": {
    "text": "建資料庫的法定目的之一是管理已投資的子公司，而非取得客戶資料後供外部公司互換。向主管機關報送集團營運資料也是允許目的，但都要有保密控管。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=2688",
    "sourceLabel": "金管會金管銀法字第 11102253601 號令（112 年重申並取代 93 年令）"
  },
  "ex-control-48-2-46": {
    "text": "如果銀行用申請書證明收到手續費，就要按它作為銀錢收據的功能判斷印花稅。表單名稱及它原先是申請用途，不會取消收款憑證的性質。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0340091",
    "sourceLabel": "印花稅法第 5、9、13 條"
  },
  "ex-control-48-2-63": {
    "text": "題目沿用舊制：證交所職員雇員列為不受理之對象。未成年人有法定代理人辦理、破產者已復權，則不能直接比照其相反情形拒絕；不要把舊制對交易所人員的文字當成現行規定。",
    "source": "https://twse-regulation.twse.com.tw/TW/int/DAT01.aspx?FLCODE=FE065221",
    "sourceLabel": "臺灣證券交易所證券經紀商受託契約準則第 2 條（歷史修正）"
  },
  "ex-control-49-1-17": {
    "text": "分支發現案件便循銀行內部通報，而非直接報經濟犯罪防制中心；總機構與聯徵中心須事先明定聯絡窗口，才有後續跨機構通報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=4",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 4 點（92 年版）"
  },
  "ex-control-49-1-20": {
    "text": "兩個通報圈按界線分：銀行內是總管理機構與自己的分支；銀行外是各金融機構與聯徵中心。洗錢防制處並不是這兩個圈的成員分界。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006524&lno=3",
    "sourceLabel": "金融同業間遭歹徒詐騙案件通報要點第 3 點（92 年版）"
  },
  "ex-control-49-1-28": {
    "text": "股權集中度以被投資公司的全部已發行股份計算，不能只計手上的普通股票；題列兩種換股或新股權利所代表的股份一併計入，合計上限 5%。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?fileid=0000189259#page=5",
    "sourceLabel": "商業銀行投資有價證券之種類及限額規定第 3 點（105 年修正對照）"
  },
  "ex-control-49-1-38": {
    "text": "即使事前與客戶有概括約定，仍不能據此把活期存款轉進支票存款帳戶。題目限制的是「概括授權」加「支票存款」，不是一般跨行活期存款轉入。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=21&datatype=etype&eadmin=1&edate=20041131&recordNo=1&sdate=20041101",
    "sourceLabel": "金管會 93 年活期存款約定轉帳函釋"
  },
  "ex-control-49-1-40": {
    "text": "對帳單是要讓客戶用獨立於理專的管道核對交易，因此不應交各營業單位自行製發。比對聯絡資料、主管訪談及親領控管都是避免資訊被截斷的配套。",
    "source": "https://law.banking.gov.tw/chi/GetLawFile.ashx?FileID=0000264623",
    "sourceLabel": "銀行防理專挪用客戶款項相關自律規範第 11 條（官方對照表）"
  },
  "ex-control-49-1-43": {
    "text": "銀行先依開戶資料聯繫、協商發還，無法聯絡才洽請警方協尋一個月。這是一個聯絡步驟，不是該帳戶解除警示的期限。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC04.aspx?ldate=20140820&lsid=FL039015&lno=11",
    "sourceLabel": "存款帳戶及其疑似不法或顯屬異常交易管理辦法第 11 條（103 年版）"
  },
  "ex-control-49-2-41": {
    "text": "這題不是算銀行用多少錢投資，而是算在同一家公司可持有多少股份。計入題列股票及權利證書代表的股份，以該公司總發行股份的 5% 為上限。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?fileid=0000189259#page=5",
    "sourceLabel": "商業銀行投資有價證券之種類及限額規定第 3 點（105 年修正對照）"
  },
  "ex-control-49-2-61": {
    "text": "法人須以可證明獲授權的人辦理；未經代理的未成年人、破產未復權者，不會因單純提出申請就符合開戶資格。題目的職員選項沿用舊制。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DAT06.aspx?FLCODE=FL007113&FLDATE=20111026&LSER=001",
    "sourceLabel": "臺灣證券交易所證券經紀商受託契約準則第 2 條（歷史版）"
  },
  "ex-control-47-1-31": {
    "text": "保存起點是參加人帳簿和相關憑證「登載日」，不是這張票的到期日。集中保管機構須至少保存五年，供日後核對送存及交割紀錄。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDAT08.aspx?ldate=20040924&lsid=FL019546",
    "sourceLabel": "短期票券發行登錄集中保管帳簿劃撥作業辦法第 14 條（93 年版）"
  },
  "ex-control-49-1-30": {
    "text": "紙本短期票券送存後由集中保管機構保管，但票券真偽仍由送存的票券商負責。保管責任不等於驗證並擔保票券真偽；買賣的款券同步則是另一條規範。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDAT08.aspx?ldate=20040924&lsid=FL019546",
    "sourceLabel": "短期票券發行登錄集中保管帳簿劃撥作業辦法第 17 條（93 年版）"
  }
});

// Individually verified explanations, round 8: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-46-1-6": {
    "text": "這題只問開狀、通知、押匯及託收的對象。這一款列境外個人、法人、政府機關及金融機構，並未列境內法人；別把其他款可能准許的業務對象一起帶進來。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380037",
    "sourceLabel": "國際金融業務條例"
  },
  "ex-credit-46-1-44": {
    "text": "進口外匯業務按交易日彙報，辦理後的下一個營業日就要把交易日報傳至央行。不是月報，也不是從承作日起有五個營業日可以補送。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-46-1-45": {
    "text": "以新臺幣買入進口所需外匯，要開的是進口結匯證實書；沒有以新臺幣結購才發其他交易憑證。開狀保證金比率由指定銀行自訂，兩件事不要混在一起。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-46-2-41": {
    "text": "進口商將來要付外幣，可以先約定買入價格；出口商將來會收到外幣，可以先約定賣出價格。兩者都把未來換匯價格鎖住，並不能防止貨物損壞或對方國家禁止付款。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C007006",
    "sourceLabel": "央行｜遠期外匯與換匯交易作業規範"
  },
  "ex-credit-46-2-42": {
    "text": "這四個條件中只有 CIP 將安排貨運保險的義務交給賣方。CPT 與 CFR 也由賣方安排主運送，但不因此負投保義務；信用狀應把保險條件寫進文件要求。",
    "source": "https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm",
    "sourceLabel": "ICC｜Incoterms 2020：CPT 與 CIP"
  },
  "ex-credit-46-2-43": {
    "text": "間接保證看的是簽發結構：本地銀行出具相對保證，支持另一家銀行向最終受益人出具保證。履約、財務、押標金這些名稱描述的是保障用途，不表示經過第二家銀行。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_AUS",
    "sourceLabel": "ICC｜URDG 758：相對保證、獨立性及終止"
  },
  "ex-credit-46-2-44": {
    "text": "判斷點是銀行按信用狀約定在未來到期日付款，或先承兌遠期匯票。即使沒有匯票、改採憑單延期付款，也不會成為即期信用狀。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ",
    "sourceLabel": "ICC｜UCP 600"
  },
  "ex-credit-46-2-45": {
    "text": "用途是買進能多年使用的設備，通常需配合投產及現金回收期分期還本，因此歸入機器設備貸款；購料放款較著重生產週轉，不是看放款採哪一種幣別。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/Loans/Pages/MLTIC.aspx",
    "sourceLabel": "輸出入銀行｜中長期輸入融資"
  },
  "ex-credit-46-2-47": {
    "text": "不能一律認為兩種工具都適用 UCP 600。擔保信用狀可以在條款中選用 ISP98 或適用的 UCP 600；獨立保證也可約定 URDG 758，先讀個別文件約定。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm",
    "sourceLabel": "ICC｜ISP98 擔保信用狀慣例"
  },
  "ex-credit-46-2-48": {
    "text": "三角貿易可能由第三地供應商直接把貨送到終端買主所在地，授信銀行未必經手控制提貨的單據，較難把貨物流和應收款逐筆核對。這不是說所有三角貿易一律不予融資。",
    "source": "https://www.eximbank.com.tw/zh-tw/bankservice/loans/documents/rf_faq_moe_20111024.pdf#page=3",
    "sourceLabel": "輸出入銀行｜轉融資問答：第三地裝運案件"
  },
  "ex-credit-46-2-51": {
    "text": "這三種交易都可先裝運再收款，但提貨條件不同：D/P 是付款才交單，D/A 是先承兌才交單，O/A 則通常由賣方直接交單、按約定到期收款。",
    "source": "https://ei.eximbank.com.tw/Pages/APFQA.aspx?item=2",
    "sourceLabel": "輸出入銀行｜記帳與託收的單據交付差異"
  },
  "ex-credit-46-2-52": {
    "text": "利率和匯率都屬市場價格；價格變動使部位價值或收益變動，因此列市場風險。若是對方付不出錢則屬信用風險，自己籌不到資金履約才是流動性風險。",
    "source": "https://www.bis.org/committees/bcbs/basel-framework/standard/mar/10/inforce/2023-01-01/published/2020-03-27",
    "sourceLabel": "巴塞爾銀行監理委員會｜市場風險分類"
  },
  "ex-credit-46-2-53": {
    "text": "這種安排是「寄售」：賣方把貨交給代理人代售，待代理人售出才匯回貨款，不是先約定到期日由買方承兌，也不是分期回收一筆已成交的買賣價款。",
    "source": "https://www.trade.gov/methods-payment",
    "sourceLabel": "美國商務部國際貿易署｜付款與寄售"
  },
  "ex-credit-46-2-54": {
    "text": "子狀單據要趕得及整理或換單，才能再提示主狀。若給子狀的提示時間反而更長，銀行可能已對子狀付款卻趕不上主狀收款；這是配合兩份獨立信用狀的風險考量。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-47-1-6": {
    "text": "銀行 OBU 的行政監理歸金管會、業務主管機關是中央銀行。題目依順序問行政與業務，把兩機關對調或選同一機關都不合規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380037",
    "sourceLabel": "國際金融業務條例"
  },
  "ex-credit-47-1-44": {
    "text": "原則是外幣貸款不得換成新臺幣；出口外幣貸款的例外在「出口後」，不是出口前。國內顧客的交易文件或央行核准文件是另一項憑辦要件。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-47-1-45": {
    "text": "本國銀行的 OBU 對單一法人的題示額度，以總行淨值為分母，上限是 15%；另有同一客戶各營業單位授信合併計算的規定，不是每家分行各有一份上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380071",
    "sourceLabel": "國際金融業務分行管理辦法"
  },
  "ex-credit-47-2-41": {
    "text": "遠期信用狀下會形成有到期日的付款承諾，銀行可按承諾折價買入，讓出口商提早取得現金。題問的是信用狀買斷：D/A、D/P 是託收，不是這一題所指的信用狀架構。",
    "source": "https://www.tcb-bank.com.tw/company-banking/deposit-exchange/import-export/export/forfaiting",
    "sourceLabel": "合作金庫｜遠期信用狀賣斷實務"
  },
  "ex-credit-47-2-42": {
    "text": "不能只憑申請人一封信消滅對受益人的承諾。獨立保證須按條款及適用規則確認是否到期、是否收到有效解除等；申請人與保證行的委任關係並不替代這些條件。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_AUS",
    "sourceLabel": "ICC｜URDG 758：相對保證、獨立性及終止"
  },
  "ex-credit-47-2-44": {
    "text": "不是買方缺錢，也不是換匯價格變了，而是交易國因外匯短缺限制對外清償。即使買方有本國貨幣仍無法對外付款，屬國家風險中的移轉風險。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/ECI/Pages/MLTECI.aspx",
    "sourceLabel": "輸出入銀行｜中長期延付輸出綜合保險：政治危險"
  },
  "ex-credit-47-2-45": {
    "text": "機器是借款企業用來生產的資產；正常授信先看營運現金能不能支付本息。折舊是非現金費用，評估時可與盈餘一起換算現金，不會真的收到一筆折舊款。出售機器較接近備用處分，不宜當正常還款來源。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/Loans/Pages/MLTIC.aspx",
    "sourceLabel": "輸出入銀行｜中長期輸入融資"
  },
  "ex-credit-47-2-46": {
    "text": "信用狀提供開狀行對相符提示的付款承諾，銀行可以查開狀行信用與單據條件後評估回收。訂單或合約只有交易雙方的約定；D/P、D/A 託收行原則上不是付款保證人。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ",
    "sourceLabel": "ICC｜UCP 600"
  },
  "ex-credit-47-2-48": {
    "text": "買斷是銀行先拿資金換取應收帳款，和銀行先替客戶承諾付款、等條件成就才可能出款不同。判斷直接還是間接授信，要看是否已實際提供資金。",
    "source": "https://fci.nl/en/international-factoring-faq?language_content_entity=en",
    "sourceLabel": "FCI｜國際應收帳款承購與信用保護"
  },
  "ex-credit-47-2-50": {
    "text": "Usance L/C 是遠期信用狀，付款尚未到期，出口商才有用折價換取現款的需要。無追索權說的是合約約定的應收款付款風險，不表示單據有瑕疵或出口商違約也一律由買斷行承擔。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urf800-rules.htm?AGENT=ICC_FIN",
    "sourceLabel": "ICC｜URF 800 無追索權應收款買斷"
  },
  "ex-credit-47-2-51": {
    "text": "貸款買設備，主要看設備投產後能否創造足夠營運現金償還；靠新借款或股東另行挹注還舊款，不是較健全的主要來源。選項中的成數與期限是題示授信慣例，不是各銀行都適用的法定上限。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/Loans/Pages/MLTIC.aspx",
    "sourceLabel": "輸出入銀行｜中長期輸入融資"
  },
  "ex-credit-47-2-52": {
    "text": "出口押匯在裝船後以運送、發票等文件辦理。若還在備料或生產，憑訂單、輸出契約或信用狀申請的週轉貸款，才是這題的裝船前融資。",
    "source": "https://www.eximbank.com.tw/zh-tw/FAQ/Loans/CTEC/Pages/default.aspx",
    "sourceLabel": "輸出入銀行｜裝船後出口融資與申貸文件"
  },
  "ex-credit-47-2-53": {
    "text": "負面表列以原則開放、例外列管為起點。管制貨號和海關協助查核表要分開辨認；不能把共有查核條件的貨品全當成領輸出入許可證的管制品，更不能倒推管制品較多。",
    "source": "https://fbfh.trade.gov.tw/fh/ap/listIEGuidef.do?q_type=1",
    "sourceLabel": "國際貿易署｜限制輸入與海關協助查核分類"
  },
  "ex-credit-47-2-54": {
    "text": "承購服務可含融資、帳務管理、催收與約定內的買方信用保障；如果因賣方交錯貨等原因遭買方抗辯，爭議標的是賣方履約，而非買方單純不能付款。",
    "source": "https://fci.nl/en/media/36559/download#page=12",
    "sourceLabel": "FCI｜國際應收帳款承購規則：商業爭議"
  },
  "ex-credit-48-1-6": {
    "text": "管理外匯條例在這裡採法定列舉：外國貨幣、外國票據、外國有價證券。銀行實務上可能用到外匯存款等名詞，但選項要以第 2 條所列三類作答。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380026",
    "sourceLabel": "管理外匯條例第 2 條"
  },
  "ex-credit-48-1-45": {
    "text": "出口結匯憑的是國內顧客的交易單據。憑國外同業委託文件是出口信用狀通知、保兌的規則，不適合套到同一點下的出口結匯。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-48-2-41": {
    "text": "若預計支付美元，新臺幣貶值會讓每美元成本上升，應鎖定買進美元的價格；預售美元方向相反。若已有同額到期的美元收入，也可與支出自然抵銷。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C007006",
    "sourceLabel": "央行｜遠期外匯與換匯交易作業規範"
  },
  "ex-credit-48-2-42": {
    "text": "戰爭同時可能阻斷匯款、運送及商業活動；本題按風險來源分類，發生原因在進口國的政治與安全環境，不是個別買方的財務狀況。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/ECI/Pages/MLTECI.aspx",
    "sourceLabel": "輸出入銀行｜中長期延付輸出綜合保險：政治危險"
  },
  "ex-credit-48-2-43": {
    "text": "Standby L/C 是開狀行對受益人的備用付款承諾。它可用於保障履約或還款；Sight 和 Usance 則是在分辨商業信用狀的付款時點。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm",
    "sourceLabel": "ICC｜ISP98 擔保信用狀慣例"
  },
  "ex-credit-48-2-45": {
    "text": "ICC(A) 採較廣的承保方式，但仍有免責條款，並非任何損失都賠。以題中各種貨物保險範圍比較，A 比 B、C 或傳統 FPA 廣，對作為擔保的貨物較有利。",
    "source": "https://iumi.com/wp-content/uploads/2025/01/Guide_to_Marine_Cargo_Insurance.pdf#page=29",
    "sourceLabel": "國際海上保險聯盟｜Institute Cargo Clauses A、B、C"
  },
  "ex-credit-48-2-47": {
    "text": "買方遠期的重點是融資給進口商：按安排由銀行對外付款，進口商再於所給的融資期屆滿時清償。賣方遠期的基礎則是出口商原本接受延後收款。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-48-2-49": {
    "text": "出口商把單據直接寄給進口商提貨，之後依帳期收款，就是 O/A。若單據經銀行控制到付款才交付，是 D/P；若等買方承兌才交付，是 D/A。",
    "source": "https://ei.eximbank.com.tw/Pages/APFQA.aspx?item=2",
    "sourceLabel": "輸出入銀行｜記帳與託收的單據交付差異"
  },
  "ex-credit-48-2-50": {
    "text": "沒有裝船單據前，通常是憑訂單、輸出契約或信用狀籌備生產。出口押匯的融資標的是出貨後送交的單據，因此列在裝船後，即使出貨前已有信用狀也不變。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/export-loan",
    "sourceLabel": "合作金庫｜裝運前、後外銷貸款"
  },
  "ex-credit-48-2-51": {
    "text": "買方不付款，受影響的是出口商的貨款，因此出口商投保。銀行代為託收，不會只因經手單據就成為要保人。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/ECI/Pages/CDPDAECI.aspx",
    "sourceLabel": "輸出入銀行｜託收方式輸出綜合保險"
  },
  "ex-credit-48-2-52": {
    "text": "開狀行承諾可付的金額提高，才會增加本題所指的信用額度占用。延後日期或重排裝運條件可能改變風險期間，卻不等同提高付款金額；實際修改仍經核准。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ",
    "sourceLabel": "ICC｜UCP 600"
  },
  "ex-credit-48-2-53": {
    "text": "擔保信用狀按條款提出相符文件即可請款，不一律以先取得法院確定判決為前提。若條款特別約定某項證明，才檢查它是否已交；不要把法庭認定當成通案。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm",
    "sourceLabel": "ICC｜ISP98 擔保信用狀慣例"
  },
  "ex-credit-43-1-6": {
    "text": "OBU 可收受境外法人外匯存款。判斷不只看幣別，還要看客戶是否為條文列舉的對象；不能把境內外所有公司的外幣存款都套用同一款。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380037",
    "sourceLabel": "國際金融業務條例"
  },
  "ex-credit-43-2-44": {
    "text": "Factoring 是將應收帳款讓與承購商以取得服務，常搭配融資、帳務管理、催收，及按契約提供的信用保障。與單純代收不同，重點是應收債權的讓與。",
    "source": "https://fci.nl/en/international-factoring-faq?language_content_entity=en",
    "sourceLabel": "FCI｜國際應收帳款承購與信用保護"
  },
  "ex-credit-43-2-47": {
    "text": "子狀條款要能讓銀行取得主狀請款所需單據。若子狀要求的投保百分比低於主狀，銀行收到的保單可能不符主狀，造成已履行子狀卻無法依主狀收款。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-43-2-49": {
    "text": "海運載貨證券不只證明收運，依其性質及背書等條件可讓持有人向運送人請求交付貨物。不是每種運送收據都有相同功能，也不是所有海運單都可轉讓。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070002",
    "sourceLabel": "海商法｜載貨證券"
  },
  "ex-credit-44-1-6": {
    "text": "有價證券承銷這一款限定在中華民國境外。題目把「境外」改成「境內」，超出這一款的授權；不能用其他列舉的外幣業務來補足。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380037",
    "sourceLabel": "國際金融業務條例"
  },
  "ex-credit-44-2-47": {
    "text": "Master L/C 是先收到、用來支持另一份信用狀的主狀；向供應商另外開出的是子狀。背對背是另開獨立信用狀，不是單純把原信用狀轉讓。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-45-1-44": {
    "text": "進口開狀的保證金收取比率由指定銀行自行決定；它可將客戶資力、擔保及交易文件風險納入審核，不是央行規定所有開狀一律收固定比例。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-45-2-43": {
    "text": "如果信用狀適用 UCP 600，保險單據的保險金額應與信用狀使用同一幣別，便於直接核對最低保額並衡量暴險。依第 28 條，不能只看換算後的數字足額就忽略幣別不符。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ",
    "sourceLabel": "ICC｜UCP 600"
  },
  "ex-credit-45-2-48": {
    "text": "主狀受益人多是中間商，他持收到的主狀向銀行申請另開子狀給供應商。最終買方通常是主狀申請人；不能把主狀申請人和子狀申請人對調。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-45-2-53": {
    "text": "出口押匯審核的是信用狀要求的單據及其一致性。銀行不替買賣雙方查驗貨物品質；即使貨物有瑕疵，單據是否相符仍應另按信用狀及適用規則判斷。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_HQ",
    "sourceLabel": "ICC｜UCP 600"
  }
});

// Individually verified explanations, round 9: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-60-practice-2": {
    "text": "分類看委託人原本交付的是什麼。客戶先把錢交給銀行，之後銀行再按指示買國外有價證券，仍屬金錢信託；只有原本直接把證券交付信託，才是有價證券信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-60-practice-3": {
    "text": "申購手續費對應買進基金的作業，信託管理費則對應銀行管理這筆信託財產的服務。契約應載明受託人報酬的標準與計算方式；銀行不提供本金保證，也就沒有題目所說的信託保證費。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-60-practice-4": {
    "text": "特定金錢信託由委託人保留運用決定權，所以是張三自己或他委任的人具體指示買哪個標的。受託銀行依指示執行，境外基金經理公司則管理基金本身，不是替張三決定買哪一檔。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-60-practice-7": {
    "text": "境外基金的國內銷售資格有計價幣別及成立期間等條件，管理機構也須符合一定監理條件；但沒有要求每一檔基金都須由穆迪或標普評到 A 級以上。不要把特定債券等投資標的的評等門檻轉套到整檔基金。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400122",
    "sourceLabel": "境外基金管理辦法"
  },
  "ex-trust-60-practice-8": {
    "text": "契約要用書面，並具體列出受託人報酬的標準、計算方法、支付時期等。法定列舉是「受託人之責任」，並沒有把籠統的「受託人之權利」列成這一項，選項是刻意替換用字。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-60-practice-9": {
    "text": "特定金錢信託由客戶自行或交由他指定的人給出具體投資指示；銀行不能自己替客戶決定所有用途，還承諾本金及收益。銀行可依契約買國內外基金，但不能把它當成有保證利率的存款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-60-practice-11": {
    "text": "收受的錢如何用，應由委託人或其指定的人具體決定，不能由受託銀行取代。範圍及方式要寫進契約，但寫進去的指示也不能突破相關法規。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-60-practice-14": {
    "text": "我國居住個人持有信託投資而分得符合條件的海外所得，應按所得基本稅額規則判斷是否納入；不是一律百分之十扣繳，也不是一經分配就當成出售財產所得。是否實際有應納稅額仍要看年度門檻及其他所得。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340115&flno=12",
    "sourceLabel": "所得基本稅額條例第12條"
  },
  "ex-trust-60-practice-15": {
    "text": "銀行分支機構要經主管機關許可，才能兼營信託業務；不能自行開辦。以現金交付再購買外國證券仍是金錢信託，銀行與客戶之間是信託關係，而且不保本保息。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=13",
    "sourceLabel": "信託業法第13條"
  },
  "ex-trust-60-practice-16": {
    "text": "在一般境外基金規則下，政府公債、公司債或股票和商品現貨是不同類型。題目不得選的是直接投資商品現貨，不能因為某些基金依法可使用衍生商品，就認為可直接持有商品。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=23",
    "sourceLabel": "境外基金管理辦法第23條"
  },
  "ex-trust-60-practice-17": {
    "text": "接受資金按指示購買境外基金，銀行不能承諾擔保本金，也不能承諾最低收益率，所以 C、D 正確。客戶與銀行簽的是信託契約，不是選項所寫代理契約；結匯也不是用委託人名義。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-60-practice-20": {
    "text": "信託契約要載明存續期間，但這項規定並沒有統一要求特定金錢信託至少一個月、半年或一年。實際日期仍要照契約和產品條款，無法定最低期間不等於不用約定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-60-practice-21": {
    "text": "甲把資金交給銀行依指定目的持有、管理和運用，雙方簽的是特定金錢信託契約。銀行雖替甲執行投資指示，整體權利義務仍是信託，不只是一項代理或承攬工作。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-60-practice-22": {
    "text": "史小姐交付的是一百萬元本金，因此是委託人；甲銀行接受資產代為管理，是受託人。基金公司管理 ABC 基金，不是這份客戶信託契約的受託人，投入的一百萬元也不是已賺得的收益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-60-practice-24": {
    "text": "員工透過持股會代表人和銀行訂立信託，員工及受託機構間仍是信託關係。代表人代理簽約不會讓員工與受託銀行變成僱傭、承攬或普通委任。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-60-practice-25": {
    "text": "退出或終止時返還原信託財產，不等於當天又賺一筆所得；投資期間發生的所得應分開按規定課稅。返還方式仍看契約，並非只能先賣股票再交現金，所以這題 A、B 都錯。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=65",
    "sourceLabel": "信託法第65條"
  },
  "ex-trust-60-practice-26": {
    "text": "信託股票對外由受託人依法行使表決，員工或代表人則可依契約參與指示。不要把受益人及作出指示的人，與實際以登記股東名義對外表決的受託人混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20-1",
    "sourceLabel": "信託業法第20-1條"
  },
  "ex-trust-60-practice-28": {
    "text": "滾入平均成本是以固定金額長期、分批買進，價格高買得少，價格低買得多。題目找錯項，這不是為了短期進出設計；分散買入時點也不表示可以消除股價下跌風險。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-60-practice-30": {
    "text": "員工透過持股信託持有股票，市場價格漲跌原則由參加員工承擔，並非受託銀行提供保本。受託銀行若違法或違約可能另負賠償責任，這和一般市場風險不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-60-practice-31": {
    "text": "公司現金增資時，信託專戶的股票是由受託人名義持有，認購權也先向該名義人發出。員工可以依契約參與、分配認購權益，但不能只因是信託委託人就以名義股東直接向公司認購。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20",
    "sourceLabel": "信託業法第20條"
  },
  "ex-trust-60-practice-32": {
    "text": "保管只是依約保有證券或處理相關作業，不必移轉所有權；證券信託則涉及將財產權交付受託人依信託本旨管理。兩者可能都轉交保有，但不能一概說都轉移所有權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-60-practice-34": {
    "text": "認股權證、政府公債和公司債券都屬證券性質，可在適法情況下作為信託財產。公益彩券是按抽獎規則兌獎的憑券，不是本題所說的有價證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=6",
    "sourceLabel": "證券交易法第6條"
  },
  "ex-trust-60-practice-35": {
    "text": "交易所把借券依交易條件分為定價、競價及議借。撮合可以描述系統處理某些委託的方式，但不是與這三類並列的第四種借券交易類型，所以選 B、C、D。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL007044&FLNO=18",
    "sourceLabel": "證交所有價證券借貸辦法"
  },
  "ex-trust-60-practice-36": {
    "text": "信託公示影響的是能不能對抗第三人，不是一起決定信託在當事人之間的效力。辦理信託過戶或依法由集保通知發行公司，仍是為了讓對外法律關係可識別。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-60-practice-38": {
    "text": "基金用信託財產借款，須依契約遵守法定用途，例如配發信託利益、給付證券孳息或營運所需。單以償還不動產前順位抵押貸款為由，不是本題所列可以運用借款的法定用途。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=19",
    "sourceLabel": "不動產證券化條例第19條"
  },
  "ex-trust-60-practice-40": {
    "text": "僅辦不動產資產信託的信託公司，設立時最低實收資本額為新臺幣三億元。十億元是僅辦不動產投資信託等其他類型的門檻，二十億元則是一般信託公司標準。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310029&flno=3",
    "sourceLabel": "信託業設立標準第3條"
  },
  "ex-trust-60-practice-41": {
    "text": "受益證券把投資權益拆小，便於交易並由專業機構經營。在次級市場買賣，錢主要在投資人之間移轉；不能因為之後較容易流通，就說「透過次級市場」能直接更快替基金募集新資金。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-60-practice-42": {
    "text": "不動產資產信託的受益權以受益證券表彰，受益權的行使和轉讓以該證券為準。信託契約規範受益權內容，但不能把口頭承諾或契約本身當成證券的交付方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=38",
    "sourceLabel": "不動產證券化條例第38條"
  },
  "ex-trust-60-practice-43": {
    "text": "委託人把特定資產移轉給受託機構後，名義上持有信託財產的是受託機構，不再是原委託人。原來交付財產的人可能仍有信託利益，但那不等於仍以所有人名義持有不動產。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-60-practice-44": {
    "text": "這是事後報備的期限：募集完成後五個營業日內，受託機構要報請主管機關備查。不是從初次申請募集日算，也不是把營業日當成連續的日曆天。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=14",
    "sourceLabel": "不動產證券化條例第14條"
  },
  "ex-trust-60-practice-45": {
    "text": "私募直接列舉的機構有信託業、保險業、證券業等，投顧業沒有因為同為金融業就列在這一款。若要以其他資格參與，須另外符合適用規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=13",
    "sourceLabel": "不動產證券化條例第13條"
  },
  "ex-trust-60-practice-46": {
    "text": "地上權、不動產役權及農育權，都是在他人不動產上依法享有使用利益的物權。租賃權來自租約，主要是當事人間的債權；在特定情況下可對抗第三人，也不因此變成法定用益物權。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-trust-60-practice-47": {
    "text": "合格受益人提出請求後，若有召集權的人十五日內不召集，符合法定持分條件的受益人可報經許可後自行召集。題目抓的是這個十五日門檻，不等於會議必須在十五日內開完。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=24",
    "sourceLabel": "金融資產證券化條例第24條"
  },
  "ex-trust-60-practice-48": {
    "text": "受託機構向符合主管機關所定條件的這類特定人私募，應募人總數最多三十五人。這是針對題目的應募人類別，不是所有金融機構在任何私募情形都共用的上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-60-practice-49": {
    "text": "特殊目的公司公開招募資產基礎證券，申請核准或申報生效的是證券主管機關。因原始資產多來自金融機構，並不表示由中央銀行負責審查公開發行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-60-practice-50": {
    "text": "主管機關依法委託專業人員檢查受託機構，規定由受檢查的受託機構負擔費用。主管機關是發動檢查的一方，不表示它要付法律明定由受檢對象負擔的成本。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-60-practice-51": {
    "text": "特殊目的信託承作證券化，須依規定向主管機關申請核准或申報生效，並有書面的特殊目的信託契約。它是金融證券化的特別架構，不是可以逕依一般民事信託就省略申報的情況。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-60-practice-53": {
    "text": "資產從創始機構移交特殊目的機構後，投資人主要看該批資產的現金流和信用增強安排。創始機構可另受委託收取本息，但代收並不等於證券的信用基礎只能看創始機構的整體信用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-60-practice-54": {
    "text": "證券化可以讓金融機構從既有資產取得資金、擴大籌資管道，但不會讓原借款人更有能力還款。要分清楚金融機構可以移轉或分散承擔的信用風險，和借款人本身會不會違約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=1",
    "sourceLabel": "金融資產證券化條例第1條"
  },
  "ex-trust-60-practice-55": {
    "text": "監察人是為了維護持有特殊目的信託受益權的投資人，不是代原借款人維護權益。創始機構及受託機構的利害關係人不能擔任，正是為了保持監察獨立性。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-60-practice-56": {
    "text": "保管機構管理帳戶、紀錄財產及依約收取收益，但不對投資成果提供保證。不要把管理財產的行政服務，和產生投資報酬或承擔市場風險混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=11",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第11條"
  },
  "ex-trust-60-practice-58": {
    "text": "基金募集許可由發行與經理基金的證券投資信託事業申請，不是由保管銀行申請。保管銀行負責持有基金資產、配合交割或分配等工作，和募資主管的角色分開。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-60-practice-62": {
    "text": "募集證券投資信託基金後，基金資產應交給符合資格的保管機構，投信負責投資管理，但不得因此自行保管基金資產。這項分工讓管理者與掌管款券的人彼此制衡。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-60-practice-63": {
    "text": "境外投資人需要在臺灣有依法指定的代理人或代表人，境外華僑不會只因具華僑身分就自動免除這項安排。另有國內保管機構的指派規則，不能把保管機構和代理人當成同一角色。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400011&flno=10",
    "sourceLabel": "華僑及外國人投資證券管理辦法第10條"
  },
  "ex-trust-60-practice-64": {
    "text": "境外華僑及外國人要投資我國證券，依規定辦理投資人登記的受理單位是臺灣證券交易所。可能另有外匯或稅務申報，但那些流程不取代投資登記。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400011&flno=11",
    "sourceLabel": "華僑及外國人投資證券管理辦法第11條"
  },
  "ex-trust-60-practice-67": {
    "text": "若由保管機構擔任清算人，期限原則仍是主管機關核准清算後三個月。基金什麼時候到期和主管機關何時核准是兩個時間點；除依法獲准延展外，不從到期日另算半年。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400082&flno=80",
    "sourceLabel": "證券投資信託基金管理辦法第80條"
  },
  "ex-trust-60-practice-68": {
    "text": "限制條件要看雙方的持股方向及比例。投信持有銀行百分之五，不等於已達條文所列百分之十門檻；另有投資投信達百分之十、擔任董事或基金簽證銀行等情形，則可能需要先獲核准。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-60-practice-70": {
    "text": "公債、短期票券及銀行存款屬規定列舉的帳戶流動性資產。公司債即使可能列入一般資產的投資標的，也不是這張流動性準備清單的當然項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310040&flno=2",
    "sourceLabel": "集合管理運用金錢信託流動性資產範圍及比率準則第2條"
  },
  "ex-trust-60-practice-71": {
    "text": "帳戶監察人須獨立並符合資格；曾在相關領域任教五年以上符合題目這項學術經驗條件。信託業的員工及其利害關係人並不是適合用來監督自己帳戶的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310034",
    "sourceLabel": "信託資金集合管理運用管理辦法"
  },
  "ex-trust-60-practice-72": {
    "text": "適用非專業投資人的集合管理帳戶，可依法投資符合條件的金融債券、上市或上櫃股票。未上市公司股票不因為也是股份就可比照；應區別非專業及專業帳戶的適用投資規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310034",
    "sourceLabel": "信託資金集合管理運用管理辦法"
  },
  "ex-trust-60-practice-74": {
    "text": "依這項集合管理運用辦法，信託受益權不得轉讓。受益人依約申請退出、結算取得應有款項，是跟帳戶辦理退出，不是直接把受益權賣給他人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=18",
    "sourceLabel": "信託資金集合管理運用管理辦法第18條"
  },
  "ex-trust-60-practice-75": {
    "text": "沒有另行約定時，信託業每個營業日要為每一帳戶算出每一信託受益權的淨值。這是分帳戶、分受益權單位計算，不是把同一信託業的所有帳戶合併後每旬算一次。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=22",
    "sourceLabel": "信託資金集合管理運用管理辦法第22條"
  },
  "ex-trust-60-practice-76": {
    "text": "依題目所考的境外基金規則，增加投資效率的未沖銷多頭部位上限為基金淨資產價值的百分之四十。不要用同一分母來判斷所有衍生交易；避險用空頭部位有相對應證券市值的限制。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029237/ch04/type3/gov36/num11/images/Eg01.pdf#page=11",
    "sourceLabel": "金管會境外基金管理辦法112年12月修正附表：衍生性商品部位限制"
  },
  "ex-trust-60-practice-77": {
    "text": "提供投資人須知是揭露商品資訊，讓人能看清風險與費用，不是保本或保證報酬。投資建議、主動推介及承諾收益各另有規則；本題不應把交付須知也視為禁止行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=39",
    "sourceLabel": "境外基金管理辦法第39條"
  }
});

// Individually verified explanations, round 9: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-2-1": {
    "text": "風險偏好是銀行為了達成目標，願意承擔多少、哪一類風險。辨識是找出風險，因應是決定怎麼處理，兩者都不表示願意承擔到什麼程度。",
    "source": "https://www.bis.org/publ/bcbs195.pdf",
    "sourceLabel": "巴塞爾委員會 Principles for the Sound Management of Operational Risk"
  },
  "ex-control-45-2-22": {
    "text": "法院要扣押的金額高於存款時，銀行作為第三人，應在收受命令後十日內以書狀向執行法院聲明異議。不是自己縮減扣押額後就不用回報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010004&FLNO=119",
    "sourceLabel": "強制執行法第 119 條"
  },
  "ex-control-45-2-23": {
    "text": "新開戶櫃檯的影像至少留六個月，較一般營業場所留存的兩個月久，以便追查偽冒開戶。這題問的是開戶櫃檯錄影，不是所有客戶資料的保存期。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=442",
    "sourceLabel": "金融機構安全維護管理辦法第 7 條（101 年公告）"
  },
  "ex-control-45-2-26": {
    "text": "趕送保用的是營業日：自授信翌日起七個營業日內，逐案送移送通知並處理保證手續費。批次保證不代表可等累積數週才合併通報。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小企業信用保證基金：間接保證送保流程"
  },
  "ex-control-45-2-19": {
    "text": "付款端須如實反映兩個退票原因：餘額本來就不夠，且該票已辦掛失止付。只寫「業經止付」會漏掉資金不足這一事實。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006407&lno=5",
    "sourceLabel": "票據法施行細則第 5 條"
  },
  "ex-control-45-2-39": {
    "text": "出口押匯時銀行拿出口單據後先把款撥給出口商，再向境外收款。先提供資金使它成為授信，不是單純託收，也不是只按匯率兌換貨幣。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10–15 條"
  },
  "ex-control-46-1-8": {
    "text": "董事會處理治理重大事項，例如營運計畫、財報及股權性募集。稽核「主管」任免有董事會層級要求，但不能把它擴成每位一般內稽人員的任免。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0400127&FLNO=7",
    "sourceLabel": "公開發行公司董事會議事辦法第 7 條：董事會應討論事項"
  },
  "ex-control-46-1-13": {
    "text": "開戶櫃檯有較高的偽冒追查需要，錄影至少留六個月。一般場所的兩個月是另一保存標準，不能直接套到開戶紀錄。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=442",
    "sourceLabel": "金融機構安全維護管理辦法第 7 條（101 年公告）"
  },
  "ex-control-46-1-21": {
    "text": "大額通貨交易以現金收入或付出達新臺幣 50 萬元為門檻，等值外幣也計入。重點是現金收付，不是開戶餘額到 50 萬元，也不是達百萬才查。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAW02.aspx?lsid=FL085298",
    "sourceLabel": "金融機構防制洗錢辦法：大額通貨交易"
  },
  "ex-control-46-1-27": {
    "text": "無追索權應收帳款若有承購商或保險公司提供保障，列報時點不是從一般逾期開始計。待確認不理賠之日起算，三個月內向聯徵中心列報。",
    "source": "https://law.banking.gov.tw/chi/printNewsContent.aspx?msgid=1216",
    "sourceLabel": "金管會金管銀外字第 09850003180 號函"
  },
  "ex-control-46-1-36": {
    "text": "若同一人可以發起交易、核准並覆核自己，錯誤或利益衝突就難被發現。原則是辨識這些衝突，將互為牽制的權責分開，不是指派給同一人。",
    "source": "https://www.bis.org/publ/bcbsc131.pdf#page=3",
    "sourceLabel": "巴塞爾委員會銀行內部控制架構原則 6（1998 年）"
  },
  "ex-control-46-1-43": {
    "text": "半小時是聯徵中心收到通報後，將警示資料轉入信用資料庫的作業頻率，不是每家銀行可以等半小時再對外通報。兩個動作的責任單位不同。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000318208#page=1",
    "sourceLabel": "金融機構發還滯留於警示帳戶內剩餘款項之處理作業程序第 3、4 點"
  },
  "ex-control-46-2-8": {
    "text": "各單位自行查核後，獨立內稽才做覆核、追蹤改善與必要時覆查。不能把每份自行查核報告一律直接呈總經理，和整體內控的後續報告混為一談。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000204706#page=15",
    "sourceLabel": "金管會：金融控股公司及銀行業內部控制及稽核制度實施辦法修正對照表"
  },
  "ex-control-46-2-13": {
    "text": "結帳盤點出現短少，須即時報告並當天列「其他應收款」，留下追查與追回的帳。若列其他應付款就把方向寫反；不能先藏起差額。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL072682&lno=6",
    "sourceLabel": "信用合作社統一會計制度第 6 條（99 年版：出納作業）"
  },
  "ex-control-46-2-15": {
    "text": "金庫是一般監視錄影範圍的一部分，最低保存兩個月。六個月適用於新開戶櫃檯、ATM及其周邊等指定區域，不能把較長的例外當成每個位置的標準。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=442",
    "sourceLabel": "金融機構安全維護管理辦法第 7 條（101 年公告）"
  },
  "ex-control-46-2-17": {
    "text": "依法需法定代理人允許卻尚未取得時，銀行作為契約相對人，催告須給至少一個月。期限內不答，視為拒絕承認，不是默示同意。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0000001&FLNO=80",
    "sourceLabel": "民法第 80 條"
  },
  "ex-control-46-2-18": {
    "text": "對境內居住者代扣的利息所得稅，前一月所扣稅款於次月十日前繳清。不要套用非境內居住者逐筆按代扣日起算十日的規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0340003&FLNO=92",
    "sourceLabel": "所得稅法第 92 條"
  },
  "ex-control-47-1-26": {
    "text": "無追索權案件若因買方原因逾期，而且承購商或保險公司確定不理賠，起算點是確定不理賠日，三個月內填報買方資料。一般有追索權才是依賣方逾期列報。",
    "source": "https://law.banking.gov.tw/chi/printNewsContent.aspx?msgid=1216",
    "sourceLabel": "金管會金管銀外字第 09850003180 號函"
  },
  "ex-control-47-1-39": {
    "text": "發卡以客戶提出申請並完成審核為前提。新增一張卡不能當作員工可代替客戶決定的選項，受委託推廣人員也不因有行銷委託而能代勾。",
    "source": "https://law.banking.gov.tw/chi/FLAW/FLAWDAT08.aspx?ldate=20150629&lsid=FL006433",
    "sourceLabel": "信用卡業務機構管理辦法（104 年版）"
  },
  "ex-control-47-1-43": {
    "text": "分行查知警示帳戶走內部通報；總行接獲後對外報的是金融聯合徵信中心，讓資料可供同業比對，不是交由銀行公會或財金公司建檔。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000318208#page=1",
    "sourceLabel": "金融機構發還滯留於警示帳戶內剩餘款項之處理作業程序第 3、4 點"
  },
  "ex-control-47-2-1": {
    "text": "董事會的責任是監督全行法遵風險的管理。法遵人員執行監測、稽核定期檢視，都是在協助，不表示董事會可以把監督責任交出去。",
    "source": "https://www.bis.org/publications/200504-guidelines-compliance-and-compliance-function-banks",
    "sourceLabel": "巴塞爾委員會銀行法規遵循功能指導原則 1（2005 年）"
  },
  "ex-control-47-2-4": {
    "text": "自行查核是單位先檢視自己的執行狀況；稽核單位再獨立追蹤問題是否改善。法遵主管有其他職責，不能用法遵自評替代這一次的稽核覆查。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000204706#page=15",
    "sourceLabel": "金管會：金融控股公司及銀行業內部控制及稽核制度實施辦法修正對照表"
  },
  "ex-control-47-2-12": {
    "text": "銀行截留偽變造新臺幣後，依規送中央銀行發行局處理。若另有犯罪嫌疑可報司法機關偵辦，但移送假券幣的行政處理機關仍是中央銀行。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA01001005&LawIDRelate=LA05013000",
    "sourceLabel": "中央銀行：金融機構處理偽造變造仿造新臺幣券幣辦法"
  },
  "ex-control-47-2-14": {
    "text": "出納辦理現金、票據及有價證券收付或保管；開發信用狀是銀行替客戶作出附條件付款承諾，屬授信作業，不是出納經手款券就能辦的業務。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10–15 條"
  },
  "ex-control-47-2-22": {
    "text": "可轉讓定存單的利息按規定與本金於到期支付，不是每月領息。題目所列一個月至一年是它的存期上下限，不是付息頻率。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=9&lsid=FL029480",
    "sourceLabel": "銀行發行可轉讓定期存單作業要點第 9 點（91 年）"
  },
  "ex-control-47-2-25": {
    "text": "伯叔之子是堂兄弟，屬四親等旁系血親，不在二親等血親內。兄弟姊妹是二親等；其配偶或其所獨資的事業也可能落入其他列舉類別。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=33-1",
    "sourceLabel": "銀行法第 33-1 條"
  },
  "ex-control-47-2-26": {
    "text": "短期營運週轉仰賴借款人的正常營運收入還款，因此要先看業務、產銷和近期財務。購置機器的計畫通常是資本支出貸款才會優先核對。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10–15 條"
  },
  "ex-control-47-2-31": {
    "text": "未成年人的特有財產不能用「家長同意」四字就送作擔保；處分須是為了子女自身利益。審查要看擔保目的與受益人，不能只看簽名是否齊全。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0000001&FLNO=1088",
    "sourceLabel": "民法第 1088 條"
  },
  "ex-control-48-1-11": {
    "text": "治理要保障股東知情並參與、在股東會行使表決權；不是讓出資股東取得「豁免權」。題目用名稱相似的權利混淆股東的實際權能。",
    "source": "https://www.ba.org.tw/Upload/303d023c-2b81-4cd2-8967-3dceb305fea6/6dd60e5d-f5af-48ff-8254-94627ec5b8a5/%E9%8A%80%E8%A1%8C%E6%A5%AD%E5%85%AC%E5%8F%B8%E6%B2%BB%E7%90%86%E5%AF%A6%E5%8B%99%E5%AE%88%E5%89%87%E5%85%A8%E6%96%87.pdf",
    "sourceLabel": "銀行公會銀行業公司治理實務守則"
  },
  "ex-control-48-1-39": {
    "text": "申請其他卡片須有客戶自己的意思表示。發卡機構職員和外包行銷人員都不能以「順便辦一張」為由，在申請上擅自附加勾選。",
    "source": "https://law.banking.gov.tw/chi/FLAW/FLAWDAT08.aspx?ldate=20150629&lsid=FL006433",
    "sourceLabel": "信用卡業務機構管理辦法（104 年版）"
  },
  "ex-control-48-1-42": {
    "text": "一般刑事查詢函須說明案件及查詢必要，並經警察局局長或副局長等規定層級判行。不能僅因是警察機關發文，就不審查公文目的與核決層級。",
    "source": "https://law.banking.gov.tw/chi/NewsContent.aspx?msgid=776",
    "sourceLabel": "金管會 95 年銀行提供客戶往來交易資料及其他相關資料注意事項"
  },
  "ex-control-48-2-9": {
    "text": "在原因未查明時，櫃上多出的錢可能是客戶多交或應退回款項，不能立即當成銀行收入。先列其他應付款再查明，和現金短少列其他應收款方向相反。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL072682&lno=6",
    "sourceLabel": "信用合作社統一會計制度第 6 條（99 年版：出納作業）"
  },
  "ex-control-48-2-10": {
    "text": "出納重在實體款項或有價證券的經管、收付和保管。把當日帳目彙總編成日計表是會計工作，不因其中包含出納資料就變成出納職務。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL072682&lno=6",
    "sourceLabel": "信用合作社統一會計制度第 6 條（99 年版：出納作業）"
  },
  "ex-control-48-2-11": {
    "text": "題目問金庫錄影，依當時所引安全維護規則至少保存兩個月。通常容易記錯為六個月，後者是開戶櫃檯、ATM與周遭的指定留存時間。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=442",
    "sourceLabel": "金融機構安全維護管理辦法第 7 條（101 年公告）"
  },
  "ex-control-48-2-16": {
    "text": "非境內居住者的扣繳款不能等到次月固定期限才解繳。這裡的十日由代扣稅款日這一事件算起，不是次月十日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0340003&FLNO=92",
    "sourceLabel": "所得稅法第 92 條"
  },
  "ex-control-48-2-23": {
    "text": "關係人分散在多個名義戶，仍須合併辨識曝險。借款分散卻匯到關係人或私人戶、先撥款再補手續，不能列作正確控管。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=33-3",
    "sourceLabel": "銀行法第 33-3 條"
  },
  "ex-control-48-2-66": {
    "text": "貼現是先扣利息再買入未到期商業票據，屬企業週轉融資。信用卡消費款和個人購買耐久財的貸款，才是消費金融常見型態。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10–15 條"
  },
  "ex-control-49-1-29": {
    "text": "國庫券是條文明列的例外。只說「經金融機構保證」還不夠，該保證機構本身也須經評等；基於實際交易的本票或匯票則須有受款人背書。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=5",
    "sourceLabel": "票券金融管理法第 5 條"
  },
  "ex-control-49-1-42": {
    "text": "偵查需要及案由清楚、並經規定層級核准時，警察機關可依程序直接行文銀行查詢，不必另取得金融主管機關或銀行公會核准。",
    "source": "https://law.banking.gov.tw/chi/NewsContent.aspx?msgid=776",
    "sourceLabel": "金管會 95 年銀行提供客戶往來交易資料及其他相關資料注意事項"
  },
  "ex-control-49-1-44": {
    "text": "「每半小時」是聯徵中心接報後更新信用資料庫的間隔；題目不是問警示要持續多久，也不是請分行等一小時後再對外通報。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000318208#page=1",
    "sourceLabel": "金融機構發還滯留於警示帳戶內剩餘款項之處理作業程序第 3、4 點"
  },
  "ex-control-49-1-45": {
    "text": "初報是讓主管機關即時知道有重大事故；事件詳細情況與處理進度另有期限，自通報次日起算七個「營業日」內函報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDAT0801.aspx?ldate=20201116&lsid=FL083955",
    "sourceLabel": "金融機構通報重大偶發事件之範圍申報程序及其他應遵循事項第 3 點（109 年版）"
  },
  "ex-control-49-2-8": {
    "text": "內部稽核具獨立地位，可依各單位自行查核的落實與改善結果建立考核基礎。若標準由受查營業單位自行決定，就難以公平比較或督促改善。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000204706#page=15",
    "sourceLabel": "金管會：金融控股公司及銀行業內部控制及稽核制度實施辦法修正對照表"
  },
  "ex-control-49-2-9": {
    "text": "這是流通真幣的污破損，題目所問兌換點是臺灣銀行。若涉及偽造幣，則走截留及送中央銀行等另一程序，不能把兩種情形混答。",
    "source": "https://www.cbc.gov.tw/tw/cp-704-57150-0D7A7-1.html",
    "sourceLabel": "中央銀行：污破損新臺幣券幣兌換"
  },
  "ex-control-49-2-12": {
    "text": "實際現金少於帳上，不由員工自行補錢抹去差額。先列其他應收款，讓原因、責任及後續是否收回仍能在帳上追查。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL072682&lno=6",
    "sourceLabel": "信用合作社統一會計制度第 6 條（99 年版：出納作業）"
  },
  "ex-control-49-2-13": {
    "text": "現金收付、票券及證券保管和兌換是資產實物的經管；傳票是記帳及稽核憑據，其保管並不是出納保管款券的職責。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL072682&lno=6",
    "sourceLabel": "信用合作社統一會計制度第 6 條（99 年版：出納作業）"
  },
  "ex-control-49-2-16": {
    "text": "非境內居住者的扣繳款，銀行須在代扣日起算十日內解繳。境內居住者適用的次月十日不能互換；題目問銀行的繳庫期限，不是申報綜所稅期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0340003&FLNO=92",
    "sourceLabel": "所得稅法第 92 條"
  },
  "ex-control-49-2-21": {
    "text": "本題按財政部歷史函釋，門檻為被繼承人存款餘額二十萬元以下。省略的是向銀行出示繳清或免稅證明，不是可以不把這筆存款計入遺產總額。",
    "source": "https://ttc.mof.gov.tw/FB/FB120/13142",
    "sourceLabel": "財政部函釋：被繼承人存款二十萬元以下免附遺產稅證明"
  },
  "ex-control-49-2-22": {
    "text": "以銀行受理註記申請為計時起點，銀行有二個營業日把單據核轉票交所。不能把這個傳送時限和發票人於退票後可申請的期限混在一起。",
    "source": "https://www.twnch.org.tw/faqList/faq1.html",
    "sourceLabel": "台灣票據交換所：票信新制問答第 17 題"
  },
  "ex-control-49-2-37": {
    "text": "出口押匯是銀行憑出口單據先讓出口商取得資金，而非只收件代轉國外。是否先墊付，就是此題區分授信與代收款的關鍵。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf",
    "sourceLabel": "銀行公會會員授信準則第 10–15 條"
  },
  "ex-control-47-2-16": {
    "text": "二千元說的是「算出來的應扣稅額」，不是利息收入只有二千元。普通利息的小額免扣與短期票券等分離課稅例外不同；免扣也不等於免稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0340028&FLNO=13",
    "sourceLabel": "各類所得扣繳率標準第 13 條"
  },
  "ex-control-49-2-10": {
    "text": "為避免同一人能獨自開金庫，出納與主管指定的人員要分管並會同。按這類出納分工，不能只由會計和總務替代日常的出納控管。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "信用合作社統一會計制度第 6 條出納作業第 151、155 條（99 年）"
  },
  "ex-control-48-2-7": {
    "text": "核對金庫進出、換密碼、抽查現金，都在查實體資金的出納風險。客戶遺失印鑑後更換，是存款身分和印鑑管理問題，並非這組出納查核事項。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "信用合作社統一會計制度第 6 條出納作業第 150、156、158 條（99 年）"
  }
});

// Individually verified explanations, round 9: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-44-1-31": {
    "text": "計算這項徵信門檻時，先以聯徵歸戶餘額加上這次申貸金額，再扣得扣的存單質借及進出口押匯。這只影響此處的徵信門檻，不是把押匯從所有授信風險報表排除。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-44-1-32": {
    "text": "出口押匯靠已出貨的出口單據先取得資金，還款通常隨貨款收回，目的是週轉，而不是購建廠房或添置長期資產。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-44-1-36": {
    "text": "質借利率由各銀行自行斟酌，沒有「一律按原牌告加一碼」的法定公式。質借期限不能超過原存單到期日，且不能另提保證人；這些是不同的規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-44-2-1": {
    "text": "間接送保取得核准後，銀行仍要自授信翌日起七個營業日內申報該筆送保並匯交手續費；不能以核准在先就視為已完成移送。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小信保基金｜間接與授權送保"
  },
  "ex-credit-44-2-2": {
    "text": "貼現把未到期票款先換成現金，用於填補收款時間差；銀行公會授信準則把它列在週轉資金貸款，而非資本支出貸款，也不是只出具付款承諾。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-44-2-19": {
    "text": "有沒有市場、能否達到預計銷量，決定計畫有沒有穩定收入支付本息，對應 Payment（償還來源）。這和辨認誰是借款人或擔保品有哪些是兩個判斷。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-44-2-22": {
    "text": "把安全存量提高到四個月，表示多佔用一個月的購貨資金；銷售和收款速度若沒改善，企業得準備更多自有資金或週轉融資。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-44-2-28": {
    "text": "短期週轉金通常補支付存貨、材料、薪資到收回貨款的缺口。資本性支出買的是多年使用的資產，應以回收年期匹配融資，不是這一類缺口。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-44-2-35": {
    "text": "促參法第 37 條列興建或營運設備或技術、污染防治設備或技術、研發與人才培訓。大宗進口原物料是營運投入之一，但不是這一條列舉的投資抵減項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070062",
    "sourceLabel": "促進民間參與公共建設法第 37 條"
  },
  "ex-credit-44-2-38": {
    "text": "民法第 513 條把就承攬報酬請求辦理抵押權登記的權利給承攬人；銀行若審核債權順位而要求聲明，應向權利人取得。現行不是工程開工就自動取得已登記抵押權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=513",
    "sourceLabel": "民法第 513 條｜承攬人抵押權登記"
  },
  "ex-credit-44-2-71": {
    "text": "逾期利息自到期或視為到期起計，基金納入代位清償的部分最多六個月。上限限制的是基金保證範圍，不代表銀行對借款人的全部利息請求也只能有六個月。",
    "source": "https://www.smeg.org.tw/basic/?code=node1795&func=node&join=1795&mode=download&path=55u05o6l5L%282Bh55So5L%282Bd6K2JXzIwMDgyMzA5NDYyNQ%283D%283D.pdf#page=4",
    "sourceLabel": "中小信保基金｜直接信用保證要點：代位清償"
  },
  "ex-credit-45-1-28": {
    "text": "徵信報告提供事實與風險判斷，不是核貸的唯一依據。依授信準則，授信會議讓徵信單位參與，營業單位則要書面說明同意或駁回的理由。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-45-1-29": {
    "text": "可依該條酌情免徵信的一項條件，是存款在「本行」並能十足擔保。另一銀行的定存單即使價值足夠，也不能直接套用這個例外。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-45-1-32": {
    "text": "擔保透支在客戶實際超過帳戶餘額提款時由銀行出資，不能因尚未動用額度，或已經有擔保，就把它混為保證、開狀等間接授信。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-45-1-34": {
    "text": "第 20 條把安全、流動、公益、收益和成長列為授信基本原則。借款戶、資金用途、償還來源、債權保障、授信展望則是個案審核的五個面向，不是題目問的那一組。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-45-2-14": {
    "text": "延長的是信保基金核發的保證書有效期。銀行須在原期限屆滿前敘明原因申請延長三個月，並非貸款本身自動展延，也不是動用後才補件。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小信保基金｜間接與授權送保"
  },
  "ex-credit-45-2-23": {
    "text": "固定資產通常靠投產後的營運現金償債。用淨利加回已扣除而不實際支現的折舊，是簡化的估法；仍須考慮存貨與應收帳款等變化，不能把折舊本身當收入。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-45-2-25": {
    "text": "額度沒用，銀行仍要在約定期間內備妥資金，所以可依約計收承諾費。尚未動撥不會因此變成借款利息；實際費率要看貸款契約。",
    "source": "https://www.lma.eu.com/news-publications/lma-guides?itemid=1&search_str=facility+agreement",
    "sourceLabel": "Loan Market Association｜聯貸指引"
  },
  "ex-credit-45-2-26": {
    "text": "購售電合約先約定承購人、價格或計價方式，使發電廠未來的銷售條件比較可預測。這主要減少發電後賣不出去或售價難估的風險，不會自動排除施工延誤或超支。",
    "source": "https://ppp.worldbank.org/sector/energy/energy-power-agreements/power-purchase-agreements",
    "sourceLabel": "世界銀行｜購售電合約與市場風險"
  },
  "ex-credit-45-2-39": {
    "text": "專案能否完工、可否產生足夠現金，才是融資能不能從正常營運收回的首要判斷。擔保品變現是違約時的補救，不應用來替代可行性評估。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-45-2-40": {
    "text": "聯貸可分散每家銀行的曝險，並讓借款人取得單一銀行難以供應的額度，但各銀行仍須自行遵守同一人或同一關係人的授信上限，除非另有明確法定例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380217",
    "sourceLabel": "銀行法第 33 條之 3 授權規定事項辦法"
  },
  "ex-credit-46-1-29": {
    "text": "判斷點是用本行存款設質且能十足擔保；定期存單、存摺存款在這兩個條件都滿足時，均得酌情免徵信。不是一律應免，也不包含他行存單。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-46-1-32": {
    "text": "自償性授信連結特定交易，通常可由該批貨款或票款收回。融資性商業本票保證讓企業籌到資金，不能只因存在一張票就當作已有一筆對應交易的收款。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-46-1-38": {
    "text": "存款人以自己的定期存款，在存款的同一家銀行辦理存單質借，規則明定不得再要求另提保證人。不要把此規則擴大成「有任何擔保品就不能徵保」。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-46-2-1": {
    "text": "完成授信後，授信單位從翌日起算七個營業日內填送移送通知、匯交已收手續費。已核貸不等於已送保；逾期是否有例外須看基金是否同意。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小信保基金｜間接與授權送保"
  },
  "ex-credit-46-2-9": {
    "text": "基金的用途是協助企業經營，或依可適用計畫協助創業個人；不是替個人日常消費承保。以自然人名義申請和申請消費性貸款，是不同件事。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/1/1?NodeId=58",
    "sourceLabel": "中小信保基金｜保證對象"
  },
  "ex-credit-46-2-17": {
    "text": "企業每輪雖會賣出存貨、收回帳款，仍得保留下一輪營運需要的最低存貨和現金。這塊常態缺口才是經常性週轉貸款要補的部分，不只是一張票到期前的資金。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-46-2-19": {
    "text": "要求借款人「不得出售應收帳款」是限制某個行為，故屬否定條款。若是要求定期交財報或維持必要保險，則是要求積極履行的肯定條款。",
    "source": "https://www.eba.europa.eu/sites/default/files/document_library/Publications/Guidelines/2020/Guidelines%20on%20loan%20origination%20and%20monitoring/884283/EBA%20GL%202020%2006%20Final%20Report%20on%20GL%20on%20loan%20origination%20and%20monitoring.pdf#page=62",
    "sourceLabel": "歐洲銀行管理局｜貸款條件與契約承諾監控"
  },
  "ex-credit-46-2-20": {
    "text": "自償性貸款通常連結一批貨、一份合約或一筆可收回的帳款。一般透支只是允許在一定額度內先動用資金，並未讓某筆可追蹤交易天然成為還款來源。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-46-2-28": {
    "text": "財務比率限制作為衡量風險的數值門檻，例如負債不可高於某數；不是交報表或投保那種積極作為。在契約分類上也常獨立稱為財務承諾。",
    "source": "https://www.eba.europa.eu/sites/default/files/document_library/Publications/Guidelines/2020/Guidelines%20on%20loan%20origination%20and%20monitoring/884283/EBA%20GL%202020%2006%20Final%20Report%20on%20GL%20on%20loan%20origination%20and%20monitoring.pdf#page=62",
    "sourceLabel": "歐洲銀行管理局｜貸款條件與契約承諾監控"
  },
  "ex-credit-46-2-31": {
    "text": "題目用還款基礎分類：典型短期週轉靠存貨出售或應收款收回；中長期資本支出常要靠未來多期淨現金流。「現金流量型」在此不是說短期授信完全不分析現金流。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-46-2-32": {
    "text": "EPC 把設計工程、設備材料採購和施工交由同一承包架構執行，通常還會約定交付及驗收標準。它是工程契約，和專案發電後向誰售電的 PPA 不同。",
    "source": "https://ppp.worldbank.org/ppp-overview/practical-tools/checklists-risk-matrices/construction-contracts-checklist",
    "sourceLabel": "世界銀行｜工程承包契約風險分配"
  },
  "ex-credit-46-2-33": {
    "text": "年內銷額除以週轉次數，先估算同時尚未回收的交易規模；乘可墊付比率，再扣其他行庫的同類融資，避免同一批票款重複支持額度。這是核額參考，不是依法一律核給。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-46-2-34": {
    "text": "可行性要先看產品市場、技術與財務等，確認工程能做、產出能賣、收入足夠。「變更條件」是進入談判或履約後可能處理的事項，不是題目問的可行性分類。",
    "source": "https://ppp.worldbank.org/library/ppp-reference-guide-ppp-cycle",
    "sourceLabel": "世界銀行｜PPP 參考指南：可行性與風險評估"
  },
  "ex-credit-46-2-35": {
    "text": "EPC 由承包商統籌設計、採購和施工，通常也由其承擔約定範圍內的工程介面、時程與交付風險。不可抗力、業主變更或其他保留風險仍須按契約分配。",
    "source": "https://ppp.worldbank.org/ppp-overview/practical-tools/checklists-risk-matrices/construction-contracts-checklist",
    "sourceLabel": "世界銀行｜工程承包契約風險分配"
  },
  "ex-credit-47-2-13": {
    "text": "資本額或僱用人數達中小企業門檻，只是認定的一關。信保基金一般保證對象另排除金融及保險業，不能只符合規模就推定可送保。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/1/1?NodeId=58",
    "sourceLabel": "中小信保基金｜保證對象"
  },
  "ex-credit-47-2-22": {
    "text": "小額信用貸款主要看個人收入或信用，而非某次出貨、接單、票款入帳後自然清償。它可以是短期貸款，但不等於追隨特定交易的自償融資。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-47-2-25": {
    "text": "工程履約保證額要依招標條件、金額基礎及適用規範判斷，沒有一般固定為合約價金三成的規則。履約保證和預付款按未回收餘額計的還款保證也不是同一件事。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-47-2-26": {
    "text": "預付款已扣回或償還的部分不宜再重複放進保證責任。以尚未收回也不能收回的預付款餘額計算，並受保證書最高金額限制；實際遞減方式以契約為準。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-47-2-27": {
    "text": "商業本票由企業發行，資金來自票券投資人的購買款；銀行提供的是保證，不等於從授信帳戶直接撥給企業一筆資金。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380146",
    "sourceLabel": "票券金融管理法"
  },
  "ex-credit-47-2-28": {
    "text": "可墊付的是企業因真實銷貨而取得、由買方開立的票據。若是借款人自己開票，只能證明其付款承諾，不能證明外部買方會有一筆銷貨款流入。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-47-2-29": {
    "text": "票據背書與票據保證不能用位置判斷成同一件事。背書原則上屬權利移轉與相關責任；若要表示票據保證，應按票據法記載保證意思等法定事項，不能只在本票背面簽章。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法｜背書與保證"
  },
  "ex-credit-47-2-31": {
    "text": "融資性商業本票的保證，要與特定票券和發票人義務相連。有記名票據與現行登記形式等作法；登錄文件可記載保證責任，不能說這一業務的辦法就是另簽一般保證函。",
    "source": "https://cp2.tdcc.com.tw/ufile/4t2w8i3javwx4kd1fwq36dia7nwvckbf.pdf",
    "sourceLabel": "集保結算所｜融資性商業本票登錄表"
  },
  "ex-credit-47-2-38": {
    "text": "正常週轉金還款應從本業把投入的資金收回，例如銷貨後收帳。被投資企業的股利由別家公司營運與決議決定，不是本企業正常營運循環直接回收的資金。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-48-1-27": {
    "text": "徵信以直接向企業訪查及取得可核對的資料為主，外部查詢、同業資料等用來補足或交叉確認。第 12 條也保留「另有規定」的情形。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-48-1-28": {
    "text": "第 16 條所指其他中長期授信達新臺幣二億元，就在一般文件之外加送個案資金來源去路、建廠進度及各項營運與財務預估。看的是規定口徑的總授信，不只本筆金額。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-48-1-31": {
    "text": "進口押匯與存單質借、出口押匯同列可扣除項目。這裡是在算應徵哪些企業資料的門檻，並非表示進口押匯不構成銀行授信。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-48-1-32": {
    "text": "在同一家存款銀行以自己的定期存款存單辦質借，法規不准銀行再要求另一個人作保。此題問的是存單質借的專門規定，不要和住宅貸款規則混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-48-2-7": {
    "text": "題目已明列是新借「短期」週轉金。達二億元須加送財務預估的項目在中長期授信欄；金額相同不會因此把短期案的標準文件改成中長期清單。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-48-2-19": {
    "text": "政治風險和政府承諾牽涉政策、法律或公部門行為，專案公司不能自行控制，所以列外部環境。設備選型或施工驗收較接近技術與執行面的風險。",
    "source": "https://ppp.worldbank.org/library/ppp-reference-guide-ppp-cycle",
    "sourceLabel": "世界銀行｜PPP 參考指南：可行性與風險評估"
  },
  "ex-credit-48-2-23": {
    "text": "票券商承銷的新臺幣本票，最低面額是十萬元，並以十萬元倍數為發行單位，不是一萬元。債票形式另有最高面額；美元本票不能直接套用新臺幣的數字。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006711",
    "sourceLabel": "金管會｜票券買賣面額與承銷本票發行面額"
  },
  "ex-credit-48-2-24": {
    "text": "核額著重銷貨形成的應收票據、應收帳款及其週轉情形。存貨仍未售出時沒有對應買方票款，可用來分析企業整體風險，但不是這道票款額度公式的直接變數。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-48-2-26": {
    "text": "買賣業買進成品、保存後出售，再收回款項；「在製品」是製造業原料投入製程到成品前的中間存貨，不是單純買賣流程中的一站。",
    "source": "https://www.ifrs.org/news-and-events/updates/ifric/2019/ifric-update-november-2019/",
    "sourceLabel": "IFRS｜IAS 2 存貨定義"
  },
  "ex-credit-48-2-27": {
    "text": "貨堆在倉庫或已出售但尚未收帳，都代表資金先被營運占用。在存貨和帳款可合理回收的前提下，短期週轉貸款能補上支出至回款之間的缺口。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則（112 年修訂）"
  },
  "ex-credit-48-2-28": {
    "text": "墊付國內票款是在票據尚未到期前撥貸，應收票據、應收帳款可協助判斷真實銷貨規模和有無重複融資。它不是依機器或廠房原始成本核定。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-48-2-37": {
    "text": "大宗進口原物料不屬第 37 條列舉的設備、技術、研發或訓練項目；本題問的是營利事業所得稅的投資抵減，不是第 38 條的進口關稅待遇。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070062",
    "sourceLabel": "促進民間參與公共建設法第 37 條"
  },
  "ex-credit-48-2-38": {
    "text": "借款人在額度有效期內償還一筆後，可依約再借、恢復可用額度，叫循環動用。一次性貸款即使本金分期償還，也不會因此自動增加可借額度。",
    "source": "https://www.megabank.com.tw/corporate/loan/corp-loan/working-capital-loan/working-capital-loan",
    "sourceLabel": "兆豐銀行｜循環動用週轉貸款"
  },
  "ex-credit-48-2-40": {
    "text": "集保結算所是商業本票上統一指定的擔當付款人，可以委託銀行經辦實際兌償；負責供應到期資金的發行人、保證銀行和受委託的兌償銀行都是不同角色。",
    "source": "https://www.tdcc.com.tw/portal/zh/bonds/openChangeAccountQA",
    "sourceLabel": "集保結算所｜商業本票擔當付款人"
  },
  "ex-credit-48-2-72": {
    "text": "以到期或視為到期之日後未收利息起算，最多認列六個月。這是代償的逾期利息上限，不要和到期日前的積欠利息或保證本金混算。",
    "source": "https://www.smeg.org.tw/basic/?code=node1795&func=node&join=1795&mode=download&path=55u05o6l5L%282Bh55So5L%282Bd6K2JXzIwMDgyMzA5NDYyNQ%283D%283D.pdf#page=4",
    "sourceLabel": "中小信保基金｜直接信用保證要點：代位清償"
  }
});

// Individually verified explanations, round 10: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-38": {
    "text": "法規另以主管機關命令定出交易達一億元就要先取得專業估價報告。達三億元須由兩位以上估價者，是增加估價人數的另一道門檻，不能拿來當申請第一份估價的起點。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?N2=0924000785&cnt=1&datatype=etype&recordNo=1",
    "sourceLabel": "財政部台財融（四）字第0924000785號令"
  },
  "ex-trust-60-practice-18": {
    "text": "受託人有運用決定權且交付信託財產達五千萬元以上，評審每次隨機抽查比率不得低於百分之五。題目中的金額是分級門檻，百分之五才是問的抽查件數比率。",
    "source": "https://www.trust.org.tw/disciplinefiles/0309-9800000014.pdf#page=2",
    "sourceLabel": "信託公會：信託財產評審委員會之組織及評審規範"
  },
  "ex-trust-61-practice-1": {
    "text": "客戶不提供足以判斷風險承受度的資訊，或堅持購買超過其風險等級的商品，都應婉拒，所以選 A、D。年過六十不是這條的自動拒絕事由；評估需要更新時，應先依規定重新檢視。",
    "source": "https://www.trust.org.tw/disciplinefiles/0320110082000001.pdf#page=4",
    "sourceLabel": "信託公會：非專業投資人商品適合度應遵循事項"
  },
  "ex-trust-61-practice-2": {
    "text": "在特定金錢信託中，委託人決定投資內容，但向市場下單的是以受託身分管理資金的銀行。決定的人和對外執行交易的人不是同一角色，不能因此改用委託人名義下單。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-61-practice-3": {
    "text": "集合管理是把已各自簽約交付的信託錢集中運用，仍要切開各人的權益。向不特定人發行受益證券募集資金則是共同信託基金的運作，不是集合管理帳戶直接對外募款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=28",
    "sourceLabel": "信託業法第28條"
  },
  "ex-trust-61-practice-4": {
    "text": "一般代銷機構用自己名義替投資人申購時，有經集保指定專戶辦理的要求；本題的銀行依特定金錢信託契約運用資金，屬明文例外。不是由客戶選擇，也不是銀行要逐案申請才豁免。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=34",
    "sourceLabel": "境外基金管理辦法第34條"
  },
  "ex-trust-61-practice-6": {
    "text": "信託契約約的是受益人怎麼分配實際發生的收益；銀行應照約交付，不是承諾每年一定有收益。信託業法第31條也禁止保證本金或最低收益率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-61-practice-8": {
    "text": "銀行先與基金相關機構約定基金銷售及申購、贖回作業，這是銷售契約。銀行日後和客戶簽的則是特定金錢信託契約，不能把兩層契約都叫成信託契約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=22",
    "sourceLabel": "境外基金管理辦法第22條"
  },
  "ex-trust-61-practice-11": {
    "text": "總代理人委任銷售機構，須以書面為之，讓授權範圍與雙方責任可核對；僅用口頭或一般訊息通知不能替代規定的書面委任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=22",
    "sourceLabel": "境外基金管理辦法第22條"
  },
  "ex-trust-61-practice-12": {
    "text": "美元保本如果存在，是依產品條款由發行方面負責，不能說是受託銀行保證。即使商品到期真還足美元本金，投資人換回新臺幣時仍有匯差；發行人信用與提前出場流動性也另有風險。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-61-practice-13": {
    "text": "最初交付一千萬元，故是金錢信託。甲只框出 A 股票及二十五至三十元的價格區間，銀行可以在區間中實際決定交易時機與價格，這是限定範圍的裁量，不是甲已下完整的特定指示。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-61-practice-16": {
    "text": "此處分類是依投資人資格及適用的保護程度，包括非專業投資人及專業投資人，其中有專業機構投資人。基金是可能購買的商品，不能用「信託基金投資人」取代這些法定資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380204&flno=2",
    "sourceLabel": "信託業營運範圍及風險揭露等管理辦法第2條"
  },
  "ex-trust-61-practice-17": {
    "text": "信託財產評審委員會至少每三個月評審一次，結果報告董事會。金管會是主管監理機關，但不是這項定期內部評審的法定收件人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=21",
    "sourceLabel": "信託業法第21條"
  },
  "ex-trust-61-practice-18": {
    "text": "受託銀行沒有運用決定權時，具體指示由委託人本人或他委任的第三人作出。主管機關訂規則，不替客戶選標的；受益人享有結果，也不一定是有權作出投資指示的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=7",
    "sourceLabel": "信託業法施行細則第7條"
  },
  "ex-trust-61-practice-19": {
    "text": "殯葬業者預收生前契約的費用時，法律原則要求將收取費用的百分之七十五交付信託，不是全部。這項交付比例和受託後各種投資標的的比例限制是不同問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020040&flno=51",
    "sourceLabel": "殯葬管理條例第51條"
  },
  "ex-trust-61-practice-21": {
    "text": "受託人接受財產時須編財產目錄；其後每年至少一次，將新的財產目錄和收支計算表交給委託人及受益人。收支表看資金進出，不是題目所列的資產負債表或分析表。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=31",
    "sourceLabel": "信託法第31條"
  },
  "ex-trust-61-practice-22": {
    "text": "交付的信託財產達五千萬元以上時，每次隨機抽查的件數比例不能低於百分之五。這是評審的抽查率，不是投資限額；金額較低的案件另有至少抽查筆數的規定。",
    "source": "https://www.trust.org.tw/disciplinefiles/0309-9800000014.pdf#page=2",
    "sourceLabel": "信託公會：信託財產評審委員會之組織及評審規範"
  },
  "ex-trust-61-practice-23": {
    "text": "員工通常兼具委託人與受益人，可依約投資服務公司股票；資金集中運用，但員工持分仍各自記錄。退出與返還須查持股會及契約約定，不能逕向銀行要求結算所有財產，所以不選 C。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-61-practice-24": {
    "text": "員工持股計畫讓員工長期累積任職公司的股份，使部分報酬與公司表現連動，是題目要找的勞資共同安排。安養、遺孤與保險金信託，則是因應特定財產管理或照顧需求。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-61-practice-25": {
    "text": "信託股票由受託人以信託財產名義登記持有。個別員工享有約定權益，員工持股會代表人可代理簽約或發出指示，但都不是這批股票的登記持有人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20",
    "sourceLabel": "信託業法第20條"
  },
  "ex-trust-61-practice-27": {
    "text": "信託終止時，依約把員工自己的信託資產交回，不是另外把財產無償贈送給他人，因此不應在返還時再課一筆贈與稅。依約可返還股票、金錢或混合方式，這又是另一個問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340072&flno=5-2",
    "sourceLabel": "遺產及贈與稅法第5-2條"
  },
  "ex-trust-61-practice-28": {
    "text": "每期投入相同金額時，股價越高就只能買到越少的股數，低價反而能買較多。這是定額買進平均成本的原理，題目把高股價和購入股數的關係說反了。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-61-practice-29": {
    "text": "對公司出席股東會並行使表決權的，是持有信託股票的受託人。持股會代表人可能依法依約指示如何投票，但發出指示和以股東名義對外行使權利不是同一件事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20-1",
    "sourceLabel": "信託業法第20-1條"
  },
  "ex-trust-61-practice-32": {
    "text": "交易所把有價證券借貸分為定價、競價與議借：用規定利率、透過競價成交，或由雙方先談條件。三者都是正式交易類型，不能因為有些交易是在平台上撮合，就漏掉議借。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL007044&FLNO=18",
    "sourceLabel": "臺灣證券交易所有價證券借貸辦法"
  },
  "ex-trust-61-practice-34": {
    "text": "政府債券、基金受益憑證與新股權利證書屬證券類型；外幣存款存單代表對銀行的外幣存款債權。名字同樣有「憑證」或「存單」，並不能把後者當成可交付的有價證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=6",
    "sourceLabel": "證券交易法第6條"
  },
  "ex-trust-61-practice-35": {
    "text": "管理型主要是持有、保管、收取股息，以及按約處理增資認購等日常股東事務。把證券借給別人收借券費，需要動用證券來取得收益，屬運用而不是單純管理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-61-practice-36": {
    "text": "董事、監察人、經理人及持股超過百分之十股東，才落入這項股票轉讓申報規則。單純持股百分之五而沒有其他內部人身分，不會只因辦理股票信託就觸發這項事前申報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=22-2",
    "sourceLabel": "證券交易法第22-2條"
  },
  "ex-trust-61-practice-37": {
    "text": "信託公示透過登記或表彰，使交易對手能辨別哪些財產屬信託、哪些是受託人自有財產，依法發生對抗效果。它不是受託人自己口頭說一聲，也不是指期末申報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-61-practice-38": {
    "text": "法定分類看的是受益人收到的基金信託利益；這類分配以利息所得課稅。基金底層可能收租，但受益人並未直接出租那棟樓，不能把他收到的基金分配當成自己的租金收入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=50",
    "sourceLabel": "不動產證券化條例第50條"
  },
  "ex-trust-61-practice-39": {
    "text": "不動產證券化把投資權益分割成許多較小的受益權單位，投資人不用買整棟不動產也能參與。錯項把這項特徵倒過來說成權益不可分割。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-61-practice-40": {
    "text": "依主管機關指定門檻，同一宗不動產或相關權利交易達新臺幣一億元，須先請專業估價者出具報告。不要和條例第22條所定「三億元以上須兩位以上估價者」的另一門檻混淆。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?N2=0924000785&cnt=1&datatype=etype&recordNo=1",
    "sourceLabel": "財政部台財融（四）字第0924000785號令"
  },
  "ex-trust-61-practice-41": {
    "text": "不動產管理機構承接的是受託機構委任的管理或處分工作，並非原委託人直接指派的信託業。募集或私募的整體籌畫由安排機構負責，角色也不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-61-practice-42": {
    "text": "對符合主管機關條件的自然人、法人或基金私募時，此類應募人最多三十五人。題目問這一類的總人數上限，不是所有類別都要各找滿三十五人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=13",
    "sourceLabel": "不動產證券化條例第13條"
  },
  "ex-trust-61-practice-43": {
    "text": "以信託財產依法設定抵押或其他擔保物權後，權利人在設定的範圍內，依法得聲請法院裁定後強制執行。信託財產獨立不等於可以否定符合條件的擔保權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=19",
    "sourceLabel": "不動產證券化條例第19條"
  },
  "ex-trust-61-practice-44": {
    "text": "證券化讓投資人有較多可投資選擇，也可促進既有不動產權益和資金流通。條例並不是為了製造住宅的假性需求；可能的市場副作用不能當成制度設計的預期效益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-61-practice-45": {
    "text": "向公眾募集的不動產資產信託，依法以有穩定收入的不動產或其相關權利為信託財產。還在開發、或根本尚未開發的資產，不能拿這條公開募集規則直接納入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=30",
    "sourceLabel": "不動產證券化條例第30條"
  },
  "ex-trust-61-practice-46": {
    "text": "不動產投資信託基金原則採封閉型，除主管機關核准才有例外。封閉型描述基金結構，「私募」描述向誰募集；兩者並不是同一個分類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=16",
    "sourceLabel": "不動產證券化條例第16條"
  },
  "ex-trust-61-practice-47": {
    "text": "須維護受益人利益，因此創始機構、受託機構職員及其利害關係人都不適合擔任監察人。由受益人會議依法選任的人可以擔任，仍須符合獨立性及資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-61-practice-48": {
    "text": "依計畫付清各期受益證券後，剩餘財產才按安排歸殘值受益人。次順位受益人只表示受償順序較後，不代表清償完成後一定還有權取得全部剩餘財產。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-61-practice-49": {
    "text": "特殊目的信託年度書表，除了資產負債表和損益表，還須作成信託財產管理及運用報告。只看企業的一般財務報表組合而選現金流量表，會漏掉本條要求的管理報告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=36",
    "sourceLabel": "金融資產證券化條例第36條"
  },
  "ex-trust-61-practice-50": {
    "text": "要為受益人共同利益提出召集請求，原則須達本金持分總數百分之三，並把提議事項及理由寫明。百分比以本金持分算，不是有三成受益人或湊到固定三個人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=24",
    "sourceLabel": "金融資產證券化條例第24條"
  },
  "ex-trust-61-practice-51": {
    "text": "私募證券後續轉讓仍受對象限制，不因一開始完成私募就能自由賣給任何人。銀行、票券或信託業屬可符合規定的機構類型，但仍須看適用條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-61-practice-52": {
    "text": "創始機構是有金融資產移轉予證券化載體的受規範機構。銀行、票券金融公司及保險業是明列類型；投信事業沒有因為會管理基金，就自動取得題目所問的資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-61-practice-54": {
    "text": "把金融資產交付給特殊目的信託的一方是創始機構，在信託關係中是委託人。受託機構負責持有並按計畫管理資產；投資人買受益證券，才是享有受益權的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-61-practice-55": {
    "text": "把原本難以立即變現的資產證券化，有助流動性和增加籌資管道，符合條件時也可能改善資本配置。但不會因此必然擴大銀行資產負債規模，這不是固定效果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=1",
    "sourceLabel": "金融資產證券化條例第1條"
  },
  "ex-trust-61-practice-57": {
    "text": "基金保管機構須符合主管機關訂定的資格，包括由認可的信評機構評定達一定等級。不是由投信公司自己替保管銀行做信評，也不是單靠銀行資本額或央行許可替代該條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-61-practice-60": {
    "text": "投信事業負責投資決策，並依規定指示基金保管機構處理款券交割。個別投資人只持有基金受益權，不能直接指揮基金保管銀行替整個基金交割。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-61-practice-62": {
    "text": "基金保管機構如果同時擔任投信事業董事，會有利益衝突疑慮。依規定要先由金管會核准才能擔任，不能只拿證交所、集保或其他機構的同意來取代監理核准。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-61-practice-69": {
    "text": "基金清算原則由投信事業擔任；若有法定情事不能擔任，由基金保管機構接手。兩者都不能擔任時還有受益人會議依法選任的途徑，不能說保管機構一律不得接手。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400082&flno=81",
    "sourceLabel": "證券投資信託基金管理辦法第81條"
  },
  "ex-trust-61-practice-70": {
    "text": "重大變更公告後，一般由委託人與受益人決定是否繼續參加；若受益人不特定或尚未存在，由委託人決定。不是由信託業或公會替客戶選擇，也不是一定要聲請法院。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=5",
    "sourceLabel": "信託資金集合管理運用管理辦法第5條"
  },
  "ex-trust-61-practice-71": {
    "text": "用集合管理帳戶的信託財產投資國內標的時，應以信託業的信託財產名義表彰，而不是用公司自有財產名義。受益人有經濟上的受益權，不會因此成為登記名義人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=14",
    "sourceLabel": "信託資金集合管理運用管理辦法第14條"
  },
  "ex-trust-61-practice-73": {
    "text": "主管機關訂定集合管理資金的流動性資產範圍或比率時，依法可洽商中央銀行。公會會擬部分作業規範，但這裡不是請銀行公會或信託公會決定流動性門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=36",
    "sourceLabel": "信託業法第36條"
  },
  "ex-trust-61-practice-74": {
    "text": "供非專業投資人委託的集合管理帳戶原則上投資有次級交易市場的標的，以便需要退出時能依法處分。個別資產另有種類、比率或核准等限制，不能把這項原則理解為能放款或購買任何券種。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310034",
    "sourceLabel": "信託資金集合管理運用管理辦法"
  },
  "ex-trust-61-practice-76": {
    "text": "若投信事業因故意或過失損害基金資產，保管機構應為基金追償。保管機構不是只管把款券放好；保護基金資產仍包含依法追究經理公司責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400121",
    "sourceLabel": "證券投資信託及顧問法"
  },
  "ex-trust-61-practice-77": {
    "text": "證券化投資回收主要由特定金融資產的現金流支應，不是由創始機構直接對投資人發行。超額資產、利差或現金準備帳戶通常是在資產安排內提高信用，不是第三方保證型的外部增強。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-61-practice-79": {
    "text": "不論是不動產投資信託、不動產資產信託，或金融資產證券化依法發行的相應受益證券，分配的利息所得均有分離課稅規則。不是因為底層持有不動產就改成租金所得，也不只涵蓋其中兩類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=14-1",
    "sourceLabel": "所得稅法第14-1條"
  }
});

// Individually verified explanations, round 10: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-50": {
    "text": "報主管機關核定附屬業務，取用的是信託業務申報書件前三款，不含契約範本那一款。不要把申請第 16 條信託業務的整份文件清單，照搬到第 17 條附屬業務。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380204&FLNO=3",
    "sourceLabel": "信託業營運範圍受益權轉讓限制風險揭露及行銷訂約管理辦法第 3 條"
  },
  "ex-control-45-2-34": {
    "text": "銀行要保全的是將來拿得到「錢」。有財產遭移轉、日後難以執行的風險，應考慮假扣押先保全責任財產；假處分通常保全金錢請求以外的權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010001&FLNO=522",
    "sourceLabel": "民事訴訟法第 522 條"
  },
  "ex-control-45-2-35": {
    "text": "支付命令的三個月從法院發命令算起，重點是能不能送到債務人。這和債務人已收到命令後可以提出異議的期間，不是同一個期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010001&FLNO=515",
    "sourceLabel": "民事訴訟法第 515 條"
  },
  "ex-control-45-2-41": {
    "text": "當時個人門檻是全年累計等值 500 萬美元，並非某一筆 500 萬。超出的必要性匯款須附文件，由銀行向央行申請核准後才可辦，不是完全禁止。 央行自民國 113 年 11 月起把個人的逕行結匯額度提高為 1,000 萬美元，勿把舊題門檻當現行額度。",
    "source": "https://www.cbc.gov.tw/tw/cp-432-178539-47467-1.html",
    "sourceLabel": "中央銀行：113 年累積結匯額度新舊對照及生效日"
  },
  "ex-control-45-2-45": {
    "text": "題目問商業本票交易的最低面額單位。新臺幣融資性商業本票以 10 萬元為單位，不能用其他金融商品的交易單位，或把最高發行面額當成最低買賣門檻。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=2",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 2 點"
  },
  "ex-control-45-2-56": {
    "text": "票券商的簽證、承銷、經紀、自營等票券金融活動，優先適用專門的票券金融管理法；不是因公司也做金融業務就只按銀行法。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=2",
    "sourceLabel": "票券金融管理法第 2 條"
  },
  "ex-control-45-2-57": {
    "text": "題目把紙本本票的上限寫小了。新臺幣債票形式的承銷本票最高可到 1 億元，1,000 萬元不是這項法定上限。這也不同於 10 萬元的最低面額。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-45-2-64": {
    "text": "若銀行和借款人彼此負有同種類、已屆清償期的債務，符合條件時可用存款債權與欠款抵銷，不必先拍賣擔保物。不能理解為只要欠款，任何存款都可直接拿走。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0000001&FLNO=334",
    "sourceLabel": "民法第 334 條"
  },
  "ex-control-45-2-67": {
    "text": "催收款重分類從原清償期屆滿算六個月，不是認定逾期後再等半年。依約履行的協議分期另有例外，因此要先看是否已符合題目所說的例外。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=8",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 8 條"
  },
  "ex-control-45-2-69": {
    "text": "未滿三個月通常尚未達逾期放款定義；提前列入的例外是已訴追主、從債務人，或已處分擔保品。單純拿債務人的存款抵銷，不等於這兩個情形。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 7 條"
  },
  "ex-control-45-2-78": {
    "text": "部位超限應走既定風險控管、監控及通報程序，不能讓製造部位的交易員自己決定超限可否容忍。交易和風險監控分離，就在避免同一人核准自己的風險。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=11",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 11 條"
  },
  "ex-control-46-2-23": {
    "text": "一般請求權在法律沒有較短期間時是十五年，利息這類定期給付的各期請求權是五年。違約金沒有題目所稱的一律十年規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0000001&FLNO=125",
    "sourceLabel": "民法第 125、126 條"
  },
  "ex-control-46-2-24": {
    "text": "法定限制是收受裁定後三十日內要聲請執行；不是法院必須在三十日內把查封全部辦完。拿到保全裁定後仍要另走執行程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010004&FLNO=132",
    "sourceLabel": "強制執行法第 132 條"
  },
  "ex-control-46-2-26": {
    "text": "債權人曾催告請求，若六個月內不起訴或採法定等同起訴的程序，其時效視為不中斷。不能只靠寄出一封催告信，就把時效永久重算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0000001&FLNO=130",
    "sourceLabel": "民法第 130 條"
  },
  "ex-control-46-2-27": {
    "text": "題目要防的是在特定抵押土地上再做建築等改變現狀的行為，著重保全日後行使抵押權。假處分可命令或禁止一定行為，和單純扣押財產保全金錢債權不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010001&FLNO=532",
    "sourceLabel": "民事訴訟法第 532 條"
  },
  "ex-control-46-2-35": {
    "text": "報警門檻用各種偽變造外幣的總值換算美元，達等值 200 美元即屬規定的通報情形。不是只有偽造美元才計算，保存持兌人資料也不等於已完成報警。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA01001005&LawIDRelate=LA04C003003",
    "sourceLabel": "中央銀行：金融機構及指定外匯業務事業處理偽造變造外國幣券辦法"
  },
  "ex-control-46-2-37": {
    "text": "「買」「賣」從銀行看。客戶把收到的外幣賣給銀行取得臺幣，是銀行買進外匯，所以開買匯水單；只原幣匯入而未結售則另用交易憑證。",
    "source": "https://www.law.cbc.gov.tw/Law/ArticleContentShow?LawID=LA04C008007",
    "sourceLabel": "銀行業辦理外匯業務作業規範：匯入匯款掣發單證"
  },
  "ex-control-46-2-39": {
    "text": "我國銀行的一般外匯存款不能用支票存款方式辦理。可持有外幣並不等於可以用同一帳戶簽發支票；題目問的是存款型態，而非幣別是否許可。",
    "source": "https://www.law.cbc.gov.tw/Law/ArticleContentShow?LawID=LA04C008011",
    "sourceLabel": "銀行業辦理外匯業務作業規範：外匯存款"
  },
  "ex-control-46-2-40": {
    "text": "傳真過來的結匯證明不是完成收件就可丟棄。銀行須連同電子申報紀錄保存至少五年，讓日後能查核申報內容是否有原始證明對應。",
    "source": "https://www.law.cbc.gov.tw/Law/ArticleContentShow?LawID=LA04B001012",
    "sourceLabel": "外匯收支或交易申報辦法：網路結匯紀錄"
  },
  "ex-control-46-2-41": {
    "text": "承銷新臺幣本票的發行面額最低是 10 萬元，並按 10 萬元的整倍數編製。不要把紙券最高 1 億元的限額拿來回答最低發行單位。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-46-2-47": {
    "text": "五千萬元是信託公司及兼營信託銀行最低要提存的賠償準備，不是信託財產本身的保本額度。用途是保障因受託人違反義務而發生的賠償等責任。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=790",
    "sourceLabel": "金管會：信託業賠償準備金額度（95 年）"
  },
  "ex-control-46-2-61": {
    "text": "看到「有實際交易、企業發匯票、銀行當付款人且已承兌」就能判斷是銀行承兌匯票。承兌是同意依票付款，不等於銀行先付現把票買走的貼現。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=15",
    "sourceLabel": "銀行法第 15 條"
  },
  "ex-control-46-2-62": {
    "text": "債票形式的上限是單張新臺幣本票的發行面額 1 億元。最低 10 萬元是另一條件，不能據此推論同一發行案的總額也只能到 1 億元。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-46-2-64": {
    "text": "若沒有先發生訴追或處分擔保品，積欠本金或利息超過清償期三個月才列為逾期放款。六個月是後續催收款科目問題，不是逾期定義。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 7 條"
  },
  "ex-control-46-2-70": {
    "text": "催繳信函只是銀行向債務人通知還款，沒有進入法院程序。聲請支付命令、提出訴訟、取得名義後聲請強制執行，才是司法催收的例子。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=B0010001&FLNO=508",
    "sourceLabel": "民事訴訟法第 508 條：支付命令"
  },
  "ex-control-46-2-78": {
    "text": "衍生性商品不能拿來提早認列收入、遮掩損失以達績效。交易本來為了避險或管理部位，不能改變應當入帳的時間來美化財務結果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=16",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 16 條"
  },
  "ex-control-46-2-79": {
    "text": "外匯遠期、選擇權、交換等契約的價值會跟著約定標的變動。國外基金是一種基金投資，即使基金內可能持有衍生商品，基金本身不因此成為衍生契約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=2",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 2 條"
  },
  "ex-control-46-2-80": {
    "text": "損失來自對手無法依合約交付款項或資產，是交易對手信用風險。即使匯率、市價一動不動，對方違約還是可能使銀行受損。",
    "source": "https://www.bis.org/basel_framework/chapter/CRE/50.htm",
    "sourceLabel": "巴塞爾委員會：Counterparty credit risk"
  },
  "ex-control-47-1-38": {
    "text": "檢舉案件通常由指定的獨立單位受理；特殊複雜或沒有適合的內部人選時，可請外部獨立專業者協助，仍須顧及檢舉人資訊保密。並非一概不得外聘。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000272776#page=12",
    "sourceLabel": "金管會：金融控股公司及銀行業內控稽核制度實施辦法問答"
  },
  "ex-control-47-2-24": {
    "text": "清償期屆滿六個月內應轉催收款，不是從第一天被列為逾期放款後才起算。按協議分期且仍依約履行者，則適用題目指出的例外。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006396&lno=8",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第 8 條"
  },
  "ex-control-47-2-39": {
    "text": "透過網路完成申報，傳真文件仍是銀行須維護的證明資料。最低留存五年，為的是未來能查出申報金額、用途與證明是否一致。",
    "source": "https://www.law.cbc.gov.tw/Law/ArticleContentShow?LawID=LA04B001012",
    "sourceLabel": "外匯收支或交易申報辦法：網路結匯紀錄"
  },
  "ex-control-47-2-40": {
    "text": "收到單據當天不計入五天；如要拒付，須最遲在提示日後第五個銀行營業日結束前通知提示人。等買方同意或拒絕瑕疵，並不延長銀行自己的通知期限。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會《信用狀統一慣例》UCP 600 第 16 條"
  },
  "ex-control-47-2-43": {
    "text": "貨幣市場的典型工具是短期債務憑證，例如國庫券、短期本票或可轉讓定期存單。債券換股權利證書代表轉換股權的權利，不是這類短期債務工具。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=4",
    "sourceLabel": "票券金融管理法第 4 條"
  },
  "ex-control-47-2-61": {
    "text": "「受客戶委託」是經紀；如果票券商為自己持有部位並自行買賣，是自營。行紀或居間都沒有把這筆交易變成票券商自己的投資。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=4",
    "sourceLabel": "票券金融管理法第 4 條"
  },
  "ex-control-47-2-79": {
    "text": "核准開辦不代表可一律從事各種交易。如果最近一季底逾放比率高於 3%，只能做避險，不能另做非避險的部位。「高於」和正好 3% 也有別。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=12",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 12 條"
  },
  "ex-control-47-2-80": {
    "text": "已具開辦資格者，一般商品先開辦後十五日內檢具商品說明、法遵聲明及風險預告等送備查；題目排除另外要先申請或另有程序的商品。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=7",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 7 條"
  },
  "ex-control-48-2-36": {
    "text": "開狀銀行因文件不符而拒付，要通知向它提示單據的寄單／押匯銀行。不能只告知進口商，因為提示人需要及時知道拒付與文件處置方式。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會《信用狀統一慣例》UCP 600 第 16 條"
  },
  "ex-control-48-2-37": {
    "text": "題幹把最後裝船日與提示期限放在一起，但 21 天規定的是含原始運輸單據的提示期間，從實際裝運日後按日曆日計，且不得超過信用狀效期。銀行審單的五個營業日是另一件事。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會《信用狀統一慣例》UCP 600 第 14 條"
  },
  "ex-control-48-2-38": {
    "text": "整批偽變造外幣換算等值達 200 美元即須報警。此門檻不是抓單張面額，其他幣別也不是免計；辦法另有持兌人情形等報警事由。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA01001005&LawIDRelate=LA04C003003",
    "sourceLabel": "中央銀行：金融機構及指定外匯業務事業處理偽造變造外國幣券辦法"
  },
  "ex-control-48-2-41": {
    "text": "題目用 10 萬元作新臺幣承銷本票發行的起跳單位；面額以此為整倍數。不要用美元本票門檻，或把銀行存款面額拿來代替。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-48-2-42": {
    "text": "紙本債票形式的新臺幣承銷本票，每張不得超過新臺幣 1 億元。題目不是問登記形式或美元計價本票的規格，也不是問最低單位。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-48-2-43": {
    "text": "本題的 10% 對應境內居住個人之短期票券利息，利息指到期兌償超過首次發售價格的部分，並非拿整張票面金額乘 10%。非居住者的扣繳另有規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0340028&FLNO=2",
    "sourceLabel": "各類所得扣繳率標準第 2 條"
  },
  "ex-control-48-2-62": {
    "text": "融資性商業本票是為籌集資金而發行，沒有因商品或勞務交易開出的例外，也不能把另有銀行承兌保障的票據與它混為一談。若融資性本票另由經評等的金融機構保證，第 5 條還有另一項例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=5",
    "sourceLabel": "票券金融管理法第 5 條"
  },
  "ex-control-48-2-78": {
    "text": "規則檢查最近一季底的逾期放款比率，高於 3% 就將衍生商品限制在避險目的。這不是把商品全部停辦，也不是參照最近一月的比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=12",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 12 條"
  },
  "ex-control-48-2-80": {
    "text": "「每月」是銀行本身業務避險部位的最低頻率。以交易為目的而持有的部位變動快，須採即時或每日市價評估，不能將二者互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=11",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 11 條"
  },
  "ex-control-49-1-18": {
    "text": "新開戶櫃檯的錄影至少留六個月，不是三個月。表面上已驗過證件仍須留存影像，才有辦法在冒名案件發生後追查當時身分查核。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=442",
    "sourceLabel": "金融機構安全維護管理辦法第 7 條（101 年公告）"
  },
  "ex-control-49-2-28": {
    "text": "擔保物是空地而不是建物，不能套用建物貸款的火險保單查核。銀行仍應追蹤地價、原核貸條件及是否有必要補足擔保。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380001&FLNO=37",
    "sourceLabel": "銀行法第 37 條：擔保品價值"
  },
  "ex-control-49-2-39": {
    "text": "外幣保證金交易可由客戶自行作決定；銀行不能把提供交易服務當成代替客戶操作或開聯名帳戶的許可。兩項都有未經央行許可不得辦理的限制。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C007006",
    "sourceLabel": "中央銀行：指定銀行辦理外匯衍生性商品業務注意事項"
  },
  "ex-control-49-2-40": {
    "text": "依 UCP 600，拒絕有瑕疵的提示時，要在提示日後第五個銀行營業日終了前通知提示人，而不是從進口商說不接受那天起另算五天。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會《信用狀統一慣例》UCP 600 第 16 條"
  },
  "ex-control-49-2-43": {
    "text": "貨幣市場以一年以內的短期債務工具為主；債券換股權利證書涉及持有人取得股份的權利，不等於用來短期融資的國庫券或商業本票。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380146&FLNO=4",
    "sourceLabel": "票券金融管理法第 4 條"
  },
  "ex-control-49-2-60": {
    "text": "題目限定以債票形式發行的融資性新臺幣商業本票，最高單張面額 1 億元；勿和 10 萬元的最小發行單位混淆。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL006711&lno=3",
    "sourceLabel": "票券商從事短期票券之買賣面額及承銷之本票發行面額規定第 3 點"
  },
  "ex-control-49-2-79": {
    "text": "交易部位應以即時或每日市價為原則，題目問的最低可接受頻率是每日一次。每月一次適用的對象是銀行本身業務的避險交易，而不是一般交易部位。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=11",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 11 條"
  },
  "ex-control-49-2-80": {
    "text": "作業風險來自人員、流程或系統出錯，例如未覆核就成交。職務分離、授權、覆核等內控措施直接針對這些錯誤；避險交易主要處理的則是價格等暴險。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?PCode=G0380247&FLNO=11",
    "sourceLabel": "銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法第 11 條"
  },
  "ex-control-45-1-32": {
    "text": "要登記的是提款人的姓名、住址、身分證明文件號碼等。法規寫的年月日是「出生年月日」，不是國民身分證的發證日期。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL047536&lno=3",
    "sourceLabel": "金融機構對達一定金額以上通貨交易及疑似洗錢交易申報辦法第 3 條（歷史版）"
  },
  "ex-control-49-1-19": {
    "text": "用證件核對人別和把證件所有欄位存下來不同。規定有姓名、住址、證件號碼、出生年月日等，不要求將身分證發證日登記成這筆交易的一項資料。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lsid=FL047536&lno=3",
    "sourceLabel": "金融機構對達一定金額以上通貨交易及疑似洗錢交易申報辦法第 3 條（歷史版）"
  },
  "ex-control-46-1-38": {
    "text": "限制是避免資安監督人員同時做資訊執行或其他有利益衝突的業務。外部公會職務如具公益性、且沒有業務利益衝突，當時函答並未一概禁止。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000272776#page=12",
    "sourceLabel": "金管會內控稽核辦法問答：107 年第 38 條之 1 Q2"
  }
});

// Individually verified explanations, round 10: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-16": {
    "text": "原則上實行占有前須提前三日通知債務人或第三人，並指明違約原因。這是取回抵押物的事前通知，不是取得抵押物以後，公開拍賣要另行遵守的通知期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380024",
    "sourceLabel": "動產擔保交易法"
  },
  "ex-credit-42-1-20": {
    "text": "第 6 條區分一般稅捐優先普通債權，及特定稅目優先於一切債權和抵押權。地價稅屬後者；理由不是它由地方政府課徵，而是條文明列。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340001",
    "sourceLabel": "稅捐稽徵法第 6 條"
  },
  "ex-credit-42-1-26": {
    "text": "認證服務出錯可能使簽署當事人受損，也可能使信賴憑證的善意第三人受損。法律同時保障兩者；憑證機構如果能證明沒有過失，可依規定免責。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080037",
    "sourceLabel": "電子簽章法｜憑證機構之賠償責任"
  },
  "ex-credit-42-1-32": {
    "text": "購屋貸款可以約定「限制清償期間」，但不是任由銀行禁止清償。金管會範本區分有無限制的方案；若選有限制的方案，須明訂期間與提前清償違約金計算等條件。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-42-1-35": {
    "text": "這裡問個案五項審核原則：誰來借、拿去做什麼、靠什麼償還、怎麼保障債權及未來展望。安全、流動等是銀行經營授信的基本原則，不是這一組。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-42-2-2": {
    "text": "至少應可取得契約正本或註明與正本完全相符的影本，才知道債務、利息、保證責任和違約條件。保證人可依規範請求留存借貸與保證契約，不必只依口頭說明。",
    "source": "https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?docid=14238&uid=174",
    "sourceLabel": "公平會｜對於金融業之規範說明"
  },
  "ex-credit-42-2-7": {
    "text": "先確認本息要靠什麼現金收入清償，這是 5P 中償還來源的核心。擔保品是必要時的第二道保障，不能以有房、有保證人就取代現金流審查。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-42-2-57": {
    "text": "其他條件相同，計息起日愈早，計息日數愈多。選項中銀行墊款日最前，因而最不利；不是說每家發卡行依法都必須採這一天，仍須按契約。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049932&media=print",
    "sourceLabel": "金管會｜信用卡定型化契約範本"
  },
  "ex-credit-42-2-58": {
    "text": "住宅保單保障的是建物損失，核保重點是條款下的建物價值與承保範圍。實價登錄可能包含地價，不能直接把房地成交總價當成火災保險金額。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%9D%E9%9A%AA%E6%B3%95%E5%8F%8A%E7%9B%B8%E9%97%9C%E6%B3%95%E8%A6%8F_111%E5%B9%B412%E6%9C%88%E7%89%88.pdf#page=1460",
    "sourceLabel": "金管會｜住宅火災保險參考條款（111 年彙編）"
  },
  "ex-credit-42-2-60": {
    "text": "消費者貸款會提供個人購置、週轉或消費所需的資金；保證則是銀行對第三方作付款承諾，類別是間接授信，並沒有在承作時直接撥貸給消費者。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-43-1-20": {
    "text": "拍定或交債權人承受後，法院或行政執行分署須在五日內通知當地稅捐機關拍定或承受的價額。五日是執行機關的通知期限，並非投標人付清拍賣價金的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340001",
    "sourceLabel": "稅捐稽徵法第 6 條"
  },
  "ex-credit-43-1-22": {
    "text": "自有資本對風險性資產的比率，直接反映銀行以自己的資本吸收預期外損失的能力。資產多或業務成長快，不表示資本同步變厚。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380046",
    "sourceLabel": "銀行資本適足性及資本等級管理辦法"
  },
  "ex-credit-43-1-26": {
    "text": "按題示舊法，憑證除由主管機關核定或許可的機構依法核發，使用時還要在有效期及用途範圍內。民國 113 年修法改以符合條件時的本人簽署推定表述，不要把舊題的效力表述當成現行一切電子簽章的門檻。",
    "source": "https://www.moea.gov.tw/Mns/DOGA/content/wHandMenuFile.ashx?file_id=11703#page=45",
    "sourceLabel": "經濟部｜電子簽章法舊第 10 條"
  },
  "ex-credit-43-1-32": {
    "text": "票據未到期時，銀行把到期前的利息從票面金額先扣掉，把餘額付給借款人。到期後以所收票款清償所墊資金，這和票到期才代收、期間不先墊款不同。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-43-2-55": {
    "text": "分期期間只攤掉一部分本金，因此最後一期還得清償大筆剩餘本金。這不等於寬限期：寬限只說明初期是否攤本，不能據此推定到期有尾款。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-43-2-57": {
    "text": "借款人通常仍須使用車輛，設定動產抵押權可讓銀行在不移轉占有的情況下取得擔保。和必須移交占有的典型動產質權做法不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380024",
    "sourceLabel": "動產擔保交易法"
  },
  "ex-credit-43-2-58": {
    "text": "在本金、利率、結清日相同下，繳款截止日通常晚於入帳日及結帳日，自較晚日期起計，持卡人付的循環息較少。各方案實際起日仍以約定與法規為準。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049932&media=print",
    "sourceLabel": "金管會｜信用卡定型化契約範本"
  },
  "ex-credit-43-2-68": {
    "text": "在典型四方收付流程，特店先向招攬並簽約的收單機構請款，發卡機構再向持卡人收款。兩家機構可恰好是同一家，但角色仍要分開。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433&media=print",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法"
  },
  "ex-credit-44-1-26": {
    "text": "若銀行員工因職務持有客戶款項，已起意把該款當作自己可處分而挪用，可能構成業務侵占既遂。隔天歸還可影響損害和量刑，不會自動使已完成的侵占變成未遂。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0000001",
    "sourceLabel": "中華民國刑法"
  },
  "ex-credit-44-2-7": {
    "text": "貼現時，銀行已把扣除利息後的資金先交給客戶，屬直接提供資金。間接授信的典型如保證或承兌，起初是承諾負責、不直接撥貸。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-44-2-9": {
    "text": "保證人屬借款人以外的第三人，若主債務人不履約，銀行可按保證範圍請求，故是外部保障。借款者本身的財務結構則屬內部風險條件。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-44-2-26": {
    "text": "在承兌人欄簽章，是就匯票承諾到期給付。票據保證則依被保證人的票據義務承擔責任；兩者即使都可屬間接授信，也不是相同的票據行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法｜承兌、保證與支票準用範圍"
  },
  "ex-credit-44-2-27": {
    "text": "票券商承銷的新臺幣本票，發行面額最低十萬元，並以十萬元倍數為單位；不是每張一萬元或其倍數。債票形式另有面額上限，不要把幣別或型態混起來。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006711",
    "sourceLabel": "金管會｜票券商承銷本票發行面額"
  },
  "ex-credit-44-2-37": {
    "text": "承兌完成後，承兌人負依匯票文義到期給付之責。合法持票的原發票人也能直接向承兌人請求付款，不能僅因他曾簽發這張票就排除。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法｜承兌、保證與支票準用範圍"
  },
  "ex-credit-44-2-57": {
    "text": "銀行應先看薪資等穩定收入，扣除生活開支後能否負擔本息。賣擔保品是必要時才採的回收手段，通常不適合當正常還款來源。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-44-2-58": {
    "text": "100 張是 10 萬股；借款一千萬元乘題示 130% 得最低所需市值 1,300 萬元，再除以股數，門檻為 130 元。是否先補繳、何時處分依契約；130% 是本題假設，不是所有銀行或市場通用。",
    "source": "https://www.cathaybk.com.tw/cathaybk/-/media/ae7bfbe3b8a4453093dda22d5f03e78f.pdf?sc_lang=en#page=4",
    "sourceLabel": "國泰世華銀行｜股票擔保借款維持率條款"
  },
  "ex-credit-44-2-64": {
    "text": "Debit Card 由指定存款帳戶扣款支應交易，和信用卡透過發卡行墊款、到帳單繳款日才付不同。商店請款入帳日和授權時點可以不同，不改變扣自存款的性質。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/6cd99459-f14c-4849-b02a-31c5c0a3d3ac#page=1",
    "sourceLabel": "臺灣銀行｜Visa 金融卡約定書"
  },
  "ex-credit-44-2-65": {
    "text": "定儲利率指數把市場上指定的金融機構定期儲蓄存款利率作為基礎，再加契約約定的加碼來定放款利率；不是每家銀行必須選同一批銀行、同一種期間。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/9bbd1054-daa9-42d7-ba43-32e688097092#page=1",
    "sourceLabel": "臺灣銀行｜放款借據：定儲利率指數與加碼"
  },
  "ex-credit-45-1-26": {
    "text": "公務員或仲裁人就違背職務的行為要求、期約或收受不正利益，屬刑法瀆職章中的違背職務受賄。題目是分罪名類型；實際仍需再區分貪污治罪條例等特別法適用。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0000001",
    "sourceLabel": "中華民國刑法"
  },
  "ex-credit-45-2-1": {
    "text": "授信基本原則為安全、流動、公益、收益與成長，因此「固定性」不是所列原則。銀行不是越不動用資產越好，而要讓還款期限、成本和風險相互配合。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-45-2-4": {
    "text": "公平會規範把未事先議定加速事由及效果，卻因債信不足宣布全部到期，列為可能違反公平交易法的態樣；是否違法仍須依個案事實判斷。",
    "source": "https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?docid=14238&uid=174",
    "sourceLabel": "公平會｜對於金融業之規範說明"
  },
  "ex-credit-45-2-6": {
    "text": "正常營運或薪資回款是第一道；若借款人付不出來，抵押品、保證等才是第二道追償保障，因此對應 5P 的 Protection（債權保障）。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-45-2-8": {
    "text": "一般契約印好的條款若和雙方針對本案真正談好的條款牴觸，依消保法第 15 條牴觸部分無效。這不表示可以靠個別約定排除其他強制法律。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=15",
    "sourceLabel": "消費者保護法第 15 條"
  },
  "ex-credit-45-2-19": {
    "text": "除了借款企業與交易本身，銀行還要看出票或依法負票據債務的人到期能否付款。只查借戶不夠，因為正常回收的款項可能來自買方。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-45-2-21": {
    "text": "應收票款來自借款人的銷售，原料商通常位於借款人付款的一端。不能把提供原料的一方當成出貨後應付借款人銷貨款的客票付款人。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-45-2-38": {
    "text": "支票不適用匯票的票據保證規定，不能照搬在票面上簽章保證的方式。銀行以獨立契約為客戶提供其他擔保，與直接作支票上的法定票據保證不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法｜承兌、保證與支票準用範圍"
  },
  "ex-credit-45-2-56": {
    "text": "公司法原則禁止公司將自己股份收為質物，不能把本行股票當作普通可收受股票，再用「最多八成」論貸放。應先檢核可否受質，之後才進入成數計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=167",
    "sourceLabel": "公司法第 167 條｜公司自己股份"
  },
  "ex-credit-45-2-57": {
    "text": "維持率看擔保品現在能有多少價值來覆蓋債務，分子應是依約認列的股票市值，並非股票面額。面額通常不隨市價下跌，若用面額就無法反映風險。",
    "source": "https://www.cathaybk.com.tw/cathaybk/-/media/ae7bfbe3b8a4453093dda22d5f03e78f.pdf?sc_lang=en#page=4",
    "sourceLabel": "國泰世華銀行｜股票擔保借款維持率條款"
  },
  "ex-credit-45-2-59": {
    "text": "常見實務把設定金額訂為借款額的 1.2 倍，額外空間可配合約定的利息等擔保範圍。1.2 倍是題示慣例，不是法律強制倍率，也不是借款人實際拿到的金額。",
    "source": "https://bank.sinopac.com/sinopacBT/webevents/mortgage/article2.html",
    "sourceLabel": "永豐銀行｜房貸抵押權設定實務"
  },
  "ex-credit-45-2-60": {
    "text": "小額信貸件數多，信用評分可先依借款及還款等資料篩選、排定審查優先次序；分數有助一致性，不宜取代收入、負債比與個案評估。",
    "source": "https://www.jcic.org.tw/main_ch/fileRename/fileRename.aspx?fid=680&kid=1#page=22",
    "sourceLabel": "聯徵中心｜個人信用評分與銀行內部評分"
  },
  "ex-credit-45-2-61": {
    "text": "比較法不是照抄鄰近的成交價，而是選可比較標的，分析交易時點、區位和個別條件，作必要價格調整後，再推估估價標的的比較價格。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060077",
    "sourceLabel": "不動產估價技術規則｜比較法"
  },
  "ex-credit-45-2-67": {
    "text": "題目給的是房地合併的每坪買賣價格，40 坪乘 50 萬元得 2,000 萬元，再乘八成得 1,600 萬元。不可再把已含土地價值的總額乘一次持分。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060077",
    "sourceLabel": "不動產估價技術規則｜比較法"
  },
  "ex-credit-46-1-21": {
    "text": "返還提存物應向管該提存事件的法院提存所聲請，由提存所審查能否返還；實際代保管的銀行不能只看提存人出示文件就決定返還。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010012",
    "sourceLabel": "提存法｜提存物返還"
  },
  "ex-credit-46-2-4": {
    "text": "借貸契約是銀行和借款人之間約定權利義務的內部保障。由第三人保證、以外部機制補強債權等則不同；契約寫得周全也不等於第三人替借款人還款。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-46-2-57": {
    "text": "信用卡循環餘額通常無擔保、使用方式彈性，且依個別信用風險計息；在題目比較下屬較高利率。不是每位持卡人同一利率，仍受法定上限與契約約定約束。",
    "source": "https://www.bot.com.tw/tw/personal-banking/credit-card/card-usage-notice/payment-method",
    "sourceLabel": "臺灣銀行｜循環信用差別利率與繳款說明"
  },
  "ex-credit-46-2-60": {
    "text": "一般消費貸款分散在大量個人客戶，平均每戶金額小於企業授信。這讓銀行能把資料與流程標準化，但個別大型房貸仍可金額很高，不能用特例反推整體分布。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-47-2-56": {
    "text": "消費貸款常以標準資料、信用評分輔助處理大量小額案件，不是每筆都照企業融資的方式做長篇個案審查。遇到標準外或風險明顯案件，仍須再審。",
    "source": "https://www.jcic.org.tw/main_ch/fileRename/fileRename.aspx?fid=680&kid=1#page=22",
    "sourceLabel": "聯徵中心｜個人信用評分與銀行內部評分"
  },
  "ex-credit-47-2-58": {
    "text": "一般將借款本金加二成設定，讓最高限額除了本金外，也有空間涵蓋契約所定利息等。這是銀行常見約定做法，不代表抵押權設定額等於當時已欠債務。",
    "source": "https://bank.sinopac.com/sinopacBT/webevents/mortgage/article2.html",
    "sourceLabel": "永豐銀行｜房貸抵押權設定實務"
  },
  "ex-credit-47-2-59": {
    "text": "刷卡付款本身是信用卡的基本功能；累積點數並兌換商品或服務，是發卡機構另給的優惠。點數用途與有效期間仍看發卡契約和適用規範。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000719",
    "sourceLabel": "金管會｜信用卡紅利點數用途"
  },
  "ex-credit-47-2-68": {
    "text": "案件超過一般成數、信用或其他標準，不是直接核貸或直接跳過評分，而是送較高權限主管重新判斷和留存理由；這就是例外管理。",
    "source": "https://www.fdic.gov/risk-management-manual-examination-policies/consumer-lending#page=3",
    "sourceLabel": "FDIC｜消費貸款審核與例外管理實務"
  },
  "ex-credit-48-1-26": {
    "text": "若因工作依法或依約負有工商秘密保密義務，卻無正當理由揭露客戶借款資訊，題目對應刑法第 317 條，最重一年有期徒刑。是否成立仍須有「業務知悉且應保密」等要件。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=C0000001",
    "sourceLabel": "中華民國刑法"
  },
  "ex-credit-48-2-1": {
    "text": "聯徵中心彙整授信、信用卡等資料，票交所等另有票據信用資訊。銀行公會是業界組織，制定徵信準則不等於它保存個別借戶的主要信用資料。",
    "source": "https://member.jcic.org.tw/main_member/fileRename.aspx?fid=1272&kid=1#page=1",
    "sourceLabel": "聯徵中心｜信用報告蒐集內容與用途"
  },
  "ex-credit-48-2-6": {
    "text": "借款企業自己的財務結構能否抵禦營運起伏，是內在還款能力的一部分。由另一家公司作保或另設第三方保障，才是借款人以外的來源。",
    "source": "https://ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-48-2-59": {
    "text": "小額消費信貸申請量大、沒有特定擔保品，適合先利用歷史信用行為做一致化的風險分類。評分只是審查的一環，仍須檢查收入與已負債務。",
    "source": "https://www.jcic.org.tw/main_ch/fileRename/fileRename.aspx?fid=680&kid=1#page=22",
    "sourceLabel": "聯徵中心｜個人信用評分與銀行內部評分"
  },
  "ex-credit-48-2-61": {
    "text": "題目用「受益人」概括抵押銀行的受償權。實際上保單常用抵押權附加條款：住宅火災賠款先清償抵押銀行債權，超出債權的餘款不是一概歸銀行；住宅地震基本保險另有分配規則。",
    "source": "https://www.treif.org.tw/tw/xcfaq?xsmsid=0L302400374107756236",
    "sourceLabel": "住宅地震保險基金｜重置成本和抵押權附加條款"
  },
  "ex-credit-48-2-63": {
    "text": "房屋同時為購屋分期和個人週轉額度提供擔保，故歸為綜合型。若全部只按固定期數攤還，縱然是同一棟房抵押，也不是題目描述的組合。",
    "source": "https://bank.sinopac.com/sinopacBT/webevents/dawho/hot/mortgage/faq.html?FaqName=FAQ16",
    "sourceLabel": "永豐銀行｜一般房貸與循環額度說明"
  },
  "ex-credit-48-2-64": {
    "text": "例外管理是對不符標準的案件加強或提高層級審核，不是授權把信用評分當不存在。評分不足時可再看其他事證，並記錄採例外的具體理由。",
    "source": "https://www.fdic.gov/risk-management-manual-examination-policies/consumer-lending#page=3",
    "sourceLabel": "FDIC｜消費貸款審核與例外管理實務"
  },
  "ex-credit-48-2-65": {
    "text": "題目辨認的是刷卡金額由自己的活存帳戶支付，而非先動用發卡行授信再依月結帳單繳款，這是轉帳卡。持卡人不因此取得信用卡循環額度。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/6cd99459-f14c-4849-b02a-31c5c0a3d3ac#page=1",
    "sourceLabel": "臺灣銀行｜Visa 金融卡約定書"
  },
  "ex-credit-39-1-3": {
    "text": "交易額或比率先要達到法定門檻，才觸發申報。起算點是每一營業年度各季終了，而非某一筆交易辦理當天；季末起三十日內向主管機關申報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=46",
    "sourceLabel": "金融控股公司法第46條"
  },
  "ex-credit-39-1-4": {
    "text": "題目問的是誰掌理外匯「業務」，應選中央銀行。管理外匯的行政主管機關是財政部，兩種法定角色不能互換。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006404",
    "sourceLabel": "管理外匯條例第3條"
  },
  "ex-credit-39-1-5": {
    "text": "這一款把外幣信用狀簽發的對象寫成境外個人、法人、政府機關或金融機構。把境外改成境內就不是該款核定業務；不表示條文完全沒有任何可對境內客戶辦理的項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380037&flno=4",
    "sourceLabel": "國際金融業務條例第4條"
  },
  "ex-credit-39-1-6": {
    "text": "題目問的是貸款本金的請求權，無其他特別規定時適用十五年時效。不要把利息、租金等定期給付通常適用的五年期間套到本金。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=125",
    "sourceLabel": "民法第125條"
  },
  "ex-credit-39-1-7": {
    "text": "雙方約定由其中一人替另一人處理事務，並由受託一方答應處理，就是委任。這類契約的重點是受任人處理事務，不是一定完成某個特定工作成果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=528",
    "sourceLabel": "民法第528條"
  },
  "ex-credit-39-1-8": {
    "text": "概括委任並不涵蓋全部重大處分。拿委任人的不動產設定抵押權，可能讓該房地日後被拍賣，因此列為須有特別授權的行為。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=534",
    "sourceLabel": "民法第534條"
  },
  "ex-credit-39-1-9": {
    "text": "不是所有使一方負擔加重的預擬條款都自動無效；要看具體情況是否顯失公平。一旦符合這個要件，無效的是該部分約定，不能直接說整份契約一律無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=247-1",
    "sourceLabel": "民法第247-1條"
  },
  "ex-credit-39-1-10": {
    "text": "動產可以設定動產質權，依法可讓與的債權等權利則可能設定權利質權。建築物本身是不動產，不能當動產質押；以建築物擔保，通常是設定抵押權。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法第860、884及900條"
  },
  "ex-credit-39-1-11": {
    "text": "經理人、發起人和監察人是在各自「執行職務範圍」內視為公司負責人。股東只憑出資持股不在這一列；若另有實質控制等情形，則是另外的規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=8",
    "sourceLabel": "公司法第8條"
  },
  "ex-credit-39-1-12": {
    "text": "先分董事總人數與從中互選的常務董事人數。設常務董事時法定下限至少三人，上限則是全體董事的三分之一，不是用出席董事或過半表決數計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=208",
    "sourceLabel": "公司法第208條"
  },
  "ex-credit-39-1-13": {
    "text": "公司經法院裁定重整後，有關公司財產的訴訟、強制執行，以及破產、和解等程序當然停止，避免個別取償破壞整體重整；不是一提出聲請就全部當然停止。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=294",
    "sourceLabel": "公司法第294條"
  },
  "ex-credit-39-1-14": {
    "text": "對本票發票人行使追索權時，執票人才能用這條聲請本票裁定後執行。票據上其他簽名人縱有責任，也不是這項特別程序所列的聲請對象。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=123",
    "sourceLabel": "票據法第123條"
  },
  "ex-credit-39-1-15": {
    "text": "兩道平行線表示付款受限制；線內再記載特定金融業者，就成了特別平行線。差別不在金額或日期，而在付款對象被限縮到哪一家金融業者。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=139",
    "sourceLabel": "票據法第139條"
  },
  "ex-credit-39-1-16": {
    "text": "本票是發票人自己承諾付款，他是本票的主要付款義務人。放到匯票架構中對照，角色相當於已承諾付款的承兌人，不是把票據轉手的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=121",
    "sourceLabel": "票據法第121條"
  },
  "ex-credit-39-1-17": {
    "text": "支票經付款銀行保付後，銀行已承擔類似匯票承兌人的付款責任。這類保付支票的喪失不適用通常的止付通知，不能和一般未保付支票一樣處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=138",
    "sourceLabel": "票據法第138條"
  },
  "ex-credit-39-1-19": {
    "text": "起訴時預繳裁判費與最後負擔訴訟費用是兩回事。原則上由敗訴當事人負擔，所以不能僅因原告先起訴就說費用一定由原告承擔。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=78",
    "sourceLabel": "民事訴訟法第78條"
  },
  "ex-credit-39-1-20": {
    "text": "不動產強制執行有查封、拍賣及強制管理。此處的「變賣」指法條中的執行方式，不是日常用語的「出售」；不能因拍賣也會售出房地，就把兩者視為同一法定項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=75",
    "sourceLabel": "強制執行法第75條"
  },
  "ex-credit-39-1-23": {
    "text": "推定競爭者之間是否有聯合合意，看的是市場狀況、成本利潤、行為的經濟合理性等線索。「道德合理性」不是這條用來推論業者有無共同決定的證據因素。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0150002&flno=14",
    "sourceLabel": "公平交易法第14條"
  },
  "ex-credit-39-1-24": {
    "text": "違反平等互惠原則，法律推定定型化契約條款顯失公平；若符合違反誠信且對消費者顯失公平的要件，條款無效。題目的「無效」不是說整份契約一定全部失效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=12",
    "sourceLabel": "消費者保護法第12條"
  },
  "ex-credit-39-1-25": {
    "text": "企業事先擬好、準備反覆用於同類交易的條款，是針對不特定消費者。若只為特定客戶另行談定，不能單憑內容由企業提出，就認作這一定義中的定型化條款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=2",
    "sourceLabel": "消費者保護法第2條"
  },
  "ex-credit-39-2-70": {
    "text": "收到法院支付命令後，債務人有二十日的不變期間提出異議，且可不附理由。起點是送達，不是債權人聲請日，也不是法院作成命令那天。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=516",
    "sourceLabel": "民事訴訟法第516條"
  },
  "ex-credit-39-2-75": {
    "text": "這裡是支票執票人向前手追索，期間是四個月。若改問支票對發票人的票據權利，則是另一項一年時效；先辨認請求人和相對人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-39-2-77": {
    "text": "對匯票承兌人的票據權利，原則上自匯票到期日起算。提示或追索其他票據當事人可能有其自己的時點，不應挪作匯票主債務的起算日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-39-2-78": {
    "text": "甲交付本票及收受借款所形成的請求權可基於不同法律關係。若主張的是返還借款的本金，不是本票票款，就按一般十五年時效判斷，不會因另有本票就改成票據時效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=125",
    "sourceLabel": "民法第125條"
  },
  "ex-credit-40-1-7": {
    "text": "未滿七歲的未成年人無行為能力；滿七歲後但仍未成年，才列入限制行為能力。這裡考七歲的分界，不能說所有未成年人不分年齡都完全沒有行為能力。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=13",
    "sourceLabel": "民法第13條"
  },
  "ex-credit-40-1-9": {
    "text": "同一債權人名下有數筆同性質債務，而這次所付金額不足全清時，第一順位是清償人在清償時指定抵哪一筆。不是由受領的債權人優先指定；清償人未指定才依下一條處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=321",
    "sourceLabel": "民法第321條"
  },
  "ex-credit-40-1-10": {
    "text": "債務人作出有害債權的財產處分時，債權人可在法定要件下向法院聲請撤銷該行為。重點是追回遭處分的責任財產，不是債權人自己代替債務人行使某項權利。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=244",
    "sourceLabel": "民法第244條"
  },
  "ex-credit-40-1-16": {
    "text": "本票若未記載到期日，原則上視為見票即付；對這種本票發票人的票據權利，時效從發票日起算，不是由執票人自行選一個日後提示的日期作為起點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-40-1-18": {
    "text": "動產擔保交易契約要以書面訂立；登記的功能則是公示，以便對抗善意第三人。不能把未登記的效果說成當事人間的書面契約當然無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380024&flno=5",
    "sourceLabel": "動產擔保交易法第5條"
  },
  "ex-credit-40-1-22": {
    "text": "計算上限時，只看無擔保或無優先權的本金與利息合計，不是把所有房貸擔保債務一律加進去。此類債務未逾一千二百萬元，才符合這項更生聲請的金額條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010042&flno=42",
    "sourceLabel": "消費者債務清理條例第42條"
  },
  "ex-credit-40-1-23": {
    "text": "主管機關公告的應記載與不得記載事項，不是業者可以任意排除的參考條款。違反公告內容的定型化契約條款無效；公告要求記載而漏寫的事項，依法仍構成契約內容。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=17",
    "sourceLabel": "消費者保護法第17條"
  },
  "ex-credit-40-1-24": {
    "text": "只要整份契約或其中一部分採用一方預擬的定型化條款，就可能是定型化契約。不能因為還夾有其他個別談妥的條款，就說整份契約不在定義內。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=2",
    "sourceLabel": "消費者保護法第2條"
  },
  "ex-credit-40-2-70": {
    "text": "假扣押是為了保全金錢債權將來可以執行，先限制財產被移轉或耗散。以支付命令為代表的督促程序是另一種制度，不能因都向法院聲請就混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=522",
    "sourceLabel": "民事訴訟法第522條"
  },
  "ex-credit-40-2-71": {
    "text": "債務人收到支付命令後，未在法定二十日內合法提出異議，債權人可把支付命令用作執行名義。這不等於支付命令像確定判決一樣，永遠不能再爭執債權存不存在。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=521",
    "sourceLabel": "民事訴訟法第521條"
  },
  "ex-credit-40-2-73": {
    "text": "保證人代償後，不待債務人同意，在已支付的限度內依法承受原債權人的權利。這不表示全額債權一併移轉；若債權人仍有未受清償的部分，代位也不得損害其利益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=749",
    "sourceLabel": "民法第749條"
  },
  "ex-credit-40-2-79": {
    "text": "不能清償債務時，債權人可為求公平受償聲請破產，債務人也可請求走破產清理程序。不是只有欠錢的一方或只有追討的一方才有聲請資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=58",
    "sourceLabel": "破產法第58條"
  },
  "ex-credit-41-1-7": {
    "text": "受到監護宣告的人，依法無行為能力；不要和受輔助宣告混在一起。無行為能力也不表示不能享有權利，只是不能自行有效作成需要行為能力的意思表示。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=15",
    "sourceLabel": "民法第15條"
  },
  "ex-credit-41-1-12": {
    "text": "區分點是債權何時成立：對公司之債權在重整裁定前已成立，屬重整債權。這類債權須按重整程序處理，而不是各自再用一般程序追償。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=296",
    "sourceLabel": "公司法第296條"
  },
  "ex-credit-41-1-17": {
    "text": "若一方經再次通知仍未到場，法院得依職權由到場一方辯論而為判決；首次缺席原則上須由到場一方聲請。缺席不代表對造一定勝訴，法院仍須依法審理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=385",
    "sourceLabel": "民事訴訟法第385條"
  },
  "ex-credit-41-1-18": {
    "text": "四個月由當事人陳明合意停止時起算。期限內未續行，法律視為撤回起訴或上訴，不是法院永遠保留這個案號，等任何時候再恢復。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=190",
    "sourceLabel": "民事訴訟法第190條"
  },
  "ex-credit-41-1-19": {
    "text": "不動產查封的現場方法有揭示、封閉、追繳契據；需要時可合併使用。題目所列「標封」不是這一條的不動產查封方法，不要混用動產的查封用語。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=76",
    "sourceLabel": "強制執行法第76條"
  },
  "ex-credit-41-1-20": {
    "text": "破產宣告前成立、應納入破產程序的債權，要依破產程序行使，不能另行個別強制取償。另有法定別除權時，則須按破產法關於物上擔保的例外處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=99",
    "sourceLabel": "破產法第99條"
  },
  "ex-credit-41-1-22": {
    "text": "同業公會等團體用章程約束事業活動，法律把這類做法納入聯合行為。不能因它寫在團體規章而不是各業者另簽協議，就認為必然不受規範。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0150002&flno=14",
    "sourceLabel": "公平交易法第14條"
  },
  "ex-credit-41-1-23": {
    "text": "同一份契約中，若銀行預擬的通用條款與雙方針對個案談成的約定衝突，優先尊重個別磋商的內容。無效的是衝突的定型化條款部分，不是整份契約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=15",
    "sourceLabel": "消費者保護法第15條"
  },
  "ex-credit-41-1-24": {
    "text": "締約前應給消費者合理時間審閱全部條款，條文的上限用語是「三十日以內」。不表示每一種交易都剛好給三十天；各行業另有公告的審閱期間也要一併看。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0170001&flno=11-1",
    "sourceLabel": "消費者保護法第11-1條"
  },
  "ex-credit-41-1-25": {
    "text": "不論是請本人交付、以表單登錄，或從其他來源取得資料，只要是取得個人資料，依法屬蒐集。後續建檔整理或用於行銷，才進一步涉及處理或利用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=2",
    "sourceLabel": "個人資料保護法第2條"
  },
  "ex-credit-41-2-2": {
    "text": "房屋只是銀行取得的擔保，借款人實際取得並使用的是金錢，屆時返還等額金錢。因此這是消費借貸，而不是銀行提供房屋讓借款人使用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=474",
    "sourceLabel": "民法第474條"
  },
  "ex-credit-41-2-67": {
    "text": "銀行要保全的是借款本息這種將來可強制執行的金錢債權，所以應考慮假扣押。假處分主要是保全非金錢請求或暫時維持爭議中的法律關係。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=522",
    "sourceLabel": "民事訴訟法第522條"
  },
  "ex-credit-41-2-68": {
    "text": "銀行主張甲收到借款並負返還義務，借貸關係是使銀行請求成立的有利事實，原則上由銀行提出契約、撥款等證據。不能因甲是被告，就要他先證明完全沒借。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=277",
    "sourceLabel": "民事訴訟法第277條"
  },
  "ex-credit-41-2-69": {
    "text": "一般財產權訴訟以標的金額或價額五十萬元以下適用簡易程序。票款等列舉事件有不問金額的特別規定；題目排除清償票款，故依一般門檻作答。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=427",
    "sourceLabel": "民事訴訟法第427條"
  },
  "ex-credit-41-2-70": {
    "text": "公司重整不是任何商號有財務困難都能用。此制度以公開發行股票或公司債的股份有限公司為對象，並須有暫停營業或停業之虞，且仍有重建更生的可能。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=282",
    "sourceLabel": "公司法第282條"
  },
  "ex-credit-41-2-74": {
    "text": "抵押物被其他債權人聲請拍賣時，銀行應以抵押債權人身分提出權利證明，聲明參與分配；此舉是為從價金中主張順位，不是要求拍賣一律停止。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=34",
    "sourceLabel": "強制執行法第34條"
  },
  "ex-credit-41-2-76": {
    "text": "法院作成重整裁定後，對公司的個別強制執行程序依法當然停止，避免個別債權人先取走維持公司營運的資產。單純遞出重整聲請，不能和裁定重整等同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=294",
    "sourceLabel": "公司法第294條"
  },
  "ex-credit-41-2-78": {
    "text": "在破產宣告前，對特定財產已取得留置權等法定擔保物權的人有別除權，可以就該財產不依破產程序行使。這不同於普通債權人只能在破產程序中受償。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=108",
    "sourceLabel": "破產法第108條"
  },
  "ex-credit-41-2-80": {
    "text": "支票對發票人的票據請求權從發票日算一年。題目沒有問買賣或借貸的原因債權，也沒有問向票據前手追索，不能因此換用其他期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  }
});

// Individually verified explanations, round 11: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-1": {
    "text": "預收費用的百分之七十五須交付信託。負責逐月按筆結算造冊的是收款的殯葬業者，並於次月底前交給信託業管理；錯項把結算義務與交付方向都倒過來了。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020040&flno=51",
    "sourceLabel": "殯葬管理條例第51條"
  },
  "ex-trust-58-practice-36": {
    "text": "證交所借券辦法對出借數量的門檻，是標的證券一個交易單位以上。這個「單位」依該證券交易規格，不一定只是一股；並不要求至少五個或十幾個交易單位。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL007044&FLNO=16",
    "sourceLabel": "臺灣證券交易所有價證券借貸辦法第16條"
  },
  "ex-trust-58-practice-64": {
    "text": "收到越權通知後，沒有客戶的書面同意及保管機構依法審核等例外，應由做出越權決定的受任人負責履行。保管機構的查核與通知工作，不會因此使它成為應承擔該筆交易的人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=25",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第25條"
  },
  "ex-trust-60-practice-59": {
    "text": "乙投信是受任人，逾越委託範圍交易，原則應由它履行交割，而不是出資的甲或代管資產的丙銀行。題目問原則，不能先假定客戶已同意接受該筆越權交易。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=25",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第25條"
  },
  "ex-trust-62-practice-2": {
    "text": "推介同意是允許銀行提供推介服務，不是每筆交易或每一項標的都須再簽推介同意。客戶可以隨時以書面終止這項服務，送達信託業後生效；這不會自動撤回已成交的投資。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380204&flno=21",
    "sourceLabel": "信託業營運範圍及風險揭露等管理辦法第21條"
  },
  "ex-trust-62-practice-3": {
    "text": "特定金錢信託在開始時交付的是現金，因此屬金錢信託。即使受託人之後依指示買股票或基金，分類也不改成有價證券信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=16",
    "sourceLabel": "信託業法第16條"
  },
  "ex-trust-62-practice-4": {
    "text": "經金管會核准的境外基金，可以在遵守廣告規範的前提下辦理促銷。主管機關核准銷售不等於保證表現，也不允許以預測績效或承諾保本保息作為促銷說法。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400122",
    "sourceLabel": "境外基金管理辦法"
  },
  "ex-trust-62-practice-6": {
    "text": "張三交付的是整筆現金，所以屬金錢信託。銀行事後將現金分配到房地、股票和定存，是信託財產的運用，不能因買房用最多錢，就把整案改成不動產信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=5",
    "sourceLabel": "信託業法施行細則第5條"
  },
  "ex-trust-62-practice-7": {
    "text": "「私募」是向符合條件的特定投資人募資；向不特定人招募屬公開募集，適用另一套程序。題目說「向不特定人私募」，把對象和募集方式放錯一類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=52",
    "sourceLabel": "境外基金管理辦法第52條"
  },
  "ex-trust-62-practice-8": {
    "text": "客戶可以逐筆或依約定方式給指示，但對外交易是銀行以受託人身分執行，而非以客戶的名義下單。誰選標的跟誰實際代表信託下單，是兩個問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-62-practice-9": {
    "text": "把兩個門檻分開記：境外基金管理機構原則上滿二年，個別基金本身則須滿一年。主管機關分別看管理經驗和商品存續期間，不是兩者一律套同一門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400122",
    "sourceLabel": "境外基金管理辦法"
  },
  "ex-trust-62-practice-10": {
    "text": "銀行可和張三簽信託契約，並依規定提供交易報告或對帳資料；它在這裡並不發行自己基金的受益憑證。張三並不因此缺少投資紀錄，只是收到的文件種類不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-62-practice-11": {
    "text": "特定金錢信託得按客戶具體指示投資符合法規的國內外證券。銀行不是收取保證還本的存款，也不能先承諾最低收益或保證負擔本金損失。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=31",
    "sourceLabel": "信託業法第31條"
  },
  "ex-trust-62-practice-12": {
    "text": "增加投資效率時，考題採用的未沖銷風險暴露上限為基金淨資產價值的百分之四十。這項限制的分母是基金淨值，不是避險空頭部位所對應的證券市值。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029237/ch04/type3/gov36/num11/images/Eg01.pdf#page=11",
    "sourceLabel": "金管會境外基金管理辦法112年12月修正附表：衍生性商品部位限制"
  },
  "ex-trust-62-practice-15": {
    "text": "信託管理費由受託機構依信託契約收取，因為它提供信託帳戶管理服務。基金經理、基金保管機構或總代理人，可能分別收取各自的服務費，但不是這題的信託管理費收取人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=19",
    "sourceLabel": "信託業法第19條"
  },
  "ex-trust-62-practice-16": {
    "text": "受託銀行即使不是向客戶收費，而是由交易對手給付服務費，也屬這項信託業務的報酬來源。須依規定在信託契約揭露，不能以「營業外收入」的名稱避開告知客戶。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380204",
    "sourceLabel": "信託業營運範圍及風險揭露等管理辦法"
  },
  "ex-trust-62-practice-17": {
    "text": "經核准的殯儀館或火化場所需土地、營建及設施，該款個別上限是投資時信託財產當時價值的百分之二十五。別和第七至第九款合計的百分之三十上限混算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020040&flno=52",
    "sourceLabel": "殯葬管理條例第52條"
  },
  "ex-trust-62-practice-21": {
    "text": "對股票投資既有管理安排，仍須依法處理信託公示與過戶；不能只因公司沒有上市，就一律免做信託登記。單獨管理、依指示投資基金或投資合規國外證券，則是其他可行的運用方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-62-practice-23": {
    "text": "滾入平均成本是以固定金額、長期分批投入，減少押在單一次買進價格的風險。它不是主動追逐短期價格的積極投資方式，也不能保證標的長期一定上漲。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-62-practice-24": {
    "text": "股票應辨別為員工持股信託專戶所持有的資產，不能與受託銀行自有股票混在一起。員工任職的公司也不是專戶財產的登記名義人，證券商只負責受託下單等作業。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-62-practice-25": {
    "text": "員工持股會通常是集合安排與代表溝通的平台，受託人負責管理。真正按個別持分取得信託利益的是參加的員工會員，不是持股會組織或它的代表人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=17",
    "sourceLabel": "信託法第17條"
  },
  "ex-trust-62-practice-26": {
    "text": "此種員工兼受益人的持股信託，員工死亡後，其依約結算的持股和收益權益由繼承人承受。不是把個人的權益留給銀行、公司或其他員工平均分配。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-62-practice-27": {
    "text": "信託終了時依法把原有財產交回，不是領回的那一刻又多賺一筆所得。相對地，員工持股期間確實產生的股票或現金股利等所得，應按法規歸戶判斷，不能因兩者最後一起交付就重複課計。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-3",
    "sourceLabel": "所得稅法第3-3條"
  },
  "ex-trust-62-practice-29": {
    "text": "分類看最早交付的是薪資提撥的金錢，不是最後還回什麼。股票只是用信託資金依約買入的投資結果，所以用股票返還並不會把原來的金錢信託改成有價證券信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310028&flno=5",
    "sourceLabel": "信託業法施行細則第5條"
  },
  "ex-trust-62-practice-31": {
    "text": "員工持股信託讓參加員工依約長期累積服務公司的股票，可能配合公司獎助，分享營運成果。這和保管銀行單純代管款券、或者個人把保險金指定用途的功能不同。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-62-practice-33": {
    "text": "商品優惠券是購物折扣或兌換的憑證，不是本題所謂的有價證券。政府債券、新股權利證書及記名股票，則屬可作為有價證券信託標的的證券類型。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=6",
    "sourceLabel": "證券交易法第6條"
  },
  "ex-trust-62-practice-34": {
    "text": "借券以該證券的一個交易單位以上計算，不能把「交易單位」讀成一定是一股，也不是每次至少五個單位。實際一單位是多少股，仍看該證券適用的交易規則。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DOC01.aspx?FLCODE=FL007044&FLNO=16",
    "sourceLabel": "臺灣證券交易所有價證券借貸辦法第16條"
  },
  "ex-trust-62-practice-36": {
    "text": "楊先生希望有人處理已有股票、債券的配息與股東會，而不是請人積極買賣，應選管理型有價證券信託。他直接交付的是原有證券，不是先交現金請銀行另買。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=1",
    "sourceLabel": "信託法第1條"
  },
  "ex-trust-62-practice-37": {
    "text": "借券擔保品要符合法定種類，像是現金、合格銀行保證或中央登錄公債。未公開發行公司的股票難用市場價格估值與迅速處分，不屬本題可提供的借券擔保。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DAT0201.aspx?FLCODE=FL007044",
    "sourceLabel": "臺灣證券交易所有價證券借貸辦法"
  },
  "ex-trust-62-practice-39": {
    "text": "估價須在符合門檻的交易之前完成，但公告期限不是從估價日算；依主管機關命令，要從交易契約生效日起二日內公告。撥款或辦過戶可能較晚，不能因此延後公告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=22",
    "sourceLabel": "不動產證券化條例第22條"
  },
  "ex-trust-62-practice-40": {
    "text": "REIT 的投資人先交錢，由受託機構用基金投資不動產，所以是不動產投資信託架構下的金錢信託。由資產所有人一開始交付特定不動產的，是與之不同的不動產資產信託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-62-practice-42": {
    "text": "列舉的不動產管理機構包括不動產投資、買賣租賃和營造等業者，或另經核定者。建築師事務所雖可提供專業設計，不能因為與不動產相關，就直接列入該法定機構資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=4",
    "sourceLabel": "不動產證券化條例第4條"
  },
  "ex-trust-62-practice-45": {
    "text": "證券化把不動產投資權益化成較易買賣的證券，有助資金流通並擴大投資與籌資管道。製造住宅市場假性需求不是這個制度的目的，也不是應當視為的效益。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380169&flno=1",
    "sourceLabel": "不動產證券化條例第1條"
  },
  "ex-trust-62-practice-48": {
    "text": "創始機構負責交付原始資產，通常由特殊目的信託受託機構或特殊目的公司依法發行證券。創始機構有時可以受委託代收款，但代收服務的角色不等於由它直接發證券。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-62-practice-49": {
    "text": "出售或信託既有金融資產再發行證券，可以改善流動性和籌資安排；這與銀行向客戶吸收存款，是不同的資金來源。不能把證券化當成直接增加銀行存款的管道。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=1",
    "sourceLabel": "金融資產證券化條例第1條"
  },
  "ex-trust-62-practice-50": {
    "text": "特殊目的公司依規定是股份有限公司，名稱應標明其特殊目的，並須與創始機構維持法定隔離。法規不是用「股東最多三人」來界定這種公司，別以為營業目的單一就推成股東有三人的上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380122",
    "sourceLabel": "金融資產證券化條例"
  },
  "ex-trust-62-practice-51": {
    "text": "證券化受益證券的交易稅，除經核定是短期票券者外，按公司債稅率計算；資產基礎證券有相應準用規定。這是證券買賣的稅，和受益人將來收到利息所扣的所得稅不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=39",
    "sourceLabel": "金融資產證券化條例第39條"
  },
  "ex-trust-62-practice-52": {
    "text": "「資產基礎證券」由特殊目的公司發行，表彰持有人對其受讓資產享有的權利；特殊目的信託由受託機構發行的才叫「受益證券」。先從題幹的發行人區分名稱。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-62-practice-53": {
    "text": "金融資產證券化條例所稱受託機構，是信託業法所稱的信託業。保險業可能在符合法規時是交付資產的創始機構，但不會僅因是金融機構就取得受託人資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=4",
    "sourceLabel": "金融資產證券化條例第4條"
  },
  "ex-trust-62-practice-54": {
    "text": "特殊目的信託契約由交付金融資產的創始機構與管理資產的受託機構簽訂。投資人日後購買受益證券，服務機構則可辦理收款等工作，兩者都不替代這份契約的委託方。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=9",
    "sourceLabel": "金融資產證券化條例第9條"
  },
  "ex-trust-62-practice-55": {
    "text": "沒有特別約定時，先要有代表表決權總數至少二分之一的受益人出席，再取得出席表決權過半數同意。分母不一樣：前者算全體表決權，後者只算出席者。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380122&flno=25",
    "sourceLabel": "金融資產證券化條例第25條"
  },
  "ex-trust-62-practice-56": {
    "text": "全權委託業務中，保管機構必須是具相應資格及評等的銀行或信託業。證券商或投信可能負責交易、投資管理，但不因此可直接充當受客戶委任的保管機構。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=3",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第3條"
  },
  "ex-trust-62-practice-61": {
    "text": "證券投資信託契約規範投信事業、基金保管機構和基金受益人三方權利義務。保管契約可能只處理某項保管服務，不能代替這份把受益人也納入的信託契約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400121&flno=5",
    "sourceLabel": "證券投資信託及顧問法第5條"
  },
  "ex-trust-62-practice-63": {
    "text": "投信基金要由具資格的基金保管機構保存資產，藉以把資產保管和投資決策區隔。其他金錢信託、共同信託基金或員工持股信託的保管安排須各看規則，不能類推都必須另指定保管銀行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-62-practice-64": {
    "text": "境外機構投資人已指定乙銀行為國內代理人，就由乙以代理人身分替甲向證交所辦理登記。丙證券商之後才負責下單；交易帳戶開立與投資人登記不是同一步。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400011&flno=11",
    "sourceLabel": "華僑及外國人投資證券管理辦法第11條"
  },
  "ex-trust-62-practice-65": {
    "text": "境外投資人可以就已投入的本金或已經實現的投資收益申請結匯。股票只是帳面上漲、還沒有賣出變成款項的未實現利得，不能以這個名目先行匯出。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "華僑及外國人投資證券管理辦法"
  },
  "ex-trust-62-practice-67": {
    "text": "上市股票交易的交割，通常透過集中保管的帳簿劃撥，將證券從一方帳戶記入另一方帳戶。這不是拿實體股票交寄，也不是每次先向集保借券才能完成。",
    "source": "https://twse-regulation.twse.com.tw/TW/law/DAT0201.aspx?FLCODE=FL007304",
    "sourceLabel": "臺灣證券交易所營業細則"
  },
  "ex-trust-62-practice-69": {
    "text": "投顧事業超出全權委託契約範圍下單，原則由做出越權交易的投顧負責履行。客戶事後書面同意且保管機構確認合法才可能另行處理，不能直接把交易責任推給券商或保管機構。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=25",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第25條"
  },
  "ex-trust-62-practice-71": {
    "text": "重大變更不是公會、監察人或受益人大會同意就一律可以生效。依非專業投資人帳戶等適用程序，須經公會審查轉報主管機關核准；限專業投資人的部分變更則另有報備規則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=5",
    "sourceLabel": "信託資金集合管理運用管理辦法第5條"
  },
  "ex-trust-62-practice-72": {
    "text": "指定集合管理運用帳戶不是任何基金業者都能設置。選項中的銀行必須已獲准兼營信託，並符合適用的信評和主管規定；不能只憑投顧或投信執照開辦。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=3",
    "sourceLabel": "信託資金集合管理運用管理辦法第3條"
  },
  "ex-trust-62-practice-73": {
    "text": "每個集合管理運用帳戶的年度決算，最晚在會計年度終了後四個月內編製。這是正式年度決算的期限，不宜和月報或某筆信託的返還作業期限混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=25",
    "sourceLabel": "信託資金集合管理運用管理辦法第25條"
  },
  "ex-trust-62-practice-74": {
    "text": "不指定營運範圍的金錢信託，列舉範圍有公債、公司債、短期票券及金融債券等；上市股票不在題目的基本清單。若要運用在其他業務，須另看主管機關准許規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=32",
    "sourceLabel": "信託業法第32條"
  },
  "ex-trust-62-practice-76": {
    "text": "股票信託的表彰和通知用來對外公示；通知發行公司後，才可對該公司主張信託。公示不等於信託關係本身的生效條件，不能把兩種效力混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=4",
    "sourceLabel": "信託法第4條"
  },
  "ex-trust-62-practice-77": {
    "text": "個人取得金融資產證券化受益證券分配的利息，依法分離課稅，不併入綜合所得總額。一般基金收益或員工持股的股利不能僅因為經信託取得，就說一概免所得稅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=14-1",
    "sourceLabel": "所得稅法第14-1條"
  },
  "ex-trust-62-practice-79": {
    "text": "證券投資信託契約中的受託人是基金保管機構，管理投資的投信事業和享有基金利益的投資人則是不同角色。不能因投信負責投資決策，就把投信當作該契約的受託人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400121&flno=5",
    "sourceLabel": "證券投資信託及顧問法第5條"
  },
  "ex-trust-62-practice-80": {
    "text": "保管機構原則上和每一位客戶個別簽訂委任或信託契約，不接受共同委任；法令或主管機關另准例外時才不同。委任人不能只因想與別人合用帳戶，就自行改成共同簽一份。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=26",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第26條"
  }
});

// Individually verified explanations, round 11: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-34": {
    "text": "金融機構自己之間的資金調度，和客戶借用同業帳戶匯款，是兩件事。後者即使經過同業存款帳戶，只要同一客戶的金額達門檻，就不能當作銀行彼此調度而免查；題目問的是錯誤例外。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE059177",
    "sourceLabel": "金管會96年《金融機構辦理國內匯款作業確認客戶身分原則》"
  },
  "ex-control-45-1-36": {
    "text": "雙證件查核並非只看自然人。自然人有身分證等證件；非個人戶還要驗證組織的登記證照，並查驗代表或代理人的權限及身分，不能只憑公司名稱就放行。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000149187",
    "sourceLabel": "銀行局《存款帳戶及其疑似不法或顯屬異常交易管理辦法》第13條修正對照"
  },
  "ex-control-45-1-43": {
    "text": "題目混淆風險管理與內部稽核。風險管理可以監控資料外洩風險、提出控管要求；獨立檢查保密管理是否真的落實，則是內部稽核的職責。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-45-2-15": {
    "text": "財政部函規定，一次存入或同一課稅年度累計任一項達四百萬元就應通報當地國稅局。不是只盯單筆，也不是一達門檻就認定有應納贈與稅。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL010095",
    "sourceLabel": "財政部《未成年人存款達400萬元通報》函"
  },
  "ex-control-45-2-18": {
    "text": "同業存款並非泛指金融相關公司存款，而是指定收受存款機構相互開設的帳戶。央行列入外國銀行在臺分行，因此不因總行在外國就被排除。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/99?soid=7535",
    "sourceLabel": "央行80年12月31日台央業字第967、1417號函"
  },
  "ex-control-45-2-21": {
    "text": "逾期續存、轉存一年期以上的例外一般限兩個月內；若轉存未滿一年，期限更短。題目的三個月超出兩種範圍，不能回到原到期日起息。",
    "source": "https://www.esunbank.com/zh-tw/_/media/f0972d85479c4abcab877fa5d543d1e7.pdf#page=12",
    "sourceLabel": "玉山銀行《開戶總約定書》臺幣定儲逾期處理（公開銀行契約例）"
  },
  "ex-control-45-2-73": {
    "text": "「已事先約定帳號後再轉帳」和「現在才新增收款帳號」不是同一操作。題意是前者，既有約定能辨認收款對象，當時基準將它歸在低風險交易。",
    "source": "https://www.trust.org.tw/lawfiles/1040000097A06.PDF#page=2",
    "sourceLabel": "銀行公會《金融機構辦理電子銀行業務安全控管作業基準》肆（104版）"
  },
  "ex-control-46-1-24": {
    "text": "十四日是銀行回覆案件狀況或進度的期限，不是保證在十四日內查完、退錢或作成最終判斷；申請爭議款本身也有另一套時限。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=publicizeinfo%2F202109241416010.pdf&filedisplay=%E9%8A%80%E8%A1%8C%E7%AF%87.pdf&flag=doc#page=34",
    "sourceLabel": "金管會《金融商品及消費者權益相關法律知識訊息》銀行篇"
  },
  "ex-control-46-1-37": {
    "text": "法遵人員或主管必須先具備資格，才能就任。主管機關問答即使談到某些洗錢防制職務另有就任後取得資格的安排，也明確不讓法遵新任職務比照。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000320637",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》問答集"
  },
  "ex-control-46-2-3": {
    "text": "在交易現場按授權、額度和覆核規則把關，可以及時阻止問題；稽核則獨立檢查控管是否有效。前者才是第一道主要控制，不是等事後查帳才開始。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-46-2-16": {
    "text": "要先看續存年期。逾期續存或轉入一年期以上的存款，原約定給兩個月的回溯起息窗口；這和未滿一年只有一個月的規則不同。",
    "source": "https://www.esunbank.com/zh-tw/_/media/f0972d85479c4abcab877fa5d543d1e7.pdf#page=12",
    "sourceLabel": "玉山銀行《開戶總約定書》臺幣定儲逾期處理（公開銀行契約例）"
  },
  "ex-control-46-2-22": {
    "text": "管委會可用自己名義開活期存款、定期存款，但這不等於可以直接用管委會名義開各種戶頭。活期儲蓄存款須由主委或管理負責人名義申請，可並列組織名稱。",
    "source": "https://www.nlma.gov.tw/ch/titlelist/areasw/4736",
    "sourceLabel": "內政部國土署《公寓大廈管理委員會開戶問答》"
  },
  "ex-control-46-2-52": {
    "text": "適合度政策要有例外管理，不是宣稱永遠沒有例外。必須先設標準，再對偏離一般政策的交易建立核准及追蹤程序，避免業務端自行放行。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-46-2-53": {
    "text": "先建立客戶與商品兩份資料，才能分析是否合適；交易後才可能觀察偏離。發現情況變了，先更新客戶資料，再判斷如何調整部位，所以是 D→C→F→B→A→E。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-46-2-56": {
    "text": "口頭說明可以用來聯絡客戶，但不能取代正式留下可查的處理紀錄。爭議追蹤要能回看何時受理、誰處理、用甚麼理由答覆。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-46-2-59": {
    "text": "審閱重點在商品內容、法律與法遵問題，由業務相關主管、法務主管及法遵主管把關。人事主管管人員事務，不是這項廣告審查的必經者。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-46-2-75": {
    "text": "舊式約定轉帳因事先約定去向且可追蹤，題目所說能例外處理的是傳送、接收兩端的不可否認性。它沒有免除身分辨識或防止訊息被竄改的要求。",
    "source": "https://www.ba.org.tw/Upload/99537959-bc87-4d24-bcb7-83c8e7767e65/081b800d-2289-452c-9f3f-eaaa79fb3b75/%E5%AE%89%E6%8E%A7%E5%9F%BA%E6%BA%96940428draft-940613.pdf#page=11",
    "sourceLabel": "銀行公會《金融機構辦理電子銀行業務安全控管作業基準》94年資料"
  },
  "ex-control-47-2-18": {
    "text": "這筆轉存未滿一年，適用較短的一個月窗口。兩個月是逾期續存或轉存一年期以上時的規則，不能跨用。",
    "source": "https://www.esunbank.com/zh-tw/_/media/f0972d85479c4abcab877fa5d543d1e7.pdf#page=12",
    "sourceLabel": "玉山銀行《開戶總約定書》臺幣定儲逾期處理（公開銀行契約例）"
  },
  "ex-control-47-2-21": {
    "text": "央行以可收受存款機構相互開戶界定同業存款，不是把所有金融機構的存款一律歸為同業。信託投資公司或票券、證券金融公司不能只憑行業名稱列入。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/99?soid=7535",
    "sourceLabel": "央行80年12月31日台央業字第967、1417號函"
  },
  "ex-control-48-2-19": {
    "text": "備付款是先留錢等原退票重新提示。自退票日起滿三年仍沒再提示，才由銀行將備付期滿資料送票交所作註記；提存當下不等於票款已付。",
    "source": "https://www.twnch.org.tw/inqService05.html",
    "sourceLabel": "台灣票據交換所《票據信用資訊與註記》"
  },
  "ex-control-48-2-22": {
    "text": "通報門檻看一次存入或同一課稅年度累計是否達新臺幣四百萬元，兩者取其一。不必等帳戶期末仍留有四百萬元，也不是直接扣繳贈與稅。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL010095",
    "sourceLabel": "財政部《未成年人存款達400萬元通報》函"
  },
  "ex-control-48-2-52": {
    "text": "政策應能回答「偏離一般商品適合度規則時，誰可以核准、如何留下紀錄及追蹤」。要求控管例外不等於任意破例；錯的是宣稱不應有例外。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-48-2-57": {
    "text": "先把人的需求和商品風險分別查清，再做適配分析。後續監看偏離時，需要用更新後的客戶資料決定是否調整部位，不是先調整才補問資料。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-48-2-74": {
    "text": "DBR 22 倍是對「跨機構的無擔保債務負擔」看比例，不是把這家銀行的核卡額度單獨除以年薪。分母是平均月收入，依題意還要把新核可動用額度計入判斷。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?Code=2024&id=FE052046",
    "sourceLabel": "金管會《關於適用DBR22倍之個人無擔保貸款項目》"
  },
  "ex-control-48-2-76": {
    "text": "事先約定收款帳戶，銀行仍要留下可追蹤交易紀錄，也要確認轉帳指示安全；依題意可省略的是逐次提供傳送、接收雙方都不能否認的證明。",
    "source": "https://www.ba.org.tw/Upload/99537959-bc87-4d24-bcb7-83c8e7767e65/081b800d-2289-452c-9f3f-eaaa79fb3b75/%E5%AE%89%E6%8E%A7%E5%9F%BA%E6%BA%96940428draft-940613.pdf#page=11",
    "sourceLabel": "銀行公會《金融機構辦理電子銀行業務安全控管作業基準》94年資料"
  },
  "ex-control-49-2-18": {
    "text": "不要只記「定儲逾期有兩個月」。題目指原存單到期後轉入未滿一年定存，此類在一個月內才可回溯到原到期日起息。",
    "source": "https://www.esunbank.com/zh-tw/_/media/f0972d85479c4abcab877fa5d543d1e7.pdf#page=12",
    "sourceLabel": "玉山銀行《開戶總約定書》臺幣定儲逾期處理（公開銀行契約例）"
  },
  "ex-control-49-2-19": {
    "text": "通知書的交換聯須趕在提示當日的退票交換前送到票交所，好讓這次交換按掛失狀態處理。不能等隔日；這也不是之後向法院聲請公示催告的期限。",
    "source": "https://www.cbc.gov.tw/tw/dl-17268-822a80ca69cf48d38ae66c55b0925dbb.html#page=2",
    "sourceLabel": "央行《票據掛失止付處理規範》通知書表單"
  },
  "ex-control-49-2-20": {
    "text": "核對同業資格及開戶文件是必要的；央行對同業存款用「合資格存款機構之間相互開戶」認定，並非每一帳戶都要先拿主管機關同意開戶函。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/99?soid=7535",
    "sourceLabel": "央行80年12月31日台央業字第967、1417號函"
  },
  "ex-control-49-2-75": {
    "text": "辨認關鍵是收款帳戶是否事先約定。題目中的約定帳戶轉帳因資金去向已有核對基礎，可例外處理傳送與接收的不可否認性，不等於所有網銀轉帳都可免。",
    "source": "https://www.ba.org.tw/Upload/99537959-bc87-4d24-bcb7-83c8e7767e65/081b800d-2289-452c-9f3f-eaaa79fb3b75/%E5%AE%89%E6%8E%A7%E5%9F%BA%E6%BA%96940428draft-940613.pdf#page=11",
    "sourceLabel": "銀行公會《金融機構辦理電子銀行業務安全控管作業基準》94年資料"
  },
  "ex-control-45-1-39": {
    "text": "題目問戶役政資料庫的主管機關，不是銀行主管機關。身分證領換補紀錄屬內政部戶政資料，金管會管銀行、聯徵中心彙整信用等資料，職責並不相同。",
    "source": "https://www.ris.gov.tw/apply-idCard/app/idcard/IDCardReissue/",
    "sourceLabel": "內政部戶政司「國民身分證領補換資料查詢作業」"
  },
  "ex-control-45-2-28": {
    "text": "以建物作擔保時，火災會削弱銀行可受償的擔保價值。以臺灣銀行公開契約為例，銀行留存保單正本，保費收據留副本；兩份文件的正副本用途不可對調。",
    "source": "https://www.mnd.gov.tw/Publish.aspx?fid=43798&u=NewUpload%2F202303%2F%E8%87%BA%E7%81%A3%E9%8A%80%E8%A1%8C%E6%88%BF%E5%B1%8B%E8%B2%B8%E6%AC%BE%E7%94%B3%E8%AB%8B%E6%9B%B8_301604.pdf#page=1",
    "sourceLabel": "臺灣銀行公開房屋貸款契約（國防部存檔）"
  },
  "ex-control-45-2-37": {
    "text": "外幣是保證金額或付款的幣別，不代表申請客戶一定在國外。央行第八點限定承作對象是國內顧客，並須提供確有外幣保證需求的文件。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行《銀行業辦理外匯業務作業規範》第8點（111年版）"
  },
  "ex-control-45-2-38": {
    "text": "進口商有錢卻因國家外匯短缺不能換匯匯出，障礙來自整個國家的外匯供應或管制，不是客戶自身財務惡化。這是國家風險，具體屬資金移轉風險。",
    "source": "https://www.bis.org/committees/bcbs/basel-framework/standard/bcp/40/inforce/2024-04-25/published/2024-04-25",
    "sourceLabel": "BIS《銀行核⼼監理原則》第21項：國家與移轉風險"
  },
  "ex-control-46-1-6": {
    "text": "薪酬委員會用獨立觀點檢查經理人薪酬是否符合績效與風險，而不是讓經理人自行決定待遇。守則並不排除獨立董事，說不應有獨董參與正好顛倒其監督作用。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=business%2F202210171047110.pdf&filedisplay=1111003%E9%8A%80%E8%A1%8C%E6%A5%AD%E5%85%AC%E5%8F%B8%E6%B2%BB%E7%90%86%E5%AF%A6%E5%8B%99%E5%AE%88%E5%89%87%E5%85%A8%E6%96%87.pdf&flag=doc",
    "sourceLabel": "銀行業公司治理實務守則第36條之1（111年版）"
  },
  "ex-control-47-1-17": {
    "text": "核對姓名和相貌只能確認來人與證件外觀相符，還要查證件是否因遺失或遭竊而補換。這是歷史題的戶政查核；現行銀行流程另可透過聯徵中心查核資料。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=80",
    "sourceLabel": "93年前後財政部身分查核函／調查局彙編"
  },
  "ex-control-47-2-6": {
    "text": "會計師有充足證據、確認有重大缺失，但機構沒有在聲明中揭露，代表聲明不允當，需作否定意見。若是拿不到足夠證據，才是無法表示意見的方向。",
    "source": "https://law.fsc.gov.tw/EngLawContent.aspx?id=1347&lan=C",
    "sourceLabel": "金管會《公開發行公司建立內部控制制度處理準則》審查意見類型（歷年版本）"
  },
  "ex-control-47-2-36": {
    "text": "賣方遠期信用狀先由銀行承兌、到期才支付。承兌時銀行取得對進口商的求償，因此列「應收承兌票款」，不能把尚未到期的票款直接當成已支付的墊款。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/173?soid=7624",
    "sourceLabel": "央行66年9月21日台央檢字第1139號函（110年停止適用）"
  },
  "ex-control-47-2-42": {
    "text": "這題採金融市場慣用分類，普通公司債、金融債屬中長期債券，通常一年起；短期商業本票等則放在票券市場。不要單憑「日後還本」就把短期票券歸成債券。",
    "source": "https://www.tpex.org.tw/zh-tw/bond/service/introduction/co-bond.html",
    "sourceLabel": "櫃買中心《公司債及金融債簡介》"
  },
  "ex-control-47-2-57": {
    "text": "在舊財管注意事項的適合度語境，重點是客戶財務能力、投資經驗和對風險的理解。學歷不能代替評估這些能力；原題選教育狀況，不等於現行問卷一律禁止詢問教育背景。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-48-1-28": {
    "text": "歷史規定針對題列資產合計其原始取得成本，再和銀行核算基數比較，分組上限百分之五。不是各類各享百分之五，也不是用交易當天股價代替成本。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg017212/ch04/type3/gov36/num6/Eg.pdf#page=4",
    "sourceLabel": "《商業銀行投資有價證券之種類及限額規定》第3點歷史修正（行政院公報）"
  },
  "ex-control-48-1-38": {
    "text": "一兆元以上銀行的法遵主管與法務主管原則不宜互代；按歷史問答，真的無適當人選時才可暫代，期間不宜超過三個月，且仍須避免職務衝突。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000320637",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》問答集"
  },
  "ex-control-48-2-2": {
    "text": "內部稽核人員發現缺失，先走稽核體系向總稽核報告，再由總稽核依缺失程度往上提報。這不等於總稽核可以把重大缺失擋在董事會之外。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-48-2-24": {
    "text": "本票發票日是票據的必要記載，不是像未填到期日會依法視為見票即付。授權書可能牽涉事後補填權限，但銀行徵信時不宜把它當成已完整簽發的本票。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=120&lsid=FL006406",
    "sourceLabel": "《票據法》第120條"
  },
  "ex-control-48-2-71": {
    "text": "通常約定抵銷按可主張的債權額處理。欠三萬元、存款五萬元時，不能因存款較多就把五萬元全圈住；該題錯在圈存額超過這次要抵銷的金額。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=B0000001",
    "sourceLabel": "《民法》第334至335條"
  },
  "ex-control-48-2-79": {
    "text": "名目本金是計算交割金額的基礎，不等於對手違約時銀行的實際曝險。衡量交易對手信用風險需考慮目前重置成本及未來潛在曝險等因素。",
    "source": "https://www.bis.org/committees/bcbs/basel-framework/standard/cre/52/inforce/2023-01-01/published/2020-06-05",
    "sourceLabel": "BIS《交易對手信用風險標準法》CRE52"
  },
  "ex-control-49-1-48": {
    "text": "這道利害關係人題不是把任何特別股都算進主要股東的股份。金管會解釋令算普通股，以及確有表決權的特別股；無表決權的特別股不列入。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029197/ch04/type2/gov36/num11/Eg.htm",
    "sourceLabel": "金管會112年10月19日銀行法利害關係人授信解釋令第4點"
  },
  "ex-control-49-2-32": {
    "text": "錯在把應留存的文件正本和副本對調。公開的臺灣銀行房貸契約以銀行收保單正本、收保費收據副本為例；前者可供確認承保與擔保物約定。",
    "source": "https://www.mnd.gov.tw/Publish.aspx?fid=43798&u=NewUpload%2F202303%2F%E8%87%BA%E7%81%A3%E9%8A%80%E8%A1%8C%E6%88%BF%E5%B1%8B%E8%B2%B8%E6%AC%BE%E7%94%B3%E8%AB%8B%E6%9B%B8_301604.pdf#page=1",
    "sourceLabel": "臺灣銀行公開房屋貸款契約（國防部存檔）"
  },
  "ex-control-49-2-74": {
    "text": "退票或拒絕往來可查票據交換所，其他授信信用紀錄可查聯徵資料；金管會是主管機關，並不是此題所稱拒絕往來戶資料的查詢平台。",
    "source": "https://www.twnch.org.tw/inqService05.html",
    "sourceLabel": "台灣票據交換所《票據信用資訊與註記》"
  },
  "ex-control-45-1-37": {
    "text": "電話訪查只是徵信方法之一。借戶所填任職公司查無登記或電話核對不符時，按財政部歷史函應另行確認，必要時實地查證；不能一律用電話代替。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=79",
    "sourceLabel": "財政部92年2月13日台財融(六)字第0916000521號函（調查局彙編）"
  },
  "ex-control-45-2-62": {
    "text": "「偽冒申請」看的是誰在申請。題中使用別人的變造身分資料，銀行看到的申請人不是實際送件者；人頭貸款則常由真實身分的名義借款人出面。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=79",
    "sourceLabel": "財政部92年2月13日台財融(六)字第0916000521號函（調查局彙編）"
  },
  "ex-control-47-2-54": {
    "text": "客戶不熟悉商品時，應說明這個商品的風險、費用並留下書面紀錄，不能拿另一商品的收益率代替。歷史規範並未把同時提供相近商品收益率列為必經程序。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會94年《銀行辦理財富管理業務應注意事項》（歷史規定）"
  },
  "ex-control-47-2-66": {
    "text": "先確認申貸人是否就是證件本人。財政部歷史函要求查詢戶政資料，查完要能讓後續查核確認曾核驗；只收影本或沒留下查詢憑據，難以證明程序完成。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=79",
    "sourceLabel": "財政部92年2月13日台財融(六)字第0916000521號函（調查局彙編）"
  },
  "ex-control-48-2-69": {
    "text": "題中是由本人出面用真正的身分向銀行申貸，實際用錢者卻在背後，這是人頭貸款；冒名申貸則是把自己假裝成另一人。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=79",
    "sourceLabel": "財政部92年2月13日台財融(六)字第0916000521號函（調查局彙編）"
  },
  "ex-control-49-2-64": {
    "text": "身分證影本本身不能證明證件有效或申請人就是本人。歷史徵信要求資料查核，沒有查戶政資料或沒有查詢紀錄，就難以排除冒名並接受覆核。",
    "source": "https://www.mjib.gov.tw/userfiles/files/35-%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E8%99%95/%E6%B4%97%E9%8C%A2%E9%98%B2%E5%88%B6%E5%87%BA%E7%89%88%E5%93%81/04-02-02.pdf#page=79",
    "sourceLabel": "財政部92年2月13日台財融(六)字第0916000521號函（調查局彙編）"
  }
});

// Individually verified explanations, round 11: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-1": {
    "text": "相關擔保授信須有十足擔保，條件不能較同類客戶優厚。若達法定金額，董事出席要至少三分之二，出席者同意要至少四分之三，不能把兩種門檻的分母和比例對調。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-42-1-2": {
    "text": "同一關係人屬第 33 條之 3 的集中授信計算，列本人、配偶、二親等內血親，以及本人或配偶任負責人的企業。不要混用第 33 條之 1 的利害關係人規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-42-1-6": {
    "text": "預先擬定的同類契約條款，若加重另一方責任且按具體情形顯失公平，無效的是該部分，不是整份契約自然無效。判斷關鍵不只是有無加重，還要看顯失公平。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=247-1",
    "sourceLabel": "民法第 247 條之 1"
  },
  "ex-credit-42-1-7": {
    "text": "4 月 4 日定存債權已先受扣押，銀行到 5 月 5 日放款才取得反向債權。依第 340 條，扣押後取得的債權不能拿來抵銷已扣押債權，原先定存何時存入無法改變這個先後。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=340",
    "sourceLabel": "民法第 340 條"
  },
  "ex-credit-42-1-8": {
    "text": "題目先確定有付息義務，才問利率沒有約定且無其他法律可據的情況。民法補充的年利率是 5%，和約定利率的上限是兩個問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=203",
    "sourceLabel": "民法第 203 條"
  },
  "ex-credit-42-1-9": {
    "text": "概括委任雖原則涵蓋處理各項事務，不動產租賃一旦超過兩年，須另有特別授權。這是限制受任人權限，不是限制當事人不得簽更長的租約。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=534",
    "sourceLabel": "民法第 534 條"
  },
  "ex-credit-42-1-12": {
    "text": "本票發票人自己向執票人負支付責任，性質和已承兌匯票的承兌人相同。匯票發票人原則是命令另一人付款，不等同於承兌人。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-42-1-13": {
    "text": "支票遲了付款提示，法律讓執票人對發票人以外的前手失去追索權，並不是把對發票人的權利一併消掉；對發票人仍有自己的時效。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-42-1-14": {
    "text": "支票未填受款人，依法由執票人充當受款人，所以不因留白而當然無效。背書和是否有必要的發票日期、金額所涉及的效力，要分開判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-42-1-15": {
    "text": "匯票到期前追索有法定事由，例如拒絕承兌或付款人、承兌人死亡導致無法提示。僅發票人死亡不在該款，因為付款人或承兌人仍可能履行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-42-1-17": {
    "text": "這是小額程序依被告意願判分期給付或緩期清償的特則。判決可寫明不按期給付須加給的金額，但最多原判命給付金額或價額的三分之一；不要套成一般分期判決的通則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-22",
    "sourceLabel": "民事訴訟法第 436 條之 22"
  },
  "ex-credit-42-1-18": {
    "text": "再行拍賣的日期與公告日相隔須在 10 日到 30 日之間，含兩個界點。別把這個公告後到拍賣的間隔和特別拍賣公告後三個月可應買混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-credit-42-1-19": {
    "text": "特別拍賣公告後的三個月內、還沒有人應買時，債權人可申請停止該程序、另行估價或減價拍賣。期限屆滿才提出，不會保住原不動產的執行程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-credit-42-1-37": {
    "text": "大大公司是法人主要股東，按銀行法第 33 條的授權辦法，同一法人利害關係人擔保授信限額為銀行淨值的 10%；1,000 億乘 10% 為 100 億。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380234",
    "sourceLabel": "銀行法第 33 條授權規定事項辦法"
  },
  "ex-credit-42-1-38": {
    "text": "信保基金的有效保證只能涵蓋約定成數。對利害關係人授信，如果基金沒保的剩餘部分另有足夠的合格擔保，才可能符合十足擔保要求。",
    "source": "https://law.banking.gov.tw/Chi/NewsContent.aspx?msgid=2667",
    "sourceLabel": "銀行局｜利害關係人授信解釋令"
  },
  "ex-credit-42-1-39": {
    "text": "逾期放款的一般期間門檻，是本金或利息超過清償期三個月。只有利息逾兩個月，不會光憑時間就符合；若銀行已訴追或處分擔保品，須另判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-42-1-41": {
    "text": "第 4 條按擔保狀況與逾期長短交叉分類。本題是「足額擔保」部分逾 12 個月，因此屬第三類可望收回；無擔保部分不能沿用同一個期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-42-2-1": {
    "text": "淨值通常以銀行上一會計年度決算後的數字為準，不是挑當日市價重算。年度中符合條件的現金增資可依取得驗資證明書之日計入。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380217",
    "sourceLabel": "銀行法第 33 條之 3 授權規定事項辦法"
  },
  "ex-credit-42-2-5": {
    "text": "計算同一關係企業的合計授信時，總餘額原則上限為該銀行淨值 40%；其中無擔保部分另有 15% 子限額。公營事業不計入這項合計。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380217",
    "sourceLabel": "銀行法第 33 條之 3 授權規定事項辦法"
  },
  "ex-credit-42-2-6": {
    "text": "要先辨認是持票人向前手追索，還是背書人自己先清償再向前手追索。票據法第 22 條規定支票背書人對前手的追索權時效為兩個月，不是三個月。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第 22 條"
  },
  "ex-credit-42-2-55": {
    "text": "地政機關完成抵押權等所有權以外的權利設定登記，發給權利人的是他項權利證明書；土地或建物所有權人使用的權狀不是同一本。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0060003",
    "sourceLabel": "土地登記規則"
  },
  "ex-credit-42-2-67": {
    "text": "聲請法院裁定拍賣抵押物，按擔保物所在地決定管轄。借款人、保證人和銀行總行住址都不是本案基準；抵押物在台中，故向台中地方法院聲請。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010008&flno=72",
    "sourceLabel": "非訟事件法第 72 條"
  },
  "ex-credit-42-2-68": {
    "text": "訴訟外自行簽的和解，原則只成立契約，不會單憑它就能聲請執行。法院和解，或依法取得可以直接執行的公證書等，才是另一種情況。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-credit-42-2-69": {
    "text": "存證信函可證明債權人曾作出履行請求，但不是保證時效永久中斷。自請求起六個月內不起訴，原則上視為不中斷；依法與起訴同效的程序要另行檢查。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-42-2-71": {
    "text": "通常的小額程序門檻是 10 萬元，50 萬元以下的請求只有在符合小額適用類型且當事人書面合意等規定時，才可適用小額程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法"
  },
  "ex-credit-42-2-74": {
    "text": "第 123 條的本票裁定程序是對發票人行使追索，所以本題只列甲。乙是保證人、丙是背書人，即使各有票據責任，也不能套用這條裁定程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=123",
    "sourceLabel": "票據法第 123 條"
  },
  "ex-credit-42-2-75": {
    "text": "原告要以被告簽章的票據證明請求；被告既否認簽章真正，原告需先證明票據確是對方所簽。不能直接拿文書真正的推定，取代對簽章本身的證明。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法"
  },
  "ex-credit-42-2-78": {
    "text": "銀行存款、租金等是債務人得向另一人請求給付的權利；債務人名下的不動產是其自有物權，應依不動產執行程序，不是扣押對第三人的債權。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-credit-42-2-79": {
    "text": "時效完成後，債務人可提出拒絕給付的抗辯，並非原債務在法律上立即不存在。若債務人於時效完成後仍自願履行，通常也不得據此請求返還。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-42-2-80": {
    "text": "有期限的主債務，由債權人同意延期，原保證人若不同意延期，原則可依民法第 755 條主張不負保證責任。題目問維持原保證，不是指債權人和借款人一律不能另訂分期。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=755",
    "sourceLabel": "民法第 755 條"
  },
  "ex-credit-43-1-1": {
    "text": "銀行法第 72 條之 2 的一般上限是放款時存款總額加金融債券發售額的 30%。不要把全部建築授信和政府等依法不計入的特定放款混算。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-43-1-2": {
    "text": "第 33 條之 1 對授信職員規定有配偶、三親等以內血親及二親等以內姻親。弟弟妻子的父母不是王甲自己的二親等以內姻親，不能把幾段婚姻連成一種關係。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-43-1-3": {
    "text": "銀行持有某企業實收資本總額達 5%，對該企業做擔保授信須十足擔保，條件也不得較其他同類授信客戶優厚。3% 是另一條對無擔保授信的適用門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-43-1-7": {
    "text": "配偶有獨立的繼承人身分；其餘法定繼承人的第一順序是直系血親卑親屬。父母是下一順位，不會僅因與配偶並存就擠掉子女。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-43-1-9": {
    "text": "承攬人得就建物等承攬報酬請求設定或預為抵押權登記；若原承攬契約已依法公證，依法可由承攬人單獨申請，不必再由定作人共同提出。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=513",
    "sourceLabel": "民法第 513 條"
  },
  "ex-credit-43-1-10": {
    "text": "債權人對主債務人請求履行或為其他中斷時效的行為，對保證人也生效，因此說「不生效力」錯誤。仍須先確認該行為確實發生中斷效果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=747",
    "sourceLabel": "民法第 747 條"
  },
  "ex-credit-43-1-13": {
    "text": "對支票發票人的票據權利，自發票日起一年內不行使，因時效而消滅；不可拿適用於本票發票人、匯票承兌人的三年作答。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第 22 條"
  },
  "ex-credit-43-1-14": {
    "text": "票據權利因時效或手續欠缺而消滅，不抹消受益事實。執票人可向發票人或承兌人請求償還，但僅在對方實際所得利益範圍內，並非一定能要回整筆票面款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第 22 條"
  },
  "ex-credit-43-1-15": {
    "text": "無償或以明顯不相當對價收取票據的人，不能取得比前手更好的票據權利。前手的權利受某項抗辯限制時，不能藉低價或贈與轉手自動脫離限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-43-1-16": {
    "text": "發票人在記名支票上註明「禁止背書轉讓」，就是阻止他人經票據背書取得權利，以保留對原受款人的抗辯。不要和背書人對自己之後的背書所作限制混淆。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-43-1-17": {
    "text": "金錢請求即使附條件或期限，仍可聲請假扣押保全。這只意味著可聲請，不代表法院免審保全必要性，也不代表債權可以先強制清償。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法"
  },
  "ex-credit-43-1-19": {
    "text": "銀行存款是存款戶對銀行的金錢債權，不是放在金庫裡的特定鈔票。因此執行法院對銀行發扣押命令，屬對第三人金錢債權的執行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法"
  },
  "ex-credit-43-1-35": {
    "text": "授信條件不只是利率，還包括擔保品、估值、是否徵保、借款期限和本息清償方法。判斷利害關係人的待遇是否較優，要把這些條件放回同類客戶一起看。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380234",
    "sourceLabel": "銀行法第 33 條授權規定事項辦法"
  },
  "ex-credit-43-1-36": {
    "text": "比較固定新臺幣一億元與該銀行淨值的 1%，採較低門檻。對同一授信客戶的每筆或累計金額達到門檻，就要按第 33 條的加重董事決議辦理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380234",
    "sourceLabel": "銀行法第 33 條授權規定事項辦法"
  },
  "ex-credit-43-1-37": {
    "text": "抵押權可及於抵押物被扣押後抵押人得收取的租金等法定孳息，並有通知義務人的限制；扣押前已可收取的法定孳息不在這段延伸範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-43-1-39": {
    "text": "准免列報的分期案件仍須守新付款日期。免列報期間若再度沒有照約還款超過三個月，就應回到逾期列報，不會因曾經有協議就永久免列。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-43-1-43": {
    "text": "無擔保部分逾期超過三個月至六個月，屬第三類可望收回，並非第二類應予注意。列報請看欠本金或利息及擔保狀況，不要求兩者都沒還。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-43-2-3": {
    "text": "以股票或公司債這類可讓與的財產權做擔保，所設的是權利質權。股票本身證明的是股東權，公司債證明的是債權，不應因印在紙上而當成一般動產質借。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-43-2-16": {
    "text": "銀行法在自用住宅與消費性放款禁止要求連帶保證人，不會因借款人還款能力不足就例外。普通保證的限制另查是否已有足額擔保等條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-43-2-25": {
    "text": "銀行法第 5 條把中期授信定為超過一年、七年以內。恰好一年仍是短期，恰好七年還在中期；不是由銀行個別產品名稱決定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5",
    "sourceLabel": "銀行法第 5 條"
  },
  "ex-credit-43-2-29": {
    "text": "承兌是匯票付款人承擔將來到期付款義務的行為。本票是由發票人直接答應付款，沒有一個另行承兌的付款人，不能把兩種票據操作混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380028",
    "sourceLabel": "票據法"
  },
  "ex-credit-43-2-70": {
    "text": "目的如果是避免將來的金錢債權難以執行，法律設有假扣押。假處分一般是在保全非金錢請求或處理暫時狀態，不能只因都會先限制處分就視為同一程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法"
  },
  "ex-credit-43-2-71": {
    "text": "原貸 10 年已過 5 年，剩餘 5 年。原中長期放款協議分期，期限上限為殘餘年限兩倍、且最多 30 年，本題計得 10 年，不是把原來的 10 年再乘二。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-44-1-1": {
    "text": "申報門檻是持有同一銀行已發行有表決權股份超過 5%，並自持有日起十日內申報；題目寫「超過」，恰等於 5% 不等同跨過此道門檻。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-44-1-3": {
    "text": "銀行法第 72 條把商業銀行中期放款總餘額限制在其收受的定期存款總餘額內。這不是住宅建築放款的 30% 規則，也不是限制某一筆貸款。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0380001",
    "sourceLabel": "銀行法"
  },
  "ex-credit-45-1-13": {
    "text": "以支票向債務人追索時，票據法特別以付款提示日作計息起點，不用追溯到發票日或購買日。若當事人未約定利率，再按票據法規定判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=133",
    "sourceLabel": "票據法第 133 條"
  },
  "ex-credit-46-2-8": {
    "text": "借款違約金不是定期應付的利息，也不屬法律列的兩年短期請求權項目；沒有特別較短期間時，依民法第 125 條適用一般十五年期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=125",
    "sourceLabel": "民法第 125 條"
  },
  "ex-credit-47-1-43": {
    "text": "呆帳轉銷要查原授信、覆審與追查有無違規。若經查符合流程且無違法失職，辦法明文免予追究行政責任，不能把壞帳結果本身當成責任已成立。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=15",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法第 15 條"
  },
  "ex-credit-47-2-10": {
    "text": "題示是企業貸款的連帶保證。連帶債務下可在保證範圍內同時向數名保證人求償，不必先找某位負責人；債權人可請求的總額並不能因此超過應償債額。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0000001",
    "sourceLabel": "民法"
  },
  "ex-credit-48-1-35": {
    "text": "質借成數由各銀行在存單面額內自行斟酌，不一律固定八成或九成。質借期限也不得超過該存單約定到期日，這是成數之外另一限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-39-1-1": {
    "text": "此題問主要股東持股如何歸戶。自然人主要股東須把配偶及未成年子女的持股加進去，不是把所有直系血親一併加總；所以甲父的股份不因關係是父子而合併。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=32",
    "sourceLabel": "銀行法第32條"
  },
  "ex-credit-39-1-27": {
    "text": "直接調查是向授信戶或相關對象實際查證；間接調查則是利用徵信資料或其他外部資訊補強。規範把前者當主、後者當輔，不是只拿現成的聯徵資料就能代替必要查證。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-39-1-34": {
    "text": "對依法完成登記的事業，員工條件是經常僱用未滿二百人，不包含正好二百人。這是與實收資本額並列的認定方式，員工數沒過關也應另看資本額條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0140003&flno=2",
    "sourceLabel": "中小企業認定標準第2條"
  },
  "ex-credit-39-1-35": {
    "text": "先看「同一關係人」這個歸戶層級：它不是只看一位自然人，而是依規定合併計算關係人的整體授信。這一組的總餘額上限用銀行淨值的四成，不是用借款人的資本額。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049891",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法第2條"
  },
  "ex-credit-39-1-37": {
    "text": "出口押匯通常用裝船後的單據先取得錢，待出口貨款進來再結清，補的是貨出與收款間的時間差。這與用貸款長期購置設備或房地不同。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-1-39": {
    "text": "將授信資產評到第二至第五類後，要分別乘上該類債權餘額的 2%、10%、50% 及 100%。第四類仍不能直接按全額算；準備率也不是先把各類合併後只乘一個比率。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=5",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第5條"
  },
  "ex-credit-39-1-40": {
    "text": "題幹同時給了無擔保與逾期九個月兩個訊息。無擔保部分逾六個月、未逾十二個月，落在第四類收回困難；不能拿足額擔保部分的分級標準來算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=3",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第3條"
  },
  "ex-credit-39-1-49": {
    "text": "發卡時承諾的權益在約定期間不能任意調整。即使符合可以變更的條件，仍要依規定提前六十日用書面或約定的電子文件通知；不是只在次月帳單上說明。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=19",
    "sourceLabel": "信用卡業務機構管理辦法第19條"
  },
  "ex-credit-39-2-3": {
    "text": "貼現讓持有未到期交易票據的企業不用等到票據到期就能取得資金，作用是填補收款空窗。因此按授信用途列為週轉資金貸款，不是長期投資支出。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-7": {
    "text": "存貨週轉率衡量一段期間內存貨賣出、重新補入的速度，用來看營運效率。它沒有直接量度借款比率或短期負債能否清償，不能和財務結構或流動性比率混用。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-39-2-13": {
    "text": "當事人因違法處理個資而受損時，非公務機關若要免責，須證明自己沒有故意或過失。這是把無過失的舉證責任交給業者，不是完全不問過失的無過失責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021&flno=29",
    "sourceLabel": "個人資料保護法第29條"
  },
  "ex-credit-39-2-17": {
    "text": "土地與廠房用很多年，通常無法靠一輪賣貨收款就還清。若用期限短的週轉資金購置，到期時可能只好再借新還舊；因此資產使用期間宜與融資期限配合。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-31": {
    "text": "BTO 的順序是先興建，完工先移轉建設，再由民間機構營運。BOT 也是民間興建，但會先營運，到營運期滿才移轉；關鍵在比較「移轉」與「營運」誰先。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-39-2-67": {
    "text": "小額程序的一般金額門檻是十萬元以下，用於請求給付金錢、可代替物或有價證券。五十萬元常用於辨認簡易程序，不能把兩套程序的門檻互換。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-8",
    "sourceLabel": "民事訴訟法第436-8條"
  },
  "ex-credit-39-2-73": {
    "text": "留置、質權或抵押權可就特定標的主張破產別除權。抵銷是雙方互有債權時用來消滅同額債務的另一制度，所以不能把能在破產情形行使的抵銷權直接歸類成別除權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010006&flno=108",
    "sourceLabel": "破產法第108條"
  },
  "ex-credit-39-2-76": {
    "text": "通常要超過約定清償期三個月，才依時間門檻列為逾期放款。只說利息晚了兩個月、未提到銀行已訴追或處分擔保品，不足以觸發該定義。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第7條"
  },
  "ex-credit-40-1-1": {
    "text": "銀行法對購買或建造住宅、企業用建築的中長期放款，規定最長三十年。這是適用該條的放款期限，並不是設定抵押權時登記的存續期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=38",
    "sourceLabel": "銀行法第38條"
  },
  "ex-credit-40-1-5": {
    "text": "管理外匯條例的定義不只包括外國紙鈔或硬幣，還把外國票據與外國有價證券納入。若選項只列外國貨幣，會把另兩類排除掉。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006404",
    "sourceLabel": "管理外匯條例第2條"
  },
  "ex-credit-40-1-6": {
    "text": "題目把信用狀簽發的對象寫成境內個人、法人或政府機關；OBU該項外幣業務列的卻是境外對象。不能因交易以外幣計價，就省略客戶身分限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380037&flno=4",
    "sourceLabel": "國際金融業務條例第4條"
  },
  "ex-credit-40-1-11": {
    "text": "主債務到期後，保證人可指定至少一個月，要求債權人在此期間對主債務人作審判上的請求。免責不是主債務一到期就發生，而是債權人經此催告仍未在期限內提出請求。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=753",
    "sourceLabel": "民法第753條"
  },
  "ex-credit-40-1-12": {
    "text": "重整改變的是債權人對公司的權利如何按方案受償，不會因此讓公司債務的保證人、共同債務人一律免責。選項把公司重整的效力延伸到第三人的責任，範圍過大。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=311",
    "sourceLabel": "公司法第311條"
  },
  "ex-credit-40-1-15": {
    "text": "票據通常保護正常流通，不能把自己和前手間的抗辯都拿來對付其後的善意持票人。但執票人惡意取得時，依法不得享有這項保護，是題目所指的例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=13",
    "sourceLabel": "票據法第13條"
  },
  "ex-credit-40-1-19": {
    "text": "強制執行通常由執行標的所在地法院管轄。題目要拍賣的土地在桃園，重點是土地在哪裡，不是銀行總行、債務人住所或先前法院裁判在哪裡。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=7",
    "sourceLabel": "強制執行法第7條"
  },
  "ex-credit-40-1-25": {
    "text": "制度把銀行業、證券業、期貨業等列入金融服務業，但同條將期貨交易所等市場基礎機構明文排除。期貨商與期貨交易所是不同角色，不能看到「期貨」二字就一概納入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380226&flno=3",
    "sourceLabel": "金融消費者保護法第3條"
  },
  "ex-credit-40-1-27": {
    "text": "侵占要先已持有他人財物，後來才意圖據為己有；偷竊則是原本沒持有，另行取走。題目所描述的侵占要件不能與從一開始以詐術取得財物的情形混同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=335",
    "sourceLabel": "中華民國刑法第335條"
  },
  "ex-credit-40-1-42": {
    "text": "若財產扣除順位在前的抵押債權及執行成本後，銀行幾乎收不到錢，就是執行無實益。這是依法評估可否轉銷的情形；不表示銀行可只因催收麻煩就直接轉銷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=11",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第11條"
  },
  "ex-credit-40-1-44": {
    "text": "答題時要先看是否有足額擔保，再看延滯情況。該題條件所對應的足額擔保部分屬第二類「應予注意」，不能僅因逾期便視為無擔保或直接放進應全額提列的等級。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=3",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第3條"
  },
  "ex-credit-40-1-49": {
    "text": "七日內通知解約的保障還有「未使用信用卡」這個條件。題幹問何種情形不符合，已用卡即欠缺此要件；單純已領卡或先前已核卡，不等於已經使用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=43",
    "sourceLabel": "信用卡業務機構管理辦法第43條"
  },
  "ex-credit-40-2-8": {
    "text": "利息請求的五年時效是就各期給付個別計算。借款本金通常適用十五年；不要因利息來自同一筆借款，就讓兩種請求權一起用相同期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=126",
    "sourceLabel": "民法第126條"
  },
  "ex-credit-40-2-12": {
    "text": "比率的問題是存貨在一段期間轉成銷售的效率，不是企業靠多少負債來融資。存貨周轉快可能減少資金占用，但光靠這個比率不能推知負債比率一定低。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-40-2-22": {
    "text": "短期週轉貸款補的是備料、賣貨與回收應收款之間的資金差。資本性支出則投在通常要多年回收的資產，不能當成同一個營運週期內會消化的支出。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-33": {
    "text": "現金流量表報告某一段時間現金與約當現金增加、減少的來源，並按營業、投資、籌資活動區分。它不是指定一個日期列出資產負債，也不是只計帳面盈虧。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表（2022版）"
  },
  "ex-credit-40-2-36": {
    "text": "看見「完工立即歸政府，接著再給民間營運」就先放 T 再放 O。若政府要到民間營運期滿才取得所有權，才是把 T 放到最後的 BOT。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-40-2-39": {
    "text": "買廠房設備是在取得能長期產生效益的資產，現金支出列投資活動。借錢來支付設備款時，借款入帳另外屬籌資活動，不能把兩筆現金流合併判斷。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表（2022版）"
  },
  "ex-credit-40-2-40": {
    "text": "淨營運資金看扣掉短期債務後，還剩多少短期資產可支應週轉，故用流動資產減流動負債。若將兩者相除，得的是流動比率，不是金額。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-40-2-68": {
    "text": "決定期間前須先辨認相對人是發票人，不是背書前手。以支票票據關係對發票人行使權利，自發票日起一年，不適用對前手追索的四個月。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條"
  },
  "ex-credit-40-2-72": {
    "text": "抵押物共有人與他人共有被設為擔保的財產，未清償時可能受執行影響，具有法律上的利害關係。對這類第三人提出的清償，債權人不能只以債務人反對便拒絕。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=311",
    "sourceLabel": "民法第311條"
  },
  "ex-credit-40-2-76": {
    "text": "已登記不動產可透過法院通知登記機關辦查封登記。若通知早於現場實施而送達，查封先從通知送達發生效力，不必等到現場揭示後才算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=76",
    "sourceLabel": "強制執行法第76條"
  },
  "ex-credit-41-1-2": {
    "text": "銀行法允許商業銀行就證券發行、買賣對相關證券商或證券金融公司融通。題目把「得」改成「不得」，直接顛倒法條；這不是說證券相關融通就完全沒有其他管理規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=73",
    "sourceLabel": "銀行法第73條"
  },
  "ex-credit-41-1-6": {
    "text": "依法種類是外國貨幣、外國票據和外國有價證券。不要把國內股票只因有外資持有就算外匯，也不要把外匯限縮成兌換現鈔。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006404",
    "sourceLabel": "管理外匯條例第2條"
  },
  "ex-credit-41-1-9": {
    "text": "時效中斷除了請求、承認或起訴，法律也讓某些程序有與起訴相同的效果，包含因和解而傳喚。題目考的是法定程序效果，不是雙方私下聊天便當成已起訴。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=129",
    "sourceLabel": "民法第129條"
  },
  "ex-credit-41-1-16": {
    "text": "背書日期空白時，法律推定背書在票據到期前作成，不是到期日後。是否屬於到期日後的背書，會影響適用票據背書效果或一般債權讓與效果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=41",
    "sourceLabel": "票據法第41條"
  },
  "ex-credit-41-1-36": {
    "text": "這裡的分母是銀行本身淨值；同一自然人授信總額上限 3%，其中無擔保授信另受 1% 內限。兩個數字不是相加成可承作 4%。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049891",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法第2條"
  },
  "ex-credit-41-1-40": {
    "text": "法定登記事業符合實收資本額一億元以下，或經常僱用未滿二百人，可據此認定。金額標準與員工標準以「或」連接，選項若要求兩條件同時達成就過嚴。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0140003&flno=2",
    "sourceLabel": "中小企業認定標準第2條"
  },
  "ex-credit-41-1-41": {
    "text": "信用卡提列要從指定繳款期限看最低應付款延誤多久。超過六個月才落到全部墊款都提列的階段，不是延誤一個月就把所有刷卡欠款一次全提。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=32",
    "sourceLabel": "信用卡業務機構管理辦法第32條"
  },
  "ex-credit-41-1-42": {
    "text": "先抓這筆是無擔保部分，再用超過清償期六個月至十二個月的區間分級，答案是第四類。第五類不是凡無擔保就直接適用，仍須符合相應條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=3",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第3條"
  },
  "ex-credit-41-1-43": {
    "text": "題目要找提列比例錯的條目。第四類是收回困難，最低提列五成；第五類是收回無望，才是全額。評估所依的第3、4條與比率所依的第5條應分開讀。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=5",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第5條"
  },
  "ex-credit-41-1-45": {
    "text": "六個月是逾期放款應轉入催收款的法定通常期限，起點是清償期屆滿，不是「列報逾期後再過六個月」。也不要和認定逾期的三個月一般門檻混淆。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=8",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第8條"
  },
  "ex-credit-41-2-3": {
    "text": "兩個分數的分母不一樣：先要全體董事三分之二以上出席，再要出席董事四分之三以上同意。此外，仍須符合十足擔保及授信條件不能較優等要件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33",
    "sourceLabel": "銀行法第33條"
  },
  "ex-credit-41-2-7": {
    "text": "此處考信用卡循環信用的特別限制，年利率上限是 15%。民法一般約定利率或票據法另定的利息，不是拿來替代信用卡這個專門上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=47-1",
    "sourceLabel": "銀行法第47-1條"
  },
  "ex-credit-41-2-9": {
    "text": "把住宅建築和企業建築放款的總額合計，與放款時存款總餘額加金融債券發售額的合計數相比，通常上限是三成。不是對單戶房貸一律只貸三成。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=72-2",
    "sourceLabel": "銀行法第72-2條"
  },
  "ex-credit-41-2-12": {
    "text": "對同一非利害關係法人的一般授信總額上限是銀行淨值的 15%。題目用 120 億元作基礎，乘上 0.15 得 18 億元；不要把個人上限或無擔保內限套進來。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049891",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法第2條"
  },
  "ex-credit-41-2-21": {
    "text": "償還借入款減少公司先前向外取得的資金，所付本金列籌資活動現金流出。若付的是利息，需另依利息的現金流量列報政策處理，不能混在本金答案裡。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表（2022版）"
  },
  "ex-credit-41-2-25": {
    "text": "自動化設備屬多年使用的資產，改善成本的效益也需要時間回收。短期授信主要配合短期營運收支的時間差，不宜把買設備當短期週轉的正常用途。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-27": {
    "text": "匯票承兌要在票據正面以承兌的意思記載或依條文在正面簽名。背面簽名容易與背書混淆，不是此題要求的承兌作法。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=43",
    "sourceLabel": "票據法第43條"
  }
});

// Individually verified explanations, round 12: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-law-38": {
    "text": "兼營銀行進入清算時，銀行自己的資產負債要清理，但受託的資金及財產仍須依信託契約約定處理。不能把信託財產當成銀行自有財產，也不是由監察人單方面決定分配方式。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=69",
    "sourceLabel": "銀行法第69條"
  },
  "ex-trust-58-law-39": {
    "text": "題目有先說法令或契約沒有另定；在這個前提下，題目所考的規則要求至少每季編製對帳單。逐筆交易報告與按季給的對帳單是兩份不同用途的文件，不要把交易發生頻率當成對帳單頻率。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000076526",
    "sourceLabel": "銀行局：信託業對帳單規則修正條文對照表"
  },
  "ex-trust-58-law-41": {
    "text": "自行擔任受託人的信託業另以受益權作擔保時，須約定它的管理處分權限、不得從信託財產收取本息，以及未清償時不得逕自提前終止信託。這些是管控衝突的條件，不等於一概不得實行質權，所以只選 A、B、C。",
    "source": "https://acc.trust.org.tw/disciplinefiles/10800005260005.pdf#page=11",
    "sourceLabel": "信託公會《信託業應負之義務及相關行為規範》"
  },
  "ex-trust-58-practice-11": {
    "text": "外國基金可以透過新臺幣或合規的外幣信託安排投資，並非只收新臺幣。央行的規則把兩種安排的收受、返還幣別分開，所以不能將新臺幣信託的限制擴張到所有基金案。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "中央銀行《銀行業辦理外匯業務作業規範》第9、10點"
  },
  "ex-trust-58-practice-14": {
    "text": "央行所列對象包含符合身分及相關條件的大陸地區人民，不是凡屬大陸地區人民就不能當委託人。境內及境外、外幣及新臺幣的信託資格，仍須依各自規範辨別。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "中央銀行《銀行業辦理外匯業務作業規範》第9、10點"
  },
  "ex-trust-58-practice-21": {
    "text": "一般新臺幣信託投資外幣證券的委託人，包含本國自然人與法人、具規定居留身分的外國人等。不具相關資格的境外外國自然人不能單靠外國身分直接適用；這也不同於外幣或 OBU 業務。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "中央銀行《銀行業辦理外匯業務作業規範》第9、10點"
  },
  "ex-trust-58-practice-24": {
    "text": "員工持股信託常以薪資等定期提撥，用固定金額累積服務公司的股票，再把各員工權益分別記錄。獎金可以依法依約納入，卻不是制度以每年年終獎金為提撥原則。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-58-practice-26": {
    "text": "受託銀行以名義股東身分出席及行使表決權，依約按照持股會代表人的書面指示辦理。代表人負責傳達指示，不是股東名簿上的持有人，不能把指示投票和實際投票混在一起。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310027&flno=20-1",
    "sourceLabel": "信託業法第20-1條"
  },
  "ex-trust-58-practice-30": {
    "text": "離職、死亡或持股會解散，可能依約觸發終止或結算；股價短期大跌是投資的市場風險，不當然使持股信託提早終了。要先看參加資格和契約事由，而不是看股價跌了多少。",
    "source": "https://www.trust.org.tw/upload/113102300001.pdf#page=29",
    "sourceLabel": "信託公會：員工持股信託說明"
  },
  "ex-trust-58-practice-49": {
    "text": "甲銀行持有投信乙百分之十五，已達保管機構利益衝突規定的持股門檻。要兼任乙基金的保管機構，須先獲金管會核准；不是證交所或證券市場發展基金會可替代核准。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-58-practice-61": {
    "text": "基金帳戶餘額不足時，保管銀行既不能先墊款，也不能把還在交換、未實際收到的票據當作可交割資金。維持交割流程不代表可讓保管機構替基金提供融資。",
    "source": "https://www.trust.org.tw/disciplinefiles/112035985001.pdf#page=3",
    "sourceLabel": "信託公會《基金保管機構辦理基金資產交割作業準則》"
  },
  "ex-trust-58-practice-74": {
    "text": "集合管理帳戶的淨值標準應由信託業同業公會擬訂、報主管機關核定。錯項把信託公會寫成銀行公會，又把主管機關換成財政部；此處不是在問各帳戶是否須分開記帳。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310034&flno=22",
    "sourceLabel": "信託資金集合管理運用管理辦法第22條"
  },
  "ex-trust-59-law-30": {
    "text": "受益人是享有信託財產運用收益的人，市場漲跌原則上也反映在他可取得的利益。受託人因違法或未盡責可能另負賠償，但不能因此把正常投資損益全部轉由受託人承擔。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-59-practice-12": {
    "text": "對非專業投資人提供外國證券推介服務，應事先徵取同意，不能把同意書藏在其他約據裡，所以 A、D 正確。收取推介費或故意運用未公開消息不是題目所問的許可條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380204&flno=21",
    "sourceLabel": "信託業營運範圍及風險揭露等管理辦法第21條"
  },
  "ex-trust-59-practice-35": {
    "text": "經理人把股票交付信託但保留投資決定權，後續有股權異動，仍由委託人依內部人規則申報。銀行以受託人名義持有，不等於把委託人的內部人申報責任轉交給銀行。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029181/ch04/type2/gov36/num6/Eg.pdf#page=1",
    "sourceLabel": "金管會112年金管證交字第1120383907號令"
  },
  "ex-trust-59-practice-57": {
    "text": "不是銀行擔任投信董事就更有資格保管基金，反而有利益衝突，原則上不得兼任，除非獲主管機關核准。保管機構的業別及信評條件是另一道資格審查。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400082",
    "sourceLabel": "證券投資信託基金管理辦法"
  },
  "ex-trust-59-practice-60": {
    "text": "票據在交換完成前，不代表基金的可用餘額已經增加；存款不足時不得用來抵交割款。保管機構也不能直接替基金墊款，不能為了趕交割就跳過這些限制。",
    "source": "https://www.trust.org.tw/disciplinefiles/112035985001.pdf#page=3",
    "sourceLabel": "信託公會《基金保管機構辦理基金資產交割作業準則》"
  },
  "ex-trust-59-practice-69": {
    "text": "題目指定標準普爾的「長期」債務信用評等，要求 BBB- 或以上。A-2、A-3 是短期等級的標示；BBB 比 BBB- 高，但並不是條文問的最低門檻。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE065801",
    "sourceLabel": "金管會《證券投資信託基金保管機構信用評等標準》"
  },
  "ex-trust-59-practice-78": {
    "text": "一般銷售機構以自己名義代客申購境外基金，須透過證券集中保管事業指定的銀行專戶辦理收付。題目已排除特定金錢信託的例外，不能改選總代理人自行指定的帳戶。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=34",
    "sourceLabel": "境外基金管理辦法第34條"
  },
  "ex-trust-60-law-4": {
    "text": "一般民事信託中的契約信託，原則不因未採書面就當然無效；不要把營業信託須以書面訂約的特別規定推到全部。遺囑信託仍須遵守遺囑形式，不能因此推成任何民事信託都無形式要求。",
    "source": "https://service.tabf.org.tw/FBS/Doc/Preview/20240807151137587.pdf#page=7",
    "sourceLabel": "台灣金融研訓院《信託法規與稅制》"
  },
  "ex-trust-60-law-28": {
    "text": "規定從信託公司「開始營業」算滿一年，才可申請設立分公司。不是從公司籌備或拿到設立許可起算；題目所引舊條文稱財政部，作答重點是開始營業已滿一年。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0310032&flno=2",
    "sourceLabel": "信託公司增設遷移或裁撤國內分公司管理辦法第2條"
  },
  "ex-trust-60-practice-10": {
    "text": "總代理人須在廣告、說明會或促銷發生後十日內向投信投顧公會申報。發現廣告違規時，公會依規定再彙報金管會；題目問總代理人的申報對象，不是公會最後函報的機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400122&flno=51",
    "sourceLabel": "境外基金管理辦法第51條"
  },
  "ex-trust-60-practice-33": {
    "text": "董事交付股票信託後仍保留投資決定權，後續股權異動仍由內部人依法申報，不能一概由受託人代報。名義所有權已變更與內部人資訊揭露義務不消失，是兩個層次。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029181/ch04/type2/gov36/num6/Eg.pdf#page=1",
    "sourceLabel": "金管會112年金管證交字第1120383907號令"
  },
  "ex-trust-60-practice-61": {
    "text": "採委任關係而不是把股票設成信託時，股票仍是委任人的，出席股東會及行使表決權的權利原則由委任人行使。保管機構只因代為保管或辦交割，不會成為名義股東。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400084&flno=26",
    "sourceLabel": "投信及投顧經營全權委託投資業務管理辦法第26條"
  },
  "ex-trust-60-practice-65": {
    "text": "三方權義協定的三方，是委任投資的客戶、管理投資的投信或投顧，以及保管款券的機構。證交所或櫃買中心提供市場及規範，不是這份當事人協定的一方。",
    "source": "https://www.twsa.org.tw/B01/doc/%E8%AD%89%E5%88%B8%E5%95%86%EF%A5%AB%E8%88%87%E5%85%A8%E6%AC%8A%E5%A7%94%E8%A8%97%E5%B8%82%E5%A0%B4.pdf#page=23",
    "sourceLabel": "證券商同業公會：全權委託架構及三方權義協定"
  },
  "ex-trust-60-practice-69": {
    "text": "境外外國機構持有同一公開發行公司股份未達三十萬股，規定允許不指派人員出席股東會。達門檻後也不等於一律得親自到場；書面或電子表決須另按相應程序辨別。",
    "source": "https://acc.trust.org.tw/disciplinefiles/1001-00000820021.pdf#page=2",
    "sourceLabel": "信託公會：外資股東權利及保管作業規範"
  },
  "ex-trust-61-law-31": {
    "text": "銀行兼營信託，專責部門的營業和會計須獨立；不能把信託收付全部混入銀行自己的帳。另有關企業設置專責部門及分支業務範圍的要求，與財產和帳務應分開是同一方向的控管。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=28",
    "sourceLabel": "銀行法第28條"
  },
  "ex-trust-61-law-48": {
    "text": "題目問誰負納稅義務，不是問什麼是計稅的財產或收入。納稅義務由法律指定的自然人或法人承擔，例如一般信託所得由受益人報稅；不是信託財產本身像一個人一樣申報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340003&flno=3-4",
    "sourceLabel": "所得稅法第3-4條"
  },
  "ex-trust-61-practice-5": {
    "text": "在國內分行辦理新臺幣特定信託投資外幣證券，並不只開放本國自然人；符合條件的法人或其他資格者也是法規列出的對象。新臺幣與外幣信託在收受及還款幣別上另有區分。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "中央銀行《銀行業辦理外匯業務作業規範》第9、10點"
  },
  "ex-trust-61-practice-33": {
    "text": "向發行公司申報持股變動時，如果內部人仍保留運用決定權，不能只報自有持股減少，還要申報保留運用決定權的交付信託股數。證明把決定權一併交給受託人時，才是只報減少的另一種情形。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg029181/ch04/type2/gov36/num6/Eg.pdf#page=1",
    "sourceLabel": "金管會112年金管證交字第1120383907號令"
  },
  "ex-trust-61-practice-58": {
    "text": "保管機構依規定負責基金款券、收益分配及相關文件作業，但不能在基金存款不足時先提供墊款。它是基金的保管人，不是因交割需要就可替基金放款的人。",
    "source": "https://www.trust.org.tw/disciplinefiles/112035985001.pdf#page=3",
    "sourceLabel": "信託公會《基金保管機構辦理基金資產交割作業準則》"
  },
  "ex-trust-61-practice-59": {
    "text": "境外外國機構投資人持有同一公開發行公司未達三十萬股時，可依規則不指派人員出席股東會。這個門檻是「未達」三十萬股，不能擴大為未達四、五十萬股。",
    "source": "https://acc.trust.org.tw/disciplinefiles/1001-00000820021.pdf#page=2",
    "sourceLabel": "信託公會：外資股東權利及保管作業規範"
  },
  "ex-trust-61-practice-66": {
    "text": "基金存款不足時，保管機構不得先墊款，也不能拿尚待交換的票據當作可用款。避免違約交割不構成墊款的例外，保管機構應按作業準則處理。",
    "source": "https://www.trust.org.tw/disciplinefiles/112035985001.pdf#page=3",
    "sourceLabel": "信託公會《基金保管機構辦理基金資產交割作業準則》"
  },
  "ex-trust-61-practice-68": {
    "text": "委任人出資，保管銀行收管款券，投信或投顧為受任人、負責投資決策。三方就是這三個實際當事人；券商公會、集保及投信投顧公會皆不是協定中的投資受任人。",
    "source": "https://www.twsa.org.tw/B01/doc/%E8%AD%89%E5%88%B8%E5%95%86%EF%A5%AB%E8%88%87%E5%85%A8%E6%AC%8A%E5%A7%94%E8%A8%97%E5%B8%82%E5%A0%B4.pdf#page=23",
    "sourceLabel": "證券商同業公會：全權委託架構及三方權義協定"
  },
  "ex-trust-61-practice-78": {
    "text": "用受益權設定質權，須在契約約定管理權限等，不能拿信託財產替貸款還本息，也不能因行使質權任意終止保障。消費者禮券款項是為保障履約交付信託，不得再拿其受益權辦此種質權設定。",
    "source": "https://acc.trust.org.tw/disciplinefiles/10800005260005.pdf#page=11",
    "sourceLabel": "信託公會《信託業應負之義務及相關行為規範》"
  },
  "ex-trust-62-practice-18": {
    "text": "銀行不能用對一般存款客戶寄送某一特定商品介紹的方式，就把未符合規定的招攬當作單純信託業務宣傳。又不能把信託本金一概當成存款，或省略來自交易對手的費用揭露。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380204",
    "sourceLabel": "信託業營運範圍及風險揭露等管理辦法：對特定投資標的之招攬限制"
  },
  "ex-trust-62-practice-41": {
    "text": "不動產信託仍要遵守土地類型、權利人資格及登記限制，例如私法人原則不得承受耕地，不能利用信託規避。都市更新與合規的開發信託可以辦，不等於任何土地都可受託。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0020024&flno=5",
    "sourceLabel": "信託法第5條：避免以信託規避受讓限制"
  },
  "ex-trust-62-practice-57": {
    "text": "這題是標準普爾的長期債務信用評等，保管機構最低為 BBB-。BBB 或 BBB+ 都比這個標準高，但問最低門檻不應選較嚴格的數字。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL002339",
    "sourceLabel": "金管會：全權委託投資保管機構所需信用評等令"
  },
  "ex-trust-62-practice-58": {
    "text": "存款不足時，保管機構不能墊款，也不能把待交換票據抵用。選項同意不墊款，卻在後半句說可用未交換票據，仍然違反交割準則。",
    "source": "https://www.trust.org.tw/disciplinefiles/112035985001.pdf#page=3",
    "sourceLabel": "信託公會《基金保管機構辦理基金資產交割作業準則》"
  },
  "ex-trust-62-practice-66": {
    "text": "基金保管機構負責款券保管、收益及款項收付等業務。對基金所持股票行使股東權利，不是保管機構因保管身分就一般性享有的職務；應區分基金管理與資產保管。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400121&flno=5",
    "sourceLabel": "證券投資信託及顧問法第5條"
  }
});

// Individually verified explanations, round 12: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-17": {
    "text": "委外計畫書是交代外包做什麼、選誰及如何控管等事項的文件。指定內部專責單位是機構自身的委外管理義務，不在歷史注意事項列出的計畫書必要內容。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL005844&media=print",
    "sourceLabel": "《金融機構作業委託他人處理應注意事項》（95年廢止）"
  },
  "ex-control-45-1-40": {
    "text": "每日監看與錄影保存是兩種不同要求。財政部函要求指定人員每天觀看並作紀錄，以提早發現異常；不是只等客戶申訴才事後查看。",
    "source": "https://law.afna.gov.tw/view.php?id=899",
    "sourceLabel": "財政部自動櫃員機安全及錄影管理函（農業金融署存檔）"
  },
  "ex-control-45-2-14": {
    "text": "銀行代為收取的是委託人的票款。票據遺失，先處理止付、同時通知委託人，好讓其保障票據權利；不是只通知同行或等票款到期。央行規範另規定止付通知怎麼送達付款行庫及票交所。",
    "source": "https://www.cbc.gov.tw/tw/public/Attachment/8971695071.pdf#page=2",
    "sourceLabel": "央行《票據掛失止付處理規範》第3條"
  },
  "ex-control-45-2-16": {
    "text": "原《支票存款戶處理辦法》明訂公司、行號申開支票存款須實地查證。原題針對可簽發支票的帳戶，不是把通用的開戶證件核對一概等同實地訪查。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380031",
    "sourceLabel": "《支票存款戶處理辦法》第5條（歷史法規）"
  },
  "ex-control-45-2-17": {
    "text": "印鑑還在而換印，確可用舊印鑑核對；如果原印鑑已遺失，必須改採本人身分驗證、掛失及留存新印鑑。原留印鑑既已無法提出，不能當作必備文件。",
    "source": "https://www.post.gov.tw/post/internet/B_saving/index.jsp?ID=3010507",
    "sourceLabel": "中華郵政「印鑑掛失更換」公開作業例"
  },
  "ex-control-45-2-25": {
    "text": "倉單指向倉庫內實物，押品價值不能只看單據。貨物已辦信託占有登記，涉及先成立的權利，銀行不能視為未受限制可再由它自由處分的押品。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380024",
    "sourceLabel": "《動產擔保交易法》登記與信託占有規定"
  },
  "ex-control-45-2-27": {
    "text": "需設質的押品要先完成權利設定，才足以在放款時保障銀行。先撥款再設質會留下仍無擔保的空窗；一般不能只憑客戶口頭承諾就當成已徵妥。",
    "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/403/relfile/73804/204799/432bf305-c4e3-4271-87a3-9607165f78fe.pdf#page=329",
    "sourceLabel": "銀行公會《會員授信準則》（高市政府存檔）"
  },
  "ex-control-45-2-32": {
    "text": "錯在公布機關。動產擔保標的物在主管機關依法訂定的品類表有規範，不是由銀行公會自己公布；銀行另外訂貸款審查標準是另一回事。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAW02.aspx?lsid=FL006444",
    "sourceLabel": "銀行局《動產擔保交易標的物品類表》"
  },
  "ex-control-45-2-58": {
    "text": "題目取證券商對全體客戶融資的通常上限，以證券商淨值的250%計，不是單一客戶的借款比率。資本適足比率連續達標可另適用較高上限，不能混成一般規則。",
    "source": "https://law.fsc.gov.tw/EngLawContent.aspx?id=1377&lan=C",
    "sourceLabel": "金管會《證券商辦理有價證券買賣融資融券管理辦法》歷史條文"
  },
  "ex-control-45-2-63": {
    "text": "假掛失是卡並非真的遭冒用，卻謊報遺失來逃避付款；與真正的遺失冒用不同。契約對掛失前二十四小時內真正被冒用設有自負額保障，並不保護共謀或虛報。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=1&lsid=FL055325",
    "sourceLabel": "金管會《信用卡定型化契約應記載及不得記載事項》"
  },
  "ex-control-45-2-66": {
    "text": "稽核要查營業單位有沒有按銀行政策辦理徵信、授權及風險控管，並檢查紀錄能否證明有做。銷售額是經營成果，不能代替這種查核。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-45-2-70": {
    "text": "催收人員可擬還款條件，但聲明書或切結書牽涉債務承認、約定效力或後續求償，應由法務把關。不等於簽完切結書就取得可以直接執行的名義。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=B0000001",
    "sourceLabel": "《民法》第129條（債務承認的法律效果；題庫作業分工）"
  },
  "ex-control-46-1-44": {
    "text": "警示帳戶停止一般交易，不等於原託收票據一律不能抽回。金管會專函釐清未到期抽票、領回退票與票款入帳是不同處理，不能把停用帳戶直接推成禁止抽票。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000992",
    "sourceLabel": "102年7月1日金管銀法字第10200072420號函"
  },
  "ex-control-46-2-10": {
    "text": "出納負責收付與保管現金等有價物；傳票是證明帳務處理的紀錄，由會計體系保管。讓保管現金的人不能獨自控制所有帳據，才有交叉核對的可能。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "《信用合作社統一會計制度》第133條（出納工作範圍對照）"
  },
  "ex-control-46-2-11": {
    "text": "外埠票據交另一家銀行代收後，何時提示、是否退票等進度應向受託行查。委託客戶是權利人，不是替銀行處理外地提示的人。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "《信用合作社統一會計制度》第127條（外埠委託代收）"
  },
  "ex-control-46-2-21": {
    "text": "拒絕往來後，原支票存款的委任關係已終止，沒有仍有效的付款委託再等客戶撤回。央行舊函因而說明銀行不受理這類撤銷申請。",
    "source": "https://law.afna.gov.tw/view.php?id=1226",
    "sourceLabel": "央行舊函：拒絕往來前簽發票據的付款委託（農業金融署存檔）"
  },
  "ex-control-46-2-60": {
    "text": "證券自營是以公司資金承擔交易風險。交易員看行情可以協助判斷，但不能靠個人臨場判斷取代公司既定的授權、部位限制和交易紀錄。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL007530&media=print",
    "sourceLabel": "金管會《證券商管理規則》"
  },
  "ex-control-47-2-9": {
    "text": "票據遺失在銀行遞送途中，銀行不能只把處理責任退回給委託人。要及時循止付流程避免被冒領，並通知委託人配合保全票據權利。",
    "source": "https://www.cbc.gov.tw/tw/public/Attachment/8971695071.pdf#page=2",
    "sourceLabel": "央行《票據掛失止付處理規範》第3條"
  },
  "ex-control-47-2-27": {
    "text": "銀行公會準則禁止企業把「自己發行」的股票拿來擔保自己的借款，但不能只因股票由關係企業發行就一律拒收。後者仍須看關係人授信規範、押品價值與集中風險。",
    "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/403/relfile/73804/204799/432bf305-c4e3-4271-87a3-9607165f78fe.pdf#page=329",
    "sourceLabel": "銀行公會《會員授信準則》股票質押（高市政府存檔）"
  },
  "ex-control-47-2-50": {
    "text": "題目限定兩年後退休、資金要用於生活，因此在題列投資選項中，考點是優先選相對穩健的資產，而非追求最高報酬。債券型基金仍會虧損，不能把這道題當成應將生活費全數投入的建議。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會《銀行辦理財富管理業務應注意事項》（歷史規定）第8及10點"
  },
  "ex-control-47-2-65": {
    "text": "查的是消費放款的申請、核貸、撥款或逾期，先看直接反映這些流程的明細。定期存款明細屬存款業務，不是用來檢查消費貸款制度有否執行的首選。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-47-2-73": {
    "text": "銷售可以說明流程及適用條件，不能在未徵信前承諾一定核貸。結果要看真實收入、負債及還款能力，不能把核貸當成促銷贈品。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380227",
    "sourceLabel": "金管會《金融服務業從事廣告業務招攬及營業促銷活動辦法》"
  },
  "ex-control-47-2-74": {
    "text": "「未達卡」是卡已發出，卻在合法申請人收到以前遭他人取得。判斷依據是尚未送達，而不是申請人填了假資料，也不是收卡後遺失。",
    "source": "https://www.cprc.moj.gov.tw/media/8146/4523165719.pdf?mediaDL=true#page=10",
    "sourceLabel": "法務部司法官學院《信用卡犯罪之類型及其防範對策》實務研究"
  },
  "ex-control-47-2-77": {
    "text": "結帳後產出報表是正常留下帳務軌跡的程序，本身不構成犯罪。重點在是否有未授權操作、資料偽造或截斷稽核紀錄。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202302101422020.pdf&filedisplay=%E9%87%91%E8%9E%8D%E6%A9%9F%E6%A7%8B%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E9%98%B2%E8%AD%B7%E5%9F%BA%E6%BA%96%E4%BF%AE%E6%AD%A3%E6%A1%881120201.pdf&flag=doc",
    "sourceLabel": "銀行公會《金融機構資通安全防護基準》"
  },
  "ex-control-48-1-13": {
    "text": "疑有盜錄先處理可能受害持卡人，依情形通報警察、相關交換或發卡機構；銀行公會不是這個緊急處置鏈的必要通報對象。銀行公會的公會職能不能代替警政或跨行處理。",
    "source": "https://law.afna.gov.tw/view.php?id=917",
    "sourceLabel": "財政部自動櫃員機側錄防範與通報函（農業金融署存檔）"
  },
  "ex-control-48-1-41": {
    "text": "預借現金從信用額度內管控，審核還款能力與信用負擔，不是清查持卡人在各銀行的存款總額。即使能在自動設備提款，也不是動用自己的存款。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380055",
    "sourceLabel": "金管會《信用卡業務機構管理辦法》信用額度與預借現金"
  },
  "ex-control-48-2-12": {
    "text": "待交換票據未收妥前不等於款項可用；待交換收訖，款項存入原提出票據的提示人帳戶，不是留在付款人帳戶或存給交換所。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第127、138及140條"
  },
  "ex-control-48-2-20": {
    "text": "正常換印和遺失原印要分開。後者以掛失、核對本人及留存新印鑑處理，不能要求申請書一律蓋根本找不到的舊印鑑。",
    "source": "https://www.post.gov.tw/post/internet/B_saving/index.jsp?ID=3010507",
    "sourceLabel": "中華郵政「印鑑掛失更換」公開作業例"
  },
  "ex-control-48-2-21": {
    "text": "題目排除了拒絕往來，且帳戶已終止契約並結清。按退票理由分類應列「存款不足及終止契約結清戶」，不是可付款時單純餘額不足，也不是拒絕往來。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAllPrint?LawID=LA03D004008",
    "sourceLabel": "央行《票據交換及銀行間劃撥結算業務管理辦法》歷史退票分類"
  },
  "ex-control-48-2-29": {
    "text": "股票市價會變動，原來足夠覆蓋的貸款可能因跌價而不足；因此授信存續期間要重算押品放款值，必要時要求補強擔保。這不是只在借款時看一次成交金額。",
    "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/403/relfile/73804/204799/432bf305-c4e3-4271-87a3-9607165f78fe.pdf#page=329",
    "sourceLabel": "銀行公會《會員授信準則》股票質押（高市政府存檔）"
  },
  "ex-control-48-2-44": {
    "text": "有價證券現貨市場交易的是股票、債券等證券本身；期貨市場交易的是日後履約的合約。即使合約標的是股票或股價指數，也不等於買到股票現貨。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400100",
    "sourceLabel": "《期貨交易法》第3條"
  },
  "ex-control-48-2-58": {
    "text": "舊規範中，一千五百萬元是特定方案下，客戶在該行的存款及投資往來總資產門檻，不是自填的財力聲明門檻；那個方案另要求單筆交易逾三百萬元及總資產超過三千萬元的聲明。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006459",
    "sourceLabel": "《銀行辦理衍生性金融商品業務應注意事項》歷史第3點"
  },
  "ex-control-48-2-70": {
    "text": "各人分用自己的帳號與密碼，可追查每筆查詢或異動是誰做的。共用帳號反而讓稽核無法分辨操作者；因此各人有自己的識別資料不是缺失。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202302101422020.pdf&filedisplay=%E9%87%91%E8%9E%8D%E6%A9%9F%E6%A7%8B%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E9%98%B2%E8%AD%B7%E5%9F%BA%E6%BA%96%E4%BF%AE%E6%AD%A3%E6%A1%881120201.pdf&flag=doc",
    "sourceLabel": "銀行公會《金融機構資通安全防護基準》"
  },
  "ex-control-48-2-72": {
    "text": "消費授信產品計畫要先設計授信對象、風險標準、授權、貸後監督等。出納收付是銀行一般營運的執行程序，並非這份產品設計文件要決定的內容。",
    "source": "https://www.fsc.gov.tw/fckdowndoc?file=%2F100%E5%B9%B4%E6%9C%AC%E5%9C%8B%E9%8A%80%E8%A1%8C%E7%BC%BA%E5%A4%B1.pdf&flag=doc#page=18",
    "sourceLabel": "金管會檢查局《100年本國銀行主要檢查缺失》"
  },
  "ex-control-48-2-73": {
    "text": "消費金融績效看產品承作、收益和風險表現；員工自己的投資屬個人行為或利益衝突管理，不反映銀行這條業務線的經營成果。",
    "source": "https://www.fsc.gov.tw/fckdowndoc?file=%2F100%E5%B9%B4%E6%9C%AC%E5%9C%8B%E9%8A%80%E8%A1%8C%E7%BC%BA%E5%A4%B1.pdf&flag=doc#page=18",
    "sourceLabel": "金管會檢查局《100年本國銀行主要檢查缺失》"
  },
  "ex-control-49-1-13": {
    "text": "本行客戶的卡若可能遭盜錄，先停卡避免繼續使用，再通知客戶換卡。跨行卡則要通知發卡機構處理，不能在還未控管時只讓客戶自己留意。",
    "source": "https://law.afna.gov.tw/view.php?id=917",
    "sourceLabel": "財政部自動櫃員機側錄防範與通報函（農業金融署存檔）"
  },
  "ex-control-49-2-14": {
    "text": "銀行在代收期間遺失票據，除了儘速通知付款銀行止付，應同時通知票據交來代收的委託人。通知付款行不是替代通知委託人的作法。",
    "source": "https://www.cbc.gov.tw/tw/public/Attachment/8971695071.pdf#page=2",
    "sourceLabel": "央行《票據掛失止付處理規範》第3條"
  },
  "ex-control-49-2-17": {
    "text": "綜合存款把活期、定期兩種存款以及用定期存款作擔保的借款整合在一本存摺。貼現是未到期票據先換取現金，不是定存質借。",
    "source": "https://law.afna.gov.tw/view.php?id=1076",
    "sourceLabel": "財政部支票及綜合存款相關問題釋義（農業金融署存檔）"
  },
  "ex-control-49-2-56": {
    "text": "題列資金是即將退休後的生活費，先比較波動與資金需求，不能只挑可能漲最多的商品。此題以債券型基金作相對保守的選項，不代表它保本，或應把緊急預備金全部投入。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會《銀行辦理財富管理業務應注意事項》（歷史規定）第8及10點"
  },
  "ex-control-49-2-72": {
    "text": "催收擬稿與法律審核要分開。切結書用詞可能影響是否構成債務承認或可如何求償，所以本題選法務人員，不是只看催收主管有沒有核可。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=B0000001",
    "sourceLabel": "《民法》第129條（債務承認的法律效果；題庫作業分工）"
  },
  "ex-control-49-2-73": {
    "text": "外銷貸款到期明細主要是企業外銷融資的資料，不直接反映個人消費授信的核貸或逾期。先找與消金產品及延滯管理直接對得上的報表。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史修正對照"
  },
  "ex-control-49-2-76": {
    "text": "電腦化後，交易證據主要轉為電子紀錄及系統報表，不再只沿著紙本傳票找。稽核要能從操作紀錄和帳務異動追溯交易，而不是假設電腦處理後不必查。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202302101422020.pdf&filedisplay=%E9%87%91%E8%9E%8D%E6%A9%9F%E6%A7%8B%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E9%98%B2%E8%AD%B7%E5%9F%BA%E6%BA%96%E4%BF%AE%E6%AD%A3%E6%A1%881120201.pdf&flag=doc",
    "sourceLabel": "銀行公會《金融機構資通安全防護基準》"
  },
  "ex-control-45-2-71": {
    "text": "按金管會94年函，這類已核發的卡或信用貸款至少每半年定期重新審視風險。這是貸後例行覆審，不是每半年重辦一次貸款；政策性就學貸款另有特定例外。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE057282&media=print",
    "sourceLabel": "金管會函示消費性貸款覆審及就學貸款例外"
  },
  "ex-control-47-1-24": {
    "text": "金額欄與其他欄位不能一概用簽章修正。央行當時規定金額不能直接在原申報書塗改；其他欄位的更改才按規定請申報義務人簽章，所以選項把兩種情況合併就錯了。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderBasisShowAll/146?LawIDBasis=LA04B002009&soid=7595",
    "sourceLabel": "央行《銀行業輔導客戶申報外匯收支或交易應注意事項》歷史「申報書填報之更改」"
  },
  "ex-control-49-2-38": {
    "text": "D/A 是承兌交單。進口商先作承兌，表示承諾到期付款，承兌後可取得單據；不是像即期付款交單一樣須先立即付錢才領單。",
    "source": "https://www.cbc.gov.tw/tw/cp-1085-30906-37245-1.html",
    "sourceLabel": "央行外匯詞彙「託收」：承兌交單／付款交單"
  },
  "ex-control-45-1-33": {
    "text": "分行據點分散只降低單一地點停擺的影響，若關鍵系統或資料全部在同一處，其他據點仍不能辦公。營運持續的重點是關鍵電腦系統與資料可以切換、恢復。",
    "source": "https://www.fsc.gov.tw/websitedowndoc?file=chfsc%2F202212291809180.pdf&filedisplay=%E9%87%91%E8%9E%8D%E8%B3%87%E5%AE%89%E8%A1%8C%E5%8B%95%E6%96%B9%E6%A1%882.0_1227.pdf#page=36",
    "sourceLabel": "金管會《金融資安行動方案2.0》金融營運持續（原則對照）"
  },
  "ex-control-45-2-60": {
    "text": "大量小額授信需要快速且一致地比對申請條件。信用評分可按可查證的信用紀錄及負債等資料輔助初步判斷，不是讓業務員靠直覺決定，也不會取代最後的徵授信。",
    "source": "https://member.jcic.org.tw/main_ch/docDetail.aspx?docid=631&pid=1557&uid=1557",
    "sourceLabel": "金融聯徵中心「個人信用評分應用」"
  },
  "ex-control-47-1-22": {
    "text": "信用卡促銷雖然由銀行辦理，「給贈品或抽獎的金額會不會構成不當利誘」是公平競爭問題，應依公平交易委員會規範。不是金管會或央行自行決定所有產業的促銷尺度。",
    "source": "https://www.ftc.gov.tw/internet/main/doc/docDetail.aspx?docid=14017&uid=1356",
    "sourceLabel": "公平交易委員會「事業提供贈品贈獎額度」"
  },
  "ex-control-45-2-10": {
    "text": "到期的本金或息票代表未收的款項，不是存單續存。應兌領入帳並調整保管紀錄；財政部的委託保管實務是相同原則的公開例子。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009990",
    "sourceLabel": "財政部《國有公用財產管理手冊》第30點（公開委託保管實務例）"
  },
  "ex-control-49-2-44": {
    "text": "銀行保管自行買入的證券，不會因此停止收取到期利息。息票到期應兌領並入帳，否則會造成款項未收和帳目不一致；財政部的代保管規範可作同原則對照。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009990",
    "sourceLabel": "財政部《國有公用財產管理手冊》第30點（公開委託保管實務例）"
  },
  "ex-control-46-1-41": {
    "text": "五項都在題目採用的指定代收範圍：瓦斯、電信、有線電視、大樓管理費和符合規定的外勞仲介費。這是商店受託代收的例外，不表示所有櫃檯代收項目、所有店家都必須接受刷卡。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL002717&media=print",
    "sourceLabel": "金管會《信用卡特約商店受託代收款項接受信用卡簽帳交易之規定》"
  },
  "ex-control-45-2-11": {
    "text": "未兌現的票據是替客戶代收，不是銀行已收到的現金。盤點實物應先跟逐筆明細比對，再和應收代收款及其對應的受託代收款總帳核對。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第127、138及140條"
  },
  "ex-control-45-2-9": {
    "text": "加蓋交換用雙線戳記是收票之後、向外提出交換之前的流程；題目問的是從交換所提回的應付票據，應作付訖註記並移交相關部門，不是重新加印提出交換戳記。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第127、138及140條"
  }
});

// Individually verified explanations, round 12: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-3": {
    "text": "金控法第 4 條所稱金融機構，列銀行、保險公司與特定證券商等；證券投資信託與顧問公司不因此成為這裡列舉的金融機構。能否被金控投資則要看其他條文。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380112",
    "sourceLabel": "金融控股公司法"
  },
  "ex-credit-42-1-4": {
    "text": "概括承受或概括讓與涉及整體營業與權利義務移轉，不只是逐筆債權讓與。金融機構合併法明定相應規則準用於這類交易；不是凡交易名義叫「買資產」就不適用。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380098",
    "sourceLabel": "金融機構合併法"
  },
  "ex-credit-42-1-10": {
    "text": "公司已經設立不代表所有內部事項都能對外主張。依法應登記卻未登記，或變更後未辦變更登記，公司不得用該事項對抗第三人。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法"
  },
  "ex-credit-42-1-11": {
    "text": "股東以自己名義聲請重整的資格是連續持股六個月以上，且持有已發行股份總數 10% 以上。選項的 10% 沒錯，錯的是把持續時間縮成三個月。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法"
  },
  "ex-credit-42-1-21": {
    "text": "同一產銷階段的競爭者達成合意，限制價格、交易對象或其他事業活動，並足以影響市場供需功能，是聯合行為。形式可以不是書面；但僅同時漲價仍要檢查有沒有合意。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002",
    "sourceLabel": "公平交易法第 14、15 條"
  },
  "ex-credit-42-1-22": {
    "text": "消保法這裡所稱定型化契約，是用企業經營者為不特定多數消費者預先擬的條款訂立契約；與某一位消費者單獨協商的條件不是這種預擬條款。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170001",
    "sourceLabel": "消費者保護法第 2 條"
  },
  "ex-credit-42-1-23": {
    "text": "先向金融服務業申訴；若不接受回覆，自收到回覆之日起 60 日內申請評議。若業者在法定 30 日期限內不處理，則從該期限屆滿日起算 60 日。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226",
    "sourceLabel": "金融消費者保護法"
  },
  "ex-credit-42-1-24": {
    "text": "輸入、儲存、編輯或為建置資料檔而作的作業屬處理；把已蒐集資料給子公司做行銷，是為特定目的去使用資料，題目按「利用」判別。是否可利用仍是另一項合法性問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021",
    "sourceLabel": "個人資料保護法"
  },
  "ex-credit-42-1-27": {
    "text": "核定後原報告應保留可稽核的原貌，除筆誤或繕校錯誤外不得直接修改。發現事後的新事證可以另外補充說明，不是在原報告上改成彷彿核定當時就已知道。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-42-1-28": {
    "text": "題示申貸日是 5 月 15 日；在會計年度結束後五個月內尚未能提交上一年度查核報告的規定情形，可先用暫結或決算報表及聲明書分析，並依規定限期補送會計師查核報告。不是永久免交。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf#page=6",
    "sourceLabel": "銀行公會會員徵信準則（106 年版）"
  },
  "ex-credit-42-1-29": {
    "text": "兩種門檻下的短期徵信仍看產銷、損益概況、企業沿革、企業與負責人的信譽、往來及保證人信用；不必把普通短期清單的「財務狀況、產業概況」原樣搬進簡化表。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-42-1-30": {
    "text": "授信戶自填收入與綜所稅申報內容不一致時，以申報書作為認定收入的參考，不是自動選收入較高的一邊。償債能力還要看支出、負債及可驗證的其他收入。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-42-1-31": {
    "text": "免逐一揭露的門檻要分兩個比率算：從屬公司的總資產比上控制公司總資產，營收比上控制公司營收；兩項均未達 10% 才符合，不是只看其中一項或將兩個比率平均。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400052",
    "sourceLabel": "關係企業合併財務報表編製準則第 14 條"
  },
  "ex-credit-42-1-34": {
    "text": "經常僱用員工數採勞保局受理的最近 12 個月平均月投保人數。不是只看申請當月，也不是把十二個月的人數直接加總當成員工數。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0140003",
    "sourceLabel": "經濟部｜中小企業認定標準"
  },
  "ex-credit-42-1-40": {
    "text": "免列報案件的前提是持續照協議還款。其後重又逾協議付款日三個月，銀行應回到逾期放款列報；起算看分期契約的清償日，不是首次取得免列報的日期。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-42-1-44": {
    "text": "指定銀行辦完出口外匯業務，須在下一個營業日把交易日報等資料送央行處理系統。國外同業可能委託信用狀通知或保兌，但不是日報的收受機關。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範（111 年版）"
  },
  "ex-credit-42-1-45": {
    "text": "進口款若用新臺幣結購外匯，銀行開立的是進口結匯證實書。只有未用新臺幣結購才用其他交易憑證，不要把兩者的適用條件寫反。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範（111 年版）"
  },
  "ex-credit-42-1-46": {
    "text": "第三地區登記並不能只看章程登記地判斷銀行性質。若由大陸地區人民、法人等實質控制，依本辦法列陸資銀行；它不是在大陸地區本地設立的「大陸地區商業銀行」。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=Q0040004",
    "sourceLabel": "臺灣地區與大陸地區金融業務往來及投資許可管理辦法"
  },
  "ex-credit-42-1-49": {
    "text": "特約商店非有正當理由不得拒絕持卡交易、設最低金額或額外加價。「金額太低」本身不能等同法規所許的正當拒絕；例如卡片失效是不同情況。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433&media=print",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法"
  },
  "ex-credit-42-1-50": {
    "text": "親屬代償後應查還款能力，題示不確認就不得核發的舊函令，列的是信用卡、現金卡和小額消費信用貸款；不是把房貸放進這張名單，也不是說房貸完全不看此類信用資料。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=16&datatype=etype&eadmin=1&edate=20050731&recordNo=2&sdate=20050701",
    "sourceLabel": "銀行局｜親屬代償註記函（0944000423）"
  },
  "ex-credit-42-2-3": {
    "text": "短期授信主要查企業現有營運、產銷、信譽、財務和授信往來；建廠或擴充需分析未來資金與回收，準則放在其他中長期授信，不能與眼前週轉混為一談。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-42-2-77": {
    "text": "法院裁定前成立的債權屬重整債權，法律要求不同性質的債權納入重整處理，不得依重整程序之外行使。破產法的別除權不能直接照搬到公司重整。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法"
  },
  "ex-credit-43-1-4": {
    "text": "金融控股公司法的金融機構採特定列舉：銀行、保險公司和證券商。農漁會信用部辦金融業務，但不是銀行法上銀行，也不因名稱含「信用」就列入此一定義。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380112",
    "sourceLabel": "金融控股公司法"
  },
  "ex-credit-43-1-5": {
    "text": "同業合併後如逾越關係人授信等限制，基本調整期最長五年；題目明說不含延長，因此不能把另外可申請的一次延長先加上去。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380098",
    "sourceLabel": "金融機構合併法"
  },
  "ex-credit-43-1-11": {
    "text": "董事是股份有限公司負責人；經理人、發起人、監察人等在執行職務的範圍內也視為負責人。只持有股權、不負責執行職務，並不因此當然成為負責人。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法"
  },
  "ex-credit-43-1-12": {
    "text": "公司業務原則由董事會決議執行；只有公司法或章程指定由股東會決議的，才交股東會。選項把董事會與股東會權限分配的原則、例外交換了。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0080001",
    "sourceLabel": "公司法"
  },
  "ex-credit-43-1-23": {
    "text": "金融服務業不能先用契約把金融消費者保護法規定的責任限縮或免除。無效的是這個預先約定的部分，不是金融消費者簽名後業者就取得免責。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226",
    "sourceLabel": "金融消費者保護法"
  },
  "ex-credit-43-1-24": {
    "text": "法定 30 日是金融服務業從收到申訴起處理並回覆的期間。消費者收到處理結果後是否申請評議，是另一段 60 日的期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226",
    "sourceLabel": "金融消費者保護法"
  },
  "ex-credit-43-1-25": {
    "text": "同一原因侵害多數人的個資，請求的金額原則合計不得超過新臺幣 2 億元；不是每人各有 2 億額度。若該原因所涉利益超過 2 億元，法律另以所涉利益作上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021",
    "sourceLabel": "個人資料保護法"
  },
  "ex-credit-43-1-28": {
    "text": "有兩個門檻：總額 600 萬元以下；或 1,500 萬元以下且提供十足擔保。後一門檻必須金額與擔保都符合，不能以為額度較小就一律可簡化。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-43-1-30": {
    "text": "這項徵信口徑從聯徵歸戶餘額加本次申貸開始，再扣規定所列的存單質借及進出口押匯。貼現未列入可扣項，不能只因是短期票款就扣除。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-43-1-31": {
    "text": "達二億元的中長期週轉金須有營運計畫等四項預估資料。個案預計資金來源去路表、建廠進度表是別的項目，主要是給「其他中長期授信」看個案或建設計畫。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-43-1-40": {
    "text": "出售債權不讓買方自由否認已協商成功的付款方案。主管機關要求以買賣契約等措施約束買受人，讓適用債務協商的債務人仍能按方案清償。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000856",
    "sourceLabel": "金管會｜出售不良債權函：既有債務協商"
  },
  "ex-credit-43-1-41": {
    "text": "注意事項所稱金融機構列銀行、信用合作社、票券金融公司及信用卡業務機構，不包括農漁會信用部。範圍只針對本注意事項，不能推論農漁會處理不良債權均不受管理。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDAT0202.aspx?lsid=FL045387",
    "sourceLabel": "銀行局｜金融機構出售不良債權應注意事項"
  },
  "ex-credit-43-1-42": {
    "text": "債務目前有正常還款但擔保物被其他債權人執行，不能把查封日直接當成逾期日。要看銀行是否依契約要求提前清償，再以通知還款日等判斷清償期及是否符合列報條件。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE220686",
    "sourceLabel": "金管會｜逾期放款及提前清償日認定函"
  },
  "ex-credit-43-1-49": {
    "text": "規則要求以學生身分申請而獲發卡時，發卡機構通知父母或法定代理人。那是發卡告知義務，不是要求持卡學生每次買東西都先求得父母同意。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433&media=print",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法"
  },
  "ex-credit-44-1-4": {
    "text": "金控法罰鍰限期後未繳，自逾期起每日加收 1% 滯納金，不是按月計；滿 30 日仍不繳納則依法移送執行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380112",
    "sourceLabel": "金融控股公司法"
  },
  "ex-credit-44-1-5": {
    "text": "因合併不符法令的調整期若不夠，可在必要時再申請一次，延長最多兩年。不是每家合併後都當然多兩年，也不是得逐年無限續請。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380098",
    "sourceLabel": "金融機構合併法"
  },
  "ex-credit-44-1-22": {
    "text": "聯合行為原則禁止；符合法定例外並有利整體經濟、公共利益等要求，才可申請許可。沒有許可不能僅以「業者都同意」或自稱提升效率就共同限制競爭。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0150002",
    "sourceLabel": "公平交易法第 14、15 條"
  },
  "ex-credit-44-1-23": {
    "text": "評議決定須以書面送達，送達作業準用民事訴訟法；不是把評議當成行政處分依行政程序送達，也不是評議書一出具就視同送達。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226",
    "sourceLabel": "金融消費者保護法"
  },
  "ex-credit-44-1-24": {
    "text": "證券商受委託提供金融商品或服務，與提供市場交易場所的證券交易所不同。金融消費者保護法的金融服務業範圍不能因兩者名稱都有「證券」就合併。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380226",
    "sourceLabel": "金融消費者保護法"
  },
  "ex-credit-44-1-25": {
    "text": "個資法第 51 條將對中華民國人民個資的蒐集、處理或利用延伸適用到境外。銀行海外分行辦理不代表可不適用台灣個資法，還須注意所在國的法規。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021",
    "sourceLabel": "個人資料保護法"
  },
  "ex-credit-44-1-30": {
    "text": "短期案件側重企業現有組織、規模、營運、財務與信用。擴充計畫要另看建廠、資金與分期還款能力，列在其他中長期授信的增加項目。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-44-1-33": {
    "text": "規模超標是「經輔導」擴充或合併所致時，從事件發生日起計，擴充兩年、合併三年內可視同中小企業。不是所有擴充或合併都直接享這段期間。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0140003",
    "sourceLabel": "經濟部｜中小企業認定標準"
  },
  "ex-credit-44-1-39": {
    "text": "原短期放款協議分期的條件之一，為每年還本息 10% 以上、期限最長五年。還必須已依約履行達六個月且協議利率符合要求，不是只簽約就免列。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-44-1-40": {
    "text": "轉入催收款是銀行對逾期放款的分類與會計處理，不能代替消費者依債務清理條例聲請更生或清算等法定程序。會計科目變動不代表法院已裁定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-44-1-41": {
    "text": "第二類是「應予注意」，第三類才是「可望收回」。兩者要依有無足額擔保、逾期多久等認定，不能光看銀行是否已將案件移交催收。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-44-1-42": {
    "text": "超過清償期兩年、經催收仍未收回，是依法要辦理轉銷的情形之一。應先扣除估計能追回的部分再轉銷，並非每筆都須等滿兩年才處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-44-1-44": {
    "text": "外幣貸款原則對國內顧客，承作須確認其國外交易文件，也可能符合央行核准文件等例外。此處不是以國外銀行來函取代客戶交易憑據。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-44-1-45": {
    "text": "出口所得外匯未結售成新臺幣，指定銀行應開其他交易憑證；真正賣成新臺幣才開出口結匯證實書。出口商把美元留在外幣帳戶就可作記憶例子。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-44-1-50": {
    "text": "差別循環利率以持卡人的信用風險為基礎，再考量資金和營運成本並定期覆核。不同卡種的市場占有率不是規則列舉用來評估個別持卡人風險及定價的項目。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433&media=print",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法"
  },
  "ex-credit-44-2-72": {
    "text": "支付命令送達後 20 日內，可向原發命令的法院聲明異議，且不必先附實體理由。這是從送達起跑，不從法院簽發日算。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010001",
    "sourceLabel": "民事訴訟法第 516 條"
  },
  "ex-credit-44-2-73": {
    "text": "破產宣告前就有抵押權、質權或留置權者，可就特定財產行使別除權，不必與所有普通債權平均分配該財產。但回收不足的部分仍可能須按破產債權程序申報。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010006",
    "sourceLabel": "破產法第 108 條"
  },
  "ex-credit-44-2-75": {
    "text": "訴訟上在法院成立的和解可作執行名義；當事人私下簽的契約不能只憑「和解」兩字直接執行。能依法公證並載明逕受執行等情形另看其依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法第 4 條"
  },
  "ex-credit-44-2-76": {
    "text": "依法拋棄繼承，須在知道自己得繼承之日起三個月內以書面向法院辦理；不是向其他繼承人口頭說不領遺產，也不一律從死亡日開始計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法第 1174 條"
  },
  "ex-credit-45-1-39": {
    "text": "無擔保部分逾九個月，落在超過六個月至十二個月這一段，因此列第四類收回困難。不要將同樣逾期月數套在已評估有足額擔保的部位。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-45-1-41": {
    "text": "債務人受破產宣告後，若已可評估全部或部分不能收回，規範並未要求非等清算全部完成才轉銷；先扣估計可收回的部分，按程序辦理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-45-1-42": {
    "text": "轉入催收款科目時，原放款在轉入前已計而尚未收的利息，應和本金同時轉入。停止新計提的帳務處理，並不等於這些既有利息不能轉入。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-45-1-45": {
    "text": "外幣貸款不得兌換成新臺幣是一般規則；出口後的出口外幣貸款才有例外。不要把例外延伸到裝船前的備料借款或一般外幣週轉貸款。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008011",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範"
  },
  "ex-credit-45-2-69": {
    "text": "一般由董事會或理事會決議後「通知」監察人或監事，並不必先取得其同意。主管機關或檢查機關要求立即轉銷時要先執行，再依規定提報備查。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380019",
    "sourceLabel": "銀行資產評估及逾期放款、呆帳處理辦法"
  },
  "ex-credit-46-1-47": {
    "text": "特定特約商店原本須簽名的國內刷卡交易，適用該免簽名機制的單筆最高金額為 3,000 元。這不是信用卡消費額度，也不能推成所有科技支付的同一驗證門檻。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FE220752&media=print",
    "sourceLabel": "金管會｜特定特約商店免簽名交易函"
  },
  "ex-credit-47-1-27": {
    "text": "報告核定後，除筆誤或繕校錯誤外不能直接改原文；需解釋時另作補充。準則沒要求直接在已核定的原報告以紅筆加註。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-47-1-30": {
    "text": "徵信計算可扣項明列存單質借和進、出口押匯。商業本票保證即使由市場提供資金、銀行沒有直接撥款，仍不能套用前述列舉扣除。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
    "sourceLabel": "銀行公會會員徵信準則（112 年修訂）"
  },
  "ex-credit-48-1-47": {
    "text": "以學生身分申請時，金管會要求發卡機構把「發卡」告知父母或法定代理人，並在申請、契約文件說明。題目說刷卡消費本身須由父母同意，把告知的時點與對象搞錯。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433&media=print",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法"
  },
  "ex-credit-39-1-22": {
    "text": "執行拍賣房屋後，法院或行政執行機關應在拍定五日內，把拍定價額通知當地稅捐機關。這是執行機關的通知期限，不是買受人自己申報或繳清房屋稅的期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340001&flno=6",
    "sourceLabel": "稅捐稽徵法第6條"
  },
  "ex-credit-39-1-29": {
    "text": "短期徵信通常先取現有財報、營運與往來資訊，判斷短期貨款或流動資產能否支應到期債務。預估財務報表不是題目所指一般短期案件的必取基本資料；中長期的預測要求則另外看。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-39-1-30": {
    "text": "警告或申誡屬此處仍可能審慎採用的一類。處分日起一年內若決定採用該會計師簽發的報告，銀行要記明採用理由；並非只要有簽證就能自動沿用。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-39-1-32": {
    "text": "面額是該存單的本金上限，銀行可在面額範圍內自行訂質借成數。不能把某家銀行實際採用的百分比當成所有銀行都必須採行的法定成數。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-39-1-44": {
    "text": "區分是否把出口所得外匯兌成新臺幣：若沒有結售新臺幣，指定銀行掣發其他交易憑證，而不是出口結匯證實書。出口收入的性質本身不能代替這項判斷。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範（111年版）"
  },
  "ex-credit-39-2-4": {
    "text": "銀行持股企業的法定門檻看實收資本總額百分之三以上。銀行只持有題列企業百分之二，在沒有其他利害關係因素的前提下，不因這項持股落入同一無擔保授信禁限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=32",
    "sourceLabel": "銀行法第32條"
  },
  "ex-credit-39-2-8": {
    "text": "內部保障來自借款企業本身，例如財務結構足以承受風險。背書保證則是由另一方提供承諾，屬外部保障，不是企業自己內部產生的還款支持。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-12": {
    "text": "按銀行法的題列範圍看：妹婿屬二親等姻親，外甥屬三親等血親，兩人均納入。堂姊屬四親等血親，姨丈是三親等姻親，都超過該類上限。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33-1",
    "sourceLabel": "銀行法第33-1條"
  },
  "ex-credit-39-2-14": {
    "text": "保證是主債務未履行時由保證人負責的契約；是否屬連帶保證要再看條款與法律。不能單憑是銀行出具、或找銀行辦理，就直接判成每一種保證都連帶。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=739",
    "sourceLabel": "民法第739條"
  },
  "ex-credit-39-2-18": {
    "text": "擔保和保證人最多只能減輕違約後的損失，不能把沒有能力完工的工程變成可履約。銀行給工程保證前仍要審查廠商經驗、承包能力及履約風險。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-20": {
    "text": "墊付的是本來會從銷貨收回的款項，因此會看應收票據與帳款，確認交易規模及有無重複墊付。固定資產價值與實際可墊付的貨款並不相同。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-39-2-21": {
    "text": "營業循環越長，表示現金變成存貨、再變成應收款，最後收回現金的時間越久。在其他條件相同時，企業要有更多資金支應前面已支付、後面還未收到的期間。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-39-2-22": {
    "text": "先規劃與招標選出民間機構，再訂契約確認權責，接著才可能建造、營運。BOT 的最後一步才是移轉，因此不能把移轉放在營運之前。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-39-2-29": {
    "text": "典型自償性授信可用某筆交易日後收到的貨款還清。透支只是因帳戶付款資金不足先墊一筆，未必與某一件可追蹤的交易回款配對，所以不是題目所列的典型自償性貸款。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-30": {
    "text": "這種信用狀的目的在為某項義務提供備用付款承諾，通常待受益人主張約定情形並交出符合條件的文件才動用，即備用信用狀。它不是例行用來支付每一批進口貨款的商業信用狀。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm",
    "sourceLabel": "國際商會｜ISP98 備用信用狀慣例"
  },
  "ex-credit-39-2-45": {
    "text": "兩張信用狀不是同一張文件。國外買方開來、用作安排次張信用狀基礎的第一張稱為主信用狀（Master L/C）；後來為供應商轉開的才是背對背信用狀。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-39-2-50": {
    "text": "收到出口信用狀後，若還在備料、生產或等出貨，所需週轉資金屬裝船前融資。等裝船且有運送單據後辦理押匯，是下一階段的資金安排。",
    "source": "https://www.eximbank.com.tw/zh-tw/FAQ/Loans/CTEC/Pages/default.aspx",
    "sourceLabel": "輸出入銀行｜短期出口貸款問答"
  },
  "ex-credit-39-2-52": {
    "text": "單據直接寄到進口商、約定日後才付款，是記帳交易（O/A）。銀行此時可另辦到期付款的融資，但並未事前透過信用狀或託收流程控制原始單據。",
    "source": "https://www.trade.gov/methods-payment",
    "sourceLabel": "美國商務部國際貿易署｜國際貿易付款方式"
  },
  "ex-credit-39-2-57": {
    "text": "審核時若支出占收入的比率太高，表示扣除支出後可用來還本付息的餘額較少。選項把應注意的方向寫反；支出收入比偏低，並不因比率較低就增加這項風險。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-65": {
    "text": "特約商店的刷卡請款通常對接收單機構；發卡機構一端則負責持卡人的帳款。不能將信用卡後端的清算／墊款流程簡化成商家直接向每家發卡機構請款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-credit-39-2-72": {
    "text": "三拍仍未拍定後還有法定特別變賣程序。若該程序也無結果，且無依條文聲請另行估價或減價拍賣，才依法視為撤回該不動產之執行，不是債權本身就消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-40-1-13": {
    "text": "買回作為轉讓員工的用途時，對公開發行公司先有董事會特殊決議。分開看出席與表決：全體董事三分之二以上出席、出席董事過半同意，不能只看任一分數。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0400001&flno=28-2",
    "sourceLabel": "證券交易法第28-2條"
  },
  "ex-credit-40-1-14": {
    "text": "兩道平行線內寫出特定金融業者，表示只允許指定的付款路徑，名稱是特別平行線支票。普通平行線支票沒有指名特定一家，雖同樣不是一般自由取款的支票。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=139",
    "sourceLabel": "票據法第139條"
  },
  "ex-credit-40-1-17": {
    "text": "本票準用匯票的付款提示規則，定期本票得在付款日或其後二日內提示。兩日問的是付款提示，不是取得裁定後只能在兩天內聲請執行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=69",
    "sourceLabel": "票據法第69條"
  },
  "ex-credit-40-1-21": {
    "text": "收到的通知內容是拍定價額，發送對象是所在地稅捐機關，而期限從拍定起算五日。不要把後續稅捐機關核算稅額的時間當成執行機關的第一步通知。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340001&flno=6",
    "sourceLabel": "稅捐稽徵法第6條"
  },
  "ex-credit-40-1-35": {
    "text": "存戶拿自己在同一銀行的定期存款質借，存款本身就是這類交易的擔保，依辦法不得再要求另覓保證人。不要把一般小額信用貸款的保證條件套用到存單質借。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380124",
    "sourceLabel": "定期存款質借及中途解約辦法"
  },
  "ex-credit-40-1-39": {
    "text": "已符合標準的企業之所以超標，要分經輔導擴充或經輔導合併。法規分別保留兩年及三年的視同中小企業期間，不代表企業超標後可永久保有原資格。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0140003&flno=5",
    "sourceLabel": "中小企業認定標準第5條"
  },
  "ex-credit-40-1-40": {
    "text": "轉入催收款時，已在轉入前產生而尚未收回的應收利息，仍與本金一起轉入。轉入後停止帳上照常計息，不等於轉入前的欠息不得入帳。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=10",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第10條"
  },
  "ex-credit-40-1-45": {
    "text": "對國內顧客辦理外幣貸款，要以其對國外交易的文件核對實際用途；外匯主管機關另有核准時則依其核准。不能只因銀行已有這位客戶授信額度，就把外匯用途文件省略。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範（111年版）"
  },
  "ex-credit-40-2-6": {
    "text": "授信基本原則涵蓋安全、流動、公益、收益與成長等考量。「變化性」或市場經常變動本身不是列舉的原則，不能和銀行需動態管理貸款風險混為一談。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-11": {
    "text": "銷貨淨額除以總資產看的是每單位資產帶來多少銷貨，屬總資產週轉的經營效能觀念。財務結構要看負債、權益如何支持資產，不是看營收轉了幾次。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-40-2-18": {
    "text": "日常營運常反覆出現原料進貨、發薪到收到貨款的時間差，需要可持續支應的經常性週轉金。為一次大型購置或特定專案另批的貸款，性質和用途都不同。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-26": {
    "text": "銀行依委託對受益人承諾，若委託人沒履行，再由銀行依約負責，屬保證。這不是銀行先把資金借到委託人手上，也不能因此和票據承兌混為一類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5-2",
    "sourceLabel": "銀行法第5-2條"
  },
  "ex-credit-40-2-31": {
    "text": "辦理貼現應查票據有無真實交易背景。單純讓借款人借票籌錢的融資性客票，不能因有人簽章就當作實際銷貨形成的應收票據承做。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380030",
    "sourceLabel": "銀行辦理票據承兌、保證及貼現業務辦法"
  },
  "ex-credit-40-2-47": {
    "text": "記帳交易先交貨及單據，等約定日期由進口商付款，出口商承擔先出貨的信用風險。辨認重點是先交貨後付款，而不是銀行是否另提供一筆週轉貸款。",
    "source": "https://www.trade.gov/methods-payment",
    "sourceLabel": "美國商務部國際貿易署｜國際貿易付款方式"
  },
  "ex-credit-40-2-49": {
    "text": "備用信用狀按照信用狀約定的提示文件與條件決定是否付款；如果未約定須交法院判決，不能把取得確定判決當作一律適用的求償前提。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm",
    "sourceLabel": "國際商會｜ISP98 備用信用狀慣例"
  },
  "ex-credit-40-2-67": {
    "text": "銀行須向金融聯合徵信中心通報依法應提供的逾放等資訊，目的在讓金融機構查詢授信信用狀況。徵信彙集和主管機關的金融監理不是同一項分工。",
    "source": "https://www.jcic.org.tw/main_ch/List.aspx?pid=74&uid=75",
    "sourceLabel": "金融聯合徵信中心｜信用資訊問答"
  },
  "ex-credit-40-2-74": {
    "text": "原告拿票據向被告請求付款，票上簽章確由被告作成是使該請求成立的重要事實。被告否認票據簽章時，不能因當事人已持有紙本就一律要求被告證明它是偽造。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=277",
    "sourceLabel": "民事訴訟法第277條"
  },
  "ex-credit-40-2-75": {
    "text": "沒有優先受償權的普通債權，依債權額比例分錢。例如兩筆普通債權占這類總額分別三成與七成，在優先債權取償後，剩餘款按三比七分配。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=38",
    "sourceLabel": "強制執行法第38條"
  },
  "ex-credit-41-1-1": {
    "text": "銀行因行使抵押權或質權取得不動產或股票，通常要自取得日起四年內處分。這是處分承受資產的期限，不是借款逾期到四年才得開始聲請拍賣。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=76",
    "sourceLabel": "銀行法第76條"
  },
  "ex-credit-41-1-3": {
    "text": "計算親等先回到共同祖先再往下算，堂兄與自己是四親等旁系血親。題目所問一類利害關係親屬以三親等內血親為限，堂兄不符合該項。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33-1",
    "sourceLabel": "銀行法第33-1條"
  },
  "ex-credit-41-1-8": {
    "text": "可代清償與能排除債務人反對，是兩件事。一般兄弟姐妹只因親屬身分，並不當然對借款有法律上利害關係；擔保人之類則可能因代償直接避免自己的財產受追索。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=311",
    "sourceLabel": "民法第311條"
  },
  "ex-credit-41-1-11": {
    "text": "公司已設立後，應登記或應變更登記的事項若未依法登記，公司不得拿該事項對抗第三人。這是對外的保護規則，不等於公司與當事人之間的法律行為直接全部無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=12",
    "sourceLabel": "公司法第12條"
  },
  "ex-credit-41-1-13": {
    "text": "拒絕付款或拒絕承兌後，執票人應自拒絕證書作成起四日內通知票據債務人。不要把這個通知期間加到票據到期日上，也不等於四日內都必須起訴。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=89",
    "sourceLabel": "票據法第89條"
  },
  "ex-credit-41-1-15": {
    "text": "平行線支付限制是支票規則；若畫在匯票或本票上，不能只因外觀一樣就讓付款人受支票跨線規定拘束。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=139",
    "sourceLabel": "票據法第139條"
  },
  "ex-credit-41-1-26": {
    "text": "公務員或仲裁人針對違背職務的作為，要求、期約或收受不正利益，考的是違背職務受賄，歸入瀆職罪章。「要求」或「期約」也是條文列的行為，未必已把錢拿到手。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=122",
    "sourceLabel": "中華民國刑法第122條"
  },
  "ex-credit-41-1-29": {
    "text": "直接調查是向授信戶或相關對象核實，間接資料用來補充與驗證。題目把這兩者寫成間接為主、直接為輔，正好倒轉原則。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-30": {
    "text": "警告或申誡不代表簽證報告一律不得用，但從處分日起一年內若採用，應註明理由、審慎評估。起算日是會計師受處分，不是企業提出申請日。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-31": {
    "text": "徵信檔案有客戶財務、往來等敏感資訊，一般同仁不能憑任職銀行就調來看。經辦需要與非經辦借閱查詢應分開，後者依法規與機密管理規定取得主管核准。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-33": {
    "text": "短期週轉靠營業現金收入，或靠存貨、應收款等流動資產變現來清償。等多年後賣廠房或分期收長期投資報酬，並非本題要的短期財源。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-34": {
    "text": "本題考銀行公會授信準則的一般基本原則，並非問銀行有沒有配合政策的專案貸款。政策性不是與安全性、收益性等並列的基本原則名稱。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-4": {
    "text": "「辦理授信之職員」在這組利害關係授信規範是看該筆授信有沒有最後決定權。不是收件、登錄或處理擔保品的人一律算；若由委員會最後決定，則按解釋令看成員權限。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL003743",
    "sourceLabel": "金管會｜銀行法第32至33條之2利害關係人授信解釋令"
  },
  "ex-credit-41-2-5": {
    "text": "速動比率是把不易立刻變現的流動資產，例如存貨，先剔除後與流動負債相比。流動比率則直接用全部流動資產，因此兩者衡量的緊急還款能力不同。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-41-2-24": {
    "text": "利息保障倍數用營業獲利能力相對於利息或對應財務費用衡量。在本題口徑中財務費用是分母；分子若也扣掉欲衡量的利息，會把同項支出重複影響結果。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-41-2-28": {
    "text": "透支使企業在支票存款帳戶一時不足時，仍能按限額處理付款，是調度營運現金的輔助工具。它不是購置長期設備的固定資金來源。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-31": {
    "text": "在銷售量和其他週轉條件相同時，存貨週轉期縮短表示貨品更快售出，需要墊在存貨上的現金下降。選項說存貨持有時間縮短反而提高需求，因果方向相反。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站：財務比率"
  },
  "ex-credit-41-2-35": {
    "text": "為經常營運支應的週轉貸款，需要靠本業回款及流動資產變現清償。被投資公司是否發放股利並非本業每輪營運都會實現的現金來源。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-44": {
    "text": "出口押匯要在出貨後憑運送單據及發票等文件辦理，屬裝船後融資。若企業仍在為外銷備料或生產，通常以信用狀或外銷契約申請另一類裝船前融資。",
    "source": "https://www.eximbank.com.tw/zh-tw/FAQ/Loans/CTEC/Pages/default.aspx",
    "sourceLabel": "輸出入銀行｜短期出口貸款問答"
  },
  "ex-credit-41-2-48": {
    "text": "銀行按信用狀查驗發票、運送單據等文件是否符合其條件，不負責到現場檢驗貨物。貨況爭議可另外按買賣契約處理，不能將兩種關係混同。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會｜UCP 600 第5條"
  },
  "ex-credit-41-2-52": {
    "text": "預付款使買方先付出金錢，尚未收到貨物，若賣方違約則須再設法求償。相較貨到後循約定期限付款，付款在交付之前會把較多的履約風險放在買方。",
    "source": "https://www.trade.gov/methods-payment",
    "sourceLabel": "美國商務部國際貿易署｜國際貿易付款方式"
  },
  "ex-credit-41-2-53": {
    "text": "條文明列境外外幣放款的債務管理、記帳等服務。判斷時須同時看境內或境外、幣別及業務項目，不能僅因產品名稱帶有外幣，就認為都能在 OBU 承作。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380037&flno=4",
    "sourceLabel": "國際金融業務條例第4條"
  },
  "ex-credit-41-2-59": {
    "text": "題目問的是建物火災保障，應以重建該建物所需的一千萬元為基礎。整筆房地市價另含土地，借款餘額則是融資金額，兩者不是災後重建成本。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%9D%E9%9A%AA%E6%B3%95%E5%8F%8A%E7%9B%B8%E9%97%9C%E6%B3%95%E8%A6%8F_111%E5%B9%B412%E6%9C%88%E7%89%88.pdf#page=1460",
    "sourceLabel": "金管會｜住宅火災保險參考條款（111年彙編）"
  },
  "ex-credit-41-2-73": {
    "text": "常規拍賣不能成交、債權人亦不承受後，還有特別變賣機制，由法院公告讓應買人按條件聲請。第三次沒有拍定並不等於程序當場撤回。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條"
  },
  "ex-credit-41-2-77": {
    "text": "題幹問的是銀行墊款本金的返還請求，不是票據上向發票人或背書人行使票款權利。沒有特別期間規定時，按一般請求權十五年判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=125",
    "sourceLabel": "民法第125條"
  }
});

// Individually verified explanations, round 13: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-15": {
    "text": "不要把期貨和遠期外匯混在一起。題目所列的換匯、換匯換利及遠期外匯均屬相關外匯避險工具；新臺幣與外幣間期貨不在這組准許交易內。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderPrint/150?soid=7599",
    "sourceLabel": "中央銀行｜新臺幣信託資金投資國外有價證券避險函（遠期、換匯）；換匯換利參見金管會營運範圍辦法第14條"
  },
  "ex-trust-58-practice-5": {
    "text": "委託人交的是新臺幣，銀行受託投資時以受託銀行自身名義處理結匯。出資者和結匯申報者不必是同一人；也不是由保管銀行或央行用自己的名義代替。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderBasisShowAll/146?LawIDBasis=LA04B002009&soid=7595",
    "sourceLabel": "中央銀行｜新臺幣特定金錢信託資金結匯申報"
  },
  "ex-trust-58-practice-67": {
    "text": "委任方式下，戶名要看得出錢是誰的、誰負責投資，因此寫甲全權委託乙投資帳戶。丙雖代辦開戶、保管款券，但不是投資受任人。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24至27條"
  },
  "ex-trust-59-law-34": {
    "text": "此處看的是申請募集的信託業是否達到信用評等等資格，不是基金先賺到一定報酬。共同信託基金也不等同證券投資信託基金，不能把後者必須另委託基金保管機構的做法直接套用。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020534&media=print",
    "sourceLabel": "金管會｜共同信託基金管理辦法（募集資格）"
  },
  "ex-trust-59-law-40": {
    "text": "對外上架前，負責確認行銷文件無不實或誤導情形的是法令遵循主管；不能以僅由風控主管看過代替。這是發布前的審核，不是等客戶申訴後才處理。",
    "source": "https://www.trust.org.tw/disciplinefiles/03211110001522.pdf",
    "sourceLabel": "信託公會｜廣告、招攬及促銷應遵循事項第12條"
  },
  "ex-trust-59-practice-10": {
    "text": "本題的交易主體是以受託人名義作為客戶向銀行交易。法規列有匯率選擇權、換匯與換匯換利，沒有列入新臺幣與外幣間的期貨交易。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL046790",
    "sourceLabel": "金管會｜信託業營運範圍等管理辦法第14條（外匯避險）"
  },
  "ex-trust-59-practice-15": {
    "text": "本題問的是對外使用的廣告與行銷文件，當時信託公會自律規範要求保存兩年。不要把交易或契約文件在其他規範下的保存期限套進來。",
    "source": "https://www.trust.org.tw/disciplinefiles/03211110001522.pdf",
    "sourceLabel": "信託公會｜廣告、招攬及促銷應遵循事項第13條"
  },
  "ex-trust-59-practice-29": {
    "text": "典型持股會會在會員退休、離職或死亡時依章程辦理退出。留職停薪和離職不同，不能只憑目前沒有支薪就當然結束持股會資格；實際仍看章程約定。",
    "source": "https://www.trust.org.tw/upload/113101110001.pdf#page=14",
    "sourceLabel": "信託公會｜員工持股信託實務作業模式"
  },
  "ex-trust-59-practice-32": {
    "text": "先看交易角色是出借人，不是借券人。規章列的是期貨商、保險公司及信託投資公司等；「期貨自營商」不是同一個列舉身分類別。",
    "source": "https://twse-regulation.twse.com.tw/m/LawContent.aspx?FID=FL007044",
    "sourceLabel": "臺灣證交所｜有價證券借貸辦法第12條之1"
  },
  "ex-trust-59-practice-59": {
    "text": "投信負責決定和提供分配數據；實際給付、預扣應納稅額的是基金保管機構。分配款移入獨立專戶後不再算基金資產，但該帳戶後續產生的孳息另依契約歸回基金。",
    "source": "https://acc.trust.org.tw/upload/11012150000001.pdf#page=130",
    "sourceLabel": "信託公會法規彙編｜證券投資信託契約範本（基金保管及收益分配）"
  },
  "ex-trust-59-practice-61": {
    "text": "保管機構發現交割指示可能越權且無法及時解決時，依範本在成交日的下一個營業日上午十一時前出具通知；不是等到第二個營業日交割才處理。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法（越權交易通知）"
  },
  "ex-trust-59-practice-62": {
    "text": "三方權義協定的三方是投資客戶、受任人與保管機構，並非把受任人換成證券商。同一客戶的不同投資帳戶原則上各自交割，不得互相搬款或搬券；契約另有約定除外。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24、40條"
  },
  "ex-trust-59-practice-66": {
    "text": "按受任人分開設帳，才能對上各自的投資決定、交割指示及績效。退撫基金同為客戶、丙同為保管機構，不代表可以把甲及乙的部位混在同一個帳戶。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24至27條"
  },
  "ex-trust-59-practice-70": {
    "text": "原則是不得拒絕退出；如發生規定的暫停或延緩情形，須按規定處理。不能簡化為「只要事前報核備，就可拒絕退出」；報備本身並不創造拒絕權。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020533",
    "sourceLabel": "金管會｜信託資金集合管理運用管理辦法（退出規則）"
  },
  "ex-trust-59-practice-8": {
    "text": "這是受託銀行拿新臺幣信託資金辦理國外投資，不是委託人自行匯款買證券。結匯以受託銀行名義辦理；受益人享有信託利益，並不因此是結匯申報者。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderBasisShowAll/146?LawIDBasis=LA04B002009&soid=7595",
    "sourceLabel": "中央銀行｜新臺幣特定金錢信託資金結匯申報"
  },
  "ex-trust-60-law-40": {
    "text": "共同信託基金可依法發行受益證券或製發表彰受益權的證明；兩類證券化也有特別法可循。集合管理運用帳戶則以各信託契約、約定條款及帳務記載確認權利，不能因有帳戶就類推可交付這種證明。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020526&media=print",
    "sourceLabel": "金管會｜信託業法（受益權表彰）"
  },
  "ex-trust-60-law-8": {
    "text": "一般合意變更管理方法要由委託人、受託人及受益人同意；原委託人已死亡時，不能把他的同意權當成遺產由繼承人補簽。遇情事變更，也可依第16條聲請法院調整。第63條另規定自益信託的終止，並不是本題的他益信託管理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第15、16、63條"
  },
  "ex-trust-60-practice-1": {
    "text": "兩個時間點用途不同：同一共同信託基金累積至少六個月績效才能刊登；成立滿三年後，須以圖表或曲線呈現最近三年的全部績效。兩者都不是任挑一段表現最好時宣傳。",
    "source": "https://www.trust.org.tw/disciplinefiles/03211110001522.pdf",
    "sourceLabel": "信託公會｜廣告、招攬及促銷應遵循事項第8條"
  },
  "ex-trust-60-practice-12": {
    "text": "一般由廠商作委託人兼受益人，銀行照約定管理已進入信託的款項。廠商無法履約時，受益權按約歸屬消費者，不代表銀行以自己的資產承擔廠商違約或保證全額賠償。",
    "source": "https://www.trust.org.tw/disciplinefiles/0318-1130001214.pdf#page=3",
    "sourceLabel": "信託公會｜預收款信託業務應行注意事項第8條"
  },
  "ex-trust-60-practice-13": {
    "text": "產品能不能賣，要由審查小組做事前判斷。規則把董事、財務主管與法令遵循主管等列入最低組成；監察人的監督職務不等於要加入此審查小組。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000050",
    "sourceLabel": "金管會｜境外結構型商品管理規則（商品審查小組）"
  },
  "ex-trust-60-practice-19": {
    "text": "用新臺幣與外幣間換匯、換匯換利或遠期外匯，可在規定的條件下處理投資本金的匯率風險；不能推論任何匯率衍生性商品都可用。題目未列入的是期貨。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderPrint/150?soid=7599",
    "sourceLabel": "中央銀行｜新臺幣信託資金投資國外有價證券避險函（遠期、換匯）；換匯換利參見金管會營運範圍辦法第14條"
  },
  "ex-trust-60-practice-29": {
    "text": "先區分兩份文件：公司出錢的條件由公司與持股會代表人簽協議；代表人另代理會員和銀行簽信託契約。銀行是受託管理資產的人，不是獎助金協議的另一方。",
    "source": "https://www.trust.org.tw/upload/113101110001.pdf#page=14",
    "sourceLabel": "信託公會｜員工持股信託實務作業模式"
  },
  "ex-trust-60-practice-37": {
    "text": "出借與借入的資格表不同。期貨商有列入借券人；保險公司、特定信託業及政府基金在這組選項中不能只憑出借方的身分推定也能借入。",
    "source": "https://twse-regulation.twse.com.tw/m/LawContent.aspx?FID=FL007044",
    "sourceLabel": "臺灣證交所｜有價證券借貸辦法第12條之1"
  },
  "ex-trust-60-practice-66": {
    "text": "起算點是成交日，不是發現爭議日。未能及時解決時，至遲下一個營業日上午十一時出具通知；對象包括委任人、受任人、交易對象及投信投顧公會。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法（越權交易通知）"
  },
  "ex-trust-61-law-36": {
    "text": "外幣特定金錢信託由 OBU 經核准辦理時，該分行就是帳列單位。總行另做附註揭露，不等於改帳列總行的信託專責部門或國外業務部。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001640&media=print",
    "sourceLabel": "金管會｜銀行國際金融業務分行辦理信託業務規定第6點"
  },
  "ex-trust-61-law-8": {
    "text": "甲死亡不等於信託終止。丙本身已是受益人，但丁也是受益人，且乙是受託人，因此仍須乙、丁同意；不能由丙一人決定，也不必請甲的繼承人補簽。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第8、15、16條"
  },
  "ex-trust-61-practice-10": {
    "text": "這是境外基金管理辦法發布前已成立的定期定額投資，不是在今天新增申購未核准基金。歷史過渡條款准按原訂金額繼續投資，直至委託人全數贖回，不要求立即賣掉全部。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000055",
    "sourceLabel": "金管會｜特定金錢信託舊函令第4點（歷史例外）"
  },
  "ex-trust-61-practice-31": {
    "text": "全體會員由持股會代表人出面與公司約定獎助金，不是每位員工再各簽一份。受託銀行負責執行另一份信託契約，不是和公司訂這份提撥協議的人。",
    "source": "https://www.trust.org.tw/upload/113101110001.pdf#page=14",
    "sourceLabel": "信託公會｜員工持股信託實務作業模式"
  },
  "ex-trust-61-practice-56": {
    "text": "客戶相同不表示帳戶可合併交割。除契約另有約定，款和券都不能在不同全權委託帳戶之間調撥，不是僅禁止其中一項。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24、40條"
  },
  "ex-trust-61-practice-61": {
    "text": "這份通知要說清楚越權事由及細節，並通知當事人、交易對象和投信投顧公會。把公會改成直接通知主管機關，不是本題所問的通知程序。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法（越權交易通知）"
  },
  "ex-trust-61-practice-64": {
    "text": "委任式投資買賣帳戶以客戶（委任人）名義開立；戶名同時表明受任人的名稱。不要把出面代辦的保管機構或實際下投資決定的受任人當成開戶名義人。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24至27條"
  },
  "ex-trust-61-practice-7": {
    "text": "遠期外匯是約定未來按條件換匯；換匯及換匯換利也屬列舉交易。別因遠期和期貨都涉及未來，就把交易所期貨當作這項業務允許的工具。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderPrint/150?soid=7599",
    "sourceLabel": "中央銀行｜新臺幣信託資金投資國外有價證券避險函（遠期、換匯）；換匯換利參見金管會營運範圍辦法第14條"
  },
  "ex-trust-61-practice-75": {
    "text": "集合管理是將原本營運範圍或方法相同的信託資金合併運用，不是另外開辦一筆可以收第二次信託報酬的契約。題目問的是「另收」，不是原契約的報酬一概禁止。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020533",
    "sourceLabel": "金管會｜信託資金集合管理運用管理辦法（報酬規則）"
  },
  "ex-trust-62-practice-1": {
    "text": "歇業、受破產宣告或撤銷登記，若使廠商無法交付商品或服務，才進入相應的受益權人處理程序。連續虧損是財務警訊，但不是題目列舉的同類法定情事。",
    "source": "https://www.trust.org.tw/disciplinefiles/0318-1130001214.pdf#page=5",
    "sourceLabel": "信託公會｜預收款信託業務應行注意事項第15條"
  },
  "ex-trust-62-practice-13": {
    "text": "以規定列舉的交易種類判斷，而不是只看商品能否避險。遠期外匯、換匯和換匯換利符合這組條件；期貨不在列舉範圍。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderPrint/150?soid=7599",
    "sourceLabel": "中央銀行｜新臺幣信託資金投資國外有價證券避險函（遠期、換匯）；換匯換利參見金管會營運範圍辦法第14條"
  },
  "ex-trust-62-practice-14": {
    "text": "規則排除直接連結題列本國股票、新臺幣利匯率指標及本國企業在海外發行的有價證券；但對櫃買中心和國外機構合作編製、非以臺股為主要成分的指數設有例外。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000050",
    "sourceLabel": "金管會｜境外結構型商品管理規則（連結標的）"
  },
  "ex-trust-62-practice-22": {
    "text": "計價貨幣要看規則的列舉，不是只要能做外匯交易就可以。美元、歐元、日圓在名單裡，韓元沒有列入。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000050",
    "sourceLabel": "金管會｜境外結構型商品管理規則（計價幣別）"
  },
  "ex-trust-62-practice-35": {
    "text": "保險公司是出借方明列的機構之一，卻未列在一般借券人的機構清單。銀行、證券商、期貨商和證券金融事業則有列為借券人；題目已排除另獲核准者。",
    "source": "https://twse-regulation.twse.com.tw/m/LawContent.aspx?FID=FL007044",
    "sourceLabel": "臺灣證交所｜有價證券借貸辦法第12條之1"
  },
  "ex-trust-62-practice-59": {
    "text": "經理公司的工作是提供分配數據；保管銀行按數據付款、扣繳，而不是自己計算可分配收益。已撥出的收益放進獨立專戶，專戶所生的孳息仍歸基金。",
    "source": "https://acc.trust.org.tw/upload/11012150000001.pdf#page=130",
    "sourceLabel": "信託公會法規彙編｜證券投資信託契約範本（基金保管及收益分配）"
  },
  "ex-trust-62-practice-60": {
    "text": "三方完成協定後，由保管機構依委任契約代理客戶開立投資買賣或期貨帳戶。投信投顧受任人配合開戶、負責投資判斷，並不因此取代保管機構擔任開戶代理人。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24至27條"
  },
  "ex-trust-62-practice-62": {
    "text": "各帳戶要依自己的部位進行交割。除全權委託投資契約另有約定外，現金、證券和未沖銷部位都不能相互移轉，保管機構也不能自行決定例外。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第24、40條"
  },
  "ex-trust-62-practice-68": {
    "text": "有越權爭議時，應先由保管機構就越出契約或法令範圍的部分出具通知書。這不等於把爭議款券照常放進客戶帳戶，也不是立即送仲裁或一律由客戶負責交割。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=177",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法（越權交易通知）"
  },
  "ex-trust-62-practice-75": {
    "text": "把同一公司發行的公司債與短期票券金額加總，分母是投資當日該筆單獨管理信託的淨資產總價值，上限十％。若問同一金融機構的存款等合計，才是另一組二十％限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310039",
    "sourceLabel": "全國法規資料庫｜不指定營運範圍方法金錢信託運用準則第4條"
  }
});

// Individually verified explanations, round 13: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-35": {
    "text": "不是交出紙本公債就必須轉成登錄式。承辦行先核對債票、券面未到期息票和申請文件，依央行作業要點查驗後才受理；這些防偽與權利查核不能省略。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA06D006001",
    "sourceLabel": "央行《實體公債轉換登錄公債作業要點》"
  },
  "ex-control-45-1-38": {
    "text": "買入的商業本票是本行持有的部位。到期款應依票據上的發票、承兌、擔當付款或正式交換程序收回；其他票券可能依法委辦兌償，不代表可把本行持有的票任意交他人代兌。",
    "source": "https://ttc.mof.gov.tw/FB/FB120/7313",
    "sourceLabel": "財政部《短期票券利息所得扣繳義務人》函（兌償方式）"
  },
  "ex-control-45-2-20": {
    "text": "這是雇主出具雇用證明、為了轉帳發薪的例外，範圍是活期性存款。不是一份雇主證明就能代替法定代理人，替受雇人開支票戶或辦其他金融業務。",
    "source": "https://www.banking.gov.tw/websitedowndoc?file=chbanking%2F202412051513190.pdf&filedisplay=%E6%9C%AC%E5%B1%80QA%E5%95%8F%E9%A1%8C%E9%9B%8620241205.pdf#page=2",
    "sourceLabel": "銀行局業務問答集：本國未成年人開戶"
  },
  "ex-control-45-2-40": {
    "text": "貨已到但提單未到時，銀行簽擔保提貨書就先承擔責任。題問的是即期信用狀且有墊款，應先收清全部墊款及相關利息才簽，不能只還一部分就視同結清。",
    "source": "https://service.tabf.org.tw/FBS/Doc/Preview/70582.pdf#page=5",
    "sourceLabel": "金融研訓院《擔保提貨》實務，第5頁"
  },
  "ex-control-45-2-52": {
    "text": "舊財管規範關注資金來源、投資經驗、投資目的及風險理解。學歷本身不能代替上述評估，所以題目選教育狀況；不表示其他商品的現行招攬規則不能考慮教育程度。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL034062&media=print",
    "sourceLabel": "金管會《銀行辦理財富管理業務應注意事項》第8、10點（歷史）"
  },
  "ex-control-45-2-61": {
    "text": "例外授信本應少數、須有理由且經授權。放得太寬且偏離預設條件的案件多，代表書面商品政策和實際執行不一致，這才是稽核要追的缺失。",
    "source": "https://www.bis.org/publications/202504-guidelines-principles-management-credit-risk",
    "sourceLabel": "巴塞爾銀行監理委員會《信用風險管理原則》"
  },
  "ex-control-45-2-72": {
    "text": "SET 的電子憑證由認證機構核發，用來讓其他交易參與者信任憑證所表彰的身分或帳戶；發卡行核准卡片與憑證機構簽發電子憑證，是不同的角色。",
    "source": "https://www.freeway.gov.tw/UserFiles/%E9%9B%BB%E5%AD%90%E6%AA%94%E6%A1%88%E7%AE%A1%E7%90%86%E8%88%87%E8%B3%87%E8%A8%8A%E5%AE%89%E5%85%A8%2820140428%29.pdf#page=143",
    "sourceLabel": "政府檔案管理教材所列臺灣網路認證簽發之歷史信用卡SET憑證"
  },
  "ex-control-45-2-79": {
    "text": "這是舊版負面表列商品的等候期間：首家獲准後，其他行送件次日起算十五日，金管會未異議才可開辦。不要和另一類先開辦、之後十五日內向金管會報送的程序混淆。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=7&lsid=FL006459",
    "sourceLabel": "金管會《銀行辦理衍生性金融商品業務應注意事項》歷史第7點"
  },
  "ex-control-45-2-80": {
    "text": "資產負債表可列衍生金融工具的認列餘額，但合約期間、名目本金或交易風險等資訊並不全在表內，需讀附註。原題錯在說交易紀錄已由資產負債表充分揭露，不能反推成現行一律不入表。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg017157/ch04/type1/gov36/num4/OEg.pdf#page=30",
    "sourceLabel": "《公開發行銀行財務報告編製準則》歷史附表：衍生金融工具"
  },
  "ex-control-46-1-47": {
    "text": "第46期適用的93年金管會令，把每人這類消費者貸款的合計上限定為一百萬元，並非一百五十萬元。114年7月才調高為二百萬元，不能拿後來的數字回填這題。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=3&datatype=etype&eadmin=1&edate=20041031&recordNo=2&sdate=20041001",
    "sourceLabel": "金管會93年10月4日金管銀（一）字第0930028311號令"
  },
  "ex-control-46-2-19": {
    "text": "追查的是票交所請金融機構核對開戶基本資料後所需的查證結果或憑證。央行舊函要求兩週內送票交所；同一函另外提到的兩個月，是一次性清查作業，不是本題限期。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder?soid=7642",
    "sourceLabel": "央行函示票據交換所追查支票存款戶資料期限"
  },
  "ex-control-47-2-75": {
    "text": "由系統比對版本或變更前後差異形成報表，能以統一資料重現變更結果，相較只留人工說明，較能查出未記載的異動。仍須配合權限與完整性控管，不能視任何電腦報表都不會出錯。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202302101422020.pdf&filedisplay=%E9%87%91%E8%9E%8D%E6%A9%9F%E6%A7%8B%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E9%98%B2%E8%AD%B7%E5%9F%BA%E6%BA%96%E4%BF%AE%E6%AD%A3%E6%A1%881120201.pdf&flag=doc",
    "sourceLabel": "銀行公會《金融機構資通安全防護基準》變更管理"
  },
  "ex-control-47-2-76": {
    "text": "職責分離要求程式修改者與正式上線部署者分開，避免同一人寫完就直接覆蓋正式版本。題庫稱適合擔任後者為連線管理人員；實務職稱可不同，重點是獨立授權與留紀錄。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202302101422020.pdf&filedisplay=%E9%87%91%E8%9E%8D%E6%A9%9F%E6%A7%8B%E8%B3%87%E9%80%9A%E5%AE%89%E5%85%A8%E9%98%B2%E8%AD%B7%E5%9F%BA%E6%BA%96%E4%BF%AE%E6%AD%A3%E6%A1%881120201.pdf&flag=doc",
    "sourceLabel": "銀行公會《金融機構資通安全防護基準》變更管理"
  },
  "ex-control-48-2-17": {
    "text": "雇主證明是為確認雇用關係與薪資轉帳需求，適用受雇之限制行為能力人開活期性存款。它不等於由雇主取得廣泛的代理權。",
    "source": "https://www.banking.gov.tw/websitedowndoc?file=chbanking%2F202412051513190.pdf&filedisplay=%E6%9C%AC%E5%B1%80QA%E5%95%8F%E9%A1%8C%E9%9B%8620241205.pdf#page=2",
    "sourceLabel": "銀行局業務問答集：本國未成年人開戶"
  },
  "ex-control-48-2-39": {
    "text": "題目限定即期信用狀。銀行同意先讓貨物交付，不能再讓未還的墊款懸著；依題目採的作業，先把該筆墊款全部清償，才核簽擔保提貨。",
    "source": "https://service.tabf.org.tw/FBS/Doc/Preview/70582.pdf#page=5",
    "sourceLabel": "金融研訓院《擔保提貨》實務，第5頁"
  },
  "ex-control-48-2-53": {
    "text": "這一款是勤勉：在自己負責的業務內主動掌握進展，客戶有問題時及時說明。忠實誠信重在誠實、公正及避免利益衝突，不是題目所問的及時履職。",
    "source": "https://www.selaw.com.tw/Chinese/RegulatoryInformationResult?releaseDate=2021-07-14&sysNumber=LW10825703",
    "sourceLabel": "投信投顧公會《證券投資顧問事業從業人員行為準則》（110年版）"
  },
  "ex-control-48-2-77": {
    "text": "銀行是金融交易的一方，網路認證公司則是電子憑證的簽發機構。歷史 SET 例子中，發卡或開戶不等於由該發卡行自行擔任憑證發證者。",
    "source": "https://www.freeway.gov.tw/UserFiles/%E9%9B%BB%E5%AD%90%E6%AA%94%E6%A1%88%E7%AE%A1%E7%90%86%E8%88%87%E8%B3%87%E8%A8%8A%E5%AE%89%E5%85%A8%2820140428%29.pdf#page=143",
    "sourceLabel": "政府檔案管理教材所列臺灣網路認證簽發之歷史信用卡SET憑證"
  },
  "ex-control-49-1-37": {
    "text": "銀行法遵單位下設防制洗錢及打擊資恐專責單位時，法遵單位主管可監督、指揮該單位。並非一般法遵主管可以因此指揮獨立稽核或全行所有業務部門。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=newlaw%2F202207281647060.pdf&filedisplay=1110272121%E4%BF%AE%E6%AD%A3%E5%BE%8C%E5%95%8F%E7%AD%94%E9%9B%86.pdf&flag=doc#page=4",
    "sourceLabel": "金管會《銀行內部控制及稽核制度實施辦法》111年問答集Q9"
  },
  "ex-control-49-1-47": {
    "text": "第49期在115年3月舉行，適用114年7月10日生效的二百萬元合計上限。信用卡部分算實際循環信用餘額，不是整張卡的核定額度；不要再用舊令的一百萬元。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031128/ch04/type2/gov36/num12/Eg.htm",
    "sourceLabel": "金管會114年7月10日金管銀法字第11402720286號令"
  },
  "ex-control-49-2-11": {
    "text": "提存到法院不是把證券變成定期存款。證券的本金或息票一到期，涉及請求兌付及依提存程序管理款項，不能一概說辦理「續存」。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010047",
    "sourceLabel": "《集中保管有價證券之提存及其償還金替代證券孳息代為受取辦法》"
  },
  "ex-control-49-2-33": {
    "text": "存證信函是證明曾寄出請求的方式，不是單靠寄信就能維持時效中斷。構成民法第129條的請求時，依第130條仍須於六個月內起訴或採同效程序，否則視為不中斷；原題按只有寄信作答。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=B0000001",
    "sourceLabel": "《民法》第129、130條（請求的時效效果）"
  },
  "ex-control-49-2-35": {
    "text": "貨物是先靠擔保書提走的，正本海運提單後到時，要拿來向船公司換回先前的擔保提貨書，解除銀行的保證責任。只將文件存卷不會使擔保自動結束。",
    "source": "https://service.tabf.org.tw/FBS/Doc/Preview/70582.pdf#page=4",
    "sourceLabel": "金融研訓院《擔保提貨》實務，第4頁"
  },
  "ex-control-49-2-66": {
    "text": "「客戶直接推介客戶」雖有直接二字，實際上是由第三方轉介。題目用銀行自有銷售人員或管道接觸客戶來區分直接銷售，不能只看推薦動作是否當面發生。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380200",
    "sourceLabel": "《金融機構作業委託他人處理內部作業制度及程序辦法》直接執行與委外（原則對照）"
  },
  "ex-control-49-2-70": {
    "text": "題目問「不是常見缺失」。例外比率低可出自嚴格執行授信規則，本身不是警訊；反而是目標市場錯誤、定價太低、情境變化未納入，會讓整個產品的風險與收益估算失真。",
    "source": "https://www.bis.org/publications/202504-guidelines-principles-management-credit-risk",
    "sourceLabel": "巴塞爾銀行監理委員會《信用風險管理原則》"
  },
  "ex-control-46-2-33": {
    "text": "這是授信發生後的送保期限，不是客戶等基金審查的時間。對以開狀成立的送保授信，按開狀後的七個營業日計，並逐筆填送通知單；不是七個曆日。",
    "source": "https://www.smeg.org.tw/basic/?code=node3363&func=node&join=3363&mode=download&path=NOS4jeS6pOS7mOWCmeWEn%282BasvumgheS9nOalreimgem7nuS7i%282Be0ueWPiuahiOS%282Bi%282Bino%282BaekF8yMjA4MTIwNjExMjE%283D.pdf#page=65",
    "sourceLabel": "信保基金承辦業務講習：送保期限"
  },
  "ex-control-46-2-66": {
    "text": "消費金融不等於短期周轉。房貸以個人消費或住宅需求為目的，還款期可以是中長期；所以不能用「大多是短期融資」界定整類商品。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380001",
    "sourceLabel": "《銀行法》第5條、第12-1條、第38條（放款期限與住宅授信）"
  },
  "ex-control-46-2-69": {
    "text": "外訪催收應辨認當事人、表明身分並依法說明來意。觀察門外物品至多是推測是否有人在家，既不能確認是債務人，也不能用來合理化侵擾隱私或向第三人催討。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=14&lsid=FL040528",
    "sourceLabel": "《金融機構作業委託他人處理內部作業制度及程序辦法》第14條催收規範"
  },
  "ex-control-47-2-70": {
    "text": "個案依董事會授權額度由有權人員核准轉銷，之後彙報董事會備查。董事長個人不等同董事會，題目把兩者互換才是錯；外國信用卡公司另有依總公司授權辦理的規定。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000075736",
    "sourceLabel": "《信用卡業務機構管理辦法》第32條歷史修正對照"
  },
  "ex-control-47-2-71": {
    "text": "消費貸款通常靠借款人後續收入還款，不像某些交易融資，能在出售貨物或收到該筆應收款後，用原交易收入自動還清。錯的是把消費金融概括為「多具自償性」，不是說它不可能是中長期。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380001",
    "sourceLabel": "《銀行法》第5條、第12-1條、第38條（放款期限與住宅授信）"
  },
  "ex-control-48-2-54": {
    "text": "舊投顧業行為準則對經手人員的個人交易設三十日間隔，避免在掌握客戶與市場資訊時做短線交易。得事前書面報准的例外，不表示可以利用未公開資訊。",
    "source": "https://www.selaw.com.tw/Chinese/RegulatoryInformationResult?releaseDate=2021-07-14&sysNumber=LW10825703",
    "sourceLabel": "投信投顧公會《證券投資顧問事業從業人員行為準則》（110年版）"
  },
  "ex-control-49-1-16": {
    "text": "這題考的是網際網路低風險交易中的非約定轉入帳戶。銀行公會基準的這一級限額，按每一帳戶分成單筆五萬、每日累計十萬、每月累計二十萬元，沒有半年三十萬元這一層。不要把這三個數字套到所有轉帳類型。",
    "source": "https://www.trust.org.tw/upload/1120001034-0-2.pdf#page=46",
    "sourceLabel": "金融機構辦理電子銀行業務安全控管作業基準（112年修正說明表）"
  },
  "ex-control-45-1-47": {
    "text": "統一發票是交易憑證，不是交貨或履約已發生的充分證明。銀行以交易融資時應核對交易背景與單據，不應僅因有發票就免查，否則會把融資建立在可能不存在的交易上。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "中央銀行《銀行業辦理外匯業務作業規範》第3點（交易單據審核原則對照）"
  },
  "ex-control-47-2-8": {
    "text": "工作底稿和自行查核報告要能互相追溯。實際查閱與取證的人才作成報告；內部稽核單位可以覆核，但不會因為有覆核權就取代自行查核人員。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006638",
    "sourceLabel": "《銀行內部控制及稽核制度實施辦法》歷史自行查核規定"
  },
  "ex-control-48-2-18": {
    "text": "籌備處印鑑不能只刻正式公司全銜。銀行公開開戶程序要求大章帶有「籌備處」字樣，以區分公司設立前收存股款的帳戶，和設立後的正式公司帳戶。",
    "source": "https://service.ctbcbank.com/FAQ/Page01?kmid=4617",
    "sourceLabel": "中國信託《公司戶（籌備處）開戶要帶什麼文件》"
  },
  "ex-control-48-2-64": {
    "text": "題中是「繳既有信用卡帳款」，不是在超商刷卡消費或代收水電費；考的是超商通路每筆兩萬元的上限。發卡行可提供其他繳款方式，不能把超商上限當成一整期帳款上限。",
    "source": "https://card.ubot.com.tw/eCard/payment/",
    "sourceLabel": "聯邦銀行信用卡繳款條碼：超商通路金額"
  },
  "ex-control-45-2-65": {
    "text": "銀行自己用臨櫃或專員接觸客戶，和由車商替銀行接觸購車客戶，是不同的通路。車商是外部介紹或合作通路，不是銀行自己直接銷售；最後的核貸仍是銀行責任。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380200",
    "sourceLabel": "《金融機構作業委託他人處理內部作業制度及程序辦法》消費貸款行銷委外"
  },
  "ex-control-47-2-78": {
    "text": "開戶必備文件先確認誰有權下單、簽樣和交易契約，不能把法人財報和這些授權文件混成同一用途。財報可以在了解客戶、做授信及評估風險時徵提；題目不是說銀行無須審視財務。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380247",
    "sourceLabel": "《銀行辦理衍生性金融商品業務內部作業制度及程序管理辦法》客戶審查與契約"
  },
  "ex-control-45-2-46": {
    "text": "員工持股信託可由受託人透過一個信託專戶集中下單，但要能查出各別員工的提存與可領回權益，不能只記全體員工合計部位。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000265&media=print",
    "sourceLabel": "金管會公開發行公司內部人自員工持股信託專戶領取財產函"
  },
  "ex-control-48-2-32": {
    "text": "現金流量預估用於評估何時會有資金以及如何還貸，實務依授信用途、授審標準和借戶風險徵提。題目錯在把「逾一億元」寫成一律適用的法定條件。",
    "source": "https://www.bis.org/publications/202504-guidelines-principles-management-credit-risk",
    "sourceLabel": "巴塞爾銀行監理委員會《信用風險管理原則》"
  }
});

// Individually verified explanations, round 13: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-2-8": {
    "text": "資產收益率比較獲利和投入資產，回答「資產能賺多少」，不是「資產用得多快」。後一種問題才看存貨、應收帳款或總資產週轉率。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-42-2-9": {
    "text": "每一元資產帶來多少銷貨淨額，是總資產週轉率的概念；比較一整年的表現時，證交所公式以平均資產總額作分母。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-42-2-23": {
    "text": "墊付客票是將既有賒銷產生的應收款提早變現。估額時可看應收票據、應收帳款與銷貨，存貨尚未賣出，不能直接當成這筆客票的融資基礎。",
    "source": "https://www.sunnybank.com.tw/net/Page/Tmenu/355",
    "sourceLabel": "陽信銀行｜墊付國內票款融資與額度"
  },
  "ex-credit-42-2-26": {
    "text": "通知行代理辦理承兌，並未把開狀行的到期付款責任移走。一銀原始申請書仍列開狀單位為付款人；此題應向開狀銀行提示。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-42-2-27": {
    "text": "先有賣方依信用狀交貨，才由身為受益人的賣方簽發匯票並提示文件；買方負責申請開狀，並不是匯票的簽發人。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-42-2-30": {
    "text": "本題問誰在票券制度上受委託擔任付款人，不是問哪家銀行保證本票。集保結算所統一擔任付款人，再委託指定銀行處理不同幣別的兌償。",
    "source": "https://www.tdcc.com.tw/portal/zh/bonds/openChangeAccountQA",
    "sourceLabel": "集保結算所｜商業本票到期兌償及擔當付款人"
  },
  "ex-credit-42-2-31": {
    "text": "損益表按權責基礎處理收入及費用，未必等於實際收付；現金流量表才按營業、投資、籌資分列期間內現金及約當現金的變動。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-42-2-32": {
    "text": "發放現金股利會實際把現金支付給股東，所以是「資金去路」。題目未問現金流量表分類；不要把這點誤背成所有報表都只能將股利列在同一類。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-42-2-33": {
    "text": "還短期借款本金會減少對資金提供者的負債，不是付供應商貨款。IAS 7 把償還借款列為籌資活動，借款期間長短不改變這個區分。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-42-2-38": {
    "text": "折舊會減少帳上盈餘，這期卻未因此支付現金；間接法計算現金流時要調整。因此虧損不必然等於沒錢還款，但仍須核實現金收支。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-42-2-39": {
    "text": "如果用於重大交通建設、配合政府政策且經金管會核准，促參法第31條允許排除包括銀行法第33條之3在內的額度限制。不是所有 BOT 案都自動豁免。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=31",
    "sourceLabel": "促進民間參與公共建設法第31條"
  },
  "ex-credit-42-2-44": {
    "text": "進口商將來要付外幣，可以先約定買入匯率；出口商將來會收外幣，可以先約定賣出匯率。鎖定的是匯率，不會一併消除買賣對方違約的風險。",
    "source": "https://www.cotabank.com.tw/web/exchange/",
    "sourceLabel": "三信商業銀行｜遠期外匯業務"
  },
  "ex-credit-42-2-45": {
    "text": "出口押匯是出貨後，拿匯票及運送等單據向銀行要求墊款；備料、生產等出貨前的資金需求則另屬出口前週轉金。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/0455f294-65e7-4d15-af37-3e3c1437d3a9#page=1",
    "sourceLabel": "臺灣銀行｜出口押匯貼現申請書"
  },
  "ex-credit-42-2-46": {
    "text": "CIP 的賣方除負擔約定地點前的運送費用，也須依約取得貨物保險。由誰投保與貨損風險何時移轉是不同的問題，不能由保費出誰的口袋來推定。",
    "source": "https://iccwbo.org/business-solutions/incoterms-rules/",
    "sourceLabel": "ICC｜Incoterms 2020 交貨條件及保險"
  },
  "ex-credit-42-2-49": {
    "text": "此題指狹義「國外應付帳款外匯融資」，常見款項來自進口託收或 O/A。L/C 本身有開狀及其項下融資，是另一類；不等於信用狀交易不能融資。",
    "source": "https://www.hwataibank.com.tw/enterprise/loan02-03-01/",
    "sourceLabel": "華泰銀行｜國外應付帳款外匯融資"
  },
  "ex-credit-42-2-51": {
    "text": "光票不附商業運送單據。出口押匯的匯票是連同信用狀所要求的出貨單據送銀行，不能因匯票也是一張票就把它當作光票。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/0455f294-65e7-4d15-af37-3e3c1437d3a9#page=1",
    "sourceLabel": "臺灣銀行｜出口押匯貼現申請書"
  },
  "ex-credit-42-2-52": {
    "text": "賣方同意延期，開狀行承兌但未即時墊付；題庫所用舊式分錄借記「應收承兌票款」，用來記錄日後對進口商的債權。央行原標準分錄函已於110年停止適用，不是現行強制分錄。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/173?soid=7624",
    "sourceLabel": "中央銀行｜賣方遠期信用狀舊式分錄（停止適用）"
  },
  "ex-credit-43-2-1": {
    "text": "流動與速動比率看近期能否清償；負債與長期資金比率看資金結構；週轉率看營運效率；報酬率再看獲利。四個角度合看，才不會把有利潤誤認為有現金。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-43-2-4": {
    "text": "分子是自己投入或累積的資本，分母是全部資金，量的是資產有多少由自有資金支持，屬財務結構；看是否有獲利須另查損益與報酬率。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-43-2-13": {
    "text": "負債比股東權益少，不能僅憑比值低於100％就判為財務結構差。這個比率看槓桿，不是看借款是否逾期，也不能不問產業與期限就定優劣。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-43-2-14": {
    "text": "存貨週轉率以銷貨成本相對於平均存貨，衡量商品從存放到賣出的速度；與能不能償付下個月的帳單不是同一指標。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-43-2-19": {
    "text": "促參法主管機關是財政部，不是金管會。主管整體制度的機關，與原則上代表個別建設辦理招商、簽約的主辦機關，要分開判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=5",
    "sourceLabel": "促進民間參與公共建設法第5條"
  },
  "ex-credit-43-2-26": {
    "text": "客票應來自借款戶真實銷貨或提供服務形成的應收款。由購貨人開給借款戶的票符合此方向；借款戶自己的票不是客票。",
    "source": "https://www.megabank.com.tw/corporate/loan/corp-loan/working-capital-loan/check-loan",
    "sourceLabel": "兆豐銀行｜客票融資及實際交易憑證"
  },
  "ex-credit-43-2-27": {
    "text": "應付票據是企業要付給別人的債，不能當欠企業的客票。評估墊付額度時比較貼近的基礎是賒銷與應收款。",
    "source": "https://www.sunnybank.com.tw/net/Page/Tmenu/355",
    "sourceLabel": "陽信銀行｜墊付國內票款融資與額度"
  },
  "ex-credit-43-2-28": {
    "text": "商品銷售與提供服務是企業日常營業，收到這些款項就是營業現金流入；出售設備或向銀行借款則分屬投資、籌資。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-43-2-30": {
    "text": "有些賒銷直接形成應收帳款，有些拿到遠期票據。墊付款用來填這段收現空窗，兩個應收科目都能用來推估合理額度。",
    "source": "https://www.sunnybank.com.tw/net/Page/Tmenu/355",
    "sourceLabel": "陽信銀行｜墊付國內票款融資與額度"
  },
  "ex-credit-43-2-31": {
    "text": "設備投資貸款主要看投產後的營業現金能否還款。題目的「盈餘及折舊」是從盈餘加回未付現的折舊作粗估；折舊本身不是一筆收到的錢。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-43-2-33": {
    "text": "原料供應商通常向借戶收貨款，不是借戶銷貨後的應收對象。若票據是供應商開出，須核對是否確有另一筆銷貨或服務交易，不能因彼此有往來就照墊。",
    "source": "https://www.megabank.com.tw/corporate/loan/corp-loan/working-capital-loan/check-loan",
    "sourceLabel": "兆豐銀行｜客票融資及實際交易憑證"
  },
  "ex-credit-43-2-35": {
    "text": "這張遠期匯票經通知行代為承兌後，到期仍找開狀銀行付款。可從一銀申請書看出，匯票指定的付款人是開狀單位，不是轉知或代收文件的單位。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-43-2-37": {
    "text": "公司可在賒銷時認列收入，但客戶未付，現金可能已先拿去買料、付薪或還債。現金流量表可查出現金卡在營業週轉、投資或籌資的哪一段。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-43-2-39": {
    "text": "在約定期間內先取用額度，償還後可按契約再動用，才叫循環。分批撥款若規定還款後不能再借，並不是同一回事。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款及循環動用"
  },
  "ex-credit-43-2-40": {
    "text": "一銀公開的國內匯票付款／承兌申請書，留有信用狀申請人與受益人的簽署處。買方申請開狀、賣方提示履約文件，兩個角色都參與此題的申請程序。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-43-2-42": {
    "text": "臺銀公開出口押匯申請書約定國外拒付時，出口商仍須清償銀行代墊本金與利息。就本題的一般有追索押匯而言，銀行先墊付再向外收款，不是無追索買斷。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/0455f294-65e7-4d15-af37-3e3c1437d3a9#page=1",
    "sourceLabel": "臺灣銀行｜出口押匯貼現申請書"
  },
  "ex-credit-43-2-43": {
    "text": "光票不附貿易運送單據，買入光票屬匯兌業務；進口授信則對應開狀、進口付款或擔保等進口交易的資金需要。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯業務分類及條件"
  },
  "ex-credit-43-2-51": {
    "text": "O/A 是賣方先交貨，在約定日期請買方付款。本題是「應付」帳款一側：買方亦即進口商向銀行借款，將錢付給海外賣方。",
    "source": "https://www.hwataibank.com.tw/enterprise/loan02-03-01/",
    "sourceLabel": "華泰銀行｜國外應付帳款外匯融資"
  },
  "ex-credit-44-2-3": {
    "text": "流動比率包含存貨，速動比率把存貨與預付款等扣掉。若前者高、後者低，存貨占很大一部分是合理解釋，但不是唯一可能。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-44-2-8": {
    "text": "應收帳款週轉率高，通常代表相對營收而言未收帳款較少、收款較快。此為經營效能指標，解讀仍應與同產業、同期的信用條件比較。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-44-2-24": {
    "text": "戰爭可能中止進口或匯款，即使交易對方願意付款也無法完成。因此本題是國家風險，而不是單一客戶失去還款能力。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "輸出入銀行｜輸出保險政治危險"
  },
  "ex-credit-44-2-25": {
    "text": "承兌或付款要核對的是信用狀指定的交貨和交易文件，例如匯票、發票；公司登記文件可用於建檔，但不是本題所指逐筆必交的信用狀單據。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-44-2-30": {
    "text": "賣方已完成交易但還沒收款，由賣方委託銀行承兌匯票，再用承兌匯票取得週轉資金。判斷重點是誰提出委託，不是誰最終付貨款。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜保證及票據承兌"
  },
  "ex-credit-44-2-32": {
    "text": "應收帳款增加代表一部分已列入損益的收入尚未收現，間接法要扣除這個增加額。這是營業現金流的減項，並非收款當下另付了一筆錢。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-44-2-34": {
    "text": "放款期間較長，銀行須知道企業各期間真正有多少錢可還本付息；現金流量表呈現是從營業取得，還是靠借款或處分資產取得，不能只看帳上獲利。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-44-2-44": {
    "text": "銀行看出口商已裝運的貨及單據，再代墊尚未收回的出口貨款；融資理由已由出貨前的備料變成出貨後的收款空窗。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/0455f294-65e7-4d15-af37-3e3c1437d3a9#page=1",
    "sourceLabel": "臺灣銀行｜出口押匯貼現申請書"
  },
  "ex-credit-44-2-45": {
    "text": "出口商交貨後持有對海外買方的應收帳款，銀行承購債權會使出口商較早收回資金；這是出口端融資，不是代進口人付應付帳款。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯業務分類及條件"
  },
  "ex-credit-44-2-46": {
    "text": "預購外匯是先訂未來交割匯率，沒有因此取得一筆借款。個別銀行可能核給衍生性商品交易額度，但不因此把遠匯本身變成外匯放款。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯業務分類及條件"
  },
  "ex-credit-44-2-51": {
    "text": "可轉讓海運提單的正本有控制提貨的功能，銀行持有正本時較能掌握貨物；不是每一張海運單據都能轉讓，海運貨運單與可轉讓提單須分清。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0070002&flno=60",
    "sourceLabel": "海商法第60條｜載貨證券準用民法提單規定"
  },
  "ex-credit-44-2-52": {
    "text": "受理出進口廠商登記的是經濟部國際貿易主管機關，早期名稱為國際貿易局，現為國際貿易署；現行辦法也已改用「出進口廠商登記辦法」名稱。",
    "source": "https://law.moea.gov.tw/LawContent.aspx?id=FL011367",
    "sourceLabel": "經濟部｜出進口廠商登記辦法"
  },
  "ex-credit-44-2-53": {
    "text": "從 FOB 改為 CIF 加入了賣方投保及提供保險證明的義務。若信用狀改了交易條件卻未反映保險文件要求，開狀銀行不能依題意就此同意。",
    "source": "https://iccwbo.org/business-solutions/incoterms-rules/",
    "sourceLabel": "ICC｜Incoterms 2020 交貨條件及保險"
  },
  "ex-credit-45-2-5": {
    "text": "短期是否付得出款，先比對近期可變成現金的流動資產，以及近期要清償的流動負債；流動比率及速動比率都從這兩類項目出發。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-45-2-16": {
    "text": "存貨還需經銷售，有時還要等客戶付款，和現金或可直接收回的款項不同。算速動資產時會從流動資產中扣除存貨。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較e點通｜比率與公式"
  },
  "ex-credit-45-2-22": {
    "text": "現金增資是股東將資金投入企業，使權益改變，流入列在籌資。企業拿這些錢買設備或持有長期投資時，才另發生投資現金流。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-45-2-24": {
    "text": "存貨大增表示錢先用在貨上，應收帳款大增表示帳上的銷貨還沒收到錢。在其他條件相同下，兩者都會拉低實際營業現金流。",
    "source": "https://www.ardf.org.tw/ifrs/ias7.pdf",
    "sourceLabel": "會計研究發展基金會｜IAS 7 現金流量表"
  },
  "ex-credit-45-2-32": {
    "text": "本題以「即期」區別遠期：合格單據提示後辦付款，不是先承兌遠期匯票再等到期。因此承兌不是題目所問即期業務項目。",
    "source": "https://www.dbs.com.tw/sme-zh/trade/import-services/letters-of-credit-issuance",
    "sourceLabel": "星展銀行｜即期與遠期信用狀的付款差異"
  },
  "ex-credit-45-2-35": {
    "text": "一銀舊式表單把信用狀申請人與受益人都列入簽署；僅有賣方簽匯票，不能和雙方簽付款／承兌申請書混為一談。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-45-2-41": {
    "text": "政府因外匯短缺下令限制對外付款，縱使借款人有本國貨幣也匯不出去。限制來源是國家政策與外匯供給，而不是單戶的還款意願。",
    "source": "https://www.eximbank.com.tw/zh-tw/BankService/ECI/Pages/MLTECI.aspx",
    "sourceLabel": "輸出入銀行｜中長期輸出保險與匯兌管制"
  },
  "ex-credit-45-2-42": {
    "text": "銀行承購出口交易的應收帳款，可讓出口廠商先取得資金，由銀行之後收取貨款；不像單純通知信用狀或辦理匯款，涉及融資。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯業務分類及條件"
  },
  "ex-credit-45-2-44": {
    "text": "外幣保證先由銀行承諾，客戶未履約才可能要代付；不像貸放一開始就撥出資金。銀行法仍把保證列在授信範圍內，故歸為間接授信。",
    "source": "https://www.ba.org.tw/FileDownload/Download?FileId=3d632de6-67f3-4f44-9879-b7d90e3c5433&FileName=%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711211.pdf#page=6",
    "sourceLabel": "銀行公會會員授信準則｜間接授信"
  },
  "ex-credit-45-2-47": {
    "text": "出口信用狀週轉金用來支應接單後、出貨前的採購或製造支出；與裝船後拿運送單據押匯墊款的時點不同。",
    "source": "https://www.taipeistarbank.com.tw/DepositExchange/ImportExportExchanxes",
    "sourceLabel": "瑞興銀行｜出口押匯及出口前信用狀融資"
  },
  "ex-credit-45-2-54": {
    "text": "本題以銀行持有可轉讓海運提單正本的典型情形作比較：貨物交付須核對提單，便於銀行掌握提貨。傭船提單還牽涉傭船契約，不宜把本題答案推成所有海運單據都等同擔保。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0070002&flno=60",
    "sourceLabel": "海商法第60條｜載貨證券準用民法提單規定"
  },
  "ex-credit-46-2-25": {
    "text": "買方委託銀行承兌，是要讓賣方接受延後付款，以週轉支應真實採購。銀行仍須理解買方如何靠日常營業收現來兌付，這也是題目將審查比照一般營運週轉金的理由。",
    "source": "https://law.banking.gov.tw/chi/flaw/FLAWDOC01.aspx?lno=15&lsid=FL006378",
    "sourceLabel": "銀行法第15條｜匯票承兌與實際買賣或勞務"
  },
  "ex-credit-46-2-27": {
    "text": "工程採購的保證是處理投標、履約、保固或預付款返還風險；發行公司債保證擔保的是債券發行人的債務，不因承包工程而生。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&lang=1&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-46-2-37": {
    "text": "一銀公開申請書以受益人簽發的匯票檢附發票等文件請款。即期是付款時點，不是文件減免；只送一張統一發票不能滿足題目所指的信用狀條件。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-46-2-39": {
    "text": "本金寬限期暫不攤還本金，不等於不用付款。以土銀公開還款方式為例，期間仍依約繳息，期滿才開始按約攤還本息。",
    "source": "https://www.landbank.com.tw/Calculate/Repayment",
    "sourceLabel": "土地銀行｜本金寬限期的貸款還款方式"
  },
  "ex-credit-47-2-24": {
    "text": "賣方已完成交易並取得遠期應收債權；承兌和貼現雖然形式不同，都要核實交易及到期收款可能性，所以題目把兩者的徵審重點並列，並非說承兌本身就是貼現。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜保證及票據承兌"
  },
  "ex-credit-47-2-36": {
    "text": "通知行可受委託處理承兌，題目問的卻是到期向誰取款。匯票以開狀行為付款人時，應向開狀銀行提示。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-48-2-21": {
    "text": "承兌後銀行對合法執票人負有到期付款責任。銀行尚未撥款不代表信用風險就必然低於一般放款，風險仍取決於交易、客戶及擔保。",
    "source": "https://law.banking.gov.tw/chi/flaw/FLAWDOC01.aspx?lno=15&lsid=FL006378",
    "sourceLabel": "銀行法第15條｜匯票承兌與實際買賣或勞務"
  },
  "ex-credit-39-1-2": {
    "text": "反面承諾是依銀行法限定資格來辦，不是登記為公司便當然可以提供。題目選項把特定對象擴成所有公司，漏掉法定身分限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=30",
    "sourceLabel": "銀行法第30條"
  },
  "ex-credit-39-1-31": {
    "text": "商業本票保證另有徵取查核簽證財報的要求。即使公司總授信未達一般三千萬元門檻，也不能把一般徵提門檻理解成這類案件的免件條款。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-39-1-46": {
    "text": "子銀行是受另一金融機構控制的銀行，兩者是不同法人。分行通常仍是總行的營業單位，沒有因另設營業處所而成為受控制的另一家銀行。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=Q0040004",
    "sourceLabel": "臺灣地區與大陸地區金融業務往來及投資許可管理辦法"
  },
  "ex-credit-39-2-1": {
    "text": "擔保品要能在違約時變現，價格又不能大幅滑落。股票收益高並不保證容易出售或售價穩定，所以價格波動特別大不是偏好接受的理由。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-2": {
    "text": "安全性、流動性與公益性之外，還會考量收益性和成長性。這五項不是借款人、資金用途等「五P」的個案徵審要素，兩套分類用在不同層次。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-9": {
    "text": "題目列的職稱中，襄理本身不等同於認定為銀行負責人的法定身分。實際是否負責管理事務、有無對外簽署或訴訟權限，仍要依主管機關解釋，不可只看職銜。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL003743",
    "sourceLabel": "金管會｜銀行法第32至33條之2利害關係人授信解釋令"
  },
  "ex-credit-39-2-19": {
    "text": "新環保規定可能使原有製程不能再用、須添設備或重申許可，觸發來源是外部的法律規範。不是因為市場需求下降，也不是因為公司內部操作出錯。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-24": {
    "text": "為重大投資開發案所需的資金，銀行要看整體計畫與未來回收安排，屬計畫性貸款。它不是企業每天進貨及收帳之間反覆運用的短期週轉資金。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-25": {
    "text": "可行性審查先問計畫能不能蓋成、能不能賣，以及所得是否足以償債。契約日後如何變更條件是管理或協商問題，不是判斷投資當時是否可行的同一項目。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-26": {
    "text": "透支是用於帳戶短期缺口，契約額度通常在一年內重新檢視。這是業務上的通常安排，不表示每次動用都可自由拖到一年，也不是法定所有銀行一律不能另約。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-27": {
    "text": "聯貸的獨立義務是各行按自己的承諾負責，其他銀行未撥款時不因此自動由其代補。各行是否提出擔保要求則是信貸決策，不是「獨立義務」本身的定義。",
    "source": "https://www.lma.eu.com/news-publications/lma-guides?itemid=1&search_str=facility+agreement",
    "sourceLabel": "Loan Market Association｜聯貸契約指引"
  },
  "ex-credit-39-2-33": {
    "text": "產品賣得出去、售價或銷售率可達到預估，才可能產生用來付貸款的現金。因此市場與產品的分析落在 Payment（還款財源），不只是借戶品行或誰來提供保證。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-37": {
    "text": "承兌讓銀行承擔票據到期付款的信用責任，以支援具體買賣。這能填補交貨與付款的短期時間差，有交易性與週轉性，並非用來長期支應新廠房。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5-2",
    "sourceLabel": "銀行法第5-2條"
  },
  "ex-credit-39-2-41": {
    "text": "進口設備會使用多年，付款後要靠投產所形成的現金流逐期清償。題目的中長期外幣融資用途是購買機器，而不是付一輪進口原物料貨款。",
    "source": "https://www.eximbank.com.tw/zh-tw/FAQ/Loans/CTEC/Pages/default.aspx",
    "sourceLabel": "輸出入銀行｜出口融資業務問答"
  },
  "ex-credit-39-2-46": {
    "text": "交易對手即使有意付款，也可能因所在國外匯不足、管制匯出或限制外債支付而付不出來。損失來源是該國的措施或情勢，屬國家風險，不同於單純買方信用不佳。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "輸出入銀行｜輸出綜合保險：商業與政治危險"
  },
  "ex-credit-39-2-49": {
    "text": "機器投入使用後，較理想的是由本業營運賺到的現金分期還款。融資現金流入通常是借新錢或增資，不能當成該設備具持續償債能力的主要證明。",
    "source": "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2022/issued/part-a/ias-7-statement-of-cash-flows.pdf",
    "sourceLabel": "IAS 7 現金流量表"
  },
  "ex-credit-39-2-51": {
    "text": "本題依當時機關名稱作答，出進口廠商向原國際貿易局辦理登記。機關改制後業務由國際貿易署承接；仍不可把公司本身的設立登記與廠商出進口登記視為同一件事。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0090006&flno=2",
    "sourceLabel": "出進口廠商登記辦法第2條"
  },
  "ex-credit-39-2-60": {
    "text": "經銷商周轉金是提供經營商家購進商品、配置存貨的資金，不是提供個人購買商品或支付生活開支。辨別消費貸款時，應先看申請人使用資金的目的。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-63": {
    "text": "股票設質或信用交易比率越高，迫售時越可能出現價格壓力，銀行擔保品也可能不好變現。這不是提高貸放成數的理由，反而應檢視集中與價格波動。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-68": {
    "text": "債務人財產不明時，可以先尋求法院命其報告財產等調查。拘提須符合另外的法定要件，不能僅因已查不到財產就直接作為第一步。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=20",
    "sourceLabel": "強制執行法第20條"
  },
  "ex-credit-40-1-2": {
    "text": "算擔保品的放款值，重點是該物可以賣多少、能不能迅速賣掉，以及先順位權利會扣掉多少。擔保品提供人的個人信用要另評估，不能直接加進物的放款價值。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=37",
    "sourceLabel": "銀行法第37條"
  },
  "ex-credit-40-1-3": {
    "text": "主管機關界定的授信職員，要看有沒有該筆授信的最後決定權。單純辦保管箱的員工不是這一類，配偶也不因這份工作就受該條利害關係放款限制；若另具其他關係則另論。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL003743",
    "sourceLabel": "金管會｜銀行法第32至33條之2利害關係人授信解釋令"
  },
  "ex-credit-40-1-26": {
    "text": "第40屆考的是舊電子簽章法：依法應用書面時，符合內容可完整呈現、可供日後取出查驗等條件，且經相對人同意，可以電子文件作成。民國113年修法後對相對人採通知及反對機會的安排，不宜用現行規定回改舊題。",
    "source": "https://www.president.gov.tw/Page/294/34943",
    "sourceLabel": "總統府公報｜電子簽章法舊第4條（90年制定）"
  },
  "ex-credit-40-1-33": {
    "text": "企業中長期計畫的回收跨年度，所以總授信達二億元時，應依徵信準則另外徵取預估財報、現金流等資料，以估算還貸能力。這不是所有短期授信都要先提供的同一門檻。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-1-36": {
    "text": "銀行自行發行的次順位債券和本行的清償能力高度綁在一起。不能拿這種自己負付款義務的次順位金融債券作本行授信擔保品，而以一般第三人發行債券的規矩處理。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006604",
    "sourceLabel": "金管會｜銀行發行金融債券辦法"
  },
  "ex-credit-40-1-38": {
    "text": "題目考關係人授信中用來比較有沒有優惠的法定「授信條件」，包含利率、擔保品與估價、保證人、期限及償還方式等。資金用途雖可在一般審查中考量，但不是這一條列舉的條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380234&flno=3",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法第3條"
  },
  "ex-credit-40-1-46": {
    "text": "同一套兩岸金融往來規則以是否「受控制」區分子銀行。子銀行不是金融機構在外地另設門市的同義詞，控制關係和營業據點是否隸屬要分開。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=Q0040004",
    "sourceLabel": "臺灣地區與大陸地區金融業務往來及投資許可管理辦法"
  },
  "ex-credit-40-2-3": {
    "text": "People 問的是借款戶本身是否可信、經營能力與信用如何。若問借款要做什麼，則是 Purpose；若問靠何種現金還款，則是 Payment。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-10": {
    "text": "依市場上同類產品、客戶可取得的利率或同業水準來訂價，屬市場價格訂價法。它不同於把本行成本加固定利潤，也不同於只依個別客戶需求決定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34-1條"
  },
  "ex-credit-40-2-17": {
    "text": "一次動用不是短期週轉金一概適用的原則。企業如果反覆遇到備料付款而尚未收款的缺口，銀行可依核定條件採額度內循環動用，並非每筆都一次撥滿。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-20": {
    "text": "以客戶交來的票據當融資基礎時，銀行除審借款人，也要辨識發票人及相關票據當事人的付款責任及信用。僅查發票人、完全不看題列背書人的風險，是過度簡化。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-40-2-25": {
    "text": "這裡問透支額度通常的契約安排，約一年以內重新議定或審查。這不等於透支款有一年的免息期；實際使用金額和計息天數另依契約。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-27": {
    "text": "承諾費是銀行保留未動用額度、承諾可依約提供資金的費用。若客戶已動用貸款，則通常對動用本金計息，不是把未動用費和借款利息當一種費用。",
    "source": "https://www.lma.eu.com/news-publications/lma-guides?itemid=1&search_str=facility+agreement",
    "sourceLabel": "Loan Market Association｜聯貸契約指引"
  },
  "ex-credit-40-2-28": {
    "text": "固定長期適合率用非流動資產對照權益及長期負債這些較穩定的資金。長期資產比長期資金還多時，表示可能有部分靠短期資金支應；不是由存貨或毛利率來看。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站｜財務比率"
  },
  "ex-credit-40-2-30": {
    "text": "建造期主要看能不能照規格、預算與期程把工程完成。工程完工開始對外提供服務後才進營運期；有無施工履約疑慮不能留到移轉時才查。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-40-2-35": {
    "text": "中長期貸款到期可能經過數年，只看放款當下的財報無法判定未來每一期有沒有足夠現金。預估未來現金流、還本付息節奏與不利情境，才是此類案件的重點。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-41": {
    "text": "FOB 與 CIF 的差異之一，在於 CIF 由賣方負責取得約定的貨運保險。信用狀改成 CIF 時應相應處理保險單據要求，否則可能無法從提示文件確認保險安排。",
    "source": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
    "sourceLabel": "國際商會｜Incoterms 2020 貿易條件"
  },
  "ex-credit-40-2-42": {
    "text": "若外匯短缺、戰亂或新管制使進口國限制付款，即使進口商本身資力良好，銀行也可能收不到錢。這是國家風險，和交易對手自有現金不足的信用風險不同。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "輸出入銀行｜輸出綜合保險：商業與政治危險"
  },
  "ex-credit-40-2-44": {
    "text": "押標金保證對應投標階段，例如得標後無正當理由不簽約而需沒收押標金。履約保證、保固保證各是後面的階段，不能用來替換前面的投標責任。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-40-2-46": {
    "text": "轉開信用狀如果允許比主信用狀更遲提示，銀行收到供應商單據後，可能已來不及依主信用狀交單收款。實務通常預留整理或更換單據的時間，而不是把後張期限任意拉長。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-40-2-51": {
    "text": "輸出綜合保險是保障出口人出貨後應收款可能無法收回的風險，因此通常由出口商投保。不能因風險可能由進口買方引起，就選進口商為要保人。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "輸出入銀行｜輸出綜合保險：商業與政治危險"
  },
  "ex-credit-40-2-65": {
    "text": "刷卡交易中，商家由收單機構處理請款，發卡機構則管理持卡人端帳務。本題選項將收單與發卡職責對調，不能因卡面印的是發卡機構就說商家直接向它收錢。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=2",
    "sourceLabel": "信用卡業務機構管理辦法第2條"
  },
  "ex-credit-40-2-78": {
    "text": "小額事件對事先以定型化條款約定管轄另有限制，不可直接搬用一般合意管轄。題目在比較簡易與小額程序時，應注意到小額程序有這一特別規定及其例外。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-9",
    "sourceLabel": "民事訴訟法第436-9條"
  },
  "ex-credit-41-1-37": {
    "text": "銀行法把「自用住宅放款」與「消費性放款」並列規範，主管機關解釋在此處也分為不同分類。購房在生活上雖可說是消費，但不等於落入該題採用的法規名詞。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000370",
    "sourceLabel": "金管會｜銀行法第12條之1及第12條之2解釋令（101年）"
  },
  "ex-credit-41-1-38": {
    "text": "貼現以交易產生、未到期的可承做票據先換取資金。把遠期支票一起寫成此處銀行得辦貼現的票據，混淆了可能另以票款融資處理的客票與貼現。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380030",
    "sourceLabel": "銀行辦理票據承兌、保證及貼現業務辦法"
  },
  "ex-credit-41-1-46": {
    "text": "一般外幣貸款不能直接換成新臺幣；規範對實際出口後的外幣貸款設例外。題目的「出口後」是分界，不是申請時登記用途為出口就可以在出貨前兌換。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "央行｜銀行業辦理外匯業務作業規範（111年版）"
  },
  "ex-credit-41-1-47": {
    "text": "提高信用卡循環信用利率，原則上須提前六十日以顯著方式通知，不是三十日。若是依既定浮動指標調整的例外要另看條文，不能從例外倒推出一般只需三十日。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=41",
    "sourceLabel": "信用卡業務機構管理辦法第41條"
  },
  "ex-credit-41-2-1": {
    "text": "企業自己已有良好財務結構，能在業務波動時承受損失，因此是內部債權保障。保證人或提供抵押品等另加的安排，不能與借款戶本身的償債條件混為同一類。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-6": {
    "text": "有中小企業規模資格只是起點，還要看基金對產業的排除或個別方案條件。金融及保險業不是題目所指的一般送保對象，不能只憑人數或資本額通過就決定受理。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/1/1?NodeId=58",
    "sourceLabel": "中小企業信用保證基金｜保證對象"
  },
  "ex-credit-41-2-11": {
    "text": "銀行法把商業銀行與專業銀行各自設章規範。商業銀行縱有特別擅長的授信項目，仍不等同於法律依特定專業業務分類的專業銀行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=87",
    "sourceLabel": "銀行法第87條"
  },
  "ex-credit-41-2-13": {
    "text": "一般企業信用保證支援合資格企業的營運或投資融資，不是拿來承保個人日常消費。即使是企業主以個人名義借款，也不能只憑身分把消費支出列為企業送保。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/1/1?NodeId=58",
    "sourceLabel": "中小企業信用保證基金｜保證對象"
  },
  "ex-credit-41-2-26": {
    "text": "對這題指定的公開發行股票公司，無擔保公司債總額以資產扣負債後餘額的二分之一為限。先扣負債再乘比率，不是直接以全部資產乘五成。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=247",
    "sourceLabel": "公司法第247條"
  },
  "ex-credit-41-2-32": {
    "text": "規定借款期間內應持續保持一定負債比或其他財務比率，是契約上的限制條款。它不是貸款撥付當天的一次性證明，還要在貸款存續中持續檢查。",
    "source": "https://www.eba.europa.eu/activities/single-rulebook/regulatory-activities/credit-risk/guidelines-loan-origination-and-monitoring",
    "sourceLabel": "歐洲銀行管理局｜貸款條件與契約承諾監控"
  },
  "ex-credit-41-2-36": {
    "text": "墊付遠期票款時，不只審查借款人及票據是否源自真實交易，也要評估票據債務人到期有無付款能力。只看借款人，就漏掉原應回收票款的來源。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-41-2-42": {
    "text": "用主信用狀另為供應商開一張信用狀，可以分開國外買方及國內供應商看到的資料。目的之一是避免把原買主身分及買賣條件直接交給供應商。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-41-2-43": {
    "text": "變更信用狀金額等於改變開狀銀行承擔的付款上限，授信額度的已動用數額也應重新登錄。只更正聯絡資訊而不改負擔金額，不能用同一理由增加額度。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會｜信用狀統一慣例 UCP 600"
  },
  "ex-credit-41-2-45": {
    "text": "遠期信用狀的特徵是單據符合條件後，銀行依信用狀安排於約定期限承兌或付款，不必當場即付。是否必須另具匯票要看信用狀，不能因未附匯票便一定排除遠期付款。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-ucp600-rules.htm?AGENT=ICC_CHE",
    "sourceLabel": "國際商會｜信用狀統一慣例 UCP 600"
  },
  "ex-credit-41-2-46": {
    "text": "授信是不是擔保放款，要核對是否具銀行法列舉的擔保方式。只有信用狀與外銷訂單不代表所有案件都已具備該法的擔保，還要看有無符合規定的補充擔保。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-41-2-51": {
    "text": "機器貸款的正常還款財源應是設備投產後所帶來的營運收入。直接把正在使用的進口機器出售，雖可能產生一筆錢，卻通常不是可持續的償還來源。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-61": {
    "text": "點數兌換是附加在刷卡工具上的權益，不是發卡、墊付款、支付或帳單清算本身。附加服務的存在也不表示發卡銀行可任意取消已承諾期間內的優惠。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380055&flno=19",
    "sourceLabel": "信用卡業務機構管理辦法第19條"
  },
  "ex-credit-41-2-62": {
    "text": "消費授信通常依客戶的信用、所得與風險核定額度、利率或條件。產品可用同一流程審查，但同一流程不代表所有客戶都一定取得相同的貸放待遇。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34-1條"
  },
  "ex-credit-41-2-64": {
    "text": "標準化審核查出貸放成數過高或信用有瑕疵時，較高層級另外判斷能否例外承作，稱例外管理。不是把所有異常自動通過，也不是不記錄其原因。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-72": {
    "text": "法院准予拍賣抵押物的裁定，執行效力是對該件擔保物。若還想查封債務人其他財產，應另取得對人債權的執行名義，不能從這個拍賣裁定自行擴張。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=873",
    "sourceLabel": "民法第873條"
  },
  "ex-credit-41-2-75": {
    "text": "基金按照送保契約及代償規定負擔約定的本金等項目。違約金是借款人另外負擔的違約效果，不因銀行將貸款送保就一律隨本金列入基金代位清償。",
    "source": "https://www.smeg.org.tw/basic/?code=node1795&func=node&join=1795&mode=download&path=55u05o6l5L%282Bh55So5L%282Bd6K2JXzIwMDgyMzA5NDYyNQ%283D%283D.pdf#page=4",
    "sourceLabel": "中小企業信用保證基金｜直接信用保證要點"
  }
});

// Individually verified explanations, round 14: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-law-3": {
    "text": "要能辨識信託目的、財產及所要保護的受益對象；受益人不一定須在成立當天逐一指名，但應可依信託內容辨認或符合約定條件。法院在有必要時能另選監察人，所以未指定監察人不當然妨礙成立。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第1、52條"
  },
  "ex-trust-58-law-34": {
    "text": "這是告訴客戶「誰負責管理、虧損由誰承擔、存保是否適用」。銀行的整體經營績效與淨值報酬率，並不屬於本條列出的信託風險告知事項。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=3&lsid=FL006640",
    "sourceLabel": "銀行局｜銀行經營信託或證券業務之營運範圍及風險管理準則第3條"
  },
  "ex-trust-58-law-40": {
    "text": "先由自律規範案件審議會判斷；認有違反時移給業務發展委員會。未按要求說明改善或達到規定情形，再進法規紀律委員會，最後由理事會決議處置。不要把最後決議與前段審議倒過來。",
    "source": "https://acc.trust.org.tw/disciplinefiles/10840389000004.pdf#page=3",
    "sourceLabel": "信託公會｜會員自律公約第16條"
  },
  "ex-trust-58-practice-16": {
    "text": "基金申購與信託管理各有實際服務，可依契約及揭露收費。信託業不因受託下單而擔保本金或最低收益；題列「保證手續費」不是這項基金業務應認列的收費。",
    "source": "https://www.trust.org.tw/upload/109031900000001.pdf#page=113",
    "sourceLabel": "信託公會｜信託報酬及風險揭露應遵循事項第8條"
  },
  "ex-trust-58-practice-58": {
    "text": "外資保管銀行經授權可兼任國內代理人，協助投資登記、證券開戶，並可依規則及授權處理股東會出席。召開基金受益人大會則不是外國股東的保管代理服務。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第10、16、20至23條"
  },
  "ex-trust-58-practice-59": {
    "text": "保管機構可代開戶、收取權息並處理簿帳；但題目限定以「委任」保管，股東會表決權由客戶行使。以信託關係持有資產時，才另外涉及保管機構依信託約定行使。",
    "source": "https://www.trust.org.tw/upload/1084050700001.pdf#page=121",
    "sourceLabel": "信託公會彙編｜全權委託投資操作辦法（出席股東會）"
  },
  "ex-trust-58-practice-69": {
    "text": "保管銀行照指示交割並履行基金資產保管與收益給付；但基金所持股票的表決權須由投信事業依治理及利益衝突規定評估和行使。不是握有保管資產的人就決定怎麼投票。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400078",
    "sourceLabel": "全國法規資料庫｜證券投資信託事業管理規則（股東會表決）"
  },
  "ex-trust-58-practice-70": {
    "text": "五十萬股已超過三十萬股門檻。外國投資人可授權其國內代理人或代表人另指派人員出席，指派書須列明各議案的表決指示；不是一律由外國投資人親自出席或只能通訊投票。",
    "source": "https://www.trust.org.tw/upload/1111231000001.pdf#page=127",
    "sourceLabel": "信託公會彙編｜金管會境外外國機構投資人表決權函令"
  },
  "ex-trust-58-practice-76": {
    "text": "信託名義移轉不表示稅法一律按外觀判定。例如訂約時就已確定的股票盈餘，即使經他益信託交付，也可能依實質認為是委託人的所得，再另考慮贈與，因此不能說有價證券信託一律採形式讓渡課稅。",
    "source": "https://www.trust.org.tw/upload/10330129000001.pdf#page=125",
    "sourceLabel": "信託公會彙編｜財政部台財稅字第10000076610號函"
  },
  "ex-trust-58-practice-79": {
    "text": "分類看的是最初交付新臺幣，所以是金錢信託，不因最後買外國證券而變成有價證券信託。委託人另選國外經理公司，銀行沒有運用決定權，故為特定；獨立設帳則是單獨管理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310028",
    "sourceLabel": "全國法規資料庫｜信託業法施行細則（財產種類及運用權）"
  },
  "ex-trust-58-practice-8": {
    "text": "題目問基金把多少資產投入我國市場，分母是該基金的淨資產價值，當時上限為50％。別和另一條「臺灣投資人買下某境外基金多少比率」混淆；那是不同風險角度及規則。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001414",
    "sourceLabel": "金管會｜境外基金投資我國市場比率之歷史命令"
  },
  "ex-trust-59-law-17": {
    "text": "監察人可為受益人保護信託利益，包括依法聲請法院變更管理方式、增減報酬或對不合法強制執行提起異議。拋棄受益權是讓受益人失去自身利益的處分，不是監察人可依一般保護職權代做的事。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第12、16、17、38、52條"
  },
  "ex-trust-59-law-23": {
    "text": "分行可以留存收款等交易紀錄，但管理或處分信託財產的資料須由信託業務專責部門統籌，報告也由該部門編製。不能把「分行可留交易紀錄」理解為任何部門均可控管信託財產資料。",
    "source": "https://www.trust.org.tw/disciplinefiles/112014932701.pdf#page=2",
    "sourceLabel": "信託公會｜銀行經營信託業務風險管理規範"
  },
  "ex-trust-59-law-4": {
    "text": "拿錢直接還給債權人，通常是清償欠款，沒有要求對方另為某人利益或特定目的管理財產。能認出交付人或這筆錢是什麼，不等於能從行為看出確有成立信託的意圖。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第1條"
  },
  "ex-trust-59-practice-19": {
    "text": "此處要求看法人最近一期經會計師查核或核閱的財務報告，總資產須超過新臺幣五千萬元。衡量的是法人總資產資格，不等於信託帳戶至少須拿五千萬元買這一檔私募證券。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000426",
    "sourceLabel": "金管會｜不動產證券化條例第13條第1項第2款資格令"
  },
  "ex-trust-59-practice-27": {
    "text": "本題是已撥給特定員工的獎助金，計入所得的時點是公司提撥時；把錢留在持股信託內不代表等退休或領回才取得這筆獎助。實務須另分辨尚未撥給個人或依法有特殊安排的獎酬。",
    "source": "https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=MLDV%2C113%2C%E5%8B%9E%E8%A8%B4%2C12%2C20250414%2C1",
    "sourceLabel": "苗栗地院｜113年度勞訴字第12號判決（逐月提撥薪資例）"
  },
  "ex-trust-59-practice-3": {
    "text": "信用、利率及流動性都列為應說明的基本風險。本金轉換則視產品設計而存在，例如可能按約交付其他資產而不是以原方式還本，有這項設計仍要揭露，不是任何商品都要列為基本風險。",
    "source": "https://www.trust.org.tw/upload/109031900000001.pdf#page=113",
    "sourceLabel": "信託公會｜信託報酬及風險揭露應遵循事項第12、13條"
  },
  "ex-trust-59-practice-63": {
    "text": "匯出投資收益時，有所得稅查核問題，原則應由國內代理人檢附經核准的代理納稅證明或完稅證明；有法定簡化例外。原先投入的本金不是因這次投資新產生的收益，所以不是題目所問的項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第6、14條"
  },
  "ex-trust-59-practice-64": {
    "text": "製表時點是每月最後營業日，交付時點是次月五個營業日內，並非五個日曆日。公版可作為本題的實務例子；實際受託人仍應依適用契約及規範交付。",
    "source": "https://www.fund.gov.tw/public/Attachment/6751122062.pdf#page=5",
    "sourceLabel": "勞動基金運用局｜全權委託投資委任代理契約範本（月底明細）"
  },
  "ex-trust-59-practice-7": {
    "text": "主管機關換規則，不等於所有已買的標的一律全數賣出。歷史函令至少明列原已依法投資可依原契約持有至期滿，並對特定舊定期定額境外基金另作保留，因此「立即全數贖回」過度概括。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000055",
    "sourceLabel": "金管會｜特定金錢信託業務歷史過渡函令第4點"
  },
  "ex-trust-59-practice-77": {
    "text": "信託終止時把原有證券返還委託人，是依信託關係返還，不是再賣一次；證券交易稅是以買賣有價證券為課稅起點。和受託人把證券出售給第三人不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340078",
    "sourceLabel": "全國法規資料庫｜證券交易稅條例第1條（買賣）"
  },
  "ex-trust-60-law-44": {
    "text": "增設分支、發行共同信託基金與設置一般集合管理運用帳戶有事前主管機關程序。政黨或政治團體交付信託的特別要求是定期公告財產及利益取得分配，不是簽每份契約前另外請准。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0310027",
    "sourceLabel": "全國法規資料庫｜信託業法（分支機構、基金、集合管理、政黨信託）"
  },
  "ex-trust-60-law-47": {
    "text": "題目以舊制股東可扣抵稅額帳戶發問：第一階段是營利事業開憑單給受託人；第二階段再由受託人依比例計算給各受益人。問的是公司開出的第一張憑單，不是最後哪個受益人申報所得。",
    "source": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg024064/ch04/type3/gov30/num7/Eg.pdf#page=26",
    "sourceLabel": "行政院公報｜所得稅法施行細則第83條之1新舊對照"
  },
  "ex-trust-60-practice-23": {
    "text": "題設的公司獎助金是發給入會員工買股的款項，併入該員工的薪資所得，而不是信託銀行提供服務的收入。本院判決所載案例亦把員工稅務所得的處理，和退休金計算用的平均工資分開。",
    "source": "https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=MLDV%2C113%2C%E5%8B%9E%E8%A8%B4%2C12%2C20250414%2C1",
    "sourceLabel": "苗栗地院｜113年度勞訴字第12號判決（持股會提撥例）"
  },
  "ex-trust-60-practice-52": {
    "text": "題目按真正移轉貸款債權等金融資產來考，創始機構將其作為資產出售，和自己保留債權、只發債借錢不同。實務仍須按會計準則檢查是否符合除列條件，不能只看契約名稱。",
    "source": "https://www.cbc.gov.tw/tw/public/Attachment/831910473671.pdf#page=2",
    "sourceLabel": "中央銀行研究｜金融資產證券化的會計意義"
  },
  "ex-trust-60-practice-57": {
    "text": "法院扣押的是客戶委託的資產；保管機構知悉後要通知客戶及投資代理人。若原因不可歸責於受任人，已成交交易的交割仍由客戶履行，不會因銀行在保管而成為交割義務人。",
    "source": "https://www.ubot.com.tw/custodian_service",
    "sourceLabel": "聯邦銀行｜全權委託保管業務（查封、扣押及交割）"
  },
  "ex-trust-60-practice-6": {
    "text": "找最絕對的說法：這裡確有舊投資得按原契約續持或在特定條件下續投的過渡例外，所以不是一律強制贖回。精確適用仍看當次修法的過渡條款，不能反過來推成所有方案皆可加碼。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000055",
    "sourceLabel": "金管會｜特定金錢信託業務歷史過渡函令第4點"
  },
  "ex-trust-60-practice-78": {
    "text": "證券商提存營業保證金可用現金、政府債券或規定的金融債券，並不包含短期票券。不能把其他類型機構對保證金的資產清單套用給證券商。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001182",
    "sourceLabel": "金管會｜金管證券字第1030013323B號令（證券商營業保證金）"
  },
  "ex-trust-60-practice-79": {
    "text": "日後需能追溯交割，故保管機構製作的書面紀錄及投信公司送來的交割指示函都至少保存五年。選項把這個期限說成三年；不要和交易對手建檔的十個營業日混為一談。",
    "source": "https://www.trust.org.tw/disciplinefiles/112013322604.pdf#page=3",
    "sourceLabel": "信託公會｜投信公司指示基金保管機構辦理基金資產交割作業準則"
  },
  "ex-trust-60-practice-80": {
    "text": "先看契約是否約定信託終止時返還土地。題設不用返還，依法於成立而移轉土地所有權時即以委託人為納稅義務人課徵土地增值稅，不是到信託終止才處理。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380169",
    "sourceLabel": "全國法規資料庫｜不動產證券化條例（土地增值稅）"
  },
  "ex-trust-61-practice-14": {
    "text": "信用、最低收益與提前贖回是基本風險；本金轉換是要看個別商品是否有這種設計。不要將「不屬基本」誤解為有本金轉換條款也不用說明。",
    "source": "https://www.trust.org.tw/upload/109031900000001.pdf#page=113",
    "sourceLabel": "信託公會｜信託報酬及風險揭露應遵循事項第12、13條"
  },
  "ex-trust-61-practice-20": {
    "text": "支付信託手續費後，若銀行拿申請書代替收據作為收到款項的憑證，要按銀錢收據處理印花稅。文件名字還是「申請書」，並不會讓已經具有收款憑證功能的文件免稅。",
    "source": "https://www.trust.org.tw/tw/law/view/5868",
    "sourceLabel": "信託公會轉載｜臺北市稅捐稽徵處北市稽工乙字第20882號函"
  },
  "ex-trust-61-practice-26": {
    "text": "公司把個別會員的獎勵金匯入專戶，不會將錢的性質變成受託銀行的收入。題目的 A 是員工的當年度綜合所得，B 卻誤當銀行賺取的報酬，所以只有 A 正確。",
    "source": "https://judgment.judicial.gov.tw/FJUD/printData.aspx?id=MLDV%2C113%2C%E5%8B%9E%E8%A8%B4%2C12%2C20250414%2C1",
    "sourceLabel": "苗栗地院｜113年度勞訴字第12號判決（持股會提撥例）"
  },
  "ex-trust-61-practice-53": {
    "text": "若受託資產進來的利息和受益證券要付出的利息基礎不同，可能產生利差風險。由管理信託財產並負責支付流程的受託機構簽利率交換契約，不是由承銷或催收的機構代它承擔。",
    "source": "https://www.cbc.gov.tw/public/Attachment/831916523071.pdf#page=13",
    "sourceLabel": "中央銀行研究｜金融資產證券化之發展及監理（利差風險）"
  },
  "ex-trust-61-practice-65": {
    "text": "此處銀行服務的是外國投資人，包括投資登記、確認交易及結匯。開受益人大會是基金或信託內部的治理程序，不能因同一家銀行有保管業務就列入外資保管服務。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第10、16、20至23條"
  },
  "ex-trust-61-practice-80": {
    "text": "空白背書是給短期受益證券的例外；財政部以發行期限一年以內認定可屬短期票券。因此選一年，不是所有記名受益證券一律能空白背書。",
    "source": "https://www.trust.org.tw/upload/1120930001.pdf#page=162",
    "sourceLabel": "信託公會彙編｜財政部短期受益證券轉讓函令"
  },
  "ex-trust-62-practice-32": {
    "text": "定價交易按證交所公告的固定費率撮合；證交所再對每筆交易雙方分別按借券費用的1.6％計收服務費。證券商的手續費是另一筆，不能當成法定統一費率0.2％。",
    "source": "https://www.twse.com.tw/zh/products/sbl/qa.html",
    "sourceLabel": "臺灣證交所｜有價證券借貸問答（定價交易及費用）"
  },
  "ex-trust-62-practice-46": {
    "text": "每日公告基金每單位淨值，不等於每天都要重新估價每棟不動產。對淨資產價值無重大影響時，還可按信託契約約定以附註揭露代替重新估價。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL025615",
    "sourceLabel": "金管會｜不動產證券化條例（淨值計算及附註揭露）"
  }
});

// Individually verified explanations, round 14: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-1-14": {
    "text": "題目考的是保全設備分層，不是內控中的業務、風管、稽核三道。歷史安全設施設置基準及警政檢測說明均以至少三道為原則，不能只設單一警戒層。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAW02.aspx?lsid=FL006448",
    "sourceLabel": "銀行局《金融機構安全設施設置基準》（112年廢止）"
  },
  "ex-control-45-1-44": {
    "text": "更正不是問題本身，關鍵是誰更正、是否經覆核，以及是否藉更正故意掩飾交易。對故意失職應追究；不能用初犯當作免除，更不能把單純誤輸和蓄意修改一概處理。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史條文，缺失與失職"
  },
  "ex-control-45-2-6": {
    "text": "負責人安排查核計畫、日期和人員；依工作底稿把查核證據寫成報告，是實際執行查核者的工作。這兩個角色的重點不同：一個安排與督導，一個查證與寫報告。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006638",
    "sourceLabel": "《銀行內部控制及稽核制度實施辦法》歷史自行查核及覆核規定"
  },
  "ex-control-45-2-12": {
    "text": "題目的「空白單據」是按號管控、要盤點的特定品項，不是所有尚未填字的表格。空白支票、存摺及領款號碼牌列入；尚未由客戶填寫的普通取款表不是這組庫存，但客戶已簽章的空白憑條另受嚴管。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=8&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第8點出納及存款查核（實務對照）"
  },
  "ex-control-45-2-13": {
    "text": "銀行收到票據、等次日交換時，借方先列待交換票據，貸方依原題口徑暫列應付款。不能貸其他應收款，因為銀行不是在沖回一筆自己的應收帳；信合社會計制度也用同方向分錄，但科目名稱是應付待交換票據。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第138條（科目名稱對照）"
  },
  "ex-control-45-2-76": {
    "text": "舊題問的是 SSL 通訊機制的客戶端由哪個軟體處理。瀏覽器與網站建立加密連線，和需要另裝專屬電子憑證程式的交易機制不同。IE 只是歷史例子，不建議現在使用。",
    "source": "https://ibank.hncb.com.tw/netbank/pages/jsp/Login/html/qa3.htm",
    "sourceLabel": "華南銀行舊版網銀問答：SSL、OTP及Non-SET"
  },
  "ex-control-46-1-20": {
    "text": "餘額證明是為既有存款開立證明，和首次開戶或申請信用產品的身分查驗不是同一流程。仍要確認申請者有權取得資料；題意只是不用為開證明重做查領補換紀錄。",
    "source": "https://www.post.gov.tw/post/download/%28113.7.1%E6%9B%B4%E6%96%B0%E7%89%88%29112%E5%B9%B4%E9%83%B5%E5%B1%80%E7%94%A8%E9%83%B5%E6%89%8B%E5%86%8A.pdf#page=117",
    "sourceLabel": "中華郵政《用郵手冊》113年版，餘額證明申請作業對照"
  },
  "ex-control-46-2-7": {
    "text": "選日程、項目與範圍，是負責人安排這次自行查核的工作；自行查核有沒有落實及辦得好不好，需要由另有督導、覆核權責的層級考核，不能讓同一負責人自己給自己評分。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006638",
    "sourceLabel": "《銀行內部控制及稽核制度實施辦法》歷史自行查核及覆核規定"
  },
  "ex-control-46-2-12": {
    "text": "貸方是暫待付款或清算的負債，不是要向客戶收取的款。即使不同機構使用「其他應付款」或「應付待交換票據」，「其他應收款」都不是本題的正確貸方。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第138條（科目名稱對照）"
  },
  "ex-control-46-2-14": {
    "text": "「空白」在這裡指須逐份或按號管理的重要未用單據。尚未填寫、也未經客戶簽章的普通取款憑條不在題列同類；已簽章空白憑條的防弊管制不同，不能混同。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=8&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第8點出納及存款查核（實務對照）"
  },
  "ex-control-46-2-34": {
    "text": "客戶不再進口或信用狀到期後，未用額度不再有原先的外匯支付用途。銀行通知進口商辦理退匯，不能把未使用的部分當成已完成的進口付款；央行申報分類也把這類退匯列為原進口減項。",
    "source": "https://www.cbc.gov.tw/tw/dl-172829-e45db89f1cd94f6d964237b9b90d7093.html#page=78",
    "sourceLabel": "央行《銀行外匯交易統計的說明與問答》611進口貨款退匯"
  },
  "ex-control-46-2-73": {
    "text": "協議分期不等於一概不得有任何保證。銀行法禁止消費性放款徵連帶保證人，且已有足額擔保不得再徵保證人；無足額擔保時的普通保證，仍須視原授信和協議條件，不能用逾期天數一概決定。",
    "source": "https://law.banking.gov.tw/chi/FLAW/FLAWDOC01.aspx?lno=12-1&lsid=FL006378",
    "sourceLabel": "《銀行法》第12條之1（保證人與連帶保證人）"
  },
  "ex-control-47-1-11": {
    "text": "第34條之1列的是董事會決議事項，包括訂定或修改內控、重大衍生交易等；單獨的「有效性考核」不在該條清單。它仍出現在第34條之2及審計委員會相關規範，並非董事會不需關注。",
    "source": "https://www.fsc.gov.tw/uploaddowndoc?file=business%2F202210171047110.pdf&filedisplay=1111003%E9%8A%80%E8%A1%8C%E6%A5%AD%E5%85%AC%E5%8F%B8%E6%B2%BB%E7%90%86%E5%AF%A6%E5%8B%99%E5%AE%88%E5%89%87%E5%85%A8%E6%96%87.pdf&flag=doc#page=8",
    "sourceLabel": "銀行公會《銀行業公司治理實務守則》第34條之1、之2及第36條（111年版）"
  },
  "ex-control-47-1-28": {
    "text": "錯的是「所有商品的報價資料都不能在網站上揭露」。例如銀行會提供公開的結構型商品參考報價；這不是對個別客戶承諾提前解約的成交價，也不等於能公開客戶的交易明細。",
    "source": "https://www.dbs.com.tw/personal-zh/investments/structured-products-related-enquiry.page",
    "sourceLabel": "星展銀行結構型投資商品網路參考報價（實務反例）"
  },
  "ex-control-47-2-13": {
    "text": "選兩名分工控管的人共同作業，才能互相確認補鈔和交接，不宜由同一人獨自完成或事後補簽。來源所示農漁會信用部是公開實務例，目的相同。",
    "source": "https://www.moa.gov.tw/ws.php?RWD_mode=N&id=13202&print=Y",
    "sourceLabel": "農業部《農漁會信用部安全維護相關規定之簡介》：補鈔雙人原則"
  },
  "ex-control-47-2-17": {
    "text": "取款憑條的大寫金額寫錯要作廢重填。即使客戶願在塗改處蓋原留印鑑，也不宜保留有兩套金額的原單，否則日後難釐清實際授權要領多少。",
    "source": "https://elearn.tabf.org.tw/MediaData/deposit/BFC_scorm/bfc/1/movie-r3a.htm",
    "sourceLabel": "台灣金融研訓院〈提款手續〉第3節"
  },
  "ex-control-47-2-72": {
    "text": "還款條件會隨利率、景氣與收入階段改變；題目所指「家庭人口性別」並不能直接代表收入或還款能力。不能用與債務負擔不同的家庭身分資訊取代徵信。",
    "source": "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cri/10",
    "sourceLabel": "BIS《信用風險管理原則》，借款人還款能力及信用標準"
  },
  "ex-control-48-2-13": {
    "text": "週轉金、託收票據、受控的重要空白單據都可與帳冊或登記簿逐項比對；普通未填也未簽章的取款憑條不是此處的受控庫存，不在相同的實體盤點項目。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=8&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第8點出納及存款查核（實務對照）"
  },
  "ex-control-48-2-14": {
    "text": "傳票是核對與證明入帳用的憑證，應按日期、號次和類別編存；金櫃主要按現金、未兌現票據和重要空白單據等實物控管。不能把傳票等同尚可拿去領款的票券。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009046",
    "sourceLabel": "財政部《出納管理手冊》保管客體與會計憑證（原則對照）"
  },
  "ex-control-48-2-65": {
    "text": "冒名申貸一經發現，啟動警示通知、查明信用紀錄並交由相關機構更正，是保護當事人信用的應變，不是評估程序的疏失。建檔錯誤或無權者核貸才是題列缺失。",
    "source": "https://member.jcic.org.tw/main_member/docDetail.aspx?docid=270&pid=79&uid=79",
    "sourceLabel": "聯徵中心《當事人綜合信用報告說明》冒名貸款的查報更正"
  },
  "ex-control-49-2-15": {
    "text": "票據尚未完成交換時先暫列待交換票據，另一邊對應暫列應付，不能用貸記「其他應收款」沖銷本來不存在的債權。不同帳科名稱不改變借貸性質。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=6&lsid=FL072682",
    "sourceLabel": "銀行局《信用合作社統一會計制度》第138條（科目名稱對照）"
  },
  "ex-control-49-2-45": {
    "text": "委員會主席通常由召集人擔任，召集人則由董事會或總經理從委員中指定。不是只因職務是督導信託部的副總經理，就依法自動當主席。",
    "source": "https://acc.trust.org.tw/disciplinefiles/0309-9800000014.pdf#page=1",
    "sourceLabel": "信託公會《信託財產評審委員會之組織及評審規範》第5條"
  },
  "ex-control-45-2-47": {
    "text": "無償配股隨原持股及公司配股條件發生，不是信託部主管批准後才有的認購選擇。受託人要核對股數及歸屬，把配得的權益記入受託財產；要行使有償認購權，才是另一類指示。",
    "source": "https://www.mol.gov.tw/media/u5sbhfd3/%E5%9C%98%E9%AB%94%E5%8D%94%E7%B4%84%E6%92%B0%E6%93%AC%E6%A2%9D%E6%AC%BE%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A0%85%E5%8F%8A%E5%8F%83%E8%80%83%E6%A1%88%E4%BE%8B-113%E5%B9%B47%E6%9C%88%E7%B7%A8%E8%A8%82.pdf?mediaDL=true#page=31",
    "sourceLabel": "勞動部《團體協約條款參考案例》原股東無償配股與有償認購"
  },
  "ex-control-46-2-9": {
    "text": "改由本行代收時，註明「改委本行託收」是在交代新的受託提示行，而不是作成已付款或註銷支票的紀錄。劃線支票的提示仍循金融業者及委託關係。",
    "source": "https://mojlaw.moj.gov.tw/LawContentExShow.aspx?etype=etype5&id=FE070816&kw=%E7%A5%A8%E6%93%9A%E6%B3%95&type=E",
    "sourceLabel": "法務部行政函釋：劃線支票委託銀行提示"
  },
  "ex-control-47-2-38": {
    "text": "出口主信用狀不能讓銀行無限額承擔新的付款承諾。轉開的國內信用狀仍須檢查適用的核准授信額度；超出出口押匯授信額度的部分不能以主信用狀存在為由直接放行。",
    "source": "https://www.cbc.gov.tw/tw/cp-379-2114-A9A9A-1.html",
    "sourceLabel": "央行函釋：以出口主信用狀轉開國內外幣信用狀"
  },
  "ex-control-49-2-36": {
    "text": "財政部92年函列的最低牌告幣別是美金、日圓、歐元、英鎊及瑞士法郎。澳幣或港幣即使常見，也不能替換這份歷史清單的幣別；在臺外銀另揭示其本國幣利率。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=23&datatype=etype&eadmin=1&edate=20030631&recordNo=2&sdate=20030601",
    "sourceLabel": "財政部92年6月25日台財融（五）字第0925000357號函"
  }
});

// Individually verified explanations, round 14: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-2-12": {
    "text": "起算點是授信翌日，計的是七個營業日，不是七個日曆日。期限內要逐筆送出通知單，並把已計收的保證手續費匯入基金指定帳戶。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小企業信保基金｜間接保證作業流程"
  },
  "ex-credit-42-2-15": {
    "text": "依題目採用的中期分類，最長七年；實際仍依借戶的資金週轉需求與還款能力核定。土銀公開企業產品也有以七年為上限的中期週轉金，不表示每種週轉貸款均有同一期限。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-42-2-16": {
    "text": "建築融資主要支應工程土地或興建成本，通常按工程進度撥款並靠完工銷售等回收。不是進貨、收款這類一般短期營運週轉融資。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-42-2-17": {
    "text": "循環動用在核定期間內借還，已清償部分得依約再借；不能把分期貸款的固定攤還方式當成所有短期循環額度的必要條件。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-42-2-18": {
    "text": "短借通常填進貨、發薪與實際收款之間的時間缺口。若應收款反而提早入帳，資金更快回到手上，不會因此需要申請短期授信。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-42-2-20": {
    "text": "本題的「營運週轉期」從投入到收到銷貨款，計存貨和應收款所占時間。應付帳款延後支付能縮短企業實際墊錢的期間，但屬現金轉換週期的調整項。",
    "source": "https://www.ardf.org.tw/tifrs2013/IAS1-1.pdf#page=24",
    "sourceLabel": "會研基金會｜IAS 1 營業週期"
  },
  "ex-credit-42-2-24": {
    "text": "由真實商品或勞務交易形成、經交易相對人承兌的遠期匯票，是可貼現的例子。銀行以扣除利息的淨額先給資金，到期再收票款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條｜商業票據、承兌及貼現"
  },
  "ex-credit-42-2-25": {
    "text": "買方是為延後支付賣方貨款而委託銀行承兌，不是要憑自己的匯票讓自己領款。因此由買方簽發時，受款人仍須是交易的賣方。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜買方、賣方委託承兌"
  },
  "ex-credit-42-2-35": {
    "text": "企業長期維持的存貨及應收款底量，即使每筆交易週轉很快，總額仍不會隨一期交易結清而消失。以中期資金支應這個底量，可減少反覆依賴短期展期。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-42-2-42": {
    "text": "銀行開狀是依約在特定金額內承擔付款義務；信用狀金額提高，增加了銀行承擔的信用風險，因此會占用更多額度。僅更正非金額資料不會產生同樣差額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=16",
    "sourceLabel": "銀行法第16條｜信用狀"
  },
  "ex-credit-42-2-43": {
    "text": "銀行已向運送人作保，讓進口商在正式提單到達前先取得貨物。依此類擔保提貨約定，之後不能以來單不符而拒付；這不等於對其他違法情形一概沒有救濟。",
    "source": "https://tw.ccb.com/chn/big5/chn/company/gsjgsy/cpfw/gjyw/gjjshmyrz/thdbhtdbs/index.shtml",
    "sourceLabel": "中國建設銀行｜提貨擔保及提單背書"
  },
  "ex-credit-42-2-47": {
    "text": "ISP98 是專為備用信用狀設計的慣例，也可依文書約定採 UCP600。先看信用狀援引哪一套，不是兩套必須同時適用。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm?AGENT=ICC_PRT&l3=Preface",
    "sourceLabel": "ICC｜ISP98 前言及備用信用狀分類"
  },
  "ex-credit-42-2-48": {
    "text": "D/P 買方要付款才取單，D/A 則可先承兌後取單。兩種都有買方或所在國出事而收不到款的可能，託收方式輸出綜合保險可依約轉移其中約定風險。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "中國輸出入銀行｜託收方式輸出綜合保險"
  },
  "ex-credit-42-2-50": {
    "text": "本地銀行先對另一家開立保證的銀行作「相對保證」，再由後者直接對最終受益人承諾。銀行之間有一道獨立承諾，所以屬間接保證。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_PRT&l3=Rules",
    "sourceLabel": "ICC｜URDG 758 保證與反保證"
  },
  "ex-credit-42-2-53": {
    "text": "保證是對受益人的承諾，不能只憑開狀申請人寫信就取消其權利。以 ISP98 的不可撤銷備用信用狀為例，要依文書期限、受益人同意等適用條件辦理。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-rules.htm?l3=Rules",
    "sourceLabel": "ICC｜ISP98 備用信用狀規則"
  },
  "ex-credit-42-2-65": {
    "text": "題目將分期攤還與可循環使用的額度放在同一房貸安排，才稱「綜合型」。各行產品名可以不同，實際須看有沒有分期和循環兩種約定。",
    "source": "https://www.cathaybk.com.tw/cathaybk/-/media/f7cd4e4956874639bcdeff5fd926f64b.pdf?sc_lang=en#page=2",
    "sourceLabel": "國泰世華｜房貸申請書的資金用途及還款方式"
  },
  "ex-credit-43-2-2": {
    "text": "安全、流動、公益之外，銀行也看這筆授信能否帶來合理收益、往來是否具有發展空間。這五項是經營原則，與逐案審核 5P 不同。",
    "source": "https://www.ba.org.tw/Upload/Important/1f6bec92-e6c0-4747-b896-5821d0372aab/%E6%9C%83%E5%93%A1%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E7%AC%AC20%E6%A2%9D%E4%BF%AE%E6%AD%A3%E6%A2%9D%E6%96%87%E5%B0%8D%E7%85%A7%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則第20條"
  },
  "ex-credit-43-2-9": {
    "text": "保證書有效期內原則上要核准並動用第一筆授信。若趕不上，應在期限屆滿前敘明理由申請延長三個月，並非等過期後自然延長。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小企業信保基金｜間接保證作業流程"
  },
  "ex-credit-43-2-18": {
    "text": "評估建案的業務與財務走向，是為看何時出售、多少款能入帳，進而判斷能不能按期還款；房地是否能設定抵押，另屬債權保障。",
    "source": "https://www.ba.org.tw/Upload/Important/1f6bec92-e6c0-4747-b896-5821d0372aab/%E6%9C%83%E5%93%A1%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E7%AC%AC20%E6%A2%9D%E4%BF%AE%E6%AD%A3%E6%A2%9D%E6%96%87%E5%B0%8D%E7%85%A7%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則第20條"
  },
  "ex-credit-43-2-23": {
    "text": "客票融資須有真實銷貨或勞務作基礎，才能靠買方付款回收墊款。若票據只是為籌錢而開、沒有對應交易，就不宜按客票融資受理。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-43-2-24": {
    "text": "票據承兌讓真實交易取得銀行付款承諾，賣方能持這張票調度資金，買方則可在到期前週轉。不等於銀行當場發給一般用途的現金。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條｜商業票據、承兌及貼現"
  },
  "ex-credit-43-2-36": {
    "text": "短期貸款主要核對商品或勞務如何變成應收款、又如何收現；通常不以出售廠房等非流動資產作正常還款路徑。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-43-2-38": {
    "text": "透支是支票存款不足時補短暫缺口。把特定應收款還沒收現的期間直接拿來融資，流程應與墊付應收帳款或客票融資比較。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-43-2-46": {
    "text": "買斷國外應收帳款時，銀行付出對價、取得債權並承擔約定風險，並非只出具保證或承兌承諾，因此不是間接授信。",
    "source": "https://www.ba.org.tw/Upload/Important/38c042e7-fa61-4bff-88c6-7dc5733f0d1e/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8710701.pdf#page=6",
    "sourceLabel": "銀行公會｜間接授信及無追索權應收帳款承購"
  },
  "ex-credit-43-2-50": {
    "text": "B 銀行在債務到期即按約提示請款，不必先證明 A 銀行違約；這是直接付款型備用信用狀，與通常需聲明違約的備用信用狀不同。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm?AGENT=ICC_PRT&l3=Preface",
    "sourceLabel": "ICC｜ISP98 前言及備用信用狀分類"
  },
  "ex-credit-43-2-53": {
    "text": "承購標的是出口商對進口商的債權，主要信用風險來自進口商不付。至於貨物爭議或是否保留向出口商追索的權利，要另看契約。",
    "source": "https://www.ba.org.tw/Upload/Important/38c042e7-fa61-4bff-88c6-7dc5733f0d1e/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8710701.pdf#page=6",
    "sourceLabel": "銀行公會｜間接授信及無追索權應收帳款承購"
  },
  "ex-credit-43-2-61": {
    "text": "題中的一部分是有期攤還的購屋資金，另一部分供投資或臨時週轉，故選「綜合型房貸」。只憑共同抵押標的，不能推定兩筆資金的還款規則相同。",
    "source": "https://www.cathaybk.com.tw/cathaybk/-/media/f7cd4e4956874639bcdeff5fd926f64b.pdf?sc_lang=en#page=2",
    "sourceLabel": "國泰世華｜房貸申請書的資金用途及還款方式"
  },
  "ex-credit-43-2-65": {
    "text": "修繕、買車等是供個人消費的貸款；題目中的土地融資則面向土地取得、開發等用途。不能只看借款人是不是自然人來分類。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=899&datatype=etype&recordNo=815",
    "sourceLabel": "金管會｜自用住宅與消費性放款分類函釋"
  },
  "ex-credit-43-2-66": {
    "text": "轉貸是用新的貸款條件清償原貸款。利率較高本身不是好處；是否值得轉，還要把新舊費用及剩餘期限一起比較，不能只比月付金。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/9bbd1054-daa9-42d7-ba43-32e688097092#page=1",
    "sourceLabel": "臺灣銀行｜放款借據與總費用年百分率"
  },
  "ex-credit-44-2-4": {
    "text": "第一類可看退票／拒絕往來等概況；第二類在其上提供逐筆退票資料。想核對單張票的紀錄時，僅有概況並不等同能查到明細。",
    "source": "https://www.twnch.org.tw/banklist/service/inqService05.html",
    "sourceLabel": "台灣票據交換所｜第一類、第二類票信查詢"
  },
  "ex-credit-44-2-12": {
    "text": "經常性週轉金填補的是企業長期維持營運所需的資金底量。資產轉換型融資則以特定存貨售出或應收款收回為償還來源，兩者不能直接劃等號。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-44-2-17": {
    "text": "以存貨出售並收回應收款支應還款，是把流動資產轉為現金的授信。回收跟著一輪營運週期，故典型歸入短期授信。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-44-2-21": {
    "text": "買方委託銀行承兌，實質上讓買方延後支付真實採購款。徵審應看買方怎麼經營、靠什麼營運現金在票期內付款，與一般週轉金貸款較接近。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜買方、賣方委託承兌"
  },
  "ex-credit-44-2-33": {
    "text": "貼現以未到期、具有交易背景的票據作融通；企業為直接籌資而發的融資性商業本票沒有這項交易基礎。它仍可按票券制度發行流通，並非貼現的一般標的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條｜商業票據、承兌及貼現"
  },
  "ex-credit-44-2-40": {
    "text": "買賣業的商品通常直接從進貨、庫存走到銷售，不自行製造成成品。「在製品」是已投入製程但尚未完工的存貨，屬製造流程。",
    "source": "https://www.ardf.org.tw/ardf/2025/eas05-2.pdf#page=8",
    "sourceLabel": "會研基金會｜企業會計準則第5號存貨及修訂對照"
  },
  "ex-credit-44-2-41": {
    "text": "明示適用 URDG 的獨立保證，與依一般法律而有從屬性的保證不是一回事。不能跳過保證函文字和準據規則，斷言所有簽發人都負主債務人的義務。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_PRT&l3=Rules",
    "sourceLabel": "ICC｜URDG 758 保證與反保證"
  },
  "ex-credit-44-2-42": {
    "text": "備用信用狀多支援履約或財務義務，在依約提出付款請求時才啟用；日常用來支付一般貨款的則是商業跟單信用狀。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-rules.htm?l3=Rules",
    "sourceLabel": "ICC｜ISP98 備用信用狀規則"
  },
  "ex-credit-44-2-48": {
    "text": "O/A 是賣方先出貨並把單據交給買方，日後按約收款；不像 D/P 由銀行控管交單，必須等買方付款才交出單據。",
    "source": "https://www.eximbank.com.tw/zh-tw/FAQ/ECI/COAECI/Pages/2008-7-15-41.aspx",
    "sourceLabel": "中國輸出入銀行｜O/A 記帳交易"
  },
  "ex-credit-44-2-50": {
    "text": "託收出口保險保障出口商日後收不到國外貨款的風險，因此由符合產品資格的出口商投保。買方是被評估的交易對手，並不是要保人。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "中國輸出入銀行｜託收方式輸出綜合保險"
  },
  "ex-credit-44-2-59": {
    "text": "質押集中或信用交易比率高，股價下挫時可能同時出現大量待售，擔保品不容易按原價變現。鑑估要考慮銷售性與價格變動，不會因風險較高反提高貸放成數。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=37",
    "sourceLabel": "銀行法第37條｜擔保物放款值"
  },
  "ex-credit-44-2-62": {
    "text": "本題是按業務目的對個人貸款作廣義分類，自用購屋與修繕、汽車及個人小額融資皆屬個人金融。銀行法第12條之1為保證人限制特別區分「自用住宅放款」與「消費性放款」，不要混用。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=899&datatype=etype&recordNo=815",
    "sourceLabel": "金管會｜自用住宅與消費性放款分類函釋"
  },
  "ex-credit-44-2-66": {
    "text": "股票的價值來自發行公司，公司的營運或重大消息可使擔保品迅速跌價。就算借款戶自身信用佳，銀行仍須另外了解發行公司及股票的變現性。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=37",
    "sourceLabel": "銀行法第37條｜擔保物放款值"
  },
  "ex-credit-44-2-67": {
    "text": "經銷商借錢補庫存、交易帳期，是企業營運週轉，並非個人為買車等目的借款。貸款是以車輛或其他財產擔保，與借款用途是兩件事。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=899&datatype=etype&recordNo=815",
    "sourceLabel": "金管會｜自用住宅與消費性放款分類函釋"
  },
  "ex-credit-45-2-10": {
    "text": "交易性融資以某筆票據、銷貨或進出口文件為憑。透支是支票戶餘額不足時在約定限額內補缺口，不以單筆買賣單據為成立前提。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-45-2-20": {
    "text": "已融資發票屢次註銷，表示原本用來佐證的銷貨可能已取消或不存在，要確認客票是否仍能收回，並排除重複融資。單一註銷本身不等於舞弊。",
    "source": "https://www.megabank.com.tw/corporate/loan/corp-loan/working-capital-loan/check-loan",
    "sourceLabel": "兆豐銀行｜客票融資應有實際交易基礎"
  },
  "ex-credit-45-2-28": {
    "text": "建築融資跟著開工、施工、完工與出售等建案節點；不能因放款會分批動用，就把它和填補一般進銷貨短差的短期融資歸成一類。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-45-2-33": {
    "text": "短期循環額度允許按需要動用，還款後在限額內可再借；不能把分期貸款的固定本息攤還表當作循環貸款一定具有的條件。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業貸款"
  },
  "ex-credit-45-2-45": {
    "text": "遠期信用狀項下有一筆到期才收的債權，出口商可把符合約定的債權或承兌票據賣斷取現；不是把未發生的未來訂單直接拿去賣斷。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜出口遠期信用狀賣斷"
  },
  "ex-credit-45-2-46": {
    "text": "進口保理承擔的是約定買方信用風險，例如進口商無力付款。所在國禁止匯款或發生戰亂是另一類政治風險，須依保單或契約是否另行承保。",
    "source": "https://www.ba.org.tw/Upload/Important/38c042e7-fa61-4bff-88c6-7dc5733f0d1e/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8710701.pdf#page=6",
    "sourceLabel": "銀行公會｜間接授信及無追索權應收帳款承購"
  },
  "ex-credit-45-2-49": {
    "text": "在投標階段用銀行保證代替繳納押標金，防的是得標不簽約等投標義務未履行。中標後擔保施工或交貨的則是履約保證。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&lang=1&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-45-2-51": {
    "text": "兩種工具均可設計成申請人未依約履行時，讓受益人按文書條件求償；能向銀行請求不表示必然付款，仍須在期限內提交合格請求。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-isp98-preface.htm?AGENT=ICC_PRT&l3=Preface",
    "sourceLabel": "ICC｜ISP98 前言及備用信用狀分類"
  },
  "ex-credit-45-2-68": {
    "text": "機動利率依契約約定，一般在約定的調整日以當時指標加碼；不是等整筆貸款到期才用到期日的基本利率回算，亦不等於所有房貸都用同一指標。",
    "source": "https://rate.landbank.com.tw/zh-TW/TWDInfo/Exmloan",
    "sourceLabel": "土地銀行｜指數型房貸利率調整"
  },
  "ex-credit-46-2-11": {
    "text": "銀行法列的是各級政府公庫主管機關、銀行或政府核准的信保機構所為保證；不能只因鄉、鎮、市公所是政府機關，就當成符合該款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條｜擔保授信"
  },
  "ex-credit-46-2-21": {
    "text": "這類承兌是銀行對賣方提供到期收款的信用，不是把買方自開的票拿來向自己付款；所以買方簽發匯票時不能再以買方為受款人。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜買方、賣方委託承兌"
  },
  "ex-credit-46-2-40": {
    "text": "「買方委託」描述誰請銀行代為承兌，並不是限制只能由買方簽票。買方或賣方可依交易設計簽發，銀行是承兌人而非因此成為發票人。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=15",
    "sourceLabel": "銀行法第15條｜商業票據、承兌及貼現"
  },
  "ex-credit-46-2-80": {
    "text": "地價稅依稅捐稽徵法第6條先於抵押權；抵押權對抵押物價金優先受償。關稅依關稅法第95條第4項先於普通債權，因此題中依序為地價稅、抵押債權、關稅、普通債權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0350001&flno=95",
    "sourceLabel": "關稅法第95條｜關稅優先於普通債權"
  },
  "ex-credit-47-1-1": {
    "text": "銀行法第32條直接把本行職員列入禁止無擔保授信規範；「辦理授信」這個限制主要用來界定其周邊有利害關係的人，不是說本行其他職員一律排除。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=32",
    "sourceLabel": "銀行法第32條｜利害關係人無擔保授信"
  },
  "ex-credit-47-2-34": {
    "text": "買方請銀行承兌的目的是用銀行信用支付其交易賣方，發票人和受款人是兩個角色。由買方發票而受款人不是賣方，便不符合題目要核實的交易流向。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜買方、賣方委託承兌"
  },
  "ex-credit-47-2-66": {
    "text": "查核義務在收單機構，簽訂特約商店前即應確實徵信；不能把它寫成由銀行公會替各收單機構訂定對該商店的徵信作業準則。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=26&lsid=FL006433",
    "sourceLabel": "信用卡業務機構管理辦法第26條｜收單機構徵信"
  },
  "ex-credit-47-2-70": {
    "text": "抵押物共有人若不清償，自己在抵押物的權利可能隨強制執行受影響，因此有法律上利害關係。這與毫無利害關係的人自願代繳不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=311",
    "sourceLabel": "民法第311條｜利害關係人可代清償"
  },
  "ex-credit-48-1-11": {
    "text": "公司法第393條區分公開資料和網路查閱。公司名稱、資本總額等通常可直接在主管機關網站查到；章程可依法申請查閱，但要在主管機關網站查閱章程，須經該公司同意。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=393",
    "sourceLabel": "公司法第393條｜章程公開與網路查閱"
  },
  "ex-credit-48-2-25": {
    "text": "透支是支票帳戶臨時不足的備援，審核要看企業現金管理與自律；若長期有規律的日常週轉需求，應估算一般營運週轉額度，不能以透支作預設來源。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-48-2-32": {
    "text": "企業短期缺錢常源於提前付採購款、賒銷延後收款，或季節性放大資金需求；應收款提早回收反而縮短必須墊付的期間。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會｜會員授信準則附表"
  },
  "ex-credit-48-2-68": {
    "text": "這問的是購物後發生約定損失的保障，不是分期付款優惠或旅遊保障。實際是否涵蓋瑕疵、事故、期間及理賠上限，以各卡保單為準。",
    "source": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/tw-zh/personal/dbs-credit-card-insurance/documents/pdf/dbsnaccertificate-20260101.pdf#page=6",
    "sourceLabel": "安達保險｜信用卡購物保障承保範圍"
  },
  "ex-credit-48-2-77": {
    "text": "原則上以因繼承所得遺產為限清償，不需因債務總額比遺產多就動用個人財產。依題給數字限五十萬元；現行法原則並不以先聲請「限定繼承」才有此效果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=1148",
    "sourceLabel": "民法第1148條｜以所得遺產為限的清償責任"
  },
  "ex-credit-48-2-78": {
    "text": "本題指民事簡易程序可按第24條，以文書就一定法律關係約定第一審法院。小額事件中，法人或商人使用同類契約預擬條款時，另有第436條之9的限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=436-9",
    "sourceLabel": "民事訴訟法第436條之9｜定型化小額事件例外"
  },
  "ex-credit-48-2-80": {
    "text": "活期存款是客戶對銀行的返還請求權。若銀行對同一客戶也有已屆期的金錢債權，且無法律或契約禁止，原則上可抵銷，不是因為帳戶叫「活期」就不行。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=334",
    "sourceLabel": "民法第334條｜抵銷要件"
  },
  "ex-credit-39-1-18": {
    "text": "三個工作日是從登記機關受理申請起，辦完登記事項並發證明所用的時間。它不是當事人簽約後須過幾天才申請，也不是擔保登記的有效年限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380025",
    "sourceLabel": "動產擔保交易法施行細則"
  },
  "ex-credit-39-1-36": {
    "text": "以該題引用的規範來看，臺北市高價住宅的金額門檻是新臺幣七千萬元以上，正好七千萬元也算。辨別高價住宅還須有題示住宅標的，不能套到任何不動產。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrderLawReguShowAll/397?LawIDRelate=LA03B026005&soid=7874",
    "sourceLabel": "中央銀行｜購置高價住宅貸款規定"
  },
  "ex-credit-39-1-43": {
    "text": "逾放比率以逾期放款作分子、放款總額作分母。它回答「有多少比例的放款已逾期」，不是用備抵呆帳去衡量銀行對逾期部位的覆蓋程度。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000119587#page=1",
    "sourceLabel": "金管會銀行局｜授信資產品質：逾放比率"
  },
  "ex-credit-39-1-48": {
    "text": "差別定價要看資金、作業、信用風險等成本和客戶風險及收益，才能反映銀行承作每筆業務的條件。各卡別市占率只是市場分布，並非題列差別定價的成本或風險因子。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006433",
    "sourceLabel": "金管會｜信用卡業務機構管理辦法：差別訂價"
  },
  "ex-credit-39-2-5": {
    "text": "加速條款會把原可分期繳款的債務提前整筆到期。因後果影響大，銀行應在貸款契約以明顯方式揭示，不可藏在一般條文中或拖到逾期後才口頭說明。",
    "source": "https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?docid=14238&uid=174",
    "sourceLabel": "公平交易委員會對於金融業之規範說明"
  },
  "ex-credit-39-2-11": {
    "text": "銀行法要求的是法定資格的政府公庫主管機關、銀行或經核准的信用保證機構等所作保證。鄉鎮市公所單憑機關身分作保，不能直接等同條文所列的公庫主管機關保證。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-39-2-15": {
    "text": "自行發行的金融債券代表本行自己的負債，把本行同一還款承諾拿回來作貸款擔保，不能按一般權利質權處理。次順位性質也不會解除主管機關的限制。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006604",
    "sourceLabel": "金管會｜銀行發行金融債券辦法"
  },
  "ex-credit-39-2-38": {
    "text": "前端費用指設立聯貸、安排參貸或承銷所涉的開辦費用。徵信費是查核借款人信用資料的費用，題目的分類不把它當成聯貸安排的前端費用。",
    "source": "https://www.lma.eu.com/news-publications/lma-guides?itemid=1&search_str=facility+agreement",
    "sourceLabel": "Loan Market Association｜聯貸契約指引"
  },
  "ex-credit-39-2-43": {
    "text": "改採 CIF 時，依交貨條件賣方須安排貨運保險。信用狀若不隨交易補上保險單據條件，銀行無法光憑原來 FOB 的文件確認這項新增義務。",
    "source": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
    "sourceLabel": "國際商會｜Incoterms 2020 貿易條件"
  },
  "ex-credit-39-2-59": {
    "text": "現金卡差別定價仍受法規約束。民法自民國110年7月20日施行的年利率上限是16%，超過的約定部分無效，因此不能把一般現金卡貸款說成通常在16%以上。另勿將名目利率與總費用年百分率混為一談。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=205",
    "sourceLabel": "民法第205條（110年7月20日施行）"
  },
  "ex-credit-39-2-62": {
    "text": "一般消費性擔保放款多看借款人個人的房地、存單等資產。由公司銷售交易形成的應收票據雖可在銀行法規定的情形作擔保，並不是本題列的一般個人消費貸款擔保標的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-39-2-66": {
    "text": "題目中是本人申卡，再靠不實財力資料或先營造良好繳款紀錄取得額度，最後大量使用後失聯，屬持卡人詐欺。不是冒用別人名義、刷遺失卡或偽製卡片；也不能只憑普通逾期還款就推定有詐欺故意。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=339",
    "sourceLabel": "中華民國刑法第339條"
  },
  "ex-credit-39-2-69": {
    "text": "支票存款與一般活期存款不同，還涉及已簽發支票付款的往來關係。依題意銀行要先按約終止支票存款契約，再行使已具法定要件的抵銷，不是單方任意凍結款項便完成。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?ID=FL049932",
    "sourceLabel": "金融監督管理委員會｜信用卡定型化契約範本"
  },
  "ex-credit-40-1-8": {
    "text": "擬把支票存款用來抵銷自己對客戶的債權，應先處理支票存款往來契約。選項說可以暫緩終止、先行抵銷，忽略題意上的順序及支票可能仍在流通的情況。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?ID=FL049932",
    "sourceLabel": "金融監督管理委員會｜信用卡定型化契約範本"
  },
  "ex-credit-40-1-20": {
    "text": "題目問法條本文以執行金額每百元徵多少，答案是七角，亦即本文計算比率0.7%。實際繳費可能另有依法加徵的計算，不能只憑這一題直接估現場應繳總額。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=28-2",
    "sourceLabel": "強制執行法第28-2條"
  },
  "ex-credit-40-1-28": {
    "text": "關係徵信報告除查看企業的關係與經營，也應掌握銀行往來資訊，例如與哪些金融機構有信用往來。這能比對關係企業整體的債務風險，不是僅有登記資料便足夠。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-1-29": {
    "text": "為避免假冒或拒絕往來戶取得支票，銀行受理支票存款開戶時就應利用相關系統查詢。不能先開戶，事後等第一張支票兌現時才驗證。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL039015",
    "sourceLabel": "金管會｜存款帳戶及疑似不法交易管理辦法"
  },
  "ex-credit-40-1-31": {
    "text": "所附財報之間有不一致，合理步驟是依徵信規範查明差異、留下注記並再評估。題目把「逕予退件」寫成唯一處理方式，跳過應釐清資料來源的一步。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-1-34": {
    "text": "承兌是銀行先以自身信用承諾票款到期支付，並非立即撥一筆授信資金給借款人。用有無當下撥款區分，承兌是間接授信。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380030",
    "sourceLabel": "銀行辦理票據承兌、保證及貼現業務辦法"
  },
  "ex-credit-40-1-37": {
    "text": "授信評估不能只看企業歷史盈虧；污染、勞動與治理缺失都會轉成罰款、停工、聲譽或還款風險。題列三類永續事項因此都應納入審查。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則：永續授信審酌"
  },
  "ex-credit-40-1-43": {
    "text": "題意問的是「已獲」信用保證基金理賠的款項。這跟仍向基金申請、還在等待理賠不一樣；尚未理賠不能僅憑送保身分就免列報。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第7條"
  },
  "ex-credit-40-1-50": {
    "text": "附卡申請人的身分須符合規範列舉的親屬範圍。題目列的祖父母不是這條就正卡持卡人明定可發附卡的對象；不能把所有直系親屬都導入同樣結果。",
    "source": "https://law.banking.gov.tw/chi/FLAW/FLAWDOC01.aspx?lno=21&lsid=FL006433",
    "sourceLabel": "信用卡業務機構管理辦法第21條"
  },
  "ex-credit-40-2-1": {
    "text": "資金直接撥給客戶的是直接授信；銀行只先提供自身信用、等見到約定事件才支付，才是間接授信。題幹的分類以是否實際提供資金為關鍵。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=5-2",
    "sourceLabel": "銀行法第5-2條"
  },
  "ex-credit-40-2-2": {
    "text": "此題計算的是銀行對所有適用的利害關係人併計的擔保授信總額，基準用該銀行淨值的一點五倍。別把單一對象限額或無擔保授信的限制當成全體上限。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001221",
    "sourceLabel": "銀行法第三十三條授權規定事項辦法"
  },
  "ex-credit-40-2-4": {
    "text": "借款買得到可辨認、能持續使用的資產，比替代股東應出資的款項更有具體的資金用途可查。這只是本題選項間的相對排序，不表示買任何資產都沒有授信風險。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-7": {
    "text": "保證、背書及第三人提供資產，是由借款人之外的人另給保障。把貸款條款寫周全屬銀行在契約中設計的內部債權保護，不是題目所指由第三人提供的外部保障。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-13": {
    "text": "題目說的是主管機關曾對銀行房貸加速條款作出的「導正」規範背景，涉及公平交易法。不能以加速條款是契約的一部分，就把題目問的導正依據直接改成民法。",
    "source": "https://www.ftc.gov.tw/internet/enterprise/doc/docDetail.aspx?docid=14238&uid=174",
    "sourceLabel": "公平交易委員會對於金融業之規範說明"
  },
  "ex-credit-40-2-14": {
    "text": "這題要認出政府機關保證也要符合條文列的身分，不是任一地方機關都可作為法定擔保授信。鄉鎮市公所本身並非題意所指的政府公庫主管機關。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-40-2-15": {
    "text": "銀行徵信可請金融聯合徵信中心提供授信與信用紀錄，亦會利用其他實際財務資訊。銀行公會主要訂定會員自律規範，不等同於保存各借款人信用檔案的聯徵中心。",
    "source": "https://www.jcic.org.tw/main_ch/List.aspx?pid=74&uid=75",
    "sourceLabel": "金融聯合徵信中心｜信用資訊問答"
  },
  "ex-credit-40-2-19": {
    "text": "計畫可行性要檢查技術、資金、經濟或市場是否能支持專案。契約如何調整「變更條件」是放款條件或日後管理問題，不是這組可行性評估的項目。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-38": {
    "text": "推估墊付國內票款，先抓企業一年在國內實際銷售的規模，再考慮收款天數、比率及個案風險。把外銷額或固定資產帳面價值一併當作內銷票款基礎會失真。",
    "source": "https://www.tcb-bank.com.tw/company-banking/corporate/period-financing/short/advance-payment",
    "sourceLabel": "合作金庫｜墊付國內票款融資"
  },
  "ex-credit-40-2-55": {
    "text": "大量、金額較小的個人信用案件，可用信用評分協助一致地初步判斷風險。作業工具不是核貸保證，仍應搭配收入、負債與銀行自己的授信政策。",
    "source": "https://www.jcic.org.tw/main_ch/List.aspx?pid=74&uid=75",
    "sourceLabel": "金融聯合徵信中心｜信用資訊問答"
  },
  "ex-credit-40-2-58": {
    "text": "本題加二成是銀行設定的常見擔保額度估法，目的在給利息、費用等債權留下空間。它不是每家銀行的法定加成，也不是同意借款人再多借兩成。",
    "source": "https://bank.sinopac.com/sinopacBT/webevents/mortgage/article2.html",
    "sourceLabel": "永豐銀行｜房貸抵押權設定實務"
  },
  "ex-credit-40-2-60": {
    "text": "題目所說需求導向訂價，是看消費者對產品的需求及接受價格的程度。若重點是成本加成，或比照其他銀行市場報價，就不是同一種訂價出發點。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34-1條"
  },
  "ex-credit-40-2-63": {
    "text": "住在同一地點的時間等資料，題目用於觀察居住穩定性。這與直接查收入能否還款不同，也不是單憑居住地點就可決定個人信用好壞。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-40-2-69": {
    "text": "取得執行名義後，債權人依規定持證明向稅捐機關或國稅局申請查詢債務人課稅資料。這項措施是取得財產線索，不等於申請查詢後立刻查封。",
    "source": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/tax-collection-act/collection/2P8x65o",
    "sourceLabel": "財政部｜債權人查詢債務人財產與所得資料"
  },
  "ex-credit-41-1-4": {
    "text": "題目問金控法條文的「金融機構」種類，而非主管機關監理的所有金融行業。投信投顧公司雖受金融法令管理，但不因有金融業務，就自動納入此條列舉。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=4",
    "sourceLabel": "金融控股公司法第4條"
  },
  "ex-credit-41-1-5": {
    "text": "不良債權強制實現時，要先確認對誰已有執行名義：通常是借款債務人或負保證責任的人。不是只要某人與借款人有親屬關係，就能對他查封。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條"
  },
  "ex-credit-41-1-10": {
    "text": "基地出賣時，優先購買權人的放棄判斷，依土地法是接到出賣通知後十日內不表示。題目改成七日，因此錯；也不能把其他共有土地規則的期間拿來代用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0060001&flno=104",
    "sourceLabel": "土地法第104條"
  },
  "ex-credit-41-1-14": {
    "text": "題目依票據法第4條第2項的列舉認定金融業者，包括銀行、信用合作社及農漁會等。歷史名稱「郵政儲金匯業局」不在這一項列舉內，不能因它經營儲匯就自行加入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=4",
    "sourceLabel": "票據法第4條"
  },
  "ex-credit-41-1-21": {
    "text": "依法得取回提存物時，要向管理該提存案件的法院聲請。保管機構只是依提存程序保管，不可代法院決定哪一方能把款項或物品領回。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010012&flno=18",
    "sourceLabel": "提存法第18條"
  },
  "ex-credit-41-1-27": {
    "text": "銀行不能只看一張扣繳憑單就確信收入。核對合理財力資料時，在職證明或存摺等仍可能輔助查證，題目把這些文件一律排除，反而少了可以比對的資訊。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-32": {
    "text": "徵信報告核定之後，補充資料仍需按正式程序可追溯地處理，銀行不能只在原件上用紅筆自行加字。原先核定內容和後來再核准的補充要辨認得出來。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-35": {
    "text": "金融控股公司銀行子公司的關係人授信限制，要依銀行法及相關授權規章分別看單一及全體餘額，並非子公司淨值一倍一律適用所有擔保授信。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380112&flno=45",
    "sourceLabel": "金融控股公司法第45條"
  },
  "ex-credit-41-1-39": {
    "text": "股票擔保的價值會跟市場快速波動，還可能和借款人的經營狀況同時惡化，故應加強評估。不要只看辦貸款時有可設質的股票，就視為有穩定保障。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-1-48": {
    "text": "題目問的是信用卡發卡機構的有效卡統計，範圍不是所有拿去刷卡付款的塑膠卡。直接扣存款的 Debit 卡即使近期有消費紀錄，仍不納入信用卡有效卡。",
    "source": "https://www.banking.gov.tw/userfiles/file/10911_%E4%BF%A1%E7%94%A8%E5%8D%A1%E9%87%8D%E8%A6%81%E8%B3%87%E8%A8%8A%E6%8F%AD%E9%9C%B2%281%29.pdf#page=1",
    "sourceLabel": "金管會銀行局｜信用卡重要資訊揭露的有效卡定義"
  },
  "ex-credit-41-1-49": {
    "text": "全職學生申辦現金卡，每家機構首次核給額度的上限為新臺幣二萬元。注意這一數字是「每家、首次」的上限，並不是所有學生一定能取得的額度。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL035378",
    "sourceLabel": "金管會｜金融機構辦理現金卡業務應注意事項（110年）"
  },
  "ex-credit-41-1-50": {
    "text": "現金卡不是核卡一次就不再審查；金融機構須依注意事項至少定期每半年覆審。額度調高、信用異常等情況仍可另外查核，不能一律等到半年期滿。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL035378",
    "sourceLabel": "金管會｜金融機構辦理現金卡業務應注意事項（110年）"
  },
  "ex-credit-41-2-8": {
    "text": "若用銀行借款替代股東本應投入的資本，企業變成以更多負債承擔原本應由股東負擔的損失。題目把這種用途評為較高風險，而不是一切舉債購置資產都相同。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-10": {
    "text": "此處銀行法所稱的擔保，是借款人營業交易直接產生的應收票據。題目口徑區分匯票與本票，不把一般支付用的支票或非真實交易的票據一概算入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條"
  },
  "ex-credit-41-2-17": {
    "text": "企業發行有銀行保證的商業本票後，資金來自買入票券的市場投資人。銀行承擔的是保證信用，未必自己先把同額現金直接撥給企業。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380030",
    "sourceLabel": "銀行辦理票據承兌、保證及貼現業務辦法"
  },
  "ex-credit-41-2-19": {
    "text": "短期授信重點常在一輪營運或單筆銷售收款，例如存貨賣掉後歸還。要求借款人靠長期間累積營運現金分期償債的現金流量型安排，更常作為中長期分析。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-20": {
    "text": "若只取得機器擔保，日後處分時可能遇到機器不易搬離、廠房或土地屬別人等問題。把機器使用的廠房與土地一併納入完整擔保安排，能降低分割處分的風險。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-22": {
    "text": "BOO 是民間興建、持有並經營，沒有 BOT 所指營運期滿移轉給政府的一步。這是題目用來描述民間獨立發電業者模式的核心差異。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-41-2-23": {
    "text": "政治立場、法令變動及政府承諾是否能履行，都是計畫外部因素。施工能否如期、承包商能否把品質做好，則是計畫內部的建造項目，不是同類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-41-2-29": {
    "text": "個案可行性著重市場需求、土地及法令狀況、成本、施工與銷售回收。把建築產品一律標準化是產品策略，不是判斷該案是否有足夠還款能力的必要條件。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-33": {
    "text": "承包商是否做過相近工程、工程費是否有上限，影響工程能否在預算及期限內蓋好。這是完工風險，不是完工後營收、費率或政府政策的變動風險。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=8",
    "sourceLabel": "促進民間參與公共建設法第8條"
  },
  "ex-credit-41-2-41": {
    "text": "短期授信徵信著重近期期限內，營業收入及流動資產變現能否清償。按多年預估、觀察分期償還負擔，是中長期貸款常用的分析，不是本題短期案件列舉範圍。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-2-50": {
    "text": "進口保理商承作的是對進口買方應收帳款的信用風險。國家管制外匯、政治事件致不能付款並不只取決於該買方能力，通常須另看輸出保險等政治風險承保。",
    "source": "https://eimember.eximbank.com.tw/Product/Pages/product1.aspx",
    "sourceLabel": "輸出入銀行｜輸出綜合保險：商業與政治危險"
  },
  "ex-credit-41-2-58": {
    "text": "評估消費者貸款先看借款人自身可持續的收入，才能判斷正常按期還款是否可行。保證人的資力是另外的債權保障，不宜直接當作借款人每月可支用收入。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-65": {
    "text": "公司原則上不得收回、收買或收為質物自己股份，另有法律規定才是例外。題目將原則上不得接受本行股票設質，誤寫成「只要成數八成以下就可以」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=167",
    "sourceLabel": "公司法第167條"
  },
  "ex-credit-41-2-66": {
    "text": "對保時要讓借款人確認完整內容後才簽章，並查明身分和資料。不能在未填明內容的借據空白處預先蓋章；這會讓後續填補內容及真實同意難以驗證。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  }
});

// Individually verified explanations, round 15: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-58-practice-25": {
    "text": "公司可依規則將買回的自家股份轉讓員工、發股票作員工酬勞，或在現金增資時保留額度供員工認購。此題問哪個不屬這組常見持股機制；年終抽獎不是上述認購、酬勞或庫藏股安排。",
    "source": "https://law.moea.gov.tw/LawContent.aspx?id=FL011292",
    "sourceLabel": "經濟部｜公司法第167條之1、第235條之1及第267條"
  },
  "ex-trust-58-practice-57": {
    "text": "集合管理運用帳戶仍是信託業依契約自己設帳、集合管理，並非一律另選獨立保管機構。相反，證券商保證金、投資型保險專設帳簿及特定境外投資人款券，各有不同的指定保管規則。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL020533&media=print",
    "sourceLabel": "金管會｜信託資金集合管理運用管理辦法（帳戶運用及分別管理）"
  },
  "ex-trust-58-practice-65": {
    "text": "資金出入須逐日記錄並通報；整個月的買賣、匯入出與庫存明細則在月終了後十日內申報。別把特定性質匯出、匯入事件的五日規定，套成每月例行申報期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第22條"
  },
  "ex-trust-58-practice-75": {
    "text": "這題問「是否另行通知」，不是問平時要不要揭露。銀行公布的契約範例區分兩端：實際費率高過揭露上限才另行通知；低於區間下限無須特別通知，並非免除平時應做的費率揭露。",
    "source": "https://www.kgibank.com.tw/zh-tw/-/media/files/kgib/disclosure-of-information/stereotyped-contract/18.pdf#page=67",
    "sourceLabel": "凱基銀行｜開戶總約定書（區間揭露通知）"
  },
  "ex-trust-59-practice-1": {
    "text": "預收款信託要先有消費者支付的錢，例如付費買禮券或預訂服務。題目把抵用券當作無償送出的折抵憑證；沒有預收這筆款項，就沒有這筆預收款可以交付信託。",
    "source": "https://www.trust.org.tw/upload/1083049400001.pdf#page=144",
    "sourceLabel": "信託公會彙編｜預收款信託及禮券定型化契約規定"
  },
  "ex-trust-59-practice-16": {
    "text": "本題的「本人」應理解為擬單獨辦理，而非一律不能當委託人。受輔助宣告的客戶辦理受規範的信託投資時須取得輔助人同意，與其他選項著重的身分、居留證明或帳戶資格不同。",
    "source": "https://bank.sinopac.com/upload/sinopac/spbtBookMark/18560ef3b76000007d5f.pdf#page=14",
    "sourceLabel": "永豐銀行公開信託約定｜輔助宣告與投資同意程序"
  },
  "ex-trust-59-practice-58": {
    "text": "先區分日報與月報：保管機構按日通報前一日資金匯入出，按月則在月終了後十日內申報上月證券買賣、資金出入及庫存；選項中的七日不是月報期限。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第16、20、22條"
  },
  "ex-trust-59-practice-65": {
    "text": "有價證券信託本身已由信託業作受託人持有及分別管理，不能一概要求再指定另一家銀行。期貨商營業保證金、投資型保險專設帳簿、海外存託憑證表彰的證券，則各有指定金融機構或保管機構的規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0020024",
    "sourceLabel": "全國法規資料庫｜信託法第1、24條（受託持有與分別管理）"
  },
  "ex-trust-59-practice-68": {
    "text": "以超額買進沖銷為例，越權交易的損失及相關交易稅費由受任人負擔；扣除相關交易稅費後若有利益，歸客戶。這不是保管機構代墊損失，也不讓受任人靠越權交易獲利。",
    "source": "https://www.trust.org.tw/upload/1101031000001.pdf#page=133",
    "sourceLabel": "信託公會彙編｜投信投顧業全權委託投資操作辦法（越權沖銷）"
  },
  "ex-trust-60-practice-39": {
    "text": "以當時臺灣上市 REITs 來看，標的多是商辦、商場、旅館等能經營及收租的商業不動產。題目問市場實務的「主要」，不是法律禁止持有任何住宅、工業設施或其他類型不動產。",
    "source": "https://academy.twse.com.tw/page/library/finance/4.html",
    "sourceLabel": "臺灣證交所｜證好學：不動產投資信託"
  },
  "ex-trust-60-practice-5": {
    "text": "題目講的是按商品風險與客戶承受能力逐一比對的特定保護程序，條文把這要求列於非專業投資人。這不表示銀行對專業投資人從此沒有任何了解客戶、揭露或避免利益衝突的義務。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=22&lsid=FL046790",
    "sourceLabel": "銀行局｜信託業營運範圍等管理辦法第22條"
  },
  "ex-trust-60-practice-60": {
    "text": "交割戶須用保管機構的受託保管專戶名義，清楚表示乙代甲保管。單寫甲或乙，都沒有同時表現客戶及保管關係；原則上這個新臺幣帳戶也只供交割。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400011",
    "sourceLabel": "全國法規資料庫｜華僑及外國人投資證券管理辦法第18條"
  },
  "ex-trust-61-practice-15": {
    "text": "非境外 ETF 的公募制度，把「基金成立滿一年」和「管理機構成立滿二年」分開，故題目把後者說成至少三年不正確。選項所謂核備也不是正式程序名稱，依法是核准或申報生效。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL036585&media=print",
    "sourceLabel": "金管會｜境外基金管理辦法第23、24、27條"
  },
  "ex-trust-61-practice-30": {
    "text": "員工自提不必只包括每月薪資。制度約定時，可以在公司發放年終獎金或紅利時一併提存；這和公司另給的獎助金是兩個資金來源，所以「年終獎金及紅利不宜作為信託資金」錯在把兩者排除。",
    "source": "https://www.moj.gov.tw/media/27716/111%E6%B3%95%E5%8B%99%E7%A0%94%E7%A9%B6%E9%81%B8%E8%BC%AF%E5%85%A7%E6%96%87.pdf?mediaDL=true#page=46",
    "sourceLabel": "法務部法務研究選輯｜員工福利信託的資金提存方式"
  },
  "ex-trust-61-practice-63": {
    "text": "這些存款是基金的款項，要用核准的基金專戶名義與投信及保管銀行自己的款項隔離。保管銀行是負責開戶及收付的機構，其銀行名稱可能出現在完整戶名內，但不能只用銀行自己的戶名。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400121",
    "sourceLabel": "全國法規資料庫｜證券投資信託及顧問法（基金資產登記）"
  },
  "ex-trust-61-practice-67": {
    "text": "國內投資的同一全權委託投資帳戶，原則指定一家保管機構；這不是限制同一客戶只能有一個帳戶。約定投資外國證券時，可另依規定由保管機構在不同地區複委託。",
    "source": "https://acc.trust.org.tw/upload/1121031000001.pdf#page=173",
    "sourceLabel": "投信投顧公會｜全權委託投資操作辦法第27條"
  },
  "ex-trust-62-practice-19": {
    "text": "外幣信託與臺幣信託先分開。一般分行業務分工下，OBU 負責收受外幣信託財產，管理、運用與處分由總行等之信託專責部門統籌。題目鍵採這個原則；依法另獲核准者須另看核准範圍。",
    "source": "https://www.trust.org.tw/upload/108013000001.pdf#page=167",
    "sourceLabel": "信託公會彙編｜金管會 OBU 信託業務函釋（收受與運用）"
  },
  "ex-trust-62-practice-20": {
    "text": "題目問已在執行的定期定額契約。歷史過渡安排是按原約金額續投至委託人全數贖回，不須強制轉換或一律停扣；但僅在適用過渡條款的契約才成立，不能作為今天新增不合規投資的依據。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL000055",
    "sourceLabel": "金管會｜特定金錢信託業務歷史過渡函令第4點"
  },
  "ex-trust-62-practice-28": {
    "text": "臺灣開辦員工持股信託時，參考美國的員工持股計畫與日本的從業員持股信託。辨識重點是讓員工參與持有雇主公司股份；美國401(k)、香港強積金等則不等同此一制度來源。",
    "source": "https://www.pension.url.tw/images/publication/2022-01.pdf#page=3",
    "sourceLabel": "中國信託｜員工福利信託之介紹（退休基金協會刊載）"
  },
  "ex-trust-62-practice-30": {
    "text": "股票由信託持有時，不能只因某人是委託人或持股會代表便認定他能直接投票。改選董事時採累積投票，選舉權可以集中支持一人，也可按規定分配給數人；這和受託人能否參選是兩回事。",
    "source": "https://law.moea.gov.tw/LawContent.aspx?id=FL011292",
    "sourceLabel": "經濟部｜公司法第181、198條（分別行使與董事選舉）"
  },
  "ex-trust-62-practice-5": {
    "text": "題目採舊版外幣特定金錢信託規則：原則以同一外幣收款及贖回。若轉換成另一計價幣別的基金，後續書件及書面風險告知符合規定時，才有按買回基金外幣付款的例外。這不是新臺幣收付規則。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008001",
    "sourceLabel": "中央銀行｜銀行業辦理外匯業務作業規範歷史第10點"
  },
  "ex-trust-62-practice-78": {
    "text": "外資保管不只是保管股票和交割，也可把股利、股東會等公司重大訊息通知客戶。其餘選項混用不同角色或規格：A-3 不是穆迪符號，投信基金的表決權也不能因持股比例就自動改由保管銀行決定。",
    "source": "https://www.sc.com/tw/wholesale/securities-services/",
    "sourceLabel": "渣打銀行臺灣｜境外華僑及外國機構投資人證券保管服務"
  }
});

// Individually verified explanations, round 15: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-45-2-77": {
    "text": "印完密碼單再把能還原密碼的檔案封存，仍多留一份敏感資料。該留的是印製份數、經手人和簽核紀錄，不是密碼本身。PCI 支付卡製卡規範明定，印製後要把密碼從印製系統安全刪除。",
    "source": "https://listings.pcisecuritystandards.org/documents/PCI_CP_v1_1_ROC_Reporting_Template_Physical_June_2016b.pdf#page=89",
    "sourceLabel": "PCI 安全標準委員會《Card Production》PIN列印實體控管（2016）"
  },
  "ex-control-46-2-57": {
    "text": "本題問營業單位財管業務的法令遵循查核。依法，財管業務的法規遵循情形須納入營業單位的一般或專案查核；國內營業單位每年至少有一般查核及專案查核各一次。別把這題和法令遵循自行評估的半年頻率混在一起。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/MapTable.aspx?fileid=0000096645",
    "sourceLabel": "銀行局《金融控股公司及銀行業內部控制及稽核制度實施辦法》歷史第15條"
  },
  "ex-control-46-2-65": {
    "text": "本題是特約商店異常交易的跨機構詐欺通報，不是將持卡人逾期繳款登進信用資料。依財政部90年全國信用卡會議結論，聯合信用卡處理中心是接受信用卡同業緊急通報及偽冒資料的窗口。",
    "source": "https://www.nccc.com.tw/wps/wcm/connect/zh/home/BusinessOperations/BusinessIntroduction/CrimePreventionWindow",
    "sourceLabel": "聯合信用卡處理中心〈詐欺犯罪防制通報窗口〉（財政部90年會議）"
  },
  "ex-control-46-2-76": {
    "text": "保密不等於把可供盤點的標識全部藏在媒體內。外部可標記不洩漏內容的管理編號或處理分類，方便辨識，但不應直接寫出機密內容；特定受控環境可依另定的例外管理。",
    "source": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-53r2.pdf#page=108",
    "sourceLabel": "NIST SP 800-53 Rev.2 MP-3：可移動媒體外部標記（控管原則對照）"
  },
  "ex-control-47-1-15": {
    "text": "ATM可保留必要交易紀錄，例如題列用於查證的卡號、有效期限與交易序號。使用者代號不在例外之列，不得另外存留下來。這題考的是只留下查證交易所需的資料。",
    "source": "https://www.trust.org.tw/upload/1120001034-0-2.pdf#page=67",
    "sourceLabel": "銀行公會《金融機構辦理電子銀行業務安全控管作業基準》112年修正說明表，CD／ATM"
  },
  "ex-control-47-2-35": {
    "text": "開狀銀行已對信用狀項下付款承作授信，貨物途中受損會影響債權保障，所以題意是買方投保、但開狀銀行為保險受益人。信用狀款項的受益人仍通常是賣方，不能把兩種受益人混為一談。",
    "source": "https://www.bok.com.tw/download?_com_khb_announcearea_AnnounceList_INSTANCE_cjec_fileID=625016&p_p_cacheability=cacheLevelPage&p_p_id=com_khb_announcearea_AnnounceList_INSTANCE_cjec&p_p_lifecycle=2&p_p_mode=view&p_p_resource_id=download&p_p_state=normal#page=1",
    "sourceLabel": "高雄銀行《委任開發信用狀契約》第15條（FOB／CFR保險受益實務對照）"
  },
  "ex-control-47-2-37": {
    "text": "光票是否能退回或追索，要看付款地法規及瑕疵類型。以兆豐銀行公開說明為例，美國付款票據正面偽造是一年，背書偽造是三年。不能把任何偽造或變造一概說成支存戶都有三年可以申請退票。",
    "source": "https://www.megabank.com.tw/personal/savings/foreign-service/clean-cllection",
    "sourceLabel": "兆豐銀行〈光票託收／買入〉追索風險說明"
  },
  "ex-control-48-2-45": {
    "text": "此題沿用88年作業要點：銀行應客戶要求推介國外有價證券，不得因這個推介行為向客戶收費；推介計畫要先經銀行負責人核准，資料至少存一年。該要點於99年停止適用，不能據此推論今天所有信託收費都被禁止。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006553&media=print",
    "sourceLabel": "財政部88年《銀行辦理指定用途信託資金業務應客戶要求推介外國有價證券作業要點》第1、12、15點（99年停止適用）"
  },
  "ex-control-49-2-65": {
    "text": "異常刷卡或假消費真變現是信用卡詐欺風險，題目要找處理同業詐欺通報的聯合信用卡處理中心。金融聯合徵信中心處理金融信用資料，不是這個跨機構的交易詐欺通報窗口。",
    "source": "https://www.nccc.com.tw/wps/wcm/connect/zh/home/BusinessOperations/BusinessIntroduction/CrimePreventionWindow",
    "sourceLabel": "聯合信用卡處理中心〈詐欺犯罪防制通報窗口〉（財政部90年會議）"
  },
  "ex-control-49-2-53": {
    "text": "匿名的顧客查核，是檢查第一線人員平常如何接待、說明，不是免除商品風險評估或替代適合度程序。北富銀在113年即公開說明採用受訓人員匿名查核服務，屬服務品質管理工具。",
    "source": "https://www.fubon.com/financialholdings/news/news_1241219_590748.htm",
    "sourceLabel": "富邦金控113年：台北富邦銀行匿名服務查核實務"
  }
});

// Individually verified explanations, round 15: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-25": {
    "text": "二分之一是刑法第318條之2的加重上限，不是一律加重一半。題意須限於使用電腦犯第316至318條列舉的洩密罪；若只涉及第132條公務員洩漏應秘密資料，不能直接套用這條加重規定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=318-2",
    "sourceLabel": "刑法第318條之2｜利用電腦犯特定洩密罪"
  },
  "ex-credit-42-1-33": {
    "text": "逆向房貸的回收仰賴房屋價值，還要考量借款人比預期長壽以及利率變動造成的成本，因此準則列房價、長壽與利率三種風險，並未把匯率列入此組。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/fc751f9a-c8e0-4861-b9a5-8849faf080b9/4_%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E7%AC%AC14%E6%A2%9D%E3%80%81%E7%AC%AC20%E6%A2%9D%E4%B9%8B%E4%BF%AE%E6%AD%A3%E5%B0%8D%E7%85%A7%E8%A1%A8%E5%8F%8A%E9%99%84%E8%A1%A8%E2%80%8B.pdf#page=1",
    "sourceLabel": "銀行公會會員授信準則第20條之4｜逆向抵押"
  },
  "ex-credit-42-1-36": {
    "text": "自償性是把特定交易未來的回款拿來清償融資，例如出貨後的應收款。融資性商業本票主要為籌資發行，給予保證並不會使其憑空產生特定交易的回款。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000310873#page=3",
    "sourceLabel": "金管會｜貿易融資及自償性"
  },
  "ex-credit-42-1-43": {
    "text": "催收對象是債務人本人或負有義務的保證人；把工作交外部公司，不會讓本來無義務的同事、親友變成可以追討的對象。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=131",
    "sourceLabel": "財政部函｜自辦或委外都不得對第三人催收"
  },
  "ex-credit-42-2-10": {
    "text": "法人股東若自己當選或推代表人當選銀行董監事，須辨識法人、其董事長及依法執行職務的人。A 公司其他董監事不會單憑在 A 公司任職就成為這家銀行的負責人。",
    "source": "https://law.banking.gov.tw/Chi/printNewsContent.aspx?msgid=2667",
    "sourceLabel": "金管會111年函｜銀行法人股東的負責人認定"
  },
  "ex-credit-42-2-72": {
    "text": "特別拍賣是兩次減價拍賣未售出、債權人又不承受後的公告應買程序。應買人可在公告日起三個月內，依先前拍賣條件表示願買。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條｜特別拍賣"
  },
  "ex-credit-43-1-8": {
    "text": "保證人法定的抗辯或拒絕清償權，原則上不能事先要求他全數放棄；須有法律另外規定才能例外。是否到了可主張時才放棄則是另一個問題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=739-1",
    "sourceLabel": "民法第739條之1｜保證人權利不得預先拋棄"
  },
  "ex-credit-43-1-18": {
    "text": "抵押權一般在不動產拍賣後消滅，權利改由賣得價款優先實現。其他債權人先聲請，第一順位銀行仍應向法院陳報參與分配；法定承受原債務的例外非此題設定。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=98",
    "sourceLabel": "強制執行法第98條｜拍賣與抵押權消滅"
  },
  "ex-credit-43-1-29": {
    "text": "債務到期後同意續借，本質上是銀行再決定承擔一期信用風險。舊資料可能不再反映借款人現況，應按新承作看待，不因只是換一張借據而免審。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000382261#page=107",
    "sourceLabel": "金管會｜銀行資本適足性計算方法・擔保品重估"
  },
  "ex-credit-43-1-33": {
    "text": "資金供較長期間的營運需要，還款看企業持續營業所帶來的收入與盈餘，而不是只等某張客票到期就收回全部款項。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/ba977ffc-bc7d-452b-a77c-323bd9efb902/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf#page=5",
    "sourceLabel": "銀行公會｜會員授信準則第12、13條"
  },
  "ex-credit-43-1-34": {
    "text": "買方委託承兌讓買方延後支付採購款，但銀行承擔到期付款責任；因此要了解買方的營運和收現能力，徵審重點與一般營運週轉金相近。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜買方、賣方委託承兌"
  },
  "ex-credit-43-1-44": {
    "text": "本國銀行對單一法人以總行淨值15％為授信總餘額上限，無擔保部分另限5％。計算須與所屬銀行其他單位合併，不是每個分行各有15％。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=2&lsid=FL006484",
    "sourceLabel": "國際金融業務分行管理辦法第2條｜單一客戶限額"
  },
  "ex-credit-43-1-45": {
    "text": "出口結匯的交易文件由出口廠商提示，以核實出口收入；國外同業的委託文件屬不同情境，不能把它當成出口商辦出口結匯的一般憑證。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "中央銀行｜指定銀行辦理外匯業務應注意事項（111年版）"
  },
  "ex-credit-43-2-5": {
    "text": "民法自110年7月20日起約定利率逾週年16％的部分無效；題目的15％不是民法的通用上限。信用卡等特別規範另看，不應套到這道民法與票據法比較題。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=205",
    "sourceLabel": "民法第205條｜約定利率上限"
  },
  "ex-credit-43-2-6": {
    "text": "當時依93年金管會令，消費者貸款與信用卡循環餘額合計不得超過100萬元，扣除60萬元還有40萬元。該令已廢止，114年7月10日起合計額度改為200萬元。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=3&datatype=etype&eadmin=1&edate=20041031&recordNo=2&sdate=20041001",
    "sourceLabel": "金管銀（一）字第0930028311號｜舊額度一百萬元"
  },
  "ex-credit-43-2-8": {
    "text": "銀行法按專業目的列中小企業信用、輸出入信用與工業信用等。題目考這些專業銀行的法律分類，不是在問今天市場上仍有哪些銀行用這些名稱。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380001",
    "sourceLabel": "銀行法｜專業銀行章"
  },
  "ex-credit-43-2-21": {
    "text": "承諾不再將某物另給第三人設定擔保，與銀行已取得抵押權或質權不同。反面承諾並不在銀行法第12條擔保授信的列舉項目。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條｜擔保授信"
  },
  "ex-credit-43-2-52": {
    "text": "遠期買賣外匯能鎖定與商業收付款相同幣別及金額的未來匯率。買黃金則承受另一個市場的價格變動，不能視為題目中直接抵銷收付款匯率差額的方法。",
    "source": "https://www.cotabank.com.tw/web/exchange/",
    "sourceLabel": "三信銀行｜遠期結匯與進出口外匯"
  },
  "ex-credit-43-2-69": {
    "text": "雙方私下簽和解，雖有契約效力，但不在執行法列舉的執行名義內。法院和解、法院調解，或依法載明得逕受強制執行的公證書，則屬不同情況。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條｜執行名義"
  },
  "ex-credit-43-2-72": {
    "text": "票據法允許本票執票人聲請法院裁定後，直接對發票人強制執行。這是對本票發票人的特別程序，不能把同一裁定當作向背書人求償的依據。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=123",
    "sourceLabel": "票據法第123條｜本票發票人之強制執行"
  },
  "ex-credit-43-2-73": {
    "text": "抵押物受其他債權人查封並為銀行知悉或受法院通知時，最高限額抵押權原擔保債權原則上確定。題目以增補契約延原債務，而不是另作一筆借新還舊，避免新債權不在原擔保範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=881-12",
    "sourceLabel": "民法第881條之12｜最高限額抵押權之原債權確定"
  },
  "ex-credit-43-2-75": {
    "text": "債權人先催討可以中斷時效，但是若請求後六個月內未起訴，法律視為沒有中斷。不能只憑寄出一封催款信就以為時效重算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=130",
    "sourceLabel": "民法第130條｜請求後六個月內起訴"
  },
  "ex-credit-43-2-76": {
    "text": "借據是私文書，提出它的一方原則上證明真正；相對方承認真正才不必證明。若先證明是本人簽章，可另依第358條推定文書真正，不是簽名一被否認就把責任轉給被告。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=357",
    "sourceLabel": "民事訴訟法第357條｜私文書舉證"
  },
  "ex-credit-43-2-77": {
    "text": "活期存款的客戶有對銀行的返還請求；若同一人欠銀行的金錢債務也到期，且沒有法定或契約限制，兩筆同種給付可抵銷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=334",
    "sourceLabel": "民法第334條｜抵銷要件"
  },
  "ex-credit-43-2-79": {
    "text": "納稅義務人的財產、所得資料原則上保密。債權銀行須提出確定判決或其他執行名義證明其符合例外，不能僅憑授信合約要求稅捐機關交出資料。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0340001&flno=33",
    "sourceLabel": "稅捐稽徵法第33條｜資料保密及債權人例外"
  },
  "ex-credit-43-2-80": {
    "text": "查封後不能靠把不動產轉讓、再設抵押權等方式妨礙執行；這些行為對執行債權人不生效力，不等同於說一切當事人之間的法律行為絕對無效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=51",
    "sourceLabel": "強制執行法第51條｜查封效力"
  },
  "ex-credit-42-2-11": {
    "text": "沒有法人人格的行號，其退票紀錄原則上與負責人個人名義合併；銀行按自然人身分查負責人個人戶即可取得合併資料。",
    "source": "https://www.twnch.org.tw/inqService04.html",
    "sourceLabel": "台灣票據交換所｜查詢應注意事項"
  },
  "ex-credit-44-1-2": {
    "text": "銀行負責人相關的自然人範圍包括配偶、三親等內血親及二親等內姻親。姨媽是三親等旁系血親，姨丈是相應的三親等姻親，已超出限制。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33-1",
    "sourceLabel": "銀行法第33條之1｜利害關係人"
  },
  "ex-credit-44-1-14": {
    "text": "本票是發票人給出的支付承諾，由發票人到期付款。匯票、支票則以發票人委託付款人為基本結構，所以看題目是「自己支付」還是「委託支付」。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=3",
    "sourceLabel": "票據法第3條｜本票定義"
  },
  "ex-credit-44-1-15": {
    "text": "保付支票經付款人保付後，責任重心已轉到付款人，票據法第138條明定不適用第18條第1項的止付規則；票據喪失仍可依法處理，不是權利一概消滅。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=138",
    "sourceLabel": "票據法第138條｜保付支票"
  },
  "ex-credit-44-1-17": {
    "text": "以書面合意約定管轄，只能就一定法律關係所生訴訟定第一審法院，不會因借據上的條款改變法定的上訴審法院。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=24",
    "sourceLabel": "民事訴訟法第24條｜合意管轄"
  },
  "ex-credit-44-1-19": {
    "text": "強制執行的必要費用依法由債務人負擔。債權人聲請時可能先預納，這只是讓程序能進行，不等於最終應由債權人負擔。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=28",
    "sourceLabel": "強制執行法第28條｜執行費用"
  },
  "ex-credit-44-1-28": {
    "text": "雙方各投資達對方資本一半，已跨過公司法相互投資公司三分之一的門檻。題目以相互投資加上足夠持股比率認定，不是看企業是否同名。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=369-9",
    "sourceLabel": "公司法第369條之9｜相互投資公司"
  },
  "ex-credit-44-1-29": {
    "text": "通常依企業總授信金額決定徵提資料，但本票保證另受業務法規拘束，不能以未達三千萬元免收經會計師查核簽證的報表；兩種門檻要分開。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf#page=5",
    "sourceLabel": "銀行公會會員徵信準則（112年）｜會計師簽證"
  },
  "ex-credit-44-1-35": {
    "text": "存單面額是質借成數可以核給的上限基礎，並無一個全體銀行都須採用的固定百分比。由開發存單的銀行依個案在面額內辦理。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC01.aspx?lno=2&lsid=FL006639",
    "sourceLabel": "定期存款質借及中途解約辦法第2條"
  },
  "ex-credit-44-1-37": {
    "text": "題目對照舊函特別列的風險：地上權效期、成本、取得喪失或變更，以及抵押權效力範圍。市價仍可能是估價資訊，但不是函中與這些並列的風險事項。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=18&datatype=etype&eadmin=1&edate=20000531&recordNo=2&sdate=20000501",
    "sourceLabel": "台財融字第89731055號｜地上權抵押風險"
  },
  "ex-credit-44-1-38": {
    "text": "遠期進口押匯、貨物未實際進口的三角貿易，以及未拿貨物單據設質的進口押匯，是金管會函中特別排除在例外外的三類，仍須按第32條控管利害關係人無擔保授信。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=6&datatype=etype&eadmin=1&edate=20040931&recordNo=3&sdate=20040901",
    "sourceLabel": "金管銀（一）字第0938011606號｜進出口押匯例外"
  },
  "ex-credit-44-2-5": {
    "text": "權利上有效設定的質權是銀行法第12條第二款的擔保方式。單純提供資料或承諾日後補擔保，並不等於銀行已取得這種擔保權。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條｜擔保授信"
  },
  "ex-credit-44-2-6": {
    "text": "同一法人全部授信有15％上限，但其中無擔保授信另有5％上限；兩項都是用授信銀行本身的淨值，不是用客戶公司資本額來算。",
    "source": "https://law.banking.gov.tw/chi/FLAW/PrintFLAWDOC01.aspx?lno=2&lsid=FL052067",
    "sourceLabel": "銀行法第33條之3授權辦法第2條｜同一法人限額"
  },
  "ex-credit-44-2-10": {
    "text": "自112年1月1日起滿18歲即成年，原則上能自行作成保證意思表示，不必取得父母同意。這不免除銀行依風險與法定規範再審查保證條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=12",
    "sourceLabel": "民法第12條｜成年年齡"
  },
  "ex-credit-44-2-11": {
    "text": "「同一關係人」在授信額度條文所列是本人、配偶、二親等內血親及一定的企業關聯，並沒有把三親等姻親一概加進來；不要與第33條之1的利害關係人混用。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33-3",
    "sourceLabel": "銀行法第33條之3｜同一關係人"
  },
  "ex-credit-44-2-15": {
    "text": "雖然遠期支票來自真實交易，主管機關對銀行法第12條第3款的解釋指向第15條的商業票據，也就是匯票、本票。銀行收支票作為客票輔助融資，不因此當作該款法定擔保。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380067&flno=2",
    "sourceLabel": "銀行法施行細則第2條｜商業票據擔保"
  },
  "ex-credit-44-2-18": {
    "text": "題目描述進入與本業技術、通路或商品無關的市場，不是合併競爭對手，也不是買下供應商；這是題稱複合式合併，對應公平會分類中的多角化結合。",
    "source": "https://law.ftc.gov.tw/law/LawContent.aspx?id=FL039748",
    "sourceLabel": "公平會｜結合申報案件之處理原則"
  },
  "ex-credit-44-2-31": {
    "text": "依公司法第247條，公開發行股票公司以公司現有資產減負債，再取餘額二分之一，作為所問無擔保公司債總額上限。若另有證券交易法等特別規定，須再按適用情形判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=247",
    "sourceLabel": "公司法第247條｜公開發行公司債限額"
  },
  "ex-credit-44-2-39": {
    "text": "以近三年（營業不及三年時按已有開業年度）課稅後平均淨利，比擬發債的年利息總額。若不足利息的150％，就落入公司法不得發行無擔保公司債的情形。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=249",
    "sourceLabel": "公司法第249條｜不得發行無擔保公司債之情形"
  },
  "ex-credit-44-2-70": {
    "text": "首次拍賣加上兩次減價仍流標，且債權人不願承受，法院公告後有三個月可按原定條件應買。法院應在第二次減價拍賣期日終結後十日內公告，兩個期限的起算點不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=95",
    "sourceLabel": "強制執行法第95條｜特別拍賣"
  },
  "ex-credit-44-2-77": {
    "text": "依拍賣抵押物裁定聲請執行，效力限於裁定所指的抵押物，不是借款人名下全部財產都可查封。要執行其他財產，須有相應的一般執行名義。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=4",
    "sourceLabel": "強制執行法第4條｜執行名義"
  },
  "ex-credit-44-2-78": {
    "text": "「二年」不是一般契約約定違約金的通用消滅時效。應先辨別請求權性質及有無特別規定；若無較短的法定期間，再回到民法第125條的一般時效。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=125",
    "sourceLabel": "民法第125條｜一般消滅時效"
  },
  "ex-credit-44-2-79": {
    "text": "本金或利息超過約定清償期三個月，是一般時間門檻；未滿三個月若已向主、從債務人訴追或處分擔保品，也可能成為逾期放款。單有兩個月欠息並不必然算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條｜逾期放款"
  },
  "ex-credit-44-2-80": {
    "text": "延緩假扣押執行只暫停程序，不會使原擔保原因消失，也不等於對方同意返還。能不能取回提存物，要另外符合提存法的返還條件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010012&flno=18",
    "sourceLabel": "提存法第18條｜擔保提存物返還"
  },
  "ex-credit-45-1-6": {
    "text": "外匯不限實體外國貨幣；管理外匯條例也納入外國票據及外國有價證券，三種都在本條的定義範圍。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380026&flno=2",
    "sourceLabel": "管理外匯條例第2條｜外匯定義"
  },
  "ex-credit-45-1-14": {
    "text": "發票年月日是支票法定必要記載，不填不能成立有效支票。題目不是說票據可約日後填寫，而是問銀行遇到提示時仍缺日期的支票能否付款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=125",
    "sourceLabel": "票據法第125條｜支票必要記載"
  },
  "ex-credit-45-1-15": {
    "text": "過了提示期限，若尚未撤銷付款委託且發票未滿一年，付款人仍得付款。提示逾期主要會影響票據追索，不代表銀行從期限最後一刻起必須拒付。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=136",
    "sourceLabel": "票據法第136條｜提示後付款"
  },
  "ex-credit-45-1-16": {
    "text": "本票對發票人的票據權利原則上自到期日起算三年。見票即付本票則從發票日起算，不能把支票對發票人的一年期間套用到本票。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380028&flno=22",
    "sourceLabel": "票據法第22條｜票據時效"
  },
  "ex-credit-45-1-27": {
    "text": "公司有自己的法人人格和票信戶別，負責人相同也不把各公司與個人退票一併計算；要逐戶查。這與不具法人人格的行號不同。",
    "source": "https://www.twnch.org.tw/inqService04.html",
    "sourceLabel": "台灣票據交換所｜查詢應注意事項"
  },
  "ex-credit-45-1-31": {
    "text": "相互投資公司的法定門檻是各達對方有表決權股份或資本總額三分之一，而不是各四分之一。是否另有控制從屬關係，仍可依實質控制另判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080001&flno=369-9",
    "sourceLabel": "公司法第369條之9｜相互投資公司"
  },
  "ex-credit-45-1-38": {
    "text": "銀行徵提金融控股公司持有的子公司股票，金管會認為欠缺充分的實質擔保效果，不能計作第12條擔保授信；對銀行風險控管而言應按無擔保授信認定。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=6&datatype=etype&eadmin=1&edate=20040931&recordNo=1&sdate=20040901",
    "sourceLabel": "金管銀（六）字第0936000531號｜金控子公司股票設質"
  },
  "ex-credit-45-1-43": {
    "text": "個人消費貸款催收不能靠干擾、向與債務無關的人追討來施壓。親友知道借款人下落，並不因此取得債務人或保證人身分。",
    "source": "https://law.banking.gov.tw/Eng/ChiContent.aspx?msgid=131",
    "sourceLabel": "財政部函｜自辦或委外都不得對第三人催收"
  },
  "ex-credit-45-1-49": {
    "text": "收單契約應規範店家非有正當理由不得拒絕刷卡或限制刷卡金額。不能單以消費額低於店家自訂門檻作為拒刷理由。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC01.aspx?lno=27&lsid=fl006433",
    "sourceLabel": "信用卡業務機構管理辦法第27條"
  },
  "ex-credit-45-2-13": {
    "text": "妹婿是二親等姻親，外甥是三親等血親，兩位都在銀行法第33條之1範圍；堂姊是四親等血親，姨丈是三親等姻親，均不計入。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=33-1",
    "sourceLabel": "銀行法第33條之1｜利害關係人"
  },
  "ex-credit-45-2-27": {
    "text": "最低存貨、應收款底量要長期留在營業流程裡，不會在一次銷售收款後消失。以中期融資支應經常性週轉金，比一直借短展期更符合資金用途。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%B7%A5%E5%95%86%E4%BC%81%E6%A5%AD%E8%B2%B8%E6%AC%BE",
    "sourceLabel": "土地銀行｜工商企業營運週轉融資"
  },
  "ex-credit-45-2-71": {
    "text": "支票原有的較短時效，在法院和解成立、請求權由與確定判決同效的名義確定後，依民法第137條重算五年。聲請未成立或私下談妥，不會當然取得這種效果。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=137",
    "sourceLabel": "民法第137條｜時效中斷、重行起算"
  },
  "ex-credit-45-2-76": {
    "text": "調查財產可依法命債務人報告或向機關查調；限制人身自由的拘提另須符合法定事由、程序，不能只因要找財產便請法院直接拘提。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0010004",
    "sourceLabel": "強制執行法第19至22條｜財產調查、拘提及管收"
  },
  "ex-credit-45-2-77": {
    "text": "假扣押及假處分用來在本案確定前保全將來執行。假執行是未確定判決先具有執行力的機制，不能因名詞都有「假」就列入同一保全程序。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=522",
    "sourceLabel": "民事訴訟法第522條｜假扣押"
  },
  "ex-credit-45-2-78": {
    "text": "一般是應還本金或利息超過清償期限三個月應列報逾期；若三個月內已訴追或處分擔保品，也可能提前列報。符合法定免列報例外則另行判斷。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條｜逾期放款"
  },
  "ex-credit-46-1-28": {
    "text": "到期續借屬新承作，擔保品不能直接沿用上次價值；應依借戶現況重新徵信、評估擔保品的價值變動與變現性。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000382261#page=107",
    "sourceLabel": "金管會｜銀行資本適足性計算方法・擔保品重估"
  },
  "ex-credit-46-1-33": {
    "text": "對金控公司授信時，把該金控持有的子公司股票設質只是一項風險控制措施，仍不能照金管會解釋列為第12條的擔保授信。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=6&datatype=etype&eadmin=1&edate=20040931&recordNo=1&sdate=20040901",
    "sourceLabel": "金管銀（六）字第0936000531號｜金控子公司股票設質"
  },
  "ex-credit-47-2-1": {
    "text": "自114年7月10日起，銀行法第32條的消費者貸款例外合計上限為每人200萬元；計算包括信用卡循環信用「餘額」，並不是只算新增貸款本金。",
    "source": "https://law.banking.gov.tw/chi/NewsContent.aspx?msgid=2848",
    "sourceLabel": "金管銀法字第11402720286號｜新額度二百萬元"
  },
  "ex-credit-47-2-11": {
    "text": "第12條的營業應收票據，依銀行法施行細則指第15條所定商業票據：由商品交易或勞務所產生的匯票、本票，而不包括支票。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380067&flno=2",
    "sourceLabel": "銀行法施行細則第2條｜商業票據擔保"
  },
  "ex-credit-47-2-78": {
    "text": "其他債權人查封、並由銀行知悉時，最高限額抵押權所擔保債權原則即確定。保留原債務的增補契約可維持原關係；借新還舊另立債權，不得當然列入原抵押擔保。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=881-12",
    "sourceLabel": "民法第881條之12｜最高限額抵押權之原債權確定"
  },
  "ex-credit-48-2-36": {
    "text": "通知銀行是代開狀行處理通知或承兌，並沒有在本題變成到期付款人。應看匯票與信用狀指定的付款人；一銀公開國內付款／承兌表單即指定開狀單位付款。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-48-2-44": {
    "text": "買入光票是銀行收買不附貨運單據的外幣票據；進口授信則是開狀、代墊進口貨款、承兌等與進口交易相連的業務，不能只因都在外匯櫃檯辦理就並在一起。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯分類與匯兌"
  },
  "ex-credit-48-2-46": {
    "text": "賣方允許延期收款時，開狀行承兌而不立即支付現金。舊式標準分錄借記「應收承兌票款」、貸記「承兌匯票」；原央行函於110年6月4日停止適用，題目是考該帳務概念而非現行統一分錄。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/173?soid=7624",
    "sourceLabel": "中央銀行｜遠期信用狀舊式分錄（停止適用）"
  },
  "ex-credit-48-2-54": {
    "text": "出口信用狀週轉金是銀行在出貨前提供的資金，不能只憑交易有信用狀就推定所有案件都是銀行法的擔保授信。須另核對是否取得第12條列舉的抵押權、質權等。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=12",
    "sourceLabel": "銀行法第12條｜擔保授信"
  },
  "ex-credit-44-2-43": {
    "text": "依考試當時的央行作業規範，外幣貸款原則不得兌換成新臺幣，其中出口後的出口外幣貸款例外。因此出貨前取得的同類外幣貸款仍受原則限制。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA04C008010",
    "sourceLabel": "中央銀行｜指定銀行辦理外匯業務應注意事項（111年版）"
  },
  "ex-credit-39-1-21": {
    "text": "債務人不服有執行名義的債權人列入分配，不能概括說對該人提起一般的執行異議之訴即可。應以第14條的法定事由，提起分配表異議之訴，區分爭執的程序標的。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=41",
    "sourceLabel": "強制執行法第41條"
  },
  "ex-credit-39-1-26": {
    "text": "題目用的是銀行員因承辦取得借款資料、負保密義務卻無故告知第三人的情形。若該資料屬於第317條保護的工商秘密，可能成立妨害秘密，最高一年；不能只因出現洩漏就改以背信論。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=317",
    "sourceLabel": "中華民國刑法第317條"
  },
  "ex-credit-39-1-28": {
    "text": "日期拉長後，當初的估價不一定還能反映擔保品的實際可回收價值。授信展期依規範重新辦理擔保品估價，避免把前一筆信用決定的價格直接沿到新期限。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-1-33": {
    "text": "提前還款違約金不是每次提前清償都能收。題目以已與客戶另行磋商、且客戶在約定限制下提前還款為前提，還須實際符合當時規範的計算及適用方式。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-39-1-38": {
    "text": "賣方以某筆買賣形成的票據請銀行承兌，和銀行辦貼現時一樣，要先查核交易真實性、票據及相關當事人信用。不是只看賣方想提前取得多大金額。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-1-42": {
    "text": "催收借貸債務只能向依法負履行義務的人主張，不能藉騷擾或向無清償義務的第三人討錢來施壓。向保證人合法催請與干擾無關第三人是兩回事。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=14&lsid=FL040528",
    "sourceLabel": "金融機構作業委外處理辦法第14條：禁止干擾或催討第三人"
  },
  "ex-credit-39-1-50": {
    "text": "信用卡規範將當期消費款項的百分之十列為最低應繳的計算基礎之一，本期分期本息、超額使用與循環利息等也另計。題目的錯在把當期預借現金直接寫成只按一成計。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?ID=FL049932",
    "sourceLabel": "金融監督管理委員會｜信用卡定型化契約範本"
  },
  "ex-credit-39-2-10": {
    "text": "保證書到期前，授信單位可備妥變更申請、敘明理由，向信保基金申請延長三個月。這是保證書效期延長，不是借款本身必然展期，也不能等效期已過再直接沿用。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小企業信用保證基金｜間接保證"
  },
  "ex-credit-39-2-23": {
    "text": "聯貸簽約後需要一個窗口統一通知撥款、繳息及貸後追蹤，題庫以主辦銀行指這個負責方。實務文件若另約定管理銀行或代理行，則由契約明定的一方履行。",
    "source": "https://www.lma.eu.com/news-publications/lma-guides?itemid=1&search_str=facility+agreement",
    "sourceLabel": "Loan Market Association｜聯貸契約指引"
  },
  "ex-credit-39-2-28": {
    "text": "國內遠期信用狀到期付款應循開狀責任提示；選項中的通知銀行只是傳遞信用狀訊息，不因代辦通知就替代開狀銀行的最終付款地位。",
    "source": "https://www.firstbank.com.tw/sites/fcb/files/1565684186311#page=1",
    "sourceLabel": "第一銀行｜國內匯票付款／承兌申請書"
  },
  "ex-credit-39-2-36": {
    "text": "題目用簡易估算法先加總應收帳款300、應收票據200、存貨500、預付貨款200，再扣應付帳款300和預收貨款100。單位都是萬元，等於1,200減400，淨需週轉800萬元。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-39": {
    "text": "題目引用舊《物權法》的不得抵押項目，其中包括土地所有權。不可把土地本身的所有權與依法可抵押的建設用地使用權混為一談；現行《民法典》另以第399條規定。",
    "source": "https://www.audit.gov.cn/n7/n34/n58/c109665/content.html",
    "sourceLabel": "中國審計署所載舊物權法第184條（歷史規範）"
  },
  "ex-credit-39-2-42": {
    "text": "擔保提貨是提單還沒到，銀行先為貨物交付承諾責任，讓進口商先領貨。辦妥提貨後，不能再用單據差異反悔拒付；是否已提出相關承諾，應看個案約款。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/63456825-a0ba-4902-b98c-a63a08f4f9ec#page=1",
    "sourceLabel": "臺灣銀行｜擔保提貨／副提單背書申請書"
  },
  "ex-credit-39-2-48": {
    "text": "出口商把信用狀約定的單據交銀行押匯，銀行在收回國外票款以前先給出口商錢，題目以「墊款」描述。這不是銀行只代寄文件但未先付資金的純託收。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/0455f294-65e7-4d15-af37-3e3c1437d3a9#page=1",
    "sourceLabel": "臺灣銀行｜出口押匯貼現申請書"
  },
  "ex-credit-39-2-55": {
    "text": "房貸投保火險時，銀行的權利來自抵押權附加條款所約定的賠款受領安排，而不是變成房屋所有人。題庫把以擔保債權範圍受保護的銀行簡稱為受益人。",
    "source": "https://www.treif.org.tw/tw/xcfaq?xsmsid=0L302400374107756236",
    "sourceLabel": "住宅地震保險基金｜重置成本與抵押權附加條款"
  },
  "ex-credit-39-2-56": {
    "text": "消費貸款通常小額而件數多，常以標準流程處理，再用同一產品或客群的還款表現檢視政策是否有效。這是組合管理，不是只靠單一大企業案件的專案分析。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-61": {
    "text": "婚姻、家庭資料在題目的分類是用來觀察生活安排的穩定性，不是可直接加進收入的金額。實務評估仍應依可驗證財務能力及合規條件，不應憑婚姻狀況就推定個人還款好壞。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-2-64": {
    "text": "抵利房貸把貸款計息與客戶在同一機構維持的存款關係連起來，所以題目分類是關係定價。這不是所有借款人都能拿同一折扣，而是優惠取決於相關存款條件。",
    "source": "https://bank.sinopac.com/sinopacBT/webevents/dawho/hot/mortgage/faq.html?FaqName=FAQ16",
    "sourceLabel": "永豐銀行｜房貸、循環額度及計息實務"
  },
  "ex-credit-39-2-74": {
    "text": "題目限定的是信保代償範圍內的逾期利息，從該授信到期或視為到期起最多算六個月。不是說銀行自己任何逾期利息都只能向借款人算六個月。",
    "source": "https://www.smeg.org.tw/basic/?code=node2073&func=node&join=2073&mode=download&path=5L%282Bd6K2J6KaP5YqD5LqM5a2X56ysMTA5NjI3MjI2NkvomZ9fMjAxMjE3MDMyNzA5.pdf#page=3",
    "sourceLabel": "信保基金｜109年函：代位清償範圍"
  },
  "ex-credit-39-2-80": {
    "text": "聲請延緩假扣押執行，只暫緩執行程序，並不當然表示提存擔保的原因已消滅。要聲請返還擔保，仍須符合例如停止擔保原因、他方同意或依法催告未行使權利等要件。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010001&flno=104",
    "sourceLabel": "民事訴訟法第104條"
  },
  "ex-credit-40-1-4": {
    "text": "不良債權的擔保物，金融機構得依法委託經主管機關認可的公正第三人公開拍賣。並非任選一家民間仲介就可用這種特別程序處分，也須依規則辦理通知和拍賣。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006581",
    "sourceLabel": "金管會｜公正第三人認可及其公開拍賣程序辦法"
  },
  "ex-credit-40-1-30": {
    "text": "個人授信總額達題目所指的二千萬元門檻，原則上還要核對所得資料。核對是為了確認還款來源不是只靠申請人自述，不是規定二千萬元以下銀行永遠不能查證收入。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-1-32": {
    "text": "企業短期授信不僅審數字，也要知道企業怎麼成立經營（組織沿革）、財務表現、及外部產業環境。A、B、C 是三層不同資訊，不能只留其中兩項。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-1-41": {
    "text": "依題指的短期放款分期協議，年償還至少一成所對照的是本息，不是僅以本金、催收款帳列餘額或包含違約金等不同基礎計算。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估損失準備提列及逾期放款催收款呆帳處理辦法第7條"
  },
  "ex-credit-40-2-9": {
    "text": "計算徵信準則的總授信金額，只能扣除規範列出的特定擔保或授信種類；短期週轉金仍是通常授信，不會因為很快到期就自動在核算中扣除。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-40-2-21": {
    "text": "民間參與重大公共建設的抵減項目以法定類別為限，例如建設營運設備、污染防治或研究培訓。購進大宗原物料是營運投入，不能只因原料來自國外就成為此項抵減。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0070062&flno=37",
    "sourceLabel": "促進民間參與公共建設法第37條"
  },
  "ex-credit-40-2-23": {
    "text": "水平結合看雙方有沒有競爭，垂直結合看是否位於上下游。題目所列跨不同產業且不是上下游的結合，按分類稱多角化或複合式結合。",
    "source": "https://law.ftc.gov.tw/law/LawContent.aspx?id=FL039748",
    "sourceLabel": "公平交易委員會｜結合申報案件之處理原則"
  },
  "ex-credit-40-2-29": {
    "text": "償債能力比率用可供還款的金額除以應還本息。100% 表示能力剛好覆蓋到期款，低於100%則存在缺口；實際個案銀行可要求更高安全邊際。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "臺灣證券交易所公開資訊觀測站｜財務比率"
  },
  "ex-credit-40-2-32": {
    "text": "承兌雖是未立刻撥現金的間接授信，銀行仍可能在票據到期時要付款，承擔客戶資力及交易風險。不能因現階段未出款，就一律說比直接放款風險低。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0380030",
    "sourceLabel": "銀行辦理票據承兌、保證及貼現業務辦法"
  },
  "ex-credit-40-2-37": {
    "text": "保證發行商業本票通常是依票券業務規定在票據上辦理保證或記載，而非把保證一概當成另簽一張保證函。票券發行期限與面額是另外的制度。",
    "source": "https://www.law.cbc.gov.tw/Law/ShowAll?LawDataType=1&LawID=LA07009001",
    "sourceLabel": "中央銀行｜票券金融管理法"
  },
  "ex-credit-40-2-50": {
    "text": "題目給定保證期限的基準日在國外，則按該基準的期限屆滿來判斷保證終止，不能只看本地鐘點。另須區分期限前已依法提出的請求。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_AUS",
    "sourceLabel": "國際商會｜URDG 758 見索即付保證統一規則"
  },
  "ex-credit-40-2-53": {
    "text": "負面表列是原則可自由輸出入，只有列入限制清單者才受管制。它不是替所有可交易貨品逐一許可，所以不能把受管制項目多於自由項目當作此制度的特徵。",
    "source": "https://fbfh.trade.gov.tw/fh/ap/listIEGuidef.do?q_type=1",
    "sourceLabel": "經濟部國際貿易署｜限制輸入與海關協助查核分類"
  },
  "ex-credit-40-2-54": {
    "text": "進口商付了預付款後，須防止出口商拿錢卻沒有出貨。因此由出口商請銀行對買方出具保證，符合條件時保障買方取回預付款。",
    "source": "https://www.pcc.gov.tw/content/index?eid=2853&type=C",
    "sourceLabel": "公共工程委員會｜押標金保證金暨其他擔保作業辦法"
  },
  "ex-credit-40-2-57": {
    "text": "火險保單對銀行和借款人各有用途：銀行可用正本核對抵押物保障，借款人則留存副本掌握承保內容。這是題庫所指紙本作業，不排除現今有合規電子保單流程。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%9D%E9%9A%AA%E6%B3%95%E5%8F%8A%E7%9B%B8%E9%97%9C%E6%B3%95%E8%A6%8F_111%E5%B9%B412%E6%9C%88%E7%89%88.pdf#page=1460",
    "sourceLabel": "金管會｜住宅火災保險參考條款（111年彙編）"
  },
  "ex-credit-40-2-59": {
    "text": "房貸款原應依借款人的指示撥放。若要直接匯給賣方等第三人，要有借款人委託書明確指定帳戶、對象與金額，不能憑第三人的要求另行改撥。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-40-2-61": {
    "text": "題目評估定價需合併資金成本、作業成本及信用風險。不能僅以期間越短就必然訂價越高作為一般原則；不同產品可能因開辦固定費用或客戶風險有差異。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34-1條"
  },
  "ex-credit-40-2-66": {
    "text": "選項有冒名申請、盜刷遺失卡、使用偽卡與持卡人詐欺。題目行為由本人申卡並操弄信用外觀，取得高額度後以大額使用、倒帳方式牟利，所以歸持卡人詐欺；一般遲繳不當然成立。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=C0000001&flno=339",
    "sourceLabel": "中華民國刑法第339條"
  },
  "ex-credit-40-2-80": {
    "text": "擔保權人經法院依法通知參與分配時，應繳的執行費可由執行所得扣繳，不是完全不繳。也不是要等抵押債權已屆期才可以參與分配。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0010004&flno=34",
    "sourceLabel": "強制執行法第34條"
  },
  "ex-credit-41-1-28": {
    "text": "從徵信準則的總授信金額扣掉某筆業務，需要有列舉例外。商業本票保證是銀行已承擔的信用風險，不能因沒有直接撥款就把它從徵信總額去掉。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-1-44": {
    "text": "這筆七年貸款已到期，屬沒有剩餘期間的情況，不能直接再給原期數七年。符合免列報條件的協議清償，依無剩餘期限的一般上限判斷為五年。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006396",
    "sourceLabel": "金管會｜銀行逾放處理規定：協議分期條件"
  },
  "ex-credit-41-2-14": {
    "text": "徵信用的查核簽證財報與一般自編或內部報表不同。題目選項中的送主管機關決算報表是符合該項報表條件的選擇，並非只要文件上寫「決算」就可以不用查核簽證。",
    "source": "https://www.ba.org.tw/Upload/Important/d1ce8a4b-4c3f-4119-8b71-86d1a69e99a6/%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871060426.pdf",
    "sourceLabel": "銀行公會會員徵信準則（106年版）"
  },
  "ex-credit-41-2-15": {
    "text": "直接保證依企業風險分組，題目所問差額保證手續費最低的是風險相對低的 A 組。這是該方案的分組費率，不可推論所有送保方案都採相同的年利率。",
    "source": "https://www.smeg.org.tw/Credit-Productions-Biz/7/21",
    "sourceLabel": "中小企業信保基金｜保證業務"
  },
  "ex-credit-41-2-16": {
    "text": "國內信用狀的融資要有真實交易。若同一貨物只在兩家間倒回、沒有合理不同的商業安排，不能將這種循環形式直接認成合法新交易再開狀。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-34": {
    "text": "開發國內信用狀雖是國內買賣，仍有開狀付款承諾、真實交易和買方到期償付能力等審查。題庫因此以進口押匯的開狀審查相類比，不是把國內貿易改成進口。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-41-2-37": {
    "text": "180天不是所有銀行商業本票保證一律適用的最長期間。例如臺灣企銀承作的規格是自發票日至到期日最長360天；不宜把某種較短票期當成全部案件限制。",
    "source": "https://www.tbb.com.tw/zh-tw/business/loans/products/guarantee-sblc/issue-commercial-paper-guarantee",
    "sourceLabel": "臺灣企銀｜發行商業本票保證產品規格"
  },
  "ex-credit-41-2-47": {
    "text": "背對背信用狀包含主信用狀和另開給供應商的次信用狀。向主信用狀開狀方交單時，運輸文件應依主狀要求安排，題目以主信用狀受益人的裝運名義作答。",
    "source": "https://library.iccwbo.org/content/tfb/pdf/trade-finance-principles-2019-amendments-wolfsberg-icc-baft-final.pdf#page=24",
    "sourceLabel": "ICC、Wolfsberg、BAFT｜貿易融資原則：背對背信用狀"
  },
  "ex-credit-41-2-49": {
    "text": "先前的擔保提貨只依當時收到的資料安排。正式匯票到達後若票款更高，進口商仍負責支付實際到期款，須立即補足原金額與正式匯票間的差額。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/63456825-a0ba-4902-b98c-a63a08f4f9ec#page=1",
    "sourceLabel": "臺灣銀行｜擔保提貨／副提單背書申請書"
  },
  "ex-credit-41-2-55": {
    "text": "URDG 758 是現行常見的見索即付保證規則；ISP98 及 UCP 600 則可供相應信用狀引用。URCG 325 是較早的契約保證規則，不能當成本題所指的通行類型。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_AUS",
    "sourceLabel": "國際商會｜URDG 758 見索即付保證統一規則"
  },
  "ex-credit-41-2-56": {
    "text": "第二順位抵押只是表示還有另一項債權設擔保，不能因此認定借款人必定不想放棄房屋。評估是否願意持續還貸，還要看自住、還款紀錄及房屋淨值等整體線索。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-41-2-57": {
    "text": "利率前兩年約成固定，第三年起改隨銀行基準利率再加碼，因此一筆貸款先固定、後機動。不是整段期間都固定，也不是前兩年就跟指標同步調整。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001398",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約應記載事項"
  },
  "ex-credit-41-2-63": {
    "text": "常見訂價可從成本、市場競爭或客戶需求切入，還應反映信用風險。「供給導向」不是這道題所採的消費貸款定價分類。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34-1條"
  },
  "ex-credit-41-2-71": {
    "text": "抵押物遭查封後，銀行若仍同意延長還款安排，題目所述作法是用增補契約修改原債務約定，不是任意辦理新擔保登記。仍須檢視查封效力及抵押權等個案問題。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=110",
    "sourceLabel": "銀行公會會員授信準則"
  },
  "ex-credit-39-1-47": {
    "text": "信用卡可作為一般消費與合規服務的支付工具，但法規禁止發卡機構同意持卡人拿信用卡繳既有放款本息。把一筆貸款改用刷卡來還，不是銀行可以任意提供的繳款選項。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=25&lsid=FL006433",
    "sourceLabel": "信用卡業務機構管理辦法第25條"
  },
  "ex-credit-41-2-40": {
    "text": "BLT 的 L 是 Lease：民間先建好設施，在租賃階段由政府使用，最後再移轉。BOT 中間的 O 則是由民間營運；不能跳過這兩種安排的差異。",
    "source": "https://www.ftc.gov.tw/upload/seminar/05-07.pdf#page=4",
    "sourceLabel": "公平交易委員會研討資料｜公共建設的BLT、BOT分類"
  },
  "ex-credit-41-2-79": {
    "text": "銀行得知受保授信戶停止營業時，應把這項重要信用變動通知信保基金。兩個月從銀行知悉停業情形起算，不是從企業先前開始虧損、或基金核定代償的日期起算。",
    "source": "https://fcs.cma2.org.tw/0800/plus0403/files/0403%E8%8A%B1%E8%93%AE%E5%9C%B0%E9%9C%87%E7%81%BD%E5%AE%B3%E5%BE%A9%E5%B7%A5%E8%B2%B8%E6%AC%BE%E5%8F%8A%E5%88%A9%E6%81%AF%E8%A3%9C%E8%B2%BCQ_A.pdf#page=11",
    "sourceLabel": "經濟部中小及新創企業署｜信用保證案件停業通知規定說明"
  }
});

// Individually verified explanations, round 16: trust.
Object.assign(BANK_EXPLANATIONS, {
  "ex-trust-62-law-16": {
    "text": "本題依一種有文獻支持的學理解釋，選（4）。《信託法》第52條讓信託監察人以自己的名義為受益人行使與信託有關的權利，例如請法院增減受託人報酬、對違法強制執行提異議，或聲請變更財產管理方法。王志誠《信託法》認為，監察人與受益人的關係類似委任；信託法沒有規定的事項，例如必要費用償還，可以類推適用相容的民法委任規定。因此不能說一概不適用；也不表示雙方一定簽了委任契約。",
    "source": "https://nccur.lib.nccu.edu.tw/retrieve/79406/101401.pdf#page=106",
    "sourceLabel": "政大法律學系原始研究，頁95註224引王志誠《信託法》四版頁288–289；《信託法》第52條"
  },
  "ex-trust-59-practice-21": {
    "text": "選（2）。信託公會113年第2季表2-4按信託財產本金統計，特定金錢信託投資國外有價證券約4.64兆元，居首。表2-C的國內投信基金約1.26兆元；集合管理運用帳戶約72億元，保險金信託約7.8億元，都較小。題目比較的是113年6月底的本金規模，不是該季新增金額，也不是現行固定排名。",
    "source": "https://www.trust.org.tw/upload/113Q2.xls",
    "sourceLabel": "信託公會113年第2季信託業務統計，表2-4、表2-C（原始試算表）"
  }
});

// Individually verified explanations, round 16: control.
Object.assign(BANK_EXPLANATIONS, {
  "ex-control-46-2-36": {
    "text": "這題把「本國銀行可對非居住民辦理新臺幣貸款」列為錯誤，但原句少了用途和資格限制，不能解讀為一律禁止。央行95年已開放特定用途的新臺幣貸款；銀行公會113年要點也明許在臺無住所外國人在符合用途和擔保等要求時辦理。實務要先問借款身分及資金用途，不只看是否為居住民。網站仍依原公布答案判分。",
    "source": "https://www.ba.org.tw/memberStandard/details?id=111",
    "sourceLabel": "銀行公會113年《在臺無住所外國人新臺幣授信業務要點》（原題適用限制提醒）"
  }
});

// Individually verified explanations, round 16: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-2-13": {
    "text": "題目問授信當時就已知道欠息的情形：超過三個月仍未付，原則上不得移送。這不是既有保證案後續出現欠息而要通報基金的規則。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-42-2-14": {
    "text": "評估新案若照准之後企業會背負多少資金，兩個比率分子都要考慮新增額度；只以借款前舊餘額計算，會低估送保後的授信或負債負擔。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-42-2-28": {
    "text": "判斷保證類型時看保的是哪一種義務。題中承包商欠付人力、材料及機具費，保的是支付工程供應端款項，並不是擔保完工進度或爭取投標資格。",
    "source": "https://www.acquisition.gov/far/part-28",
    "sourceLabel": "美國聯邦採購規則｜工程付款保證"
  },
  "ex-credit-42-2-34": {
    "text": "肯定條款要求借款人做一件事，如定期交財報；限制財務比率是維持某個風險狀態，不屬本題的肯定條款。在實際合約，它可能被另列為財務承諾。",
    "source": "https://www.sec.gov/Archives/edgar/data/57725/000110465920134282/tm2038154d1_ex10-74.htm",
    "sourceLabel": "SEC 公開貸款契約｜財務承諾條款"
  },
  "ex-credit-42-2-36": {
    "text": "聯貸銀行即使尚未放款，仍承諾在一段期間備妥額度。就尚未動用額度依約計收的報酬是承諾費，並不是就借款本金已產生的利息。",
    "source": "https://www.sec.gov/Archives/edgar/data/1965040/000196504025000015/exhibit103-gscreditagree.htm",
    "sourceLabel": "SEC 公開循環聯貸契約｜未動用承諾費"
  },
  "ex-credit-42-2-37": {
    "text": "英國法及美國紐約州法是國際聯貸常見的契約選項。重點是要看各方明訂的準據法條款；本題不是規定國際融資只能選這兩種法律。",
    "source": "https://www.sec.gov/Archives/edgar/data/858446/000119312512138919/d256000dex4ai.htm",
    "sourceLabel": "SEC 公開契約｜英國法準據法條款"
  },
  "ex-credit-42-2-40": {
    "text": "採 EPC 統包時，承包商承攬設計、採購與施工，通常依契約承擔工程進度、成本或達標風險。融資、營運等其他風險則不能因有一份 EPC 就一概算給承包商。",
    "source": "https://asiacleanenergyforum.adb.org/wp-content/uploads/2020/07/pradeep-tharakan-adb-support-for-renewables.pdf#page=8",
    "sourceLabel": "亞洲開發銀行｜EPC 契約及風險配置"
  },
  "ex-credit-42-2-41": {
    "text": "題目給的是交易對手履約失信，而非禁匯、戰爭或匯率變動，因而歸於信用風險。若只說個別貨品有瑕疵，是否構成保險所稱信用危險仍看保單，不能照搬。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000310873#page=3",
    "sourceLabel": "金管會｜具交易自償性的貿易融資"
  },
  "ex-credit-42-2-54": {
    "text": "本題的選項按付款時點分類；即期信用狀是交貨後按約提示相符單據即可請求付款，最符合題意。遠期信用狀並非即時收款，所以不能把這個說法套用於所有 L/C。",
    "source": "https://www.dbs.com.tw/sme-zh/trade/import-services/letters-of-credit-issuance",
    "sourceLabel": "星展銀行｜即期、遠期與提示條件"
  },
  "ex-credit-42-2-70": {
    "text": "不代位清償是在檢查送保或核貸有無不符條件、款項有無偏離用途等問題。借款對象符合資格，是正常送保的基礎，本身不是拒絕代償的理由。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-42-2-73": {
    "text": "加速條款讓借款提前全部到期，必須出現契約所定的具體重大事由，部分還要先書面通知。僅因借款人成為民事被告，不表示已發生足以改變清償期限的事由。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=1&lsid=FL075104",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約範本第7條"
  },
  "ex-credit-42-2-76": {
    "text": "可依執行名義查的是稅捐機關掌握的財產或所得，例如相關財產登錄及租賃所得；不是向稅捐機關調閱個人的保單。能否透過執行法院另查是不同程序。",
    "source": "https://www.pty.moj.gov.tw/media/20204226/917141451664.pdf?mediaDL=true#page=17",
    "sourceLabel": "法務部｜稅捐財產資料與保險權利之調查"
  },
  "ex-credit-43-1-38": {
    "text": "外幣定存存單與銀行給付貸款的幣別可以不同。土銀公開條件有外匯定存質借新臺幣的做法，因此「不得受理」過於絕對；實際成數依各行及外匯規定。",
    "source": "https://www.landbank.com.tw/Category/Items/%E5%A4%96%E5%8C%AF",
    "sourceLabel": "土地銀行｜外匯定期存款質借新臺幣"
  },
  "ex-credit-43-1-47": {
    "text": "規定中的10％用於當期一般消費，預借現金等款項則列在至少5％的一組。這不表示預借現金完全不算入最低應繳，而是題目把比率寫錯。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=900&datatype=etype&recordNo=637",
    "sourceLabel": "金管銀票字第10340001781號｜信用卡最低應繳"
  },
  "ex-credit-43-2-11": {
    "text": "企業用自己公司所發行的股票向銀行質借，銀行公會授信準則規定不能受理；不是降低貸款成數就可承作。股東個人用持股申貸，另有風險和限制。",
    "source": "https://www.ba.org.tw/Upload/Important/38c042e7-fa61-4bff-88c6-7dc5733f0d1e/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8710701.pdf#page=14",
    "sourceLabel": "銀行公會｜會員授信準則股票質押（107年版）"
  },
  "ex-credit-43-2-12": {
    "text": "經常性週轉金補企業長期維持的營運資金底量，不能預期一輪存貨售出就全部還完。題意所列保留盈餘或另籌長期資金，較符合這類需求。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDAT0202.aspx?lsid=FL006466",
    "sourceLabel": "改進銀行業務注意事項｜固定性產銷週轉資金"
  },
  "ex-credit-43-2-15": {
    "text": "借款人死亡不當然讓全部借款即刻到期；定型化契約範本規定繼承人仍願依約履行時，不主張視為全部到期。舊題提「未聲明限定繼承」不能當成現行法必須聲請的規則。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=1&lsid=FL075104",
    "sourceLabel": "金管會｜個人購屋貸款定型化契約範本第7條"
  },
  "ex-credit-43-2-17": {
    "text": "獨立義務條款劃分各參貸行的權利與承諾；某行未履行，其他行不因此有義務補上其份額。它不是要求每一家參貸行都須單獨向客戶收一份擔保。",
    "source": "https://www.sec.gov/Archives/edgar/data/1430725/000119312519253610/d780801dex1037.htm",
    "sourceLabel": "SEC 公開聯貸契約｜各參貸行權利義務獨立"
  },
  "ex-credit-43-2-20": {
    "text": "賣方為已發生的交易向銀行辦承兌，貼現也從已存在的交易票據取得資金。兩者徵審都要核對交易及到期兌現可能性，但貼現是取得票據並先給付淨額，和承兌不同。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜賣方票據承兌"
  },
  "ex-credit-43-2-22": {
    "text": "中長期借款跨過多輪收付款，評估重點是管理能否維持獲利並讓營業收入轉成現金；所以這題稱現金流量型，不是單靠某批存貨變現的放款。",
    "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/334/relfile/0/68393/0b0f4400-e154-4b91-98b0-9d8a68c94b69.pdf#page=25",
    "sourceLabel": "高雄市政府｜中長期授信還款來源與現金流量評估"
  },
  "ex-credit-43-2-45": {
    "text": "未寫明到期日，不代表保證開出滿一年就當然解除。如果保證的原因尚在，又無受益人同意、原約定終止條件等其他依據，不可只用一年作為免責理由。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=753",
    "sourceLabel": "民法第753條｜未定期限保證"
  },
  "ex-credit-43-2-48": {
    "text": "出口押匯須由出口商先出貨，提示合約規定的運送單據後，由銀行代墊至收回貨款。裝船前的採購、生產週轉不會走這一條流程。",
    "source": "https://www.ba.org.tw/Upload/Important/fa03de57-3336-4b34-bcb6-e42ecd6e7d32/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E9%99%84%E8%A1%A8.pdf#page=1",
    "sourceLabel": "銀行公會授信準則附表｜出口押匯"
  },
  "ex-credit-43-2-56": {
    "text": "貿易自償性放款有特定應收貨款可回收墊款；信用消費貸款通常靠借款人日後薪資等收入還款，買進消費品本身不會形成用來自償的帳款。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000310873#page=3",
    "sourceLabel": "金管會｜具交易自償性的貿易融資"
  },
  "ex-credit-43-2-59": {
    "text": "競爭激烈時，金融機構通常有壓低報價以爭取客戶的誘因；與資金成本、作業成本或違約風險增加的方向不同，因此本題不把競爭當成推高利率的因素。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1｜授信合理定價"
  },
  "ex-credit-43-2-63": {
    "text": "交叉核對申請文件、聯絡資訊與本人身分，主要用來發現申請人和證件所有人不是同一人。這是防冒名申請的徵審，不是處理已核卡後的交易爭議。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=22&lsid=fl006433",
    "sourceLabel": "信用卡業務機構管理辦法第22條｜申請身分真實性"
  },
  "ex-credit-43-2-78": {
    "text": "若用新授信回收銀行舊債，通常涉及解保；同日收到的真實託收款若有明確來源，用該款還舊債，舊版操作手冊列為例外，不能只看還款發生在撥貸日就解保。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-44-1-34": {
    "text": "賣方委託承兌時須看先前的銷售是否真實、客戶何時付貨款以及票據能否如期收回；這與銀行貼現時核對交易與付款能力相近。",
    "source": "https://www.firstbank.com.tw/sites/fcb/GuaranteeAcceptance",
    "sourceLabel": "第一銀行｜賣方票據承兌"
  },
  "ex-credit-44-1-47": {
    "text": "依考試當時適用的95年函，共同行銷不得直接塞進信用卡定型化約款，須另讓客戶明確選擇。該函已於114年7月28日廢止；後續各項資料使用應查當時適用規範，不宜把舊函逕稱現行法。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=12&datatype=etype&eadmin=1&edate=20061231&recordNo=12&sdate=20061201",
    "sourceLabel": "金管銀（三）字第09500481331號｜舊共同行銷函（已廢止）"
  },
  "ex-credit-44-2-14": {
    "text": "區域行情、金融市場及競爭銀行的利率都屬外部市場基準，指向市場價格訂價。以本行資金與作業成本加上利潤訂價，則是從內部成本出發。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1｜授信合理定價"
  },
  "ex-credit-44-2-20": {
    "text": "銀行把資金空間留給借款人備用，所以在額度有效期間即使尚未借款，也可按約對未動用額度收承諾費。它與已借款部分按本金算利息不同。",
    "source": "https://www.sec.gov/Archives/edgar/data/1965040/000196504025000015/exhibit103-gscreditagree.htm",
    "sourceLabel": "SEC 公開循環聯貸契約｜未動用承諾費"
  },
  "ex-credit-44-2-23": {
    "text": "計畫自償率用於判斷計畫營運收回的錢，折回同一時點後能不能補足計畫投入。促參規則採現金流入現值相對現金流出現值的比例，與只比較帳面盈餘不同。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009077",
    "sourceLabel": "促參法施行細則｜計畫自償與現金流量"
  },
  "ex-credit-44-2-29": {
    "text": "以一批存貨變現收款作為直接還款來源，是資產轉換型的典型情形。中長期貸款的還款能力則需看企業跨期營業現金流，而不是把兩種分類互換。",
    "source": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/334/relfile/0/68393/0b0f4400-e154-4b91-98b0-9d8a68c94b69.pdf#page=25",
    "sourceLabel": "高雄市政府｜中長期授信還款來源與現金流量評估"
  },
  "ex-credit-44-2-49": {
    "text": "這是指定支付海外貨款的融資。華泰銀行公開資料即限定用於匯付合格進口貨款；本題不能把資金視為先撥進進口商可自行支用之外匯存款帳戶的一般週轉貸款。",
    "source": "https://www.hwataibank.com.tw/enterprise/loan02-03-01/",
    "sourceLabel": "華泰銀行｜國外應付帳款外匯融資匯付用途"
  },
  "ex-credit-44-2-55": {
    "text": "題目已給利率相近、產品同質性高等條件，重點是根據競爭對手報價決定自身利率，因此屬競爭導向。法律仍要求同時考量成本與預期損失，不能只比誰低。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1｜授信合理定價"
  },
  "ex-credit-44-2-61": {
    "text": "用房屋作擔保並不一定是為了購屋。題中貸款用途是短期調度、按期只繳利息並到期還本，屬週轉型房貸；是否續借仍要依約定與銀行審核。",
    "source": "https://www.landbank.com.tw/File/Get/29fb4e90-a4a4-475c-9e8d-5b40cee954b9#page=1",
    "sourceLabel": "土地銀行授信申請書｜用途及到期償還"
  },
  "ex-credit-44-2-68": {
    "text": "以股票或有價證券作擔保的貸款，與依壽險保單價值辦理的保單借款是兩種產品。題目不把壽險保單列在前一類，不是說保單沒有價值或不能在其他契約下借款。",
    "source": "https://www.cathaybk.com.tw/cathaybk/personal/loan/product/stock-collateral-loan/?hl=2",
    "sourceLabel": "國泰世華｜股票質押貸款標的"
  },
  "ex-credit-44-2-69": {
    "text": "收到先行交付的備償款，可以先沖逾期放款；本金、利息及訴訟費用應按原備償明細分別沖帳，不能將補利息的錢移去沖本金。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-44-2-74": {
    "text": "本題是已承保後的信用惡化管理：手冊以欠息逾三個月為例，授信單位自知悉日最晚二個月內通知。不是從授信撥貸日起算，也不等於欠息一開始可完全不用通報。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-45-1-9": {
    "text": "民法第129條列有聲請調解、提付仲裁、申報和解或破產債權等，但不把「因和解而傳喚」本身列作中斷事由。收到傳喚通知，和已依法律提出特定的聲請或申報不同。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=129",
    "sourceLabel": "民法第129條｜消滅時效中斷"
  },
  "ex-credit-45-2-2": {
    "text": "資產收益率是把盈餘與投入資產相比，問資產帶來多少利潤，屬獲利能力。用週轉率才看存貨、應收款或資產在營運中轉得多快。",
    "source": "https://mopsfin.twse.com.tw/",
    "sourceLabel": "證交所財務比較 e 點通｜比率分類"
  },
  "ex-credit-45-2-29": {
    "text": "按時間看是民間興建、政府租用，租期滿政府取得所有權，所以稱 BLT。此為國際 PPP 的契約結構分類，不能直接等同臺灣促參法條文的所有有償模式。",
    "source": "https://pppmonitor.adb.org/about",
    "sourceLabel": "亞洲開發銀行｜PPP 類型與 BLT"
  },
  "ex-credit-45-2-37": {
    "text": "對應一筆銷貨或應收款的貸款，可隨貨款回收而清償。借錢消費不會創造出對應貨款，本題中的消費者貸款主要靠個人財源償還，不是交易自償性。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000310873#page=3",
    "sourceLabel": "金管會｜具交易自償性的貿易融資"
  },
  "ex-credit-45-2-50": {
    "text": "賣方同意遠期收款，開狀銀行先對遠期匯票承兌，到期才付款，並非當下把款項貸給買方。題意用「保證」與已撥放款相對，不是把票據保證和承兌當同一種法律行為。",
    "source": "https://www.law.cbc.gov.tw/SOrder/SOrder/173?soid=7624",
    "sourceLabel": "中央銀行｜賣方遠期信用狀舊分錄（停止適用）"
  },
  "ex-credit-45-2-52": {
    "text": "若設備必須整合、試運轉才有營業收入，銀行可以把要求統包契約或完工風險控管列為融資條件。這是授信條件的商議，不代表銀行接手業主或承包商的工程責任。",
    "source": "https://asiacleanenergyforum.adb.org/wp-content/uploads/2020/07/pradeep-tharakan-adb-support-for-renewables.pdf#page=8",
    "sourceLabel": "亞洲開發銀行｜EPC 契約及風險配置"
  },
  "ex-credit-45-2-65": {
    "text": "成本提供定價下限，客戶需求決定對價格的接受度，競爭情況則決定報價能否留住客戶。題目問整體衡量，不能單看其中一個方向。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1｜授信合理定價"
  },
  "ex-credit-46-2-7": {
    "text": "已退票而且未辦清償註記，與有退票但已補辦註記不是同一風險。基金舊版直接保證差額費率表將前者列 C 組群，不是 B；實際送保仍依適用版本。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-46-2-24": {
    "text": "承包商未向支付對象給付材料、機具或勞務費時由保證銀行承擔，稱支付款保證；這和承包商未按期完工所觸發的履約保證不同。",
    "source": "https://www.acquisition.gov/far/part-28",
    "sourceLabel": "美國聯邦採購規則｜工程付款保證"
  },
  "ex-credit-46-2-38": {
    "text": "自償率先看投資工程本身營運的現金流能否覆蓋計畫支出。財政部施行細則排除營運成本中的利息，融資利息宜另外評估，不與計畫本身能不能自償混算。",
    "source": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009077",
    "sourceLabel": "促參法施行細則｜計畫自償與現金流量"
  },
  "ex-credit-46-2-62": {
    "text": "貸款期間較短不代表利率必然較高，計價仍須考慮資金成本、借款風險、各項費用與競爭。題目把期間長短推成單向結論，超出了合理訂價原則。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380001&flno=34-1",
    "sourceLabel": "銀行法第34條之1｜授信合理定價"
  },
  "ex-credit-47-2-9": {
    "text": "信保基金操作手冊表列，符合該類資格的創業個人得走間接或批次送保，不走此表中的直接保證。各期方案是否適用仍要看其受理版本及對象。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-47-2-14": {
    "text": "授信準則把企業用本公司股份辦理質押授信列為不得受理，不是只打折降成數；別和董事、主要股東用個人持有股份質押應加強審查混淆。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf#page=13",
    "sourceLabel": "銀行公會｜會員授信準則股票質押（112年版）"
  },
  "ex-credit-47-2-16": {
    "text": "短中期營授比率用週轉授信對營業規模，負債比率用負債對淨值；基金要求把擬承作的本案額度納入，才不會把核貸之後的風險壓低估計。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F",
    "sourceLabel": "中小企業信保基金｜信用保證作業手冊（歷史版）"
  },
  "ex-credit-47-2-19": {
    "text": "主權豁免條款處理國家或具有相應身分的機構能否主張不受法院審理或執行，與一般境內民間公司按期交財報、維持財務比率不同。",
    "source": "https://www.sec.gov/Archives/edgar/data/2007855/000200785526000040/exhibit106-q12026.htm",
    "sourceLabel": "SEC 公開融資契約｜主張豁免及其拋棄"
  },
  "ex-credit-47-2-20": {
    "text": "聯貸各銀行分別承諾自己的貸款額度，原則上不對其他行的未撥款額度負共同責任。是否設共同擔保及由誰持有，仍依另一組擔保條款，不是獨立義務本身的要求。",
    "source": "https://www.sec.gov/Archives/edgar/data/1430725/000119312519253610/d780801dex1037.htm",
    "sourceLabel": "SEC 公開聯貸契約｜各參貸行權利義務獨立"
  },
  "ex-credit-47-2-39": {
    "text": "聯貸通常由主辦或代理行協調共同條件，借款人取得合計額度並由同套文件管理，不是讓借款人逐家拿到不同授信條件挑選。比較不同銀行報價更像個別洽談階段。",
    "source": "https://www.sec.gov/Archives/edgar/data/1430725/000119312519253610/d780801dex1037.htm",
    "sourceLabel": "SEC 公開聯貸契約｜各參貸行權利義務獨立"
  },
  "ex-credit-47-2-40": {
    "text": "英國法與紐約州法是跨境聯貸常用的準據法；題目考市場及契約作法，不是以借款人所在地自動決定，也不排除個案選其他法律。",
    "source": "https://www.sec.gov/Archives/edgar/data/92416/000119312517106583/d370450dex101.htm",
    "sourceLabel": "SEC 公開契約｜紐約州法準據法及參貸比例"
  },
  "ex-credit-47-2-43": {
    "text": "有效期決定最晚何時得請求保證付款，提示地決定向哪裡交文件及相應截止時間；兩項都要確認。正式文書會按其約定規則與設計，不能從題意推論所有保證法律型態都只能列固定日期。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?AGENT=ICC_PRT&l3=Rules",
    "sourceLabel": "ICC｜URDG 758 提示地點與保證期限"
  },
  "ex-credit-48-1-46": {
    "text": "考卷所問不宜將共同行銷當成辦卡必須接受的制式條款。金管會關於信用卡申請書的函要求將共同行銷與第三人合作推廣列為獨立選項，讓持卡人明確勾選同意或不同意。",
    "source": "https://law.banking.gov.tw/chi/NewsContent.aspx?msgid=1498",
    "sourceLabel": "金管銀票字第10000323970號｜申請書共同推廣同意聲明"
  },
  "ex-credit-48-2-48": {
    "text": "保證契約未指定有效期時，「過了一年」本身不是終止事件。應確認擔保債務是否消滅、約定或法律所定終止條件是否成立，不能自行用開立周年免責。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=753",
    "sourceLabel": "民法第753條｜未定期限保證"
  },
  "ex-credit-42-2-4": {
    "text": "擔保品通常由借款人或提供人投保；銀行是抵押權人，靠附加的抵押權條款保護債權，不是照選項把銀行填成被保險人、提供人填成受益人。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/9bbd1054-daa9-42d7-ba43-32e688097092#page=1",
    "sourceLabel": "臺灣銀行放款借據｜擔保品保險及保單保管"
  },
  "ex-credit-42-2-19": {
    "text": "本題的固定長期適合率是固定資產除以長期資金，逾100％就是一部分長期用途靠短債支應；流動資產又低於流動負債，相互印證。若看到以長期資金為分子的指標，判讀方向相反。",
    "source": "https://www.iachu.nat.gov.tw/fapi/AttFile?id=26233&type=AttFile#page=22",
    "sourceLabel": "農田水利署｜固定資產與長期資金比率公式"
  },
  "ex-credit-45-2-30": {
    "text": "選項的淨值報酬率相同，要比資金結構。自有資本占55％最高、以固定資產除長期資金為100％，代表長期資金可及於全部固定用途；其他選項的固定用途超過其長期資金。",
    "source": "https://www.iachu.nat.gov.tw/fapi/AttFile?id=26233&type=AttFile#page=22",
    "sourceLabel": "農田水利署｜固定資產與長期資金比率公式"
  },
  "ex-credit-45-1-40": {
    "text": "不是取得免列報資格後就永久豁免。免列報期間若再發生未依約分期清償且逾三個月，依規定重新列報逾期放款。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0380019&flno=7",
    "sourceLabel": "銀行資產評估等處理辦法第7條｜免列報及再逾期"
  },
  "ex-credit-47-2-65": {
    "text": "紙本授信實務會把抵押權及保險保障留供銀行查驗，題目採銀行持保單正本、借款人留副本的安排。臺銀公開借據也載明銀行可保管正本，但住宅火險已有其他方式確認保單資訊時有例外。",
    "source": "https://www.bot.com.tw/Images/File/GetFileId/9bbd1054-daa9-42d7-ba43-32e688097092#page=1",
    "sourceLabel": "臺灣銀行放款借據｜擔保品保險及保單保管"
  },
  "ex-credit-39-1-41": {
    "text": "前置協商要以債務人向「最大債權金融機構」請求協商時的履約狀態列報，非以任一債權金融機構為準。若走法院更生程序，另依裁定開始前後的相應規則，不能互換起算點。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000242504#page=1",
    "sourceLabel": "金管會銀行局｜前置協商、更生及清算案件的授信列報"
  },
  "ex-credit-39-2-6": {
    "text": "按考試當時的一百萬元合計上限，已撥貸六十萬元，剩餘可承作循環信用餘額至多四十萬元。循環信用看餘額，不是核給信用卡面額；原命令已於民國114年廢止並改為二百萬元上限，別把舊題答案當現行數字。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC03.aspx?cnt=7&datatype=etype&eadmin=1&edate=20041031&recordNo=2&sdate=20041001",
    "sourceLabel": "金管會民國93年10月4日金管銀（一）字第0930028311號令（舊規）"
  },
  "ex-credit-39-2-32": {
    "text": "第二類商業本票是企業為籌募短期資金而發行，通常經簽證、承銷流通；第一類才是因真實交易取得、持票人可檢附交易憑證洽辦貼現的典型。不能因兩者都叫商業本票，就把第二類當銷貨票據貼現。",
    "source": "https://www.tbfa.org.tw/business/short_main_01.html",
    "sourceLabel": "票券金融公會｜交易性商業本票與融資性商業本票"
  },
  "ex-credit-39-2-44": {
    "text": "題目給的是沒有明確效期，且開立逾一年但保證原因仍未消滅；不能只看經過一年就視為解除。實際應查契約及所採慣例，例如若適用 URDG 758，無終止日期與事件時的預設期間也不是一年。",
    "source": "https://library.iccwbo.org/content/tfb/RULES/tfb-urdg758-rules.htm?l3=Rules",
    "sourceLabel": "國際商會 URDG 758 第25條｜保證終止"
  },
  "ex-credit-39-2-47": {
    "text": "辨認先看貨物實際從哪裡加工或出口，再看臺灣是否承辦押匯。大陸供料、委託臺灣加工，並不等於貨物由大陸出口；其餘選項中的三角貿易則仍可能由單據查出大陸貨源。",
    "source": "https://www.law.cbc.gov.tw/Law/RelateLawShowAll?LawID=LA05011014&LawIDRelate=LA04C008001",
    "sourceLabel": "央行歷史外匯規範｜大陸出口、臺灣押匯認定"
  },
  "ex-credit-39-2-71": {
    "text": "借款人破產分配未能全額受償，銀行仍可在保證範圍內向保證人請求剩餘款。主債務人受破產宣告也是保證人不得主張先訴抗辯的情形；但已分配的部分不能再收第二次。",
    "source": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=B0000001&flno=746",
    "sourceLabel": "民法第746條｜主債務人破產與先訴抗辯"
  },
  "ex-credit-39-2-79": {
    "text": "利息延滯達題述信用惡化條件時，銀行應自知悉起二個月內通知信保基金。不能從原授信核准日或應繳利息的第一天逕算；延滯較短時的預警通知另有條件與時限。",
    "source": "https://www.smeg.org.tw/basic/?code=node2642&func=node&join=2642&mode=download&path=55u45bCN5L%282Bd6K2J5L2O56Kz5rC457qM5a625ZyS5bCI5qGI6LK45qy%282B5L%282Bh55So5L%282Bd6K2J6KaB6bueXzIxMDYxNTExMDc0OQ%283D%283D.pdf#page=2",
    "sourceLabel": "信保基金｜110年信用惡化通知作業要點第10點"
  },
  "ex-credit-40-1-47": {
    "text": "國際金融業務分行承作外幣授信，依通函可接受所列境內外股票、不動產或其他新臺幣資產作擔保品或副擔保。貸的是外幣並不代表只能接受外幣擔保；違約處分時的結匯另受外匯規範。",
    "source": "https://www.cbc.gov.tw/tw/cp-379-2202-87F5D-1.html",
    "sourceLabel": "央行96年7月11日外匯通函｜OBU外幣授信的新臺幣擔保品"
  },
  "ex-credit-40-1-48": {
    "text": "這一題的二萬元是單筆帳單以便利商店代收的限額，不是持卡人的總信用額度。若帳單超過代收通路的限額，要依發卡行提供的其他方式繳款；不同通路也不能共用同一上限。",
    "source": "https://mkp.taishinbank.com.tw/s/2026/merger/rights/rights-item4.html",
    "sourceLabel": "台新銀行｜帳單便利商店繳款限額實務"
  },
  "ex-credit-40-2-5": {
    "text": "第40屆適用的原解釋令把無擔保消費者貸款合計上限設為一百萬元，涵蓋信用卡循環信用等，不是每一產品可各用一百萬。民國114年新令已調高至二百萬元，作舊題須依題目當年規定。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/PrintFLAWDOC03.aspx?cnt=3&datatype=etype&eadmin=1&edate=20041031&recordNo=2&sdate=20041001",
    "sourceLabel": "金管會民國93年10月4日金管銀（一）字第0930028311號令（已廢止）"
  },
  "ex-credit-40-2-24": {
    "text": "此題將匯票付款期間和到期墊款期間按整筆購料融資合併掌握，以一百八十日為通常原則。不是票據和墊款各自有一百八十日可相加；實際仍依銀行產品及契約。",
    "source": "https://www.metrobank.com.tw/product.php",
    "sourceLabel": "菲律賓首都銀行｜國內遠期信用狀購料融資"
  },
  "ex-credit-40-2-45": {
    "text": "到單後銀行先安排對外付款，進口商可用銀行外幣融資，到期才還本付息。延期利益與融資利息由買方承擔，正是買方遠期信用狀和單純即期付款的差別。",
    "source": "https://www.ubot.com.tw/import",
    "sourceLabel": "聯邦銀行｜買方負擔利息的遠期信用狀"
  },
  "ex-credit-40-2-77": {
    "text": "分期未依約清償達題目所述信用惡化條件時，二個月是銀行自知悉之日起對基金的通知限期。「一個月」是辨認違約狀態的門檻，不是把通知期限也改成一個月。",
    "source": "https://www.smeg.org.tw/basic/?code=node2642&func=node&join=2642&mode=download&path=55u45bCN5L%282Bd6K2J5L2O56Kz5rC457qM5a625ZyS5bCI5qGI6LK45qy%282B5L%282Bh55So5L%282Bd6K2J6KaB6bueXzIxMDYxNTExMDc0OQ%283D%283D.pdf#page=2",
    "sourceLabel": "信保基金｜110年信用惡化通知作業要點第10點"
  },
  "ex-credit-41-2-18": {
    "text": "題目分類中的金融租賃業包含租賃融資、分期付款及應收帳款受讓管理；併購融資不是這一類業務。官方這份資料是在列行業範圍，不應衍伸成所有業者只可承作完全相同的契約。",
    "source": "https://www.stat.gov.tw/public/attachment/73199325671.pdf#page=95",
    "sourceLabel": "主計總處｜金融租賃業分類"
  },
  "ex-credit-41-2-38": {
    "text": "買方委託承兌的「買方」指向銀行提出委託的一方，不等於限制匯票只能由買方簽發。依交易安排，票據可由買方或賣方簽發，銀行的身分則是受託承兌和付款方。",
    "source": "https://www.scsb.com.tw/content/bus/bus02_d.html",
    "sourceLabel": "上海商業儲蓄銀行｜國內授信、匯票承兌實務"
  },
  "ex-credit-41-2-39": {
    "text": "題目區分的是情境發生的可能性與結果好壞。最可能情境是按當時資訊選出的基準推估；最佳和最差情境用來檢查兩端風險，即使影響很大也不能據此判定較容易發生。",
    "source": "https://ws.ndc.gov.tw/001/administrator/10/relfile/5636/32236/290e3784-2dba-4c82-9c72-8e94d7cff9ab.pdf#page=382",
    "sourceLabel": "國發會｜情境分析中的最可能、最佳及最差情境"
  },
  "ex-credit-39-2-16": {
    "text": "直接信用保證的差額費率按信用狀況分組。若是近六個月已有票據清償註記，可能是 B 組；題目卻說有退票且尚未辦妥清償註記，依當時表列屬 C 組，不是 B 組。基本年費率與依風險加收的差額費率要分開。",
    "source": "https://www.smeg.org.tw/SiteFiles/Secret?c=NNSEzybAkcus%2FRNqwOlcs%2FYX%2Fk0RD3al2ej2BZCMqEss22qj95AHqKlQQhIdoOOLCl66mMYM68yF%2B%2F%2Fer2BvUq%2BoP4c9rKKqmaEmEYn8ax2Z2zNYet1wcsX2%2Fke4yaS93iynLz1P0nrXLKpCnQqnE5mJcCSrPm%2BgfitgGiAyOH5iiVRI%2FzA9KDuTubGA5bHV6v0ycf2iOhuCxxdRjCxrSh1gAsCteOITDMVFqKQvmynHxqp%2BmAfagaCyum1bPJjRGUdQsr6YrE9n9tzvNfQtDUYsPMvRmj2ZmcSROzNX9%2Fq81uGF%2FwE88C5UKdd6%2FyP%2F#page=43",
    "sourceLabel": "中小企業信用保證基金110年作業手冊｜直接保證差額費率分組"
  }
});

// Individually verified explanations, round 17: trust.
Object.assign(BANK_EXPLANATIONS, {});

// Individually verified explanations, round 17: control.
Object.assign(BANK_EXPLANATIONS, {});

// Individually verified explanations, round 17: credit.
Object.assign(BANK_EXPLANATIONS, {
  "ex-credit-42-1-42": {
    "text": "這題問的是應收利息的帳務切點。轉列前已經入帳、但尚未收清的利息，須隨放款轉入催收款；轉列後不再繼續作利息收入入帳，只在分戶帳註明或作備忘記錄。六個月是第8條原則上的轉列期限，不是計息一律截止在到期後六個月。",
    "source": "https://law.banking.gov.tw/Chi/FLAW/FLAWDOC01.aspx?lno=10&lsid=FL006396",
    "sourceLabel": "銀行資產評估等處理辦法第10條"
  },
  "ex-credit-42-2-29": {
    "text": "押標金管的是投標到得標後履行簽約等義務的階段；工程開工、施工不是這筆擔保的功能。這題以簽約區分押標與履約階段；但實際應看招標文件；政府採購若未另訂，這類保證有效期較報價有效期長30日，不是每案都在簽約當天失效。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=A0030079",
    "sourceLabel": "押標金保證金暨其他擔保作業辦法第3、10、12條"
  },
  "ex-credit-42-2-56": {
    "text": "看的是決定價格的起點。依客戶認為產品值多少、願付多少來訂價，從需求端出發；把銀行資金成本和費用加上去，是從供給成本出發，參考同業報價則是競爭導向。",
    "source": "https://openstax.org/books/principles-marketing/pages/12-3-the-five-step-procedure-for-establishing-pricing-policy",
    "sourceLabel": "OpenStax《Principles of Marketing》12.3"
  },
  "ex-credit-42-2-63": {
    "text": "這個策略架構把客戶、企業本身及競爭者放在三個頂點：顧客想要什麼、公司能做什麼、如何與競爭者區隔。Coordinators 不是其中一角。不要把這組 3C 與另一些教材的定價 5C 混用。",
    "source": "https://www.sciencedirect.com/science/article/pii/S0263237382800169",
    "sourceLabel": "大前研一原著〈The Strategic Triangle〉"
  },
  "ex-credit-43-2-67": {
    "text": "判斷各選項用什麼來定底價或報價：資金成本、客戶認知價值和同業價格分別對應成本、需求、競爭三種基礎。以業務目標反算價格不在本題這組分類內；一般行銷教材另有目標報酬訂價，不能一概排除。",
    "source": "https://openstax.org/books/principles-marketing/pages/12-3-the-five-step-procedure-for-establishing-pricing-policy",
    "sourceLabel": "OpenStax《Principles of Marketing》12.3"
  },
  "ex-credit-45-2-31": {
    "text": "4P 是產品、價格、通路（Place）和推廣。銀行保全債權固然重要，但屬徵授信風險管理，不是 4P；題目把 Place 譯成「市場地位」，不如「通路」精確。",
    "source": "https://openstax.org/books/principles-marketing/pages/1-2-the-marketing-mix-and-the-4ps-of-marketing",
    "sourceLabel": "OpenStax《Principles of Marketing》1.2"
  },
  "ex-credit-42-2-59": {
    "text": "四個條件相比，產權清楚、市場需求旺和易處分都直接有利於處分。長期空置則不能只憑「有房」就判定可回收多少，還要查現況、維護及市場需求。這不是說空屋一律不得接受抵押。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060077",
    "sourceLabel": "不動產估價技術規則（比較法、成本法）"
  },
  "ex-credit-42-2-62": {
    "text": "同一部中古車的報價有落差；題目未提供車況或成交證據可支持較高價，四項中採30萬元可保守估計處分可回收價值。實務仍要核車況、實際行情與處分成本，不是看到多份估價就一律法定取最低。",
    "source": "https://law.banking.gov.tw/chi/FLAW/PrintFLAWDOC01.aspx?lno=37&lsid=FL006378",
    "sourceLabel": "銀行法第37條（擔保品用途、市場性與時價）"
  },
  "ex-credit-45-2-55": {
    "text": "若銀行將車價當作第二還款來源，得先問市況轉差時究竟能賣多少。這些選項的同車估值落在30萬至32萬，依題示保守尺度用30萬；車訊的刊載價是參考而非可保證售得的價格。",
    "source": "https://law.banking.gov.tw/chi/FLAW/PrintFLAWDOC01.aspx?lno=37&lsid=FL006378",
    "sourceLabel": "銀行法第37條（擔保品用途、市場性與時價）"
  },
  "ex-credit-44-2-56": {
    "text": "這題比較借款人在房屋上有什麼不願放棄的利益。自住、高自備款和裝潢支出都指向某種使用或已投入利益；已繳貸款本息比例偏低，卻不能當成投入已深的證據。這裡不是用裝潢成本直接增加鑑價。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會《會員授信準則》（借款戶與債權保障）"
  },
  "ex-credit-44-2-63": {
    "text": "問題是銀行能否收回車貸：還得起是能力、會不會還是意願、沒還可回收多少是保障。貸款是否賺錢是銀行承作條件，但不是題目分的這三個借款信用風險面向。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會《會員授信準則》（還款來源與保障）"
  },
  "ex-credit-46-2-58": {
    "text": "要比較的是甲種結構與乙種結構的標準造價，不是個別房屋成交價。地方政府的同類型樓層標準單價表可看到鋼骨與鋼筋混凝土、加強磚造分列；同條件對照採鋼骨較高，實際估算還要看用途、樓層和適用的地方標準。",
    "source": "https://www-ws.gov.taipei/001/Upload/305/relfile/11455/4407/4d43fe40-88ed-4d13-94b9-086feafae121.pdf#page=1",
    "sourceLabel": "臺北市地價調查用建築改良物標準單價表"
  },
  "ex-credit-46-2-61": {
    "text": "自住、相當裝潢或已投入較多的房貸款項，都可能代表屋主對住房有較深的使用或資金利益；另有第二順位抵押權只表示同一房屋另作擔保，不代表本人更不願放棄。第二順位還須另看擔保餘值與借款人的整體負擔。",
    "source": "https://law.banking.gov.tw/Chi/GetLawFile.ashx?FileID=0000316302#page=1",
    "sourceLabel": "金管會控管銀行承作不動產貸款風險問答"
  },
  "ex-credit-42-2-64": {
    "text": "小額貸款雖然本金低，徵信、核貸、帳務和催收仍要處理；每件的固定作業成本不會與借款額等比例下降，所以相對於本金的承作成本可能較高。題目比較的是這種業務特性，不是宣稱個別消費貸款利率必然高於企業貸款。",
    "source": "https://law.banking.gov.tw/chi/FLAW/PrintFLAWDOC01.aspx?lno=34-1&lsid=FL006378",
    "sourceLabel": "銀行法第34條之1（利率及相關費用）"
  },
  "ex-credit-45-2-63": {
    "text": "消費借款通常使用個人收入償還，不會因買了一件商品就自動產生還款現金流。案件多而單筆小、核貸仍須個別處理，讓每元本金所負擔的作業成本可能偏高。這是相對成本的比較，不是統一利率規則。",
    "source": "https://law.banking.gov.tw/chi/FLAW/PrintFLAWDOC01.aspx?lno=34-1&lsid=FL006378",
    "sourceLabel": "銀行法第34條之1（利率及相關費用）"
  },
  "ex-credit-43-2-32": {
    "text": "「計畫本身」在本題指發起人能否執行、計畫能否找到市場、營運能否維持。法令變動屬計畫以外的制度環境；銀行作整體風險評估時仍須納入，不能解成法規風險不必評估。",
    "source": "https://www.ndc.gov.tw/Content_List.aspx?n=106241E966C563C0",
    "sourceLabel": "國發會《公共建設計畫經濟效益評估及財務計畫》"
  },
  "ex-credit-43-2-34": {
    "text": "節省能源、增加外匯、再開發國內資源，都可能構成計畫產生的效益。「資本密集」只描述需要投入較多資本，屬投入特徵；不能把投入規模本身當作效益。",
    "source": "https://www.ndc.gov.tw/Content_List.aspx?n=106241E966C563C0",
    "sourceLabel": "國發會《公共建設計畫經濟效益評估及財務計畫》"
  },
  "ex-credit-48-2-33": {
    "text": "做計畫評估時先問「投入換回什麼」。設備花費大、資本密集是在描述投入；節能、外匯收入與新增可用資源才可能是回收的效益，而且要與未辦計畫相比才能衡量。",
    "source": "https://www.ndc.gov.tw/Content_List.aspx?n=106241E966C563C0",
    "sourceLabel": "國發會《公共建設計畫經濟效益評估及財務計畫》"
  },
  "ex-credit-44-1-27": {
    "text": "本題沿用歷史函釋：支票存款與貸款要即時查詢，其他開戶可在必要處理時間內補查。四選項只剩定期存款。補查的是特定資料查詢，不是可以先略過客戶身分確認。",
    "source": "https://laws.gov.taipei/law/Interpretation/Content/FE058788",
    "sourceLabel": "財政部87年台財融字第87755614號函"
  },
  "ex-credit-44-2-13": {
    "text": "襄理出現在第6條所列的歷練資格，並不因擔任襄理就成為負責人。但不能從這道舊題反推所有「副理」一律是銀行負責人：法規仍看是否依銀行法或公司法具有負責人身分及實際經理職責。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006423",
    "sourceLabel": "銀行負責人資格及兼職限制準則第2、5、6條"
  },
  "ex-credit-45-1-8": {
    "text": "前三項可直接用抵銷通則核對：原則上兩債均已到期、以意思表示向他方行使，且不得附條件或期限。民法這兩條沒有授權銀行在抵銷支票存款後「暫緩終止」；支存往來契約另循專屬約定，不能當成抵銷通則。",
    "source": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001",
    "sourceLabel": "民法第334至335條（抵銷）"
  },
  "ex-credit-45-2-15": {
    "text": "從保障來源區分：借戶自己的財力、資產及銀行與借戶約定的條件，都是從借貸關係內部取得保障；由另一人背書或保證才是外加的信用支持。分類不會改變背書和保證各自成立的法律要件。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會《會員授信準則》（債權保障）"
  },
  "ex-credit-46-2-12": {
    "text": "這組選項比較資金能不能增加營運資產或還款來源。買入可投入營運的資產，有可查驗的去向與預期收入；以負債替代股權則減少企業吸收虧損的股本緩衝，也未必增加營運資源。這不是個案風險的固定排名。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會《會員授信準則》（借款用途與還款來源）"
  },
  "ex-credit-48-2-14": {
    "text": "四個用途裡，購買可用於營運的資產通常最容易查驗資金去向，且可能帶來新的現金流；清償舊債通常只更換債權人，替代股權還可能削弱資本緩衝。實際仍取決於資產用途、收益及整體還款能力。",
    "source": "https://www.ba.org.tw/Upload/8fe1f245-6faa-4121-9b9a-5b5e5d5394c4/4476ae56-9c14-4e77-9a22-8e23523111b9/%E6%8E%88%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%871121103.pdf",
    "sourceLabel": "銀行公會《會員授信準則》（借款用途與還款來源）"
  },
  "ex-credit-46-2-26": {
    "text": "「最可能」是這道題對基準情境的命名；最好和最差情境用來試算結果對假設的敏感度，不是現實中一定只會出現三種狀況。題目沒有提供機率模型，因此不能另算出各情境的百分比。",
    "source": "https://www.ndc.gov.tw/Content_List.aspx?n=106241E966C563C0",
    "sourceLabel": "國發會《公共建設計畫經濟效益評估及財務計畫》"
  },
  "ex-credit-47-1-47": {
    "text": "檢查手冊把信用卡消費款採循環信用計息的部分列為應查核是否以「應收帳款」列帳的項目。本題將這項要求倒過來說成「不得」；客戶帳單的計息起日、最低應繳金額，與帳務使用的科目是不同的問題。",
    "source": "https://www.fsc.gov.tw/userfiles/file/%E4%BF%A1%E7%94%A8%E5%90%88%E4%BD%9C%E7%A4%BE%E6%AA%A2%E6%9F%A5%E6%89%8B%E5%86%8A113%E5%B9%B4%E4%B8%8A%E5%8D%8A%E5%B9%B4%E7%95%B0%E5%8B%95%E7%89%88.pdf#page=44",
    "sourceLabel": "金管會《信用合作社檢查手冊》信用卡業務查核表"
  },
  "ex-credit-39-1-45": {
    "text": "國際金融業務分行是同一銀行的一個業務單位；這道歷屆題在算同一授信戶的總額，不會僅因改由 OBU 承作就整筆排除。若是以本行存單為擔保的授信，則另看授權辦法的扣除項目，不能把這項特定例外推及所有 OBU 授信。",
    "source": "https://law.fsc.gov.tw/LawContent.aspx?id=FL049891",
    "sourceLabel": "銀行法第三十三條之三授權規定事項辦法第2條；歷史歸戶口徑另見研訓院法規彙編"
  },
  "ex-credit-40-2-62": {
    "text": "題目問的是貸款需要辨識借款人、確認能還款，以及查證擔保車輛；通常以身分證、財力資料與車籍文件辦理。駕駛執照用來證明可以駕駛，不是這三類貸款文件的必備替代證明；各銀行實際清單仍可能另有要求。",
    "source": "https://mkp.taishinbank.com.tw/TsCms/marketing/expose/WM_20190125103622697/index.html?openExternalBrowser=1",
    "sourceLabel": "台新銀行｜車貸實務的申請文件"
  }
});
