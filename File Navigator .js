// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: magic;
const fm = FileManager.local();
let path = fm.libraryDirectory();
let mode = 0;

function navParent() {
    console.log(path);
    /*
    const prevEnd = path.substring(0, path.length-1).indexOf("/");
      path = path.substring(0, prevEnd);
      */
    const pathAddress = path.split("/");
    pathAddress.pop();
    path = pathAddress.join("/");
    mode = 0;
}

while (true) {
    let a = new Alert()

    a.title = "/" + path + " " + (mode == 0 ? "(dir)" : "(file)");
    a.addCancelAction("Exit");
    a.addAction("⬆️");

    let files;
    try {

        switch (mode) {
            case 0:
                files = fm.listContents(path);
                for (file of files) {
                    a.addAction(file);
                }

                break;
            case 1:
                const content = fm.readString(path);
                a.message = content;

                break;

        }
    } catch (e) {
        navParent();
        continue;
    }

    const selection = await a.presentSheet();

    if (selection < 0) break;
    if (selection == 0) {
        if (path.length > 0) {
            navParent();
        }
    } else {
        //path+=files[selection-1]+"/";
        path = fm.joinPath(path, files[selection - 1]);
        mode = fm.isDirectory(path) ? 0 : 1;
    }
}