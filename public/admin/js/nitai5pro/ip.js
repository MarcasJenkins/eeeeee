// 扩展 day.js 的插件
dayjs.extend(dayjs_plugin_utc)
dayjs.extend(dayjs_plugin_timezone)

const apiPath = '/api/ip/'

let page = 1
let totalPage = 1 // 初始总页数
const pageSize = 10

const $todayIP = $('#todayIP')
const $paginationDom = $('#paginationDom')

// 获取 IP 数据
async function getIp(str, page = 1) {
	if (!str) {
		$todayIP.html('参数不得为空')
		return
	}
	try {
		const response = await $.ajax({
			url: `${apiPath}get?isTady=${str}&page=${page}&pageSize=${pageSize}`,
			method: 'GET',
			dataType: 'json'
		})
		const { code, msg } = response
		if (code !== 200) {
			showNotify(msg, 'danger', 5000, 'mdi mdi-alert', 'top', 'right')
			return
		}
		const { data: { data, total } } = response

		let tr = ''
		data.forEach(item => {
			const chinaTime = dayjs(item.accessTime).tz('Asia/Shanghai')
			const formattedTime = chinaTime.format('YYYY年MM月DD日 HH:mm:ss')
			tr += `
				<tr class="text-center align-middle">
					<td>${item.id}</td>
					<td>${item.ip}</td>
					<td>${item.ua}</td>
					<td>${formattedTime}</td>
					<td>
						<div class="btn-group btn-group-sm">
							<a class="btn btn-default" href="JavaScript:;" data-bs-toggle="tooltip" title="移除" onclick="del('${str}', ${item.id})"><i class="mdi mdi-window-close"></i></a>
						</div>
					</td>
				</tr>
			`
		})
		$todayIP.html(tr)
		totalPage = total && total > 0 ? Math.ceil(total / pageSize) : 1

		// 更新分页按钮
		renderPagination(str, page, totalPage) // 这里应该使用 currentPage
	} catch (error) {
		showNotify('服务器有误', 'danger', 5000, 'mdi mdi-alert', 'top', 'right')
		console.error('服务器有误: ', error)
		$todayIP.html('服务器有误, 请检查控制台查看原因')
	}
}

// 渲染分页按钮
function renderPagination(str, currentPage, totalPage) {
	let pageHtml = ''
	$paginationDom.html('加载中...')

	// 上一页
	pageHtml += `<li class="page-item ${currentPage === 1 || totalPage === 0 ? 'disabled' : ''}">
		<a class="page-link" href="javascript:void(0);" onclick="selectPageNumber('${str}', ${currentPage - 1})">上一页</a>
	</li>`

	// 如果总页数大于 10，则只显示上一页和下一页
	if (totalPage > 10) {
		pageHtml += `<li class="page-item ${currentPage === totalPage || totalPage === 0 ? 'disabled' : ''}">
			<a class="page-link" href="javascript:void(0);" onclick="selectPageNumber('${str}', ${currentPage + 1})">下一页</a>
		</li>`
	} else {
		// 页码按钮
		for (let i = 1; i <= totalPage; i++) {
			pageHtml += `<li class="page-item ${currentPage === i ? 'active' : ''}">
				<a class="page-link" href="javascript:void(0);" onclick="selectPageNumber('${str}', ${i})">${i}</a>
			</li>`
		}

		// 下一页
		pageHtml += `<li class="page-item ${currentPage === totalPage || totalPage === 0 ? 'disabled' : ''}">
			<a class="page-link" href="javascript:void(0);" onclick="selectPageNumber('${str}', ${currentPage + 1})">下一页</a>
		</li>`
	}

	$paginationDom.html(pageHtml)
}

// 选择页数
function selectPageNumber(str, num) {
	if (num < 1 || num > totalPage || totalPage === 0) {
		return
	}
	page = num
	getIp(str, page)
}

// 删除
async function del(str, id) {
	if (!id) {
		showNotify('参数不得为空', 'warning', 5000, 'mdi mdi-alert', 'top', 'right')
		return
	}
	try {
		const response = await $.ajax({
			url: `${apiPath}del?id=${id}`,
			method: 'GET',
			dataType: 'json'
		})
		const { code, msg } = response
		
		if (code !== 200) {
			showNotify(msg, 'info', 5000, 'mdi mdi-alert', 'top', 'right')
			return 
		}

		showNotify(msg, 'success', 5000, 'mdi mdi-alert', 'top', 'right')
		getIp(str, page)
	} catch (error) {
		showNotify('服务器有误', 'danger', 5000, 'mdi mdi-alert', 'top', 'right')
		console.log('服务器有误: ', error)
	}
}

$(document).ready(function (e) {
	getIp('today')
})