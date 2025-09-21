const doms = {
  audio: document.querySelector('audio'),
  ul1: document.querySelector('.lyric-list1'),
  ul2: document.querySelector('.lyric-list2'),
  container: document.querySelector('.lyric-container')
}

/**
 * 解析歌词
 * @param {*} lyric 歌词字符串
 * @returns 歌词列表
 */
function parseLyric(lyric) {
  const lines = lyric.split('\n')
  const lyricList = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const parts = line.split(']')
    if (parts.length === 2) {
      const timearr = parts[0].substring(1).split(':')
      const time = (+timearr[0]) * 60 + (+timearr[1])
      const text = parts[1]
      lyricList.push({
        time,
        text
      })
    }
  }
  return lyricList
}
const lyricList = parseLyric(lyric)


/**
 * 查找对应歌词索引
 * @param {*} lyricList 歌词列表
 * @param {*} time 时间
 * @returns 索引
 */
function findIndex() {
  const currentTime = doms.audio.currentTime
  for (let i = 0; i < lyricList.length; i++) {
    if (currentTime < lyricList[i].time) {
      return i - 1
    }
  }
  return lyricList.length - 1
}

/**
 * 生成歌词
 */
function createLyric() {
  //文档片段
  let frag = document.createDocumentFragment()
  for (let i = 0; i < lyricList.length; i++) {
    const li = document.createElement('li')
    li.textContent = lyricList[i].text
    frag.appendChild(li)
  }
  doms.ul1.appendChild(frag)
  for (let i = 0; i < doms.ul1.children.length; i++) {
    doms.ul2.appendChild(doms.ul1.children[i].cloneNode(true))
  }

}
createLyric()

// 计算容器高度
let containerHeight = doms.container.clientHeight
const liHeight = doms.ul1.children[0].clientHeight
// 歌词一最大偏移量
let maxOffset = doms.ul1.clientHeight - containerHeight
/**
 * 歌词滚动和高亮
 */
function setOffset() {
  const index = findIndex()
  let offset = liHeight * index + liHeight / 2 - containerHeight / 2
  // 边界处理
  if (offset < 0) {
    doms.ul2.style.transform = `translateY(${-offset}px)`
    offset = 0
  } else if (offset > maxOffset) {
    doms.ul2.style.transform = `translateY(-${offset}px)`
    offset = maxOffset
  } else {
    doms.ul2.style.transform = `translateY(-${offset}px)`
  }
  doms.ul1.style.transform = `translateY(-${offset}px)`
  // 高亮
  const activeli1 = doms.ul1.querySelector('.active')
  const activeli2 = doms.ul2.querySelector('.active')
  if (activeli1) {
    activeli1.classList.remove('active')
  }
  if (activeli2) {
    activeli2.classList.remove('active')
  }
  const li1 = doms.ul1.children[index]
  const li2 = doms.ul2.children[index]


  if (li1) {
    li1.classList.add('active')
  }
  if (li2) {
    li2.classList.add('active')
  }
}
doms.audio.addEventListener('timeupdate', setOffset)