// Ajoute à chaque bloc de code Prism un bandeau avec le nom du langage
// et un bouton « copier ».
(() => {
    const NOMS = {
        csharp: 'C#', cs: 'C#', php: 'PHP', javascript: 'JavaScript', js: 'JavaScript',
        html: 'HTML', markup: 'HTML', css: 'CSS', sql: 'SQL', bash: 'Bash', shell: 'Shell',
        batch: 'Batch', json: 'JSON', java: 'Java', python: 'Python', xml: 'XML',
        text: 'Texte', texte: 'Texte', url: 'URL', express: 'Express'
    };

    const icone = id => `<svg class="bi" width="16" height="16" aria-hidden="true"><use href="#${id}"/></svg>`;

    document.querySelectorAll('pre[class*="language-"]').forEach(pre => {
        if (pre.closest('.code-block')) return;
        const lang = (pre.className.match(/language-([\w#+-]+)/) || [])[1] || '';
        const nom = NOMS[lang.toLowerCase()] || lang.toUpperCase();

        const bloc = document.createElement('div');
        bloc.className = 'code-block';
        bloc.innerHTML =
            `<div class="code-block-header">
                <span class="code-block-lang"></span>
                <button type="button" class="code-block-copy" title="Copier le code" aria-label="Copier le code">${icone('clipboard')}</button>
            </div>`;
        bloc.querySelector('.code-block-lang').textContent = nom;
        pre.before(bloc);
        bloc.append(pre);

        const bouton = bloc.querySelector('.code-block-copy');
        bouton.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(pre.textContent.trimEnd());
                bouton.innerHTML = icone('check2');
                bouton.title = 'Copié !';
                bouton.classList.add('copied');
            } catch {
                bouton.title = 'Copie impossible';
            }
            setTimeout(() => {
                bouton.innerHTML = icone('clipboard');
                bouton.title = 'Copier le code';
                bouton.classList.remove('copied');
            }, 2000);
        });
    });
})();
