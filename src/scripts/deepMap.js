export function deepMap(data, callback) {
	if (Array.isArray(data)) {
		return data.map(item => deepMap(item, callback));
	} else if (typeof data === 'object' && data !== null) {
		const mapped = callback(data); // обработать объект

		// Рекурсивно обрабатываем свойства, если в них есть вложенность
		const result = { ...mapped };
		for (const key in mapped) {
			result[key] = deepMap(mapped[key], callback);
		}
		return result;
	} else {
		return data; // если не объект и не массив — возвращаем как есть
	}
}