const english = document.documentElement.lang === 'en';
const playerText = english ? {
  bufferedClick: 'Buffering complete. Click play.',
  clickPlay: 'Press play to watch.',
  playBuffered: 'Play buffered video',
  buffer: 'Buffer before playing',
  cancelled: 'Buffering cancelled. Press play to continue.',
  cancel: 'Cancel buffering',
  buffering: percent => `Buffering ${percent}%`,
  buffered: 'Buffering complete.',
  retry: 'Retry buffering',
  interrupted: 'Buffering was interrupted. Retry or press play to continue.',
  hd: 'Open HD video',
  fourK: 'Open 4K video',
  position: (index, total) => `Short ${index} of ${total}`,
  hook: 'Switch to the 0:48 hook cut',
  custom: 'Switch to the 2:09 full custom edit',
  endedNext: 'Video finished. You can play the next sample.',
  ended: 'Video finished.',
  copiedButton: 'Copied',
  copyFallback: 'Select and copy: '
} : {
  bufferedClick: '缓冲完成，点击播放。',
  clickPlay: '点击画面上的播放按钮开始观看。',
  playBuffered: '播放已缓冲视频',
  buffer: '先缓冲再播放',
  cancelled: '已取消缓冲，可点击画面播放。',
  cancel: '取消缓冲',
  buffering: percent => `正在缓冲 ${percent}%`,
  buffered: '缓冲完成。',
  retry: '重试缓冲',
  interrupted: '缓冲中断，可重试或点击画面直接播放。',
  hd: '单独打开高清版 ↗',
  fourK: '单独打开 4K 版 ↗',
  position: (index, total) => `短视频 ${index} / ${total}`,
  hook: '切换到 0:48 钩子精剪版 ↗',
  custom: '切换到 2:09 完整自制版 ↗',
  endedNext: '本条已播放完，可选择下一条作品。',
  ended: '本条已播放完。',
  copiedButton: '已复制',
  copyFallback: '请长按或选择复制：'
};
const works = {
  'mask-stick': {title:'棒状面膜 · 省事直涂',category:'美妆带货 / 素材剪辑练习',src:'assets/mask-stick.mp4',poster:'assets/mask-turn.jpg',portrait:true,note:'前 2 秒痛点大字钩子切入，高对比「一转」「一涂」动效跟上手势，结尾收束产品卖点与行动提示。'},
  'ai-stock': {
    title: 'AI 真的能选股吗？', category: '财经口播 · 剪辑练习',
    src: 'assets/2026-12-15/ai-stock.mp4', poster: 'assets/2026-12-15/ai-stock-poster.jpg', portrait: true,
    note: '用动态图表拆解假信号，再用一张提问卡演示如何让 AI 回测十年数据。'
  },
  'olay-hook': {title:'OLAY · 母女护肤口播 · 钩子精剪版',category:'美妆口播 · 钩子精剪练习',src:'assets/olay-hook.mp4',poster:'assets/olay-hook-poster.jpg',portrait:true,note:'前 3 秒三联分屏直接进 7 天实测，串联胶原蛋白图解、提拉动效与产品收尾。'},
  'jacket-tricolor': {
    title: '肌理翻领外套', category: '服装展示 · 三色快剪练习',
    src: 'assets/2026-12-15/jacket-tricolor.mp4', poster: 'assets/2026-12-15/jacket-tricolor-poster.jpg', portrait: true,
    note: '三个领口特写随节拍切换，接上纽扣和织纹细节，最后三色同屏。'
  },
  'walk-together': {
    title: '一起走', category: '夜景运动鞋 · 叙事剪辑练习',
    src: 'assets/2026-12-15/walk-together.mp4', fourK: 'assets/2026-12-15/walk-together-4k.mp4',
    poster: 'assets/2026-12-15/walk-together-poster.jpg', portrait: true,
    note: '在鞋带系紧和脚步落地时加上拟音，用分屏揭示两人穿着同款鞋。'
  },
  olay: {title:'OLAY · 母女护肤口播 · 完整自制版',category:'自制包装练习 · 非品牌委托',src:'assets/olay-web.mp4',poster:'assets/olay-poster.jpg',portrait:true,note:'同一组素材的 2 分 9 秒完整自制包装版，声音沿用参考片混音。'},
  london: {
    title: '伦敦川流', category: '城市影像 / 个人创作',
    src: 'assets/london-flow.mp4', poster: 'assets/london-flow-poster.jpg', portrait: false,
    note: '17 秒的伦敦街景，开头和结尾回到同一个过街信号。'
  },
  rat: {
    title: 'RAT', category: '英国剧情短片 / 美术助理',
    src: 'assets/rat-film.mp4', poster: 'assets/rat-film-poster.jpg', portrait: false,
    note: '片尾 10:48 的剧组署名为 Art Assistant · Lutao Bian。'
  },
  gap: {title:'罅隙 G A P · 剪辑分析节选',category:'团队短片 / 英文分析节选',src:'assets/gap-analysis.mp4',poster:'assets/gap-poster.jpg',portrait:false,note:'我负责编导、剪辑、调色与声音后期。节选拆解动作衔接与人物反应镜头。'}
};
const englishWorks = {
  'mask-stick': {
    title: 'Face Mask Stick: Twist & Apply',
    category: 'Skincare product demo · Practice edit',
    note: 'Opens with a 2-second hook straight into face application, tracks the twist and apply gestures with high-contrast callouts, and finishes with a product CTA.'
  },
  'ai-stock': {
    title: 'Can AI Really Pick Stocks?',
    category: 'Finance explainer · Practice edit',
    note: 'Animated charts illustrate a false signal. A prompt card then shows how to ask AI to test a strategy against ten years of data.'
  },
  'olay-hook': {
    title: 'OLAY Mother & Daughter Skincare: Hook Cut',
    category: 'Skincare ad · Hook practice edit',
    note: 'Opens on a 3-panel 7-day test hook, then flows through the collagen infographic, upward-lift graphics and a clean product close.'
  },
  'jacket-tricolor': {
    title: 'Textured Collared Jacket',
    category: 'Fashion · Independent practice edit',
    note: 'Three collar close-ups cut to the beat, followed by the button and fabric details and a three-way split screen.'
  },
  'walk-together': {
    title: 'Walk Together',
    category: 'Trainers at night · Practice edit',
    note: 'I added sound effects as the knot tightens and the shoes hit the ground, then used a split screen to reveal the matching trainers.'
  },
  olay: {
    title: 'OLAY Mother & Daughter Skincare: Full Custom Edit',
    category: 'Motion graphics · Independent practice edit',
    note: 'The full 2:09 custom-graphics version cut from the same footage, keeping the original audio mix.'
  },
  london: {
    title: 'London in Motion',
    category: 'City film · Personal project',
    note: 'This 17-second portrait of a London street begins and ends at the same pedestrian crossing signal.'
  },
  rat: {
    title: 'RAT',
    category: 'UK narrative short · Art assistant',
    note: 'The end credits at 10:48 list me as “Art Assistant · Lutao Bian.”'
  },
  gap: {
    title: 'GAP: Editing Breakdown',
    category: 'Team short film · English on-screen notes',
    note: 'I wrote, directed, edited, graded and handled sound post-production. This breakdown looks at cuts on action and reaction shots.'
  }
};
const shortOrder = ['olay-hook','mask-stick','ai-stock','jacket-tricolor','walk-together'];
// Exact release sizes also detect truncated files or a host that returns an HTML page.
const smallMedia = {
  'mask-stick': {file:'assets/mask-stick-lite.mp4', bytes:542994},
  'ai-stock': {file:'assets/2026-12-15/ai-stock-mobile.mp4', bytes:8135388},
  'olay-hook': {file:'assets/olay-hook-mobile.mp4', bytes:2758889},
  'jacket-tricolor': {file:'assets/2026-12-15/jacket-tricolor-mobile.mp4', bytes:1320585},
  'walk-together': {file:'assets/2026-12-15/walk-together-mobile.mp4', bytes:2751782},
  olay: {file:'assets/olay-web-mobile.mp4', bytes:8718899},
  london: {file:'assets/london-flow-mobile.mp4', bytes:2322389},
  rat: {file:'assets/rat-film-mobile.mp4', bytes:22317163},
  gap: {file:'assets/gap-analysis-mobile.mp4', bytes:6518739}
};
const dialog = document.querySelector('#video-dialog');
const video = document.querySelector('#portfolio-video');
const error = document.querySelector('#player-error');
const status = document.querySelector('#player-status');
const navigation = document.querySelector('#player-navigation');
const previous = document.querySelector('#previous-video');
const next = document.querySelector('#next-video');
const variant = document.querySelector('#player-variant');
const bufferButton = document.querySelector('#buffer-video');
const canBuffer = /^https?:$/.test(location.protocol) && typeof fetch === 'function' &&
  typeof AbortController === 'function' && typeof URL.createObjectURL === 'function';
let lastTrigger;
let currentKey;
let loadRevision = 0;
let download;
let blobUrl;
let playbackSource;
let resumeTime = 0;
let pendingSeek;

function showStatus(message) {
  status.textContent = message;
  status.hidden = !message;
}
function stopDownload() {
  download?.abort();
  download = null;
}
function releaseBuffer() {
  stopDownload();
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = null;
  pendingSeek = null;
}
function playCurrent() {
  const revision = loadRevision;
  const source = video.getAttribute('src');
  video.play().catch(reason => {
    if (revision !== loadRevision || !dialog.open ||
        source !== video.getAttribute('src') || reason.name === 'AbortError') return;
    if (reason.name === 'NotAllowedError') {
      showStatus(blobUrl ? playerText.bufferedClick : playerText.clickPlay);
      if (blobUrl) {
        bufferButton.textContent = playerText.playBuffered;
        bufferButton.hidden = false;
      }
    } else {
      error.hidden = false;
    }
  });
}
function restoreSource(source) {
  pendingSeek = resumeTime > 0 ? {source, time:resumeTime} : null;
  video.src = source;
}
video.addEventListener('loadedmetadata', () => {
  if (!pendingSeek || pendingSeek.source !== video.getAttribute('src')) return;
  video.currentTime = Math.min(pendingSeek.time, video.duration || pendingSeek.time);
  pendingSeek = null;
});

// Confirm that a requested slice belongs at the specified offset before joining it.
async function downloadSmallVideo(media, controller, onProgress) {
  const signal = controller.signal;
  const chunkSize = 192 * 1024;
  const parts = [];
  const received = [];
  let wholeFile;

  async function getPart(index) {
    const start = index * chunkSize;
    const end = Math.min(start + chunkSize, media.bytes) - 1;
    const response = await fetch(media.file, {
      headers:{Range:`bytes=${start}-${end}`}, signal, credentials:'same-origin'
    });
    const whole = response.status === 200;
    const expected = whole ? media.bytes : end - start + 1;
    if (!whole && (response.status !== 206 ||
        response.headers.get('Content-Range') !== `bytes ${start}-${end}/${media.bytes}`)) {
      throw new Error('Range mismatch');
    }
    const length = response.headers.get('Content-Length');
    if (length !== null && Number(length) !== expected) throw new Error('Length mismatch');
    let bytes;
    if (response.body?.getReader) {
      const reader = response.body.getReader();
      bytes = new Uint8Array(expected);
      let offset = 0;
      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        bytes.set(value, offset);
        offset += value.length;
        received[index] = offset;
        onProgress(whole ? offset : received.reduce((sum, n) => sum + n, 0));
      }
      if (offset !== expected) throw new Error('Incomplete response');
    } else {
      bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length !== expected) throw new Error('Incomplete response');
      received[index] = expected;
      onProgress(whole ? expected : received.reduce((sum, n) => sum + n, 0));
    }
    if (start === 0 || whole) {
      if (String.fromCharCode(...bytes.subarray(4, 8)) !== 'ftyp') throw new Error('Invalid MP4');
    }
    if (whole) wholeFile = bytes;
    else parts[index] = bytes;
  }
  // Discover Range support before issuing parallel requests.
  await getPart(0);
  if (!wholeFile) {
    const count = Math.ceil(media.bytes / chunkSize);
    let nextPart = 1;
    async function worker() {
      while (!wholeFile && !signal.aborted && nextPart < count) {
        await getPart(nextPart++);
        // A server may stop honoring ranges. One verified full body is sufficient.
        if (wholeFile) controller.abort();
      }
    }
    try {
      await Promise.all(Array.from({length:Math.min(3, count - 1)}, worker));
    } catch (reason) {
      if (!wholeFile) throw reason;
    }
    if (!wholeFile && (signal.aborted || parts.length !== count)) throw new Error('Incomplete file');
  }
  return new Blob(wholeFile ? [wholeFile] : parts, {type:'video/mp4'});
}

bufferButton.addEventListener('click', async () => {
  if (blobUrl) { playCurrent(); return; }
  if (download) {
    stopDownload();
    restoreSource(playbackSource);
    bufferButton.textContent = playerText.buffer;
    showStatus(playerText.cancelled);
    return;
  }
  const media = smallMedia[currentKey];
  if (!media || !canBuffer || !dialog.open) return;
  const controller = new AbortController();
  const revision = loadRevision;
  download = controller;
  // Repeated attempts before metadata arrives must retain the original seek point.
  if (!pendingSeek && video.readyState >= 1) resumeTime = video.ended ? 0 : video.currentTime;
  video.pause();
  video.removeAttribute('src');
  video.load();
  pendingSeek = null;
  error.hidden = true;
  bufferButton.textContent = playerText.cancel;
  showStatus(playerText.buffering(0));
  const current = () => download === controller && loadRevision === revision && dialog.open;
  let progress = 0;
  let inactivityTimer;
  function resetTimeout() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => controller.abort(), 45000);
  }
  resetTimeout();
  try {
    const blob = await downloadSmallVideo(media, controller, received => {
      if (!current()) return;
      resetTimeout();
      const percent = Math.min(99, Math.floor(received * 100 / media.bytes));
      if (percent > progress) {
        progress = percent;
        showStatus(playerText.buffering(percent));
      }
    });
    if (!current()) return;
    blobUrl = URL.createObjectURL(blob);
    download = null;
    bufferButton.hidden = true;
    restoreSource(blobUrl);
    showStatus(playerText.buffered);
    playCurrent();
  } catch {
    if (!current()) return;
    stopDownload();
    restoreSource(playbackSource);
    bufferButton.textContent = playerText.retry;
    showStatus(playerText.interrupted);
  } finally {
    clearTimeout(inactivityTimer);
  }
});

function shortIndex(){return shortOrder.indexOf(currentKey === 'olay' ? 'olay-hook' : currentKey);}
function showWork(key, trigger, startTime = 0){
  const work = works[key];
  if(!work)return;
  const copy = english ? englishWorks[key] : work;
  if(!dialog.open)lastTrigger = trigger || document.activeElement;
  currentKey = key;
  ++loadRevision;
  video.pause();
  releaseBuffer();
  resumeTime = startTime;
  document.querySelector('#player-title').textContent = copy.title;
  document.querySelector('#player-category').textContent = copy.category;
  document.querySelector('#player-note').textContent = copy.note;
  // Small screens and touch devices use the lighter copy for inline playback.
  const lightPlayback = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches || navigator.connection?.saveData;
  const direct = document.querySelector('#video-direct');
  direct.href = work.fourK || work.src;
  direct.textContent = work.fourK ? playerText.fourK : playerText.hd;
  playbackSource = lightPlayback ? smallMedia[key].file : work.src;
  video.preload = startTime > 0 ? 'auto' : 'none';
  restoreSource(playbackSource);
  bufferButton.hidden = !canBuffer;
  bufferButton.textContent = playerText.buffer;
  video.poster = work.poster;
  video.classList.toggle('portrait',work.portrait);
  video.setAttribute('aria-label',copy.title);
  error.hidden = true;
  status.hidden = true;
  const index = shortIndex();
  navigation.hidden = index < 0;
  previous.disabled = index <= 0;
  next.disabled = index < 0 || index >= shortOrder.length - 1;
  document.querySelector('#player-position').textContent = index < 0 ? '' : playerText.position(index + 1, shortOrder.length);
  variant.hidden = key !== 'olay' && key !== 'olay-hook';
  variant.textContent = key === 'olay' ? playerText.hook : playerText.custom;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('player-open');
  if (startTime === 0) playCurrent();
}
for(const trigger of document.querySelectorAll('[data-play]')){
  trigger.addEventListener('click',()=>showWork(trigger.dataset.play,trigger,Number(trigger.dataset.start || 0)));
}
previous.addEventListener('click',()=>{const index=shortIndex();if(index>0)showWork(shortOrder[index-1]);});
next.addEventListener('click',()=>{const index=shortIndex();if(index>=0 && index<shortOrder.length-1)showWork(shortOrder[index+1]);});
variant.addEventListener('click',()=>showWork(currentKey === 'olay' ? 'olay-hook' : 'olay'));
function closePlayer(){dialog.close();}
document.querySelector('#close-player').addEventListener('click',closePlayer);
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const bounds=dialog.getBoundingClientRect();
  if(event.clientX<bounds.left || event.clientX>bounds.right || event.clientY<bounds.top || event.clientY>bounds.bottom)closePlayer();
});
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  ++loadRevision;
  video.pause();
  video.removeAttribute('src');
  video.load();
  releaseBuffer();
  document.body.classList.remove('player-open');
  lastTrigger?.focus({preventScroll:true});
});
video.addEventListener('error',()=>{if(dialog.open && video.getAttribute('src') && video.error)error.hidden=false;});
video.addEventListener('ended',()=>{
  status.textContent = shortIndex()>=0 && !next.disabled ? playerText.endedNext : playerText.ended;
  status.hidden = false;
});
video.addEventListener('playing',()=>{
  if (download) return;
  status.hidden = true;
  error.hidden = true;
  if (blobUrl) bufferButton.hidden = true;
});
async function copyValue(value, button) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Local files and restricted browser contexts may require selection-based copying.
    }
  }
  const field = document.createElement('textarea');
  field.value = value;
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.append(field);
  try {
    field.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    button.focus({preventScroll: true});
  }
}

const copyStatus = document.querySelector('#copy-status');
for (const button of document.querySelectorAll('[data-copy]')) {
  const originalLabel = button.textContent;
  let resetTimer;
  button.addEventListener('click', async () => {
    const {copy: value, copyLabel: label} = button.dataset;
    const copied = await copyValue(value, button);
    clearTimeout(resetTimer);
    button.classList.toggle('is-copied', copied);
    button.textContent = copied ? playerText.copiedButton + ' ✓' : originalLabel;
    if (!copied) {
      copyStatus.textContent = playerText.copyFallback + value;
      return;
    }
    copyStatus.textContent = english ? `${label} copied: ${value}` : `${label}已复制：${value}`;
    resetTimer = setTimeout(() => {
      button.classList.remove('is-copied');
      button.textContent = originalLabel;
    }, 2400);
  });
}
