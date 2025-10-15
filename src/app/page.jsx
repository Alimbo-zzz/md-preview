import Render from './index';

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { routes, directories, getMdData, transformDirPath, transformFilePath } from '@/scripts';
import appJSON from '&/data/app.json';

import { remark } from 'remark';
import html from 'remark-html';
import wikiLinkPlugin from 'remark-wiki-link';
import Link from 'next/link';




export default async (props) => {
  const dirs = getMdData().filter(el => el.type === 'directory')
  console.log(dirs);
  // return (<></>)
  const mdPath = path.join(process.cwd(), 'public/md', 'index.md');
  if (!fs.existsSync(mdPath)) {
    return (<>
      {appJSON?.mainFolderName && <div className="filename">{appJSON?.mainFolderName}</div>}
      <div className='page-link-grid'>
        {dirs.map((el, i) => <Link href={'/' + el.name} className='page-link' key={i}>{el.name}</Link>)}
      </div>
    </>)
  }

  const indexFile = fs.readFileSync(mdPath, 'utf8');


  const { data, content } = matter(indexFile);


  const remark_result = await remark()
    .use(wikiLinkPlugin, {
      hrefTemplate: (permalink) => `/notes/${permalink}`,
      pageResolver: (name) => [name],
    })
    .use(html, { allowDangerousHtml: true })
    .process(content);

  const __html = remark_result.value.replace(/!\[\[([^\]]+)\]\]/g, (_, filename) =>
    `<img src="/assets/${filename}" alt="${filename}" />`
  )


  return (<> <Render {...({ data, __html })} /> </>);
}

