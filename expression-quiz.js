import {conjugate,labels} from './conjugation.js?v=130';
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const targets={past:'과거의 행동 또는 상태 (보통체)',negative:'부정 (보통체)',negativePast:'과거 부정 (보통체)',polite:'현재·미래 (정중체)',politePast:'과거 (정중체)',potential:'할 수 있다',negativePotential:'할 수 없다',conditional:'~하면 (ば형)',negativeConditional:'~하지 않으면 (ば형)',volitional:'~하자 (보통체)'};
const verbTargets={past:'했다',negative:'하지 않는다',negativePast:'하지 않았다',potential:'할 수 있다',negativePotential:'할 수 없다',conditional:'하면 (ば형)',negativeConditional:'하지 않으면 (ば형)',volitional:'하자'};
const curated={
'食べる':['먹다','먹었다','먹지 않는다','먹지 않았다','먹을 수 있다','먹을 수 없다','먹으면 (ば형)','먹지 않으면 (ば형)','먹자','먹고 싶어서'],
'読む':['읽다','읽었다','읽지 않는다','읽지 않았다','읽을 수 있다','읽을 수 없다','읽으면 (ば형)','읽지 않으면 (ば형)','읽자','읽고 싶어서'],
'帰る':['돌아가다','돌아갔다','돌아가지 않는다','돌아가지 않았다','돌아갈 수 있다','돌아갈 수 없다','돌아가면 (ば형)','돌아가지 않으면 (ば형)','돌아가자','돌아가고 싶어서'],
'書く':['쓰다','썼다','쓰지 않는다','쓰지 않았다','쓸 수 있다','쓸 수 없다','쓰면 (ば형)','쓰지 않으면 (ば형)','쓰자','쓰고 싶어서'],
'見る':['보다','봤다','보지 않는다','보지 않았다','볼 수 있다','볼 수 없다','보면 (ば형)','보지 않으면 (ば형)','보자','보고 싶어서'],
'飲む':['마시다','마셨다','마시지 않는다','마시지 않았다','마실 수 있다','마실 수 없다','마시면 (ば형)','마시지 않으면 (ば형)','마시자','마시고 싶어서'],
'話す':['말하다','말했다','말하지 않는다','말하지 않았다','말할 수 있다','말할 수 없다','말하면 (ば형)','말하지 않으면 (ば형)','말하자','말하고 싶어서']};
const extra={
'買う':['사다','샀다','사지 않는다','사지 않았다','살 수 있다','살 수 없다','사면','사지 않으면','사자','사고 싶어서'],
'待つ':['기다리다','기다렸다','기다리지 않는다','기다리지 않았다','기다릴 수 있다','기다릴 수 없다','기다리면','기다리지 않으면','기다리자','기다리고 싶어서'],
'遊ぶ':['놀다','놀았다','놀지 않는다','놀지 않았다','놀 수 있다','놀 수 없다','놀면','놀지 않으면','놀자','놀고 싶어서'],
'泳ぐ':['헤엄치다','헤엄쳤다','헤엄치지 않는다','헤엄치지 않았다','헤엄칠 수 있다','헤엄칠 수 없다','헤엄치면','헤엄치지 않으면','헤엄치자','헤엄치고 싶어서'],
'行く':['가다','갔다','가지 않는다','가지 않았다','갈 수 있다','갈 수 없다','가면','가지 않으면','가자','가고 싶어서'],
'来る':['오다','왔다','오지 않는다','오지 않았다','올 수 있다','올 수 없다','오면','오지 않으면','오자','오고 싶어서'],
'寝る':['자다','잤다','자지 않는다','자지 않았다','잘 수 있다','잘 수 없다','자면','자지 않으면','자자','자고 싶어서'],
'起きる':['일어나다','일어났다','일어나지 않는다','일어나지 않았다','일어날 수 있다','일어날 수 없다','일어나면','일어나지 않으면','일어나자','일어나고 싶어서'],
'作る':['만들다','만들었다','만들지 않는다','만들지 않았다','만들 수 있다','만들 수 없다','만들면','만들지 않으면','만들자','만들고 싶어서'],
'聞く':['듣다','들었다','듣지 않는다','듣지 않았다','들을 수 있다','들을 수 없다','들으면','듣지 않으면','듣자','듣고 싶어서'],
'使う':['사용하다','사용했다','사용하지 않는다','사용하지 않았다','사용할 수 있다','사용할 수 없다','사용하면','사용하지 않으면','사용하자','사용하고 싶어서'],
'走る':['달리다','달렸다','달리지 않는다','달리지 않았다','달릴 수 있다','달릴 수 없다','달리면','달리지 않으면','달리자','달리고 싶어서'],
'働く':['일하다','일했다','일하지 않는다','일하지 않았다','일할 수 있다','일할 수 없다','일하면','일하지 않으면','일하자','일하고 싶어서']};
Object.assign(curated,extra);
Object.assign(curated,{
'会う':['만나다','만났다','만나지 않는다','만나지 않았다','만날 수 있다','만날 수 없다','만나면','만나지 않으면','만나자','만나고 싶어서'],
'入る':['들어가다','들어갔다','들어가지 않는다','들어가지 않았다','들어갈 수 있다','들어갈 수 없다','들어가면','들어가지 않으면','들어가자','들어가고 싶어서'],
'切る':['자르다','잘랐다','자르지 않는다','자르지 않았다','자를 수 있다','자를 수 없다','자르면','자르지 않으면','자르자','자르고 싶어서'],
'着る':['입다','입었다','입지 않는다','입지 않았다','입을 수 있다','입을 수 없다','입으면','입지 않으면','입자','입고 싶어서'],
'選ぶ':['고르다','골랐다','고르지 않는다','고르지 않았다','고를 수 있다','고를 수 없다','고르면','고르지 않으면','고르자','고르고 싶어서'],
'学ぶ':['배우다','배웠다','배우지 않는다','배우지 않았다','배울 수 있다','배울 수 없다','배우면','배우지 않으면','배우자','배우고 싶어서'],
'調べる':['조사하다','조사했다','조사하지 않는다','조사하지 않았다','조사할 수 있다','조사할 수 없다','조사하면','조사하지 않으면','조사하자','조사하고 싶어서'],
'準備する':['준비하다','준비했다','준비하지 않는다','준비하지 않았다','준비할 수 있다','준비할 수 없다','준비하면','준비하지 않으면','준비하자','준비하고 싶어서'],
'開ける':['열다','열었다','열지 않는다','열지 않았다','열 수 있다','열 수 없다','열면','열지 않으면','열자','열고 싶어서'],
'閉める':['닫다','닫았다','닫지 않는다','닫지 않았다','닫을 수 있다','닫을 수 없다','닫으면','닫지 않으면','닫자','닫고 싶어서'],
'乗る':['타다','탔다','타지 않는다','타지 않았다','탈 수 있다','탈 수 없다','타면','타지 않으면','타자','타고 싶어서'],
'降りる':['내리다','내렸다','내리지 않는다','내리지 않았다','내릴 수 있다','내릴 수 없다','내리면','내리지 않으면','내리자','내리고 싶어서']});
// Explicit Korean inflections, avoiding automatic Korean stem guessing.
for(const [w,m,past,stem,pot,cond,vol] of [
 ['変える','바꾸다','바꿨다','바꾸','바꿀','바꾸면','바꾸자'],['入れる','넣다','넣었다','넣','넣을','넣으면','넣자'],['描く','그리다','그렸다','그리','그릴','그리면','그리자'],['急ぐ','서두르다','서둘렀다','서두르','서두를','서두르면','서두르자'],['持つ','들다','들었다','들','들 수','들면','들자'],['運ぶ','나르다','날랐다','나르','나를','나르면','나르자'],['拾う','줍다','주웠다','줍','주울','주우면','줍자'],['払う','지불하다','지불했다','지불하','지불할','지불하면','지불하자'],['探す','찾다','찾았다','찾','찾을','찾으면','찾자'],['直す','고치다','고쳤다','고치','고칠','고치면','고치자'],['飛ぶ','날다','날았다','날','날','날면','날자'],['頼む','부탁하다','부탁했다','부탁하','부탁할','부탁하면','부탁하자'],['戻る','돌아오다','돌아왔다','돌아오','돌아올','돌아오면','돌아오자'],['守る','지키다','지켰다','지키','지킬','지키면','지키자'],['受ける','받다','받았다','받','받을','받으면','받자'],['捨てる','버리다','버렸다','버리','버릴','버리면','버리자'],['連絡する','연락하다','연락했다','연락하','연락할','연락하면','연락하자'],['消す','끄다','껐다','끄','끌','끄면','끄자'],['落とす','떨어뜨리다','떨어뜨렸다','떨어뜨리','떨어뜨릴','떨어뜨리면','떨어뜨리자'],['始める','시작하다','시작했다','시작하','시작할','시작하면','시작하자'],['終える','마치다','마쳤다','마치','마칠','마치면','마치자'],['確認する','확인하다','확인했다','확인하','확인할','확인하면','확인하자'],['片付ける','정리하다','정리했다','정리하','정리할','정리하면','정리하자'],['増やす','늘리다','늘렸다','늘리','늘릴','늘리면','늘리자'],['上げる','올리다','올렸다','올리','올릴','올리면','올리자'],['下げる','내리다','내렸다','내리','내릴','내리면','내리자']]){
 const ability=pot.endsWith(' 수')?pot:pot+' 수';
 curated[w]=[m,past,stem+'지 않는다',stem+'지 않았다',ability+' 있다',ability+' 없다',cond,stem+'지 않으면',vol,stem+'고 싶어서'];
}
const nouns={'同僚':'동료','上司':'상사','先輩':'선배','後輩':'후배','職員':'직원','社員':'회사원','親戚':'친척','夫婦':'부부','規則':'규칙','義務':'의무','責任':'책임','条件':'조건','例外':'예외','対象':'대상','証拠':'증거','記事':'기사','記号':'기호','質問':'질문','回答':'답변','原因':'원인'};
function nounQuestion(v,forms){
 const m=nouns[v.word];if(!m||v.partOfSpeech!=='noun')return null;const k=shuffle(forms.filter(f=>['past','negative','negativePast','polite','politePast'].includes(f)))[0];if(!k)return null;
 const w=v.word,a=conjugate(v,k);if(!a.length)return null;const vowel=(m.charCodeAt(m.length-1)-44032)%28===0;const endings={past:vowel?'였다 (보통체)':'이었다 (보통체)',negative:(vowel?'가':'이')+' 아니다 (보통체)',negativePast:(vowel?'가':'이')+' 아니었다 (보통체)',polite:'입니다 (정중체)',politePast:vowel?'였습니다 (정중체)':'이었습니다 (정중체)'};
 const wrong=[...new Set([w+'かった',w+'くない',...['past','negative','negativePast','polite','politePast'].filter(f=>f!==k).flatMap(f=>conjugate(v,f)),w+'だでした'])].filter(x=>!a.includes(x));
 return {id:`${v.id}:meaning:${k}`,item:v.id,type:`conjugation:${k}`,prompt:w,label:labels[k],targetMeaning:m+endings[k],subtitle:m,answer:a[0],options:shuffle([a[0],...wrong.slice(0,3)]),explain:`${w} → ${a.join(' 또는 ')}. 명사는 だ 또는 です를 활용합니다.`,speech:a[0]};
}
const adjectives={
'深い':['깊었다','깊지 않다','깊지 않았다'],'浅い':['얕았다','얕지 않다','얕지 않았다'],'厚い':['두꺼웠다','두껍지 않다','두껍지 않았다'],'薄い':['얇았다','얇지 않다','얇지 않았다'],'暑い':['더웠다','덥지 않다','덥지 않았다'],'熱い':['뜨거웠다','뜨겁지 않다','뜨겁지 않았다'],'冷たい':['차가웠다','차갑지 않다','차갑지 않았다'],'いい':['좋았다','좋지 않다','좋지 않았다'],'難しい':['어려웠다','어렵지 않다','어렵지 않았다'],'易しい':['쉬웠다','쉽지 않다','쉽지 않았다'],'静か':['조용했다','조용하지 않다','조용하지 않았다'],'きれい':['깨끗했다','깨끗하지 않다','깨끗하지 않았다'],'便利':['편리했다','편리하지 않다','편리하지 않았다'],'安全':['안전했다','안전하지 않다','안전하지 않았다'],'必要':['필요했다','필요하지 않다','필요하지 않았다'],'有名':['유명했다','유명하지 않다','유명하지 않았다'],'重要':['중요했다','중요하지 않다','중요하지 않았다'],'新鮮':['신선했다','신선하지 않다','신선하지 않았다']};
function adjectiveQuestion(v,forms){
 const row=adjectives[v.word],ks=['past','negative','negativePast'];if(!row||!['i','na'].includes(v.partOfSpeech))return null;
 const f=shuffle(forms.filter(k=>ks.includes(k)&&conjugate(v,k).length))[0];if(!f)return null;
 const w=v.word,s=w.slice(0,-1),a=conjugate(v,f),i=v.partOfSpeech==='i';
 const mistakes=i?{past:[w+'だった',w+'かった',s+'た'],negative:[w+'じゃない',w+'くない',s+'ない'],negativePast:[w+'じゃなかった',w+'くなかった',s+'ないかった']}:{past:[w+'かった',w+'くなった',w+'でした'],negative:[w+'くない',w+'ない',w+'じゃなかった'],negativePast:[w+'くなかった',w+'じゃないかった',w+'ではないかった']};
 const wrong=[...new Set([...mistakes[f],...ks.flatMap(k=>conjugate(v,k))])].filter(x=>!a.includes(x));if(wrong.length<3)return null;
 return {id:`${v.id}:meaning:${f}`,item:v.id,type:`conjugation:${f}`,prompt:w,label:labels[f],targetMeaning:row[ks.indexOf(f)]+' (보통체)',subtitle:v.meanings[0],answer:a[0],options:shuffle([a[0],...wrong.slice(0,3)]),explain:`${w} → ${a.join(' 또는 ')}. ${i?'い형용사':'な형용사'}의 활용입니다.`,speech:a[0]};
}
const keys=['plain','past','negative','negativePast','potential','negativePotential','conditional','negativeConditional','volitional','desireTe'];
export function expressionQuestion(v,forms,learned=[]){
 const w=v.word, p=v.partOfSpeech, row=curated[w];
 if(Math.random()<.15)return null;
 if(p==='noun')return nounQuestion(v,forms);
 if(p==='i'||p==='na')return adjectiveQuestion(v,forms);
 if(!row||p!=='verb')return null;
 const choices=forms.filter(f=>keys.includes(f)&&f!=='plain'&&conjugate(v,f).length);
 if(learned.includes('g36')&&learned.includes('g5')&&forms.includes('te'))choices.push('desireTe');
 if(forms.includes('potential')&&learned.includes('g2')&&learned.includes('g32')&&conjugate(v,'negativePotential')[0]?.endsWith('ない'))choices.push('potentialPastNegative');
 if(!choices.length)return null;
 const f=shuffle(choices)[0];let answers,wrong,explain;
 if(f==='potentialPastNegative'){
 const n=conjugate(v,'negativePotential')[0]; answers=[n.slice(0,-1)+'かった'];wrong=[...conjugate(v,'negativePast'),n+'かった',...conjugate(v,'negativePotential')];explain=`${w} → ${n} → ${answers[0]}。가능형의 과거 부정입니다.`;
 }else if(f==='desireTe'){
 const stem=conjugate(v,'polite')[0]?.replace(/ます$/,'');if(!stem)return null;
 answers=[stem+'たくて'];wrong=[stem+'たいで',stem+'たいくて',stem+'たくない'];explain=`${w} → ${stem}たい → ${answers[0]}。たい는 い형용사처럼 활용합니다.`;
 }else{
 answers=conjugate(v,f);const s=w.slice(0,-1);
 const mistakes={past:[w+'かった',s+'かった',s+'た'],negative:[w+'くない',s+'ない',w+'ない'],negativePast:[w+'なかった',s+'ないかった',w+'くなかった'],potential:[s+'れる',w+'られる',w+'できる'],negativePotential:[s+'れない',w+'られない',w+'くない'],conditional:[w+'ければ',s+'ければ',w+'ば'],negativeConditional:[w+'なければ',s+'ないければ',w+'くなければ'],volitional:[w+'よう',s+'よう',w+'う']};
 wrong=[...(mistakes[f]||[]),...Object.keys(labels).flatMap(k=>conjugate(v,k))];explain=`${w} → ${answers.join(' 또는 ')} (${labels[f]})`;
 }
 const alternatives=new Set(answers);if(f==='potential'||f==='negativePotential'||f==='potentialPastNegative'){if(v.verbGroup===2){alternatives.add(w.slice(0,-1)+({potential:'れる',negativePotential:'れない',potentialPastNegative:'れなかった'}[f]));}if(w==='来る')alternatives.add(({potential:'来れる',negativePotential:'来れない',potentialPastNegative:'来れなかった'}[f]));}const distractors=[...new Set(wrong)].filter(x=>x&&!alternatives.has(x));if(distractors.length<3)return null;
 return {id:`${v.id}:meaning:${f}`,item:v.id,type:`conjugation:${f}`,prompt:w,label:labels[f]||(f==='potentialPastNegative'?'가능형 과거 부정':'희망 표현 연결'),targetMeaning:(f==='potentialPastNegative'?row[5].replace(/없다$/,'없었다')+' (보통체)':row[keys.indexOf(f)])+(['past','negative','negativePast','volitional'].includes(f)?' (보통체)':(['conditional','negativeConditional'].includes(f)&&!row[keys.indexOf(f)].includes('ば')?' (ば형)':'')),subtitle:v.meanings[0],answer:answers[0],options:shuffle([answers[0],...distractors.slice(0,3)]),explain,speech:answers[0]};
}

// Context items use explicitly authored translations and only learned forms.
const contexts=[
 ['働く','past','昨日は家で□。','어제는 집에서 일했다.','働いた',['働った','働くかった','働かなかった']],
 ['休む','negativePast','先週は一日も□。','지난주는 하루도 쉬지 않았다.','休まなかった',['休めなかった','休むなかった','休まない']],
 ['起きる','past','今朝は六時に□。','오늘 아침은 여섯 시에 일어났다.','起きた',['起きった','起きるかった','起きなかった']],
 ['開ける','negative','この窓は□。','이 창문은 열지 않는다.','開けない',['開けられない','開けるない','開けなかった']],
 ['閉める','past','寝る前にドアを□。','자기 전에 문을 닫았다.','閉めた',['閉めった','閉めるかった','閉めなかった']],
 ['教える','past','友達に住所を□。','친구에게 주소를 알려 주었다.','教えた',['教えった','教えるかった','教えなかった']],
 ['調べる','negativePast','その言葉は□。','그 단어는 조사하지 않았다.','調べなかった',['調べられなかった','調べるなかった','調べない']],
 ['走る','past','昨日、公園で□。','어제 공원에서 달렸다.','走った',['走た','走るかった','走らなかった']],
 ['洗う','negativePast','昨日は車を□。','어제는 차를 씻지 않았다.','洗わなかった',['洗えなかった','洗うなかった','洗わない']],
 ['切る','past','はさみで紙を□。','가위로 종이를 잘랐다.','切った',['切た','切るかった','切らなかった']],
 ['着る','negativePast','昨日は制服を□。','어제는 교복을 입지 않았다.','着なかった',['着らなかった','着ないかった','着たかった']],
 ['入る','past','さっき部屋に□。','아까 방에 들어갔다.','入った',['入た','入るかった','入らなかった']],
 ['選ぶ','past','青い服を□。','파란 옷을 골랐다.','選んだ',['選った','選びた','選ばなかった']],
 ['冷たい','past','水がとても□。','물이 매우 차가웠다.','冷たかった',['冷たいだった','冷たくなかった','冷たいかった']],
 ['深い','negative','この川はあまり□。','이 강은 별로 깊지 않다.','深くない',['深いない','深くなかった','深くなる']],
 ['便利','negativePast','昔はそれほど□。','예전에는 그다지 편리하지 않았다.','便利じゃなかった',['便利くなかった','便利じゃない','便利だった']],
 ['先輩','negativePast','彼は私の□。','그는 내 선배가 아니었다.','先輩じゃなかった',['先輩くなかった','先輩だった','先輩じゃない']],
 ['飲む','desireTe','水が□、台所に行った。','물을 마시고 싶어서 부엌에 갔다.','飲みたくて',['飲みたいで','飲みたいくて','飲みたくない']],
 ['会う','desireTe','友達に□、駅まで行った。','친구를 만나고 싶어서 역까지 갔다.','会いたくて',['会いたいで','会いたいくて','会いたくない']],

 ['帰る','past','昨日は早く□。','어제는 일찍 돌아갔다.','帰った',['帰る','帰らない','帰るかった']],
 ['書く','past','昨日、手紙を□。','어제 편지를 썼다.','書いた',['書く','書った','書くかった']],
 ['読む','negativePast','昨日は本を□。','어제는 책을 읽지 않았다.','読まなかった',['読まない','読めなかった','読むなかった']],
 ['食べる','negativePast','昨日は朝ご飯を□。','어제는 아침밥을 먹지 않았다.','食べなかった',['食べない','食べられなかった','食べるなかった']],
 ['来る','past','昨日、友達が□。','어제 친구가 왔다.','来た',['来る','来った','来るかった']],
 ['行く','past','昨日、学校に□。','어제 학교에 갔다.','行った',['行く','行いた','行くかった']],
 ['待つ','negative','ここでは□。','여기서는 기다리지 않는다.','待たない',['待てない','待つない','待ちない']],
 ['話す','potential','日本語が□。','일본어를 말할 수 있다.','話せる',['話す','話される','話すれる']],
 ['暑い','negativePast','昨日はあまり□。','어제는 별로 덥지 않았다.','暑くなかった',['暑かった','暑いだった','暑くない']],
 ['静か','past','昨日の夜は□。','어젯밤은 조용했다.','静かだった',['静かくなった','静かかった','静かじゃなかった']],
 ['同僚','past','彼は以前、私の□。','그는 예전에 내 동료였다.','同僚だった',['同僚くなった','同僚かった','同僚じゃなかった']],
 ['食べる','desireTe','ケーキが□、店に入った。','케이크가 먹고 싶어서 가게에 들어갔다.','食べたくて',['食べたいで','食べたいくて','食べたくない']]
];
export function contextQuestion(v,forms,learned=[]){
 const rows=contexts.filter(r=>r[0]===v.word&&(r[1]==='desireTe'?forms.includes('te')&&learned.includes('g36')&&learned.includes('g5'):forms.includes(r[1])&&conjugate(v,r[1]).includes(r[4])));
 if(!rows.length)return null;
 const [w,f,prompt,ko,answer,wrong]=shuffle(rows)[0];
 return {id:`${v.id}:context:${f}:${contexts.indexOf(rows.find(r=>r[2]===prompt))}`,item:v.id,type:`conjugation:${f}`,prompt,instruction:'한국어 뜻에 맞게 빈칸을 채우세요 (보통체). '+ko,answer,options:shuffle([answer,...wrong]),explain:`${prompt.replace('□',answer)} — ${ko}`,speech:prompt.replace('□',answer)};
}
export function errorQuestion(v,forms){
 const allowed=['past','negative','negativePast','polite','te','potential'];
 const valid=allowed.filter(f=>forms.includes(f)&&conjugate(v,f).length);
 if(valid.length<3)return null;
 const chosen=shuffle(valid).slice(0,3), good=chosen.map(f=>conjugate(v,f)[0]);
 if(new Set(good).size!==3)return null;
 const w=v.word,p=v.partOfSpeech;
 if(!curated[w]&&!adjectives[w]&&!nouns[w])return null;
 const bad=p==='verb'?w+'かった':p==='i'?w+'だった':p==='na'||p==='noun'?w+'くなかった':null;
 if(!bad||Object.keys(labels).some(f=>conjugate(v,f).includes(bad)))return null;
 return {id:`${v.id}:error:${chosen.slice().sort().join('-')}`,item:v.id,type:'conjugation:error',prompt:w,instruction:'다음 중 잘못 활용된 형태를 선택하세요.',answer:bad,options:shuffle([...good,bad]),explain:`${bad}는 올바른 활용형이 아닙니다. 올바른 예: ${good.join('、')}`,speech:good[0]};
}
