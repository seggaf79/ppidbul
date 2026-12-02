<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['title', 'slug', 'content', 'thumbnail', 'status', 'author_id', 'published_at'])]
class News extends Model
{
    use HasFactory;

    protected $casts = [
        'published_at' => 'datetime',
    ];

    /**
     * Get the user who authored this news.
     */
    public function author(): BelongsTo
    {
        return $this->belongsTo(User::class, 'author_id');
    }
}
