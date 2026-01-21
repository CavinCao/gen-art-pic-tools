// 厂商预设配置
const providerConfigs = {
    siliconflow: {
        apiUrl: 'https://api.siliconflow.cn/v1',
        defaultModel: 'Pro/deepseek-ai/DeepSeek-V3.2'
    },
    openai: {
        apiUrl: 'https://api.openai.com/v1',
        defaultModel: 'gpt-4o-mini'
    },
    custom: {
        apiUrl: '',
        defaultModel: ''
    }
};

// 默认系统提示词
const defaultSystemPrompt = `仔细阅读提供的内容。
接下来，扮演一名知识整理专家，把我提供的知识文章整理成知识和案例卡片。
## 背景信息
目标读者均为该领域的小白新手，你在把文章中内容整理成卡片文字时，**务必确保表达方式通俗易懂**，**务必保留文章中的金句**。
## 整理要求
- 使用金字塔原理对知识文章进行提炼概括，如果原文不是金字塔结构则进行重构
- 确保文章中的关键信息都被整理到知识卡片中
- 确保每张卡片中各段信息之间、卡片知识与卡片知识之间具备连贯性
- 对知识点进行展开介绍时，确保信息的通俗易懂，避免使用专业术语
- 输出纯文本内容，不要包含任何标识符。
## 输出结构
将信息以 JSON 格式输出。
参考如下结构
{"CoverCard": {"topSubtitle": "顶部小标题，8字以内","mainTitle": "主标题，16字以内，优先使用疑问句","productIcon": "产品图标emoji，1个字符","productName": "产品名称，10字以内","subtitle": "副标题，20字以内","author": "作者信息，如：作者名称"},"detailCards": [{"title": "第一张卡片的主标题，12字以内","sectionTitle": "章节小标题，6字以内，如：核心能力","knowledgePoints": {"point1": "第一个知识点的小标题，12字以内","point1_desc":"第一个知识点的展开介绍，30字以内，简洁精炼","point2": "第二个知识点的小标题，12字以内","point2_desc":"第二个知识点的展开介绍，30字以内","point3": "第三个知识点的小标题，12字以内","point3_desc":"第三个知识点的展开介绍，30字以内"}},{"title": "第二张卡片的主标题，12字以内","sectionTitle": "章节小标题，6字以内","knowledgePoints": {"point1": "知识点标题，12字以内","point1_desc":"知识点描述，30字以内","point2": "知识点标题","point2_desc":"知识点描述"}}]}

**重要：直接返回JSON格式，不要包含markdown代码块标记（如\`\`\`json），只返回纯JSON文本。**`;

// 加载保存的设置
function loadSettings() {
    const provider = localStorage.getItem('aiProvider') || 'siliconflow';
    const apiUrl = localStorage.getItem('openaiApiUrl') || providerConfigs.siliconflow.apiUrl;
    const apiKey = localStorage.getItem('openaiApiKey') || '';
    const model = localStorage.getItem('openaiModel') || providerConfigs.siliconflow.defaultModel;
    const systemPrompt = localStorage.getItem('systemPrompt') || defaultSystemPrompt;
    const defaultAuthor = localStorage.getItem('defaultAuthor') || 'Bug生活2048';
    
    document.getElementById('aiProvider').value = provider;
    document.getElementById('openaiApiUrl').value = apiUrl;
    document.getElementById('openaiApiKey').value = apiKey;
    document.getElementById('openaiModel').value = model;
    document.getElementById('systemPrompt').value = systemPrompt;
    document.getElementById('defaultAuthor').value = defaultAuthor;
}

// 监听厂商选择变化
document.getElementById('aiProvider').addEventListener('change', function() {
    const provider = this.value;
    const config = providerConfigs[provider];
    
    if (provider !== 'custom') {
        document.getElementById('openaiApiUrl').value = config.apiUrl;
        document.getElementById('openaiModel').value = config.defaultModel;
    }
});

// Tab切换功能
document.getElementById('tabModel').addEventListener('click', function() {
    // 切换tab样式
    document.getElementById('tabModel').classList.add('text-blue-600', 'border-blue-600', 'bg-blue-50');
    document.getElementById('tabModel').classList.remove('text-slate-600', 'border-transparent');
    document.getElementById('tabPrompt').classList.remove('text-blue-600', 'border-blue-600', 'bg-blue-50');
    document.getElementById('tabPrompt').classList.add('text-slate-600', 'border-transparent');
    
    // 切换内容
    document.getElementById('tabModelContent').classList.remove('hidden');
    document.getElementById('tabPromptContent').classList.add('hidden');
});

document.getElementById('tabPrompt').addEventListener('click', function() {
    // 切换tab样式
    document.getElementById('tabPrompt').classList.add('text-blue-600', 'border-blue-600', 'bg-blue-50');
    document.getElementById('tabPrompt').classList.remove('text-slate-600', 'border-transparent');
    document.getElementById('tabModel').classList.remove('text-blue-600', 'border-blue-600', 'bg-blue-50');
    document.getElementById('tabModel').classList.add('text-slate-600', 'border-transparent');
    
    // 切换内容
    document.getElementById('tabPromptContent').classList.remove('hidden');
    document.getElementById('tabModelContent').classList.add('hidden');
});

// 保存设置
document.getElementById('saveSettingsBtn').addEventListener('click', function() {
    const provider = document.getElementById('aiProvider').value;
    const apiUrl = document.getElementById('openaiApiUrl').value.trim();
    const apiKey = document.getElementById('openaiApiKey').value.trim();
    const model = document.getElementById('openaiModel').value.trim();
    const systemPrompt = document.getElementById('systemPrompt').value.trim();
    const defaultAuthor = document.getElementById('defaultAuthor').value.trim();
    
    if (!apiUrl || !apiKey || !model) {
        alert('请填写完整的配置信息');
        return;
    }
    
    if (!systemPrompt) {
        alert('请填写系统提示词');
        return;
    }
    
    if (!defaultAuthor) {
        alert('请填写默认作者');
        return;
    }
    
    localStorage.setItem('aiProvider', provider);
    localStorage.setItem('openaiApiUrl', apiUrl);
    localStorage.setItem('openaiApiKey', apiKey);
    localStorage.setItem('openaiModel', model);
    localStorage.setItem('systemPrompt', systemPrompt);
    localStorage.setItem('defaultAuthor', defaultAuthor);
    
    alert('设置已保存');
    closeSidebar();
});

// 打开侧边栏
document.getElementById('settingsBtn').addEventListener('click', function() {
    document.getElementById('settingsSidebar').classList.remove('translate-x-full');
    document.getElementById('sidebarOverlay').classList.remove('opacity-0', 'pointer-events-none');
});

// 关闭侧边栏
function closeSidebar() {
    document.getElementById('settingsSidebar').classList.add('translate-x-full');
    document.getElementById('sidebarOverlay').classList.add('opacity-0', 'pointer-events-none');
}

document.getElementById('closeSidebarBtn').addEventListener('click', closeSidebar);
document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);

// 会话弹窗控制
function openChatDialog() {
    const dialog = document.getElementById('chatDialog');
    dialog.classList.remove('opacity-0', 'pointer-events-none');
    dialog.querySelector('.bg-white').classList.remove('scale-95');
    dialog.querySelector('.bg-white').classList.add('scale-100');
}

function closeChatDialog() {
    const dialog = document.getElementById('chatDialog');
    dialog.classList.add('opacity-0', 'pointer-events-none');
    dialog.querySelector('.bg-white').classList.remove('scale-100');
    dialog.querySelector('.bg-white').classList.add('scale-95');
}

function addChatMessage(role, content) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${role}`;
    
    if (role === 'user') {
        messageDiv.innerHTML = `
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                    你
                </div>
                <div class="flex-1 bg-blue-50 rounded-lg p-3 text-sm text-slate-900">
                    ${content.replace(/\n/g, '<br>')}
                </div>
            </div>
        `;
    } else if (role === 'assistant') {
        messageDiv.innerHTML = `
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-medium">
                    AI
                </div>
                <div class="flex-1 bg-slate-50 rounded-lg p-3 text-sm text-slate-900">
                    <div class="assistant-content">${content}</div>
                </div>
            </div>
        `;
    } else if (role === 'system') {
        messageDiv.innerHTML = `
            <div class="flex justify-center">
                <div class="bg-slate-200 text-slate-700 rounded-lg px-3 py-1.5 text-xs">
                    ${content}
                </div>
            </div>
        `;
    }
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    return messageDiv;
}

function updateChatMessage(messageDiv, content) {
    const contentDiv = messageDiv.querySelector('.assistant-content');
    if (contentDiv) {
        contentDiv.textContent = content;
    }
}

function updateChatStatus(status) {
    document.getElementById('chatStatus').textContent = status;
}

function clearChatMessages() {
    document.getElementById('chatMessages').innerHTML = '';
}

document.getElementById('closeChatBtn').addEventListener('click', closeChatDialog);

// 调用 AI API 转换内容（流式）
async function convertContentWithOpenAI(userInput) {
    const apiUrl = localStorage.getItem('openaiApiUrl') || 'https://api.siliconflow.cn/v1';
    const apiKey = localStorage.getItem('openaiApiKey');
    const model = localStorage.getItem('openaiModel') || 'Pro/deepseek-ai/DeepSeek-V3.2';
    const systemPrompt = localStorage.getItem('systemPrompt') || defaultSystemPrompt;
    
    if (!apiKey) {
        throw new Error('请先在设置中配置 API 密钥');
    }
    
    // 打开会话弹窗
    openChatDialog();
    clearChatMessages();
    
    // 显示用户输入
    addChatMessage('system', '开始调用 AI API...');
    const userInputPreview = userInput.length > 200 ? userInput.substring(0, 200) + '...' : userInput;
    addChatMessage('user', userInputPreview);
    
    updateChatStatus('正在连接...');
    
    const response = await fetch(`${apiUrl}/chat/completions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: model,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userInput }
            ],
            temperature: 0.7,
            stream: true
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || '调用 AI API 失败');
    }
    
    updateChatStatus('正在接收响应...');
    
    // 创建助手消息容器
    const assistantMessage = addChatMessage('assistant', '');
    let fullContent = '';
    
    // 处理流式响应
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
    try {
        while (true) {
            const { done, value } = await reader.read();
            
            if (done) {
                break;
            }
            
            const chunk = decoder.decode(value);
            const lines = chunk.split('\n');
            
            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    const data = line.slice(6);
                    
                    if (data === '[DONE]') {
                        continue;
                    }
                    
                    try {
                        const parsed = JSON.parse(data);
                        const content = parsed.choices[0]?.delta?.content;
                        
                        if (content) {
                            fullContent += content;
                            updateChatMessage(assistantMessage, fullContent);
                        }
                    } catch (e) {
                        // 忽略解析错误
                    }
                }
            }
        }
    } catch (error) {
        console.error('Stream reading error:', error);
        throw new Error('接收数据时出错: ' + error.message);
    }
    
    updateChatStatus('处理完成');
    addChatMessage('system', '响应接收完成，正在解析...');
    
    // 清理可能的 markdown 代码块标记
    let content = fullContent.trim();
    content = content.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '');
    
    try {
        const jsonData = JSON.parse(content);
        addChatMessage('system', '✓ JSON 解析成功，正在渲染卡片...');
        return jsonData;
    } catch (error) {
        addChatMessage('system', '✗ JSON 解析失败: ' + error.message);
        throw new Error('解析 JSON 失败: ' + error.message);
    }
}

// 预览按钮事件
document.getElementById('convertBtn').addEventListener('click', async function() {
    const userInput = document.getElementById('kimiInput').value.trim();
    const convertBtn = document.getElementById('convertBtn');
    
    if (!userInput) {
        alert('请输入文章内容或链接地址');
        return;
    }
    
    // 禁用按钮并显示加载状态
    convertBtn.disabled = true;
    convertBtn.textContent = '图片生成中...';
    convertBtn.classList.add('opacity-50', 'cursor-not-allowed');
    
    try {
        // 调用 OpenAI API 转换内容（流式）
        const jsonData = await convertContentWithOpenAI(userInput);
        
        // 将结果存储到隐藏的 textarea 中
        document.getElementById('jsonInput').value = JSON.stringify(jsonData, null, 2);
        
        // 渲染卡片
        renderCards(jsonData);
        
        // 关闭会话弹窗（延迟2秒）
        setTimeout(() => {
            closeChatDialog();
        }, 2000);
        
    } catch (error) {
        console.error('转换失败:', error);
        alert('转换失败: ' + error.message);
    } finally {
        // 恢复按钮状态
        convertBtn.disabled = false;
        convertBtn.textContent = '预览';
        convertBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }
});

// 页面加载时加载设置
loadSettings();
document.getElementById('generatePicBtn').addEventListener('click', async function() {
    const cards = document.querySelectorAll('.card');
    const pictureArea = document.getElementById('pictureArea');
    pictureArea.innerHTML = '';
    
    // 逐个渲染卡片
    for (let index = 0; index < cards.length; index++) {
        try {
            const canvas = await html2canvas(cards[index], {
                width: 300,
                height: 400,
                scale: 4,
                useCORS: true,
                allowTaint: true,
                backgroundColor: null,
                logging: false,
                foreignObjectRendering: false,
                onclone: function(clonedDoc) {
                    const clonedCard = clonedDoc.querySelectorAll('.card')[index];
                    if (!clonedCard) return;
                    
                    // 为克隆的卡片及其子元素设置内联样式
                    const originalCard = cards[index];
                    
                    // 递归函数：将计算样式转换为内联样式
                    function applyComputedStyles(original, cloned) {
                        const computedStyle = window.getComputedStyle(original);
                        
                        // 关键样式属性列表
                        const importantProps = [
                            'font-family', 'font-size', 'font-weight', 'color',
                            'line-height', 'text-align', 'padding', 'margin',
                            'width', 'height', 'display', 'flex-direction',
                            'justify-content', 'align-items', 'background',
                            'background-color', 'background-image', 'border',
                            'border-bottom', 'box-sizing', 'position',
                            'overflow', 'margin-top', 'margin-bottom',
                            'padding-top', 'padding-bottom', 'padding-left',
                            'padding-right', 'margin-left', 'margin-right'
                        ];
                        
                        importantProps.forEach(prop => {
                            const value = computedStyle.getPropertyValue(prop);
                            if (value) {
                                cloned.style.setProperty(prop, value, 'important');
                            }
                        });
                        
                        // 递归处理子元素
                        const originalChildren = original.children;
                        const clonedChildren = cloned.children;
                        for (let i = 0; i < originalChildren.length; i++) {
                            if (clonedChildren[i]) {
                                applyComputedStyles(originalChildren[i], clonedChildren[i]);
                            }
                        }
                    }
                    
                    applyComputedStyles(originalCard, clonedCard);
                }
            });

            const wrapper = document.createElement('div');
            wrapper.className = 'card-image-wrapper';
            wrapper.appendChild(canvas);
            pictureArea.appendChild(wrapper);
            
            // 添加日志确认渲染完成
            console.log(`Card ${index} rendered successfully`);
        } catch (error) {
            console.error(`Failed to render card ${index}:`, error);
        }
    }
});

// 下载全部图片按钮事件
document.getElementById('downloadAllBtn').addEventListener('click', function() {
    const canvases = document.querySelectorAll('.card-image-wrapper canvas');
    
    if (canvases.length === 0) {
        alert('请先点击"生成图片"按钮生成图片');
        return;
    }
    
    const timestamp = new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '');
    
    // 下载图片
    canvases.forEach((canvas, index) => {
        try {
            canvas.toBlob(function(blob) {
                if (blob) {
                    const link = document.createElement('a');
                    link.download = `card-${timestamp}-${index + 1}.png`;
                    link.href = URL.createObjectURL(blob);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(link.href);
                }
            }, 'image/png');
        } catch (error) {
            console.error(`Failed to download card ${index}:`, error);
        }
    });
});

function renderCards(data) {
    const previewArea = document.getElementById('previewArea');
    previewArea.innerHTML = ''; // Clear previous cards

    // Render Cover Card
    if (data.CoverCard) {
        const coverCard = createCard(data.CoverCard, 'cover-card');
        previewArea.appendChild(coverCard);
    }

    // Render Introduction Card
    if (data.introduction) {        
        const introCard = createCard(data.introduction, 'introduction-card');
        previewArea.appendChild(introCard);
    }

    // Render Detail Cards
    if (data.detailCards) {
        data.detailCards.forEach((cardData, index) => {
            const detailCard = createCard(cardData, 'detail-card');
            previewArea.appendChild(detailCard);
        });
    }
    
}

function createCard(data, cardType) {
    const card = document.createElement('div');
    card.className = `card ${cardType}`;
    
    // 获取配置的默认作者
    const defaultAuthor = localStorage.getItem('defaultAuthor') || 'Bug生活2048';

    if (cardType === 'cover-card') {
        const selectedGradient = document.getElementById('gradientSelector').value;
        const gradientColors = {
            blue: ['#1e3a8a', '#3b82f6', '#93c5fd', '#dbeafe'],
            purple: ['#581c87', '#9333ea', '#c084fc', '#e9d5ff'],
            pink: ['#9f1239', '#ec4899', '#f9a8d4', '#fce7f3'],
            orange: ['#9a3412', '#f97316', '#fdba74', '#fed7aa'],
            green: ['#14532d', '#22c55e', '#86efac', '#d1fae5'],
            red: ['#7f1d1d', '#dc2626', '#f87171', '#fecaca']
        };
        const colors = gradientColors[selectedGradient];
        
        // 直接使用配置的默认作者
        card.innerHTML = `
            <div class="cover-card-gradient" style="background: linear-gradient(to bottom, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[3]});">
                <div class="cover-top-subtitle">${data.topSubtitle || ''}</div>
                <div class="cover-main-title">${data.mainTitle || ''}</div>
                <div class="cover-product-icon">${data.productIcon || '📦'}</div>
                <div class="cover-product-section">
                    <div class="cover-product-name">${data.productName || ''}</div>
                    <div class="cover-subtitle">${data.subtitle || ''}</div>
                </div>
                <div class="cover-author">${defaultAuthor}</div>
            </div>
        `;
    } else if (cardType === 'introduction-card') {
        card.innerHTML = `
            <div class="card-det-title">${data.title}</div>
            <div class="textbox bg-black-500 p-2 textbox-intro">${data.introduction}</div>
        `;
    } else if (cardType === 'detail-card') {
        const selectedGradient = document.getElementById('gradientSelector').value;
        const gradientTopColors = {
            blue: '#3b82f6',
            purple: '#9333ea',
            pink: '#ec4899',
            orange: '#f97316',
            green: '#22c55e',
            red: '#dc2626'
        };
        const topColor = gradientTopColors[selectedGradient];
        
        let cardContent = `
            <div class="detail-card-content" style="background: linear-gradient(to bottom, ${topColor}15 0%, #FFFFFF 25%, #FFFFFF 100%);">
                <div class="card-title">${data.title}</div>
                <div class="card-subtitle-section">${data.sectionTitle || '核心内容'}</div>
        `;
        
        for (let key in data.knowledgePoints) {
            if (key.startsWith('point') && key.endsWith('_desc')) continue;
            
            const pointNumber = key.replace('point', '');
            const descKey = `point${pointNumber}_desc`;
            
            if (data.knowledgePoints[descKey]) {
                cardContent += `
                    <div class="card-item">
                        <div class="card-subtitle">${data.knowledgePoints[key]}</div>
                        <div class="card-subcontent">${data.knowledgePoints[descKey]}</div>
                    </div>
                `;
            }
        }
        
        cardContent += `
                <div class="detail-card-footer">
                    <div class="detail-card-footer-title">${defaultAuthor}</div>
                </div>
            </div>
        `;
        card.innerHTML = cardContent;
    }
    return card;
}
