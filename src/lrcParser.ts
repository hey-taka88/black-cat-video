/**
 * LRCファイルパーサー
 * タイムスタンプと歌詞テキストを抽出する
 */

export interface LyricLine {
    time: number; // 秒単位
    text: string;
    endTime?: number; // 次の歌詞までの時間（秒）
}

/**
 * LRC形式の文字列をパースしてLyricLineの配列を返す
 * @param lrcContent LRCファイルの内容
 * @returns パースされた歌詞行の配列
 */
export function parseLRC(lrcContent: string): LyricLine[] {
    const lines = lrcContent.split('\n');
    const lyrics: LyricLine[] = [];

    // [mm:ss.xx] 形式のタイムスタンプをマッチ
    const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2})\]\s*(.*)/;

    for (const line of lines) {
        const match = line.match(timeRegex);
        if (match) {
            const minutes = parseInt(match[1], 10);
            const seconds = parseInt(match[2], 10);
            const centiseconds = parseInt(match[3], 10);
            const text = match[4].trim();

            if (text) {
                const time = minutes * 60 + seconds + centiseconds / 100;
                lyrics.push({ time, text });
            }
        }
    }

    // 各歌詞の終了時間を計算（次の歌詞の開始時間）
    for (let i = 0; i < lyrics.length; i++) {
        if (i < lyrics.length - 1) {
            lyrics[i].endTime = lyrics[i + 1].time;
        } else {
            // 最後の歌詞は3秒後に終了
            lyrics[i].endTime = lyrics[i].time + 3;
        }
    }

    return lyrics;
}

/**
 * 秒をフレーム数に変換
 * @param seconds 秒
 * @param fps フレームレート
 * @returns フレーム数
 */
export function secondsToFrames(seconds: number, fps: number): number {
    return Math.floor(seconds * fps);
}
