declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';

  const content: React.FC<SvgProps>;

  export default content;
}

type FontType =
  'heading' | 'title' | 'bodyR' | 'bodyM' | 'bodySB' | 'captionR' | 'captionM' | 'span';
