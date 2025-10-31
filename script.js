
/* Enhanced Interactive Coffee App (CreateJS)
 * - History scene: steam animation + Play Narasi
 * - Beans scene: as before
 * - Menu scene: as before
 * - Tips scene: now includes a 3-question multiple choice quiz with scoring
 */

var stage, queue;
var currentScene = 0;
var containerDiv = null;
function init() {
    stage = new createjs.Stage("canvas");
    createjs.Touch.enable(stage);
    stage.enableMouseOver(10);
    createjs.Ticker.framerate = 30;
    createjs.Ticker.on("tick", stage);

    queue = new createjs.LoadQueue();
    queue.installPlugin(createjs.Sound);
    queue.on("complete", setup);
    queue.loadManifest([
        {id:"bean", src:"media/bean.png"},
        {id:"cup", src:"media/cup.png"},
        {id:"bg", src:"media/pattern-bg.jpg"},
        {id:"click", src:"media/click.mp3"},
        {id:"click_wav", src:"media/click.wav"},
        {id:"history", src:"media/history.mp3"},
        {id:"history_wav", src:"media/history.wav"}
    ]);
}

function setup() {
    var bg = new createjs.Bitmap(queue.getResult('bg'));
    stage.addChild(bg);

    containerDiv = document.getElementById('container');
    containerDiv.style.position = 'relative';

    window.scenes = [];
    for (var i=0;i<4;i++) {
        var ct = new createjs.Container();
        ct.visible = false;
        stage.addChild(ct);
        scenes.push(ct);
    }

    buildHistoryScene(scenes[0]);
    buildBeansScene(scenes[1]);
    buildMenuScene(scenes[2]);
    buildTipsScene(scenes[3]);

    gotoScene(0);
}

function playClick() {
    if (createjs.Sound.getCapabilities && createjs.Sound.getCapabilities().mp3) createjs.Sound.play('click');
    else createjs.Sound.play('click_wav');
}

function gotoScene(i) {
    removeQuizUI();
    scenes.forEach(function(s){ s.visible = false; });
    scenes[i].visible = true;
    currentScene = i;
}

function buildHeader(container, titleText) {
    var header = new createjs.Text(titleText, "36px Georgia", "#5a3e2b");
    header.x = 40; header.y = 18;
    container.addChild(header);
}

function makeButton(label, x, y, w, h) {
    var cont = new createjs.Container();
    var bg = new createjs.Shape();
    bg.graphics.beginFill("#7b4f36").drawRoundRect(0,0,w,h,8);
    var txt = new createjs.Text(label, "18px Georgia", "#fff");
    txt.x = w/2; txt.y = h/2; txt.textAlign = 'center'; txt.textBaseline='middle';
    cont.addChild(bg, txt);
    cont.x = x; cont.y = y;
    cont.cursor = 'pointer';
    cont.on('click', function(e){ playClick(); });
    return cont;
}

// Steam animation util
function createSteam(x,y,container) {
    var s = new createjs.Shape();
    s.graphics.beginFill("rgba(255,255,255,0.6)").drawEllipse(0,0,40,80);
    s.regX = 20; s.regY = 40;
    s.x = x; s.y = y;
    s.alpha = 0;
    container.addChild(s);
    createjs.Tween.get(s, {loop:true})
        .to({y: y-120, alpha:0.9, scaleX:1.2, scaleY:1.2}, 1800)
        .to({alpha:0}, 400)
        .wait(200);
    return s;
}

function buildHistoryScene(container) {
    buildHeader(container, "Sejarah Kopi");
    var body = new createjs.Text("Tau gak, kopi itu pertama kali ketemu gara-gara kambing, bro. Di Ethiopia ada Kaldi yang heran karena kambingnya melek terus setelah makan buah kopi. Dari situ kopi mulai nyebar ke Arab, lalu ke Eropa. Keren, kan?", "20px Georgia", "#3e2b22");
    body.x = 60; body.y = 100; body.lineWidth = 1160;
    container.addChild(body);

    // steam animation near right cup image area
    var cupBmp = new createjs.Bitmap(queue.getResult('cup'));
    cupBmp.x = 980; cupBmp.y = 120; cupBmp.scaleX = cupBmp.scaleY = 0.6;
    container.addChild(cupBmp);

    var steamLayer = new createjs.Container();
    steamLayer.x = 1020; steamLayer.y = 80;
    container.addChild(steamLayer);
    // create multiple steam wisps with staggered starts
    setTimeout(function(){ createSteam(0, 160, steamLayer); }, 100);
    setTimeout(function(){ createSteam(20, 170, steamLayer); }, 600);
    setTimeout(function(){ createSteam(-10, 150, steamLayer); }, 1100);

    var audioBtn = makeButton('Play Narasi', 60, 320, 160, 44);
    audioBtn.on('click', function(){
        if (createjs.Sound.getCapabilities && createjs.Sound.getCapabilities().mp3) createjs.Sound.play('history');
        else createjs.Sound.play('history_wav');
    });
    container.addChild(audioBtn);

    var nextBtn = makeButton('Lanjut →', 1080, 620, 160, 44);
    nextBtn.on('click', function(){ gotoScene(1); });
    container.addChild(nextBtn);
}

function buildBeansScene(container) {
    buildHeader(container, "Jenis Biji Kopi");
    var info = new createjs.Text("Klik salah satu untuk melihat deskripsi", "20px Georgia", "#3e2b22");
    info.x = 60; info.y = 100;
    container.addChild(info);

    var btnA = makeButton('Arabica', 120, 180, 180, 54);
    btnA.on('click', function(){ showBeanDesc('Arabica — asal Ethiopia & Amerika Latin. Rasa lembut, aromatik.'); });

    var btnR = makeButton('Robusta', 360, 180, 180, 54);
    btnR.on('click', function(){ showBeanDesc('Robusta — Afrika & Asia. Pahit, kafein tinggi, body kuat.'); });

    var btnL = makeButton('Liberica', 600, 180, 180, 54);
    btnL.on('click', function(){ showBeanDesc('Liberica — Filipina. Rasa floral unik.'); });

    container.addChild(btnA, btnR, btnL);

    var desc = new createjs.Text('', '18px Georgia', '#4b362e');
    desc.x = 60; desc.y = 260; desc.lineWidth = 1160;
    container.addChild(desc);

    function showBeanDesc(t) {
        desc.text = '☕ ' + t;
    }

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ gotoScene(0); });
    var next = makeButton('Lanjut →', 1080, 620, 160, 44);
    next.on('click', function(){ gotoScene(2); });
    container.addChild(back, next);
}

function buildMenuScene(container) {
    buildHeader(container, 'Menu Kopi');
    var info = new createjs.Text('Pilih menu untuk melihat resep sederhana', '20px Georgia', '#3e2b22');
    info.x = 60; info.y = 100;
    container.addChild(info);

    var btnE = makeButton('Espresso', 120, 180, 200, 54);
    btnE.on('click', function(){ showMenu('Espresso','18-20g kopi\nEkstraksi 25-30s\nHasil 30-40ml'); });

    var btnP = makeButton('Pour-over', 360, 180, 200, 54);
    btnP.on('click', function(){ showMenu('Pour-over','20g kopi : 300g air\nBloom 30s\nTotal 2:30-3:00'); });

    var btnC = makeButton('Cold Brew', 600, 180, 200, 54);
    btnC.on('click', function(){ showMenu('Cold Brew','Rasio 1:8\nRendam 12-18 jam\nSaring & sajikan'); });

    container.addChild(btnE, btnP, btnC);

    var recip = new createjs.Text('', '18px Georgia', '#4b362e');
    recip.x = 60; recip.y = 260; recip.lineWidth = 1160;
    container.addChild(recip);

    function showMenu(title, text) {
        recip.text = '🍶 ' + title + '\n' + text;
    }

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ gotoScene(1); });
    var next = makeButton('Lanjut →', 1080, 620, 160, 44);
    next.on('click', function(){ gotoScene(3); });
    container.addChild(back, next);
}

// Quiz data for 3-question MCQ
var quizData = [
    {q: 'Kopi Arabica umumnya berasal dari?', choices: ['Ethiopia', 'Brazil', 'Vietnam'], a:0},
    {q: 'Jenis biji yang lebih pahit dan berkafein tinggi adalah?', choices: ['Liberica','Robusta','Arabica'], a:1},
    {q: 'Rasio kopi:air untuk pour-over yang umum adalah sekitar?', choices: ['1:5','1:15','1:30'], a:1}
];

var quizUI = null;
function buildTipsScene(container) {
    buildHeader(container, 'Tips & Trik');
    var tips = [
        'Giling kopi sebelum diseduh untuk aroma maksimal.',
        'Gunakan air suhu 92–96°C untuk hasil seimbang.',
        'Rasio kopi:air ideal adalah 1:15 untuk hasil medium.'
    ];
    var tipText = new createjs.Text(tips[0], '20px Georgia', '#3e2b22');
    tipText.x = 60; tipText.y = 100; tipText.lineWidth = 1160;
    container.addChild(tipText);

    var tipIndex = 0;
    if (!this.tipsTickerAdded) {
        this.tipsTickerAdded = true;
        createjs.Ticker.on('tick', function(evt){
            if(!tipText._lastTime) tipText._lastTime = evt.time;
            if(evt.time - tipText._lastTime > 3000) {
                tipIndex = (tipIndex+1) % tips.length;
                createjs.Tween.get(tipText).to({alpha:0},300).call(function(){ tipText.text = tips[tipIndex]; }).to({alpha:1},300);
                tipText._lastTime = evt.time;
            }
        });
    }

    // Quiz header
    var qTitle = new createjs.Text('Quiz: Uji pengetahuan kopi (3 soal)', '22px Georgia', '#3e2b22');
    qTitle.x = 60; qTitle.y = 220;
    container.addChild(qTitle);

    // create quiz UI (HTML overlay for richer controls)
    createQuizUI();

    var back = makeButton('← Kembali', 60, 620, 160, 44);
    back.on('click', function(){ gotoScene(2); });
    container.addChild(back);
}

function createQuizUI() {
    removeQuizUI();
    quizUI = document.createElement('div');
    quizUI.id = 'quizUI';
    quizUI.style.position = 'absolute';
    // position relative to canvas
    var canvas = document.getElementById('canvas');
    var crect = canvas.getBoundingClientRect();
    quizUI.style.left = (crect.left + 60) + 'px';
    quizUI.style.top = (crect.top + 260) + 'px';
    quizUI.style.width = '1160px';
    quizUI.style.background = 'rgba(255,255,255,0.0)';
    quizUI.style.fontFamily = 'Georgia';
    quizUI.style.color = '#3e2b22';
    quizUI.style.zIndex = 999;
    // build questions
    quizData.forEach(function(item, idx){
        var qdiv = document.createElement('div');
        qdiv.style.marginBottom = '14px';
        var qtxt = document.createElement('div');
        qtxt.innerText = (idx+1) + '. ' + item.q;
        qtxt.style.fontWeight = '600';
        qdiv.appendChild(qtxt);
        item.choices.forEach(function(ch, ci){
            var btn = document.createElement('button');
            btn.innerText = ch;
            btn.style.marginRight = '8px';
            btn.style.padding = '8px 12px';
            btn.style.borderRadius = '6px';
            btn.style.border = '1px solid #7b4f36';
            btn.style.background = '#fff';
            btn.onclick = function(){
                // mark selection visually
                var siblings = qdiv.querySelectorAll('button');
                siblings.forEach(function(s){ s.style.background = '#fff'; });
                btn.style.background = '#7b4f36';
                btn.style.color = '#fff';
                // store answer
                item._user = ci;
            };
            qdiv.appendChild(btn);
        });
        quizUI.appendChild(qdiv);
    });
    // submit button
    var submit = document.createElement('button');
    submit.innerText = 'Submit Quiz';
    submit.style.padding = '10px 16px';
    submit.style.background = '#7b4f36';
    submit.style.color = '#fff';
    submit.style.border = 'none';
    submit.style.borderRadius = '8px';
    submit.onclick = function(){
        var score = 0;
        quizData.forEach(function(it){ if(it._user === it.a) score++; });
        alert('Skor kamu: ' + score + ' / ' + quizData.length);
    };
    quizUI.appendChild(submit);

    document.body.appendChild(quizUI);
}

function removeQuizUI() {
    var existing = document.getElementById('quizUI');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    quizUI = null;
}

// start
window.addEventListener('load', init);
