module.exports = async (params) => {
    const { quickAddApi, app } = params;

    // Get all files in Library
    const libraryFiles = app.vault.getFiles().filter(file =>
        file.path.startsWith('Library/') && file.extension === 'md'
    );

    // Get all suspects
    const suspects = [];
    for (const file of libraryFiles) {
        const cache = app.metadataCache.getFileCache(file);
        const tags = cache?.frontmatter?.tags || [];

        if (tags.includes('suspect') || tags.includes('character')) {
            const name = file.basename;
            const suspicion = cache?.frontmatter?.suspicion_level || 'Unknown';
            const role = cache?.frontmatter?.role || 'Unknown';
            const status = cache?.frontmatter?.status || 'Unknown';

            // Find which book this belongs to
            const pathParts = file.path.split('/');
            const book = pathParts[1] || 'Unknown';

            suspects.push({
                name,
                book,
                suspicion,
                role,
                status,
                path: file.path
            });
        }
    }

    if (suspects.length === 0) {
        new Notice("No suspects found! Add some suspects first.");
        return;
    }

    // Create Global Character Index content
    let content = "# ★ Global Character Index\n\n";
    content += "> [!tip] Overview\n";
    content += "> Complete index of all characters and suspects across all mysteries.\n\n";

    // Group by book
    const suspectsByBook = {};
    for (const suspect of suspects) {
        if (!suspectsByBook[suspect.book]) {
            suspectsByBook[suspect.book] = [];
        }
        suspectsByBook[suspect.book].push(suspect);
    }

    // Generate table for each book
    for (const book in suspectsByBook) {
        content += `## ${book}\n\n`;
        content += "| Name | Role | Suspicion | Status |\n";
        content += "|------|------|-----------|--------|\n";

        for (const s of suspectsByBook[book]) {
            content += `| [[${s.path.replace('.md', '')}\\|${s.name}]] | ${s.role} | ${s.suspicion} | ${s.status} |\n`;
        }
        content += "\n";
    }

    // Update or create the Global Character Index
    const indexPath = "Global Character Index.md";
    const existingFile = app.vault.getAbstractFileByPath(indexPath);

    if (existingFile) {
        await app.vault.modify(existingFile, content);
        new Notice("Global Character Index updated!");
    } else {
        await app.vault.create(indexPath, content);
        new Notice("Global Character Index created!");
    }

    // Open the file
    const indexFile = app.vault.getAbstractFileByPath(indexPath);
    await app.workspace.getLeaf(false).openFile(indexFile);
}
