module.exports = async (params) => {
    const { quickAddApi, app } = params;

    // 1. Prompt for Name
    const name = await quickAddApi.inputPrompt("Enter Clue Name:");
    if (!name) return;

    // 2. Determine Folder
    // We want to save it in the same folder as the currently active file
    const activeFile = app.workspace.getActiveFile();
    if (!activeFile) {
        new Notice("No active file! Cannot determine which mystery this belongs to.");
        return;
    }

    const folderPath = activeFile.parent.path;
    const filePath = `${folderPath}/${name}.md`;

    // 3. Create File
    // We rely on Templater's "Folder Templates" to apply the "Clue" template 
    // IF we configured it to trigger on all files in Library?
    // Actually, our templater config only maps "Library" -> "Book Dashboard".
    // We need to explicitly apply the Clue template here or rely on the user.
    // Better: Apply explicitly.

    const templatePath = "_TEMPLATES/Clue - Template.md";
    const templateFile = app.vault.getAbstractFileByPath(templatePath);

    if (!templateFile) {
        new Notice("Clue Template not found!");
        return;
    }

    // Create empty file
    let createdFile;
    try {
        createdFile = await app.vault.create(filePath, "");
    } catch (e) {
        new Notice("File already exists or error creating file.");
        return;
    }

    // 4. Open and Apply Template
    // We open it, then we can use Templater command if we wanted, but let's just use the file content append trick
    // Actually, for maximum reliability with QuickAdd, we usually just let QuickAdd's "Template" action handle this.
    // But since this is a script, we can just append the text.

    let templateContent = await app.vault.read(templateFile);
    await app.vault.modify(createdFile, templateContent);

    // 5. Open it
    await app.workspace.getLeaf(false).openFile(createdFile);
}
