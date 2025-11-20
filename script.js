// 任务数组 - 存储所有任务
let tasks = [];

// 添加新任务
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('请输入任务内容！');
        return;
    }
    
    // 创建新任务对象
    const newTask = {
        id: Date.now(), // 使用时间戳作为唯一ID
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString()
    };
    
    // 添加到任务数组
    tasks.push(newTask);
    
    // 清空输入框
    taskInput.value = '';
    
    // 更新显示
    renderTasks();
    updateStats();
}

// 删除任务
function deleteTask(taskId) {
    if (confirm('确定要删除这个任务吗？')) {
        tasks = tasks.filter(task => task.id !== taskId);
        renderTasks();
        updateStats();
    }
}

// 切换任务完成状态
function toggleTask(taskId) {
    tasks = tasks.map(task => {
        if (task.id === taskId) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
    updateStats();
}

// 渲染任务列表
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        taskItem.innerHTML = `
            <input 
                type="checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})"
            >
            <span class="task-text">${task.text}</span>
            <small style="color: #666; font-size: 12px;">${task.createdAt}</small>
            <button class="delete-btn" onclick="deleteTask(${task.id})">
                删除
            </button>
        `;
        
        taskList.appendChild(taskItem);
    });
}

// 更新统计信息
function updateStats() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    
    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
}

// 添加键盘支持：按Enter键添加任务
document.getElementById('taskInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// 初始化显示
renderTasks();
updateStats();