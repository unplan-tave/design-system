import { SvgXml } from 'react-native-svg';
import { figmaBrandAssets, figmaIcons } from '../../assets/figma';

export type IconName = keyof typeof figmaIcons;
export type BrandAssetName = keyof typeof figmaBrandAssets;

export type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  accessibilityLabel?: string;
};

export function Icon({ name, size, color, accessibilityLabel }: IconProps) {
  const asset = figmaIcons[name];
  const xml = color
    ? asset.svg.replace(/\b(fill|stroke)="(#[\da-fA-F]{3,8}|rgb\([^"]+\))"/g, (_, attribute: string) => `${attribute}="${color}"`)
    : asset.svg;
  return <SvgXml xml={xml} width={size ?? asset.width} height={size ?? asset.height}
    accessible={Boolean(accessibilityLabel)} accessibilityLabel={accessibilityLabel} />;
}

export function BrandAsset({ name, width, height, accessibilityLabel }: {
  name: BrandAssetName;
  width?: number;
  height?: number;
  accessibilityLabel?: string;
}) {
  const asset = figmaBrandAssets[name];
  return <SvgXml xml={asset.svg} width={width ?? asset.width} height={height ?? asset.height}
    accessible={Boolean(accessibilityLabel)} accessibilityLabel={accessibilityLabel} />;
}


export { figmaIcons, figmaBrandAssets } from '../../assets/figma';
