import React from 'react';
import {
    AbsoluteFill,
    interpolate,
    useCurrentFrame,
    useVideoConfig,
    spring,
} from 'remotion';
import { LyricLine } from './lrcParser';

interface LyricsOverlayProps {
    lyrics: LyricLine[];
}

/**
 * シンプルで見やすい歌詞表示コンポーネント
 */
export const LyricsOverlay: React.FC<LyricsOverlayProps> = ({ lyrics }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const currentTimeSeconds = frame / fps;

    // 現在表示すべき歌詞を見つける
    const currentLyric = lyrics.find(
        (lyric) =>
            currentTimeSeconds >= lyric.time &&
            currentTimeSeconds < (lyric.endTime || lyric.time + 5)
    );

    if (!currentLyric) {
        return null;
    }

    // この歌詞が始まってからの経過時間
    const lyricProgress = currentTimeSeconds - currentLyric.time;
    const lyricDuration = (currentLyric.endTime || currentLyric.time + 5) - currentLyric.time;
    const lyricFrame = lyricProgress * fps;

    // フェードイン・アウト
    const fadeIn = interpolate(
        lyricProgress,
        [0, 0.3],
        [0, 1],
        { extrapolateRight: 'clamp' }
    );
    const fadeOut = interpolate(
        lyricProgress,
        [lyricDuration - 0.4, lyricDuration],
        [1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    const opacity = Math.min(fadeIn, fadeOut);

    // スケールアニメーション
    const scaleSpring = spring({
        frame: lyricFrame,
        fps,
        config: {
            damping: 15,
            stiffness: 150,
            mass: 0.8,
        },
    });
    const scaleValue = interpolate(scaleSpring, [0, 1], [0.5, 1]);

    // テキストの長さに応じてフォントサイズを調整
    const textLength = currentLyric.text.length;
    const baseFontSize = textLength > 25 ? 48 : textLength > 18 ? 56 : 64;

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 100,
            }}
        >
            <div
                style={{
                    opacity,
                    transform: `scale(${scaleValue})`,
                    textAlign: 'center',
                    maxWidth: '85%',
                }}
            >
                <div
                    style={{
                        fontSize: baseFontSize,
                        fontWeight: 900,
                        fontFamily: '"Noto Sans JP", "Hiragino Kaku Gothic Pro", sans-serif',
                        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFE4E4 50%, #FF9999 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.8), 0 4px 8px rgba(0, 0, 0, 0.6)',
                        letterSpacing: '0.05em',
                    }}
                >
                    {currentLyric.text}
                </div>
            </div>
        </AbsoluteFill>
    );
};
