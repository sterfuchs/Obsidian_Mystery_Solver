module.exports = async (params) => {
    const { quickAddApi, app } = params;

    // Get active file
    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("No active file!");
        return;
    }

    // Check if it's a book dashboard file (has 'book' tag)
    const fileCache = app.metadataCache.getFileCache(activeFile);
    const tags = fileCache?.frontmatter?.tags || [];

    if (!tags.includes('book')) {
        new Notice("This doesn't appear to be a book dashboard file. Make sure it has the 'book' tag.");
        return;
    }

    const status = fileCache?.frontmatter?.status;
    if (status !== 'Finished') {
        new Notice("Book status is not 'Finished'. Update the status to Finished before closing the case.");
        return;
    }

    // Get book title
    const bookTitle = activeFile.basename;

    // Prompt for culprit
    const culprit = await quickAddApi.inputPrompt("Who was the culprit?");
    if (!culprit) return;

    // Create case closed file in same folder
    const bookFolder = activeFile.parent.path;
    const closedFilePath = `${bookFolder}/Case Closed - ${bookTitle}.md`;

    // Check if already exists
    if (app.vault.getAbstractFileByPath(closedFilePath)) {
        new Notice("Case Closed file already exists!");
        const existingFile = app.vault.getAbstractFileByPath(closedFilePath);
        await app.workspace.getLeaf(false).openFile(existingFile);
        return;
    }

    // Load template
    const templatePath = "_TEMPLATES/Case Closed - Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Case Closed Template not found!");
        return;
    }

    let templateContent = await app.vault.read(templateFile);

    // Replace the culprit placeholder
    templateContent = templateContent.replace('[[Suspect Name]]', `[[${culprit}]]`);

    const createdFile = await app.vault.create(closedFilePath, templateContent);

    // Open the file
    await app.workspace.getLeaf(false).openFile(createdFile);
    new Notice(`✓ Case closed: ${bookTitle}`);
}
