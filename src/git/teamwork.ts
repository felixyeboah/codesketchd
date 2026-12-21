import type {Study} from './studyTypes'

export const teamwork = {
  forks: {
    opener: 'You spot a typo on a café’s public menu. You can read the recipe files and edit a copy on your laptop, but only staff can change the original. How can you show them a fix? GitHub gives you a place to publish your version so the staff can compare the two.',
    map: [
      ['Original', 'The café maintains the shared project on GitHub. A public repository gives you permission to read it. Publishing a change there requires separate write access. Signing in tells GitHub who you are, while the repository’s permissions decide what you can do.'],
      ['Your fork', 'A fork gives you a repository under your account that GitHub connects to the original. You can push a proposed fix here. The café can then review just the difference through a pull request, even though you have never had write access to their repository.'],
      ['Local clone', 'A clone is the folder where you edit files and commit changes. A remote is a saved address for another repository. In this setup, fetch updates from the café through `upstream` and publish your own branch through `origin`. Check the addresses before trusting the nicknames.'],
    ],
    results: [
      'github.com\n  ✓ Logged in to github.com account sam\n  - Git operations protocol: https',
      'origin    https://github.com/sam/cafe.git (fetch)\norigin    https://github.com/sam/cafe.git (push)\nupstream  https://github.com/team/cafe.git (fetch)\nupstream  https://github.com/team/cafe.git (push)',
      'Updating c4ea356..b8af9de\nFast-forward\n menu.txt | 1 +\n 1 file changed, 1 insertion(+)',
    ],
    caseTitle: 'The fix that wouldn’t upload',
    situation: 'Esi has already committed a spelling fix on her laptop. She owns a fork and can write to it. A push fails just before the café prints tomorrow’s menu. Keep the commit and get it to the staff for review.',
    rounds: [
      {
        evidence: '$ git push upstream spelling\nremote: Permission to team/cafe.git denied to esi.\n$ git remote -v\norigin    https://github.com/esi/cafe.git (push)\nupstream  https://github.com/team/cafe.git (push)',
        task: 'GitHub recognized Esi. Where can she publish her branch?',
        actions: [
          ['git push -u origin spelling', 'The branch now lives in Esi’s fork. The -u option records its tracking branch so future pushes are easier. The café’s version is unchanged.'],
          ['Change her commit email', 'The email credits an author in the history. Changing it leaves both the destination and Esi’s access to that destination unchanged.'],
          ['Sign in again as Esi', 'GitHub already identified Esi. A fresh login to the same account still leaves her without permission to push to the café. Check the address after each remote name.'],
        ],
      },
      {
        evidence: 'team/cafe   main       “Cappucino”\nesi/cafe    main       “Cappucino”\nesi/cafe    spelling   “Cappuccino”',
        task: 'Which comparison asks staff to accept the correction into their menu?',
        actions: [
          ['From esi/spelling into team/main', 'The source contains the extra c and the destination is the staff’s branch. They can now review one change before merging it.'],
          ['From esi/main into team/main', 'Both menus in that comparison still say Cappucino. Publishing a branch leaves the other branches in the fork untouched.'],
          ['From team/main into esi/spelling', 'This points the request back into Esi’s fork. The receiving branch should belong to the team that will publish the menu.'],
        ],
      },
    ],
    takeaway: 'Follow the fix from local commit to fork to pull request. The address you push to and the project you want to improve can be different.',
    checks: [
      ['The café adds lunch after you fork. What does git fetch upstream update locally?', 'The upstream tracking references', 'Every file in your working folder', 'Your fork on GitHub', 'Fetch downloads new history and updates references such as upstream/main. You still choose when to integrate that history and when to publish it.'],
      ['A teammate cloned the original directly. What does their origin probably name?', 'The original they cloned', 'Your fork', 'A new fork made automatically', 'Git normally gives the source of a clone the name origin. The name is a local convention. Check git remote -v in each clone.'],
    ],
  },
  issues: {
    opener: 'A customer asks when breakfast ends. The website says eleven and the till switches to lunch at ten. A chat message might get one of them fixed. A written issue lets the team agree on the right time, divide the changes and check that the two systems match before telling customers.',
    map: [
      ['Issue', 'An issue records one piece of work and the conversation around it. Give it an observable finish line. “At 10:30 the website and till both offer breakfast” gives a teammate something to test. A screenshot or a few steps to reproduce the mismatch make the task easier to pick up.'],
      ['Sub-issues', 'One person owns the website and another owns the till. Give each change a smaller issue linked to the original as a child. Each child can have its own assignee and discussion. The parent keeps the end result visible while the team works in parallel.'],
      ['Board', 'A board arranges work into columns so a teammate can see what needs attention. A repository board covers one repository where available. A GitHub Project can bring issues from several repositories together and show the same work as a table, board or roadmap.'],
    ],
    results: [
      'https://github.com/team/cafe/issues/42',
      'Breakfast launch · Project board\nTodo             In progress      Done\n#42 Add breakfast',
      'Repository issues · status:todo\n#42  Add breakfast   ·  Sam   ·  Todo',
    ],
    caseTitle: 'Two menus, one launch',
    situation: 'The café is adding an oat milk option to the website and till. Both teams work in separate repositories. Their shared Project should show what is ready for Friday’s launch.',
    rounds: [
      {
        evidence: 'Launch issue #61 · Oat milk\nAgreed price · 50 cents extra\nweb/menu · Jo\ntill/orders · Ama',
        task: 'How can the team tell who owns each change and whether it works?',
        actions: [
          ['Link two assigned issues with price checks', 'Jo can verify the displayed price and Ama can test a sale. Both issues link to the same launch so either person can see what remains.'],
          ['Create a label called Friday', 'A shared label can help filter the list. It leaves the two changes without separate owners or a way to verify the price.'],
          ['Add both names to the title', 'That records who is involved, but the team still has only one status for two pieces of work. Each system needs its own test and owner.'],
        ],
      },
      {
        evidence: 'Project · Friday launch\nweb/menu #9      Done        +50¢ displayed\ntill/orders #22  In review   +5¢ charged\nTest sale        $3.00 + oat = $3.05',
        task: 'What should happen before you close the launch issue?',
        actions: [
          ['Return #22 for a fix and retest at $3.50', 'The till is short by 45 cents. Put the observed sale on #22, ask Ama to correct the amount and verify a new sale against the agreed price.'],
          ['Close #61 because the website is ready', 'The customer would see one price and pay another. The parent covers both systems, even when the website team has finished.'],
          ['Change the website to show +5¢', 'That makes the two displays agree while violating the price the café chose. Use the parent’s agreed amount to decide which child needs attention.'],
        ],
      },
    ],
    takeaway: 'The team can now check a real sale against the parent issue before launch. A board helps you find the unfinished work. The acceptance test tells you when it is done.',
    checks: [
      ['You want to see the same Project items grouped by status and sorted by assignee. What should you create?', 'A board view and a table view', 'A second copy of every issue', 'A repository for each person', 'Views organize shared records. Changing an assignee in the table updates the same underlying item the board displays.'],
      ['Which issue description makes a timezone bug easiest to verify?', 'At 08:00 Accra time, show breakfast on both menus', 'Make mornings better', 'Review breakfast times soon', 'A specific clock time, timezone and visible result let two people repeat the same test and agree on the outcome.'],
    ],
  },
  'pull-requests': {
    opener: 'The weekend team has a new breakfast menu ready. Before printing it, someone needs to compare it with the old one, check the prices and ask why a drink disappeared. A pull request keeps that comparison, the conversation and the latest test results together as the author makes corrections.',
    map: [
      ['Propose', 'Push the branch that holds your edits. This is the head of your pull request, often shortened to PR. Choose the base branch that should receive the edits. In the description, explain why you made the change and give reviewers a test they can repeat.'],
      ['Review', 'A diff shows the changed lines. A minus marks an old line and a plus marks its replacement or an addition. Read the removed lines too. Leave a comment on the exact line in question and describe what a customer would experience. Pushing fixes to the same branch updates the review.'],
      ['Merge', 'When the reviewers and required checks are satisfied, the team can bring the work into the base. Squash merges turn the PR into one commit on that branch. A merge commit keeps the original branch commits in the history. Pick a method the repository allows.'],
    ],
    results: [
      'branch \'breakfast\' set up to track \'origin/breakfast\'.\nhttps://github.com/team/cafe/pull/47',
      '+Toast 5\n✓ Pull request #47 is ready for review\n✓ Menu check / verify    8s',
      'Files changed · menu.txt\nJo requested changes\n“Please keep the decaf option.”',
    ],
    caseTitle: 'A missing drink in a green pull request',
    situation: 'You are reviewing a small change to add iced coffee. The automated check looks for Tea and has passed. The author expects customers to keep every existing option.',
    rounds: [
      {
        evidence: 'PR #58 · Add iced coffee\n@@ -1,3 +1,3 @@\n Tea 3\n-Decaf 4\n+Iced coffee 5\n Latte 5',
        task: 'What feedback will help the author fix the actual problem?',
        actions: [
          ['Ask to keep Decaf and add a separate line', 'The minus line shows that Decaf would disappear. Request a new line for iced coffee and ask the author to verify that both drinks still appear.'],
          ['Approve because the check passed', 'The check only looks for Tea. It passes whether Decaf is present or absent. Compare each removed item with the intended change.'],
          ['Ask to rename the branch', 'A clearer branch name might help navigation, but the proposed file still replaces one drink with another. Point to the changed line.'],
        ],
      },
      {
        evidence: 'PR #58 · New commit 7b218aa\n Tea 3\n Decaf 4\n+Iced coffee 5\n Latte 5\nRequired menu check · pending',
        task: 'The author pushed a fix. How should you finish the review?',
        actions: [
          ['Verify the new diff and wait for required checks', 'Both drinks are present. Approve the corrected version once you have reviewed it and confirm the required check for this commit passes before merging.'],
          ['Use the previous green result', 'The earlier run tested the version without Decaf. The pending check is for the changed version that will reach customers.'],
          ['Open another PR for the same fix', 'The original PR already includes the correction and the discussion. A duplicate would split the review and would still need its own checks.'],
        ],
      },
    ],
    takeaway: 'Read every removal against the request. Then review the latest commit and confirm the checks cover the behavior you care about.',
    checks: [
      ['You want feedback while the prices are still provisional. What keeps the conversation open and prevents a premature merge?', 'Open a draft PR', 'Delete the remote branch', 'Merge into main first', 'A draft lets teammates inspect the diff and comment while the merge stays unavailable. Mark it ready when you want the final review.'],
      ['A PR description says Closes #42. It merges into a test branch while main is the default. What happens from that keyword alone?', 'The issue stays open', 'The issue closes on approval', 'The test branch becomes the default', 'GitHub interprets that closing keyword in the description when the PR targets the default branch. Include it in the final PR into main.'],
    ],
  },
  stacks: {
    opener: 'The café wants allergen badges next to each drink. First someone needs to record the allergens. Then the menu can display them. A stack lets one reviewer inspect the data while another looks at the display, and makes the dependency between their changes explicit.',
    map: [
      ['Lower layer', 'Start with the smallest useful change that can stand on its own. A data file with an optional allergens field is safe for the old display to ignore. Open this pull request against `main`. A reviewer can check the entries against the recipes before looking at the screen.'],
      ['Upper layer', 'Start the display branch from the data branch. Aim its pull request at the data branch too. The display now has the entries it needs during development, and the comparison omits those already shared entries. The reviewer can focus on how the badges look.'],
      ['Merge queue', 'A stack describes which work depends on which. A merge queue addresses a separate problem. On a busy branch, it checks the proposed result alongside the latest base and changes ahead in line. Two pull requests that pass alone can still fail when combined.'],
    ],
    results: [
      'PR #71  menu-data   → main       + allergens field\nPR #72  menu-screen → menu-data  + badge component',
      'Stack · 2 layers\n#72  Badge display    Checks passed\n#71  Allergen data    Review required',
      'Merge request accepted · waiting for checks\nLater poll · merged\nDestination · main',
    ],
    caseTitle: 'Two checks pass and the queue fails',
    situation: 'A new price format and its display are ready for review. Another team is already changing the currency. Decide what belongs in each review and how to handle a failure that only appears when the changes meet.',
    rounds: [
      {
        evidence: 'main          price = 3\nprice-cents   priceCents = 300\nprice-view    priceCents = 300 + formatting code\n\nCurrent comparison against main · 28 files',
        task: 'The display branch grew from price-cents. Which base isolates the formatting code?',
        actions: [
          ['Set price-view’s base to price-cents', 'The two branches share the field change. The comparison now isolates the formatting code while the lower pull request shows the data migration.'],
          ['Keep both comparisons against main', 'The upper comparison still includes the 27 data files missing from main. Choose a base that already contains them.'],
          ['Set price-cents’ base to price-view', 'That reverses the dependency. The data was available before the display code and belongs below it in this stack.'],
        ],
      },
      {
        evidence: 'Ahead in queue · change currency to GHS\nPrice display alone · passed\nCombined check · failed\nExpected GHS 3.00\nReceived USD 3.00',
        task: 'The team confirms GHS is correct. What should happen next?',
        actions: [
          ['Use the configured currency and retest together', 'The amount is right. The display hard-coded USD. Read the configured currency, check the combined output and return the corrected change to the queue once ready.'],
          ['Multiply the amount by 100 again', 'Both results show 3.00. Another conversion changes the amount and leaves the currency mismatch in place.'],
          ['Report the release as complete', 'The combined check failed. An accepted queue request only starts the process. Confirm the final merge result before reporting success.'],
        ],
      },
    ],
    takeaway: 'The stack made a small diff possible. The queue exposed an interaction neither reviewer saw in isolation. Keep a test that exercises a second currency.',
    checks: [
      ['A reviewer accepts the data change while the display still needs design work. Which layer can safely land alone if the old display tolerates the data?', 'The lower data layer', 'The dependent display', 'Neither until both reviews finish', 'The data layer works independently. In a GitHub-managed stack, landing a lower layer updates the remaining layers. Check their new comparisons and tests.'],
      ['A merge API call returns a request ID. Which evidence justifies marking the change merged?', 'A final result confirming the merge', 'The request ID itself', 'The approval count', 'The ID lets an automation look up the request. A check can fail after the request was accepted, so read its eventual outcome.'],
    ],
  },
  actions: {
    opener: 'Every time someone edits the café menu, Jo opens the file and checks that Tea is still there. She misses it on a busy Friday. Continuous integration, or CI, gives the team a repeatable way to test proposed changes. Start with Jo’s tiny check and learn how much confidence it actually buys.',
    map: [
      ['Event', 'A workflow is a text file in `.github/workflows` that describes when to run and what to do. Its `on` section names events. With `pull_request`, a new pull request or a new commit pushed to its branch can start another run. Saving the file only on your laptop cannot trigger GitHub.'],
      ['Runner', 'A runner is the computer that performs a job. A fresh GitHub-hosted runner needs a copy of the files before it can read the menu. The checkout step puts them in the job’s working folder. The next step in that job can then open `menu.txt`.'],
      ['Result', 'A command returns an exit code when it finishes. Here, `grep -q` searches quietly. A match returns zero, a missing match returns one, and a missing file produces an error. Read the first failing step in the log to distinguish a broken menu from a broken test setup.'],
    ],
    results: [
      'Workflow draft · .github/workflows/menu.yml\nEvent · pull_request\nToken · read repository contents\nStill needs a jobs section',
      'After publishing both blocks and opening a PR\n✓ Check out repository\n✓ Run grep -q Tea menu.txt\n✓ verify',
      'Example after removing Tea in a later commit\nverify   Run grep -q Tea menu.txt\nverify   Process completed with exit code 1.',
    ],
    caseTitle: 'Why did the wrong price pass?',
    situation: 'Tea should cost 3. A typo makes it 30 and the café’s menu check still passes. Improve the test so it catches this mistake without rejecting a correctly priced menu.',
    rounds: [
      {
        evidence: 'menu.txt\nTea 30\nMint Tea 3\n\n$ grep -q Tea menu.txt\nexit 0',
        task: 'Which command checks for a whole line that says exactly Tea 3?',
        actions: [
          ['grep -Fxq "Tea 3" menu.txt', 'The -F option reads the text literally and -x requires a whole line. Neither line qualifies, so the check now fails on the broken menu.'],
          ['grep -q "Tea 3" menu.txt', 'This matches the beginning of Tea 30 and part of Mint Tea 3. The test still passes because a matching fragment is enough.'],
          ['grep -q "3" menu.txt', 'The digit appears in both lines. The test needs the full product name and its exact price together on one line.'],
        ],
      },
      {
        evidence: '$ grep -Fxq "Tea 3" menu.txt\nexit 1\n\nProposed fix\n-Tea 30\n+Tea 3\n Mint Tea 3',
        task: 'How can you demonstrate that the new check distinguishes the two versions?',
        actions: [
          ['Run it on the broken and corrected menus', 'The exact check returns one for the typo and zero for the fix. Both results matter. A test that always fails would also have caught the typo.'],
          ['Run it twice on the typo', 'That confirms the failure repeats. It leaves open whether a correct menu can pass. Try the repaired file as well.'],
          ['Keep the old check because it stays green', 'That green result means a fragment matched. It tells Jo nothing about the extra zero on the receipt.'],
        ],
      },
    ],
    takeaway: 'The exact-line check proves that one correct entry exists. A file containing both Tea 3 and Tea 30 could still pass. If duplicates matter, add a separate rule for uniqueness.',
    checks: [
      ['A new job fails with “menu.txt: No such file or directory”. What should you inspect first?', 'Checkout and the working directory', 'The price of Tea', 'The pull request title', 'The search could not open its input. Confirm this job checked out the repository and is looking in the folder that contains the menu.'],
      ['One job creates a report. A second job on another fresh runner needs that file. What transfers it?', 'Upload and download a workflow artifact', 'Give the jobs similar names', 'Only make the second job wait', 'An artifact stores files from a run. Arrange for the second job to wait for the first, then download its uploaded report. Ordering alone does not move files.'],
    ],
  },
  governance: {
    opener: 'Anyone on the café team can propose a change. Price changes also need someone who understands the till. The team wants GitHub to find that person automatically and hold the change until the right review arrives. That requires two decisions. Who owns each file, and which conditions must a change satisfy?',
    map: [
      ['Ownership', 'A `CODEOWNERS` file pairs file patterns with people or teams. GitHub reads it on the branch receiving the change. When a pull request is ready for review, a matching entry can automatically invite the owner. Listed teams must be visible and have explicit write access to the repository.'],
      ['Ruleset', 'A ruleset applies conditions to selected branches. For the café’s `main`, require a pull request, a code owner’s approval and a passing menu check. Confirm the ruleset is active and covers the branch. A reviewer invitation on its own leaves the decision to the team.'],
      ['Evidence', 'Look at what each safeguard can tell you. A passing test confirms a specific behavior. An owner can check whether the agreed price makes business sense. A secret scanning alert flags a possible exposed credential. If a real key was exposed, revoke it promptly and replace it wherever it was used.'],
    ],
    results: [
      'Ready for review · menu.txt changed\nReview requested from @team/menu-team',
      'Target · main\nMenu check · passed\nCode owner approval · waiting\nMerge blocked',
      'Example repository overview\nDependabot alerts · 1 open\nCode scanning · analysis complete\nSecret scanning · no open alerts',
    ],
    caseTitle: 'The wrong team keeps getting asked',
    situation: 'Both café teams have write access. The till team must review menu prices, but GitHub keeps asking the general editors instead. An unrelated file also needs its usual editor review.',
    rounds: [
      {
        evidence: 'main · .github/CODEOWNERS\n/menu.txt  @cafe/till\n*.txt      @cafe/editors\n\nChanged · menu.txt',
        task: 'The last matching pattern wins. How can you keep the default for other text files?',
        actions: [
          ['Put *.txt first and /menu.txt last', 'The broad pattern now covers ordinary text files and the later specific rule selects the till team for the root menu. Merge this policy correction into the base branch.'],
          ['Remove the *.txt rule', 'That fixes the menu route but leaves the other text files without the editors who reviewed them before. Keep the general rule as a default.'],
          ['Put both teams on the menu line', 'With two owners on a line, either team could satisfy a required code owner review. The café specifically needs someone from the till team.'],
        ],
      },
      {
        evidence: 'New PR into main · menu.txt\nRequested · @cafe/till\nApproved · general editor\nActive rules · one approval, passing CI\nCI · passed\nMerge allowed',
        task: 'The right team is invited. What is still missing from the policy?',
        actions: [
          ['Require code owner review on main', 'A general approval satisfied the existing rule. Add the owner requirement and verify with a fresh menu PR that the merge waits for a till-team approval.'],
          ['Require two general approvals', 'Two editors could approve and still leave the till team out. The missing condition concerns who reviews the change.'],
          ['Request the till team a second time', 'An invitation already exists. Repeating it leaves the same merge conditions in place.'],
        ],
      },
    ],
    takeaway: 'Test routing and enforcement separately. Try a menu change and an ordinary text change, then verify both the requested reviewers and what actually blocks the merge.',
    checks: [
      ['A PR changes CODEOWNERS to name a new team. Which file determines automatic review requests for this PR into main?', 'The current file on main', 'The proposed file on the topic branch', 'The author’s local copy', 'GitHub uses the base branch for this decision. After the ownership change lands, new pull requests into main can use the revised file.'],
      ['A required check was renamed and no other check reports under the old name. What should the maintainer verify?', 'The active rule matches the new check that actually runs', 'The old name is in the PR description', 'The author requested a second reviewer', 'The branch expects a result under the configured check name. Confirm the new run reports successfully and update the rule to require that check.'],
    ],
  },
} satisfies Record<string, Study>
