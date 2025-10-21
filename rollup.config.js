import resolve from '@rollup/plugin-node-resolve';
import babel from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';

export default [
  // UMD build for browsers
  {
    input: 'src/ghostencoder.js',
    output: {
      file: 'dist/ghostencoder.js',
      format: 'umd',
      name: 'GhostEncoder',
      sourcemap: true,
      exports: 'named'
    },
    plugins: [
      resolve(),
      babel({
        babelHelpers: 'bundled',
        presets: ['@babel/preset-env']
      })
    ]
  },
  // Minified UMD build
  {
    input: 'src/ghostencoder.js',
    output: {
      file: 'dist/ghostencoder.min.js',
      format: 'umd',
      name: 'GhostEncoder',
      sourcemap: true
    },
    plugins: [
      resolve(),
      babel({
        babelHelpers: 'bundled',
        presets: ['@babel/preset-env']
      }),
      terser()
    ]
  },
  // ES module build
  {
    input: 'src/ghostencoder.js',
    output: {
      file: 'dist/ghostencoder.esm.js',
      format: 'es',
      sourcemap: true
    },
    plugins: [
      resolve()
    ]
  },
  // CommonJS build for Node.js
  {
    input: 'src/ghostencoder.js',
    output: {
      file: 'dist/ghostencoder.cjs.js',
      format: 'cjs',
      sourcemap: true
    },
    plugins: [
      resolve(),
      babel({
        babelHelpers: 'bundled',
        presets: ['@babel/preset-env']
      })
    ]
  }
];
