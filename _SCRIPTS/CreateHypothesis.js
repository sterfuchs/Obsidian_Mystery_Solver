module.exports = async (params) => {
    const { quickAddApi, app } = params;

    // Get active file to determine book context
    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("No active file! Open a book/case file first.");
        return;
    }

    // Navigate up to find the Library/[Book] folder
    let bookFolder = activeFile.parent;
    while (bookFolder && bookFolder.name !== "Library" && bookFolder.parent) {
        if (bookFolder.parent.name === "Library") break;
        bookFolder = bookFolder.parent;
    }

    if (!bookFolder || bookFolder.name === "Library") {
        new Notice("Cannot determine book folder.");
        return;
    }

    // Prompt for Hypothesis Name
    const name = await quickAddApi.inputPrompt("Enter Theory Title:");
    if (!name) return;

    // Find or create Hypotheses folder
    const hypothesesFolder = `${bookFolder.path}/Hypotheses`;
    if (!app.vault.getAbstractFileByPath(hypothesesFolder)) {
        await app.vault.createFolder(hypothesesFolder);
    }

    const filePath = `${hypothesesFolder}/${name}.md`;

    // Check if file exists
    if (app.vault.getAbstractFileByPath(filePath)) {
        new Notice("Hypothesis already exists!");
        return;
    }

    // Load and apply template
    const templatePath = "_TEMPLATES/Hypothesis – Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Hypothesis Template not found!");
        return;
    }

    let templateContent = await app.vault.read(templateFile);
    const createdFile = await app.vault.create(filePath, templateContent);

    // Open file
    await app.workspace.getLeaf(false).openFile(createdFile);
    new Notice(`※ Theory created: ${name}`);
}
