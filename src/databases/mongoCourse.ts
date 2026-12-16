import type {DbLesson} from './types'

export const mongoLessons: DbLesson[] = [
  // =========================================================================
  // LESSON 4.1 — BSON Documents, Collections & CRUD Mastery
  // =========================================================================
  {
    id: '4.1',
    slug: 'bson-and-crud',
    title: 'BSON Documents, Collections & CRUD Mastery',
    subtitle: 'Store rich binary-JSON objects, decode ObjectId timestamps, query arrays cleanly with $elemMatch, and apply surgical atomic updates.',
    readTime: '10 min',
    analogyTitle: 'Self-contained manila folders instead of cross-referenced index cards',
    analogy: 'A relational database is like a meticulous librarian splitting one order across four index-card drawers (`customers`, `orders`, `order_items`, `modifiers`). MongoDB instead drops the entire receipt—customer summary, line items, milk choices, and timestamps—into one self-contained manila folder (a BSON document) inside the `orders` filing drawer (a collection). Pull one folder and you have everything immediately, no staple-matching required.',
    concepts: [
      {
        name: 'BSON Types & Binary Layout',
        plain: 'MongoDB looks like JSON in your editor, but stores Binary JSON (`BSON`) on disk with rich native types like `ISODate`, `Decimal128`, `Int32`, `Int64`, `BinData`, and `ObjectId`.',
        detail: 'Every BSON document and subdocument stores its byte length up front. That lets MongoDB jump straight over nested fields without parsing every character like plain JSON text. Each document is capped at 16 MB to prevent runaway memory spikes and keep replication snappy.',
        badge: 'Max 16 MB / doc',
      },
      {
        name: 'ObjectId Anatomy & Embedded Timestamp',
        plain: 'Every document gets an immutable `_id` primary key. By default MongoDB generates a 12-byte `ObjectId` whose first 4 bytes encode the exact creation second.',
        detail: 'A 12-byte `ObjectId` packs three parts: a 4-byte Unix timestamp (seconds), a 5-byte random value unique per machine/process, and a 3-byte incrementing counter. Because drivers generate `ObjectId` client-side without calling a central sequence table, writes scale horizontally and sort roughly chronologically—and `.getTimestamp()` extracts the creation `Date` for free.',
        badge: '12-byte ID',
      },
      {
        name: 'Query Operators, $elemMatch & Projections',
        plain: 'Pass filter documents to `find()` using operators like `$gt`, `$in`, and `$elemMatch`, then add a projection to return only the fields your screen actually renders.',
        detail: 'Dot notation (`"shipping.city"`) reaches into nested objects and arrays. When filtering an array of subdocuments on *two or more* conditions, always wrap them in `$elemMatch` so both predicates must match the *same* element. Projections (`{ customerName: 1, totalCents: 1, _id: 0 }`) shrink network bytes and unlock covered index scans.',
        badge: '$gt · $in · $elemMatch',
      },
      {
        name: 'Surgical Atomic Update Operators',
        plain: 'Never fetch a whole document, tweak one number in app code, and overwrite the whole thing—use `$set`, `$inc`, `$push`, `$addToSet`, and `$pull` directly in `updateOne`.',
        detail: 'Update operators mutate only the targeted fields atomically inside MongoDB. `$inc` safely adds or subtracts counters under concurrency, `$push` / `$addToSet` append to arrays (`$addToSet` deduplicates), and `$pull` removes every array element matching a condition—sending tiny oplog deltas instead of rewriting whole documents.',
        badge: '$set · $inc · $push · $pull',
      },
    ],
    examples: [
      {
        title: 'Inserting rich BSON documents & inspecting ObjectId timestamps',
        goal: 'Insert one café order with `insertOne`, bulk-load catalog items with `insertMany`, and decode the creation timestamp baked into `_id`.',
        code: `// 1. Insert a single rich BSON document
const res = db.orders.insertOne({
  customerId: "cust_42",
  status: "paid",
  items: [
    { sku: "DRINK-MATCHA", name: "Iced Matcha", category: "drink", qty: 2, unitCents: 550 },
    { sku: "FOOD-CROISSANT", name: "Almond Croissant", category: "pastry", qty: 1, unitCents: 425 }
  ],
  totalCents: NumberInt(1525),
  taxRate: NumberDecimal("0.0825"),
  tags: ["mobile-app", "pickup"],
  createdAt: ISODate("2026-12-16T09:15:00Z")
});

// 2. Decode the timestamp embedded inside the generated ObjectId
res.insertedId.getTimestamp();

// 3. Bulk-insert multiple polymorphic catalog documents
db.catalog.insertMany([
  { sku: "DRINK-MATCHA", type: "drink", calories: 140, milkOptions: ["oat", "whole"] },
  { sku: "MUG-CERAMIC-12", type: "merch", weightGrams: 340, dishwasherSafe: true }
]);`,
        outputJson: `{
  "insertOneResult": {
    "acknowledged": true,
    "insertedId": "ObjectId('69412348a1b2c3d4e5f60001')"
  },
  "embeddedTimestamp": "2026-12-16T09:15:00.000Z",
  "insertManyResult": {
    "acknowledged": true,
    "insertedIds": {
      "0": "ObjectId('69412348a1b2c3d4e5f60002')",
      "1": "ObjectId('69412348a1b2c3d4e5f60003')"
    }
  }
}`,
        walkthrough: [
          '`NumberInt` and `NumberDecimal` preserve exact BSON numeric types—avoiding IEEE-754 floating-point penny drift on tax rates.',
          '`res.insertedId.getTimestamp()` reads the first 4 bytes of the 12-byte `ObjectId`, proving the ID itself carries creation time.',
          '`insertMany` sends one batched wire message and naturally accepts polymorphic documents (`drink` vs `merch`) with different attributes in the same `catalog` collection.',
        ],
      },
      {
        title: 'Filtering arrays with $in, $gt, $elemMatch & Projections',
        goal: 'Find paid or fulfilled orders over $10 that contain a *single* drink item with `qty >= 2`, returning only the fields needed for a dashboard table.',
        code: `db.orders.find(
  {
    status: { $in: ["paid", "fulfilled"] },
    totalCents: { $gt: 1000 },
    items: {
      $elemMatch: {
        category: "drink",
        qty: { $gte: 2 }
      }
    }
  },
  {
    _id: 0,
    customerId: 1,
    status: 1,
    totalCents: 1,
    "items.name": 1,
    "items.qty": 1
  }
).sort({ createdAt: -1 }).limit(2);`,
        outputJson: `[
  {
    "customerId": "cust_42",
    "status": "paid",
    "items": [
      { "name": "Iced Matcha", "qty": 2 },
      { "name": "Almond Croissant", "qty": 1 }
    ],
    "totalCents": 1525
  },
  {
    "customerId": "cust_19",
    "status": "fulfilled",
    "items": [
      { "name": "Oat Cortado", "qty": 3 }
    ],
    "totalCents": 1650
  }
]`,
        walkthrough: [
          '`$in` matches any listed status value cleanly, while `$gt: 1000` filters orders strictly above $10.00.',
          '`$elemMatch` guarantees *one* element inside `items` satisfies both `category: "drink"` AND `qty >= 2` simultaneously.',
          'The inclusion projection `{ _id: 0, customerId: 1, ... }` strips bulky metadata (`taxRate`, `tags`, `createdAt`) before sending bytes over the wire.',
        ],
      },
      {
        title: 'Surgical atomic updates with $set, $inc, $push & $pull',
        goal: 'Promote an order to `"fulfilled"`, award loyalty points, append a status audit entry, and remove a temporary `"needs-review"` tag in two clean atomic writes.',
        code: `// 1. Atomic multi-operator update on an order
db.orders.updateOne(
  { customerId: "cust_42", status: "paid" },
  {
    $set:  { status: "fulfilled", fulfilledAt: ISODate("2026-12-16T09:22:00Z") },
    $inc:  { loyaltyPointsAwarded: 15 },
    $push: { events: { type: "FULFILLED", by: "barista_7", at: ISODate("2026-12-16T09:22:00Z") } },
    $pull: { tags: "needs-review" }
  }
);

// 2. Verify the updated document
db.orders.findOne(
  { customerId: "cust_42", status: "fulfilled" },
  { _id: 0, status: 1, loyaltyPointsAwarded: 1, tags: 1, events: 1 }
);`,
        outputJson: `{
  "updateResult": {
    "acknowledged": true,
    "matchedCount": 1,
    "modifiedCount": 1
  },
  "updatedDoc": {
    "status": "fulfilled",
    "loyaltyPointsAwarded": 15,
    "tags": ["mobile-app", "pickup"],
    "events": [
      {
        "type": "FULFILLED",
        "by": "barista_7",
        "at": "2026-12-16T09:22:00.000Z"
      }
    ]
  }
}`,
        walkthrough: [
          'Combining `$set`, `$inc`, `$push`, and `$pull` in one `updateOne` call executes all four mutations atomically on that document.',
          'If `loyaltyPointsAwarded` did not exist yet, `$inc` treats it as `0` and sets it cleanly to `15`.',
          'Because MongoDB updates only the touched fields rather than replacing the whole document, concurrent updates to unrelated fields are never clobbered.',
        ],
      },
    ],
    caseStudy: {
      title: 'Eliminating Lost Cart Updates Under Rapid Mobile Taps',
      scenario: 'A food-delivery app let diners tap "+" rapidly on toppings while adding a promo code. The backend fetched the whole cart document with `findOne()`, modified it in Node.js, and saved it back with `replaceOne()`. Under normal mobile latency, two overlapping taps overwrote each other.',
      metricsBefore: '4.2% of multi-item carts silently lost items or promo codes; 48 KB average write payload',
      metricsAfter: '0% lost cart mutations; 1.1 KB average write payload; 68% lower WiredTiger write I/O',
      rootCause: 'Read-modify-write via `replaceOne()` created a classic lost-update window: Request B loaded the stale cart before Request A wrote its change, then Request B replaced the entire document—wiping out Request A’s addition.',
      solutionSteps: [
        'Replaced full-document `replaceOne()` calls with targeted `updateOne()` operators (`$inc` for quantities, `$addToSet` for promo codes, `$pull` for removed items).',
        'Added a projection to cart summary reads so mobile clients stopped pulling full historical modifier trees on every badge refresh.',
        'Used MongoDB array positional operator (`$`) to increment an existing line item’s quantity in place without rewriting sibling items.',
      ],
      solutionCode: `// Increment quantity of an existing cart line item atomically
db.carts.updateOne(
  { _id: "cart_9081", "items.sku": "DRINK-MATCHA" },
  {
    $inc: { "items.$.qty": 1, itemCount: 1 },
    $set: { updatedAt: new Date() }
  }
);

// Apply a promo code idempotently (no duplicates on double-tap)
db.carts.updateOne(
  { _id: "cart_9081" },
  {
    $addToSet: { promoCodes: "WINTER15" },
    $set: { updatedAt: new Date() }
  }
);`,
    },
    bugHunt: {
      title: 'The Phantom $elemMatch Array Filter',
      prompt: 'Our barista analytics query should find orders that contain a *single* line item that is both `"Matcha"` AND has `qty >= 3`. Instead, it keeps returning orders that have 1 Matcha and 4 Bagels! Spot and fix the bug.',
      brokenCode: `// BUG: Returns orders with { name: "Matcha", qty: 1 } + { name: "Bagel", qty: 4 }!
db.orders.find({
  "items.name": "Matcha",
  "items.qty": { $gte: 3 }
});`,
      hint: 'When you write two separate dot-notation predicates on the same array field, does MongoDB require them to match the same array element?',
      whyBroken: 'Separate dot-notation predicates on an array evaluate independently across the whole array. Element 0 satisfies `"items.name": "Matcha"` and Element 1 satisfies `"items.qty": { $gte: 3 }`, so the document matches even though *no single item* is 3+ Matchas.',
      fixedCode: `// FIX: $elemMatch forces both conditions onto the SAME array element
db.orders.find({
  items: {
    $elemMatch: {
      name: "Matcha",
      qty: { $gte: 3 }
    }
  }
});`,
      takeaway: 'Whenever you test 2+ fields inside an array of subdocuments, always wrap the conditions in `$elemMatch`.',
    },
    practice: {
      prompt: 'Write a `mongosh` `updateOne` command on `db.orders` for `{ _id: "ord_101" }` that atomically sets `status` to `"shipped"`, increments `shipAttempts` by `1`, appends `{ type: "SHIPPED", at: new Date() }` to `events` using `$push`, and removes `"pending-pack"` from `tags` using `$pull`.',
      starterCode: `db.orders.updateOne(
  { _id: "ord_101" },
  {
    // Add $set, $inc, $push, and $pull here
  }
);`,
      expectedKeywords: ['updateOne', '$set', '$inc', '$push', '$pull'],
      sampleOutput: `{ "acknowledged": true, "matchedCount": 1, "modifiedCount": 1 }`,
      hint: 'Place `$set`, `$inc`, `$push`, and `$pull` as sibling top-level keys inside the update document—targeting distinct paths (`events` for `$push`, `tags` for `$pull`) so MongoDB executes all four atomically.',
      solutionCode: `db.orders.updateOne(
  { _id: "ord_101" },
  {
    $set:  { status: "shipped" },
    $inc:  { shipAttempts: 1 },
    $push: { events: { type: "SHIPPED", at: new Date() } },
    $pull: { tags: "pending-pack" }
  }
);`,
      explanation: 'All four update operators execute atomically on `{ _id: "ord_101" }`. Note a crucial MongoDB rule: you cannot target the exact same field path (`tags`) with two conflicting operators (`$push` and `$pull`) in one update document—pushing to `events` while pulling from `tags` is valid and atomic.',
    },
    quizzes: [
      {
        question: 'What useful metadata can you extract directly from a standard MongoDB `ObjectId` without storing a separate field?',
        choices: [
          'The name of the collection it belongs to',
          'Its creation timestamp (to the second) via `.getTimestamp()`',
          'The exact size in bytes of the document',
        ],
        answer: 1,
        why: 'The first 4 bytes of every 12-byte `ObjectId` store a Unix epoch timestamp in seconds, which `.getTimestamp()` converts straight into a `Date`.',
      },
      {
        question: 'An order has `items: [{ drink: "Latte", qty: 1 }, { drink: "Tea", qty: 5 }]`. Which query will NOT falsely match it when searching for 3+ Lattes?',
        choices: [
          '`db.orders.find({ "items.drink": "Latte", "items.qty": { $gte: 3 } })`',
          '`db.orders.find({ items: { $elemMatch: { drink: "Latte", qty: { $gte: 3 } } } })`',
          '`db.orders.find({ "items.drink": { $in: ["Latte"] }, "items.qty": { $gt: 2 } })`',
        ],
        answer: 1,
        why: 'Only `$elemMatch` requires both `drink: "Latte"` and `qty: { $gte: 3 }` to be true on the exact same array element.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4.2 — Document Modeling: Embedding vs Referencing Patterns
  // =========================================================================
  {
    id: '4.2',
    slug: 'embedding-vs-referencing',
    title: 'Document Modeling: Embedding vs Referencing Patterns',
    subtitle: 'Master 1-to-Few, 1-to-Many, 1-to-Squillions, Subset, Extended Reference, and Bucket patterns—and never hit the 16 MB ceiling.',
    readTime: '12 min',
    analogyTitle: 'Packing a daypack vs keeping a library call number',
    analogy: 'When you go hiking, you embed essentials directly inside your daypack (water, map, snacks) so you grab them in one reach. You do NOT stuff a 10,000-volume encyclopedia into your backpack—you jot down its library call number (a reference) and look up a volume only when you need it. MongoDB schema design is deciding what belongs in the daypack and what stays on the shelf.',
    concepts: [
      {
        name: 'Cardinality Rules: 1-to-1, 1-to-Few, 1-to-Many, 1-to-Squillions',
        plain: 'Embed 1-to-1 and 1-to-Few data read together (3 addresses, 8 line items). Reference 1-to-Many or 1-to-Squillions data (millions of logs per server) by storing `parentId` on the child.',
        detail: 'MongoDB’s golden rule is "data accessed together should be stored together"—subject to bounded growth. For 1-to-Squillions (e.g., 50 million log events for one host), NEVER store an array of child IDs on the parent; always store `{ hostId }` on each child document so the parent document stays tiny forever.',
        badge: 'Design for reads',
      },
      {
        name: 'The Subset Pattern',
        plain: 'Embed only the small hot slice your UI shows 95% of the time (like the 3 newest reviews), and store the full unbounded archive in a separate collection.',
        detail: 'WiredTiger caches whole documents in RAM. If a product document embeds 25,000 reviews, reading a single product title pulls megabytes into memory and evicts hot data. The Subset Pattern keeps the main document compact (under a few KB) while `db.reviews` holds the full paginated history.',
        badge: 'Working-set diet',
      },
      {
        name: 'The Extended Reference Pattern',
        plain: 'When one document references another (`customerId`), copy the 2–3 frequently displayed, rarely changing fields (`customerName`, `tier`) onto the referencing document.',
        detail: 'Instead of running `$lookup` on every order list page just to display the buyer’s name, embed a mini summary `{ customer: { id: "cust_42", name: "Maya Lin", tier: "gold" } }`. You trade a rare background sync (when Maya renames her account) for zero-join single-read queries all day long.',
        badge: 'Zero-join lists',
      },
      {
        name: 'The Bucket Pattern (IoT, Logs & Time-Series)',
        plain: 'Instead of 1 tiny document per sensor reading or 1 giant unbounded array per device, group fixed windows (like 60 readings per hour) into one bucket document.',
        detail: 'One document per second creates 31.5 million index entries per sensor per year; one unbounded array crashes into the 16 MB BSON limit. Bucketing 60 readings into an hourly document cuts document count and index size by 60x and lets you precompute `count`, `sum`, `min`, and `max` on every write.',
        badge: 'Beat 16 MB limit',
      },
    ],
    examples: [
      {
        title: 'Subset Pattern + Extended Reference on a Product Page',
        goal: 'Render a product card with seller info and its 3 newest reviews in a single read, while storing all 40,000 reviews safely in `db.reviews`.',
        code: `// 1. Insert the full review into the unbounded reviews collection
const newReview = {
  _id: ObjectId("69412800a1b2c3d4e5f60010"),
  productId: "prod_espresso_pro",
  author: "Devon K.",
  rating: 5,
  body: "Heats in 90 seconds and pulls syrupy shots.",
  createdAt: ISODate("2026-12-16T10:00:00Z")
};
db.reviews.insertOne(newReview);

// 2. Keep ONLY the 3 newest review previews embedded on the product (Subset Pattern)
db.products.updateOne(
  { _id: "prod_espresso_pro" },
  {
    $inc: { reviewCount: 1, ratingSum: 5 },
    $push: {
      recentReviews: {
        $each: [{ author: newReview.author, rating: newReview.rating, body: newReview.body, createdAt: newReview.createdAt }],
        $sort: { createdAt: -1 },
        $slice: 3
      }
    }
  }
);

// 3. Single-read fetch for the product page (includes Extended Reference for seller)
db.products.findOne({ _id: "prod_espresso_pro" });`,
        outputJson: `{
  "_id": "prod_espresso_pro",
  "name": "Barista Pro Espresso Machine",
  "priceCents": 69900,
  "seller": {
    "id": "merch_09",
    "name": "RoastWorks Gear",
    "verified": true
  },
  "reviewCount": 1482,
  "ratingSum": 7112,
  "recentReviews": [
    {
      "author": "Devon K.",
      "rating": 5,
      "body": "Heats in 90 seconds and pulls syrupy shots.",
      "createdAt": "2026-12-16T10:00:00.000Z"
    },
    {
      "author": "Priya S.",
      "rating": 5,
      "body": "Steam wand pressure is café-grade.",
      "createdAt": "2026-12-15T18:40:00.000Z"
    },
    {
      "author": "Liam T.",
      "rating": 4,
      "body": "Great shots; drip tray fills fast.",
      "createdAt": "2026-12-14T11:20:00.000Z"
    }
  ]
}`,
        walkthrough: [
          '`$push` with `$each`, `$sort: { createdAt: -1 }`, and `$slice: 3` caps `recentReviews` at strictly 3 items—guaranteeing bounded document size forever.',
          'The `seller` subdocument applies the Extended Reference Pattern so the product page displays the merchant’s name and badge without joining `db.merchants`.',
          'Full historical reviews live in `db.reviews` indexed by `{ productId: 1, createdAt: -1 }` for users who click "See all 1,482 reviews".',
        ],
      },
      {
        title: '1-to-Squillions Child Referencing for Server Logs',
        goal: 'Model millions of log lines per server without ever mutating or bloating the `hosts` document.',
        code: `// Parent document stays tiny & static
db.hosts.insertOne({
  _id: "host_us_east_04",
  ip: "10.24.8.14",
  region: "us-east-1",
  role: "api-worker"
});

// Child documents point UP to parent via hostId (1-to-Squillions)
db.host_logs.insertMany([
  { hostId: "host_us_east_04", level: "WARN",  msg: "Pool at 85%", ts: ISODate("2026-12-16T10:01:00Z") },
  { hostId: "host_us_east_04", level: "ERROR", msg: "Upstream 504", ts: ISODate("2026-12-16T10:02:14Z") }
]);

// Fetch the 2 latest errors for one host using an index on { hostId: 1, ts: -1 }
db.host_logs.find(
  { hostId: "host_us_east_04" },
  { _id: 0, level: 1, msg: 1, ts: 1 }
).sort({ ts: -1 }).limit(2);`,
        outputJson: `[
  {
    "level": "ERROR",
    "msg": "Upstream 504",
    "ts": "2026-12-16T10:02:14.000Z"
  },
  {
    "level": "WARN",
    "msg": "Pool at 85%",
    "ts": "2026-12-16T10:01:00.000Z"
  }
]`,
        walkthrough: [
          'Storing `hostId` on each log entry avoids maintaining an array of millions of log IDs on `db.hosts`.',
          'Appending new logs requires zero locks or rewrites on the parent `hosts` document.',
          'Pairing this layout with a compound index `{ hostId: 1, ts: -1 }` and a TTL index makes querying and expiring millions of logs effortless.',
        ],
      },
      {
        title: 'The Bucket Pattern for IoT Sensor Telemetry',
        goal: 'Pack up to 60 minute-level temperature readings into one bounded bucket document with live rollups.',
        code: `// Upsert into the current open bucket (capped at 60 samples per doc)
db.sensor_buckets.updateOne(
  {
    sensorId: "fridge_07",
    bucketHour: ISODate("2026-12-16T10:00:00Z"),
    count: { $lt: 60 }
  },
  {
    $push: { samples: { ts: ISODate("2026-12-16T10:02:00Z"), tempC: 3.8 } },
    $inc:  { count: 1, sumTempC: 3.8 },
    $min:  { minTempC: 3.8 },
    $max:  { maxTempC: 3.8 },
    $setOnInsert: { sensorId: "fridge_07", bucketHour: ISODate("2026-12-16T10:00:00Z") }
  },
  { upsert: true }
);

db.sensor_buckets.findOne({ sensorId: "fridge_07" }, { _id: 0 });`,
        outputJson: `{
  "sensorId": "fridge_07",
  "bucketHour": "2026-12-16T10:00:00.000Z",
  "count": 3,
  "sumTempC": 11.4,
  "minTempC": 3.6,
  "maxTempC": 4.0,
  "samples": [
    { "ts": "2026-12-16T10:00:00.000Z", "tempC": 3.6 },
    { "ts": "2026-12-16T10:01:00.000Z", "tempC": 4.0 },
    { "ts": "2026-12-16T10:02:00.000Z", "tempC": 3.8 }
  ]
}`,
        walkthrough: [
          'The filter predicate `count: { $lt: 60 }` guarantees no bucket ever grows past 60 readings—completely eliminating 16 MB BSON risk.',
          'Pre-aggregated `count`, `sumTempC`, `minTempC`, and `maxTempC` let hourly dashboards read 1 document instead of scanning 60 raw rows.',
          'Storage and index size shrink by ~60x compared to storing one document per sensor reading.',
        ],
      },
    ],
    caseStudy: {
      title: 'Rescuing a Viral Creator Platform From the 16 MB Document Wall',
      scenario: 'A social video app embedded every comment directly inside its `posts` document (`comments: [...]`). Things flew at launch, until a creator went viral and crossed 94,000 comments—suddenly every new comment threw `BSONObjectTooLarge` (16 MB) and feed reads stalled.',
      metricsBefore: '100% write failures on viral posts (>16 MB); p99 feed load 640 ms; 42 GB WiredTiger cache thrashing',
      metricsAfter: '0 write failures at 500k+ comments; p99 feed load 9 ms; 6.8 GB RAM working set',
      rootCause: 'Embedding an unbounded 1-to-Squillions array (`comments`) inside the parent document caused documents to bloat past 16 MB, forced WiredTiger to rewrite multi-megabyte documents on every comment, and evicted active posts from RAM.',
      solutionSteps: [
        'Created a dedicated `comments` collection where each comment stores `{ postId, author, text, createdAt }` with a compound index `{ postId: 1, createdAt: -1 }`.',
        'Applied the Subset Pattern on `posts`: kept only `commentCount` and `topComments` capped strictly at 3 items via `$slice: 3`.',
        'Backfilled legacy comments in batches and ran `$unset` on the old unbounded `comments` array so `posts` documents shrank from megabytes to ~2 KB.',
      ],
      solutionCode: `// 1. Store every comment in its own document (unbounded-safe)
db.comments.insertOne({
  postId: "post_viral_88",
  author: { id: "u_512", handle: "@nina" },
  text: "Best breakdown I've seen all year!",
  createdAt: new Date()
});

// 2. Maintain a strictly bounded 3-item preview on the post (Subset Pattern)
db.posts.updateOne(
  { _id: "post_viral_88" },
  {
    $inc: { commentCount: 1 },
    $push: {
      topComments: {
        $each: [{ handle: "@nina", text: "Best breakdown I've seen all year!", createdAt: new Date() }],
        $sort: { createdAt: -1 },
        $slice: 3
      }
    }
  }
);`,
    },
    bugHunt: {
      title: 'The Ticking 16 MB User Activity Bomb',
      prompt: 'Every time a user views a page or clicks a button, our analytics hook pushes a new event onto `users.activityLog`. Two months after launch, power users have 12 MB user profiles and logins take 2 seconds. Fix the data model!',
      brokenCode: `// BUG: Unbounded array inside the core users document!
db.users.updateOne(
  { _id: userId },
  {
    $push: {
      activityLog: {
        action: "PAGE_VIEW",
        path: "/checkout",
        userAgent: req.ua,
        at: new Date()
      }
    }
  }
);`,
      hint: 'How many events will a power user generate over 3 years? Does login really need every click ever made?',
      whyBroken: '`activityLog` is a 1-to-Squillions relationship. Pushing endlessly onto `users` grows the document toward the 16 MB hard limit, slows down every `findOne` on login, and forces massive document rewrites on every click.',
      fixedCode: `// FIX: Store unbounded events in a referenced collection (+ optional tiny recent slice)
db.user_events.insertOne({
  userId: userId,
  action: "PAGE_VIEW",
  path: "/checkout",
  userAgent: req.ua,
  at: new Date()
});

// Optional Subset Pattern: keep only lastSeenAt + last 5 actions on the user doc
db.users.updateOne(
  { _id: userId },
  {
    $set: { lastSeenAt: new Date() },
    $push: {
      recentActions: { $each: ["PAGE_VIEW:/checkout"], $slice: -5 }
    }
  }
);`,
      takeaway: 'Never embed an unbounded array. Reference high-volume child records in their own collection, and use `$slice` if you want a small bounded preview.',
    },
    practice: {
      prompt: 'Apply the Subset Pattern on `db.articles`: update `{ _id: "art_42" }` to increment `commentCount` by `1` and push a new preview `{ author: "Kai", text: "Super clear!", at: new Date() }` into `recentComments`, sorted newest-first and capped to strictly `5` items.',
      starterCode: `db.articles.updateOne(
  { _id: "art_42" },
  {
    // Increment commentCount and keep only 5 newest recentComments
  }
);`,
      expectedKeywords: ['$inc', '$push', '$each', '$sort', '$slice'],
      sampleOutput: `{ "acknowledged": true, "matchedCount": 1, "modifiedCount": 1 }`,
      hint: 'Inside `$push`, target `recentComments` with an object containing `$each: [...]`, `$sort: { at: -1 }`, and `$slice: 5`.',
      solutionCode: `db.articles.updateOne(
  { _id: "art_42" },
  {
    $inc: { commentCount: 1 },
    $push: {
      recentComments: {
        $each: [{ author: "Kai", text: "Super clear!", at: new Date() }],
        $sort: { at: -1 },
        $slice: 5
      }
    }
  }
);`,
      explanation: 'Using `$each` + `$sort` + `$slice: 5` atomically inserts the new preview, orders newest-first, and trims the array to 5 elements so the article document never bloats.',
    },
    quizzes: [
      {
        question: 'A fleet of 10,000 delivery trucks sends a GPS ping every 5 seconds. Which schema design handles this 1-to-Squillions relationship safely?',
        choices: [
          'Embed an array of all GPS pings directly inside each `trucks` document',
          'Store an array of `pingIds` on each `trucks` document pointing to `gps_pings`',
          'Store `truckId` on each `gps_pings` document (or group pings into hourly Bucket documents per `truckId`)',
        ],
        answer: 2,
        why: 'In 1-to-Squillions relationships, never grow an array on the parent—neither full pings nor ping IDs. Store `truckId` on the child documents (or hourly buckets) so the parent stays constant-sized.',
      },
      {
        question: 'When is the Extended Reference Pattern the right tool?',
        choices: [
          'When you want to embed an unbounded list of 100,000 child documents inside a parent',
          'When you reference another collection (`customerId`) and copy 2–3 rarely changing display fields (`customerName`) onto the document to avoid `$lookup` joins on reads',
          'When you want MongoDB to automatically delete documents after 24 hours',
        ],
        answer: 1,
        why: 'Extended Reference duplicates a tiny, stable subset of a referenced entity (like a customer’s display name) so hot read screens render in one lookup with zero joins.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4.3 — Aggregation Pipelines Step by Step
  // =========================================================================
  {
    id: '4.3',
    slug: 'aggregation-pipelines',
    title: 'Aggregation Pipelines Step by Step',
    subtitle: 'Chain $match, $unwind, $group, $addFields, $project, $sort, $limit, $lookup, and $facet like Unix pipes inside the database.',
    readTime: '12 min',
    analogyTitle: 'A factory assembly line with specialized stations',
    analogy: 'Picture a conveyor belt inside MongoDB. Station 1 (`$match`) kicks defective boxes off the belt before doing any work. Station 2 (`$unwind`) opens each box and puts individual items onto the belt. Station 3 (`$group`) sorts items into labeled bins and tallies totals. Station 4 (`$project`) slaps clean shipping labels on the finished summary boxes. Each stage receives the exact JSON stream emitted by the previous stage.',
    concepts: [
      {
        name: 'Index-First Filtering & Top-K Sorting ($match, $sort, $limit)',
        plain: 'Always place `$match` and `$sort` at the very start of your pipeline so MongoDB uses your indexes before lifting documents into memory.',
        detail: 'An early `$match` trims 10 million documents down to 5,000 using an `IXSCAN`. Putting `$limit` immediately after `$sort` triggers MongoDB’s Top-K sort optimization, maintaining only a tiny heap of K documents instead of sorting the entire stream.',
        badge: 'Stage 0 = $match',
      },
      {
        name: 'Expanding & Reshaping Documents ($unwind, $addFields, $project)',
        plain: '`$unwind` flattens an array into one document per element; `$addFields` computes new fields without dropping existing ones; `$project` picks and renames your final shape.',
        detail: 'By default, `$unwind: "$items"` drops documents whose `items` array is empty or missing—pass `{ path: "$items", preserveNullAndEmptyArrays: true }` if you want left-join semantics. Use `$addFields` mid-pipeline for readability and `$project` at the end to minimize bytes returned.',
        badge: 'Shape transforms',
      },
      {
        name: 'Grouping & Correlated Joins ($group, $lookup)',
        plain: '`$group` aggregates documents by `_id` using accumulators (`$sum`, `$avg`, `$max`, `$addToSet`). `$lookup` performs a left outer join to another collection.',
        detail: 'A `$group` stage buffers distinct keys in memory (capped at 100 MB unless `allowDiskUse` spills to temp files). For `$lookup`, prefer the pipeline form (`let` + `pipeline`) so you can filter and project the joined collection early—and ALWAYS index the joined `foreignField`.',
        badge: 'Accumulators & joins',
      },
      {
        name: 'Multi-View Analytics in One Pass ($facet)',
        plain: '`$facet` splits one incoming stream into multiple parallel sub-pipelines—returning paginated items, total count, and category breakdowns in a single query.',
        detail: 'Without `$facet`, a storefront search page runs three separate queries (results, total count, price buckets). `$facet` computes all three from one upstream `$match`, though remember its combined output document must stay under the 16 MB BSON limit.',
        badge: '1 scan, N views',
      },
    ],
    examples: [
      {
        title: 'Revenue by Drink: $match → $unwind → $addFields → $group → $sort → $limit',
        goal: 'Trace raw order documents step by step into a ranked top-2 revenue leaderboard.',
        code: `// Input docs in db.orders:
// { _id: "o1", status: "paid",     items: [{ drink: "Matcha", qty: 2, cents: 500 }, { drink: "Latte", qty: 1, cents: 450 }] }
// { _id: "o2", status: "paid",     items: [{ drink: "Matcha", qty: 1, cents: 500 }] }
// { _id: "o3", status: "refunded", items: [{ drink: "Latte",  qty: 9, cents: 450 }] }

db.orders.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$items" },
  { $addFields: { lineCents: { $multiply: ["$items.qty", "$items.cents"] } } },
  {
    $group: {
      _id: "$items.drink",
      cupsSold: { $sum: "$items.qty" },
      revenueCents: { $sum: "$lineCents" }
    }
  },
  { $sort: { revenueCents: -1 } },
  { $limit: 2 },
  { $project: { _id: 0, drink: "$_id", cupsSold: 1, revenueCents: 1 } }
]);`,
        outputJson: `{
  "inputDocs": [
    {
      "_id": "o1",
      "status": "paid",
      "items": [
        { "drink": "Matcha", "qty": 2, "cents": 500 },
        { "drink": "Latte", "qty": 1, "cents": 450 }
      ]
    },
    {
      "_id": "o2",
      "status": "paid",
      "items": [
        { "drink": "Matcha", "qty": 1, "cents": 500 }
      ]
    },
    {
      "_id": "o3",
      "status": "refunded",
      "items": [
        { "drink": "Latte", "qty": 9, "cents": 450 }
      ]
    }
  ],
  "outputDocs": [
    { "drink": "Matcha", "cupsSold": 3, "revenueCents": 1500 },
    { "drink": "Latte", "cupsSold": 1, "revenueCents": 450 }
  ]
}`,
        walkthrough: [
          '`$match` drops `"o3"` immediately using an index on `status`, so the 9 refunded Lattes never enter the pipeline.',
          '`$unwind: "$items"` expands `"o1"` into two documents and `"o2"` into one, letting `$addFields` compute `lineCents` per line item.',
          '`$group` rolls up `cupsSold` and `revenueCents` by `$items.drink`, then `$sort`, `$limit`, and `$project` produce clean API-ready JSON.',
        ],
      },
      {
        title: 'Targeted $lookup Join with Sub-Pipeline Projection',
        goal: 'Enrich high-value orders with just the customer’s `name` and `tier` from `db.customers` without pulling whole customer documents.',
        code: `db.orders.aggregate([
  { $match: { status: "paid", totalCents: { $gte: 1500 } } },
  {
    $lookup: {
      from: "customers",
      localField: "customerId",
      foreignField: "_id",
      pipeline: [
        { $project: { _id: 0, name: 1, tier: 1 } }
      ],
      as: "customerArr"
    }
  },
  {
    $project: {
      _id: 0,
      orderId: "$_id",
      totalCents: 1,
      customer: { $first: "$customerArr" }
    }
  }
]);`,
        outputJson: `{
  "inputDocs": {
    "orders": [
      { "_id": "o10", "customerId": "cust_42", "status": "paid", "totalCents": 2400 }
    ],
    "customers": [
      { "_id": "cust_42", "name": "Maya Lin", "tier": "gold", "passwordHash": "...", "addresses": ["..."] }
    ]
  },
  "outputDocs": [
    {
      "orderId": "o10",
      "totalCents": 2400,
      "customer": { "name": "Maya Lin", "tier": "gold" }
    }
  ]
}`,
        walkthrough: [
          'Filtering `orders` first with `$match` ensures `$lookup` only runs on high-value paid orders, never on the whole collection.',
          'The nested `pipeline` inside `$lookup` projects away sensitive and bulky fields (`passwordHash`, `addresses`) on the joined side.',
          '`$first: "$customerArr"` unwraps the single-element join array cleanly into a flat `customer` object without needing another `$unwind`.',
        ],
      },
      {
        title: 'Storefront Search Page in One Query with $facet',
        goal: 'Return paginated products, total matching count, and category counts in a single database scan.',
        code: `db.products.aggregate([
  { $match: { inStock: true, priceCents: { $lte: 5000 } } },
  {
    $facet: {
      pageItems: [
        { $sort: { rating: -1 } },
        { $skip: 0 },
        { $limit: 2 },
        { $project: { _id: 0, sku: 1, name: 1, priceCents: 1, rating: 1 } }
      ],
      totalCount: [
        { $count: "count" }
      ],
      byCategory: [
        { $group: { _id: "$category", items: { $sum: 1 } } },
        { $sort: { items: -1 } }
      ]
    }
  }
]);`,
        outputJson: `{
  "inputDocs": [
    { "sku": "C-1", "name": "Ethiopia Yirgacheffe", "category": "beans", "priceCents": 2200, "rating": 4.9, "inStock": true },
    { "sku": "C-2", "name": "V60 Dripper",          "category": "gear",  "priceCents": 2800, "rating": 4.8, "inStock": true },
    { "sku": "C-3", "name": "Colombia Huila",       "category": "beans", "priceCents": 1950, "rating": 4.7, "inStock": true }
  ],
  "outputDocs": [
    {
      "pageItems": [
        { "sku": "C-1", "name": "Ethiopia Yirgacheffe", "priceCents": 2200, "rating": 4.9 },
        { "sku": "C-2", "name": "V60 Dripper", "priceCents": 2800, "rating": 4.8 }
      ],
      "totalCount": [{ "count": 3 }],
      "byCategory": [
        { "_id": "beans", "items": 2 },
        { "_id": "gear", "items": 1 }
      ]
    }
  ]
}`,
        walkthrough: [
          'The top-level `$match` filters `inStock: true` and `priceCents <= 5000` once using an index before branching.',
          'Each branch inside `$facet` (`pageItems`, `totalCount`, `byCategory`) runs independently over that exact filtered stream.',
          'Your API avoids three round-trips and guarantees the sidebar category counts match the paginated results from the same snapshot.',
        ],
      },
    ],
    caseStudy: {
      title: 'Fixing a 14-Second Dashboard Pipeline Spilling to Disk',
      scenario: 'A SaaS billing dashboard ran an aggregation every 5 minutes to compute 30-day revenue per plan. After passing 18 million invoices, the query started taking 14.2 seconds and failing with `Exceeded memory limit for $group`.',
      metricsBefore: '14.2 s execution; 112 MB stage memory (disk spill); 18M docs scanned',
      metricsAfter: '85 ms execution; 3.4 MB stage memory; 420k docs scanned via IXSCAN',
      rootCause: 'The pipeline started with `$unwind: "$lineItems"` and `$group` across all historical invoices, placing `$match` on `status` and `createdAt` *after* grouping. MongoDB could not use any index and unwound 50+ million line items unnecessarily.',
      solutionSteps: [
        'Moved `$match: { status: "paid", createdAt: { $gte: thirtyDaysAgo } }` to Stage 0 so MongoDB used the `{ status: 1, createdAt: 1 }` compound index.',
        'Inserted a `$project: { _id: 0, "lineItems.plan": 1, "lineItems.cents": 1 }` right before `$unwind` to drop 15 unused fields from RAM.',
        'Verified with `.explain("executionStats")` that `IXSCAN` replaced `COLLSCAN` and `totalDocsExamined` fell by 97.6%.',
      ],
      solutionCode: `db.invoices.aggregate([
  // Stage 0: Filter via compound index { status: 1, createdAt: 1 }
  { $match: { status: "paid", createdAt: { $gte: ISODate("2026-11-16T00:00:00Z") } } },
  // Trim unused fields before unwinding
  { $project: { _id: 0, "lineItems.plan": 1, "lineItems.cents": 1 } },
  { $unwind: "$lineItems" },
  {
    $group: {
      _id: "$lineItems.plan",
      revenueCents: { $sum: "$lineItems.cents" },
      subscriptions: { $sum: 1 }
    }
  },
  { $sort: { revenueCents: -1 } }
]);`,
    },
    bugHunt: {
      title: 'The Late $match Index Killer',
      prompt: 'We have a compound index `{ status: 1, createdAt: -1 }` on `db.orders` (8 million docs), yet this pipeline takes 9 seconds and does a full `COLLSCAN`! Spot and fix the pipeline order.',
      brokenCode: `// BUG: $unwind runs BEFORE $match, preventing index use on status + createdAt!
db.orders.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: { drink: "$items.drink", status: "$status" },
      totalCents: { $sum: "$items.cents" }
    }
  },
  { $match: { "_id.status": "paid" } },
  { $sort: { totalCents: -1 } }
]);`,
      hint: 'Can MongoDB use a collection index after `$unwind` and `$group` have already transformed every document in the collection?',
      whyBroken: 'Once `$unwind` or `$group` runs, documents are synthetic in-memory objects detached from the collection’s B-tree indexes. Filtering `status: "paid"` at Stage 3 forces MongoDB to read and unwind all 8 million orders (including cancelled and draft ones) first.',
      fixedCode: `// FIX: Hoist $match to Stage 0 so MongoDB executes an IXSCAN immediately
db.orders.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.drink",
      totalCents: { $sum: "$items.cents" }
    }
  },
  { $sort: { totalCents: -1 } }
]);`,
      takeaway: 'Always push `$match` as early as possible—ideally Stage 0—so indexes shrink the working stream before `$unwind` or `$group` ever touch it.',
    },
    practice: {
      prompt: 'Write an aggregation pipeline on `db.orders` that filters `status: "paid"`, unwinds `$items`, groups by `$items.category` summing `revenue` (`$multiply` of `$items.qty` and `$items.unitCents`), sorts by `revenue` descending, and limits to the top `3` categories.',
      starterCode: `db.orders.aggregate([
  // 1. $match paid orders
  // 2. $unwind items
  // 3. $group by $items.category
  // 4. $sort descending & $limit 3
]);`,
      expectedKeywords: ['$match', '$unwind', '$group', '$sum', '$multiply', '$sort', '$limit'],
      sampleOutput: `[
  { "_id": "drink",  "revenue": 148500 },
  { "_id": "beans",  "revenue": 92400 },
  { "_id": "pastry", "revenue": 41200 }
]`,
      hint: 'Inside `$group`, compute `revenue: { $sum: { $multiply: ["$items.qty", "$items.unitCents"] } }`.',
      solutionCode: `db.orders.aggregate([
  { $match: { status: "paid" } },
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.category",
      revenue: { $sum: { $multiply: ["$items.qty", "$items.unitCents"] } }
    }
  },
  { $sort: { revenue: -1 } },
  { $limit: 3 }
]);`,
      explanation: 'Placing `$match` first uses any index on `status`, `$unwind` exposes each line item, `$group` multiplies and sums revenue per category, and `$sort` + `$limit` uses a fast Top-3 heap.',
    },
    quizzes: [
      {
        question: 'Why should `$match` almost always be placed before `$unwind` and `$group` in an aggregation pipeline?',
        choices: [
          'MongoDB rejects `$match` if it appears after `$group` with a syntax error',
          'Stage-0 `$match` can use collection indexes (`IXSCAN`) and discards irrelevant documents before expensive array unwinding and memory-heavy grouping',
          '`$match` automatically creates a permanent index on the matched field',
        ],
        answer: 1,
        why: 'Only early `$match` stages (before transformative stages like `$unwind` or `$group`) can leverage collection B-tree indexes and dramatically reduce the documents flowing downstream.',
      },
      {
        question: 'Which aggregation stage lets you return paginated items, a total hit count, and sidebar category counts in a single pass?',
        choices: [
          '`$unwind`',
          '`$lookup`',
          '`$facet`',
        ],
        answer: 2,
        why: '`$facet` runs multiple independent sub-pipelines over the exact same upstream document stream in one query round-trip.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4.4 — Indexes, ESR Rule, Multikey & TTL
  // =========================================================================
  {
    id: '4.4',
    slug: 'indexes-and-esr',
    title: 'Indexes, ESR Rule, Multikey & TTL',
    subtitle: 'Order compound indexes with Equality → Sort → Range, index arrays with Multikey, auto-expire sessions with TTL, and read explain() plans.',
    readTime: '11 min',
    analogyTitle: 'A phonebook sorted by City → Last Name → Age',
    analogy: 'Imagine a city directory sorted by `(City, LastName, Age)`. Finding everyone in Austin sorted alphabetically by LastName whose Age is over 30 is effortless: flip straight to Austin, read straight down in already-sorted LastName order, and pick ages > 30. If the book were sorted by `(Age, City, LastName)` instead, Austin residents would be scattered across every single page—forcing you to flip through the entire book and re-sort names on scratch paper.',
    concepts: [
      {
        name: 'The ESR Rule: Equality → Sort → Range',
        plain: 'When building a compound index, list keys in this exact order: **E**quality filters first (`status: "paid"`), **S**ort fields second (`createdAt: -1`), and **R**ange filters last (`totalCents: { $gte: 2000 }`).',
        detail: 'Equality narrows the B-tree to one contiguous prefix. Placing the Sort key next means keys inside that slice are already physically ordered, eliminating a blocking in-memory `SORT` stage (which fails above 100 MB). Putting Range before Sort breaks sort order and forces MongoDB to buffer and sort every matched document.',
        badge: 'E → S → R order',
      },
      {
        name: 'Multikey Indexes for Arrays',
        plain: 'Create an index on an array field (`tags: 1` or `"items.sku": 1`) and MongoDB automatically builds a Multikey Index with one B-tree entry per array element.',
        detail: 'Multikey indexes make searching inside embedded arrays fast (`IXSCAN`), with two important guardrails: (1) a single compound index can contain at most **one** array field (preventing Cartesian key explosion), and (2) indexing huge arrays increases write amplification because every element updates the index.',
        badge: 'Max 1 array / index',
      },
      {
        name: 'TTL (Time-To-Live) Auto-Expiring Indexes',
        plain: 'Add `{ expireAfterSeconds: N }` to a single-field `Date` index and MongoDB automatically deletes stale sessions, OTP codes, or cache docs in the background.',
        detail: 'A background TTL thread wakes up every ~60 seconds and purges expired documents without application cron jobs. Pro tip: set `expireAfterSeconds: 0` on an `expiresAt` Date field so each individual document can control its own custom expiration time (e.g., 10-minute OTP vs 30-day session).',
        badge: 'Zero-cron expiry',
      },
      {
        name: 'Reading .explain("executionStats")',
        plain: 'Run `.explain("executionStats")` on every slow query. Look for `IXSCAN` (not `COLLSCAN`), zero blocking `SORT`, and `totalDocsExamined` close to `nReturned`.',
        detail: 'Three numbers tell the whole story: `nReturned` (rows sent back), `totalKeysExamined` (index entries walked), and `totalDocsExamined` (full BSON docs fetched from disk/cache). If `totalDocsExamined` is `0` with a projection, you achieved a **Covered Query**—answered 100% from the index!',
        badge: 'COLLSCAN → IXSCAN',
      },
    ],
    examples: [
      {
        title: 'ESR Compound Index + Reading explain("executionStats")',
        goal: 'Design an ESR index for an order feed query and verify `IXSCAN` with zero in-memory `SORT`.',
        code: `// Query pattern:
//   Equality: tenantId === "acme", status === "paid"
//   Sort:     createdAt DESC
//   Range:    totalCents >= 2500

// 1. Build compound index following E -> S -> R
db.orders.createIndex(
  { tenantId: 1, status: 1, createdAt: -1, totalCents: 1 },
  { name: "idx_orders_esr" }
);

// 2. Verify with explain("executionStats")
db.orders.find({
  tenantId: "acme",
  status: "paid",
  totalCents: { $gte: 2500 }
}).sort({ createdAt: -1 }).limit(20).explain("executionStats");`,
        outputJson: `{
  "queryPlanner": {
    "winningPlan": {
      "stage": "LIMIT",
      "limitAmount": 20,
      "inputStage": {
        "stage": "FETCH",
        "inputStage": {
          "stage": "IXSCAN",
          "indexName": "idx_orders_esr",
          "isMultiKey": false,
          "direction": "forward"
        }
      }
    }
  },
  "executionStats": {
    "nReturned": 20,
    "executionTimeMillis": 1,
    "totalKeysExamined": 24,
    "totalDocsExamined": 20
  }
}`,
        walkthrough: [
          'Notice there is NO `SORT` stage in `winningPlan`—MongoDB reads the `idx_orders_esr` B-tree straight in `createdAt: -1` order.',
          '`LIMIT` stops scanning immediately after finding 20 qualifying orders (`totalKeysExamined: 24`, `totalDocsExamined: 20`) instead of scanning the entire tenant history.',
          'Execution drops from hundreds of milliseconds on a `COLLSCAN` to `1 ms` on `IXSCAN`.',
        ],
      },
      {
        title: 'Multikey Index on Embedded Array Fields',
        goal: 'Index `items.sku` inside an array of line items so product-recall lookups find matching orders instantaneously.',
        code: `// 1. Create a compound Multikey index (1 array field + 1 scalar sort field)
db.orders.createIndex(
  { "items.sku": 1, createdAt: -1 },
  { name: "idx_items_sku_createdAt" }
);

// 2. Query orders containing a specific SKU, newest first
db.orders.find(
  { "items.sku": "BEAN-ETH-01" },
  { _id: 0, orderId: "$_id", customerId: 1, createdAt: 1 }
).sort({ createdAt: -1 }).limit(5).explain("executionStats");`,
        outputJson: `{
  "winningPlan": {
    "stage": "PROJECTION_DEFAULT",
    "inputStage": {
      "stage": "LIMIT",
      "inputStage": {
        "stage": "FETCH",
        "inputStage": {
          "stage": "IXSCAN",
          "indexName": "idx_items_sku_createdAt",
          "isMultiKey": true,
          "multiKeyPaths": { "items.sku": ["items"] }
        }
      }
    }
  },
  "executionStats": {
    "nReturned": 5,
    "executionTimeMillis": 1,
    "totalKeysExamined": 5,
    "totalDocsExamined": 5
  }
}`,
        walkthrough: [
          'MongoDB automatically detects that `items` is an array and flips `isMultiKey: true`—no special syntax is required when calling `createIndex`.',
          'Because `createdAt` is a scalar (not an array), combining `"items.sku"` and `createdAt` stays within MongoDB’s one-array-per-index rule.',
          '`totalKeysExamined: 5` for `nReturned: 5` shows an ideal 1:1 selectivity ratio.',
        ],
      },
      {
        title: 'TTL Indexes for Fixed & Per-Document Auto-Expiration',
        goal: 'Auto-purge sessions using per-document `expiresAt` (`expireAfterSeconds: 0`) and expire debug logs after 7 days.',
        code: `// Pattern A: Fixed retention — delete debug logs 7 days after createdAt
db.debug_logs.createIndex(
  { createdAt: 1 },
  { expireAfterSeconds: 604800, name: "ttl_logs_7d" }
);

// Pattern B: Dynamic per-doc expiry — expire right at each doc's expiresAt Date
db.sessions.createIndex(
  { expiresAt: 1 },
  { expireAfterSeconds: 0, name: "ttl_sessions_dynamic" }
);

// Insert a short-lived OTP (10 min) and a remember-me session (30 days)
db.sessions.insertMany([
  { _id: "otp_881",  kind: "otp",     expiresAt: ISODate("2026-12-16T10:10:00Z") },
  { _id: "sess_992", kind: "session", expiresAt: ISODate("2027-01-15T10:00:00Z") }
]);

// Inspect active TTL settings
db.sessions.getIndexes();`,
        outputJson: `[
  { "v": 2, "key": { "_id": 1 }, "name": "_id_" },
  {
    "v": 2,
    "key": { "expiresAt": 1 },
    "name": "ttl_sessions_dynamic",
    "expireAfterSeconds": 0
  }
]`,
        walkthrough: [
          'TTL indexes only work on single-field `Date` (or array of `Date`) fields—never store timestamps as ISO strings if you want TTL cleanup.',
          'Setting `expireAfterSeconds: 0` with an `expiresAt` field lets short-lived OTPs and 30-day sessions share one collection with different lifetimes.',
          'MongoDB’s background monitor runs roughly every 60 seconds, so always still check `expiresAt > now` in your auth query for strict security.',
        ],
      },
    ],
    caseStudy: {
      title: 'Stopping a 98% CPU Spike on a Multi-Tenant SaaS Inbox',
      scenario: 'A helpdesk SaaS app showed each organization’s open tickets from the last 7 days sorted by `priority: -1`. Every Monday morning, database CPU pegged at 98% and API requests timed out.',
      metricsBefore: 'p95 latency 1,850 ms; DB CPU 98%; 140,000 docs examined + blocking in-memory SORT',
      metricsAfter: 'p95 latency 11 ms; DB CPU 18%; 50 docs examined; 0 in-memory SORT stages',
      rootCause: 'The existing compound index was `{ orgId: 1, status: 1, createdAt: 1, priority: -1 }` (Equality → Range → Sort). Because `createdAt` was a range predicate placed *before* the `priority` sort, MongoDB had to fetch all 140,000 tickets from the last 7 days and sort them in RAM before returning 50.',
      solutionSteps: [
        'Ran `.explain("executionStats")` and spotted a blocking `SORT` stage examining 140,000 keys for 50 returned tickets.',
        'Rebuilt the compound index in strict ESR order: `{ orgId: 1, status: 1, priority: -1, createdAt: 1 }` (Equality → Equality → Sort → Range).',
        'Dropped the redundant old index after verifying zero `SORT` stages and 11 ms p95 latency in production.',
      ],
      solutionCode: `// Drop the broken E -> R -> S index
db.tickets.dropIndex("orgId_1_status_1_createdAt_1_priority_-1");

// Create the ESR-compliant E -> E -> S -> R index
db.tickets.createIndex(
  { orgId: 1, status: 1, priority: -1, createdAt: 1 },
  { name: "idx_tickets_esr" }
);

// Query now streams top 50 tickets directly from index order with zero RAM sort
db.tickets.find({
  orgId: "org_42",
  status: "open",
  createdAt: { $gte: ISODate("2026-12-09T00:00:00Z") }
}).sort({ priority: -1 }).limit(50);`,
    },
    bugHunt: {
      title: 'The Backwards Compound Index (Range Before Equality)',
      prompt: 'We added an index for our revenue dashboard query, yet `.explain("executionStats")` still shows 85,000 keys examined and a slow in-memory `SORT` stage! Fix the index key order.',
      brokenCode: `// Query:
db.orders.find({
  status: "paid",
  totalCents: { $gte: 2000 }
}).sort({ createdAt: -1 }).limit(25);

// BUG: Range field placed FIRST, breaking both Equality lookup and Sort order!
db.orders.createIndex({
  totalCents: 1,
  status: 1,
  createdAt: -1
});`,
      hint: 'Label each field in the query as Equality (E), Sort (S), or Range (R), then line up the index keys in ESR order.',
      whyBroken: 'Putting the range field `totalCents` first forces MongoDB to scan every order >= 2000 cents across ALL statuses (`draft`, `refunded`, `paid`), and the resulting entries are NOT ordered by `createdAt`, forcing a full in-memory `SORT`.',
      fixedCode: `// FIX: Equality (status) -> Sort (createdAt) -> Range (totalCents)
db.orders.createIndex({
  status: 1,
  createdAt: -1,
  totalCents: 1
});`,
      takeaway: 'Remember ESR: Equality narrows to one bucket, Sort walks that bucket in order, and Range filters along the walk without triggering a blocking RAM sort.',
    },
    practice: {
      prompt: 'Create the optimal ESR compound index on `db.tickets` for `find({ orgId: "acme", status: "open", score: { $gte: 80 } }).sort({ updatedAt: -1 }).limit(20)`, then run that query with `.explain("executionStats")`.',
      starterCode: `// 1. Create ESR compound index on db.tickets
db.tickets.createIndex({
  // Equality -> Sort -> Range
});

// 2. Explain the query
db.tickets.find({
  orgId: "acme",
  status: "open",
  score: { $gte: 80 }
}).sort({ updatedAt: -1 }).limit(20).explain("executionStats");`,
      expectedKeywords: ['createIndex', 'orgId', 'status', 'updatedAt', 'score', 'explain'],
      sampleOutput: `{ "winningPlan": { "stage": "LIMIT", "inputStage": { "stage": "FETCH", "inputStage": { "stage": "IXSCAN" } } }, "executionStats": { "nReturned": 20, "totalDocsExamined": 20 } }`,
      hint: '`orgId` and `status` are Equality (`1`), `updatedAt` is Sort (`-1`), and `score` is Range (`1`).',
      solutionCode: `db.tickets.createIndex({
  orgId: 1,
  status: 1,
  updatedAt: -1,
  score: 1
});

db.tickets.find({
  orgId: "acme",
  status: "open",
  score: { $gte: 80 }
}).sort({ updatedAt: -1 }).limit(20).explain("executionStats");`,
      explanation: 'Listing `orgId` and `status` (Equality) first, `updatedAt: -1` (Sort) second, and `score: 1` (Range) last lets MongoDB walk the index in sorted order and stop as soon as 20 matches are found.',
    },
    quizzes: [
      {
        question: 'For `db.jobs.find({ queue: "email", attempts: { $lt: 3 } }).sort({ runAt: 1 })`, which compound index follows the ESR rule?',
        choices: [
          '`{ attempts: 1, queue: 1, runAt: 1 }`',
          '`{ queue: 1, runAt: 1, attempts: 1 }`',
          '`{ runAt: 1, attempts: 1, queue: 1 }`',
        ],
        answer: 1,
        why: '`queue` is Equality (E), `runAt` is Sort (S), and `attempts: { $lt: 3 }` is Range (R) → `{ queue: 1, runAt: 1, attempts: 1 }`.',
      },
      {
        question: 'Why does MongoDB forbid creating a single compound index on TWO array fields (e.g., `{ tags: 1, "items.sku": 1 }`)?',
        choices: [
          'MongoDB cannot index arrays at all',
          'Indexing two arrays together would create a Cartesian product (M × N index keys per document), exploding index size and write latency',
          'Compound indexes are limited to one field total',
        ],
        answer: 1,
        why: 'If `tags` has 20 items and `items` has 50 items, pairing them would create 1,000 index entries for a single document! MongoDB caps compound indexes at one array field.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4.5 — Schema Validation, Atomic Updates & Multi-Doc Transactions
  // =========================================================================
  {
    id: '4.5',
    slug: 'validation-and-atomicity',
    title: 'Schema Validation, Atomic Updates & Multi-Doc Transactions',
    subtitle: 'Enforce $jsonSchema guardrails, prevent overselling with conditional atomic updates, and know when to reach for multi-doc transactions.',
    readTime: '11 min',
    analogyTitle: 'A club bouncer, an indivisible turnstile, and a synchronized bank wire',
    analogy: 'A `$jsonSchema` validator is the bouncer at the collection door checking IDs before anyone enters. Single-document atomicity is a mechanical turnstile: one click lets one person through—never half a person. A multi-document transaction (`session.withTransaction`) is an armored bank wire between two vaults: both ledgers update together or neither moves, though it takes more coordination than a turnstile.',
    concepts: [
      {
        name: 'Collection-Level $jsonSchema Validation',
        plain: 'Flexible schema does not mean messy data. Attach a `$jsonSchema` validator directly to a collection to enforce `required` fields, exact `bsonType`s, `enum`s, and numeric bounds (`minimum: 0`).',
        detail: 'Roll out validation safely on existing collections using `validationLevel: "moderate"` (validates inserts and updates to already-valid docs while tolerating legacy docs) and `validationAction: "warn"` (logs violations first) before switching to `"strict"` + `"error"`.',
        badge: 'Guardrails at write',
      },
      {
        name: 'Single-Document Atomicity',
        plain: 'Every write to a single MongoDB document—even updating five fields and two nested arrays at once—is guaranteed atomic with zero multi-doc lock overhead.',
        detail: 'Because MongoDB acquires a fine-grained document-level write lock inside WiredTiger, no reader ever sees a half-written document. Embedding cohesive data (like an order and its line items) resolves ~90% of consistency requirements without ever opening a transaction.',
        badge: 'Zero-overhead ACID',
      },
      {
        name: 'Conditional Atomic Updates (Preventing Oversells)',
        plain: 'Put your invariant directly inside the filter of `updateOne` or `findOneAndUpdate`—e.g., `{ _id: sku, stock: { $gte: 1 } }`—so MongoDB checks and decrements in one atomic step.',
        detail: 'Read-check-write in application code has a fatal race window under concurrent traffic. Evaluating `stock: { $gte: qty }` and executing `$inc: { stock: -qty }` inside a single atomic command guarantees stock can never drop below zero—no external distributed lock needed.',
        badge: 'Race-free stock',
      },
      {
        name: 'Multi-Document ACID Transactions',
        plain: 'When an invariant truly spans multiple documents or collections (like debiting Wallet A and crediting Wallet B), wrap the operations in `session.withTransaction()`.',
        detail: 'Multi-doc transactions require a Replica Set (or sharded cluster), run with snapshot isolation, and default to a 60-second lifetime limit. Always pass `{ session }` to EVERY operation inside the callback; `withTransaction()` automatically retries transient write conflicts and commit errors.',
        badge: 'session.withTransaction',
      },
    ],
    examples: [
      {
        title: 'Enforcing $jsonSchema Validation on a Collection',
        goal: 'Create an `orders` collection that rejects negative totals, unknown statuses, or missing required fields right at the database layer.',
        code: `db.createCollection("orders", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["customerId", "status", "totalCents", "createdAt"],
      properties: {
        customerId: { bsonType: "string" },
        status:     { enum: ["pending", "paid", "fulfilled", "refunded"] },
        totalCents: { bsonType: "int", minimum: 1 },
        createdAt:  { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

// Attempt an invalid write (negative totalCents + bad status)
db.orders.insertOne({
  customerId: "cust_42",
  status: "freebie",
  totalCents: NumberInt(-500),
  createdAt: new Date()
});`,
        outputJson: `{
  "ok": 0,
  "code": 121,
  "codeName": "DocumentValidationFailure",
  "errInfo": {
    "failingDocumentId": "ObjectId('69412d10a1b2c3d4e5f60099')",
    "details": {
      "schemaRulesNotSatisfied": [
        { "propertyName": "status", "reason": "value was not found in enum" },
        { "propertyName": "totalCents", "reason": "comparison failed: -500 < minimum 1" }
      ]
    }
  }
}`,
        walkthrough: [
          '`$jsonSchema` checks exact BSON types (`int`, `date`, `string`)—catching bugs like saving `"1500"` as a string instead of an integer.',
          'Extra fields not listed in `properties` are still allowed unless you set `additionalProperties: false`, preserving schema flexibility for evolving attributes.',
          'MongoDB returns structured `errInfo.details` pinpointing every violated rule (error code `121`) so engineers debug bad payloads in seconds.',
        ],
      },
      {
        title: 'Race-Free Atomic Stock Deduction with findOneAndUpdate',
        goal: 'Atomically reserve 2 units of limited-edition matcha beans only if sufficient stock exists, returning the updated document in one round-trip.',
        code: `const reserved = db.inventory.findOneAndUpdate(
  {
    _id: "SKU-MATCHA-RESERVE",
    stock: { $gte: 2 }
  },
  {
    $inc:  { stock: -2, reservedCount: 2 },
    $push: {
      holds: {
        orderId: "ord_7741",
        qty: 2,
        expiresAt: ISODate("2026-12-16T10:30:00Z")
      }
    }
  },
  { returnDocument: "after" }
);

// If reserved === null, stock was < 2 (out of stock — never oversold!)
reserved;`,
        outputJson: `{
  "_id": "SKU-MATCHA-RESERVE",
  "stock": 3,
  "reservedCount": 2,
  "holds": [
    {
      "orderId": "ord_7741",
      "qty": 2,
      "expiresAt": "2026-12-16T10:30:00.000Z"
    }
  ]
}`,
        walkthrough: [
          'The filter `{ _id: "SKU-MATCHA-RESERVE", stock: { $gte: 2 } }` and `$inc: { stock: -2 }` execute together under a single document lock.',
          'If 500 buyers click "Buy" when `stock` is `2`, strictly ONE request matches and gets the updated doc; the other 499 cleanly receive `null`.',
          'Because the hold entry lives on the same inventory document, stock deduction and reservation tracking are 100% atomic without a multi-doc transaction.',
        ],
      },
      {
        title: 'Multi-Document Wallet Transfer with session.withTransaction()',
        goal: 'Atomically debit Alice, credit Bob, and append an immutable ledger entry across two collections.',
        code: `const session = db.getMongo().startSession();
const amountCents = NumberInt(5000);

try {
  session.withTransaction(() => {
    const wallets = session.getDatabase("bank").wallets;
    const ledger  = session.getDatabase("bank").transfers;

    const debit = wallets.updateOne(
      { _id: "alice", balanceCents: { $gte: amountCents } },
      { $inc: { balanceCents: -amountCents } }
    );
    if (debit.matchedCount !== 1) {
      throw new Error("Insufficient funds");
    }

    wallets.updateOne(
      { _id: "bob" },
      { $inc: { balanceCents: amountCents } }
    );

    ledger.insertOne({
      from: "alice",
      to: "bob",
      amountCents,
      at: new Date()
    });
  }, {
    readConcern: { level: "snapshot" },
    writeConcern: { w: "majority" }
  });
} finally {
  session.endSession();
}`,
        outputJson: `{
  "transactionStatus": "COMMITTED",
  "wallets": [
    { "_id": "alice", "balanceCents": 15000 },
    { "_id": "bob",   "balanceCents": 9000 }
  ],
  "ledgerEntry": {
    "from": "alice",
    "to": "bob",
    "amountCents": 5000,
    "at": "2026-12-16T10:15:00.000Z"
  }
}`,
        walkthrough: [
          'Using `session.getDatabase("bank")` ensures every `updateOne` and `insertOne` runs bound to the active transaction session.',
          'Throwing `"Insufficient funds"` automatically aborts the transaction—guaranteeing Bob is never credited and no ledger row is written.',
          '`withTransaction()` automatically retries transient network or write-conflict errors, and `finally { session.endSession() }` prevents leaking server sessions.',
        ],
      },
    ],
    caseStudy: {
      title: 'Stopping a Flash Sale From Overselling 142 Limited Sneakers',
      scenario: 'A sneaker marketplace dropped 500 limited pairs at noon. The checkout service read the product with `findOne()`, checked `if (doc.stock >= qty)` in JavaScript, then ran `updateOne({ _id }, { $inc: { stock: -qty } })`. Within 4 seconds, 642 orders succeeded and `stock` sat at `-142`.',
      metricsBefore: '142 oversold orders per drop; 180 ms checkout p99; emergency refunds & angry buyers',
      metricsAfter: '0 oversold orders under 2,500 req/sec; 14 ms checkout p99; zero external Redis locks',
      rootCause: 'A classic TOCTOU (Time-Of-Check to Time-Of-Use) race: hundreds of concurrent requests read `stock: 1` simultaneously, passed the JS `if` check, and each decremented stock blindly.',
      solutionSteps: [
        'Moved the stock check directly into the `updateOne` filter: `{ _id: sku, stock: { $gte: qty } }` so MongoDB checks and decrements atomically.',
        'Checked `result.modifiedCount === 1` before charging the card—immediately returning `409 Out of Stock` if `modifiedCount === 0`.',
        'Added a `$jsonSchema` validator (`stock: { bsonType: "int", minimum: 0 }`) as a belt-and-suspenders defense so no future script can ever drive stock negative.',
      ],
      solutionCode: `// 1. Defense-in-depth validator: stock can NEVER go below 0
db.runCommand({
  collMod: "products",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["stock"],
      properties: { stock: { bsonType: "int", minimum: 0 } }
    }
  }
});

// 2. Atomic conditional deduction at checkout
const res = db.products.updateOne(
  { _id: "SHOE-DROP-01", stock: { $gte: 1 } },
  { $inc: { stock: -1 } }
);
if (res.modifiedCount !== 1) {
  throw new Error("Sold out!");
}`,
    },
    bugHunt: {
      title: 'The Double-Spend Check-Then-Act Race Condition',
      prompt: 'Two parallel requests hit `/redeem-giftcard` at the same millisecond for a $50 gift card. Both succeed and give the user $100 in store credit! Find and fix the bug.',
      brokenCode: `// BUG: Check happens in JS memory; two concurrent calls both pass!
const card = db.gift_cards.findOne({ _id: cardId });
if (card && card.balanceCents >= 5000) {
  db.gift_cards.updateOne(
    { _id: cardId },
    { $inc: { balanceCents: -5000 } }
  );
  grantCredit(userId, 5000);
}`,
      hint: 'What happens when Request A and Request B both execute `findOne` before either executes `updateOne`?',
      whyBroken: 'Between `findOne` and `updateOne`, another request can read the exact same `balanceCents: 5000`, pass the `if` statement, and decrement a second time—leaving `balanceCents: -5000` and granting double credit.',
      fixedCode: `// FIX: Enforce balanceCents >= 5000 atomically inside the updateOne filter
const res = db.gift_cards.updateOne(
  { _id: cardId, balanceCents: { $gte: 5000 } },
  { $inc: { balanceCents: -5000 } }
);

if (res.modifiedCount === 1) {
  grantCredit(userId, 5000);
} else {
  throw new Error("Insufficient gift card balance");
}`,
      takeaway: 'Never guard a concurrent mutation with a separate `findOne` + `if` in app code—push the guard straight into the atomic `updateOne` filter.',
    },
    practice: {
      prompt: 'Write an atomic conditional `db.products.updateOne(...)` for `{ _id: "BEAN-01" }` that deducts `qty` (`3`) from `stock` ONLY if `stock >= 3`, and sets `lastSoldAt` to `new Date()`.',
      starterCode: `const qty = 3;
const res = db.products.updateOne(
  // Guard filter + atomic $inc & $set
);`,
      expectedKeywords: ['updateOne', '$gte', '$inc', '$set', 'stock'],
      sampleOutput: `{ "acknowledged": true, "matchedCount": 1, "modifiedCount": 1 }`,
      hint: 'Put `stock: { $gte: qty }` inside the filter object and `$inc: { stock: -qty }` + `$set: { lastSoldAt: new Date() }` in the update object.',
      solutionCode: `const qty = 3;
const res = db.products.updateOne(
  { _id: "BEAN-01", stock: { $gte: qty } },
  {
    $inc: { stock: -qty },
    $set: { lastSoldAt: new Date() }
  }
);`,
      explanation: 'Evaluating `stock: { $gte: qty }` inside the filter makes the balance check and `$inc` deduction one indivisible operation—preventing oversells even under heavy concurrency.',
    },
    quizzes: [
      {
        question: 'Why does `updateOne({ _id: sku, stock: { $gte: 1 } }, { $inc: { stock: -1 } })` prevent overselling without needing a multi-document transaction?',
        choices: [
          'Because MongoDB locks the entire database during every `updateOne`',
          'Because single-document writes are strictly atomic—evaluating the filter predicate and applying `$inc` happen indivisibly under that document’s lock',
          'Because `$inc` automatically stops at zero on its own',
        ],
        answer: 1,
        why: 'Single-document operations in MongoDB are atomic by default; combining the `$gte` guard in the filter with `$inc` guarantees only one request can claim the last unit.',
      },
      {
        question: 'You want to add a `$jsonSchema` validator to an older collection that already contains messy legacy documents without breaking updates to unrelated fields on those legacy docs. Which option helps?',
        choices: [
          '`validationLevel: "moderate"` (validates all new inserts and updates to already-valid docs, while sparing pre-existing invalid docs)',
          '`validationLevel: "off"`',
          '`multi: true`',
        ],
        answer: 0,
        why: '`validationLevel: "moderate"` enforces rules on all new inserts and updates to valid documents without breaking maintenance updates on legacy documents while you backfill them.',
      },
    ],
  },

  // =========================================================================
  // LESSON 4.6 — Replica Sets, Sharding & E-Commerce Catalog Case Study
  // =========================================================================
  {
    id: '4.6',
    slug: 'replicas-and-sharding',
    title: 'Replica Sets, Sharding & E-Commerce Catalog Case Study',
    subtitle: 'Design 3-node failover clusters, tune w: "majority", pick shard keys that avoid hot shards, and architect a polymorphic global catalog.',
    readTime: '12 min',
    analogyTitle: 'A 3-chef kitchen that splits into regional kitchens as orders explode',
    analogy: 'A 3-node Replica Set is a kitchen with one Head Chef (Primary) and two Sous Chefs mirroring every ticket from the order rail (the oplog). If the Head Chef loses power, the two Sous Chefs vote in seconds and promote a new Head Chef—zero lost tickets if orders were confirmed by a majority. Once one kitchen hits max oven capacity, Sharding opens three regional kitchens split by region code so every kitchen cooks in parallel.',
    concepts: [
      {
        name: '3-Node Replica Sets & Automatic Failover',
        plain: 'Always run an odd number of voting nodes (minimum 3: 1 Primary + 2 Secondaries). If the Primary crashes, the remaining 2 nodes hold a majority and elect a new Primary automatically.',
        detail: 'Every write lands on the Primary and is appended to a capped `oplog` collection; Secondaries asynchronously tail and replay it. Why never 2 nodes? Because losing 1 of 2 leaves only 1 node—which is NOT a strict majority (> 1)—so the surviving node steps down to read-only and writes halt!',
        badge: 'Odd quorum (3+)',
      },
      {
        name: 'Write Concern (w: "majority") & Read Preference',
        plain: '`w: "majority"` waits until a majority of Replica Set nodes persist your write before returning OK—protecting committed orders from vanishing during a failover.',
        detail: 'With `w: 1`, a write acknowledged only by the Primary can be rolled back if that Primary crashes before Secondaries pull the oplog. Pair `w: "majority"` + `j: true` (journaled) for financial or order writes. Keep Read Preference at `"primary"` for read-your-own-writes consistency; route only stale-tolerant analytics to `"secondaryPreferred"`.',
        badge: 'w: "majority" + j: true',
      },
      {
        name: 'Horizontal Sharding & Shard Key Properties',
        plain: 'Sharding partitions huge collections across multiple Replica Sets (shards) behind `mongos` routers. A great Shard Key has high cardinality, even frequency, and supports targeted queries.',
        detail: 'When a query includes the Shard Key, `mongos` routes it straight to the single owning shard (a **targeted query**). Queries missing the Shard Key trigger a **scatter-gather** broadcast to every shard—which works for rare admin reports but ruins latency on hot user endpoints.',
        badge: 'Targeted vs scatter',
      },
      {
        name: 'Hashed vs Ranged Shard Keys (Preventing Hot Shards)',
        plain: 'Never shard a write-heavy collection on a monotonically increasing ranged key like `createdAt` or `ObjectId`—100% of new inserts will hammer one single "hot shard"!',
        detail: 'A **Hashed Shard Key** (`{ _id: "hashed" }`) spreads inserts evenly across all shards, ideal for point lookups by ID. Better yet for multi-tenant apps, a **Compound Ranged Shard Key** like `{ merchantId: 1, sku: 1 }` distributes writes across thousands of merchants while keeping all queries for one merchant localized to a single shard.',
        badge: 'Zero hot shards',
      },
    ],
    examples: [
      {
        title: 'Majority-Durable Writes & Checking Replica Set Quorum',
        goal: 'Write a critical payment record with `w: "majority"` and `j: true`, and verify a healthy 3-node Replica Set topology.',
        code: `// 1. Durable majority write (survives sudden Primary crash)
db.payments.insertOne(
  {
    _id: "pay_88412",
    orderId: "ord_7741",
    amountCents: NumberInt(69900),
    status: "captured",
    createdAt: new Date()
  },
  {
    writeConcern: { w: "majority", j: true, wtimeout: 5000 }
  }
);

// 2. Inspect Replica Set member roles & replication lag
rs.status().members.map(m => ({
  name: m.name,
  stateStr: m.stateStr,
  health: m.health
}));`,
        outputJson: `{
  "insertResult": {
    "acknowledged": true,
    "insertedId": "pay_88412"
  },
  "replicaMembers": [
    { "name": "mongo-0:27017", "stateStr": "PRIMARY",   "health": 1 },
    { "name": "mongo-1:27017", "stateStr": "SECONDARY", "health": 1 },
    { "name": "mongo-2:27017", "stateStr": "SECONDARY", "health": 1 }
  ]
}`,
        walkthrough: [
          '`w: "majority"` waits until at least 2 of the 3 voting members confirm the write; `j: true` ensures it is flushed to their on-disk journals.',
          '`wtimeout: 5000` prevents a degraded network partition from hanging application threads forever.',
          'If `mongo-0` crashes 1 millisecond after acknowledgment, `mongo-1` or `mongo-2` already holds `pay_88412` and wins the election without losing the payment.',
        ],
      },
      {
        title: 'Sharding a Catalog with a Compound Shard Key',
        goal: 'Shard `shop.products` on `{ merchantId: 1, sku: 1 }` so writes distribute across merchants and per-merchant storefront queries hit only 1 shard.',
        code: `// 1. Enable sharding on the database
sh.enableSharding("shop");

// 2. Create supporting index & shard on compound key (high cardinality + query isolation)
db.products.createIndex({ merchantId: 1, sku: 1 });
sh.shardCollection("shop.products", { merchantId: 1, sku: 1 });

// 3. Verify chunk balance across 3 shards
db.products.getShardDistribution();`,
        outputJson: `{
  "collection": "shop.products",
  "shardKey": { "merchantId": 1, "sku": 1 },
  "shards": [
    { "shard": "shard01", "chunks": 32, "docs": 15100000, "share": "33.6%" },
    { "shard": "shard02", "chunks": 31, "docs": 14850000, "share": "33.0%" },
    { "shard": "shard03", "chunks": 32, "docs": 15050000, "share": "33.4%" }
  ],
  "totals": { "chunks": 95, "docs": 45000000 }
}`,
        walkthrough: [
          'Prefixing with `merchantId` guarantees every storefront query (`{ merchantId: "merch_09", ... }`) is routed by `mongos` to a single shard instead of scatter-gathering all 3.',
          'Adding `sku: 1` as the suffix breaks up mega-merchants with millions of items into splittable chunks across shards.',
          'Chunk counts sit evenly at 32 / 31 / 32 (~33% each), proving uniform write and storage distribution.',
        ],
      },
      {
        title: 'Polymorphic E-Commerce Catalog + Attribute Pattern',
        goal: 'Store wildly different product categories (Laptops, Running Shoes, Coffee) in one sharded collection and filter arbitrary specs with ONE multikey index.',
        code: `// 1. Polymorphic documents using the Attribute Pattern (attrs: [{ k, v }])
db.products.insertMany([
  {
    merchantId: "merch_09",
    sku: "LAPTOP-PRO-14",
    category: "electronics",
    priceCents: 199900,
    attrs: [
      { k: "ram_gb", v: 32 },
      { k: "screen_in", v: 14.2 },
      { k: "color", v: "space-black" }
    ]
  },
  {
    merchantId: "merch_09",
    sku: "SHOE-RUN-42",
    category: "apparel",
    priceCents: 14500,
    attrs: [
      { k: "size_eu", v: 42 },
      { k: "color", v: "volt" },
      { k: "waterproof", v: true }
    ]
  }
]);

// 2. ONE single compound Multikey index covers ALL future spec filters!
db.products.createIndex({ merchantId: 1, "attrs.k": 1, "attrs.v": 1 });

// 3. Targeted single-shard query using $elemMatch on attrs
db.products.find(
  {
    merchantId: "merch_09",
    attrs: { $elemMatch: { k: "ram_gb", v: { $gte: 32 } } }
  },
  { _id: 0, sku: 1, priceCents: 1, attrs: 1 }
);`,
        outputJson: `[
  {
    "sku": "LAPTOP-PRO-14",
    "priceCents": 199900,
    "attrs": [
      { "k": "ram_gb", "v": 32 },
      { "k": "screen_in", "v": 14.2 },
      { "k": "color", "v": "space-black" }
    ]
  }
]`,
        walkthrough: [
          'Instead of 60 sparse indexes (`specs.ram_gb`, `specs.size_eu`, `specs.roast_level`), the Attribute Pattern normalizes custom specs into `{ k, v }` pairs covered by ONE multikey index.',
          'Including `merchantId: 1` at the front of the query targets strictly one shard via the compound shard key.',
          '`$elemMatch` ensures `k: "ram_gb"` and `v: { $gte: 32 }` match the exact same attribute object.',
        ],
      },
    ],
    caseStudy: {
      title: 'Scaling a 45M-SKU Global E-Commerce Catalog Past a Hot Shard',
      scenario: 'A global marketplace stored 45 million products across 400 categories. They originally sharded `products` on `{ createdAt: 1 }` (ranged) and added 62 sparse indexes for category-specific filters (`specs.screenSize`, `specs.shoeSize`, etc.). Peak catalog imports choked and faceted search crawled.',
      metricsBefore: 'Ingest 1,800 docs/sec (98% hitting Shard 3); faceted search p99 920 ms (scatter-gather); 62 indexes eating 94 GB RAM',
      metricsAfter: 'Ingest 14,500 docs/sec (34%/33%/33% balanced); faceted search p99 24 ms (targeted); 5 indexes using 11 GB RAM',
      rootCause: 'Two compounding mistakes: (1) a monotonically increasing ranged shard key (`createdAt`) routed 100% of new inserts to the single rightmost chunk on Shard 3 (classic hot shard), and (2) indexing 62 category-specific fields bloated RAM and write overhead while queries lacked the shard key.',
      solutionSteps: [
        'Resharded `shop.products` online (`sh.reshardCollection`) from `{ createdAt: 1 }` to the compound shard key `{ merchantId: 1, sku: 1 }` so writes fanned out evenly and storefront queries targeted a single shard.',
        'Migrated category-specific `specs.*` fields into an Attribute Pattern array `attrs: [{ k, v }]`, replacing 62 sparse indexes with 1 multikey index `{ merchantId: 1, "attrs.k": 1, "attrs.v": 1 }`.',
        'Configured `writeConcern: { w: "majority", j: true }` on catalog price updates while routing offline analytics exports to `readPreference: "secondaryPreferred"`.',
      ],
      solutionCode: `// 1. Reshard live from hot-shard createdAt to balanced compound shard key
sh.reshardCollection("shop.products", { merchantId: 1, sku: 1 });

// 2. Replace 62 sparse spec indexes with 1 Attribute Pattern multikey index
db.products.createIndex(
  { merchantId: 1, "attrs.k": 1, "attrs.v": 1 },
  { name: "idx_catalog_attribute_pattern" }
);

// 3. Targeted, majority-durable price update
db.products.updateOne(
  { merchantId: "merch_09", sku: "LAPTOP-PRO-14" },
  { $set: { priceCents: NumberInt(189900), updatedAt: new Date() } },
  { writeConcern: { w: "majority", j: true } }
);`,
    },
    bugHunt: {
      title: 'The Ranged Timestamp Hot Shard',
      prompt: 'We scaled our analytics `events` collection from 1 shard to 4 shards to handle 40,000 inserts/sec, yet Shard 4 is pegged at 100% CPU while Shards 1, 2, and 3 sit at 2% idle! Spot and fix the shard key.',
      brokenCode: `// BUG: Monotonically increasing ranged shard key sends 100% of writes to 1 shard!
sh.shardCollection("analytics.events", { createdAt: 1 });`,
      hint: 'Where does every new `new Date()` timestamp fall in a sorted range of timestamps?',
      whyBroken: 'Because `createdAt` always increases, every single new insert lands in the maximum-range chunk `[lastSplit, MaxKey]` on whichever single shard owns it—creating a severe write hotspot while the other 3 shards sit completely idle.',
      fixedCode: `// FIX Option A: Compound key spreads writes by tenant AND keeps per-tenant time queries on 1 shard
sh.shardCollection("analytics.events", { tenantId: 1, createdAt: 1 });

// FIX Option B (if queries always look up by _id): Hashed shard key for uniform random spread
// sh.shardCollection("analytics.events", { _id: "hashed" });`,
      takeaway: 'Never use a monotonically increasing field (`createdAt` or `ObjectId`) alone as a ranged shard key—either prefix it with a high-cardinality tenant/entity key or hash it.',
    },
    practice: {
      prompt: 'Write the `mongosh` commands to shard `shop.catalog` on the compound key `{ merchantId: 1, sku: 1 }` and insert one majority-durable product document with `writeConcern: { w: "majority", j: true }`.',
      starterCode: `// 1. Shard shop.catalog on { merchantId: 1, sku: 1 }

// 2. Insert a product with majority + journaled writeConcern
db.catalog.insertOne(
  { merchantId: "merch_12", sku: "GRINDER-01", priceCents: 24900 },
  { /* writeConcern */ }
);`,
      expectedKeywords: ['shardCollection', 'merchantId', 'sku', 'writeConcern', 'majority'],
      sampleOutput: `{ "collectionsharded": "shop.catalog", "ok": 1 }\n{ "acknowledged": true, "insertedId": "ObjectId('69413100a1b2c3d4e5f60055')" }`,
      hint: 'Call `sh.shardCollection("shop.catalog", { merchantId: 1, sku: 1 })` and pass `{ writeConcern: { w: "majority", j: true } }` as the second argument to `insertOne`.',
      solutionCode: `sh.shardCollection("shop.catalog", { merchantId: 1, sku: 1 });

db.catalog.insertOne(
  { merchantId: "merch_12", sku: "GRINDER-01", priceCents: 24900 },
  { writeConcern: { w: "majority", j: true } }
);`,
      explanation: 'Sharding on `{ merchantId: 1, sku: 1 }` avoids hot shards while keeping per-merchant queries targeted, and `w: "majority"` + `j: true` ensures the write survives a sudden Primary failover.',
    },
    quizzes: [
      {
        question: 'Why must a production MongoDB Replica Set have at least 3 voting members instead of 2?',
        choices: [
          'Because MongoDB charges extra for 2-node clusters',
          'Because elections require a strict majority (> half): if 1 of 2 nodes fails, the surviving 1 node cannot form a majority and steps down to read-only',
          'Because Secondaries cannot replicate from a Primary unless there are two of them',
        ],
        answer: 1,
        why: 'With 2 voting nodes, majority is 2—so losing either node drops you below quorum and halts writes. With 3 nodes, majority is 2, allowing automatic failover when 1 node fails.',
      },
      {
        question: 'What happens if you shard a high-write `events` collection using a ranged shard key on `{ createdAt: 1 }`?',
        choices: [
          'Writes are distributed evenly across all shards automatically',
          'Every new event falls into the highest-key chunk, hammering a single hot shard while other shards sit idle',
          'MongoDB automatically converts `createdAt` into a TTL index',
        ],
        answer: 1,
        why: 'Monotonically increasing keys like `createdAt` or `ObjectId` always target the single rightmost chunk in ranged sharding. Use a compound key (`{ tenantId: 1, createdAt: 1 }`) or a hashed key (`{ _id: "hashed" }`) instead.',
      },
    ],
  },
]
