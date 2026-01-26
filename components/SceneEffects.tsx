// @ts-nocheck
'use client';

import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

interface SceneEffectsProps {
    isMobile?: boolean;
}

export function SceneEffects({ isMobile }: SceneEffectsProps) {
    return (
        <EffectComposer disableNormalPass multisampling={isMobile ? 0 : 4}>
            <Bloom
                luminanceThreshold={1}
                mipmapBlur
                intensity={0.5}
                radius={isMobile ? 0.2 : 0.4} // Smaller radius on mobile for perf
            />
            {/* Disable noise on mobile as it's a per-pixel fragment effect that can be heavy */}
            {!isMobile && <Noise opacity={0.025} />}
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
    );
}
