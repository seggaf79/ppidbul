<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

#[Fillable([
    'user_id',
    'opd',
    'info_summary',
    'info_type',
    'managing_officer',
    'responsible_person',
    'creation_place_time',
    'available_format',
    'retention_period',
    'document_path',
    'year',
])]
class PublicInformationList extends Model
{
    use HasFactory;

    /**
     * The attributes that should be appended to the model's array form.
     *
     * @var array<int, string>
     */
    protected $appends = ['document_url'];

    /**
     * Get the URL for the uploaded document.
     */
    public function getDocumentUrlAttribute(): ?string
    {
        return $this->document_path ? Storage::disk('public')->url($this->document_path) : null;
    }

    /**
     * Get the user who entered this DIP entry.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
