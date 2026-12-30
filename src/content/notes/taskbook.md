---
title: Taskbook
description: Tasks, boards, and notes from the terminal, with a flat set of commands.
published: 2020-05-23
tags:
  - Tools
---

[Taskbook](https://github.com/klaussinani/taskbook) keeps tasks and notes on boards, in the terminal. The commands are short, the data stays in a JSON file on your machine, and deleted items are archived instead of thrown away.

## What it gives you

Boards for tasks and notes, a timeline of when they were created, priorities, search, and a progress count. Storage is a JSON file under `~/.taskbook`, and the defaults live in `~/.taskbook.json`. Nothing is sent anywhere.

## Install

```bash
npm install --global taskbook
```

```bash
yarn global add taskbook
```

## A task and a note

A task with no board:

```bash
tb --task Read MyBook
```

The same task, filed on a board named `books`:

```bash
tb --task @books Read MyBook
```

A note is the same shape:

```bash
tb --note This is a note
tb --note @books This is a note
```

## Moving a task along

Start it:

```bash
tb --begin task_id
```

Check it off:

```bash
tb --check task_id
```

Clear the completed ones, or delete a single item:

```bash
tb --clear
tb --delete task_id
```

The full command list is in the [Taskbook README](https://github.com/klaussinani/taskbook#usage).

## Two ways to look

Board view groups every item under its board. It is the default:

```bash
tb
```

Timeline view groups them by the day they were created:

```bash
tb --timeline
```

## Why it fits

The terminal is already where the work happens. Taskbook is a small list that lives there too, with boards when one list is not enough and an archive when you delete something you might want back.
