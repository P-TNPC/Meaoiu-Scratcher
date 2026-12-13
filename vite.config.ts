import type { UserConfig } from 'vite';
import preact from '@preact/preset-vite';

// https://vite.dev/config/
export default {
	plugins: [preact()],
	server: { host: '0.0.0.0' },
	base: './',
	build: {
		rolldownOptions: {
			output: {
				codeSplitting: {
					groups: [
						{
							name: 'codemirror',
							test: /node_modules\/(@codemirror)/,
						},
						{
							name: 'vendor',
							test: /node_modules/,
						},
					],
				},
			},
		},
	},
} satisfies UserConfig;
