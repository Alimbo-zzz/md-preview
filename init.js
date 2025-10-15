const fs = require('fs');
const path = require('path');
const data = require('./data.json');
const dirTree = require('directory-tree');

const { root } = data;

const copyFolderSync = (from, to) => {
	fs.mkdirSync(to, { recursive: true });
	for (const item of fs.readdirSync(from)) {
		const fromPath = path.join(from, item);
		const toPath = path.join(to, item);

		if (fs.statSync(fromPath).isDirectory()) {
			copyFolderSync(fromPath, toPath);
		} else {
			fs.copyFileSync(fromPath, toPath);
		}
	}
}

const copyFileSync = (from, to) => {
	const toDir = path.dirname(to);
	fs.mkdirSync(toDir, { recursive: true });
	fs.copyFileSync(from, to);
};

const clearFolderSync = (folderPath) => {
	if (!fs.existsSync(folderPath)) return;

	for (const item of fs.readdirSync(folderPath)) {
		const itemPath = path.join(folderPath, item);
		const stats = fs.statSync(itemPath);

		if (stats.isDirectory()) {
			clearFolderSync(itemPath);
			fs.rmdirSync(itemPath);
		} else {
			fs.unlinkSync(itemPath);
		}
	}
};

function createJsonFileSync(folderPath, fileName, data, pretty = true) {
	// Добавляем .json если нужно
	const fullFileName = fileName.endsWith('.json') ? fileName : `${fileName}.json`;

	// Собираем полный путь
	const fullPath = path.join(folderPath, fullFileName);

	// Преобразуем данные в JSON
	const jsonString = pretty
		? JSON.stringify(data, null, 2)
		: JSON.stringify(data);

	// Создаем папку если её нет (рекурсивно)
	if (!fs.existsSync(folderPath)) {
		fs.mkdirSync(folderPath, { recursive: true });
	}

	// Записываем файл
	fs.writeFileSync(fullPath, jsonString, 'utf8');

	return fullPath; // Возвращаем путь к созданному файлу
}


try {
	clearFolderSync(path.join(process.cwd(), 'public'));
	const appPath = path.join(root, '/.obsidian', 'app.json');
	const { attachmentFolderPath } = JSON.parse(fs.readFileSync(appPath, 'utf8'));

	const dirOps = {
		exclude: new RegExp([...data.excludes, attachmentFolderPath].join('|')),
		extensions: new RegExp('.md'),
		attributes: ['type', 'extension'],
		normalizePath: true,
	}

	const md_data = dirTree(root, dirOps);
	md_data.children.forEach((el, i) => {
		// console.log(el, `----------- ${i} -----------`)
		if (el.type == 'directory') copyFolderSync(el.path, path.join(process.cwd(), `public/md/${el.name}`));
		if (el.type == 'file') copyFileSync(el.path, path.join(process.cwd(), 'public/md', el.name));
	})

	const assetsSourceDir = path.join(root, attachmentFolderPath);
	const assetsDestDir = path.join(process.cwd(), 'public/assets');

	copyFolderSync(assetsSourceDir, assetsDestDir);
	// copyFileSync(path.join(root, '/.obsidian', 'app.json'), path.join(process.cwd(), 'public/data/app.json'))
	const rawData = fs.readFileSync(path.join(root, '/.obsidian', 'app.json'))
	const appJSON = JSON.parse(rawData)
	appJSON.mainFolderName = root.replace(/\\/g, "/").split('/').pop()

	createJsonFileSync(
		path.join(process.cwd(), 'public/data'),
		"app",
		appJSON,
		true // красивое форматирование
	);

	console.log('copy assets to public --success')
} catch (error) {
	console.log('copy assets to public --error', ' --- ', error)
}

