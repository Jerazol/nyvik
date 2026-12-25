# Deploying nyvik.no

`nyvik-deploy` publishes the site from the GitHub repo:

| Branch | Folder | |
|---|---|---|
| `main` | `/var/web/nyvik/www/` | production |
| any other branch | `/var/web/nyvik/dev/<branch>/` | every character that is not A–Z, a–z or 0–9 becomes `_`, so `feature/notat-bok` → `dev/feature_notat_bok` |

Each folder is laid out as nyvik.no is: the contents of `game/` at the top, and `docs/` as `docs/`. A `version.txt` at the top says which branch and commit is deployed.

- **Only changed branches are rebuilt.** A run where nothing has changed takes a second or two.
- **Updates are atomic.** A new version is unpacked beside the old one and swapped in with a rename, so a pupil never loads half an update.
- **Deleted branches are cleaned up.** Their `dev/` folders are removed. Folders the script did not make itself are never touched.
- **Name clashes are refused.** If two branches end up with the same folder name, the second is skipped with an error.
- **One run at a time.** A manual run waits for a cron run to finish.

Everything the script keeps for itself lives in `/var/web/nyvik/.deploy/`: a mirror of the repo, the deployed commits, a staging area and a lock file.

## Install (once)

As root, give the nyvik user the site folder and put the script on the PATH. A command run over ssh does not read `~/.profile`, so `~/bin` is not on the PATH there.

```sh
chown nyvik: /var/web/nyvik            # the swap renames www/ itself, so nyvik must own its parent
install -m 755 deploy/nyvik-deploy /usr/local/bin/nyvik-deploy
```

Then, as nyvik, run it once by hand. The first run clones the repo.

```sh
nyvik-deploy
```

**Requirements:** bash 4+, git, GNU tar, coreutils and `flock` (util-linux). These are standard on Debian and Ubuntu.

## Running it

```sh
ssh nyvik@web01.gildseth.com nyvik-deploy            # deploy what has changed
ssh nyvik@web01.gildseth.com nyvik-deploy --force    # rebuild everything
ssh nyvik@web01.gildseth.com nyvik-deploy --dry-run  # show what would happen
```

**cron** (`crontab -e` as nyvik), every five minutes. With `--quiet` it prints only when something was deployed or failed, so cron mails you only then:

```
*/5 * * * * /usr/local/bin/nyvik-deploy --quiet
```

The exit status is 0 when everything went well and 1 if any branch failed. A branch that fails leaves its old folder as it was.

## Updating the script

The server does not update the script from the repo by itself. When `deploy/nyvik-deploy` changes, install it again with the `install` line above.

## Web server

- **Production:** `www/` is the document root of nyvik.no, as today.
- **Dev on its own host name:** serve `dev/` there, e.g. `dev.nyvik.no/<branch>/`. The game only uses relative paths, so it runs from a subfolder.
  - The browser keeps saves, settings and Notatboka per host name. On a separate host, testing a branch never touches a pupil's saves on nyvik.no.
  - Under `nyvik.no/dev/…` they would share them.
- **Keep dev out of search engines:** add `add_header X-Robots-Tag "noindex, nofollow";` to the dev server block.
- **Hide the deploy folder:** `.deploy/` is next to `www/` and not inside it. If nginx ever serves `/var/web/nyvik/` itself, deny `/.deploy`.
