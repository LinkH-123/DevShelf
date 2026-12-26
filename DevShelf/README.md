# DevShelf

A bilingual personal library for learning frontend development by reading, editing and rebuilding working examples. The browser app uses vanilla HTML, CSS and JavaScript. It makes no AI calls. There is no CSS generator.

## Start here

1. Extract the archive. For the library alone, open **dist/index.html** in a modern browser. The separately supplied **DevShelf.html** is the same app with its dependencies embedded.
2. For consistent storage and a normal web origin, use Node.js 22 or later. In PowerShell, open the extracted folder and run the following command.

   ```powershell
   npm start
   ```

3. Open [DevShelf on your computer](http://127.0.0.1:4180/). Stop the server with Ctrl+C. The server binds to the loopback interface. There are no runtime packages to install.
4. Start with **Learning Roadmap**. Open the first lesson, select an explanation level, edit one line, then recreate the idea without looking at the solution. Check off the lesson and mark the level complete after finishing its project.

## Reading and practice

- Press Ctrl+K or Command+K. Try “How to center a div”, “如何居中”, “querySelector” or a misspelled property. The local index combines names, descriptions, example terms and common intentions.
- HTML has topic, alphabetical and attribute indexes. Attribute listings include global names and wildcard families. Some attributes apply only to certain input types or ARIA roles. The index is a discovery aid, not a conformance checker.
- Use the level buttons for syntax, deeper context or token annotations. Hover over highlighted syntax to inspect recognized terms. The code stays unchanged when the language changes.
- In **Components** or **Website Templates**, select a variation and use **Build from scratch**. Only the rendered target accompanies your empty files. The inspector lets you select a node, explore parent relationships, toggle visibility and disable styles. Reset returns to the source.
- The color tool accepts opaque CSS colors. Press Enter or leave the text field to convert. Contrast is calculated from relative luminance. Font samples depend on local installations.
- Filter a cheat sheet before printing to get just the relevant rows. The shortcut trainer listens while its practice box has focus. Press Escape to leave. Operating systems and browsers can reserve certain combinations.

## Files and editor

The playground runs a preview automatically unless Auto is off. Use Ctrl+Enter or the Run button for a manual run. Stop replaces the frame and disables Auto. The controls include undo, redo, search, replace, file management, a draggable divider, preview size, orientation, full screen and settings. Ctrl+Space opens syntax completion. The arrows on the gutter fold blocks.

Drafts, reading preferences, bookmarks, progress and saved palettes are stored in localStorage under keys starting with `devshelf.`. These are specific to the browser profile and origin. Private browsing, clearing storage, moving from a standalone file to a hosted page or changing origins can make drafts unavailable. Article edits live in the open tab. Choose **Open in Playground** to create a stored project. Export ZIPs regularly. Never enter real passwords, tokens or sensitive data into projects. Local storage is unencrypted.

- Use **Files** to rename, delete, or mark an HTML file as the preview entry. Enter slash-separated paths for nested files. A new folder contains a .gitkeep placeholder.
- With no explicit HTML links, the preview applies project CSS and uses script.js or main.js as the starting script. Add explicit stylesheet and script tags to control loading order. The preview understands local text files, embedded SVG and common relative module imports. It does not bundle arbitrary packages, resolve cycles or implement a web server inside the iframe.
- ZIP export includes the working text files. For an unlinked local draft it also connects missing CSS and script.js references in index.html so the page opens directly. Connected repository exports keep source text as written. To deploy a connected project, write the links in your HTML before committing.
- Student code runs in an opaque-origin sandbox with scripts allowed. A restrictive content policy blocks ordinary remote fetches and external dependencies. The storage examples use in-memory stand-ins cleared on each run. The Fetch lesson uses local JSON. Host an exported project separately to test persistence, media files or a real API. Do not run unfamiliar code. The loop guard is best effort. If a page becomes unresponsive, close the tab and open the dashboard.
- Some HTML topics affect metadata only. They may have no visible output in a frame. Media filenames are placeholders for user-owned media. Sample sign-in forms and shopping carts are frontend exercises with no accounts, payments or outgoing form submissions.

## Optional personal GitHub service

The static app and private preview work without an account. For repository storage, run the supplied Node service and use the app it serves at the same origin. A static GitHub Pages deployment cannot run the credential broker.

1. In GitHub developer settings create a **GitHub App** for personal use. Set its homepage to `http://127.0.0.1:4180/` and callback URL to `http://127.0.0.1:4180/auth/callback`. Disable webhooks if unused. The authorization flow uses the GitHub App web flow with state and PKCE. [GitHub App authorization guide](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app)
2. Request **Contents** read/write and the default metadata access. Install the app on just the desired repositories. For optional private repository creation, enable the additional **Repository creation** write permission when available and set ENABLE_REPO_CREATION=true. If it is unavailable, create the repository in GitHub with an initial README and select it in the app installation. [Repository creation permissions](https://docs.github.com/en/rest/repos/repos#create-a-repository-for-the-authenticated-user)
3. Copy the example configuration, then edit the local .env file in a text editor. Fill in the exact GitHub login, app client ID and client secret from GitHub. Leave the secret on the server. Do not put it under dist or commit it.

   ```powershell
   Copy-Item -LiteralPath .env.example -Destination .env
   node --env-file=.env server/start.js
   ```

4. Open the loopback URL in step 1, choose **Connect GitHub**, and authorize the app. The server exchanges the code, checks the allowed login and uses an HTTP-only session cookie. It stores the access token in process memory for up to two hours. Restarting the server ends sessions. Disconnect clears the server session. Revoke the GitHub App separately to withdraw its installation access.
5. Open a repository from **My Projects** or use the GitHub control in an existing local draft to link it. When linking, confirm which copy will be used for duplicate paths. Review differences, add a commit message, then explicitly confirm the remote write. History restores into the draft and makes a backup first. Switch branches to open independent drafts.
6. A changed remote branch blocks the write. Export the local work, reopen the updated branch in a separate draft, reconcile differences and review the new diff. The commit also binds GitHub’s expected head ID so a race after the first check cannot silently replace another update. [GitHub commit input](https://docs.github.com/en/graphql/reference/commits#createcommitonbranchinput)
7. For personal HTTPS hosting, put the Node service behind a same-machine TLS reverse proxy. Set PUBLIC_ORIGIN to the exact HTTPS origin, preserve the Host header, update the GitHub callback and keep secrets in the host environment. This service is single-user and in-memory. Use one process and a private origin.

### Supported projects

The GitHub tool is designed for small, initialized personal websites. It lists up to 100 accessible repositories, 100 branches and the latest 60 commits. Opening a revision allows up to 80 editable UTF-8 files totaling 750,000 bytes. Supported extensions include HTML, CSS, JS, MJS, JSON, Markdown, text, SVG and the .gitignore, .gitkeep and .nojekyll files. Binary files, .github, node_modules and special Git entries are excluded. You will see a warning when files are omitted. They remain untouched on the remote. ZIPs include only the editable files. The GitHub service was tested with fixtures and requires an authorized account for live verification.

## Publish the reference on GitHub Pages

Copy **the contents of dist/** to the root of a dedicated publishing branch or a docs folder on the publishing branch. Ensure index.html is at that root and keep the assets, vendor, content and js subdirectories together. Do not upload server configuration. In repository Settings › Pages choose **Deploy from a branch**, select the branch and folder, and save. Check the successful deployment URL and try a hash link such as `#css/justify-content`. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Maintenance

- `dist/content/html.js`, `css.js`, `javascript.js` and `resources.js` hold paired translations and stable IDs. `gallery.js` contains examples and templates. `notes.js` holds extra explanations.
- `dist/js/core.js` defines the article schema. Pass language, group pair, route ID, title pair, description pair, source, tip pair and options to `add()`. Register additional content scripts after core.js and before the views. Add their names to scripts/catalog.js as well. Keep example code independent of the selected language.
- `dist/js/learn.js` renders the article, reading levels, search and curriculum. `editor.js` manages CodeMirror. `sandbox.js` creates isolated documents and inspector messages. `projects.js` handles drafts and the GitHub interface. `tools.js` supplies the other utilities.
- `server/start.js` is the HTTP and authorization layer. `server/github.js` limits repository operations.
- `dist/vendor/licenses.txt` includes upstream notices. The shipped scripts include CodeMirror 5, Lucide, Acorn, acorn-walk, JSZip, diff and an HTML element attribute map.

Run these commands in the project root to reproduce the vendor bundle, tests, inventory and optional standalone file.

```powershell
npm ci
npm run vendor
npm test
npm run coverage
node scripts/portable.js
```

Review PLAN.md for the original architecture and COVERAGE.md for the exact inventory and remaining limits.

## 简体中文快速指南

解压后可直接打开 dist/index.html，也可以打开单文件版 DevShelf.html。建议安装 Node.js 22 或更高版本，在项目根目录运行 `npm start`，然后打开 http://127.0.0.1:4180/ 。点击右上角 EN，选择简体中文。

按 Ctrl+K 查找文档。建议从学习路线开始，先预测结果，再修改示例。点击“在实验室中打开”可将示例保存为本地草稿。“从零开始”只提供目标预览，不会填入答案。草稿保存在当前浏览器和站点，请定期导出 ZIP。

静态预览和 GitHub Pages 不能直接运行 GitHub 授权服务。需要远程同步时，请按上方步骤配置个人 GitHub App，仅授予所需仓库的内容读写权限。复制 .env.example 为 .env，在本地填入账户名、客户端 ID 和密钥，再运行 `node --env-file=.env server/start.js`。密钥只能保存在服务端。提交前请逐项检查差异。远程分支有更新时，应重新打开分支并手动合并更改。请勿在示例中输入真实密码或密钥。

预览使用隔离环境，限制外部请求，并用临时内存模拟存储。要测试真实网络、媒体或持久化，请导出后在独立站点运行。覆盖清单和未完成的核验项目见 COVERAGE.md。

