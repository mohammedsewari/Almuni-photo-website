# Project Client on Board: team dit2vso-4

This is the repository of team dit2vso-4 in Project Client on Board (Saxion ICT, module 2.2). You build your client's product in it. What is on `main` runs on the VPS, where your client tests it.

| Your links | |
| --- | --- |
| Website | https://www.dit2vso-4.projectclientonboard.eu |
| API documentation | https://api.dit2vso-4.projectclientonboard.eu/api-docs |
| GitLab | [project](https://gitlab.com/saxionnl/hbo-ict/2.2-project-client-on-board/2026-2027/dit2vso-4), [labels](https://gitlab.com/saxionnl/hbo-ict/2.2-project-client-on-board/2026-2027/dit2vso-4/-/labels), [milestones](https://gitlab.com/saxionnl/hbo-ict/2.2-project-client-on-board/2026-2027/dit2vso-4/-/milestones) |
| Log in on the VPS | `ssh -i ~/.ssh/dit2vso-4 dit2vso-4@141.105.121.203` (Saxion network or VPN only) |
| VPN | https://nl.eduvpn.org/ (search for Saxion) |

Your private key is on Brightspace, as the file `dit2vso-4`. Save it where you can find it again, for example as `~/.ssh/dit2vso-4`, and never inside this repository. The commands in this README use `~/.ssh/dit2vso-4`: change the path if you saved it somewhere else. On Linux or macOS, run `chmod 600 ~/.ssh/dit2vso-4` once. Using another ssh program? Select this file as the private key there.

## Getting started

The code is the template you know from 2.1 Web Advanced, with the same commands and conventions. You need Node.js 22.18 or newer. On your own laptop, start the API and the client in two terminals:

```bash
cd server
npm install
cp .env.example .env.dev    # works as it is
npm run seed                # example data in db/database.dev.sqlite
npm run dev                 # API on http://localhost:3000, docs on /api-docs
```

```bash
cd client
npm install
cp .env.example .env        # works as it is
npm run dev                 # app on http://localhost:5173
```

`server/README.md` and `client/README.md` explain the rest, as in 2.1.

## Tech stack

| | | |
| --- | --- | --- |
| **Given** | Vue, Express, SQLite | You build with these. |
| **Strongly recommended** | Pinia, Tailwind CSS, Sequelize | Replacing one is possible after consulting your lecturer. Write the choice and its reason in your technical description. |
| **Yours to change** | oxlint, ESLint, oxfmt, Vitest, Supertest, Vite settings | Change it however you like. But if you break it, you fix it. |

One thing is not a choice: you document your API in `server/src/docs/openapi.yaml`. It is published on your API documentation link above.

**Different from the 2.1 template:** a failed model validation now answers with 400 instead of 500, an unknown route answers with JSON, and an unexpected error goes to the log. And `team.md` is new and mandatory (see [GitLab](#gitlab)).

## The VPS

All groups share one server of the module. That is why build time is shared too: you notice little of it, but sometimes a build takes a while. `main` is your deploy branch, and on the VPS it runs as a production build.

When you log in, you land in the folder of your team on the VPS. You only need three things in it:

```
update            the command that puts a new version online (see below)
backend.log       what your API prints, including errors
repo/             a copy of main, made by ./update: the same server/ and client/ as on your laptop
```

Does your API need extra settings on the VPS, for example a key for an external service? Put them in the file `repo/server/.env.prod` on the VPS, the same way as in `.env.dev` on your laptop, then run `./update`. That file is not in git, so updates leave it alone.

CORS on the VPS is set to your own website, https://www.dit2vso-4.projectclientonboard.eu. So the website you run on your laptop cannot connect to the API on the VPS. Test against the API on your own laptop instead.

### A new version on the VPS

When you want the VPS to show what is on `main`, run this on your laptop:

```bash
ssh -i ~/.ssh/dit2vso-4 dit2vso-4@141.105.121.203 ./update
```

(Alternatively, log in with your own ssh client and run `./update` in the folder you land in.)

`./update` fetches `main`, builds, puts it online and restarts the API. It ends with "Done." The module already did the first update for you, so your website shows the empty template from the start. Changes you make in `repo` on the server are overwritten by the next update.

Want another Node version than 22? Put it in a `.nvmrc` file in the root of the repository (for example `24`) and run `./update`.

### The database on the VPS

- A normal `./update` keeps the database.
- **Changed your data model?** Run `./update --reset-db`. The API starts with new, empty tables. The old database is set aside, not deleted. **Everything online is gone then, including what the client entered while testing.**
- **Test accounts and start data:** put them in `server/src/seed.js`, run `npm run seed` on your laptop, then copy the database to the VPS and restart, from the root of this repository:

  ```bash
  scp -i ~/.ssh/dit2vso-4 server/db/database.dev.sqlite dit2vso-4@141.105.121.203:repo/server/db/database.prod.sqlite
  ssh -i ~/.ssh/dit2vso-4 dit2vso-4@141.105.121.203 ./update
  ```

### If something goes wrong

| You see | Look at |
| --- | --- |
| `ssh` says "Connection refused" or hangs | you are not on the Saxion network or VPN. VPN: https://nl.eduvpn.org/ (search for Saxion) |
| `./update` stops at "step failed" | the same step on your laptop: `npm ci` and `npm run build` must succeed there. The error is above |
| The website loads, but the API calls fail | log in and run `tail -f backend.log` |
| "Another team is building, please wait..." | just wait |

Anything else, or stuck? Mail or Teams Tristan Pothoven (t.pothoven@saxion.nl) with what you did and what you saw.

## GitLab

After every client meeting your lecturer gives you an overview of what was paid, what every UR cost in hours and who logged which hours. A script makes it from this project, as an experiment to automate the settlement. It only works when the things below are named exactly like this. Everything else you write in the language you study in.

`team.md`, the settlement and your documentation are Markdown files (`.md`): plain text with a few signs for headings, lists and tables, which GitLab shows as a formatted page. New to Markdown? See the [Markdown guide of GitLab](https://docs.gitlab.com/user/markdown/), and its part on [tables](https://docs.gitlab.com/user/markdown/#tables) for `team.md` and the settlement.

1. **`team.md`**, filled in and on `main`. The GitLab username must be exact: it is how your hours are matched. Do you log hours with more than one GitLab account? List them all in your row, separated by commas. Do not remove a member who drops out, fill in "Left after sprint" once the lecturer has established it.

   | Name | GitLab username | Contact person for the client | Left after sprint |
   |------|-----------------|-------------------------------|-------------------|
   | Noor Bakker | noorbakker | yes | |
   | Sam Visser | samvisser, svisser-saxion | | |

2. **A label per UR** from `requirements.md` in your starter package, Coulds included, also for URs without SRs yet. Title `UR 1.1`, description `€ 1600 · Must`. Your project has one example label, `UR 0.1`: look at it under [labels](https://gitlab.com/saxionnl/hbo-ict/2.2-project-client-on-board/2026-2027/dit2vso-4/-/labels), make your own the same way, then delete the example.
3. **An issue per SR**, with the label of its UR, the milestone of its sprint (`Sprint 1` to `3` are already there) and a weight in story points.
4. **Hours** with `/spend 3h` in a comment on the issue, on the day itself. Wrong? `/remove_time_spent` and log again.
5. **The settlement** right after each client meeting, in `documentation/settlement/sprint-1.md` (2, 3) on `main`. Only this table, one row per offered UR, verdict `passed`, `rejected` or `on file`. Keep the column names exactly as they are.

   | UR | Verdict |
   |---|---|
   | UR 1.1 | passed |
   | UR 1.2 | on file |

The overview tells you what is missing: a label without a price, an issue without a weight or milestone, hours of someone who is not in `team.md`, a settlement without verdicts.

The VPS already has access to this project, so you do not need to arrange anything for that.
