const $ = (id) => document.getElementById(id);

const demoMap = {
  通知: {
    docType: '通知',
    scene: '4月份月度安全生产例会',
    audience: '各部室、各架子队',
    length: '标准版',
    tone: '正式规范',
    prompt: '起草一份月度安全生产例会通知，重点围绕复工复产、安全责任落实、红线迎检、隐患排查治理和关键工序管控，要求语言正式，适合内部下发。',
    keywords: '复工复产、安全责任、红线迎检、隐患排查、闭环整改'
  },
  会议纪要: {
    docType: '会议纪要',
    scene: '党支部集中学习会议',
    audience: '全体党员、入党积极分子',
    length: '标准版',
    tone: '严谨务实',
    prompt: '形成一篇集中学习会议纪要，概述学习内容、会议强调事项和下一步落实要求，体现政治性、严肃性和执行导向。',
    keywords: '集中学习、会议强调、贯彻落实、对照查摆、责任到人'
  },
  汇报材料: {
    docType: '汇报材料',
    scene: '季度安全质量环保管理情况汇报',
    audience: '上级单位、公司领导',
    length: '详细版',
    tone: '正式规范',
    prompt: '形成一篇季度安全质量环保管理汇报材料，包含主要做法、存在问题、下一步措施，体现项目管理特点和落实成效。',
    keywords: '责任落实、教育培训、风险辨识、检查整改、下一步重点'
  },
  整改回复: {
    docType: '整改回复',
    scene: '检查发现问题整改回复',
    audience: '检查组、监理单位、上级部门',
    length: '标准版',
    tone: '严谨务实',
    prompt: '起草一份整改回复，内容包含问题认领、原因分析、整改措施、整改情况和预防措施，强调闭环管理，避免空话套话。',
    keywords: '问题认领、原因分析、整改措施、整改情况、预防措施'
  },
  讲话稿: {
    docType: '讲话稿',
    scene: '节前安全工作部署会',
    audience: '全体管理人员、作业人员',
    length: '标准版',
    tone: '正式规范',
    prompt: '撰写一篇节前安全工作部署会讲话稿，突出责任意识、风险防控、作风建设和执行落实，适合现场动员。',
    keywords: '提高站位、压实责任、严防风险、抓好落实'
  },
  宣传稿: {
    docType: '宣传稿',
    scene: '安全生产月启动仪式',
    audience: '公司内外宣传平台',
    length: '标准版',
    tone: '宣传报道化',
    prompt: '撰写一篇宣传稿，报道安全生产月启动仪式，突出现场氛围、主要举措和干部职工精神面貌，文字正式流畅。',
    keywords: '启动仪式、主题鲜明、氛围浓厚、全员参与、筑牢防线'
  }
};

function setDemo(key) {
  const demo = demoMap[key];
  if (!demo) return;
  $('docType').value = demo.docType;
  $('scene').value = demo.scene;
  $('audience').value = demo.audience;
  $('length').value = demo.length;
  $('tone').value = demo.tone;
  $('promptInput').value = demo.prompt;
  $('keywords').value = demo.keywords;
}

function getDateText() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}年${m}月${day}日`;
}

function lineJoin(parts) {
  return parts.filter(Boolean).join('');
}

function splitKeywords(raw) {
  return raw
    .split(/[，,、；;\s]+/)
    .map(v => v.trim())
    .filter(Boolean);
}

function makeTitle(type, scene, autoTitle) {
  if (!autoTitle) return '';
  const fallback = {
    '通知': `${scene || '有关工作'}的通知`,
    '会议纪要': `${scene || '有关会议'}纪要`,
    '汇报材料': `${scene || '有关工作'}汇报材料`,
    '整改回复': `${scene || '有关问题'}整改回复`,
    '讲话稿': `${scene || '有关会议'}讲话稿`,
    '宣传稿': `${scene || '有关活动'}宣传稿`
  };
  return fallback[type] || `${scene || '公文写作'}初稿`;
}

function bodyByType(data) {
  const keywordText = data.keywords.length ? `重点围绕${data.keywords.join('、')}等内容展开。` : '';
  const stylePrefix = data.companyStyle ? '现结合企业实际和工作要求，' : '现根据有关需求，';

  if (data.type === '通知') {
    return [
      `${data.audience || '各有关单位'}：`,
      `${stylePrefix}为切实做好${data.scene || '相关工作'}，进一步统一思想、明确任务、压实责任，现就有关事项通知如下。`,
      data.useSections ? '一、总体要求\n坚持问题导向、目标导向和结果导向，紧密结合当前生产组织和管理实际，统筹推进各项重点工作落地落实。' : '',
      data.useSections ? `二、重点内容\n围绕${data.scene || '当前重点任务'}，${keywordText || '从责任落实、过程管控、问题整改、作风建设等方面同步发力。'}` : `请围绕${data.scene || '当前重点任务'}抓好落实，${keywordText || '同步做好责任落实、过程管控和问题整改。'}`,
      data.useSections ? `三、有关要求\n各单位要提高站位，认真组织传达学习，逐项细化工作措施，强化执行落实，确保部署要求传达到位、责任压实到位、措施落实到位。` : '请各单位严格落实有关要求，确保各项工作扎实推进、取得实效。'
    ].filter(Boolean).join('\n\n');
  }

  if (data.type === '会议纪要') {
    return [
      `为认真总结${data.scene || '会议'}有关情况，现将主要内容纪要如下。`,
      data.useSections ? `一、会议基本情况\n会议围绕${data.scene || '重点工作'}进行专题研究，结合当前形势任务，对重点问题进行了分析研判和部署安排。` : `会议围绕${data.scene || '重点工作'}进行了研究部署。`,
      data.useSections ? `二、会议主要内容\n会议传达学习了相关要求，听取了有关工作汇报，并就${data.keywords.join('、') || '责任落实、现场管理、隐患整治'}等事项进行了讨论。` : `会议重点研究了${data.keywords.join('、') || '责任落实、现场管理、隐患整治'}等内容。`,
      data.useSections ? `三、会议要求\n会议强调，要坚持严字当头、实字托底，进一步提高执行力和穿透力，确保会议部署件件有回应、项项有着落。` : '会议要求进一步压实责任、强化落实，确保各项部署落地见效。'
    ].filter(Boolean).join('\n\n');
  }

  if (data.type === '汇报材料') {
    return [
      `现将${data.scene || '有关工作'}情况汇报如下。`,
      data.useSections ? `一、工作开展情况\n围绕${data.scene || '重点工作'}，坚持系统谋划、分类推进，持续在组织推动、责任压实、过程管控和结果检验上下功夫。${keywordText}` : `围绕${data.scene || '重点工作'}，持续强化组织推动和过程管控。${keywordText}`,
      data.useSections ? `二、存在的主要问题\n对照更高标准和更严要求，当前仍存在个别环节标准执行不够均衡、过程资料支撑不够扎实、部分工作闭环效率仍需提升等问题。` : '当前仍存在标准执行不均衡、过程支撑不够扎实等问题。',
      data.useSections ? `三、下一步工作措施\n下一步，将持续聚焦重点部位、关键环节和薄弱时段，进一步完善管理机制、压紧压实责任链条，推动各项工作提质增效。` : '下一步将突出重点、补齐短板，持续推动各项工作提质增效。'
    ].filter(Boolean).join('\n\n');
  }

  if (data.type === '整改回复') {
    return [
      `针对${data.scene || '检查发现问题'}，现将整改情况回复如下。`,
      data.useSections ? `一、问题认领\n对反馈问题照单全收、主动认领，第一时间组织相关人员进行现场核查和原因分析。` : '对反馈问题已主动认领，并开展核查。',
      data.useSections ? `二、原因分析\n经梳理分析，问题产生的主要原因在于过程盯控不够细致、标准执行不够严格、责任传导尚未完全到位。` : '主要原因是过程盯控不细、标准执行不严。',
      data.useSections ? `三、整改措施及情况\n已针对问题逐项制定整改措施，明确整改责任人和完成时限，并对整改结果进行了复核确认，确保问题整改形成闭环。` : '已明确整改责任人和完成时限，相关问题已完成整改。',
      data.useSections ? `四、下一步预防措施\n下一步，将以此次问题整改为契机，举一反三完善制度措施，强化教育交底和现场管控，坚决防止类似问题再次发生。` : '下一步将举一反三，防止类似问题反复出现。'
    ].filter(Boolean).join('\n\n');
  }

  if (data.type === '讲话稿') {
    return [
      `${data.audience || '同志们'}：`,
      `今天召开${data.scene || '有关会议'}，目的就是进一步统一思想、凝聚共识、明确方向，推动各项工作抓得更紧、落得更实。`,
      data.useSections ? `一、认清形势，增强抓落实的紧迫感\n越是在任务繁重、节奏加快的时候，越要保持清醒头脑，越要把责任扛在肩上、把工作抓在手上。` : '当前任务艰巨、责任重大，必须进一步增强抓落实的紧迫感。',
      data.useSections ? `二、突出重点，抓住关键环节\n要紧盯${data.keywords.join('、') || '责任落实、风险防控、隐患治理'}等重点内容，做到目标再明确、措施再细化、执行再强化。` : `要紧盯${data.keywords.join('、') || '责任落实、风险防控、隐患治理'}等重点内容。`,
      data.useSections ? `三、强化作风，确保部署见行见效\n要坚持严实作风，强化督导检查，做到安排一项、落实一项、见效一项，以过硬执行力保障各项工作落地落实。` : '要以严实作风推动各项部署落地见效。'
    ].filter(Boolean).join('\n\n');
  }

  return [
    `围绕${data.scene || '有关活动'}，${stylePrefix}组织开展了相关工作。`,
    data.useSections ? `一、活动概况\n本次活动主题鲜明、组织有序、氛围浓厚，充分展现了干部职工良好精神风貌。` : '本次活动主题鲜明、组织有序、氛围浓厚。',
    data.useSections ? `二、主要亮点\n活动过程中，紧扣${data.keywords.join('、') || '主题教育、责任落实、宣传引导'}等内容，通过多种形式推动活动走深走实。` : `活动紧扣${data.keywords.join('、') || '主题教育、责任落实、宣传引导'}等内容开展。`,
    data.useSections ? `三、取得成效\n通过本次活动，进一步凝聚了思想共识，强化了责任意识，营造了齐抓共管、同向发力的良好氛围。` : '通过本次活动，进一步凝聚了思想共识、强化了责任意识。'
  ].filter(Boolean).join('\n\n');
}

function formatHtml(title, body, appendFooter, signature) {
  const blocks = body.split('\n\n').map(paragraph => {
    if (/^[一二三四五六七八九十]+、/.test(paragraph)) {
      const firstLine = paragraph.split('\n')[0];
      const rest = paragraph.split('\n').slice(1).join('<br>');
      return `<div class="section-title">${firstLine}</div>${rest ? `<div>${rest}</div>` : ''}`;
    }
    return `<div>${paragraph.replace(/\n/g, '<br>')}</div>`;
  }).join('');

  return `${title ? `<h3>${title}</h3>` : ''}${blocks}${appendFooter ? `<br><br><div style="text-align:right;">${signature || '中铁一局新运工程有限公司'}<br>${getDateText()}</div>` : ''}`;
}

function generateContent(mode = 'normal') {
  const data = {
    type: $('docType').value,
    scene: $('scene').value.trim(),
    audience: $('audience').value.trim(),
    length: $('length').value,
    tone: $('tone').value,
    signature: $('signature').value.trim(),
    prompt: $('promptInput').value.trim(),
    keywords: splitKeywords($('keywords').value),
    autoTitle: $('autoTitle').checked,
    useSections: $('useSections').checked,
    companyStyle: $('companyStyle').checked,
    appendFooter: $('appendFooter').checked
  };

  let title = makeTitle(data.type, data.scene, data.autoTitle);
  let body = bodyByType(data);

  if (data.prompt) {
    body = `${body}\n\n补充要求：${data.prompt}`;
  }

  if (mode === 'formal') {
    body = `根据当前工作部署和管理要求，${body}`;
  }
  if (mode === 'compress') {
    body = body.replace(/进一步/g, '').replace(/持续/g, '').split('。').slice(0, 6).join('。') + '。';
  }
  if (mode === 'expand') {
    body += '\n\n补充说明：在具体执行过程中，要同步做好过程留痕、资料完善、责任追溯和结果复盘，确保每项任务均有部署、有落实、有反馈。';
  }

  if (data.length === '精简版') {
    body = body.split('\n\n').slice(0, 4).join('\n\n');
  }
  if (data.length === '详细版') {
    body += '\n\n实施建议：要将任务分解到岗位、责任落实到个人、标准细化到环节，形成横向协同、纵向贯通的工作闭环。';
  }

  $('currentType').textContent = data.type;
  $('currentTone').textContent = data.tone;
  $('currentUsage').textContent = data.type === '宣传稿' ? '对内外宣传参考' : '内部初稿参考';
  $('outputBox').innerHTML = formatHtml(title, body, data.appendFooter, data.signature);
}

function copyOutput() {
  const text = $('outputBox').innerText.trim();
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => alert('已复制到剪贴板')).catch(() => alert('复制失败，请手动复制。'));
}

function downloadOutput() {
  const text = $('outputBox').innerText.trim();
  if (!text) return;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `公文写作助手_${$('docType').value}_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function clearAll() {
  $('scene').value = '';
  $('audience').value = '';
  $('length').value = '标准版';
  $('tone').value = '正式规范';
  $('promptInput').value = '';
  $('keywords').value = '';
  $('signature').value = '中铁一局新运工程有限公司';
  $('outputBox').innerHTML = '<div class="placeholder"><strong>还没有生成内容。</strong><p>左侧选择文种并输入需求后，点击“生成初稿”。</p></div>';
  $('currentType').textContent = '未生成';
  $('currentTone').textContent = '未生成';
  $('currentUsage').textContent = '内部初稿参考';
}

$('generateBtn').addEventListener('click', () => generateContent('normal'));
$('formalBtn').addEventListener('click', () => generateContent('formal'));
$('compressBtn').addEventListener('click', () => generateContent('compress'));
$('expandBtn').addEventListener('click', () => generateContent('expand'));
$('copyBtn').addEventListener('click', copyOutput);
$('downloadBtn').addEventListener('click', downloadOutput);
$('clearBtn').addEventListener('click', clearAll);
$('fillDemoBtn').addEventListener('click', () => setDemo('通知'));

document.querySelectorAll('.chip').forEach(btn => {
  btn.addEventListener('click', () => {
    setDemo(btn.dataset.demo);
    generateContent('normal');
  });
});

setDemo('通知');
