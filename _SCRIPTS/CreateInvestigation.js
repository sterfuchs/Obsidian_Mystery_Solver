module.exports = async (params) => {
    const { quickAddApi, app } = params;

    // Prompt for Title
    const title = await quickAddApi.inputPrompt("Enter Mystery Title:");
    if (!title) return;

    const basePath = `Library/${title}`;

    // Create Base Folder
    if (!app.vault.getAbstractFileByPath(basePath)) {
        await app.vault.createFolder(basePath);
    }

    // Create Subfolders
    const subfolders = [
        "Characters and Suspects",
        "Clues and Evidence",
        "Hypotheses",
        "Reading Sessions",
        "Timelines"
    ];

    for (const folder of subfolders) {
        const subPath = `${basePath}/${folder}`;
        if (!app.vault.getAbstractFileByPath(subPath)) {
            await app.vault.createFolder(subPath);
        }
    }

    // Create Main File 
    const filePath = `${basePath}/${title}.md`;

    if (app.vault.getAbstractFileByPath(filePath)) {
        new Notice("Mystery file already exists!");
        return;
    }

    const createdFile = await app.vault.create(filePath, "");

    // 5. Open new file
    await app.workspace.getLeaf(false).openFile(createdFile);
}
