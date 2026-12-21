import type {Study} from './studyTypes'

export const delivery = {
  releases: {
    opener: 'On Friday the café prints menus and puts a QR code on every table. By Monday the team has changed three prices. How can you find the exact version that went to print, give the printer a replacement PDF and check what guests see when they scan the code?',
    map: [
      ['Tag a commit', 'A branch moves as you commit. A tag gives one point in that history a lasting name. An annotated tag also records a message, author and date. Check the selected commit with `git show v1.0.0`. Push the tag explicitly so teammates can find it.'],
      ['Share a release', 'A GitHub Release collects notes and downloadable files around a tag. Attach the print-ready PDF so the printer can use it without building the site. If another application needs to install a versioned menu library, publish that library to a registry such as GitHub Packages.'],
      ['Publish the site', 'GitHub Pages can serve a site from a branch folder or from files published by a workflow. Read the deployment record to see which revision went live. Tagging a commit only starts a deployment if your project has automation configured to do that.'],
    ],
    results: [
      '* [new tag]   v1.0.0 -> v1.0.0',
      'Releases / v1.0.0\nBreakfast launch · Published\nSource code available for download',
      'Pages source · Deploy from a branch\nBranch · main     Folder · /docs\nSite entry point · docs/index.html',
    ],
    caseTitle: 'The QR code still shows yesterday’s price',
    situation: 'You published a release with a corrected tea price. The downloadable menu says 4, but the website still says 3. Find where the two versions split.',
    rounds: [
      {
        evidence: '$ git show v1.0.1:index.html\n<p>Tea 4</p>\n\nPages · main /docs\nLast deployment · successful',
        task: 'Which file should you compare with the live page first?',
        actions: [
          ['main’s docs/index.html', 'The configured source starts inside docs. Its index file supplies the home page even when a different index exists at the top level.'],
          ['The release PDF', 'The PDF confirms what went to the printer. The site builds from the selected branch folder.'],
          ['The tag message', 'Editing a description would leave both copies of the HTML untouched. Check the publishing folder.'],
        ],
      },
      {
        evidence: 'main / index.html       Tea 4\nmain / docs/index.html  Tea 3\n\nThe site must stay in /docs.',
        task: 'How do you fix the price and keep the published version history intact?',
        actions: [
          ['Update docs in a new PR', 'Review the one-line fix, merge it and check the new Pages deployment. Scan the QR code again and confirm Tea 4 appears.'],
          ['Move v1.0.1 to main', 'The branch still contains the old page. Moving the tag also makes the printed version harder to reproduce.'],
          ['Rerun the same deployment', 'The successful build read Tea 3 from its source. Repeating those inputs will publish the same price.'],
        ],
      },
    ],
    takeaway: 'Keep one source of menu prices and generate both the PDF and site from it. Record the tested commit alongside each delivery so you can trace a mismatch.',
    checks: [
      ['Your release command uses `--verify-tag`. The tag exists only on your laptop. What happens?', 'The command stops', 'GitHub uploads your local tag', 'GitHub tags the default branch', 'The flag requires an existing remote tag. Inspect the local tag and push it first. The flag checks existence, so you still need to verify the selected commit.'],
      ['The kiosk app needs to install a specific menu library version during a build. Where should the team publish it?', 'A compatible package registry', 'The Pages homepage', 'A release description', 'Package managers can resolve a version and fetch its contents from a registry. A web page or release note can document how to install it.'],
    ],
  },

  copilot: {
    opener: 'A teammate asks you to “fix the prices.” Should free refills stay free? What happens if a drink has no price at all? An agent can draft code quickly, but you have to turn the request into examples that make a correct result recognizable.',
    map: [
      ['Write the brief', 'Give the agent one observable job. Include a tiny example, the files it may change and a test you expect to pass. For a display fix, specify whether the underlying numbers must stay the same. Use invented sample orders so customer data stays private.'],
      ['Guide the work', 'An agent can propose changes on a branch and open a pull request. Put stable project conventions in `.github/copilot-instructions.md`. Put today’s business decision in the issue. A reviewer can then trace a changed line back to the request that justified it.'],
      ['Check the diff', 'Read the changed lines and predict what happens for an ordinary order, a boundary value and a missing input. Compare those predictions with actual test output. Automated review can suggest a problem. A human reviewer still needs to decide whether the behavior matches the café’s policy.'],
    ],
    results: [
      'Issue #61 · Assigned to Copilot\nRequested change · Display missing prices clearly',
      '.github/copilot-instructions.md\nStore prices in cents.\nRun npm test before proposing changes.',
      'Pull request · Ready for review\nFiles changed · 2\nAutomated review requested · Human review pending',
    ],
    caseTitle: 'A free refill disappears',
    situation: 'The café stores prices in cents. A missing price should display “Ask staff.” A refill priced at zero must still show “Free.” You are reviewing an agent’s proposed change.',
    rounds: [
      {
        evidence: '+ if (!cents) return "Ask staff"\n+ return formatPrice(cents)\n\nPASS  350  → "$3.50"\nPASS  null → "Ask staff"',
        task: 'Which test would expose a problem with the new condition?',
        actions: [
          ['0 → "Free"', 'In JavaScript, zero makes the condition !cents true, just like null. The early return hides the free refill.'],
          ['500 → "$5.00"', 'A positive number takes the same path as 350. Try a valid price that behaves differently in a condition.'],
          ['null → "Ask staff"', 'The test already covers a missing price. Look for a real number that the condition also treats as missing.'],
        ],
      },
      {
        evidence: 'Input contract · null or a nonnegative integer\nFAIL  0 → "Ask staff"\nExpected "Free"',
        task: 'Which review comment gives the agent a precise repair and a way to prove it?',
        actions: [
          ['Handle null and zero separately. Test both.', 'An explicit null check can return “Ask staff,” followed by a zero check for “Free.” Keep the positive price test as a safeguard.'],
          ['Treat every missing price as zero.', 'That would turn an unknown price into a promise of free food. Preserve both meanings.'],
          ['Change the expected result to “Ask staff.”', 'That would make the test pass while breaking the café’s free refill policy.'],
        ],
      },
      {
        evidence: 'PASS  null, 0, 350\nFiles changed\n  display.js\n  display.test.js\n  prices.csv    Tea 350 → 450',
        task: 'The issue only covers display behavior. What should happen before approval?',
        actions: [
          ['Remove the price edit and retest', 'The unrelated change would charge an extra dollar. Review the updated diff and rerun the checks against that revision.'],
          ['Approve because all tests pass', 'The tests cover how values appear. They cannot authorize a change to the actual tea price.'],
          ['Hide the CSV in the review view', 'Filtering the view leaves the price change in the proposed merge.'],
        ],
      },
    ],
    takeaway: 'You found two different errors. A boundary test caught the display bug, and a file-by-file review caught a business change outside the issue.',
    checks: [
      ['Every agent task should use the same test command. Where can the team record it once for the repository?', 'Repository instructions', 'One closed issue', 'A local terminal history', 'Committed instructions give supported tools and reviewers a shared convention. Confirm that the requested command actually ran.'],
      ['The agent reports success. Which evidence checks that an empty menu still works?', 'A passing empty-menu test on the proposed commit', 'A passing test on last week’s main', 'A comment that says “handled edge cases”', 'A named example tested against the exact revision connects the claim to observable behavior.'],
    ],
  },

  worktrees: {
    opener: 'You have half a new menu on screen when a customer reports the wrong closing time. You can put the draft away for a while, or open a second copy of the project beside it. The right choice depends on whether you still need the first workspace open.',
    map: [
      ['Stash a draft', 'A stash saves a local snapshot of unfinished work and clears the changes it captured. By default Git includes edits to tracked files. Add `-u` to capture new, untracked files too. Ignored files such as local settings normally stay in the folder.'],
      ['Open a worktree', 'A linked worktree gives another folder its own checked-out files, current branch and staging area. Both folders can read the same commits. You can test the fix in one window while the unfinished menu stays open in the other. Use a separate branch for each.'],
      ['Return safely', 'For a stash, check the destination branch and apply the saved entry. Inspect the result before dropping it. For a worktree, commit the fix and check for leftover files before removing the extra folder. Its branch can still be used after the folder is gone.'],
    ],
    results: [
      'stash@{0}: On redesign: menu draft',
      'On branch redesign\nChanges not staged for commit:\n  modified: menu.txt\nUntracked files:\n  mockup.svg',
      "Preparing worktree (new branch 'hotfix')\nHEAD is now at 8b2c1aa Publish opening hours",
    ],
    caseTitle: 'Two windows, one urgent correction',
    situation: 'A designer is watching your live preview of the new drinks page. You need to fix the closing time on the published version while keeping that preview running.',
    rounds: [
      {
        evidence: '$ git status --short --branch\n## redesign\n M drinks.html\n?? sketch.svg\n\nmain has the published menu.',
        task: 'Which action leaves both preview files in place and starts the fix from main?',
        actions: [
          ['git worktree add -b hours ../hours main', 'Git creates the hours branch at main in a separate folder. Your running preview still reads the redesign files.'],
          ['git stash push -u', 'This would put both the edited page and the new sketch away. The preview needs those files in place.'],
          ['git switch -c hours', 'That creates a branch from redesign in the current folder. The urgent fix needs a clean starting point on main.'],
        ],
      },
      {
        evidence: '$ git worktree list\n/cafe   d7a69b3 [redesign]\n/hours  8b2c1aa [hours]\n\nYou edited /hours/index.html.',
        task: 'Which command checks the fix while your terminal is still in /cafe?',
        actions: [
          ['git -C ../hours diff -- index.html', 'The -C option tells Git which folder to use. You can now inspect the hours change before staging it in that same folder.'],
          ['git diff -- index.html', 'This reads the redesign folder. An empty result here would tell you nothing about the hours fix.'],
          ['git stash list', 'This lists saved drafts. The correction is a live edit in another folder.'],
        ],
      },
    ],
    takeaway: 'Commit and review the correction from the hours folder. Once it is integrated and the folder is clean, run `git worktree remove ../hours` from the original checkout. The preview never had to stop.',
    checks: [
      ['After a stash with `-u`, a local settings file is still on disk. What could explain it?', 'The file is ignored', 'The file was newly created and untracked but not ignored', 'Stashes only save committed files', 'The -u option includes ordinary untracked files and leaves ignored files alone. Check the path with `git check-ignore -v`.'],
      ['You stage a correction in the hours folder. What is staged in the redesign folder as a result?', 'Nothing new', 'The same correction', 'All edits from both folders', 'Each worktree has its own staging area. Once you commit, both can look up the new commit by its ID.'],
    ],
  },

  bisect: {
    opener: 'Last Friday the checkout charged the right total. Today two coffees cost the same as one. The team has merged dozens of changes since Friday. If you can reproduce the error with one small order, Git can help you narrow the search without reading every change.',
    map: [
      ['Set the ends', 'Find an older commit where the same order works and a newer one where it fails. These are the good and bad endpoints. Run the exact same test on both. A name like “stable” is only a clue until you verify the behavior.'],
      ['Test the middle', 'Git checks out a candidate near the middle. If the bug is present, look earlier. If the order works, look later. Use `git bisect good` or `git bisect bad` for a manual test. This reasoning assumes the bug stays present once introduced.'],
      ['Confirm the cause', 'When Git identifies a first bad commit, inspect the patch with `git show`. Compare it with its parent, the snapshot just before it. The search locates the change in observed behavior. Reading the changed lines tells you why that happened.'],
    ],
    results: [
      'Bisecting: 3 revisions left to test after this (roughly 2 steps)\n[6c519a2] Refresh drink labels',
      '30aa6d7 is the first bad commit\nSimplify line totals',
      "Switched to branch 'main'\nWorking tree clean",
    ],
    caseTitle: 'Two coffees for the price of one',
    situation: 'Each coffee costs 3. An order of two should total 6. The commits below form one straight line from A to I. You confirmed the error appeared once and persisted.',
    rounds: [
      {
        evidence: 'A — B — C — D — E — F — G — H — I\nA · good      E · testing      I · bad\n\nAt E    2 × 3 → 3',
        task: 'What can you tell Git about E?',
        actions: [
          ['git bisect bad', 'E already shows the error. The first failure must be one of B, C, D or E.'],
          ['git bisect good', 'That would discard the earlier commits, even though the error is already visible here.'],
          ['git bisect skip', 'Skip means you cannot test this version. Here you have a clear failure.'],
        ],
      },
      {
        evidence: 'A — B — C — D — E\nA · good       E · bad\n\nAt C    2 × 3 → 6',
        task: 'After you mark C good, which commits could still be the first failure?',
        actions: [
          ['D or E', 'C passes and E fails. Test D to separate the last two possibilities.'],
          ['A or B', 'Both are earlier than the newest good result at C.'],
          ['Only D', 'E could have introduced the bug itself. A failing result at E gives you an upper bound.'],
        ],
      },
      {
        evidence: 'C · good    D · 2 × 3 → 3    E · bad\n\nD changed this line\n- return price * count\n+ return price',
        task: 'Which conclusion is supported by both the test and the patch?',
        actions: [
          ['D first drops the quantity', 'Mark D bad. C passed and D is its immediate successor. The patch explains why testing one coffee alone missed this bug.'],
          ['E introduced the error', 'D already returns 3 for two drinks. E inherited that behavior.'],
          ['The price changed at C', 'The same price of 3 was used in both tests. The patch removed multiplication by the quantity.'],
        ],
      },
    ],
    takeaway: 'Save D’s commit ID, run `git bisect reset` and add a two-coffee regression test on your fix branch. The test should fail before the fix and pass afterward.',
    checks: [
      ['An old revision cannot build with your current tools. How should an automated test report that?', 'Exit 125 to skip it', 'Exit 0 for good', 'Exit 1 for bad', 'A build problem prevents this test from measuring the price bug. Skipping may leave several possible commits, but it avoids claiming a result you never observed.'],
      ['An identical order sometimes passes and sometimes fails at the same commit. What should you do first?', 'Make the test repeatable', 'Use more commits', 'Mark every uncertain result bad', 'One wrong label can discard the part of history containing the cause. Control variable input such as changing inventory before restarting.'],
    ],
  },

  'large-repos': {
    opener: 'All you need is the café website. The repository also holds years of photographs, a tablet app and a shared theme. Before choosing a tool, ask what is slowing you down. Downloading history, opening thousands of files and keeping heavy artwork in sync are different problems.',
    map: [
      ['Download on demand', 'A partial clone with `--filter=blob:none` asks a supporting server to delay sending file contents. Git calls each stored file’s contents a blob. Checking out a file or inspecting an older version can fetch it later, so plan ahead before working offline.'],
      ['Choose folders', 'Sparse checkout controls which tracked paths appear on disk. In the usual directory mode, selecting `web` includes that folder and files at the project root. You can add a shared folder later. The other paths still belong to the repository.'],
      ['Follow references', 'Git Large File Storage (LFS) puts a small pointer in Git and stores the heavy file separately. A submodule links to a specific commit of a separate repository. A missing photograph and an empty theme folder may therefore require very different fixes.'],
    ],
    results: [
      '$ git sparse-checkout list\nweb',
      '$ git diff --cached -- .gitattributes\n+*.psd filter=lfs diff=lfs merge=lfs -text',
      '-47c4d7c81d727714e3f2609b462184b672a05290 web/theme\nLeading minus · theme is not initialized',
    ],
    caseTitle: 'The preview has no theme',
    situation: 'A new teammate chose a small checkout to work on the café homepage. The build fails before the first preview. Help them retrieve only the pieces this page needs.',
    rounds: [
      {
        evidence: '$ git sparse-checkout list\nweb\n\nBuild failed · shared/colors.css missing\n$ git ls-tree --name-only HEAD shared\nshared',
        task: 'Which action keeps web and brings the shared directory into view?',
        actions: [
          ['git sparse-checkout add shared', 'The selection now includes web and shared. Git can materialize the missing styles without replacing your previous selection.'],
          ['git sparse-checkout set shared', 'Set replaces the selection. The build also needs web.'],
          ['git lfs track "*.css"', 'A tracking rule for future CSS files would leave the shared directory outside your current selection.'],
        ],
      },
      {
        evidence: 'Styles loaded · shared/colors.css\nMissing · web/theme/layout.html\n$ git submodule status\n-47c4d7c81d727714e3f2609b462184b672a05290 web/theme',
        task: 'You verified the theme URL and trust its source. How do you obtain the recorded version?',
        actions: [
          ['git submodule update --init web/theme', 'The leading minus marked an uninitialized submodule. Git can now check out the exact theme commit recorded by the café project.'],
          ['Download the latest theme', 'The newest layout might have changed. The parent project records a specific working revision.'],
          ['git sparse-checkout add web', 'The folder is already selected. Its contents come from a second repository.'],
        ],
      },
    ],
    takeaway: 'Start with the missing path. Check the folder selection, then ask whether the file belongs to the main repository, an LFS object or another project pinned as a submodule.',
    checks: [
      ['You add an LFS rule for new photos. Why is the existing repository history still large?', 'Old commits still contain their original files', 'The rule removes only tags', 'The server must rename the photos', 'New tracking rules affect files added under those rules. Previously recorded snapshots retain their contents.'],
      ['A partial clone works until you inspect an old file on a train without internet. Why?', 'That file version may still be on the server', 'Git always needs internet to read commits', 'Sparse checkout deleted the old commit', 'A partial clone can keep the commit history locally while delaying downloads of file contents. Fetch the versions you need before disconnecting.'],
    ],
  },

  capstone: {
    opener: 'The café opens at seven. The person approving the menu wants to know exactly what changed, what you tested and which version customers will see. Treat the issue, commits, review and release as a trail someone else can follow after you finish your shift.',
    map: [
      ['Define success', 'Translate the request into something you can check. For toast at 5, look for exactly one matching line and make sure tea is still available. Write down what should stay unchanged. That gives you a reason to leave unrelated edits out of the branch.'],
      ['Review the patch', 'Compare the staged change with the request before you commit. After pushing, compare your branch against its intended destination in the pull request. A teammate sees the whole proposed change there, including anything accidentally brought in by earlier commits.'],
      ['Verify delivery', 'Merging updates the destination branch. Verify the resulting commit because a squash merge creates a new commit ID. Check which revision the deployment used, then inspect the actual menu. A customer opening a QR code sees the deployed output, even if newer code exists.'],
    ],
    results: [
      "Switched to a new branch 'breakfast-launch'\n$ git diff -- menu.txt\n Tea 3\n+Toast 5",
      '[breakfast-launch 8d89d5c] Add breakfast toast\n1 file changed, 1 insertion(+)\nBranch published · origin/breakfast-launch',
      'Pull request #48 · breakfast-launch → main\nMenu check · pass\nReview · pending',
    ],
    caseTitle: 'Ship the weekend special',
    situation: 'Issue #73 asks for one “Waffle 6” line and no change to existing prices. You own the weekend release. Take it from your working folder to the live menu, with another teammate reviewing.',
    rounds: [
      {
        evidence: 'Branch · weekend, based on main\n$ git status --short\n M menu.txt\n M staff-notes.txt\n\nmenu.txt adds Waffle 6 and changes Tea 3 to Tea 4.',
        task: 'The two menu edits are in separate hunks. How do you stage only the requested change?',
        actions: [
          ['git add -p menu.txt', 'Accept the waffle hunk and decline the tea edit. Check the result with git diff --cached before committing.'],
          ['git add menu.txt', 'That includes both price changes. A hunk is one separate block of changes within a file.'],
          ['git add .', 'This also stages staff notes. The issue only asks for the waffle line.'],
        ],
      },
      {
        evidence: 'Staged diff · +Waffle 6\nUnstaged · Tea 3 → Tea 4, staff notes\n\nA local test reads menu.txt from disk.',
        task: 'How can you test exactly the version you intend to submit while preserving the other edits?',
        actions: [
          ['Commit the index and test in a clean worktree', 'A plain commit saves just the staged change. Run git worktree add --detach ../weekend-check HEAD and test in that folder. The unfinished edits stay behind.'],
          ['Test the current file as it stands', 'The file on disk still contains Tea 4. That test would measure a different menu from the staged one.'],
          ['Commit all tracked edits with -a', 'This would include the tea change and staff notes in your release.'],
        ],
      },
      {
        evidence: 'PR #82 · weekend → main · Closes #73\nPASS  menu contains Tea\nReview comment · Could waffles appear twice?',
        task: 'Which additional check best addresses the review and the original request?',
        actions: [
          ['Compare the menu with the old lines plus one Waffle 6', 'An exact comparison against that expected menu catches a duplicate, a changed price or a removed drink. Run it against the proposed revision.'],
          ['Check for the word Waffle', 'A menu with two waffles or the wrong price would still pass.'],
          ['Count the total number of lines', 'An extra line could be the wrong item. A line count also misses a price change.'],
        ],
      },
      {
        evidence: 'PR #82 · approved and squash merged\nweekend tip      b6e44f1\nmain merge       a19d137  · verified\ncurrent live     005ac21  · previous release',
        task: 'Which revision should receive the release tag for the tested merge?',
        actions: [
          ['a19d137', 'The squash merge created a new commit on main. Fetch main, inspect that commit and tag the verified result.'],
          ['b6e44f1', 'That is the feature branch tip. The team verified the new commit created on main.'],
          ['005ac21', 'That identifies the older version that guests still see.'],
        ],
      },
      {
        evidence: 'Tag v1.1.0      a19d137\nDeployment      waiting for approval\nQR code         Tea 3 · Toast 5',
        task: 'What remains before you can tell the café to open?',
        actions: [
          ['Get deployment approval and verify the live menu', 'The authorized reviewer approves the deployment. Confirm the deployed revision is a19d137, then scan the QR code and check all three prices.'],
          ['Close the release because the tag exists', 'The tag names the target revision. The live menu still comes from an older deployment.'],
          ['Add Waffle 6 again on main', 'The change already exists on main. Adding it again risks the duplicate your teammate warned about.'],
        ],
      },
    ],
    takeaway: 'The handoff can now name issue #73, PR #82, verified commit a19d137 and release v1.1.0. The live page shows Tea 3, Toast 5 and Waffle 6 exactly once each.',
    checks: [
      ['A teammate pushes another change after you reviewed a PR. What should you inspect before approval?', 'The updated diff and checks on the new revision', 'Only the first commit message', 'The previous passing build', 'A new commit can change both the behavior and the scope of the patch. Tie your approval to what will actually merge.'],
      ['The published price is wrong and teammates have pulled main. What gives them a traceable correction?', 'A reviewed fix or revert followed by a verified deployment', 'Deleting the local feature branch', 'Editing the release title', 'A corrective commit preserves the shared history. Publishing and checking the corrected revision completes the repair for customers.'],
    ],
  },
} satisfies Record<string, Study>
