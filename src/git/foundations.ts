import type {Study} from './studyTypes'

export const foundations = {
  'first-commit': {
    opener: 'Yesterday’s menu was called menu-final. Today you have menu-final-2 and no idea which copy went to the printer. Git lets you keep one file named `menu.txt` and record a series of named moments in its history. Git works on your computer, even without Wi-Fi. GitHub is a website where you can share that history and review changes together.',
    map: [
      ['Repository', 'A repository is a project with a memory. Open a terminal where you can practice. Type `git --version` to check for Git. The first command below needs Git 2.28 or newer. It creates the café folder, enters it and starts a Git history there. Each `&&` tells the shell to continue only if the preceding command succeeded.'],
      ['Staging area', 'Saving a file changes the copy on your computer. Use `git add menu.txt` to select its current contents for the next snapshot. This selection is called staging. If you change the file again, Git keeps the version you selected until you stage it again.'],
      ['Commit', 'A commit records a snapshot, who made it and a message explaining the change. The first commit starts the history. Later commits usually link back to the preceding one, called a parent. Run `git log --oneline` to see a short identifier and message for each commit.'],
    ],
    results: [
      'Initialized empty Git repository in /home/sam/cafe/.git/',
      'Local author settings saved\nSam <sam@example.com>',
      '[main (root-commit) 51b8a21] List tea on the menu\n 1 file changed, 1 insertion(+)\n create mode 100644 menu.txt',
    ],
    caseTitle: 'Send the right file to the printer',
    situation: 'The café wants the opening hours in its first snapshot. A rough sketch is in the same folder. You already ran git init and set your name and email.',
    rounds: [
      {
        evidence: '$ git status --short\n?? hours.txt\n?? sketch.txt',
        task: 'The question marks mean Git has never recorded these files. How do you select just the hours?',
        actions: [
          ['git add hours.txt', 'Only the hours enter the staging area. You can keep drawing in sketch.txt while preparing this commit.'],
          ['git add .', 'From this folder, the dot selects both files. The unfinished sketch would go to the printer too.'],
          ['git commit -m "Hours"', 'The message describes a snapshot, but you have selected no files yet. Git declines to make this empty first commit.'],
        ],
      },
      {
        evidence: '$ git status --short\nA  hours.txt\n?? sketch.txt\n\n$ git diff --staged\n…\n+Open 8am–4pm',
        task: 'The printer confirmed these hours. What records this version with a message?',
        actions: [
          ['git commit -m "Set opening hours"', 'Git records hours.txt. The A meant added to the upcoming snapshot. The sketch stays outside the history.'],
          ['git status', 'Status describes what Git would record. The hours are still waiting in the staging area.'],
          ['git add sketch.txt', 'Now both files are staged. The printer only asked for the hours.'],
        ],
      },
    ],
    takeaway: 'Run `git show HEAD:hours.txt` to read the recorded hours. HEAD identifies your current commit. A separate delivery step is still needed to get the hours to the printer.',
    checks: [
      ['You save a new drinks file. Its status is ?? and you want to record it. Which sequence works?', 'Add it, then commit', 'Commit, then add it', 'Save it twice', 'A new file starts untracked. Adding it prepares the contents that the next ordinary commit will record.'],
      ['You want to find the change called “Set opening hours” next month. Where would you look first?', 'git log --oneline', 'git config user.name', 'git init', 'The log pairs each message with a commit ID. Use the ID with git show to examine the change.'],
    ],
  },
  staging: {
    opener: 'Think of a menu on your desk, a proof waiting to print, and the edition already printed. Those copies can disagree for good reasons. You can approve a slice of cake for sale today while still deciding the price of juice in the very same file.',
    map: [
      ['Working tree', 'The files you open in your editor live in the working tree. For a tracked file, `git diff` compares the staged version with these files. Look for lines starting with a plus to see additions that would stay behind if you committed now.'],
      ['Index', 'The index is another name for the staging area. After you add a file, Git remembers its exact contents at that point. To pick only parts of a tracked file, use `git add -p` and answer yes or no for each group of changed lines.'],
      ['Last commit', 'Compare the last commit with the index using `git diff --staged`. This is the patch a plain commit will record. In short status, the first column shows staged changes and the second shows unstaged changes. An M in both columns means both comparisons differ.'],
    ],
    results: [
      'Index now contains\nTea 3\nCake 5',
      '@@ -1,2 +1,3 @@\n Tea 3\n Cake 5\n+Juice 4',
      '@@ -1 +1,2 @@\n Tea 3\n+Cake 5\n[main 92db801] Add cake',
    ],
    caseTitle: 'The double price edit',
    situation: 'The manager approved raising the soup price from 6 to 7. You staged the edit, then tried 8 in the editor to estimate next month’s income. Only 7 should go into history.',
    rounds: [
      {
        evidence: '$ git status --short\nMM menu.txt\n\n$ git diff\n…\n-Soup 7\n+Soup 8',
        task: 'Which comparison tells you what the next plain commit would change?',
        actions: [
          ['git diff --staged', 'This compares the last recorded menu to the selected one. It lets you review the approved change on its own.'],
          ['git diff HEAD', 'You would see the whole change from 6 to 8. The intermediate version selected for the commit would be invisible.'],
          ['git add menu.txt', 'This would replace the selected price with 8. Inspect the selection before changing it.'],
        ],
      },
      {
        evidence: '$ git diff --staged\n…\n-Soup 6\n+Soup 7',
        task: 'Preserve the experiment on disk and record only the approved increase.',
        actions: [
          ['git commit -m "Price soup at 7"', 'The committed price becomes 7. The editor copy still says 8, so the next git diff will show the experiment.'],
          ['git commit -am "Price soup at 7"', 'The -a option picks up the latest tracked edits. The message would promise 7 while the snapshot actually says 8.'],
          ['git restore menu.txt', 'This would copy 7 from the index over the file on disk and discard the 8 experiment.'],
        ],
      },
    ],
    takeaway: 'After the commit, short status shows a blank first column and M in the second. The pending experiment lives in the working tree alone.',
    checks: [
      ['A tracked file has staged changes. The plain diff is empty. What can still be true?', 'A commit can record a change', 'The last commit already contains the edit', 'The file has become untracked', 'The ordinary diff is empty when disk and index match. The index can still differ from the last commit.'],
      ['You want to select one of two separate edits in a tracked file. Which tool offers a choice for each group?', 'git add -p', 'git add .', 'git diff --staged', 'Patch mode lets you stage one group and leave the other for later. The staged diff then verifies that choice.'],
    ],
  },
  ignore: {
    opener: 'Every evening the register writes a new receipt. You want to see menu changes when you review the project, and the receipts keep getting in the way. Once the clutter is gone, the team has a second question. When did tea stop costing 3, and why?',
    map: [
      ['Ignore rules', 'A line in `.gitignore` can match a file or folder that Git has yet to track. A trailing slash selects directories. Share the rules by committing the file. If an unexpected path disappears from status, `git check-ignore -v` shows the matching pattern and its location.'],
      ['History', 'Each entry in the log has a commit ID. Read a change with `git show` followed by its ID. The two dashes in `git show HEAD -- menu.txt` separate the version from the file path so Git knows which part of the change to display.'],
      ['Line history', 'Use `git blame` to connect a line that still exists to the commit that last changed it. A deleted line needs another approach. The `-S` search finds changes in how many times a string appears, including the commit that removed its last occurrence.'],
    ],
    results: [
      '.gitignore:1:receipts/\treceipts/today.txt',
      '* 7ab1201 Adjust tea price\n* 51b8a21 List tea on the menu\n…\n-Tea 3\n+Tea 4',
      '7ab1201f (Sam 2026-01-14 09:00:00 +0000 1) Tea 4\n…\n    Adjust tea price\n…\n    List tea on the menu',
    ],
    caseTitle: 'A report keeps appearing in reviews',
    situation: 'The daily totals report is generated locally and contains no sensitive information. The team wants to keep it on your machine and leave it out of future commits.',
    rounds: [
      {
        evidence: '$ cat .gitignore\ntotals.csv\n$ git status --short\n M totals.csv',
        task: 'The rule is already in place. Which check confirms whether the index already knows this path?',
        actions: [
          ['git ls-files -- totals.csv', 'Git prints totals.csv. The file is tracked, so a new ignore rule alone cannot remove it from the next snapshot.'],
          ['git log --oneline', 'A list of commit messages might contain “totals”, but messages cannot tell you exactly which paths are in the index today.'],
          ['git add totals.csv', 'This would stage the updated report. The team wants the opposite result.'],
        ],
      },
      {
        evidence: '$ git ls-files -- totals.csv\ntotals.csv\n$ git diff --staged\n(no changes)',
        task: 'The current index matches the last commit. Which action stages removal while keeping your local file?',
        actions: [
          ['git rm --cached totals.csv', 'The index drops the file. Its local contents remain available and the ignore rule now applies to that untracked copy.'],
          ['git rm -f totals.csv', 'Forced removal would also delete your modified file from disk. The register still needs it.'],
          ['Add a second ignore rule', 'A duplicate rule still leaves the tracked file in the index.'],
        ],
      },
    ],
    takeaway: 'Review the staged deletion and commit it. Warn teammates to back up their copies before syncing because the deletion travels with the commit. Earlier snapshots still contain the old report.',
    checks: [
      ['The espresso line disappeared last week. Which search can locate the deletion?', 'git log -S "Espresso" -- menu.txt', 'git blame -- menu.txt', 'git check-ignore menu.txt', 'The removal changes the count of Espresso. Blame on today’s menu can only annotate lines still present.'],
      ['A new poster is missing from status. How can you identify a matching ignore rule?', 'git check-ignore -v poster.png', 'git show HEAD', 'git log --graph', 'Verbose ignore checking reports the source file, line and rule when the untracked path matches.'],
    ],
  },
  remotes: {
    opener: 'The morning shift added breakfast hours on another laptop. You still see yesterday’s hours. Each clone has its own files and history, so a teammate can publish a change while your screen stays exactly the same. Separate finding out what happened from accepting it into your own work.',
    map: [
      ['origin', 'A remote is a saved name for a repository address. Cloning normally names the source `origin`. Use `git remote -v` to see where Git reads from and sends changes. Check these addresses before publishing, especially when you work on several copies of the café project.'],
      ['origin/main', 'This name lives in your clone. It records the last known position of main on origin and can become stale. A fetch downloads new history and updates that position. Your own main and the menu open in your editor can stay exactly where they were.'],
      ['Local main', 'Your commits move your local branch. If the server simply has extra commits on top of yours, a fast-forward can move your branch to catch up. If each side has unique commits, first decide how to combine both lines of work with your team.'],
    ],
    results: [
      'origin  https://github.com/OWNER/cafe.git (fetch)\norigin  https://github.com/OWNER/cafe.git (push)',
      '51b8a21..c9ea071  main -> origin/main\nc9ea071 Extend breakfast hours',
      'Updating 51b8a21..c9ea071\nFast-forward\n…\nEverything up-to-date',
    ],
    caseTitle: 'Two people publish at once',
    situation: 'You committed a new photo on main. Ama pushed new opening hours first. Your push was rejected. Both changes belong in the shared project, and the team allows merge commits on main.',
    rounds: [
      {
        evidence: '$ git push origin main\n! [rejected] main -> main (fetch first)\n$ git status --short\n(clean)',
        task: 'How can you inspect Ama’s change before integrating it?',
        actions: [
          ['git fetch origin', 'Your local record of origin/main now includes Ama’s hours. You can compare the two histories without changing your photo commit.'],
          ['Retry the same push', 'The server still has work your branch lacks. Repeating the request leaves the same disagreement.'],
          ['git add .', 'The working tree is clean. Selecting files cannot bring the missing commit into your branch.'],
        ],
      },
      {
        evidence: '$ git log --oneline --graph --all\n* b01ed44 (HEAD -> main) Add photo\n| * a38bd32 (origin/main) Extend hours\n|/\n* 51b8a21 First menu',
        task: 'You are on main. How can you combine the two lines while preserving both original commits?',
        actions: [
          ['git merge origin/main', 'The photo and the hours change separate files. Git can combine them in a merge commit with both original commits as parents.'],
          ['git merge --ff-only origin/main', 'Moving the branch straight to Ama’s commit would leave the photo out. A fast-forward is impossible here.'],
          ['git push --force origin main', 'If allowed, this would replace the server’s branch with yours and remove Ama’s hours from its visible history.'],
        ],
      },
    ],
    takeaway: 'Check the photo and the hours in the integrated project, then push normally. A new rejection means the server moved again. Fetch and compare before retrying.',
    checks: [
      ['A fetch just finished. What does HEAD..origin/main list in git log?', 'Incoming commits missing from your current history', 'Every edited file on disk', 'Local commits waiting to be pushed', 'The right side supplies the history to search. Git excludes the commits reachable from the left side. Reverse the names to inspect outgoing commits.'],
      ['Your clean main is exactly two commits behind origin/main. No one pushes again. What does git pull --ff-only do on this tracking branch?', 'Moves main ahead two commits', 'Creates a merge commit', 'Publishes two new commits', 'All your commits already belong to the incoming history, so Git can move the local branch forward directly.'],
    ],
  },
  branches: {
    opener: 'The kitchen wants to try a cocoa recipe while the front desk keeps selling the regular menu. Both versions start from the same recipe book. A branch gives the experiment its own name so you can save several attempts, switch back to the regular menu and bring the finished work across when it is ready.',
    map: [
      ['Branch name', 'A branch is a movable name pointing to a commit. Creating a branch takes very little space because two names can point to the same snapshot. Right after `git switch -c cocoa`, the files look identical. Your next commit is where the histories start to differ.'],
      ['HEAD', 'Think of HEAD as the “you are here” marker. It normally follows whichever branch you switched to. Commit on cocoa and the cocoa name advances. Switch back to main with a clean working tree and Git restores the tracked files from the snapshot main names.'],
      ['Merge', 'A merge brings another history into your current branch. If main has stood still, it can slide forward to cocoa in a fast-forward. If both branches gained commits, a regular merge can join their histories with a new commit that points back to both tips.'],
    ],
    results: [
      "Switched to a new branch 'cocoa'",
      '[cocoa e9c11d2] Offer cocoa\n 1 file changed, 1 insertion(+)',
      'Updating 51b8a21..e9c11d2\nFast-forward\n menu.txt | 1 +',
    ],
    caseTitle: 'Which menu will the till read?',
    situation: 'The till reads main. Your clean decaf branch contains two approved commits. The kitchen wants both changes on main and asks you to avoid an extra merge commit.',
    rounds: [
      {
        evidence: '$ git branch -v\n* decaf  83db002 Price decaf\n  main   aa3119e Publish drinks',
        task: 'The star shows the current branch. Which move puts you on the receiving side?',
        actions: [
          ['git switch main', 'HEAD now follows main. The two decaf commits remain available under the decaf name.'],
          ['git merge main', 'You are on decaf, so this asks Git to bring main into decaf. The till would still read the old main.'],
          ['git switch -c till', 'A new till branch would point to the decaf tip. The actual till still reads main.'],
        ],
      },
      {
        evidence: 'aa3119e ── 3f1b8c2 ── 83db002\n   ↑                     ↑\n  main                 decaf\n  HEAD',
        task: 'The path from main to decaf is a straight line. Which action requires that to be true?',
        actions: [
          ['git merge --ff-only decaf', 'Git advances main to 83db002. Both branch names now point to the approved menu and neither commit has been rewritten.'],
          ['git merge --no-ff decaf', 'This explicitly requests a merge commit even though the team can move main forward directly.'],
          ['git switch decaf', 'You would see the right files in the editor while the till continued using the old main.'],
        ],
      },
    ],
    takeaway: 'Verify both names with `git branch -v`. After a fast-forward, their IDs match. A later commit will move only the branch you are working on.',
    checks: [
      ['Immediately after git switch -c winter, how many extra commits exist?', 'Zero', 'One per file', 'One for the new branch', 'The command creates a name and switches to it. A new snapshot comes later when you commit.'],
      ['Two branches each gained a different commit since they split. What happens with --ff-only?', 'Git stops without merging', 'Git makes a two-parent commit', 'Git silently drops the older change', 'A straight move to the incoming tip would exclude a local commit. The flag rules out making a merge commit to join them.'],
    ],
  },
  conflicts: {
    opener: 'You and your teammate both started with tea at 3. You changed it to 4 for the new cup size. Your teammate entered 5 after a supplier call. Git can show both prices, but only someone who understands the café can decide which price belongs on the board.',
    map: [
      ['Common base', 'Git compares both versions with the shared starting snapshot, called the merge base. If you changed the price and your teammate changed only the café address in a separate file, Git can usually take both. Competing edits to the same line require a decision.'],
      ['Conflict markers', 'During this ordinary merge, the lines after `<<<<<<< HEAD` show the current branch’s version. The lines after `=======` show the incoming version, ending at `>>>>>>>`. The symbols are temporary instructions for the editor. You can replace the entire marked block with a third agreed version.'],
      ['Resolution', 'Saving fixes the working file. Running `git add` tells Git to use these contents as the resolution, even if you left a marker by accident. Review the staged change, inspect the actual file, then finish the merge. Git records the agreed result with both branches as parents.'],
    ],
    results: [
      'Auto-merging menu.txt\nCONFLICT (content): Merge conflict in menu.txt',
      'In menu.txt before editing\n<<<<<<< HEAD\nTea 4\n=======\nTea 5\n>>>>>>> prices',
      'Resolved menu.txt\nTea 4\n[main 2ed6c94] Merge branch \'prices\'',
    ],
    caseTitle: 'Two shifts, one opening time',
    situation: 'The morning team changed the opening time. The evening team changed the closing time on the same line. The manager confirms that both changes apply this Saturday.',
    rounds: [
      {
        evidence: 'Original hours    Sat 9–4\n\n<<<<<<< HEAD\nSat 8–4\n=======\nSat 9–6\n>>>>>>> late-shift',
        task: 'What single line should replace the entire marked block?',
        actions: [
          ['Sat 8–6', 'You kept the early opening and the late closing. A resolution can include text that neither branch contained on its own.'],
          ['Sat 8–4', 'The early opening survives but the evening team loses its two extra hours.'],
          ['Sat 9–6', 'The late closing survives but customers arriving at 8 would see the wrong opening time.'],
        ],
      },
      {
        evidence: '$ cat hours.txt\nSat 8–6\n$ git status --short\nUU hours.txt',
        task: 'UU means both sides modified the file and Git still needs your resolution. What comes next?',
        actions: [
          ['git add hours.txt', 'The index now holds your combined hours. Inspect the staged change and confirm git status reports all conflicts fixed before continuing.'],
          ['git merge --continue', 'The file looks right on disk, but the unresolved entries in the index still block the merge.'],
          ['git merge --abort', 'This cancels the merge and can discard your combined hours. You already have an approved resolution to keep.'],
        ],
      },
    ],
    takeaway: 'Check the final hours against both teams’ requests. Finishing a merge proves Git accepted a file. A read-through or test confirms it says the right thing.',
    checks: [
      ['The agreed final line matches neither side verbatim. Can you use it?', 'Yes, edit and stage the agreed text', 'Only if you make two separate files', 'No, Git must select one side', 'A conflict asks you to provide the intended contents. The answer can combine both edits or replace them.'],
      ['You started with a clean tree and now need to cancel a conflicted merge. Which command is designed for that?', 'git merge --abort', 'git merge --continue', 'git add .', 'Abort attempts to restore the pre-merge state. Starting clean keeps earlier uncommitted changes out of the recovery.'],
    ],
  },
  rebase: {
    opener: 'Your private menu branch has a draft and two spelling fixes. Meanwhile, main gained a new layout. You want the reviewer to see one coherent menu change on top of that layout. Later, a different release may need just one correction. Choose the operation by asking which changes should travel together.',
    map: [
      ['Rebase', 'Imagine lifting your private edits off the old menu and applying them in order to today’s menu. Each replayed commit gets a new parent and a new ID. The backup branch below keeps the original sequence easy to find while you check the result.'],
      ['Squash or fixup', 'Interactive rebase opens a list of commits, oldest first. Keep the first line as pick. Mark a later line fixup to fold its change into the previous commit and discard its message. Squash also combines the changes but invites you to edit the combined message.'],
      ['Cherry-pick', 'A cherry-pick takes the change introduced by a selected commit and applies it to the branch you are on. The new commit normally has a different parent. Inspect the patch first because a change may depend on files that exist only on its original branch.'],
    ],
    results: [
      'Successfully rebased and updated refs/heads/menu.',
      'Before    Add drinks → typo → fix price\nAfter     Add drinks',
      '[release c8731de] Correct tea price\n 1 file changed, 1 insertion(+), 1 deletion(-)',
    ],
    caseTitle: 'A correction without the redesign',
    situation: 'The printed winter menu has a typo. Main contains the correction and an unfinished redesign. The release branch must keep its existing layout. You have switched to release and your working tree is clean.',
    rounds: [
      {
        evidence: '$ git log --oneline release..main\n81dac55 Redesign cover\n73ab104 Fix ginger spelling\n606ec88 Add winter artwork',
        task: 'How can you inspect exactly what the middle commit introduced before applying it?',
        actions: [
          ['git show 73ab104', 'The patch compares this commit with its parent. You can verify whether it touches anything besides the misspelled drink.'],
          ['git diff release main', 'The combined difference includes artwork and the cover. It is harder to see which lines the middle commit introduced.'],
          ['git rebase main', 'This starts changing the release history and brings the unfinished redesign into its base before you have examined the fix.'],
        ],
      },
      {
        evidence: '$ git show 73ab104\n…\n-Gigner tea 4\n+Ginger tea 4\n\n$ git branch --show-current\nrelease',
        task: 'Release has the same misspelled line and matching context. How do you apply only this independent correction?',
        actions: [
          ['git cherry-pick 73ab104', 'Release gets a new commit with the spelling correction. The winter artwork and cover stay on main.'],
          ['git merge main', 'This would integrate the other two commits along with the correction. The printer would get the unfinished design.'],
          ['git switch main', 'This changes which version you see locally. The release branch still contains the typo.'],
        ],
      },
    ],
    takeaway: 'Inspect `git show HEAD` on release and test the printed menu. The new ID can differ even when the changed lines match exactly.',
    checks: [
      ['You want to keep a draft message and fold two private corrections into it. Which interactive plan works?', 'pick, fixup, fixup', 'fixup, pick, pick', 'pick, drop, drop', 'Fixup combines an edit with the preceding commit. Drop would lose those corrections altogether.'],
      ['A teammate has already built on your published commits. Which choice keeps their original IDs in the combined history?', 'Merge the shared work', 'Squash the shared commits', 'Replay them on a new base', 'A normal merge retains both lines of ancestry. Replaying or combining commits replaces the original sequence on the rewritten branch.'],
    ],
  },
  undo: {
    opener: 'A wrong price can be sitting in your editor, waiting in the staging area, or already downloaded by the entire team. Those are three different problems. Start by finding where the mistake lives and identifying what must survive the repair. A correction should leave everyone else’s work intact.',
    map: [
      ['Unstage', 'For a tracked file, `git restore --staged` normally puts the last committed version back into the index and leaves the file on disk alone. Review the remaining edits with `git diff`. Omitting the flag targets your working file and can discard edits you still need.'],
      ['Revert', 'For an ordinary published commit, revert calculates the opposite change and records it in a new commit. Everyone can pull the correction using the normal process. Later changes stay in history, though overlapping edits may need your help to resolve a conflict.'],
      ['Reflog', 'Git keeps a local record of recent movements of HEAD and other references. If you moved a private branch back too far, look for the old commit ID in this record. Creating a branch there gives the commit a lasting name while you investigate.'],
    ],
    results: [
      '$ git status --short\n M menu.txt',
      '[main 209bd88] Revert "Set tea price to 40"\n 1 file changed, 1 insertion(+), 1 deletion(-)',
      '51b8a21 HEAD@{0}: reset: moving to HEAD~1\n95cba30 HEAD@{1}: commit: Add brunch\nrescue now points to 95cba30',
    ],
    caseTitle: 'Bring back the missing brunch menu',
    situation: 'You moved a private branch back one commit by accident. The brunch work had been committed, but you never pushed it. You have since made new edits that must stay on disk.',
    rounds: [
      {
        evidence: '$ git log --oneline -1\n51b8a21 First menu\n$ git status --short\n M hours.txt',
        task: 'Where can you look for the missing local commit without modifying your new hours?',
        actions: [
          ['git reflog', 'The recent HEAD movements include positions no longer reachable from your current branch. The working file stays untouched.'],
          ['git fetch origin', 'The server never received the brunch commit, so it cannot send that copy back.'],
          ['git restore hours.txt', 'This risks losing the new hours and does nothing to locate the missing menu.'],
        ],
      },
      {
        evidence: '51b8a21 HEAD@{0}: reset: moving to HEAD~1\n95cba30 HEAD@{1}: commit: Add brunch\n51b8a21 HEAD@{2}: commit: First menu',
        task: 'Which action gives the missing commit a name without switching branches or replacing your working files?',
        actions: [
          ['git branch rescue 95cba30', 'A new branch points at Add brunch. You can inspect the saved menu while continuing work on hours.txt.'],
          ['git branch rescue 51b8a21', 'That ID marks the first menu. The new name would still point to the version before brunch.'],
          ['git reset --hard 95cba30', 'This would move the current branch and overwrite the tracked edits in hours.txt. Creating a branch is safer here.'],
        ],
      },
    ],
    takeaway: 'Use `git show rescue:menu.txt` to check the recovered file before integrating it. A reflog can expire and only records movements in this clone. Keep important work backed up.',
    checks: [
      ['You committed a price error yesterday. A colleague has since pushed a new photo. Which repair keeps both the photo and the original history?', 'Revert the price commit', 'Reset the shared branch to yesterday', 'Unstage the photo', 'Revert targets the change you identify and adds a correction. Moving the shared branch backward could also remove the photo from its history.'],
      ['You accidentally staged an unfinished menu edit. What preserves the edit for later?', 'git restore --staged menu.txt', 'git restore --staged --worktree menu.txt', 'git revert HEAD', 'Targeting only the index leaves your working copy available. Restoring both locations could erase the edit, and revert targets a previous commit.'],
    ],
  },
} satisfies Record<string, Study>
