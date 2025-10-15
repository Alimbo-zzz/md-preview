import Render from '../index';
import { notFound } from 'next/navigation';
import { routes, directories, getMdData, transformDirPath, transformFilePath } from '@/scripts';
import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import wikiLinkPlugin from 'remark-wiki-link';
import Link from 'next/link';

const isEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export const generateStaticParams = async () => routes.map(el => ({ slug: el }));

export default async ({ params }) => {
	const { slug } = await params;
	if (!slug || slug[0] === 'favicon.ico') notFound();

	const slugArray = (Array.isArray(slug) ? slug : [slug]).map((segment) => decodeURIComponent(segment))
	const findDir = directories.find(el => isEqual(el, slugArray));
	const filename = [...slugArray].pop();


	if (findDir) {
		const arrMdData = getMdData(findDir).map(el => transformFilePath(el.path));

		return (<>
			{filename && <div className="filename">{filename}</div>}
			<div className='page-link-grid'>
				{arrMdData.map((el, i) => <Link href={'/' + el.join('/')} className='page-link' key={i}>{el.pop()}</Link>)}
			</div>
		</>)
	}


	// Собираем путь к файлу
	const filePath = path.join(process.cwd(), 'public/md', ...slugArray) + '.md';
	// Проверяем существует ли файл
	if (!fs.existsSync(filePath)) notFound();
	const { data, content } = matter(fs.readFileSync(filePath), 'utf8');

	const remark_result = await remark()
		.use(wikiLinkPlugin, {
			hrefTemplate: (permalink) => permalink,
			pageResolver: (name) => {
				let result = [name];
				let pathArr = name.split('/');
				if (pathArr.length === 1) return [routes.find(el => [...el].pop() == name).join('/')]
				return result
			},
		})
		.use(html, { allowDangerousHtml: true })
		.process(content);

	const __html = remark_result.value.replace(/!\[\[([^\]]+)\]\]/g, (_, filename) =>
		`<img src="/assets/${filename}" alt="${filename}" />`
	)


	return (<>
		<Render {...({ __html, data, filename })} />
	</>);
}