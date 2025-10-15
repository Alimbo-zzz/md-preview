
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import dirTree from "directory-tree";

const dirOps = {
	exclude: new RegExp(['index.md'].join('|')),
	extensions: new RegExp('.md'),
	attributes: ['type', 'extension'],
	normalizePath: true,
}


export const transformFilePath = (filePath) => filePath.split('md/').pop().split('.md').shift().split('/');
export const transformDirPath = (dirPath) => dirPath.split('md/').pop().split('/');
export const getMdData = (pathArr = []) => dirTree(path.join(process.cwd(), 'public/md', ...pathArr), dirOps).children;


const md_data = dirTree(path.join(process.cwd(), 'public/md'), dirOps).children;
const routes = [];
const directories = [];

export const eachDeepArr = (arr = [], cb = () => { }) => {
	arr.forEach(el => {
		cb(el);
		if (el?.children?.length) eachDeepArr(el.children, cb);
	});
}


eachDeepArr(md_data, (el) => {
	if (el.type === 'file') routes.push(transformFilePath(el.path));
	if (el.type === 'directory') directories.push(transformDirPath(el.path));
})

export { routes, directories, }