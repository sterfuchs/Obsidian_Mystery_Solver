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
        new Notice("Cannot determine book folder. Make sure you're in a Library/[Book Name] folder.");
        return;
    }

    // 1. Prompt for Suspect Name
    const name = await quickAddApi.inputPrompt("Enter Suspect Name:");
    if (!name) return;

    // 2. Find or create Characters and Suspects folder
    const suspectsFolder = `${bookFolder.path}/Characters and Suspects`;
    if (!app.vault.getAbstractFileByPath(suspectsFolder)) {
        await app.vault.createFolder(suspectsFolder);
    }

    const filePath = `${suspectsFolder}/${name}.md`;

    // 3. Check if file exists
    if (app.vault.getAbstractFileByPath(filePath)) {
        new Notice("Suspect file already exists!");
        const existingFile = app.vault.getAbstractFileByPath(filePath);
        await app.workspace.getLeaf(false).openFile(existingFile);
        return;
    }

    // 4. Load and apply template
    const templatePath = "_TEMPLATES/Suspect - Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Suspect Template not found!");
        return;
    }

    let templateContent = await app.vault.read(templateFile);
    const createdFile = await app.vault.create(filePath, templateContent);

    // 5. Open file
    await app.workspace.getLeaf(false).openFile(createdFile);
    new Notice(`★ Suspect added: ${name}`);
}
