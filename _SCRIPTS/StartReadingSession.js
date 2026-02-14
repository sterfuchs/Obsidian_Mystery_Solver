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

    // Find or create Reading Sessions folder
    const sessionsFolder = `${bookFolder.path}/Reading Sessions`;
    if (!app.vault.getAbstractFileByPath(sessionsFolder)) {
        await app.vault.createFolder(sessionsFolder);
    }

    // Generate filename with date
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0]; // YYYY-MM-DD
    const timeStr = today.toTimeString().split(' ')[0].substring(0, 5).replace(':', '-'); // HH-MM
    const filename = `Session ${dateStr} ${timeStr}`;
    const filePath = `${sessionsFolder}/${filename}.md`;

    // Check if file exists
    if (app.vault.getAbstractFileByPath(filePath)) {
        new Notice("Session file already exists!");
        const existingFile = app.vault.getAbstractFileByPath(filePath);
        await app.workspace.getLeaf(false).openFile(existingFile);
        return;
    }

    // Load and apply template
    const templatePath = "_TEMPLATES/Reading Session – Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Reading Session Template not found!");
        return;
    }

    let templateContent = await app.vault.read(templateFile);
    const createdFile = await app.vault.create(filePath, templateContent);

    // 5. Open file
    await app.workspace.getLeaf(false).openFile(createdFile);
    new Notice(`▣ Reading session started`);
}
