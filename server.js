const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;

const allKanji = [
    { kanji: '一', furigana: 'いち', meaning: 'satu' },
    { kanji: '二', furigana: 'に', meaning: 'dua' },
    { kanji: '三', furigana: 'さん', meaning: 'tiga' },
    { kanji: '四', furigana: 'よん、し', meaning: 'empat' },
    { kanji: '五', furigana: 'ご', meaning: 'lima' },
    { kanji: '六', furigana: 'ろく', meaning: 'enam' },
    { kanji: '七', furigana: 'なな、しち', meaning: 'tujuh' },
    { kanji: '八', furigana: 'はち', meaning: 'delapan' },
    { kanji: '九', furigana: 'きゅう', meaning: 'sembilan' },
    { kanji: '十', furigana: 'じゅう', meaning: 'sepuluh' },
    { kanji: '百', furigana: 'ひゃく', meaning: 'seratus' },
    { kanji: '千', furigana: 'せん', meaning: 'seribu' },
    { kanji: '万', furigana: 'まん', meaning: 'sepuluh ribu' },
    { kanji: '円', furigana: 'えん', meaning: 'yen' },
    { kanji: '年', furigana: 'とし', meaning: 'tahun' },
    { kanji: '月', furigana: 'つき', meaning: 'bulan' },
    { kanji: '日', furigana: 'ひ', meaning: 'hari' },
    { kanji: '時', furigana: 'じ', meaning: 'jam' },
    { kanji: '分', furigana: 'ふん', meaning: 'menit' },
    { kanji: '今', furigana: 'いま', meaning: 'sekarang' },
    { kanji: '今日', furigana: 'きょう', meaning: 'hari ini' },
    { kanji: '明日', furigana: 'あした', meaning: 'besok' },
    { kanji: '昨日', furigana: 'きのう', meaning: 'kemarin' },
    { kanji: '朝', furigana: 'あさ', meaning: 'pagi' },
    { kanji: '昼', furigana: 'ひる', meaning: 'siang' },
    { kanji: '夜', furigana: 'よる', meaning: 'malam' },
    { kanji: '週', furigana: 'しゅう', meaning: 'minggu' },
    { kanji: '月曜日', furigana: 'げつようび', meaning: 'Senin' },
    { kanji: '火曜日', furigana: 'かようび', meaning: 'Selasa' },
    { kanji: '水曜日', furigana: 'すいようび', meaning: 'Rabu' },
    { kanji: '木曜日', furigana: 'もくようび', meaning: 'Kamis' },
    { kanji: '金曜日', furigana: 'きんようび', meaning: 'Jumat' },
    { kanji: '土曜日', furigana: 'どようび', meaning: 'Sabtu' },
    { kanji: '日曜日', furigana: 'にちようび', meaning: 'Minggu' },
    { kanji: '人', furigana: 'ひと', meaning: 'orang' },
    { kanji: '私', furigana: 'わたし', meaning: 'saya' },
    { kanji: '友達', furigana: 'ともだち', meaning: 'teman' },
    { kanji: '家族', furigana: 'かぞく', meaning: 'keluarga' },
    { kanji: '父', furigana: 'ちち', meaning: 'ayah' },
    { kanji: '母', furigana: 'はは', meaning: 'ibu' },
    { kanji: '兄', furigana: 'あに', meaning: 'kakak laki-laki' },
    { kanji: '姉', furigana: 'あね', meaning: 'kakak perempuan' },
    { kanji: '弟', furigana: 'おとうと', meaning: 'adik laki-laki' },
    { kanji: '妹', furigana: 'いもうと', meaning: 'adik perempuan' },
    { kanji: '子供', furigana: 'こども', meaning: 'anak' },
    { kanji: '男', furigana: 'おとこ', meaning: 'laki-laki' },
    { kanji: '女', furigana: 'おんな', meaning: 'perempuan' },
    { kanji: '先生', furigana: 'せんせい', meaning: 'guru' },
    { kanji: '学校', furigana: 'がっこう', meaning: 'sekolah' },
    { kanji: '大学', furigana: 'だいがく', meaning: 'universitas' },
    { kanji: '国', furigana: 'くに', meaning: 'negara' },
    { kanji: '日本語', furigana: 'にほんご', meaning: 'Bahasa Jepang' },
    { kanji: '東京', furigana: 'とうきょう', meaning: 'Tokyo' },
    { kanji: '店', furigana: 'みせ', meaning: 'toko' },
    { kanji: '駅', furigana: 'えき', meaning: 'stasiun' },
    { kanji: '会社', furigana: 'かいしゃ', meaning: 'perusahaan' },
    { kanji: '家', furigana: 'いえ', meaning: 'rumah' },
    { kanji: '道', furigana: 'みち', meaning: 'jalan' },
    { kanji: '上', furigana: 'うえ', meaning: 'atas' },
    { kanji: '下', furigana: 'した', meaning: 'bawah' },
    { kanji: '中', furigana: 'なか', meaning: 'dalam' },
    { kanji: '外', furigana: 'そと', meaning: 'luar' },
    { kanji: '右', furigana: 'みぎ', meaning: 'kanan' },
    { kanji: '左', furigana: 'ひだり', meaning: 'kiri' },
    { kanji: '行く', furigana: 'いく', meaning: 'pergi' },
    { kanji: '来る', furigana: 'くる', meaning: 'datang' },
    { kanji: '帰る', furigana: 'かえる', meaning: 'pulang' },
    { kanji: '食べる', furigana: 'たべる', meaning: 'makan' },
    { kanji: '飲む', furigana: 'のむ', meaning: 'minum' },
    { kanji: '見る', furigana: 'みる', meaning: 'melihat' },
    { kanji: '聞く', furigana: 'きく', meaning: 'mendengar' },
    { kanji: '書く', furigana: 'かく', meaning: 'menulis' },
    { kanji: '読む', furigana: 'よむ', meaning: 'membaca' },
    { kanji: '話す', furigana: 'はなす', meaning: 'berbicara' },
    { kanji: '買う', furigana: 'かう', meaning: 'membeli' },
    { kanji: '会う', furigana: 'あう', meaning: 'bertemu' },
    { kanji: '教える', furigana: 'おしえる', meaning: 'mengajar' },
    { kanji: '住む', furigana: 'すむ', meaning: 'tinggal' },
    { kanji: '大きい', furigana: 'おおきい', meaning: 'besar' },
    { kanji: '小さい', furigana: 'ちいさい', meaning: 'kecil' },
    { kanji: '新しい', furigana: 'あたらしい', meaning: 'baru' },
    { kanji: '古い', furigana: 'ふるい', meaning: 'lama' },
    { kanji: '高い', furigana: 'たかい', meaning: 'mahal/tinggi' },
    { kanji: '安い', furigana: 'やすい', meaning: 'murah' },
    { kanji: '白い', furigana: 'しろい', meaning: 'putih' },
    { kanji: '黒い', furigana: 'くろい', meaning: 'hitam' },
    { kanji: '赤い', furigana: 'あかい', meaning: 'merah' },
    { kanji: '青い', furigana: 'あおい', meaning: 'biru' },
    { kanji: '明るい', furigana: 'あかるい', meaning: 'terang' },
    { kanji: '暗い', furigana: 'くらい', meaning: 'gelap' },
    { kanji: '近い', furigana: 'ちかい', meaning: 'dekat' },
    { kanji: '遠い', furigana: 'とおい', meaning: 'jauh' },
    { kanji: '早い', furigana: 'はやい', meaning: 'cepat' },
    { kanji: '楽しい', furigana: 'たのしい', meaning: 'senang' },
    { kanji: '強い', furigana: 'つよい', meaning: 'kuat' },
    { kanji: '弱い', furigana: 'よわい', meaning: 'lemah' },
    { kanji: '甘い', furigana: 'あまい', meaning: 'manis' },
    { kanji: '暑い', furigana: 'あつい', meaning: 'panas' },
    { kanji: '寒い', furigana: 'さむい', meaning: 'dingin' },
    { kanji: '忙しい', furigana: 'いそがしい', meaning: 'sibuk' },
    { kanji: '元気', furigana: 'げんき', meaning: 'sehat' },
    { kanji: '同じ', furigana: 'おなじ', meaning: 'sama' },
    { kanji: '天気', furigana: 'てんき', meaning: 'cuaca' },
    { kanji: '雨', furigana: 'あめ', meaning: 'hujan' },
    { kanji: '雪', furigana: 'ゆき', meaning: 'salju' },
    { kanji: '風', furigana: 'かぜ', meaning: 'angin' },
    { kanji: '山', furigana: 'やま', meaning: 'gunung' },
    { kanji: '川', furigana: 'かわ', meaning: 'sungai' },
    { kanji: '海', furigana: 'うみ', meaning: 'laut' },
    { kanji: '空', furigana: 'そら', meaning: 'langit' },
    { kanji: '木', furigana: 'き', meaning: 'pohon' },
    { kanji: '花', furigana: 'はな', meaning: 'bunga' },
    { kanji: '魚', furigana: 'さかな', meaning: 'ikan' },
    { kanji: '犬', furigana: 'いぬ', meaning: 'anjing' },
    { kanji: '猫', furigana: 'ねこ', meaning: 'kucing' },
    { kanji: '鳥', furigana: 'とり', meaning: 'burung' },
    { kanji: '体', furigana: 'からだ', meaning: 'badan' },
    { kanji: '頭', furigana: 'あたま', meaning: 'kepala' },
    { kanji: '顔', furigana: 'かお', meaning: 'wajah' },
    { kanji: '目', furigana: 'め', meaning: 'mata' },
    { kanji: '耳', furigana: 'みみ', meaning: 'telinga' },
    { kanji: '口', furigana: 'くち', meaning: 'mulut' },
    { kanji: '手', furigana: 'て', meaning: 'tangan' },
    { kanji: '足', furigana: 'あし', meaning: 'kaki' },
    { kanji: '心', furigana: 'こころ', meaning: 'hati, perasaan' },
    { kanji: '声', furigana: 'こえ', meaning: 'suara' },
    { kanji: '物', furigana: 'もの', meaning: 'barang' },
    { kanji: 'お金', furigana: 'おかね', meaning: 'uang' },
    { kanji: '本', furigana: 'ほん', meaning: 'buku' },
    { kanji: '辞書', furigana: 'じしょ', meaning: 'kamus' },
    { kanji: '新聞', furigana: 'しんぶん', meaning: 'koran' },
    { kanji: '手紙', furigana: 'てがみ', meaning: 'surat' },
    { kanji: '写真', furigana: 'しゃしん', meaning: 'foto' },
    { kanji: '映画', furigana: 'えいが', meaning: 'film' },
    { kanji: '机', furigana: 'つくえ', meaning: 'meja' },
    { kanji: '車', furigana: 'くるま', meaning: 'mobil' },
    { kanji: '電車', furigana: 'でんしゃ', meaning: 'kereta' },
    { kanji: '電気', furigana: 'でんき', meaning: 'lampu' },
    { kanji: '電話', furigana: 'でんわ', meaning: 'telepon' },
    { kanji: '時計', furigana: 'とけい', meaning: 'jam' },
    { kanji: '傘', furigana: 'かさ', meaning: 'payung' },
    { kanji: '荷物', furigana: 'にもつ', meaning: 'barang' },
    { kanji: '肉', furigana: 'にく', meaning: 'daging' },
    { kanji: '牛', furigana: 'うし', meaning: 'sapi' },
    { kanji: '牛乳', furigana: 'ぎゅうにゅう', meaning: 'susu sapi' },
    { kanji: '牛肉', furigana: 'ぎゅうにく', meaning: 'daging sapi' },
    { kanji: '勉強', furigana: 'べんきょう', meaning: 'pelajaran' },
    { kanji: '習う', furigana: 'ならう', meaning: 'belajar' },
    { kanji: '練習', furigana: 'れんしゅう', meaning: 'latihan' },
    { kanji: '試験', furigana: 'しけん', meaning: 'ujian' },
    { kanji: '宿題', furigana: 'しゅくだい', meaning: 'tugas' },
    { kanji: '問題', furigana: 'もんだい', meaning: 'soal, masalah' },
    { kanji: '質問', furigana: 'しつもん', meaning: 'pertanyaan' },
    { kanji: '答える', furigana: 'こたえる', meaning: 'jawaban' },
    { kanji: '漢字', furigana: 'かんじ', meaning: 'tulisan kanji' },
    { kanji: '図書館', furigana: 'としょかん', meaning: 'perpustakaan' },
    { kanji: '教室', furigana: 'きょうしつ', meaning: 'ruang kelas' },
    { kanji: '入る', furigana: 'はいる', meaning: 'masuk' },
    { kanji: '入り口', furigana: 'いりぐち', meaning: 'pintu masuk' },
    { kanji: '出る', furigana: 'でる', meaning: 'keluar' },
    { kanji: '出口', furigana: 'でぐち', meaning: 'pintu keluar' },
    { kanji: '開ける', furigana: 'あける', meaning: 'membuka' },
    { kanji: '閉じる', furigana: 'とじる', meaning: 'menutup' },
    { kanji: '立つ', furigana: 'たつ', meaning: 'berdiri' },
    { kanji: '歩く', furigana: 'あるく', meaning: 'berjalan' },
    { kanji: '待つ', furigana: 'まつ', meaning: 'menunggu' },
    { kanji: '終わる', furigana: 'おわる', meaning: 'selesai' },
    { kanji: '作る', furigana: 'つくる', meaning: 'membuat' },
    { kanji: '使う', furigana: 'つかう', meaning: 'memakai' },
    { kanji: '思う', furigana: 'おもう', meaning: 'berfikir' },
    { kanji: '知る', furigana: 'しる', meaning: 'mengetahui' },
    { kanji: '働く', furigana: 'はたらく', meaning: 'bekerja' },
    { kanji: '寝る', furigana: 'ねる', meaning: 'tidur' },
    { kanji: '起きる', furigana: 'おきる', meaning: 'bangun' },
    { kanji: '歌う', furigana: 'うたう', meaning: 'bernyanyi' },
    { kanji: '送る', furigana: 'おくる', meaning: 'mengirim' },
    { kanji: '借りる', furigana: 'かりる', meaning: 'meminjam' },
    { kanji: '貸す', furigana: 'かす', meaning: 'meminjamkan' },
    { kanji: '切る', furigana: 'きる', meaning: 'memotong' },
    { kanji: '降る', furigana: 'ふる', meaning: 'turun (hujan)' },
    { kanji: '考える', furigana: 'かんがえる', meaning: 'berpikir' },
    { kanji: '辞める', furigana: 'やめる', meaning: 'berhenti' },
    { kanji: '動く', furigana: 'うごく', meaning: 'bergerak' },
    { kanji: '前', furigana: 'まえ', meaning: 'depan, sebelum' },
    { kanji: '後ろ', furigana: 'うしろ', meaning: 'belakang' },
    { kanji: '後', furigana: 'あと', meaning: 'setelah, nanti' },
    { kanji: '間', furigana: 'あいだ', meaning: 'antara' },
    { kanji: '午前', furigana: 'ごぜん', meaning: 'pagi' },
    { kanji: '午後', furigana: 'ごご', meaning: 'sore' },
    { kanji: '夕方', furigana: 'ゆうがた', meaning: 'sore hari' },
    { kanji: '今晩', furigana: 'こんばん', meaning: 'malam ini' },
    { kanji: '北', furigana: 'きた', meaning: 'utara' },
    { kanji: '南', furigana: 'みなみ', meaning: 'selatan' },
    { kanji: '東', furigana: 'ひがし', meaning: 'timur' },
    { kanji: '西', furigana: 'にし', meaning: 'barat' },
    { kanji: '町', furigana: 'まち', meaning: 'kota' },
    { kanji: '村', furigana: 'むら', meaning: 'desa' },
    { kanji: '好き', furigana: 'すき', meaning: 'suka' },
    { kanji: '広い', furigana: 'ひろい', meaning: 'luas' },
    { kanji: '短い', furigana: 'みじかい', meaning: 'pendek' },
    { kanji: '悪い', furigana: 'わるい', meaning: 'jelek' },
    { kanji: '親切', furigana: 'しんせつ', meaning: 'ramah' },
    { kanji: '便利', furigana: 'べんり', meaning: 'praktis' },
    { kanji: '有名', furigana: 'ゆうめい', meaning: 'terkenal' },
    { kanji: '下手', furigana: 'へた', meaning: 'tidak mahir' },
    { kanji: '上手', furigana: 'じょうず', meaning: 'pandai' },
    { kanji: '心配', furigana: 'しんぱい', meaning: 'khawatir' },
    { kanji: '気持ち', furigana: 'きもち', meaning: 'perasaan' },
    { kanji: '料理', furigana: 'りょうり', meaning: 'masakan' },
    { kanji: 'ご飯', furigana: 'ごはん', meaning: 'nasi' },
    { kanji: 'お茶', furigana: 'おちゃ', meaning: 'teh' },
    { kanji: '果物', furigana: 'くだもの', meaning: 'buah' },
    { kanji: '病院', furigana: 'びょういん', meaning: 'rumah sakit' },
    { kanji: '部屋', furigana: 'へや', meaning: 'kamar' },
    { kanji: '食堂', furigana: 'しょくどう', meaning: 'kantin' },
    { kanji: 'お寺', furigana: 'おてら', meaning: 'kuil' },
    { kanji: '彼', furigana: 'かれ', meaning: 'dia lk' },
    { kanji: '彼女', furigana: 'かのじょ', meaning: 'dia pr' },
    { kanji: '親', furigana: 'おや', meaning: 'org tua' },
    { kanji: '両親', furigana: 'りょうしん', meaning: 'org tua' },
    { kanji: '店員', furigana: 'てんいん', meaning: 'pegawai toko' },
    { kanji: '春', furigana: 'はる', meaning: 'musim semi' },
    { kanji: '夏', furigana: 'なつ', meaning: 'musim panas' },
    { kanji: '秋', furigana: 'あき', meaning: 'musim gugur' },
    { kanji: '冬', furigana: 'ふゆ', meaning: 'musim dingin' },
    { kanji: '何', furigana: 'なん、なに', meaning: 'apa' },
    { kanji: '少し', furigana: 'すこし', meaning: 'sedikit' },
    { kanji: '多い', furigana: 'おおい', meaning: 'banyak' },
    { kanji: '生活', furigana: 'せいかつ', meaning: 'kehidupan' },
    { kanji: '仕事', furigana: 'しごと', meaning: 'pekerjaan' },
    { kanji: '旅行', furigana: 'りょこう', meaning: 'traveling' },
    { kanji: '音楽', furigana: 'おんがく', meaning: 'musik' },
    { kanji: '音', furigana: 'おと', meaning: 'suara' },
    { kanji: '力', furigana: 'ちから', meaning: 'kekuatan' },
    { kanji: '形', furigana: 'かたち', meaning: 'bentuk' },
    { kanji: '紙', furigana: 'かみ', meaning: 'kertas' },
    { kanji: '絵', furigana: 'え', meaning: 'gambar' },
    { kanji: '名前', furigana: 'なまえ', meaning: 'nama' },
    { kanji: '英語', furigana: 'えいご', meaning: 'bahasa Inggris' },
    { kanji: '病気', furigana: 'びょうき', meaning: 'sakit' },
    { kanji: '簡単な', furigana: 'かんたんな', meaning: 'mudah' },
    { kanji: '全部', furigana: 'ぜんぶ', meaning: 'semuanya' },
    { kanji: '半分', furigana: 'はんぶん', meaning: 'setengah' },
    { kanji: '最近', furigana: 'さいきん', meaning: 'akhir2 ini' },
    { kanji: '大切', furigana: 'たいせつ', meaning: 'penting' },
    { kanji: '安全', furigana: 'あんぜん', meaning: 'aman' },
    { kanji: '地図', furigana: 'ちず', meaning: 'peta' }
];

const KANJI_PER_WEEK = 20;

// Menyajikan file statis dari direktori 'public'
app.use(express.static(path.join(__dirname, 'public')));

// API untuk mendapatkan data kanji per minggu
app.get('/api/kanji/week/:weekNumber', (req, res) => {
    const week = parseInt(req.params.weekNumber, 10);
    const startIndex = (week - 1) * KANJI_PER_WEEK;
    const endIndex = startIndex + KANJI_PER_WEEK;
    
    const weeklyKanji = allKanji.slice(startIndex, endIndex);

    if (weeklyKanji.length === 0) {
        return res.status(404).json({ message: 'Data untuk minggu ini tidak ditemukan.' });
    }
    
    res.json({
        totalWeeks: Math.ceil(allKanji.length / KANJI_PER_WEEK),
        totalKanji: allKanji.length,
        kanjiData: weeklyKanji
    });
});

// Helper function to get random items from an array
function getRandomItems(arr, n, exclude) {
    const result = new Set();
    const filteredArr = arr.filter(item => item !== exclude);
    while(result.size < n && result.size < filteredArr.length) {
        const randomIndex = Math.floor(Math.random() * filteredArr.length);
        result.add(filteredArr[randomIndex]);
    }
    return Array.from(result);
}

// API untuk membuat kuis dengan variasi soal
app.get('/api/quiz/week/:weekNumber', (req, res) => {
    const week = parseInt(req.params.weekNumber, 10);
    const startIndex = (week - 1) * KANJI_PER_WEEK;
    const endIndex = startIndex + KANJI_PER_WEEK;

    const weeklyKanji = allKanji.slice(startIndex, endIndex);
    if (weeklyKanji.length === 0) {
        return res.status(404).json({ message: 'Data untuk minggu ini tidak ditemukan.' });
    }

    const quizData = weeklyKanji.map(correctKanji => {
        const questionType = Math.floor(Math.random() * 2); // 0: arti, 1: furigana
        let question, options, answer;

        if (questionType === 0) { // Menanyakan Arti Kanji
            const allMeanings = allKanji.map(k => k.meaning);
            const wrongAnswers = getRandomItems(allMeanings, 3, correctKanji.meaning);
            options = [...wrongAnswers, correctKanji.meaning].sort(() => Math.random() - 0.5);
            question = {
                type: 'arti',
                prompt: 'Apa arti dari Kanji ini?',
                subject: correctKanji.kanji,
                answer: correctKanji.meaning,
                options
            };
        } else { // Menanyakan Cara Baca (Furigana)
            const allFurigana = allKanji.map(k => k.furigana);
            const wrongAnswers = getRandomItems(allFurigana, 3, correctKanji.furigana);
            options = [...wrongAnswers, correctKanji.furigana].sort(() => Math.random() - 0.5);
            question = {
                type: 'furigana',
                prompt: 'Bagaimana cara membaca Kanji ini?',
                subject: correctKanji.kanji,
                answer: correctKanji.furigana,
                options
            };
        }
        return question;
    });

    res.json(quizData.sort(() => Math.random() - 0.5)); // Acak urutan soal
});


// Routes untuk menyajikan halaman HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/study-mode', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'study-mode.html'));
});
app.get('/history', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'history.html'));
});

// Rute baru untuk halaman kuis
app.get('/quiz', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'quiz.html'));
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});