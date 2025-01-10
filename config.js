module.exports = {
	host: 'localhost', // 数据库地址
	port: 3306, // 数据库端口
	user: '', // 数据库用户名
	password: '', // 数据库密码
	database: '', // 数据库名
	webPort: '3000', // 项目端口号 (一定要修改)
	secretKey: 'xf_u05bsjq610k9768', // 加密字符串 (一定要修改，而且必须是英文或者数字)
	cookieName: 'xf_token', // cookie名称
	charset: 'utf8mb4', // 设置字符集
	isTheDB: true, // 是否连接数据库
	isTest: false // 是否为演示站
}