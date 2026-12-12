import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Allow plain <img> when unoptimized placeholder/avatar is used conditionally
      '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
