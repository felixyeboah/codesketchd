export const tracks = ['Your first repository', 'Branches & recovery', 'Working on GitHub', 'Automation & releases', 'Agents & advanced Git']
type Lesson = [id:string, title:string, goal:string, steps:[code:string, body:string, heading:string][], trap:string, question:string, correct:string, distractor:string, why:string, source:string]
const book='https://git-scm.com/book/en/v2'
const docs='https://docs.github.com/en/'
const lessons: Lesson[] = [
['first-commit','Your first commit','Save the first version of a café menu. Git keeps history locally. GitHub hosts a copy your team can share.',[
['mkdir cafe && cd cafe && git init -b main','A hidden .git directory stores the repository. The unborn main branch has no commits yet. These examples use a POSIX shell and a recent Git.','Create the café repository'],
['git config user.name "Sam"\ngit config user.email "sam@example.com"','Set the author for this repository. Substitute your own name and a verified or GitHub-provided private email. This does not sign you into GitHub.','Set your author details'],
['echo "Tea 3" > menu.txt\ngit add menu.txt\ngit commit -m "List tea on the menu"','add prepares a snapshot in the index. commit records that snapshot and moves main. HEAD usually names the branch you are on.','Save the first menu']],
'A commit lives on your computer until you push it.','Can you commit offline?','Yes','Only with a GitHub token','Local history needs no network.',book],
['staging','Stage exactly what you mean','See three versions of the same file. Your working tree is editable, the index holds the next snapshot and HEAD points to the last one.',[
['echo "Cake 5" >> menu.txt\ngit add menu.txt','The staged menu contains tea and cake.','Stage the cake'],
['echo "Juice 4" >> menu.txt\ngit diff','The unstaged diff shows +Juice 4. Run git status --short to see MM for edits on both sides of the index.','Edit the menu again'],
['git diff --staged\ngit commit -m "Add cake"','The staged diff shows +Cake 5. Juice stays in the working tree. Use git add -p for selected hunks or git restore --staged menu.txt to unstage.','Commit only the staged change']],
'git commit -a also stages edits to tracked files. It could sweep in the unfinished price.','What did this commit add?','Cake only','Cake and juice','Git records the index, even if the file changed again.',book],
['ignore','Ignore files and inspect history','Keep generated receipts out of reviews and find who changed a price.',[
['printf "receipts/\\n.env\\n" >> .gitignore\ngit check-ignore -v receipts/today.txt','The result names the rule that matched. Commit .gitignore to share the convention.','Ignore generated files'],
['git log --oneline --graph --all\ngit show HEAD -- menu.txt','Read short commit messages across branches, then inspect the latest patch. A commit names a tree snapshot, its parents and metadata.','Read the latest changes'],
['git blame -- menu.txt\ngit log -S "Tea 3" -- menu.txt','Blame identifies the last change per line. The second command finds commits where the count of the exact text changed.','Trace a price change']],
'Ignore rules do not untrack existing files. Revoke exposed credentials immediately.','Will .gitignore hide an already tracked receipt?','No','Yes','The index already knows that path.',book],
['remotes','Clone, fetch, pull and push','Connect a local branch to a shared repository. Each walkthrough is an independent example. Replace OWNER with your GitHub name.',[
['git clone https://github.com/OWNER/cafe.git\ncd cafe && git remote -v','Cloning an existing repository sets up origin. For an existing local project and an empty remote, use git remote add origin URL instead.','Clone the café project'],
['git fetch origin\ngit log --oneline HEAD..origin/main','Fetch refreshes your local picture of the remote. The log lists commits upstream that you lack.','Inspect incoming commits'],
['git pull --ff-only\ngit push -u origin main','On a tracking branch, pull fetches and advances only if histories have not diverged. Push publishes allowed commits and -u records the upstream.','Sync and publish your branch']],
'If the remote rejects a push, fetch and inspect the differences before deciding how to integrate.','Which operation updates origin/main without integrating?','fetch','pull','Pull also attempts integration.',book],
['branches','Branch and merge','Try a new drink without interrupting the published menu. A branch is a moving name for a commit.',[
['git switch -c cocoa','Create cocoa at the current commit. HEAD now follows cocoa.','Create a cocoa branch'],
['echo "Cocoa 4" >> menu.txt\ngit add menu.txt && git commit -m "Offer cocoa"','Only cocoa moves. The old menu is still the tip of main.','Add cocoa to the menu'],
['git switch main\ngit merge --ff-only cocoa','If main is an ancestor of cocoa, move main forward. There is no extra merge commit.','Bring cocoa into main']],
'Uncommitted edits can travel with a branch switch. Save or stash them first.','Where should you stand to merge cocoa into main?','main','cocoa','The current branch receives the change.',book],
['conflicts','Resolve a merge conflict','Two branches changed the tea price on the same line. Decide the intended price with the team.',[
['git switch main && git merge prices','When Git stops, inspect git status. In this merge the HEAD section is main and the other section comes from prices.','Find the conflict'],
['git diff -- menu.txt','Find <<<<<<<, ======= and >>>>>>>. Edit the file to keep one agreed line, Tea 4, and remove all three markers.','Choose the final price'],
['git add menu.txt\ngit diff --cached\ngit merge --continue','Review the resolution, then finish the merge. With a clean start, git merge --abort is the way back during a conflict.','Review and finish the merge']],
'Choosing one entire file can silently drop unrelated edits.','What marks the conflict resolved?','Staging the edited file','Saving in the editor','The index must contain a resolved entry.',book],
['rebase','Rebase, squash and cherry-pick','Clean up a private branch or move one fix to a release line.',[
['git branch backup-menu\ngit rebase main','On your private menu branch, keep a backup and replay your commits onto main. New parents mean new commit IDs.','Back up and rebase'],
['git rebase -i HEAD~3','With three private commits, keep the first pick and mark follow-up edits fixup. To resolve a stop, edit, stage and use git rebase --continue. Use --abort to cancel.','Combine related commits'],
['git switch release\ngit cherry-pick FIX_SHA','Replace FIX_SHA with the chosen commit ID. Apply its change as a new commit on release. Check for dependencies before shipping.','Apply a fix to a release']],
'Rewriting a branch others use makes their histories diverge. Prefer a merge for shared work.','Does a replayed commit keep its old parent?','No','Always','Rebase attaches the replayed work to a different base.',book],
['undo','Undo changes and recover commits','Choose the smallest repair for a mistake. First check git status and save any work you need.',[
['git restore --staged menu.txt','Unstage a file without discarding your edits. Plain git restore menu.txt would discard unstaged edits.','Unstage a file'],
['git revert BAD_SHA','Replace the placeholder with a published, non-merge commit. Revert adds an inverse change. For a private last commit, git reset --soft HEAD~1 moves the branch back and retains the index.','Reverse a published change'],
['git reflog\ngit branch rescue GOOD_SHA','Find a recent local tip and name it before continuing. Check the rescued snapshot with git show rescue.','Recover a lost commit']],
'Reflogs expire and do not recover edits Git never recorded.','A teammate pulled the wrong commit. What preserves shared history?','revert','reset and force push','Revert adds history instead of replacing it.',book],
['forks','Forks, authentication and the GitHub CLI','Contribute to a café project without direct write access. Use a repository where contributions are welcome.',[
['gh auth login\ngh auth status','Use the browser sign-in flow. HTTPS uses a credential helper or token. SSH uses a registered public key. Keep private keys and tokens out of files and URLs.','Sign in with the GitHub CLI'],
['gh repo fork OWNER/cafe --clone\ncd cafe && git remote -v','A fork is your hosted copy. A clone is local. Verify origin points to your fork and upstream to the source before continuing.','Fork and clone the café'],
['git fetch upstream\ngit switch main && git merge --ff-only upstream/main','Update your fork’s local base. Start a topic branch for the contribution and push it to origin.','Sync with the original project']],
'Signing a commit proves something different from authenticating a push.','Which copy lives on your laptop?','Clone','Fork','A fork lives under a GitHub account.',docs+'pull-requests/collaborating-with-pull-requests/working-with-forks'],
['issues','Issues, Projects and repository boards','Break “launch breakfast” into trackable work. Use Discussions for open questions and Issues for agreed changes.',[
['gh issue create --title "Add breakfast" --body "Show hours and prices"','Give the issue an owner, acceptance criteria and a milestone. Split hours and prices into sub-issues.','Open a breakfast issue'],
['Projects → New project → Board','Group cards by status. Add a date field for a roadmap view and use a table to sort by owner across repositories.','Plan the work on a board'],
['Repository → Issues','GitHub announced issue statuses and repository boards in public preview in November 2026. Where available, use the repository board for a single team’s workflow.','Track status in the repository']],
'A label describes work. A status tells the team how far it has moved.','Which view helps plan across several repositories?','A Project','One repository board','Projects can collect issues and pull requests across repositories.','https://github.blog/changelog/2026-11-23-issue-statuses-and-repository-boards-are-in-public-preview/'],
['pull-requests','Pull requests and code review','Ask for feedback on a breakfast branch. Start from a branch with a committed change.',[
['git push -u origin breakfast\ngh pr create --draft --base main --title "Add breakfast" --body "Closes #42"','The base receives the change. The head supplies it. Closes #42 links the issue for automatic closure when this PR merges into the default branch. Tell reviewers how to verify the menu.','Open a draft pull request'],
['gh pr diff\ngh pr ready\ngh pr checks','Read your patch, mark it ready and inspect required checks. Request a reviewer and address comments with new commits.','Check your changes'],
['Pull request → Files changed → Review changes','A teammate can comment, approve or request changes. Merge preserves branch history, squash combines commits and rebase replays them.','Review the patch together']],
'An approval does not guarantee CI passed. Follow branch rules before merging.','Which branch receives this PR?','main','breakfast','The --base flag names the destination.',docs+'pull-requests'],
['stacks','Stacked PRs and merge queues','Review a data change before the UI that depends on it. GitHub announced stacked pull requests in public preview in July 2026.',[
['main ← menu-data ← menu-screen','Open the data change against main and the screen against menu-data. Reviewers of the second diff can focus on the screen.','Set the order of changes'],
['Pull request → Stack map','Where enabled, inspect the order and checks. After merging a lower layer of a GitHub-managed stack, verify the rebased branches and their new targets. A merge queue separately tests proposed integrations against queued changes.','Inspect the stack'],
['Async merge API → PUT → request ID → GET','For automation, submit a merge request and poll the returned ID. The October 2026 release supports stacks and queues. Only report success after confirming the final status.','Track a merge request']],
'A queued request is not a completed merge.','Which change should land first?','menu-data','menu-screen','The screen depends on the data layer.','https://github.blog/changelog/2026-07-30-stacked-pull-requests-are-now-in-public-preview/'],
['actions','GitHub Actions and CI','Check a menu on each pull request. Save the following two blocks in order in .github/workflows/menu.yml.',[
['name: Menu check\non: pull_request\npermissions:\n  contents: read','A workflow responds to events. Limit the token to reading repository contents.','Trigger a menu check'],
['jobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: grep -q Tea menu.txt','A job runs on a runner. Its steps share a workspace. Checkout retrieves the files and grep exits nonzero if Tea is absent. Pin actions to reviewed full commit IDs for production.','Test the menu in a job'],
['gh run list\ngh run view RUN_ID --log-failed','Commit the workflow on your practice branch, push it and open a pull request to trigger a run. Replace RUN_ID with the failing run. Use a matrix for multiple environments, cache dependencies and upload reports as artifacts.','Inspect a failed run']],
'Never grant an untrusted pull request access to deployment secrets.','What makes a missing Tea entry fail the job?','A nonzero exit status','The name of the workflow','The shell step reports failure to Actions.',docs+'actions/get-started/understand-github-actions'],
['governance','Rulesets, ownership and security','Keep a small mistake from reaching the published menu.',[
['.github/CODEOWNERS\n/menu.txt @OWNER/menu-team','Replace the team with one that has write access. GitHub reads the base branch’s ownership file when requesting reviews.','Assign menu reviewers'],
['Settings → Rules → Rulesets','Target main, require a pull request, code owner approval and the menu check. Confirm the check runs before making it mandatory.','Protect the main branch'],
['Security → Dependabot · Code scanning · Secret scanning','Review dependency alerts, inspect code findings and enable push protection where available. Revoke exposed keys and replace them in the deployment environment.','Review repository alerts']],
'Available controls vary by plan, permissions and repository visibility.','Does CODEOWNERS alone block a merge?','No','Yes','Require the review in a rule.',docs+'repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets'],
['releases','Tags, Releases, Packages and Pages','Publish version 1 of a static café site from a tested commit.',[
['git tag -a v1.0.0 -m "Breakfast launch"\ngit push origin v1.0.0','A tag names a snapshot. Verify the commit before publishing and avoid moving a released tag.','Tag the launch commit'],
['gh release create v1.0.0 --verify-tag --generate-notes','A GitHub Release adds notes and optional binaries to a tag. Use Packages for versioned dependencies or container images.','Publish release notes'],
['Settings → Pages → Build and deployment','Choose a supported publishing branch or an Actions workflow for a static site. Use an environment with review gates for production deployments where available.','Choose a Pages source']],
'Pages serves published static files. Never put credentials in a browser bundle.','What identifies the Git snapshot?','Tag','Release notes','Notes describe the version. The tag identifies the commit.',docs+'repositories/releasing-projects-on-github'],
['copilot','Copilot, cloud agents and code review','Delegate a well-scoped task while retaining human control over the change.',[
['Issue → Assign to Copilot','If enabled, ask the cloud agent to add missing prices. Specify the files in scope, expected output and tests. Avoid sensitive data.','Assign a small task'],
['.github/copilot-instructions.md','Record project conventions such as “Keep prices in cents. Run npm test before proposing changes.” Use Codespaces with a dev container for a reproducible review environment.','Give the agent project instructions'],
['Pull request → Reviewers → Copilot','Inspect the agent’s diff, check test output and reproduce the result. Use automated review as another source of feedback and get the required human approval.','Review the proposed changes']],
'Access depends on account entitlements, organization policy and usage limits.','What should happen before merging an agent change?','Verify the diff and tests','Trust the summary','Generated code can pass superficial checks while changing the wrong behavior.',docs+'copilot'],
['worktrees','Stash and worktrees','Handle an urgent fix while a redesign is half finished.',[
['git stash push -u -m "menu draft"\ngit stash list','Store tracked changes and untracked files. Ignored files stay outside this stash.','Save a draft'],
['git stash apply\ngit status','Reapply the draft without deleting its stash entry. Inspect conflicts before dropping a saved entry.','Bring back the draft'],
['git worktree add -b hotfix ../cafe-fix main','Alternatively give the urgent fix its own directory from main. After committing and integrating the fix, use git worktree remove ../cafe-fix from the original checkout.','Work on a fix in parallel']],
'Worktrees have separate indexes but share branches and objects.','Which command keeps an applied stash entry?','apply','pop after success','Successful pop removes the entry.',book],
['bisect','Find a regression with bisect','Locate the first change that broke the menu test. Start from a clean worktree with a known failing tip.',[
['git bisect start\ngit bisect bad HEAD\ngit bisect good v1.0.0','Choose a known good ancestor. Git checks out a candidate between the endpoints.','Mark the good and bad versions'],
['git bisect run npm test','Run a deterministic test on each candidate. Exit 0 means good, 1 means bad and 125 means skip. Check that the same test exists across the range.','Test each candidate'],
['git bisect reset','Write down the first bad commit and return to the original branch. Inspect that commit with git show before preparing a fix.','Return to your branch']],
'A flaky test can send the search down the wrong half of history.','About how many checks halve 1,024 candidates to one?','10','512','Two to the tenth power equals 1,024.',book],
['large-repos','Large repositories, LFS and submodules','Work on just the café website inside a large repository.',[
['git clone --filter=blob:none --sparse URL cafe\ncd cafe && git sparse-checkout set web','With a supporting server, partial clone defers file contents. Sparse checkout limits which paths appear in your working tree.','Check out selected folders'],
['git lfs install\ngit lfs track "*.psd"\ngit add .gitattributes','With Git LFS installed, commit the tracking rules before adding new design files. Small pointers reference separately stored assets.','Track large design files'],
['git submodule status','A submodule pins another repository at a commit. Inspect its URL and trust the source before initializing it with git submodule update --init.','Inspect a linked repository']],
'LFS tracking does not retroactively shrink existing history.','Which feature reduces visible directories?','Sparse checkout','An annotated tag','Sparse checkout selects paths.',book],
['capstone','Ship the breakfast menu','Bring the workflow together in a practice repository you own. Start with menu.txt, a passing menu check and an open issue numbered 42.',[
['git switch main && git pull --ff-only\ngit switch -c breakfast-launch\necho "Toast 5" >> menu.txt','Confirm the issue asks for toast at five. Inspect the diff and keep unrelated edits out of the branch.','Start the breakfast branch'],
['git add menu.txt && git diff --cached\ngit commit -m "Add breakfast toast"\ngit push -u origin breakfast-launch','Check that Tea is still present and Toast appears only once. Publish the feature branch.','Publish the new menu'],
['gh pr create --base main --title "Launch toast" --body "Closes #42"\ngh pr checks --watch','Get a review, merge through the repository rules and verify main. Tag the tested result. If the price is wrong, open a corrective PR with a revert or fix.','Request review and verify the launch']],
'A green check that looks for Tea does not test the price of Toast. Add an assertion for the actual requirement.','What proves the new requirement?','A test for Toast 5','A passing Tea check','A regression test should cover the requested change.',docs+'get-started/using-github/github-flow']
]
export const gitLessons = lessons.map(([id,title,goal,steps,trap,question,correct,distractor,why,source],i)=>({
  id,title,goal,steps,trap,question,why,source,track:tracks[Math.floor(i/4)],
  choices:i%2 ? [distractor,correct] : [correct,distractor], answer:i%2
}))
