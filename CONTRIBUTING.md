# Contributing

Contributions are welcome, but understand that this is a personal project largely maintained by one person. Low quality issues and pull requests can end up wasting a lot of my time as they cause me to chase non-existent issues or try to validate hard to read code. This is especially true for AI generated issues and pull requests, which I have seen an uptick of on my own repositories. While you are welcome to use AI tooling to aid your coding, AI generated "vibe coded" contributions are not welcome.

This project is largely feature complete, but that doesn't mean that there isn't room for improvement or new features. If there are new features you want to see added, you may want to create a feature request issue or discussion thread to discuss it first.

## Create a fork

First you'll need to fork this repository and then `git clone` that fork to your development machine. Navigate to the GitHub repository home page, click Fork, and follow the instructions there to create your own fork. Then use the `git clone` command to download the fork to your development machine.

If you have not used git or cloned a repository before, you may want to read through the [GitHub documentation](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo).

## Setup your cloned repository for development

This project is written in TypeScript and compiled into a minified JavaScript file for distribution via the Home Assistant Community Store, and requires a little bit of setup on your machine first.

Run `npm run setup` to configure the pre-commit githook build pipeline and install dependencies. Don't worry about the three severe vulnerabilities, they're in the build pipeline and not present in the distributed JavaScript file. If there's more than that then `npm audit fix` may need to be run.

## Developing

You're now ready to make your code changes. Do your best to follow the style and syntax of the existing code. Avoid changing any of the configuration files (eslint, prettier, tsconfig, webpack) if possible. Do not use `any` unless there's a good reason to do so, like a field that truly can be anything.

The template function implementations live in `src/utils` in various organized files. These functions are then imported into `src/filters.ts`, `src/globals.ts`, and `src/tests.ts` where they are added by to the nunjucks environment on initialization. If you are adding a new function, it should be added in the appropriate objects in one or more of these three files. You should not have to update the add to nunjucks environment functions unless there is a name conflict (e.g. `typeof` and `pytypeof`).

Make sure you update the version found in `package.json`! It is used to determine if ha-nunjucks should overwrite the global environment already setup by another project.

## Building and testing

The pre-commit githook build pipeline you (should have) setup should compile the project to JavaScript whenever a commit is made. You can also run the build pipeline using the command `npm run build`. The compiled JavaScript module and a gzipped copy of it (which is ignored by git and is for local testing) can be found in the `dist` folder. This command assumes you have `gzip` installed.

All nunjucks extension template functions have unit tests, and any changes or additions you make must also be unit tests. Tests run whenever a commit is made or when you use the command `npm run test`.

To test your changes on your Home Assistant server, you need to install your fork into another frontend Home Assistant project that uses ha-nunjucks, such as universal-remote-card or custom-card-features. See their contributing docs for information on how to contribute to and build them.

To install your fork to another frontend project, update this dependency in another project's `package.json` to point directly to your fork on GitHub instead:

```
{
	"dependencies": {
		"ha-nunjucks": "github:yourGitHubNameHere/ha-nunjucks#branch-name-here"
	}
}
```

Then re-run `npm i`. You may have to run `npm uninstall ha-nunjucks` to force it to update before repointing it to your fork.

## The editor and documentation

Any new functions should be documented in the README. It was originally modeled after the old Home Assistant template functions documentation before it got overhauled to have a separate pages per function.

## Make a pull request

Once you think your code is ready, make a pull request on the original repository! Make sure to use [the included PR template](https://github.com/Nerwyn/ha-nunjucks/blob/main/.github/PULL_REQUEST_TEMPLATE/pull_request.md).
