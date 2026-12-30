---
title: Laravel Eloquent introduction
description: How an Eloquent model maps to a table, and the everyday calls for reading, creating, updating, and deleting records.
published: 2020-07-11
tags:
  - Laravel
---

Eloquent is Laravel's active record layer. Each model stands for a table, and the everyday work — reading a row, saving one, changing it, deleting it — goes through that model instead of a hand-written query.

## Defining a model

Artisan can list every command the installation knows:

```bash
php artisan list
```

A new model is one of them:

```bash
php artisan make:model User
```

That writes `app/User.php`. The class extends Laravel's base model, which is what makes the query methods available.

```php
<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    //
}
```

Newer applications put models in `App\Models`. The idea is the same: one class, one table.

## Table name

Eloquent guesses the table by snake-casing the class and pluralizing it, so `User` looks for `users`. Override the guess when the table has another name:

```php
<?php

class User extends Model
{
    protected $table = 'app_users';
}
```

## Reading records

`find()` and `first()` return one model. A query that can match many rows returns a collection.

```php
$user = App\User::find(1);

$firstAdmin = App\User::where('is_admin', true)->first();

$admins = App\User::where('is_admin', true)->get();
```

## Inserting records

Assign attributes and call `save()`:

```php
$user = new App\User();
$user->first_name = 'Prasad';
$user->last_name = 'Chinwal';
$user->phone = '1234567890';
$user->save();
```

Or pass an array to `create()`. Attributes you mass-assign have to be listed on `$fillable`, or Laravel throws a mass-assignment exception.

```php
$user = App\User::create([
    'first_name' => 'Prasad',
    'last_name' => 'Chinwal',
    'phone' => '1234567890',
]);
```

## Updating records

The same `save()` call updates a model you already loaded:

```php
$user = App\User::find(1);
$user->phone = '0987654321';
$user->save();
```

`update()` writes straight through a query. It follows the same fillable rules as `create()`.

```php
App\User::where('is_logged_in', true)->update([
    'loggedin_at' => Carbon::now(),
]);
```

## Deleting records

Delete the model you have:

```php
$user = App\User::find(1);
$user->delete();
```

Or delete every row a query matches:

```php
App\User::where('is_logged_in', true)->delete();
```

`destroy()` deletes by primary key, one id or several:

```php
App\User::destroy(1);
```

## Where to go next

These are the calls you use every day. Relationships, scopes, and casts are the next layer, and the [Eloquent documentation](https://laravel.com/docs/eloquent) is the reference for them.
