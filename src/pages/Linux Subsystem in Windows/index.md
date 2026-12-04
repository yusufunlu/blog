---
title: Linux Subsystem in Windows
date: '2020-08-27'
spoiler: Apps I installed and the Windows mount
---


To see where WSL (Windows Subsystem for Linux) starts, I ran `pwd`.
![Starting point](./First_command.PNG)
As you can see above, this is the path of my user's home directory. We'll change this shortly.

Going two directories up and looking around, among many folders there's one called `mnt`. Running `ls` inside it, the `c` folder is where Windows lives.
![Root Path](./WSL_mnt_ls.PNG)

On most Linux distributions — mine is Ubuntu — commands, environment variables, and some system settings for the shell live in `~/.bashrc`. Same on macOS. The `~` here is called *tilde*; on a Turkish keyboard it's `AltGr` + `ü`. The `~` is the path to my user's home, i.e. `/home/yusufu`.

I want to edit `~/.bashrc` so that when the shell starts, instead of starting in `/home/yusufu` it starts in `/mnt/c/Users/yusufu/Projects`.

For that I'll use `nano`, the terminal text editor that ships with most Linux distros.

I opened it with `nano ~/.bashrc` and appended `/mnt/c/Users/yusufu/Projects` at the end.
![Edit bashrc](./bashrc_edit.PNG)

To apply the change immediately I ran `source ~/.bashrc`; the shell reloaded and started at the path I wanted.

![Source bashrc](./source_bashrc.PNG)

**Note:** this does not install Linux-side applications into that Windows path. I only did it so I could work on Windows files from the Linux shell. WSL has no GUI — I want to write code in Windows editors and run it from Linux.

To compare installed packages later, I save the current list right after a fresh install:

```
apt list --installed > history$(date +"%b-%d-%Y-%H-%M-%S").txt
grep install /var/log/dpkg.log > dpkg-$(date +"%b-%d-%Y-%H-%M-%S").log
```
