// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: green; icon-glyph: magic;
const fm = FileManager.local();

const platePath = fm.joinPath(fm.documentsDirectory(), "org.frostco.scriptable.plate.txt");
let plateContent = fm.fileExists(platePath) ? fm.readString(platePath) : "";

while (true) {
    const display = new Alert();
    display.addCancelAction("Exit");
    display.addAction("Add");
    display.addAction("Remove");
    display.title = "Plate 1.0";
    display.message = plateContent ?? "";
    display.addTextField("What to add...")

    const act = await display.presentAlert();

    if (act < 0) break;

    switch (act) {
        case 1:
            const splitContent = plateContent.split("\n");
            splitContent.splice(0, 1);
            plateContent = splitContent.join("\n");
            break;
        case 0:
            const input = display.textFieldValue(0);
            if (input) {
                plateContent = display.textFieldValue(0) + "\n" + plateContent;
            }
            break;

    }
}

fm.writeString(platePath, plateContent);