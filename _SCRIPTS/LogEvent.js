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

    // 1. Prompt for Event Name
    const name = await quickAddApi.inputPrompt("Enter Event Title (e.g. 'Murder at 9pm'):");
    if (!name) return;

    // 2. Find or create Timelines folder
    const timelinesFolder = `${bookFolder.path}/Timelines`;
    if (!app.vault.getAbstractFileByPath(timelinesFolder)) {
        await app.vault.createFolder(timelinesFolder);
    }

    const filePath = `${timelinesFolder}/${name}.md`;

    // 3. Check if file exists
    if (app.vault.getAbstractFileByPath(filePath)) {
        new Notice("Event already exists!");
        return;
    }

    // 4. Load and apply template
    const templatePath = "_TEMPLATES/Event - Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Event Template not found!");
        return;
    }

    let templateContent = await app.vault.read(templateFile);
    const createdFile = await app.vault.create(filePath, templateContent);

    // 5. Open file
    await app.workspace.getLeaf(false).openFile(createdFile);
    new Notice(`⚐ Event logged: ${name}`);
}
