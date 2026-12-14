---
title: "Toggling active state of a bullet"
source: "https://docs.amcharts.com/v5/tutorials/toggling-active-state-of-a-bullet/"
scraped: "2026-12-14"
---

This demo shows how we can toggle "active" state of a bullet by clicking on it.

It works by creating an `"active"` [state](https://docs.amcharts.com/v5/concepts/settings/states/) for the bullet's circle. This state is triggered on clicked objects if they have their `toggleKey: "active"` set.

TypeScript:

```ts
circle.states.create("active", {
  radius: 10
});
```

JavaScript:

```js
circle.states.create("active", {
  radius: 10
});
```

It also uses an event to monitor changes for bullet circle's `active` setting, to reset it on a previously "activated" bullet.

TypeScript:

```ts
circle.on("active", function(active, target) {
  if (currentActiveBullet) {
    currentActiveBullet.set("active", false);
  }
  if (active) {
    currentActiveBullet = target;
  }
  else {
    currentActiveBullet = undefined;
  }
});
```

JavaScript:

```js
circle.on("active", function(active, target) {
  if (currentActiveBullet) {
    currentActiveBullet.set("active", false);
  }
  if (active) {
    currentActiveBullet = target;
  }
  else {
    currentActiveBullet = undefined;
  }
});
```

Example: [Toggle active bullet](https://docs.amcharts.com/embeds/v5/toggle-active-bullet/). Its code: get_example(path: "examples/docs-demos/toggle-active-bullet").
