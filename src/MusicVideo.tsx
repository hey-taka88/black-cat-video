import React from 'react';
import {
    AbsoluteFill,
    Video,
    staticFile,
} from 'remotion';
import { LyricsOverlay } from './LyricsOverlay';
import { lyricsData } from './lyricsData';

/**
 * メインのミュージックビデオコンポーネント
 * 背景動画 + 歌詞オーバーレイ
 */
export const MusicVideo: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: '#000' }}>
            {/* 背景動画 */}
            <Video
                src={staticFile('地図を燃やす黒猫.mp4')}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                }}
            />

            {/* 歌詞オーバーレイ */}
            <LyricsOverlay lyrics={lyricsData} />

            {/* ビネット効果（オプション） */}
            <AbsoluteFill
                style={{
                    background: `radial-gradient(
            ellipse at center,
            transparent 50%,
            rgba(0, 0, 0, 0.3) 100%
          )`,
                    pointerEvents: 'none',
                }}
            />
        </AbsoluteFill>
    );
};
