window.__ModuleLoader__.load({
  id: '@local/dsh-sticky-notes',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'dsh-sticky-notes';
    const PANEL = 'dsh-sticky-notes';
    const STORAGE_KEY = 'dsh-sticky-notes:v1';
    const colors = {
      yellow: ['#FFF0B8', '#EBCB6A'], pink: ['#FFE0E7', '#EBAFBD'],
      blue: ['#DCEEFF', '#A9C9E6'], green: ['#DFF2DF', '#ADD1B1'], purple: ['#EDE3FA', '#C9B5E2'],
    };
    const en = {
      title: 'Sticky notes', subtitle: 'Little thoughts, kept close.', add: 'New note', search: 'Search notes…',
      empty: 'No notes yet', emptyHint: 'Capture your first idea on the wall.', noResults: 'No matching notes', noResultsHint: 'Try a different search.',
      placeholder: 'Write something worth remembering…', titlePlaceholder: 'Note title', delete: 'Delete note', confirmDelete: 'Delete this note? This cannot be undone.',
      pin: 'Pin note', unpin: 'Unpin note', color: 'Note color', saved: 'Saved locally', saving: 'Saving…', count: '{count} notes', untitled: 'Untitled note', closeSearch: 'Clear search',
      expand: 'Full-screen editor', closeEditor: 'Done', textMode: 'Text', todoMode: 'To-do list', addTodo: 'Add item', todoPlaceholder: 'What needs to be done?',
      removeTodo: 'Remove item', toggleTodo: 'Toggle completed', progress: '{done}/{total} done', editorTitle: 'Edit note', editorHint: 'Esc to finish',
      moveNote: 'Drag onto another note to swap places; arrow keys swap order',
      moveTodo: 'Drag to reorder; focus and use arrow keys',
    };
    const zh = {
      title: '便签墙', subtitle: '把零碎灵感，贴在随手可见的地方。', add: '新建便签', search: '搜索便签…',
      empty: '墙上还没有便签', emptyHint: '写下第一个想法，让它在这里停留。', noResults: '没有找到相关便签', noResultsHint: '换个关键词试试吧。',
      placeholder: '记录值得留下的想法…', titlePlaceholder: '便签标题', delete: '删除便签', confirmDelete: '确定删除这张便签吗？此操作无法撤销。',
      pin: '置顶便签', unpin: '取消置顶', color: '便签颜色', saved: '已保存到本机', saving: '正在保存…', count: '{count} 张便签', untitled: '无标题便签', closeSearch: '清除搜索',
      expand: '全屏编辑', closeEditor: '完成', textMode: '文本', todoMode: '待办事项', addTodo: '添加事项', todoPlaceholder: '要做点什么？',
      removeTodo: '删除事项', toggleTodo: '切换完成状态', progress: '已完成 {done}/{total}', editorTitle: '编辑便签', editorHint: 'Esc 退出',
      moveNote: '拖到其他便签上交换位置；方向键交换顺序',
      moveTodo: '拖动调整顺序；聚焦后可用方向键',
    };
    const css = `
      .dsn-wall{height:100%;min-height:0;overflow:auto;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:34px 40px 48px;box-sizing:border-box}
      .dsn-inner{max-width:1160px;margin:0 auto}.dsn-head{display:flex;align-items:flex-start;justify-content:space-between;gap:24px;margin-bottom:26px}
      .dsn-title{font-size:26px;font-weight:650;letter-spacing:-.4px;margin:0 0 8px}.dsn-subtitle{font-size:14px;color:var(--dsw-alias-label-secondary);margin:0}
      .dsn-add{display:inline-flex;align-items:center;gap:7px;border:0;border-radius:9px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font-size:14px;font-weight:550;padding:10px 17px;cursor:pointer;white-space:nowrap}
      .dsn-add:hover{filter:brightness(1.06)}.dsn-add:active{transform:translateY(1px)}.dsn-wall button:focus-visible,.dsn-wall input:focus-visible,.dsn-wall textarea:focus-visible,.dsn-fullscreen button:focus-visible,.dsn-fullscreen input:focus-visible,.dsn-fullscreen textarea:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
      .dsn-tools{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:22px}.dsn-search{position:relative;max-width:340px;flex:1}
      .dsn-search svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-secondary);pointer-events:none}
      .dsn-search input{box-sizing:border-box;width:100%;height:38px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);padding:0 34px 0 36px;font-size:13px}
      .dsn-search input::placeholder,.dsn-note input::placeholder,.dsn-note textarea::placeholder,.dsn-fullscreen input::placeholder,.dsn-fullscreen textarea::placeholder{color:var(--dsw-alias-label-secondary)}
      .dsn-clear{position:absolute;right:5px;top:5px;width:28px;height:28px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;border-radius:5px;font-size:17px}
      .dsn-meta{font-size:12px;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;gap:7px}.dsn-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary)}
      .dsn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));grid-auto-rows:var(--dsn-card-h,248px);gap:18px;align-items:stretch}.dsn-note[data-droptarget=true]{outline:2px dashed var(--dsw-alias-brand-primary);outline-offset:3px}
      .dsn-drag-handle{display:flex;align-items:center;justify-content:center;width:22px;height:22px;flex:0 0 22px;border:0;border-radius:5px;background:transparent;color:inherit;opacity:.5;cursor:grab;touch-action:none;user-select:none;padding:3px}.dsn-drag-handle:hover{opacity:1;background:rgba(255,255,255,.32)}.dsn-drag-handle:active{cursor:grabbing}.dsn-note[data-dragging=true]{z-index:5;box-shadow:0 14px 34px rgba(0,0,0,.2);transition:none}.dsn-note[data-dragging=true] .dsn-drag-handle{opacity:1}
      .dsn-note{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;min-width:0;overflow:hidden;border-radius:4px 12px 4px 4px;padding:16px 16px 11px;box-sizing:border-box;box-shadow:0 3px 12px rgba(0,0,0,.09);border-top:1px solid var(--note-edge);border-right:1px solid var(--note-edge);color:#423A2D;transition:box-shadow .14s ease}
      .dsn-note:hover{box-shadow:0 7px 18px rgba(0,0,0,.12)}.dsn-note:before{content:'';position:absolute;left:16px;right:16px;top:0;height:3px;background:var(--note-edge);border-radius:0 0 3px 3px;opacity:.72}
      .dsn-title-input{width:100%;min-width:0;flex:1 1 auto;border:0;background:transparent;color:inherit;font-family:inherit;font-size:16px;font-weight:650;line-height:1.45;padding:1px 0 6px;box-sizing:border-box}.dsn-note-title{display:flex;align-items:flex-start;gap:4px;flex:0 0 auto}.dsn-note-title .dsn-pin{position:static;flex:0 0 auto;margin-top:-5px}
      .dsn-title-input:focus,.dsn-text-input:focus,.dsn-todo-input:focus{outline:none}.dsn-text-input{display:block;width:100%;flex:1 1 auto;min-height:0;resize:none;overflow-y:auto;overscroll-behavior:contain;border:0;background:transparent;color:inherit;font-family:inherit;font-size:14px;line-height:1.7;padding:2px 2px 2px 0;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:rgba(78,62,32,.28) transparent}
      .dsn-text-input::-webkit-scrollbar,.dsn-todos::-webkit-scrollbar{width:8px;height:8px}.dsn-text-input::-webkit-scrollbar-thumb,.dsn-todos::-webkit-scrollbar-thumb{background:rgba(78,62,32,.22);border-radius:99px}.dsn-text-input::-webkit-scrollbar-thumb:hover,.dsn-todos::-webkit-scrollbar-thumb:hover{background:rgba(78,62,32,.38)}
      .dsn-pin{position:absolute;right:12px;top:12px;border:0;background:transparent;color:inherit;opacity:.42;cursor:pointer;padding:5px;border-radius:5px;display:flex}.dsn-pin:hover,.dsn-pin[data-pinned=true]{opacity:1;background:rgba(255,255,255,.32)}
      .dsn-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:0 0 auto;border-top:1px solid rgba(80,65,35,.12);margin-top:10px;padding-top:9px}
      .dsn-palette{display:flex;gap:6px}.dsn-color{width:17px;height:17px;padding:0;border-radius:50%;border:2px solid transparent;box-shadow:inset 0 0 0 1px rgba(60,45,20,.13);cursor:pointer;box-sizing:border-box}.dsn-color[data-active=true]{outline:2px solid #6D5B3B;outline-offset:1px}
      .dsn-card-actions{display:flex;gap:2px}.dsn-icon-button{display:flex;align-items:center;border:0;background:transparent;color:inherit;opacity:.5;cursor:pointer;padding:4px;border-radius:5px}.dsn-icon-button:hover{opacity:1;background:rgba(255,255,255,.32)}
      .dsn-format{display:flex;gap:4px;margin:0 0 8px;flex:0 0 auto}.dsn-format button{border:0;border-radius:5px;background:transparent;color:inherit;opacity:.55;font-size:11px;padding:4px 8px;cursor:pointer}.dsn-format button[data-active=true]{background:rgba(255,255,255,.4);opacity:1;font-weight:600}
      .dsn-todos{display:flex;flex-direction:column;gap:4px;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-right:2px;scrollbar-width:thin;scrollbar-color:rgba(78,62,32,.28) transparent}.dsn-todo-row{display:flex;align-items:center;gap:6px;min-width:0}.dsn-todo-row[data-droptarget=true]{outline:2px dashed var(--dsw-alias-brand-primary);outline-offset:2px;border-radius:5px}.dsn-todo-row[data-dragging=true]{opacity:.85;box-shadow:0 6px 16px rgba(0,0,0,.15);border-radius:5px}
      .dsn-todo-drag{display:flex;align-items:center;flex:0 0 auto;width:16px;height:16px;border:0;background:transparent;color:inherit;opacity:.35;cursor:grab;touch-action:none;user-select:none;padding:2px;border-radius:4px}.dsn-todo-drag:hover,.dsn-todo-row[data-dragging=true] .dsn-todo-drag{opacity:1}.dsn-todo-drag:active{cursor:grabbing}.dsn-todo-check{width:15px;height:15px;min-width:15px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
      .dsn-todo-input{min-width:0;flex:1;border:0;background:transparent;color:inherit;font-family:inherit;font-size:14px;font-weight:400;padding:4px 0}.dsn-todo-input[data-done=true]{text-decoration:line-through;opacity:.55}
      .dsn-editor-body .dsn-todo-drag{width:18px;height:18px;padding:3px}
      .dsn-todo-remove{display:flex;border:0;background:transparent;color:inherit;opacity:0;cursor:pointer;padding:3px;border-radius:4px}.dsn-todo-row:hover .dsn-todo-remove,.dsn-todo-remove:focus-visible{opacity:.65}.dsn-add-todo{align-self:flex-start;border:0;background:transparent;color:inherit;opacity:.65;font-size:12px;padding:5px 0;cursor:pointer}.dsn-add-todo:hover{opacity:1}.dsn-progress{font-size:11px;opacity:.6;margin-top:5px}
      .dsn-empty{text-align:center;padding:90px 20px;color:var(--dsw-alias-label-secondary)}.dsn-empty svg{color:var(--dsw-alias-brand-primary);margin-bottom:18px}.dsn-empty h2{font-size:18px;font-weight:550;color:var(--dsw-alias-label-primary);margin:0 0 8px}.dsn-empty p{font-size:14px;margin:0}
      dialog.dsn-fullscreen{position:fixed;inset:0;width:100%;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--dsw-alias-bg-layer-2,var(--dsw-alias-bg-base));color:var(--dsw-alias-label-primary);overflow:hidden;overscroll-behavior:contain}
      dialog.dsn-fullscreen:not([open]){display:none}dialog.dsn-fullscreen::backdrop{background:rgba(0,0,0,.42)}
      .dsn-editor-shell{display:flex;flex-direction:column;height:100%;box-sizing:border-box;padding:26px 36px 28px;max-width:1040px;margin:0 auto}
      .dsn-editor-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex:0 0 auto;max-width:820px;width:100%;margin:0 auto 18px;padding-bottom:12px;border-bottom:1px solid var(--dsw-alias-border-l1)}.dsn-editor-heading{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--dsw-alias-label-secondary)}.dsn-editor-dot{width:10px;height:10px;border-radius:3px;border:1px solid;box-sizing:border-box;flex:0 0 auto}.dsn-editor-hint{font-size:12px;opacity:.8;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;padding:1px 6px;font-variant-numeric:tabular-nums}.dsn-done{border:0;border-radius:8px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);padding:9px 24px;font-size:14px;cursor:pointer}
      .dsn-editor-body{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;width:100%;max-width:820px;margin:0 auto}
      .dsn-editor-body .dsn-title-input{flex:0 0 auto;font-size:28px;font-weight:650;padding:6px 0 14px}.dsn-editor-body .dsn-format{gap:8px;margin-bottom:14px}.dsn-editor-body .dsn-format button{font-size:14px;padding:8px 15px;border:1px solid var(--dsw-alias-border-l1);opacity:.75}.dsn-editor-body .dsn-format button[data-active=true]{background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-brand-primary)}
      .dsn-editor-body .dsn-text-input{font-size:17px;line-height:1.85;min-height:0;flex:1 1 auto;padding:4px 6px 4px 0;scrollbar-color:var(--dsw-alias-border-l1) transparent}.dsn-editor-body .dsn-text-input::-webkit-scrollbar-thumb,.dsn-editor-body .dsn-todos::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l1)}
      .dsn-editor-body .dsn-todos{gap:10px;flex:1 1 auto;min-height:0;overflow-y:auto;padding-right:4px}.dsn-editor-body .dsn-todo-row{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:10px 13px}.dsn-editor-body .dsn-todo-input{font-size:17px;padding:5px}.dsn-editor-body .dsn-todo-remove{opacity:.55;padding:6px}.dsn-editor-body .dsn-add-todo{font-size:14px;padding:12px 0;flex:0 0 auto}.dsn-editor-body .dsn-progress{font-size:13px;margin-top:10px;color:var(--dsw-alias-label-secondary);flex:0 0 auto}
      @media(max-width:680px){.dsn-wall{padding:24px 20px 36px}.dsn-head{gap:14px}.dsn-title{font-size:23px}.dsn-subtitle{font-size:13px}.dsn-grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));grid-auto-rows:236px;gap:14px}.dsn-add{padding:9px 12px}.dsn-tools{align-items:flex-start;flex-direction:column;gap:10px}.dsn-search{max-width:none;width:100%}.dsn-editor-shell{padding:18px 20px 24px}.dsn-editor-body .dsn-title-input{font-size:24px}}
    `;
    function newId() { return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
    function normalizeTodos(value) {
      return Array.isArray(value) ? value.filter(item => item && typeof item === 'object').map(item => ({ id: String(item.id || newId()), text: String(item.text || ''), done: Boolean(item.done) })) : [];
    }
    function readNotes() {
      try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        return Array.isArray(value) ? value.filter(n => n && typeof n.id === 'string').map(n => ({
          id: n.id, title: String(n.title || ''), text: String(n.text || ''), todos: normalizeTodos(n.todos), format: n.format === 'todo' ? 'todo' : 'text',
          color: colors[n.color] ? n.color : 'yellow', pinned: Boolean(n.pinned), updatedAt: Number(n.updatedAt) || Date.now(), dragging: false,
        })) : [];
      } catch { return []; }
    }
    function Icon({ name, size = 18 }) {
      const paths = {
        plus: 'M12 5v14M5 12h14', search: 'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm6-2 4 4',
        pin: 'm15 4 5 5-3 1-3 5-2 2-2-6-6-2 2-2 5-3 1-3Zm-5 9-5 6',
        trash: 'M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6', close: 'm6 6 12 12M6 18 18 6',
        expand: 'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
        move: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
      };
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: paths[name] }));
    }
    function SidebarIcon({ size }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 18 18', fill: 'none', stroke: 'currentColor', strokeWidth: 1.15, strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: 'M3 2.5h12v10l-4 4H3z' }), h('path', { d: 'M11 16.5v-4h4M6 6h6M6 9h4' }));
    }
    function FormatSwitch({ note, update, t }) {
      const change = format => {
        if (format === note.format) return;
        if (format === 'todo') {
          const todos = note.text !== note.todos.map(item => item.text).join('\n')
            ? note.text.split('\n').filter(line => line.trim()).map(text => ({ id: newId(), text, done: false }))
            : note.todos;
          update(note.id, { format, todos });
        } else update(note.id, { format, text: note.todos.map(item => item.text).join('\n') });
      };
      return h('div', { className: 'dsn-format', role: 'group', 'aria-label': t('todoMode') },
        h('button', { type: 'button', 'data-active': note.format === 'text', 'aria-pressed': note.format === 'text', onClick: () => change('text') }, t('textMode')),
        h('button', { type: 'button', 'data-active': note.format === 'todo', 'aria-pressed': note.format === 'todo', onClick: () => change('todo') }, t('todoMode')));
    }
    function TodoList({ note, update, t }) {
      const dragRef = React.useRef(null);
      const patch = (id, value) => update(note.id, { todos: note.todos.map(item => item.id === id ? { ...item, ...value } : item) });
      const swapTodos = (fromId, toId) => {
        if (fromId === toId) return;
        update(note.id, {
          todos: (() => {
            const from = note.todos.findIndex(item => item.id === fromId);
            const to = note.todos.findIndex(item => item.id === toId);
            if (from < 0 || to < 0) return note.todos;
            const swapped = [...note.todos];
            [swapped[from], swapped[to]] = [swapped[to], swapped[from]];
            return swapped;
          })(),
          todoDrag: undefined, todoDrop: undefined,
        });
      };
      const clearDrag = () => { if (note.todoDrag || note.todoDrop) update(note.id, { todoDrag: undefined, todoDrop: undefined }); };
      const todoStart = (event, item) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = { id: item.id, pointerId: event.pointerId, target: null };
        update(note.id, { todoDrag: item.id });
      };
      const todoMove = event => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        let target = null;
        for (const node of event.currentTarget.closest('.dsn-todos')?.querySelectorAll('.dsn-todo-row') || []) {
          if (node.dataset.todoId === drag.id) continue;
          const rect = node.getBoundingClientRect();
          if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) { target = node.dataset.todoId || null; break; }
        }
        drag.target = target;
        if (note.todoDrag !== drag.id || note.todoDrop !== (target || undefined)) update(note.id, { todoDrag: drag.id, todoDrop: target || undefined });
      };
      const todoEnd = event => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        const target = drag.target;
        if (target) swapTodos(drag.id, target); else clearDrag();
      };
      const todoKeyboard = (event, item) => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        const index = note.todos.findIndex(todo => todo.id === item.id);
        const neighbor = note.todos[index + (event.key === 'ArrowUp' ? -1 : 1)];
        if (neighbor) swapTodos(item.id, neighbor.id);
      };
      const done = note.todos.filter(item => item.done).length;
      return h(React.Fragment, null,
        h('div', { className: 'dsn-todos' }, note.todos.map(item => h('div', { className: 'dsn-todo-row', key: item.id, 'data-todo-id': item.id, 'data-dragging': note.todoDrag === item.id, 'data-droptarget': note.todoDrop === item.id },
          h('button', { type: 'button', className: 'dsn-todo-drag', title: t('moveTodo'), 'aria-label': `${t('moveTodo')}: ${item.text}`, onPointerDown: event => todoStart(event, item), onPointerMove: todoMove, onPointerUp: todoEnd, onPointerCancel: todoEnd, onLostPointerCapture: todoEnd, onKeyDown: event => todoKeyboard(event, item) }, h(Icon, { name: 'move', size: 12 })),
          h('input', { type: 'checkbox', className: 'dsn-todo-check', checked: item.done, title: t('toggleTodo'), 'aria-label': `${t('toggleTodo')}: ${item.text}`, onChange: e => patch(item.id, { done: e.target.checked }) }),
          h('input', { className: 'dsn-todo-input', 'data-done': item.done, value: item.text, maxLength: 1000, placeholder: t('todoPlaceholder'), onChange: e => patch(item.id, { text: e.target.value }) }),
          h('button', { type: 'button', className: 'dsn-todo-remove', title: t('removeTodo'), 'aria-label': t('removeTodo'), onClick: () => update(note.id, { todos: note.todos.filter(todo => todo.id !== item.id) }) }, h(Icon, { name: 'close', size: 14 }))))),
        h('button', { type: 'button', className: 'dsn-add-todo', onClick: () => update(note.id, { todos: [...note.todos, { id: newId(), text: '', done: false }] }) }, `＋ ${t('addTodo')}`),
        note.todos.length > 0 && h('div', { className: 'dsn-progress' }, t('progress').replace('{done}', done).replace('{total}', note.todos.length)));
    }
    function NoteBody({ note, update, t }) {
      return note.format === 'todo' ? h(TodoList, { note, update, t }) : h('textarea', { className: 'dsn-text-input', value: note.text, maxLength: 5000, placeholder: t('placeholder'), 'aria-label': note.title || t('untitled'), onChange: e => update(note.id, { text: e.target.value }) });
    }
    function Note({ note, update, remove, expand, moveStart, move, moveEnd, moveKeyboard, t }) {
      const palette = colors[note.color] || colors.yellow;
      return h('article', { className: 'dsn-note', 'data-id': note.id, 'data-dragging': note.dragging || false, 'data-droptarget': note.droptarget || false, style: { backgroundColor: palette[0], '--note-edge': palette[1], transform: note.dragging ? `translate(${note.dx || 0}px, ${note.dy || 0}px)` : undefined } },
        h('div', { className: 'dsn-note-title' },
          h('button', { type: 'button', className: 'dsn-drag-handle', title: t('moveNote'), 'aria-label': `${t('moveNote')}: ${note.title || t('untitled')}`, onPointerDown: event => moveStart(event, note), onPointerMove: move, onPointerUp: moveEnd, onPointerCancel: moveEnd, onLostPointerCapture: moveEnd, onKeyDown: event => moveKeyboard(event, note) }, h(Icon, { name: 'move', size: 14 })),
          h('input', { className: 'dsn-title-input', value: note.title, maxLength: 80, placeholder: t('titlePlaceholder'), 'aria-label': t('titlePlaceholder'), onChange: e => update(note.id, { title: e.target.value }) }),
          h('button', { type: 'button', className: 'dsn-pin', 'data-pinned': note.pinned, title: t(note.pinned ? 'unpin' : 'pin'), 'aria-label': t(note.pinned ? 'unpin' : 'pin'), 'aria-pressed': note.pinned, onClick: () => update(note.id, { pinned: !note.pinned }) }, h(Icon, { name: 'pin', size: 15 }))),
        h(FormatSwitch, { note, update, t }), h(NoteBody, { note, update, t }),
        h('div', { className: 'dsn-foot' },
          h('div', { className: 'dsn-palette', role: 'group', 'aria-label': t('color') }, Object.entries(colors).map(([name, value]) => h('button', { key: name, type: 'button', className: 'dsn-color', 'data-active': note.color === name, style: { backgroundColor: value[0] }, title: t('color'), 'aria-label': `${t('color')}: ${name}`, 'aria-pressed': note.color === name, onClick: () => update(note.id, { color: name }) }))),
          h('div', { className: 'dsn-card-actions' },
            h('button', { type: 'button', className: 'dsn-icon-button', title: t('expand'), 'aria-label': t('expand'), onClick: () => expand(note.id) }, h(Icon, { name: 'expand', size: 16 })),
            h('button', { type: 'button', className: 'dsn-icon-button', title: t('delete'), 'aria-label': t('delete'), onClick: () => { if (window.confirm(t('confirmDelete'))) remove(note.id); } }, h(Icon, { name: 'trash', size: 16 })))));
    }
    function FullScreenEditor({ note, update, close, t }) {
      const dialogRef = React.useRef(null);
      const titleRef = React.useRef(null);
      React.useEffect(() => {
        const dialog = dialogRef.current;
        const previous = document.activeElement;
        let modal = false;
        try {
          if (dialog && typeof dialog.showModal === 'function') { dialog.showModal(); modal = true; }
        } catch { modal = false; }
        if (dialog && !modal) dialog.setAttribute('open', '');
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const focusFrame = requestAnimationFrame(() => { try { const input = titleRef.current; if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); } } catch {} });
        const onKey = event => { if (event.key !== 'Escape' || event.defaultPrevented) return; event.preventDefault(); close(); };
        document.addEventListener('keydown', onKey);
        return () => {
          cancelAnimationFrame(focusFrame);
          document.removeEventListener('keydown', onKey);
          document.body.style.overflow = previousOverflow;
          try { if (modal && dialog && dialog.open) dialog.close(); } catch {}
          try { previous?.focus?.(); } catch {}
        };
      }, [close]);
      return h('dialog', { ref: dialogRef, className: 'dsn-fullscreen', role: 'dialog', 'aria-label': t('editorTitle'), onCancel: event => { event.preventDefault(); close(); } },
        h('div', { className: 'dsn-editor-shell' },
          h('header', { className: 'dsn-editor-top' },
            h('span', { className: 'dsn-editor-heading' }, h('span', { className: 'dsn-editor-dot', style: { backgroundColor: (colors[note.color] || colors.yellow)[0], borderColor: (colors[note.color] || colors.yellow)[1] } }), t('editorTitle'), h('span', { className: 'dsn-editor-hint' }, t('editorHint'))),
            h('button', { type: 'button', className: 'dsn-done', onClick: close }, t('closeEditor'))),
          h('div', { className: 'dsn-editor-body' },
            h('input', { ref: titleRef, className: 'dsn-title-input', value: note.title, maxLength: 80, placeholder: t('titlePlaceholder'), 'aria-label': t('titlePlaceholder'), onChange: e => update(note.id, { title: e.target.value }) }),
            h(FormatSwitch, { note, update, t }),
            h(NoteBody, { note, update, t }))));
    }
    function Empty({ t, filtered }) { return h('div', { className: 'dsn-empty' }, h(SidebarIcon, { size: 44 }), h('h2', null, t(filtered ? 'noResults' : 'empty')), h('p', null, t(filtered ? 'noResultsHint' : 'emptyHint'))); }
    function Wall({ t }) {
      const [notes, setNotes] = React.useState(readNotes);
      const [query, setQuery] = React.useState('');
      const [saved, setSaved] = React.useState(true);
      const [editingId, setEditingId] = React.useState(null);
      const dragRef = React.useRef(null);
      React.useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.map(({ dragging, dx, dy, droptarget, todoDrag, todoDrop, ...note }) => note))); setSaved(true); } catch { setSaved(false); } }, [notes]);
      const add = () => { setNotes(items => [{ id: newId(), title: '', text: '', todos: [], format: 'text', color: 'yellow', pinned: false, updatedAt: Date.now(), dragging: false }, ...items]); setQuery(''); };
      const update = (id, patch) => setNotes(items => items.map(n => n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n));
      const remove = id => setNotes(items => items.filter(n => n.id !== id));
      const close = React.useCallback(() => setEditingId(null), []);
      const swap = (fromId, toId) => setNotes(items => {
        const from = items.findIndex(item => item.id === fromId);
        const to = items.findIndex(item => item.id === toId);
        if (from < 0 || to < 0 || from === to) return items;
        const swapped = [...items];
        [swapped[from], swapped[to]] = [swapped[to], swapped[from]];
        return swapped;
      });
      const moveStart = (event, note) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = { id: note.id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, target: null };
        setNotes(items => items.map(item => item.id === note.id ? { ...item, dragging: true, dx: 0, dy: 0 } : item));
      };
      const move = event => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        let target = null;
        for (const node of document.querySelectorAll('.dsn-note')) {
          if (node.dataset.id === drag.id) continue;
          const rect = node.getBoundingClientRect();
          if (event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom) { target = node.dataset.id || null; break; }
        }
        drag.target = target;
        setNotes(items => items.map(item => item.id === drag.id ? { ...item, dx, dy } : { ...item, droptarget: item.id === target }));
      };
      const moveEnd = event => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        const target = drag.target;
        setNotes(items => items.map(item => ({ ...item, dragging: false, dx: 0, dy: 0, droptarget: false })));
        if (target) swap(drag.id, target);
      };
      const needle = query.trim().toLocaleLowerCase();
      const visible = notes.filter(n => !needle || `${n.title}\n${n.text}\n${n.todos.map(item => item.text).join('\n')}`.toLocaleLowerCase().includes(needle)).sort((a, b) => Number(b.pinned) - Number(a.pinned));
      const editing = notes.find(note => note.id === editingId);
      const moveKeyboard = (event, note) => {
        const steps = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
        const step = steps[event.key];
        if (!step) return;
        event.preventDefault();
        const index = visible.findIndex(item => item.id === note.id);
        const neighbor = visible[index + step];
        if (neighbor) swap(note.id, neighbor.id);
      };
      return h(React.Fragment, null, h('style', null, css),
        h('main', { className: 'dsn-wall' }, h('div', { className: 'dsn-inner' },
          h('header', { className: 'dsn-head' }, h('div', null, h('h1', { className: 'dsn-title' }, t('title')), h('p', { className: 'dsn-subtitle' }, t('subtitle'))), h('button', { type: 'button', className: 'dsn-add', onClick: add }, h(Icon, { name: 'plus', size: 17 }), t('add'))),
          h('div', { className: 'dsn-tools' },
            h('div', { className: 'dsn-search' }, h(Icon, { name: 'search', size: 16 }), h('input', { value: query, placeholder: t('search'), 'aria-label': t('search'), onChange: e => setQuery(e.target.value) }), query && h('button', { type: 'button', className: 'dsn-clear', title: t('closeSearch'), 'aria-label': t('closeSearch'), onClick: () => setQuery('') }, '×')),
            h('div', { className: 'dsn-meta' }, h('span', null, t('count').replace('{count}', notes.length)), h('span', null, '·'), h('span', { className: 'dsn-dot' }), h('span', null, t(saved ? 'saved' : 'saving')))),
          visible.length ? h('div', { className: 'dsn-grid' }, visible.map(note => h(Note, { key: note.id, note, update, remove, expand: setEditingId, moveStart, move, moveEnd, moveKeyboard, t }))) : h(Empty, { t, filtered: Boolean(needle) }))),
        editing && h(FullScreenEditor, { note: editing, update, close, t }));
    }
    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'sticky-note-locales');
        ctx.slots.inject('main', () => {
          const unregisterMain = ctx.slots.register({ name: 'main', key: PANEL, locale: NS }, Wall);
          const unregisterSidebar = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: PANEL, order: 20, locale: NS, label: () => ctx.locale.bind(NS)('title') }, SidebarIcon));
          return () => { unregisterSidebar(); unregisterMain(); };
        });
      },
    };
  },
});
