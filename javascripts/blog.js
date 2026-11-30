(function () {
    const allCheckbox   = document.getElementById('filter-all');
    const tagCheckboxes = document.querySelectorAll('.state-switch:not(#filter-all)');
    const labels        = document.querySelectorAll('.filter-tag');
    const cards         = document.querySelectorAll('.post-card');
    const noResult      = document.getElementById('noResult');

    // 根据当前选中集合过滤
    function applyFilter() {
        // 收集被选中的标签（不含 All）
        const selected = [];
        tagCheckboxes.forEach(cb => {
            if (cb.checked) {
                // 从 id 里取标签名：filter-2026 → 2026
                selected.push(cb.id.replace('filter-', ''));
            }
        });

        // 判断每张卡片是否显示
        let visibleCount = 0;
        cards.forEach(card => {
            const tags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
            // 无选中标签（即 All 状态）→ 全显示
            // 否则：卡片 tag 与 selected 有交集才显示
            const show = selected.length === 0 || tags.some(t => selected.includes(t));
            card.style.display = show ? '' : 'none';
            if (show) visibleCount++;
        });

        // 无结果提示
        noResult.style.display = visibleCount === 0 ? 'block' : 'none';

        // 高亮标签
        labels.forEach(label => {
            const forId = label.getAttribute('for');
            const cb = document.getElementById(forId);
            label.classList.toggle('is-active', cb && cb.checked);
        });
    }

    // All 按钮：点击时清空其它标签
    allCheckbox.addEventListener('change', () => {
        if (allCheckbox.checked) {
            tagCheckboxes.forEach(cb => { cb.checked = false; });
        }
        // 若取消 All 且其它都没选，则自动回到 All
        ensureAtLeastOne();
        applyFilter();
    });

    // 其它标签：点击时取消 All
    tagCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            if (cb.checked) {
                allCheckbox.checked = false;
            }
            ensureAtLeastOne();
            applyFilter();
        });
    });

    // 保证至少有一个被选中（避免全空状态无意义）
    function ensureAtLeastOne() {
        const anyTagChecked = Array.from(tagCheckboxes).some(cb => cb.checked);
        if (!anyTagChecked && !allCheckbox.checked) {
            allCheckbox.checked = true;
        }
    }

    // 初始应用
    applyFilter();
})();