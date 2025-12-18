import { LyricLine } from './lrcParser';

/**
 * 「地図を燃やす黒猫」の歌詞データ
 * LRCファイル（地図を燃やす黒猫.lrc）から更新
 * 読み仮名（）を削除済み
 */
export const lyricsData: LyricLine[] = [
    { time: 36.90, text: '冷めたコーヒー　湯気の消えた実験室', endTime: 45.31 },
    { time: 45.31, text: '椅子に深く沈み　世界を語るその喪失', endTime: 54.81 },
    { time: 54.81, text: '吾輩は黒猫　ただ瞳光らす傍観者', endTime: 63.71 },
    { time: 63.71, text: 'お前の「正解」は　カビの生えた感謝', endTime: 73.21 },
    { time: 73.21, text: '殻に篭るカタツムリ　濡れた道さえ恐れてる', endTime: 76.51 },
    { time: 76.51, text: '毛繕いする猫のように　自意識ばかり整えて', endTime: 80.01 },
    { time: 80.01, text: '指先でなぞる地図　それはただの空論　救い待つのは愚問　クーロン城から鳴る福音', endTime: 109.90 },
    { time: 109.90, text: '現実は壊れたおもちゃ　動かないならゴミと同じ', endTime: 114.21 },
    { time: 114.21, text: '見上げる青空　綺麗すぎて吐き気がする味', endTime: 122.01 },
    { time: 122.01, text: 'お前が守るその「価値」　実は重い足枷', endTime: 137.40 },
    { time: 137.40, text: '歩き出さないなら　それはただの腐り', endTime: 144.00 },
    { time: 144.00, text: '無謀な脱帽　現実に落城', endTime: 148.40 },
    { time: 148.40, text: '動かぬ悪用　未来への薄情', endTime: 153.50 },
    { time: 153.50, text: '燃やせその地図を　灰になるまで', endTime: 159.90 },
    { time: 159.90, text: '理想の死骸を　今ここで跨げ', endTime: 183.40 },
    { time: 183.40, text: '「いつか」という言葉で　自分を麻酔にかけて', endTime: 188.21 },
    { time: 188.21, text: '綺麗なビジョンの中で　静かに窒息していくのか？', endTime: 194.00 },
    { time: 194.00, text: '...さあ、実験を始めようか。', endTime: 203.61 },
    { time: 203.61, text: '無謀な脱帽　現実に落城', endTime: 208.00 },
    { time: 208.00, text: '動かぬ悪用　未来への薄情', endTime: 213.21 },
    { time: 213.21, text: '痛みこそがゴスペル　傷跡こそが地図', endTime: 219.81 },
    { time: 219.81, text: '一歩踏み外せ　そこが世界の始まり', endTime: 231.00 },
    { time: 231.00, text: '地図を捨てろ。', endTime: 234.00 },
    { time: 234.00, text: '泥を蹴ろ。', endTime: 246.61 },
    { time: 246.61, text: '...Meow.', endTime: 260.00 },
];

// 動画の総時間（秒）- 約4分20秒
export const VIDEO_DURATION_SECONDS = 260;

// FPS設定
export const FPS = 30;

// 動画の総フレーム数
export const TOTAL_FRAMES = VIDEO_DURATION_SECONDS * FPS;
