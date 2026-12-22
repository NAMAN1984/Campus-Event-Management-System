# API Client Examples

List events:

```js
const response = await fetch("/api/events");
if (!response.ok) throw new Error("Unable to load events");
const events = await response.json();
```

Create an event:

```js
const response = await fetch("/api/events", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    title: "Student Workshop",
    date: "2027-04-15",
    venue: "Main Hall",
    capacity: 80
  })
});
const result = await response.json();
```

Use fictional data in local tests. Check the response status before treating a request as successful.
